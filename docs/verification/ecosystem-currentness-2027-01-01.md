# Ecosystem currentness check — 2027-01-01

**Category:** Verification
**Status:** Reviewed / Partial
**Last reviewed:** 2027-01-01

## Scope and method

This review updates time-sensitive public service and project-directory facts. It uses public source pages, recent indexed copies where a page could not be directly retrieved, and release metadata. It does not repeat September's runtime tests. Earlier [public infrastructure](public-infrastructure-smoke-test-2026-09-11.md) and [exchange confirmation](exchange-confirmation-evidence-2026-09-12.md) results remain dated observations.

## Exchanges

| Source | Observation | Limit |
|---|---|---|
| [CoinEx closure notice](https://www.coinex.com/en/announcements/detail/53539656293908) | Exchange states it ceased operations on 2026-12-22. | No longer an active listing or current confirmation-policy example. |
| [NonKYC asset page](https://nonkyc.io/asset/BC2) | Recent search-indexed exchange page advertises BC2/USDT and BC2/BTC and indicates deposits/withdrawals active. | Direct page and BC2-specific API were not freshly retrieved; snapshot is not a live wallet test. |
| [NestEx spot page](https://trade.nestex.one/spot/BC2) | BC2/USDT spot page was accessible and a recent December snapshot indicated node online. | Current deposit/withdrawal availability and confirmation count not independently established. |
| [Biconomy listing notice](https://biconomy.zendesk.com/hc/en-us/articles/53895465558553-Biconomy-com-New-Listing-Bitcoin-II-BC2-for-Spot-Trading) | Earlier listing evidence remains relevant for integration precedent. | Present operations and confirmation count not established. |

NonKYC and NestEx explicitly reported 50 confirmations in September 2026; no fresh confirmation-count API results were obtained in January. MoreBC2 retains its own provisional 50-confirmation guidance, not a protocol rule. No account, trade, liquidity, deposit or withdrawal test was performed.

## Core and project portal

- [Upstream homepage](https://bitcoin-ii.org/) now describes ShockWave adjustment per block from height 57,750; the September observation of stale pre-ShockWave homepage wording is superseded.
- [Latest GitHub release metadata](https://api.github.com/repos/Bitcoin-II/BitcoinII-Core/releases/latest) returned v31.1.0, published 2026-08-29. Release binary authentication and new runtime testing are outside this check.
- The former v29 RPC reference (`https://bitcoin-ii.org/bitcoinii-corerpc-commands-v29.html`) is historical; direct HEAD returned 404 during the January link check. Use release-pinned v31 documentation/source for current behavior.
- The homepage identifies [thebitcoinii.org](https://thebitcoinii.org/) as a mirror. The [community page](https://bitcoin-ii.org/community/index.html) provides the current community links, including BC2 Radio; this does not independently verify community project operations.

## Source-default recheck

The [v31.1.0 implementation at the release commit](https://github.com/Bitcoin-II/BitcoinII-Core/blob/8daaf7b12e71d3646eed787f040bf2899a69dc1c/src/chainparamsbase.cpp) defines RPC defaults of 8337 (mainnet), 18337 (testnet3), 48337 (testnet4), 38337 (signet), and 18447 (regtest). The pinned generated CLI manual retains inherited Bitcoin port numbers. Current MoreBC2 guidance follows the implementation; the dated Windows tests used explicit overrides and have not been repeated. See [network specifications](../documentation/network-specifications.md#rpc-defaults-and-current-runtime-evidence).

## Wallets

- [Project wallet page](https://bitcoin-ii.org/wallet/index.html): recommends Core and does not recommend third-party mobile, web or hardware wallets. It links the [Second Chance Digital Android app](https://play.google.com/store/apps/details?id=org.secondchancedigital.bitcoinii.wallet) (store update shown as 2026-09-22) and [iOS TestFlight beta](https://testflight.apple.com/join/9AZ6RnJX). The latter is not evidence of a general App Store release.
- [Genesis Wallet source](https://github.com/GenesisWalletOrg/GenesisWallet): repository visible; historical discrepancy in September official-status descriptions retained, not promoted to current endorsement.
- [Trezor BC2 page](https://trezor.io/coins/wallet/bitcoinii): provider explicitly says BitcoinII is unsupported.
- [Tangem BC2 page](https://tangem.com/en/cryptocurrencies/bitcoinii/): previously reported unsupported; could not retrieve in January, so current support is unestablished.

No wallet installation, signing, recovery, security audit or hardware compatibility test was performed.

## Mining pools

- [Project mining directory](https://bitcoin-ii.org/mine/): lists ten pool operators and states comparison settings were checked 2026-11-11. It lists 2nd Chance Digital as SOLO/PPLNS, 1%, ports 4444/4445; [operator dashboard](https://2ndchancedigital.com/dashboard.html?ui=43) was visible. The values are attributed to the directory, not independently measured.
- [CapsPool guide](https://capspool.io/guides/how-to-mine-bc2/): publishes paired SOLO/PPS port families for small miners, ASICs and marketplace/rental equipment.
- [1Miner SOLO/PPLNS connection pages](https://1miner.net/pool/bc21/connect) and [second connection page](https://1miner.net/pool/bc22/connect) are public; current connection and regional status not tested. [BCMonster API documentation](https://bcmonster.com/api.html) names BC2.
- [Kryptex mining guide](https://pool.kryptex.com/en/articles/bitcoin2-bc2-mining-en): recent indexed provider material announces BC2 pool shutdown on 2026-09-18; the full notice was not extractable on direct re-open. Treat as historical/announced shutdown pending any later contrary provider evidence.

No stratum handshake, share submission, block attribution or payout verification was performed.

## Explorer and service links

The current project homepage links [explorer.bitcoin-ii.org](https://explorer.bitcoin-ii.org/) and fallback [bc2mempool.com](https://bc2mempool.com/). Both returned visible frontend shells, as did [bc2.live](https://bc2.live/); the older [DDNS explorer](https://bitcoinii.ddns.net/explorer/) could not be retrieved through this review method. That does not establish permanent service shutdown.

Public API, WebSocket, Electrum, TLS certificate and multi-node synchronization checks from September are not January results. In particular, the previously observed Electrum certificate's recorded expiry is past; its replacement/current validity was not established. Shared presentation or identical response schemas do not prove independent backend operation.

## Follow-up

The [ecosystem discovery review](ecosystem-discovery-review-2027-01-01.md) expands public-source evidence for community projects, pools, explorers, analytics and SpotEx. It does not upgrade September runtime evidence.

## Next verification steps

- Re-query public exchange asset configuration and wallet availability; distinguish current per-asset confirmation fields from generic defaults and stale notes.
- Verify public explorer tips against a synchronized local Core node, refresh read-only API and Electrum handshakes, and inspect present TLS certificate validity.
- Verify stratum configuration and miner/share behavior independently before publishing operational pool guidance.
- Confirm additional community projects directly before adding entries to a dedicated community directory.
- Keep release/source claims separate from runtime, security, and provider claims.
