import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { setTimeout as pause } from 'node:timers/promises';

const base = 'http://127.0.0.1:4173';
const output = 'visual-preview';
const profile = await mkdtemp(join(tmpdir(), 'morebc2-preview-'));
await mkdir(output, { recursive: true });
const chrome = spawn('google-chrome', [
  '--headless', '--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });
let socket;
const report = [];
async function retry(fn, attempts = 100) {
  for (let i = 0; i < attempts; i++) {
    try { const value = await fn(); if (value) return value; } catch {}
    await pause(100);
  }
  throw new Error('Timed out waiting for local preview or Chrome');
}
try {
  await retry(async () => (await fetch(base)).ok);
  const port = await retry(async () => (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]);
  const target = await retry(async () => (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === 'page'));
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  });
  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, { resolve, reject });
      socket.send(JSON.stringify({ id: n, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  await command('Page.enable');
  const pages = [
    ['home', '/'],
    ['ecosystem', '/ecosystem/'],
    ['community', '/ecosystem/community-projects/'],
    ['docs', '/documentation/network-specifications/'],
  ];
  for (const [size, width, height] of [['desktop',1440,1000],['mobile',390,844]]) {
    await command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: size === 'mobile' });
    for (const theme of ['light', 'dark']) {
      await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
      for (const [name, route] of pages) {
        await command('Page.navigate', { url: base + route });
        await retry(async () => evaluate(`document.readyState === 'complete' && location.pathname === ${JSON.stringify(route)} && Boolean(document.querySelector('h1'))`));
        // Apply the actual Starlight theme attribute explicitly, independent of
        // persisted browser preferences. No site source is modified.
        await evaluate(`document.documentElement.dataset.theme = ${JSON.stringify(theme)}; document.fonts.ready`);
        await pause(220);
        const info = await evaluate(`(() => {
          const root = document.documentElement;
          const primary = document.querySelector('.hero .sl-link-button.primary');
          const card = document.querySelector('.archive-directory-card');
          const image = document.querySelector('.archive-coin-plate img');
          const links = [...document.querySelectorAll('.archive-directory-card')];
          const button = primary ? getComputedStyle(primary) : null;
          const nav = document.querySelector('.archive-header-nav');
          return {
            title: document.querySelector('h1')?.textContent.trim(),
            viewport: root.clientWidth, width: root.scrollWidth,
            theme: root.dataset.theme,
            cards: links.length,
            cardVisible: Boolean(card?.getBoundingClientRect().width),
            heroImage: image ? image.complete && image.naturalWidth === 1024 : null,
            primaryColor: button?.backgroundColor,
            navVisible: nav ? getComputedStyle(nav).display !== 'none' : false,
            searchPresent: Boolean(document.querySelector('site-search')),
          };
        })()`);
        const label = `${name}-${size}-${theme}`;
        report.push({ label, ...info });
        const result = await command('Page.captureScreenshot', { format: 'png', fromSurface: true });
        await writeFile(join(output, label + '.png'), Buffer.from(result.data, 'base64'));
        assert.ok(info.title, label + ': missing H1');
        assert.ok(info.width <= info.viewport + 2, label + ': horizontal page overflow');
        if (name === 'home' || name === 'ecosystem') {
          assert.equal(info.cards, 8, label + ': directory count');
          assert.ok(info.cardVisible, label + ': directory hidden');
        }
        if (name === 'home') {
          assert.ok(info.heroImage, label + ': coin emblem not loaded');
          assert.equal(info.primaryColor, 'rgb(248, 152, 37)', label + ': primary action is not brand orange');
        }
      }
    }
  }
  console.log('Captured', report.length, 'local website previews without horizontal page overflow.');
} finally {
  await writeFile(join(output, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  socket?.close();
  chrome.kill();
  await pause(250);
  await rm(profile, { recursive: true, force: true });
}
