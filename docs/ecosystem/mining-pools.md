# Mining pools

**Category:** Ecosystem
**Status:** Reviewed / Partial
**Last reviewed:** 2027-01-01

> **2027-01-01 currentness update:** January review added the project-listed Second Chance Digital pool and CapsPool guide, retained September settings as dated evidence, and identified Kryptex’s announced closure. No miner or payout testing was performed. See [January 2027 ecosystem currentness check](../verification/ecosystem-currentness-2027-01-01.md).

## Summary

This page tracks currently observable BitcoinII (BC2) mining-pool resources.

A public pool page, API, or stratum configuration does not prove payout reliability, solvency, block-template correctness, share accounting, DDoS resilience, or long-term uptime. Current entries are dated observations, not endorsements.

## Current project pool directory

The [BitcoinII mining page](https://bitcoin-ii.org/mine/) lists pool candidates, including CapsPool, Second Chance Digital, 1Miner, Letsmine, Mining-Dutch, MolePool, NitroPool, SneakAttack, SoloFury and SoloHash. Project listing is not proof of current connectivity or payouts.

### Second Chance Digital

**Status:** Project-listed pool; public dashboard observed  
**Modes advertised by project directory:** SOLO and PPLNS  
**Fee advertised (directory last checked 2026-11-11):** 1%  
**Connection ports advertised:** 4444 (SOLO), 4445 (PPLNS)  
**Sources:** [Project pool directory](https://bitcoin-ii.org/mine/), [operator site](https://2ndchancedigital.com/), [pool dashboard](https://2ndchancedigital.com/dashboard.html?ui=43)  
**Last checked:** 2027-01-01 (listing / dashboard only)

No share acceptance, connection, payout or block validation test was performed in this review. Confirm settings directly with the operator before configuring a miner.

## 1Miner.Net

**Status:** Active public BC2 pool pages / Partial regional service status  
**Official:** No BitcoinII-project designation established  
**Modes observed:** PPLNS and SOLO  
**Algorithm:** `Sha256D`  
**Fee:** `1%` shown on both BC2 connect pages  
**Minimum payout:** `0.01 BC2` shown  
**Last checked:** 2026-09-12

Observed BC2 PPLNS connection family:

- `1miner.net:4331` through `:4334`
- `eu1.1miner.net:4331` through `:4334`
- `sgp.1miner.net:4331` through `:4334`

Observed BC2 SOLO connection family:

- `1miner.net:4431` through `:4434`
- `eu1.1miner.net:4431` through `:4434`
- `sgp.1miner.net:4431` through `:4434`

The September 2026 public status/connect pages showed the US-TX endpoint operational while EU-FR and SGP were reported unreachable during the dated check window. Treat regional availability as time-sensitive.

The pool pages also advertise NiceHash/MiningRigRentals compatibility. MoreBC2 did not test rental-service connectivity, share acceptance, payouts, or block attribution in this audit.

Sources:

- https://1miner.net/pool/bc21/connect
- https://1miner.net/pool/bc22/connect
- https://1miner.net/status

## CapsPool.io

**Status:** Active public BC2 pool page / Configuration observed  
**Official:** No BitcoinII-project designation established  
**Modes observed:** SOLO and PPS  
**Algorithm:** SHA-256 / SHA-256d  
**Last checked:** 2026-09-12

The September CapsPool page exposed BC2 mining configuration including:

- SOLO pool, `1%` fee;
- PPS pool, `1%` fee with hourly payout language;
- general ASIC stratum `stratum.capspool.io:3333`;
- rental/high-difficulty endpoint `:4334`;
- Bitaxe endpoint `:3337`;
- PPS endpoint `:3335`;
- EU hostname with the same documented port family.

The page also displays BC2 network/pool statistics and recent-block areas.

MoreBC2 did not independently connect a miner, submit shares, verify PPS accounting, verify payout timing, or validate every advertised stratum endpoint in this audit.

The [current operator mining guide](https://capspool.io/guides/how-to-mine-bc2/) advertises paired SOLO/PPS ports for small miners (3337/3338), ASICs (3333/3335), and high-hashrate miners (4334/4336). Review the guide and [operator homepage](https://capspool.io/) before configuring; settings and payout claims are not independently tested.

Source:

- https://capspool.io/
- https://capspool.io/guides/how-to-mine-bc2/

## BCMonster

**Status:** Active public API/documentation with explicit BC2 support  
**Official:** No BitcoinII-project designation established  
**Algorithm:** `sha256` / BC2 supported by name and ticker  
**Last checked:** 2026-09-12

BCMonster's public API documentation explicitly lists:

- Bitcoin II
- coin name `bitcoinii`
- ticker `bc2`

The API documentation exposes pool-level statistics endpoints such as `/api/mps/{coin}` and `/api/v1/pool_info/{coin}`, including documented fields for hashrate, workers, fee, minimum payout, network difficulty, height, last block, and stratum host/port.

This establishes current public BC2 support in BCMonster's service/API documentation. It does not establish payout reliability, share accounting, or current miner connectivity without a direct mining test.

Source:

- https://bcmonster.com/api.html

## MiningPoolStats

**Status:** Active aggregator / Discovery and cross-check resource  
**Official:** No  
**URL:** https://miningpoolstats.stream/bitcoinii  
**Coin:** Bitcoin II (BC2) / SHA-256  
**Last checked:** 2026-09-12

The BitcoinII project website currently links MiningPoolStats as the place to view available BC2 pools. MiningPoolStats is useful for discovering pool candidates and comparing public statistics.

It is an aggregator, not evidence that every listed pool is reachable, synced, paying correctly, or independently operated. Pool-specific claims should be checked against the pool itself.

## Additional public BC2 pool listings

Review date: 2027-01-01. Each linked operator page names BitcoinII or BC2. These are observations of listings or documentation only. No stratum, recent-block, template, payout or chain-identity comparison was performed. Check current operator instructions; no fee or port promises are copied into this table.

| Pool | Public evidence |
|---|---|
| [LetsMine](https://letsmine.it/) | BC2 coin and recent-block display observed; project-listed. |
| [Mining-Dutch](https://www.mining-dutch.nl/pools/bitcoinii.php) | Dedicated BC2 mining guide observed; project-listed. |
| [SneakAttack](https://sneakattack.se/) | BC2 solo configuration page observed; project-listed. |
| [SoloFury](https://solofury.com/) | Operator lists BitcoinII; project-listed. |
| [BCMonster](https://bcmonster.com/bitcoin-ii-bc2-mining-pool.html) | Dedicated BC2 operator guide observed; see detailed dated evidence above. |
| [SoloPool.eu](https://solopool.eu/bc2) | Dedicated BC2 pool page observed. |
| [SoloPool.org](https://bc2.solopool.org/help) | Indexed operator BC2 configuration/help; direct retrieval showed only a cookie notice. |
| [Hash-Hut](https://hash-hut.net/mining/bitcoin-ii) | Dedicated BC2 pool page observed. |
| [PowerHash](https://powerhash.org/bc2) | Dedicated BC2 solo pool page observed. |
| [Hash'n'Omletz](https://hashnomletz.com/connect) | BC2 connection instructions observed. |
| [BTCB2 Pools](https://btcb2pools.com/coins/bc2/) | Dedicated BC2 page advertising SOLO and PPLNS. |
| [Blackshirt Pool](https://www.blkshirtpool.com/bc2/connect.html) | Dedicated BC2 connection page observed. |

MolePool, NitroPool and SoloHash are project-listed; the fresh public check did not yield readable BC2 operator pages. They remain candidates, rather than independently qualified active pools. SoloPool.eu and SoloPool.org are distinct websites; do not infer independent backends from domains. Other leads including JellyFC Pool need additional direct evidence before inclusion as a current listing.

See [mining analytics and monitoring](market-data.md) and the [dated discovery review](../verification/ecosystem-discovery-review-2027-01-01.md).

## Historical or retired pools

Recent indexed text of [Kryptex’s BC2 mining notice](https://pool.kryptex.com/en/articles/bitcoin2-bc2-mining-en) announced its BC2 pool shutdown effective 2026-09-18. Do not list it as an active BC2 pool based on older setup guides.

[CWI-MKPool](https://mkpool.com/) states the previous mining service closed on 2026-10-30. Its successor does not establish BC2 support. Do not list the retired service as an active BC2 pool.

## Other historical/current candidates

Older BitcoinII announcements and public ecosystem material mention additional pools, including MinorPool, Coin-Miners, Zpool, Crypto-Éire, AxeHub, and others. The current official explorer has also attributed recent blocks to multiple pool labels.

Those references are useful discovery evidence but are not enough by themselves for MoreBC2 to publish full connection/payout details. Add detailed entries only after a direct current pool check.

## What the September audit established

The 2026-09-12 review established these narrow observations:

- 1Miner.Net publishes current BC2 PPLNS and SOLO configuration pages.
- CapsPool publishes current BC2 SOLO and PPS configuration.
- BCMonster's current API documentation explicitly supports BC2.
- MiningPoolStats remains a project-linked pool-discovery aggregator.

This audit does **not** establish which pool is safest, most profitable, most reliable, most decentralized, or best for any miner.

## Recheck checklist

For a future active-pool recheck, capture:

- site/API reachability;
- explicit BC2 listing;
- algorithm;
- payout model;
- fee;
- minimum payout;
- stratum hostname/port;
- region status;
- visible recent activity/block history;
- whether a direct stratum handshake/share test was actually performed;
- what payout behavior remains untested.

Do not infer payout reliability from a dashboard or marketing statement.

## Related pages

- [Mining overview](../mining/mining-overview.md)
- [Difficulty adjustment](../encyclopedia/difficulty-adjustment.md)
- [Public infrastructure smoke test — 2026-09-11](../verification/public-infrastructure-smoke-test-2026-09-11.md)
- [Ecosystem index](README.md)
- [Known unknowns](../verification/known-unknowns.md)

## Verification

**Status:** Reviewed / Partial
**Primary sources checked:** Current 1Miner.Net BC2 PPLNS/SOLO and status pages; current CapsPool BC2 page; current BCMonster API documentation; current BitcoinII project website/MiningPoolStats linkage; preserved historical pool references
**Notes:** Pool existence/configuration is directly observed where stated. Miner connectivity, share accounting, payout correctness, and long-term reliability remain unverified unless a future dated test explicitly covers them.