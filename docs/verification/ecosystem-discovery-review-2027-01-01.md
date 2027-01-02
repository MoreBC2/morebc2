# Ecosystem discovery review — 2027-01-01

**Category:** Verification
**Status:** Reviewed / Public-source evidence only
**Last reviewed:** 2027-01-01

## Scope

The discovery sweep identified a wider set of software, services, aliases, aggregators, and historical resources. This follow-up selects entries for the reader-facing directory based on public evidence, not on promotional claims or the number of search results. Sources below were reviewed on 2027-01-01 by MoreBC2 using public web retrieval, indexed provider pages when direct content was unavailable, and repository README/document retrieval. No private channels, accounts, payments, wallets, mining shares, software installs, executable security tests or production changes were involved.

The [first January currentness record](ecosystem-currentness-2027-01-01.md) remains separate; September runtime and exchange confirmations remain historical. A successful source retrieval is not a service test. A failed retrieval does not establish that a site is offline.

## Community, software and commerce

| Source | Observation | Remaining uncertainty |
|---|---|---|
| [BitcoinII community page](https://bitcoin-ii.org/community/index.html) | Links BC2 Radio and the project social channels. | Project linkage verified; functionality and playback not independently verified. |
| [Hashforge BC2 nodes](https://www.hashforge.online/bc2nodemap/) | Dedicated BitcoinII node map visible. | Peer coverage, network identity measurements, updates not tested. |
| [KissMyHash BC2 explorer](https://explorer.kissmyhash.com/bc2-bitcoin-ii) | BC2 block explorer and search UI visible. | No independent current-tip or transaction-query check. |
| [AxeBC2 source](https://github.com/WillItMod/AxeBC2) | App recipe and source-available BSL license described. | Build, deployment, software terms, runtime v31 compatibility not independently tested. |
| [ForgeNX store](https://github.com/ForgeNX/ForgeNX-store) | ForgeBC2 PC node/pool package documented; ForgeNX terms apply. | Build, runtime, license compliance not independently tested. |
| [BC2 Dashboard](https://github.com/kleokzwo/health_check) | README identifies self-hosted BC2 node dashboard/explorer. | Deployment and data freshness not tested. |
| [AxeHub releases](https://github.com/dwespl/axehub-releases), [NerdMiner firmware](https://github.com/dwespl/nerdminer-axehub) | BC2 compatibility appears in the respective docs; app and firmware are separate products. | No installation, flashing or mining test. |
| [GoStratumEngine](https://github.com/mmfpsolutions/gostratumengine), [HammerForge](https://github.com/jpersons73/HammerForge), [OpenAxe Orchestrator](https://github.com/OpenAxeProject/OpenAxe-Orchestrator) | Public project documentation names BC2. | No source security review, miner or compatibility test. |
| [Laravel RPC](https://github.com/skaisser/laravel-multicoin-rpc) | README documents the BC2 interface. | No v31 runtime check. |
| [BasicSwap BC2 integration notes](https://github.com/toiletslayer/basicswapdex-bc2/blob/main/docs/bitcoinii-bc2-integration.md) | Integration work documents old v29.1.0 regtest tests. | Current v31 compatibility and actual public swaps unverified. |
| [Bitcoin-II Development](https://github.com/Bitcoin-II/Development) | Repository README describes v31.1.1 source implementation; [Core releases](https://github.com/Bitcoin-II/BitcoinII-Core/releases) remains separate. | Not established as a new stable release of Core; no runtime review. |
| [GoldWallet](https://github.com/auxl-all/GoldWallet), [BC2 Connect](https://github.com/auxl-all/GoldWallet/blob/main/docs/BC2_CONNECT_PROTOCOL.md), [Electrum/network notes](https://github.com/auxl-all/GoldWallet/blob/main/docs/ELECTRUM_AND_NETWORK.md) | Wallet source, login-signing integration, debug-signed 0.5.0 testing artifact and documented BC2 Market endpoint. | No software audit, wallet test, actual market function, custody, or endpoint handshake. Market frontend fresh retrieval inconclusive. |
| [Jelly Bay FAQ](https://thejellybay.com/faq.php) | Marketplace describes crypto payments and directs users to checkout for coin availability. | Current BC2-specific payment option not established by public FAQ; no checkout or transaction. |
| [XFR](https://xfr.money/) | Operator says new swaps are closed and shutdown is scheduled for 2027-01-24. | Historical/closing service; no test of claims or refunds. |

## Exchange listing and mining pools

- [SpotEx listing announcement](https://spotex.trade/news/new-listing-bitcoinii-bc2) dated 2026-11-04 states BC2/USDT was listed. Its [public market page](https://spotex.trade/trade/BC2-USDT) was directly retrieved; the rendered snapshot displayed zero 24-hour volume and empty buy/sell books. Because public market data may be dynamically loaded or cached, this is a displayed snapshot, not a live liquidity measurement. No current wallet status or confirmation count obtained.
- [Public NonKYC BC2 asset API](https://api.nonkyc.io/api/v2/asset/getbyticker/BC2) and [NestEx coin API](https://api.nestex.one/v1/coins) could not be retrieved with the public web method; no new confirmation count. Do not extrapolate September settings.
- [BitcoinII mining directory](https://bitcoin-ii.org/mine/) names ten operators. Separate public BC2 content was retrieved from [LetsMine](https://letsmine.it/), [Mining-Dutch](https://www.mining-dutch.nl/pools/bitcoinii.php), [SneakAttack](https://sneakattack.se/), and [SoloFury](https://solofury.com/). MolePool, NitroPool and SoloHash remain project-listed only in this follow-up; their current BC2 pages were not readable via the check method.
- Dedicated operator documentation/pages were retrieved from [BCMonster](https://bcmonster.com/bitcoin-ii-bc2-mining-pool.html), [SoloPool.eu](https://solopool.eu/bc2), [Hash-Hut](https://hash-hut.net/mining/bitcoin-ii), [PowerHash](https://powerhash.org/bc2), [Hash'n'Omletz](https://hashnomletz.com/connect), [BTCB2 Pools](https://btcb2pools.com/coins/bc2/), and [Blackshirt Pool](https://www.blkshirtpool.com/bc2/connect.html). [SoloPool.org help](https://bc2.solopool.org/help) was visible in indexed operator content; direct retrieval exposed only the cookie notice. The two SoloPool domains are distinct sites, not evidence of distinct backend operators.
- [MKPool closure notice](https://mkpool.com/) states the original mining service closed 2026-10-30; the successor does not establish BC2 support. [Kryptex BC2 shutdown notice](https://pool.kryptex.com/articles/bitcoin2-bc2-mining-en) remains historical.
- JellyFC pool, Shed P00l, BC2 Solo, BlockForgePool and other discovery leads need stronger current operator or chain evidence before a service is treated as active. Public fetch failures are not shutdown notices.

No stratum connection, share submission, coinbase attribution comparison, payout, or chain-template test was performed. Advertised fees are not copied from dynamic pages as permanent settings.

## Analytics and explorer checks

Dedicated provider pages for [CoinGecko](https://www.coingecko.com/en/coins/bitcoinii), [CoinMarketCap](https://coinmarketcap.com/currencies/bitcoinii/), [CoinPaprika](https://coinpaprika.com/coin/bc2-bitcoin-ii/), [LiveCoinWatch](https://www.livecoinwatch.com/price/BitcoinII-BC2), [CoinCarp](https://www.coincarp.com/currencies/bitcoin-ii/), [KissMyHash](https://kissmyhash.com/coins/bc2-bitcoin-ii), [Hashrate.no](https://www.hashrate.no/coins/BC2), [WhatToMine](https://www.whattomine.com/coins/452-bc2-sha-256) and [Coin Miners](https://coin-miners.info/coin/bitcoinii) were visible. CoinCarp's indexed copy was older. [MinerBox developer announcement](https://bitcointalk.org/index.php?topic=5138919.msg66162293) documents a BC2 MolePool integration, not support for every pool.

Public explorer tip-height API lookups for explorer.bitcoin-ii.org, bc2mempool.com and bc2.live could not be retrieved via the public web method. No new same-tip or chainwork comparison, Electrum handshake or TLS status is established. Quotes, aggregate supply, hashrate, revenue, pool counts and block-time figures are not validated. The current analytics directory links to providers rather than reproducing volatile numbers.

## Publication decision

- Link resources with clear, claim-bounded public evidence.
- Separate leads and experiments from current recommendations; avoid links to unfinished downloads and closed service frontends as active resources.
- Revisit discovery-only resources when the operator supplies a canonical URL and evidence. Search-index and direct retrieval coverage remain incomplete, especially for Discord and Telegram conversations.
- Use the [directory maintenance rules](../ecosystem/directory-maintenance.md) to process future submissions and update review dates.

This is a review of public source material, not comprehensive ecosystem verification, an audit of operators, or an assessment of the safety of any transaction.
