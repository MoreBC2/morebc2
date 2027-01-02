import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:4173';
const output = 'visual-preview';
await mkdir(output, { recursive: true });
const report = [];
const failures = [];
const browser = await chromium.launch({ headless: true });
try {
  const pages = [
    ['home', '/'],
    ['ecosystem', '/ecosystem/'],
    ['community', '/ecosystem/community-projects/'],
    ['docs', '/documentation/network-specifications/'],
  ];
  for (const [size, width, height] of [['desktop',1440,1000],['mobile',390,844]]) {
    for (const theme of ['light','dark']) {
      const context = await browser.newContext({
        viewport: { width, height }, deviceScaleFactor: 1, colorScheme: theme,
        isMobile: size === 'mobile', hasTouch: size === 'mobile',
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      for (const [name, route] of pages) {
        const label = `${name}-${size}-${theme}`;
        await page.goto(base + route, { waitUntil: 'load' });
        // Exercise the real default theme selection and capture the page itself.
        await page.evaluate(() => document.fonts.ready);
        const info = await page.evaluate(() => {
          const root = document.documentElement;
          const primary = document.querySelector('.hero .sl-link-button.primary');
          const card = document.querySelector('.archive-directory-card');
          const image = document.querySelector('.archive-coin-plate img');
          return {
            title: document.querySelector('h1')?.textContent.trim(),
            viewport: root.clientWidth,
            width: root.scrollWidth,
            theme: root.dataset.theme,
            cards: document.querySelectorAll('.archive-directory-card').length,
            cardVisible: Boolean(card?.getBoundingClientRect().width),
            heroImage: image ? image.complete && image.naturalWidth === 1024 : null,
            primaryColor: primary ? getComputedStyle(primary).backgroundColor : null,
            searchPresent: Boolean(document.querySelector('site-search')),
          };
        });
        report.push({ label, ...info });
        await page.screenshot({ path: `${output}/${label}.png`, animations: 'disabled' });
        try {
          assert.ok(info.title, label + ': missing H1');
          assert.equal(info.theme, theme, label + ': wrong theme');
          assert.ok(info.width <= info.viewport + 2, label + ': horizontal page overflow');
          if (name === 'home' || name === 'ecosystem') {
            assert.equal(info.cards, 8, label + ': directory count');
            assert.ok(info.cardVisible, label + ': directory hidden');
          }
          if (name === 'home') {
            const themeSelect = page.locator('starlight-theme-select select:visible').first();
            assert.ok(await themeSelect.count(), label + ': theme control unavailable');
            await themeSelect.selectOption(theme === 'light' ? 'dark' : 'light');
            assert.equal(await page.locator('html').getAttribute('data-theme'), theme === 'light' ? 'dark' : 'light', label + ': theme switch');
            await themeSelect.selectOption('auto');
            assert.ok(info.heroImage, label + ': coin emblem not loaded');
            assert.equal(info.primaryColor, 'rgb(248, 152, 37)', label + ': primary action color');
          }
        } catch (error) { failures.push(error.message); }
        if (name === 'home' || name === 'ecosystem') {
          // Also capture the full discovery layouts for review below the fold.
          await page.screenshot({ path: `${output}/${label}-full.png`, fullPage: true, animations: 'disabled' });
        }
      }
      await context.close();
    }
  }
} finally {
  await writeFile(`${output}/report.json`, JSON.stringify({ report, failures }, null, 2) + '\n');
  await browser.close();
}
if (failures.length) throw new Error(failures.join('\n'));
console.log('Captured', report.length, 'local site viewports and eight full-page discovery previews.');
