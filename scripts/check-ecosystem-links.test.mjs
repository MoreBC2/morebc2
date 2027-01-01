import test from 'node:test';
import assert from 'node:assert/strict';
import { extractLinks, publicTarget, publicV4, classifyStatus, collectLinks } from './check-ecosystem-links.mjs';

test('deduplicates canonical HTTPS URLs and strips anchors, preserves functional query', () => {
  const result = extractLinks('[one](https://public.example.org/p?coin=BC2#test) <https://public.example.org/p?coin=BC2>\nhttps://public.example.org/p?coin=BC2.');
  assert.deepEqual(result, ['https://public.example.org/p?coin=BC2']);
});

test('does not include fenced examples, non-HTTPS, credentials, IPs, ports or local domains', () => {
  const sample = [
    '```md', 'https://public.example.org/example', '```',
    'http://public.example.org/', 'https://user:password@public.example.org/',
    'https://127.0.0.1/', 'https://[::1]/', 'https://public.example.org:444/',
    'https://router.local/', 'https://internal/', 'https://real.example.org/path',
  ].join('\n');
  assert.deepEqual(extractLinks(sample), ['https://real.example.org/path']);
  assert.equal(publicTarget('https://0x7f000001/'), null);
});

test('blocks private, reserved and link local DNS results', () => {
  for (const ip of ['0.0.0.0','10.0.0.1','100.64.0.1','127.0.0.1','169.254.169.254','172.16.0.1','192.168.1.1','198.51.100.2','203.0.113.1','224.0.0.1','255.255.255.255','::1','::ffff:127.0.0.1']) {
    assert.equal(publicV4(ip), false, ip);
  }
  assert.equal(publicV4('8.8.8.8'), true);
});

test('classifies responses conservatively without operational claims', () => {
  assert.equal(classifyStatus(200), 'response');
  assert.equal(classifyStatus(301), 'redirect-review');
  assert.equal(classifyStatus(403), 'access-restricted');
  assert.equal(classifyStatus(429), 'access-restricted');
  assert.equal(classifyStatus(404), 'not-found-review');
  assert.equal(classifyStatus(500), 'http-review');
});

test('collects current source directory links and records origin pages', async () => {
  const rows = await collectLinks('docs/ecosystem');
  assert.ok(rows.length > 20);
  assert.ok(rows.some(r => r.url === 'https://bc2radio.com/' && r.sources.includes('community-projects.md')));
  assert.ok(rows.some(r => r.url === 'https://spotex.trade/trade/BC2-USDT' && r.sources.includes('exchanges.md')));
  assert.equal(new Set(rows.map(r => r.url)).size, rows.length);
});
