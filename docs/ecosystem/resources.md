# Resources

**Category:** Ecosystem
**Status:** Reviewed / Partial directory
**Last reviewed:** 2027-01-01

> **2027-01-01 currentness update:** Selected project, wallet, and explorer links were rechecked. Earlier runtime observations remain dated. See [January 2027 ecosystem currentness check](../verification/ecosystem-currentness-2027-01-01.md).

## Summary

For the expanded directory, start with [Community & projects](community-projects.md) and [Mining & market analytics](market-data.md).

This page tracks useful BitcoinII (BC2) project and ecosystem resources that do not fit cleanly into a single exchange, explorer, pool, or wallet entry.

A listed resource is not automatically endorsed. Each entry states what MoreBC2 directly observed and what remains outside scope.

## BitcoinII project website

**Status:** Active, dated check  
**Official:** Yes — project-controlled website  
**Type:** Project portal / documentation / links  
**URL:** https://bitcoin-ii.org/  
**Last checked:** 2027-01-01

The site currently links the BitcoinII Core source/release path, explorer, node map, whitepaper, mining-pool directory, Discord, GitHub organization, X account, and wallet resources.

The current homepage now describes ShockWave per-block difficulty from height 57,750 and links Core v31.1.0. Its v29 RPC reference (`https://bitcoin-ii.org/bitcoinii-corerpc-commands-v29.html`) is historical/version-scoped, not the v31 authority; a public HEAD request returned HTTP 404 on 2027-01-01, so do not rely on that URL. The project also identifies [thebitcoinii.org](https://thebitcoinii.org/) as a mirror. Project-controlled does not mean every technical statement is current.

## BitcoinII Core repository

**Status:** Active source/release resource  
**Official:** Yes  
**Type:** Source code / releases / issue tracker  
**URL:** https://github.com/Bitcoin-II/BitcoinII-Core  
**Current release baseline:** `v31.1.0`  
**Latest release metadata checked:** 2027-01-01

For protocol and implementation facts, MoreBC2 prefers release-pinned source over older prose descriptions.

Release provenance and authentication limits are tracked separately under [Releases](../releases/README.md).

## Project-linked explorer resources

**Status:** Current project links and frontend pages observed 2027-01-01  
**Primary project link:** https://explorer.bitcoin-ii.org/  
**Project-linked fallback:** https://bc2mempool.com/  
**Prior distinct explorer:** https://bitcoinii.ddns.net/explorer/ — September 2026 evidence only; January reachability not established.

See [Explorers](explorers.md) and the [September infrastructure smoke test](../verification/public-infrastructure-smoke-test-2026-09-11.md). Frontend visibility does not establish live API or Electrum behavior, synchronized tips, or independent nodes.

## BitcoinII node map

**Status:** Project-linked resource / Direct current content not fully re-audited in this pass  
**Official:** Project-linked  
**Type:** Network visualization  
**URL:** https://bitcoinii.ddns.net/NodeMap.html  
**Last checked:** 2026-09-12 for project linkage

The current BitcoinII website links a Node Map as a network resource. MoreBC2 should treat displayed node counts, geography, and connectivity metrics as time-sensitive visualization data requiring their own methodology review before making comparative decentralization claims.

## MiningPoolStats BitcoinII directory

**Status:** Active aggregator / Discovery resource  
**Official:** No  
**Type:** Mining-pool/statistics directory  
**URL:** https://miningpoolstats.stream/bitcoinii  
**Last checked:** 2026-09-12

The [BitcoinII mining directory](https://bitcoin-ii.org/mine/) provides project-listed pools; MiningPoolStats is an additional discovery resource.

Use it to discover candidate pools, not as proof that a pool is reachable, synchronized, independently operated, or paying correctly. Direct pool evidence belongs in [Mining pools](mining-pools.md).

## `Bitcoin-II/wallet-bc2`

**Status:** Historical source observation; public URL returned HTTP 404 on 2027-01-01  
**Official:** Previously hosted in the Bitcoin-II GitHub organization; current availability and recommendation status not established  
**Type:** Web-wallet source / utility  
**Historical URL:** `https://github.com/Bitcoin-II/wallet-bc2`  
**Last checked:** 2026-09-12

At the September 2026 observation, the repository documented a browser-based BC2 wallet with client-side key/signing functionality, node-backed API access, multiple address types, and additional on-chain messaging features.

The January HEAD result does not establish whether it moved, became private, or was removed. MoreBC2 has not run or security-audited it. See [Wallets](wallets.md) for the wallet-specific evidence boundary.

## Genesis Wallet

**Status:** Observed early-access community wallet resource  
**Official:** Independent as previously described by its repository; no current endorsement established  
**Type:** Android wallet source / website  
**Source:** https://github.com/GenesisWalletOrg/GenesisWallet  
**Website:** https://genesiswallet.org/  
**Last checked:** 2026-09-12

The September 2026 review recorded conflicting labels. The current project wallet page recommends Core instead of third-party mobile wallets; see [Wallets](wallets.md) for current Android and iOS-beta listing evidence.

See [Wallets](wallets.md).

## Tangem BitcoinII asset page

**Status:** Prior asset-information page / Native support not established  
**Official:** Third-party provider  
**Type:** Asset-information / wallet-integration status  
**URL:** https://tangem.com/en/cryptocurrencies/bitcoinii/  
**Last checked:** 2026-09-12

Tangem’s September 2026 page described native support as temporarily unavailable. It could not be freshly retrieved in January. Do not treat the presence of the page as evidence that native BC2 storage/signing is currently available.

## Public community and communication links

The [project community page](https://bitcoin-ii.org/community/index.html) and homepage are the current navigation sources for community links, including community media such as BC2 Radio. The project website exposes links for:

- Discord;
- GitHub organization;
- X / `@TheBitcoinIIOrg`;
- project whitepaper;
- node map;
- explorer;
- Core wallet/source.

These are useful navigation resources. Community statements remain attribution-level evidence unless independently supported by source, runtime, or service-specific observations.

## Resource-quality rules

Before adding or promoting a resource:

- check that the URL is reachable;
- identify whether it is project-controlled, third-party, or community-run;
- distinguish source availability from runtime compatibility;
- record the date;
- preserve any disagreement between project-controlled and project-specific sources;
- avoid turning marketing copy into technical verification;
- move detailed wallet, explorer, API, pool, or exchange claims to the specific ecosystem page.

## Related pages

- [Community & projects](community-projects.md)
- [Mining & market analytics](market-data.md)
- [Directory maintenance](directory-maintenance.md)

- [Ecosystem index](README.md)
- [Wallets](wallets.md)
- [Explorers](explorers.md)
- [APIs](apis.md)
- [Mining pools](mining-pools.md)
- [Exchanges](exchanges.md)
- [Developers](../developers/README.md)
- [Verification evidence index](../verification/verification-index.md)

## Verification

**Status:** Reviewed / Partial directory
**Primary sources checked:** Current BitcoinII project website; BitcoinII Core repository/release baseline; Official BitcoinII Explorer/API docs; current MiningPoolStats linkage; `Bitcoin-II/wallet-bc2`; Genesis Wallet repository; Tangem BC2 asset page
**Notes:** This directory records directly observed resources and their evidence boundaries. It is not a recommendation list and does not duplicate detailed compatibility or security testing from the specialized pages.