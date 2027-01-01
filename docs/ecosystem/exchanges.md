# Exchanges

**Category:** Documentation
**Status:** Reviewed / Partial
**Last reviewed:** 2027-01-01

## Summary

This directory distinguishes listing evidence from live deposits, withdrawals, trading, liquidity, and account or region-specific access. None of the venues is recommended, account-tested, or guaranteed safe.

## Exchange status as of 2027-01-01

| Venue | Public evidence | Current deposit / withdrawal / confirmations |
|---|---|---|
| [NonKYC](https://nonkyc.io/asset/BC2) | Recent indexed exchange asset page advertises BC2/USDT and BC2/BTC; September direct API confirmed the listing. | Not independently refreshed; indexed deposit/withdrawal indicators are not a live test. September API reported 50 confirmations. |
| [NestEx](https://trade.nestex.one/spot/BC2) | Public BC2/USDT spot page observed; 2026-12-30 snapshot indicated node online. | Current wallet state and counts not verified. September backend explicitly reported 50 confirmations. |
| [SpotEx](https://spotex.trade/trade/BC2-USDT) | [Operator announcement](https://spotex.trade/news/new-listing-bitcoinii-bc2) dated 2026-11-04; public market page retrieved 2027-01-01. Rendered snapshot showed zero 24-hour volume and empty order books; dynamic data may be incomplete. | Listing observed; current liquidity, wallet state, confirmation count and executions not tested. |
| Biconomy | [January 2026 listing announcement](https://biconomy.zendesk.com/hc/en-us/articles/53895465558553-Biconomy-com-New-Listing-Bitcoin-II-BC2-for-Spot-Trading); September metadata check. | Current listing operations, deposits, withdrawals, and confirmations unverified. |
| CoinEx | **Closed.** [Exchange announcement](https://www.coinex.com/en/announcements/detail/53539656293908) states operations ceased 2026-12-22. | Not an active BC2 exchange. September 2/6 settings are historical only. |

## Other trading projects and historical services

BC2 Market has a documented GoldWallet integration; see [Community & projects](community-projects.md). Its current trading functionality and custody model have not been independently qualified. XFR is not an active swap listing: [the operator](https://xfr.money/) says new swaps are closed and shutdown is scheduled for 2027-01-24. Neither service is represented as a current operational exchange.

See the [discovery review](../verification/ecosystem-discovery-review-2027-01-01.md) for the follow-up checks.

## Confirmation evidence

The [September 12, 2026 evidence record](../verification/exchange-confirmation-evidence-2026-09-12.md) preserves the original direct API observations and distinguishes the separate NonKYC security field (meaning unresolved) and NestEx's explicit backend value from its frontend fallback. It also records the earlier CoinEx staged policy and Biconomy limitations.

MoreBC2 retains **50 confirmations as a provisional normal-deposit baseline** pending fresh policy checks and chainwork-informed review. It is not a consensus rule, mathematical finality guarantee, or a claim that exchanges currently require that count.

## Recheck boundaries

No login, order, deposit, withdrawal, or live liquidity test was performed. The January review could not obtain fresh exchange API responses for the BC2-specific confirmation fields. A listing or indexed market page does not establish operational availability. Aggregators are discovery sources, not authority for current wallet state.

See the [January 2027 ecosystem currentness check](../verification/ecosystem-currentness-2027-01-01.md) for sources and limits.

## Related pages

- [Deposit monitoring](../exchange/deposit-monitoring.md)
- [Exchange integration package](../exchange/integration-package.md)
- [Exchange operator guide](../exchange/operator-guide.md)
- [Known unknowns](../verification/known-unknowns.md)
