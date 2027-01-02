import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { directoryEntries, renderDirectoryGrid, renderEcosystemPortal } from './portal-content.mjs';

test('portal directory has eight unique internal paths and no unverified service links', () => {
  assert.equal(directoryEntries.length, 8);
  assert.equal(new Set(directoryEntries.map(x => x.route)).size, 8);
  for (const { route } of directoryEntries) {
    assert.match(route, /^\/ecosystem\/[a-z-]+\/$/);
    assert.ok(renderDirectoryGrid().includes(`href="${route}"`));
  }
  assert.doesNotMatch(renderDirectoryGrid(), /https?:\/\//);
});

test('portal rendering keeps the directory audit and fails closed on link drift', () => {
  const before = '## Summary\n\nEvidence.\n\n';
  const nav = '## Current pages\n\n' + directoryEntries.map(x => `- [Link](${x.route})`).join('\n') + '\n\n';
  const after = '## Ecosystem audit — dated\n\nRetain this evidence.';
  const html = renderEcosystemPortal(before + nav + after);
  assert.ok(html.includes(before));
  assert.ok(html.indexOf('## Current pages') < html.indexOf('## Summary'));
  assert.ok(html.endsWith(after));
  assert.match(html, /Project-listed · functionality not independently verified/);
  assert.throws(() => renderEcosystemPortal(before + nav.replace('/ecosystem/wallets/', '/bad/') + after));
});

test('upstream image and accompanying license match the original Git blobs', () => {
  for (const [file, sha] of [
    ['BitcoinII.PNG', 'dca0a028e7cb62157b2f19948233ac444ff583b2'],
    ['LICENSE.txt', 'f288702d2fa16d3cdf0035b15a9fcbc552cd88e7'],
  ]) {
    const bytes = readFileSync(new URL('../public/brand/bitcoinii/' + file, import.meta.url));
    const actual = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
    assert.equal(actual, sha);
  }
});

function luminance(hex) {
  const values = hex.match(/[0-9a-f]{2}/gi).map(x => Number.parseInt(x, 16) / 255)
    .map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  return .2126 * values[0] + .7152 * values[1] + .0722 * values[2];
}
function ratio(a,b) {
  const [dark,light] = [luminance(a),luminance(b)].sort((a,b) => a-b);
  return (light+.05)/(dark+.05);
}
test('normal text and interactive palette pairs meet 4.5:1 contrast', () => {
  const css = readFileSync(new URL('../src/styles/morebc2.css', import.meta.url), 'utf8');
  const get = (scope) => Object.fromEntries([...scope.matchAll(/--archive-([\w-]+):\s*(#[\da-f]{6});/gi)].map(x=>[x[1],x[2]]));
  const dark = get(css.match(/:root \{([\s\S]*?)\}/)[1]);
  const light = { ...dark, ...get(css.match(/:root\[data-theme='light'\] \{([\s\S]*?)\}/)[1]) };
  for (const theme of [dark,light]) {
    for (const fg of ['ink','muted','link','stamp','continuity']) {
      for (const bg of ['bg','paper','shell']) assert.ok(ratio(theme[fg],theme[bg]) >= 4.5, `${fg} on ${bg}`);
    }
    assert.ok(ratio(theme['on-orange'],theme.orange)>=4.5);
  }
});
