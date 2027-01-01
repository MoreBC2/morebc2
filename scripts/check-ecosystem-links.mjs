// Manual, bounded public HTTPS observations. A response is not verification
// of a service, and errors/redirects require human review. No redirects,
// cookies, authorization, wallet interaction or automatic content changes.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { lookup } from 'node:dns/promises';
import { BlockList, isIP } from 'node:net';
import https from 'node:https';

const timeoutMs = 8000;
const concurrency = 4;
const blockedV4 = new BlockList();
for (const [network, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10],
  ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16],
  ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24],
  ['224.0.0.0', 4], ['240.0.0.0', 4],
]) blockedV4.addSubnet(network, prefix, 'ipv4');

export function publicTarget(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
    if (!u.hostname.includes('.') || isIP(u.hostname.replace(/^\[|\]$/g, ''))) return null;
    if (/(^|\.)(localhost|local|internal|test|invalid|example|onion|home|lan)$/i.test(u.hostname)) return null;
    u.hash = '';
    return u;
  } catch { return null; }
}

export function publicV4(ip) {
  return isIP(ip) === 4 && !blockedV4.check(ip, 'ipv4');
}

export function extractLinks(text) {
  const output = new Set();
  let fence = null;
  for (const line of text.split('\n')) {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      continue;
    }
    if (fence) continue;
    for (const match of line.matchAll(/https:\/\/[^\s<>"'\x60\]\)|]+/g)) {
      const target = publicTarget(match[0].replace(/[.,;]+$/, ''));
      if (target) output.add(target.href);
    }
  }
  return [...output].sort();
}

export async function collectLinks(folder) {
  const result = new Map();
  for (const file of (await fs.readdir(folder)).filter(f => f.endsWith('.md')).sort()) {
    for (const link of extractLinks(await fs.readFile(path.join(folder, file), 'utf8'))) {
      if (!result.has(link)) result.set(link, []);
      result.get(link).push(file);
    }
  }
  return [...result.entries()].sort(([a], [b]) => a.localeCompare(b))
    .map(([url, sources]) => ({ url, sources }));
}

export function classifyStatus(status) {
  if (status >= 200 && status < 300) return 'response';
  if (status >= 300 && status < 400) return 'redirect-review';
  if ([401, 403, 429, 451].includes(status)) return 'access-restricted';
  if ([404, 410].includes(status)) return 'not-found-review';
  return 'http-review';
}

function requestHeaders(u, ip, method, deadline) {
  return new Promise((resolve, reject) => {
    const remaining = deadline - Date.now();
    if (remaining <= 0) return reject(new Error('timeout'));
    // Pin the checked IPv4 address for this connection, but preserve hostname
    // TLS verification and Host. No redirect following and no reused sockets.
    const req = https.request(u, {
      method, agent: false, family: 4, autoSelectFamily: false,
      lookup: (_host, opts, cb) => {
        if (opts?.all) cb(null, [{ address: ip, family: 4 }]);
        else cb(null, ip, 4);
      },
      headers: { 'User-Agent': 'MoreBC2-LinkReview/1.0', 'Accept': '*/*',
        ...(method === 'GET' ? { Range: 'bytes=0-0' } : {}) },
    }, res => {
      resolve({ status: res.statusCode, location: res.headers.location || '' });
      res.destroy(); // Only headers; never download an executable or page body.
    });
    const timer = setTimeout(() => req.destroy(new Error('timeout')), remaining);
    req.on('close', () => clearTimeout(timer));
    req.on('error', reject);
    req.end();
  });
}

export async function probe(raw) {
  const u = publicTarget(raw);
  if (!u) return { result: 'skipped-nonpublic' };
  try {
    const deadline = Date.now() + timeoutMs;
    let timer;
    const addresses = await Promise.race([
      lookup(u.hostname, { family: 4, all: true }),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('DNS timeout')), timeoutMs); }),
    ]).finally(() => clearTimeout(timer));
    const ip = addresses.find(a => publicV4(a.address))?.address;
    if (!ip || addresses.some(a => !publicV4(a.address))) return { result: 'skipped-nonpublic-address' };
    let { status, location } = await requestHeaders(u, ip, 'HEAD', deadline);
    if ([405, 501].includes(status)) ({ status, location } = await requestHeaders(u, ip, 'GET', deadline));
    return { result: classifyStatus(status), status, ...(location ? { redirect: location } : {}) };
  } catch (err) {
    return { result: 'transport-review', error: String(err.code || err.message) };
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.some(arg => !['--list'].includes(arg))) throw new Error('Usage: node scripts/check-ecosystem-links.mjs [--list]');
  const list = await collectLinks(path.resolve('docs/ecosystem'));
  if (args.includes('--list')) {
    console.log(JSON.stringify({ mode: 'list-only', count: list.length, links: list }, null, 2));
    return;
  }
  const records = new Array(list.length);
  let next = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (next < list.length) {
      const index = next++;
      records[index] = { ...list[index], ...(await probe(list[index].url)) };
    }
  }));
  const counts = {};
  for (const record of records) counts[record.result] = (counts[record.result] || 0) + 1;
  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), count: records.length, counts, records }, null, 2));
  // Public failures are review items, not automated approval/removal decisions.
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(err => { console.error(err.message); process.exitCode = 1; });
}
