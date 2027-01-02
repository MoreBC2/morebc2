// Source-default evidence: BitcoinII-Core v31.1.0 release commit
// 8daaf7b12e71d3646eed787f040bf2899a69dc1c, src/chainparamsbase.cpp
// Git blob b29416c073e1def4634d3500eaf8c0a138998913 (verified 2027-01-01).
// This is a consistency check, not a new upstream read or runtime test.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const defaults = [8337, 18337, 48337, 38337, 18447];
const paths = [
  'configuration/README.md', 'configuration/configuration-overview.md',
  'configuration/rpc-configuration.md', 'documentation/network-specifications.md',
  'developers/rpc-overview.md', 'exchange/integration-package.md',
];
for (const path of paths) {
  const text = readFileSync('docs/'+path, 'utf8');
  for (const port of defaults) assert.match(text, new RegExp('\\b'+port+'\\b'), path+' missing '+port);
  for (const wrong of [18332, 48332, 38332, 18443])
    assert.doesNotMatch(text, new RegExp('\\|\\s*`'+wrong+'`\\s*\\|'), path+' has inherited port table entry');
  assert.doesNotMatch(text, /\|\s*`8332`\s*\|/, path+' has inherited mainnet default table entry');
}
console.log('Release-pinned RPC default consistency verified in '+paths.length+' current guides.');
