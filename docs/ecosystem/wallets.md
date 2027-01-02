# Wallets

**Category:** Ecosystem
**Status:** Reviewed / Partial
**Last reviewed:** 2027-01-01

## Summary

This page tracks BitcoinII (BC2) wallet resources and their current evidence state.

A wallet being listed, open source, project-linked, or able to reach an Electrum/API service does not by itself establish safe transaction signing, replay-protection compatibility, recovery correctness, or production readiness.

For compatibility interpretation, see [Wallet compatibility](../compatibility/wallets.md). For release provenance, see [Releases](../releases/README.md).

## BitcoinII Core wallet

**Status:** Active release / Locally tested partial  
**Official:** Yes — linked by the BitcoinII project website and maintained in the Bitcoin-II organization  
**Type:** Full-node wallet / Qt and CLI  
**Current release:** `v31.1.0`  
**Release:** https://github.com/Bitcoin-II/BitcoinII-Core/releases/tag/v31.1.0  
**Latest release metadata checked:** 2027-01-01; runtime evidence dated 2026-09-11

Current MoreBC2 evidence includes:

- source review of the current wallet/RPC implementation;
- isolated Windows `v31.1.0` startup and disposable-wallet testing;
- isolated `v31.1.0` regtest PSBT lifecycle testing;
- `walletcreatefundedpsbt`, wallet signing, PSBT finalization, `testmempoolaccept`, and local-only `sendrawtransaction` in the documented disposable environment.

This is much stronger than the older source-only wallet evidence, but it is still bounded. MoreBC2 has not established every wallet workflow, every platform, long-duration use, hardware-signer compatibility, or a fully authenticated/reproducible release-binary path.

See:

- [Windows v31.1.0 node and RPC validation — 2026-09-11](../verification/windows-v31-node-rpc-validation-2026-09-11.md)
- [Windows v31.1.0 PSBT and replay-protection validation — 2026-09-11](../verification/windows-v31-psbt-replay-validation-2026-09-11.md)
- [BitcoinII Core v31.1.0 release assets](../releases/v31.1.0-assets.md)

## Genesis Wallet

**Status:** Observed / Early-access third-party wallet; runtime compatibility not tested by MoreBC2  
**Official:** Independent project; earlier conflicting labels are historical, current endorsement not established  
**Type:** Android / React Native / Electrum-based  
**Source:** https://github.com/GenesisWalletOrg/GenesisWallet  
**Website:** https://genesiswallet.org/  
**Observed version:** `0.1.0 Beta` in the repository README  
**Last checked:** 2026-09-12

The September 2026 Genesis Wallet repository review described the project as open source, community built, BC2-native, Android-focused, and **independent / not affiliated with the BitcoinII Organization**. It also labels the software early access and says iOS support is not yet available.

