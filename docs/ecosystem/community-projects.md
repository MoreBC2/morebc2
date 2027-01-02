# Community & projects

**Category:** Ecosystem
**Status:** Reviewed / Partial directory
**Last reviewed:** 2027-01-01

Discover independent projects built around Bitcoin II (BC2), from community media to mining software and developer libraries. MoreBC2 is independent; a listing is not an endorsement by MoreBC2 or BitcoinII Core.

All entries below were reviewed on 2027-01-01 using the linked public material. **Project-listed** means the BitcoinII project names the resource; **Page observed** means public content was retrieved; **Source documented** means public project documentation describes the capability. None of these labels means the software was run, the service is operational today, or funds are safe. See the [dated evidence record](../verification/ecosystem-discovery-review-2027-01-01.md).

## Community creations & network tools

| Project | What it describes | Evidence |
|---|---|---|
| [BC2 Radio](https://bc2radio.com/) | Blockchain-driven music and network activity visualization. | Project-listed on the [BitcoinII community page](https://bitcoin-ii.org/community/index.html); functionality and playback have not been independently verified. |
| [Hashforge BC2 node map](https://www.hashforge.online/bc2nodemap/) | A BitcoinII network node visualization. | Page observed; peer discovery coverage and freshness not tested. |
| [KissMyHash BC2 explorer](https://explorer.kissmyhash.com/bc2-bitcoin-ii) | Multi-chain explorer with BC2 block and transaction search. | Page observed; tip synchronization not established. |
| [BitcoinII Dashboard by kleokzwo](https://github.com/kleokzwo/health_check) | Self-hosted health dashboard and explorer for a BC2 full node. | Source documented; deployment and version compatibility not tested. |

For additional network services, see [Explorers](explorers.md), [APIs](apis.md), and [Mining & market analytics](market-data.md).

## Mining software and self-hosted infrastructure

| Project | What it describes | Evidence / limits |
|---|---|---|
| [AxeBC2](https://github.com/WillItMod/AxeBC2) | Node and solo mining app for 5tratumOS and compatible platforms. | Source documented; Business Source License terms apply (source-available, not an unrestricted open-source license). |
| [ForgeBC2 (ForgeNX)](https://github.com/ForgeNX/ForgeNX-store) | PC-based BitcoinII full node and solo pool appliance. | Source documented; application terms and platform constraints apply. |
| [AxeHub](https://github.com/dwespl/axehub-releases) | Miner management application that advertises BC2 support. | Source documented; main application is proprietary. No hardware tests. |
| [NerdMiner AxeHub firmware](https://github.com/dwespl/nerdminer-axehub) | Firmware with BitcoinII preset and coin-switching support. | Source documented; distinct from the proprietary app. No firmware flash or miner test. |
| [GoStratumEngine](https://github.com/mmfpsolutions/gostratumengine) | Self-hosted SHA-256d pool engine with a BitcoinII coin type. | Source documented; the default donation configuration and v31 block-template handling need operator review. |
| [HammerForge](https://github.com/jpersons73/HammerForge) | Windows local solo-mining software listing BC2. | Source documented; executable provenance and runtime compatibility untested. |
| [OpenAxe Orchestrator](https://github.com/OpenAxeProject/OpenAxe-Orchestrator) | Miner fleet profit-switching software naming BC2. | Source documented; no chain/configuration or switching test. |

These are software entries, not hosted pool endpoints. See [Mining pools](mining-pools.md) for pool-specific public listings. Review license, release authenticity, source, fees, and operator settings before installation.

## Developer libraries and experiments

| Project | What it describes | Evidence / limits |
|---|---|---|
| [Laravel multicoin RPC](https://github.com/skaisser/laravel-multicoin-rpc) | PHP/Laravel RPC interface with a BC2 facade. | Source documented; current Core compatibility not tested. |
| [BasicSwap BC2 integration](https://github.com/toiletslayer/basicswapdex-bc2) | MoreBC2 maintainer's experimental BitcoinII integration branch. | Source and integration notes describe older v29.1.0 regtest work; no current v31 or public trading qualification. Not a public market. |
| [Bitcoin-II Development](https://github.com/Bitcoin-II/Development) | Node implementation/source work in the Bitcoin-II organization. | Repository describes v31.1.1 source. This is not a new stable release of [BitcoinII Core](https://github.com/Bitcoin-II/BitcoinII-Core/releases). |

## Wallet and commerce experiments

These links are for ecosystem discovery and technical documentation, **not directions to store, deposit, exchange or spend funds**. Visit the [Core wallet guide](../wallets/wallet-guide.md) for the established wallet baseline.

| Project | What it describes | Evidence / limits |
|---|---|---|
| [GoldWallet](https://github.com/auxl-all/GoldWallet) | Android BC2 hot-wallet source; its documentation describes BC2 Connect login signing and an Electrum integration. | Source documented: release notes state version 0.5.0 is a debug-signed testing artifact. No independent security audit, signing or recovery test by MoreBC2. |
| BC2 Market | Community trading project tied to GoldWallet. | [BC2 Connect protocol](https://github.com/auxl-all/GoldWallet/blob/main/docs/BC2_CONNECT_PROTOCOL.md) documents the relationship and market domain; [Electrum documentation](https://github.com/auxl-all/GoldWallet/blob/main/docs/ELECTRUM_AND_NETWORK.md) documents its endpoint. The market frontend could not be freshly retrieved in this follow-up; liquidity, custody, smart contracts and withdrawals untested. |
| The Jelly Bay | Crypto-focused marketplace. | [Public FAQ](https://thejellybay.com/faq.php) describes crypto payment options shown at checkout, but native BC2 payment availability was not independently confirmed. Lead only, not a confirmed BC2 merchant. |

See [Wallets](wallets.md) and [Exchanges](exchanges.md) for separate custody and trading evidence. The closed or closing XFR swap service is tracked under historical services on the exchange page, not recommended as a current option.

## Official community channels

The BitcoinII project links these public channels from its [community page](https://bitcoin-ii.org/community/index.html): [Discord](https://discord.gg/bitcoinii), [Telegram](https://t.me/BitcoinIIOrganization), [X](https://x.com/TheBitcoinIIOrg), [Reddit](https://www.reddit.com/r/BitcoinII/), and [GitHub](https://github.com/Bitcoin-II). They are project-linked channels, not independent projects. Beware of impersonators and do not share wallet recovery phrases.

## Submit or correct a project

Building something for BC2? [Submit an ecosystem resource or correction](https://github.com/MoreBC2/morebc2/issues/new?template=ecosystem-resource.yml).

Include the project name, public canonical URL, what it does for native BC2, supporting public source or documentation, version/status, and operator contact if publicly disclosed. Do not include private keys, seed phrases, credentials, private invite links or private endpoint details. Submissions are reviewed; they are not automatically published. See the [contribution guide](../../CONTRIBUTING.md) and [directory maintenance rules](directory-maintenance.md).

## Related pages

- [Ecosystem index](README.md)
- [Mining pools](mining-pools.md)
- [Market data](market-data.md)
- [Resource directory](resources.md)
- [Discovery review evidence](../verification/ecosystem-discovery-review-2027-01-01.md)