At that time, the BitcoinII project website called Genesis Wallet the official Android wallet. The [current project wallet page](https://bitcoin-ii.org/wallet/index.html) instead recommends Core and does not recommend third-party mobile, web, or hardware wallets. The earlier label conflict is retained as historical context, not a current endorsement.

MoreBC2 has not performed a wallet-level transaction, recovery, replay-protection, Electrum-history, fee, or security test against Genesis Wallet under `v31.1.0`.

## Bitcoin ii (BC2) Wallet — Google Play

**Status:** Observed third-party mobile wallet / Not tested by MoreBC2  
**Official:** Linked by the BitcoinII project wallet page; not recommended by that page  
**Type:** Android mobile wallet  
**Publisher:** Second Chance Digital, LLC  
**Store:** [Google Play](https://play.google.com/store/apps/details?id=org.secondchancedigital.bitcoinii.wallet)  
**Last observed update:** 2026-09-22  
**Last checked:** 2027-01-01 (public listing)

The Google Play listing describes the app as a non-custodial BitcoinII wallet supporting BC2 send/receive, multiple wallets, QR handling, transaction history, fee-aware sending, BIP39-derived keys, and device-level authorization.

Those are publisher claims, not MoreBC2 test results. MoreBC2 has not audited its source, key handling, replay-protection behavior, recovery path, backend dependencies, transaction construction, or network compatibility.

Do not treat store availability as a security endorsement or compatibility guarantee.

## Bitcoin II wallet — iOS beta

**Status:** Public TestFlight beta observed / Not tested by MoreBC2  
**Publisher:** Second Chance Digital LLC  
**Store:** [Apple TestFlight](https://testflight.apple.com/join/9AZ6RnJX)  
**Last checked:** 2027-01-01

The project wallet page links this beta. A beta invitation is not a general App Store release, a security audit, or a recommendation. Compatibility, key handling, recovery, and signing have not been tested.

## `Bitcoin-II/wallet-bc2`

**Status:** Historical source observation; public URL returned HTTP 404 on 2027-01-01 / Runtime and security behavior not tested by MoreBC2  
**Official:** Previously hosted in the Bitcoin-II GitHub organization; current availability and recommendation status not established  
**Type:** Web-based wallet source  
**Historical source:** `https://github.com/Bitcoin-II/wallet-bc2`  
**Last checked:** 2026-09-12

The September 2026 repository observation described a web wallet with client-side key generation/import/signing, HD/WIF/HEX handling, BC2 send/receive, UTXO handling, and a reverse-proxied BC2-node backend. It also documents on-chain encrypted messaging and multiple address types.

The September observation was direct evidence of project-org hosting at that time. A public HEAD request to the repository URL returned HTTP 404 on 2027-01-01; this does not establish whether it moved, became private, or was removed. It does **not** by itself establish that the wallet is the preferred current wallet, production hardened, v31 replay-protection compatible in every signing path, or independently security reviewed.

MoreBC2 has not run or security-audited this wallet.

## Tangem

**Status:** Native BitcoinII support not established; previously reported unsupported  
**Official:** Third-party hardware-wallet provider  
**Asset page:** https://tangem.com/en/cryptocurrencies/bitcoinii/  
**Last checked:** 2026-09-12

In September 2026, Tangem’s asset-information page stated that native BitcoinII support was temporarily unavailable. The January refresh could not retrieve the page; no new support claim is established.

That means MoreBC2 should not list Tangem as a currently working native BC2 wallet. A marketplace/info page is not the same thing as implemented network support.

See the exchange/integration material for the separate integration-requirements discussion.

## Trezor

The [provider’s BC2 asset page](https://trezor.io/coins/wallet/bitcoinii) explicitly reports no BitcoinII support (checked 2027-01-01). This is provider documentation, not a hands-on hardware-signer test.

## Third-party wallet boundary

MoreBC2 currently does **not** have committed compatibility evidence establishing BC2 support for BlueWallet, Cake Wallet, Komodo Wallet, or general-purpose Bitcoin hardware wallets.

Bitcoin-like address formats and signing primitives are insufficient evidence after the v31 replay-protection changes. External signers must be checked against BC2's current signing domain and transaction flow rather than assumed compatible from Bitcoin heritage.

## What remains unverified

- Genesis Wallet transaction/recovery/replay-protection behavior under v31.
- Google Play BC2 wallet source/security/backend behavior.
- `wallet-bc2` runtime and security behavior.
- Hardware-wallet/external-signer support.
- iOS beta wallet security, recovery, and transaction compatibility; general App Store availability.
- Long-duration Electrum wallet behavior and address-history correctness.
- Cross-wallet seed/import recovery compatibility.

## Related pages

- [Wallet compatibility](../compatibility/wallets.md)
- [Wallet guide](../wallets/wallet-guide.md)
- [Releases](../releases/README.md)
- [Release verification guide](../developers/release-verification.md)
- [Known unknowns](../verification/known-unknowns.md)
- [Ecosystem index](README.md)

## Verification

**Status:** Reviewed / Partial
**Primary sources checked:** BitcoinII project website; BitcoinII Core `v31.1.0` release/source and MoreBC2 runtime records; Genesis Wallet repository; `Bitcoin-II/wallet-bc2`; current Google Play BC2 wallet listing; Tangem BC2 asset page
**Notes:** Core runtime evidence remains dated September 2026; the latest release metadata and selected public wallet listings were refreshed on 2027-01-01. Other wallet entries are observations, not compatibility or security tests. See [January 2027 ecosystem currentness check](../verification/ecosystem-currentness-2027-01-01.md).