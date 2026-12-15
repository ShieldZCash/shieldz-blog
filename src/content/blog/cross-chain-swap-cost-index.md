---
title: "Cross-Chain Swap Cost Index: 0.50% in December 2026"
seoTitle: "Cross-Chain Swap Cost Index (December 2026)"
description: "The median fee a cross-chain swap app charges, from the apps that publish a fee you can check. December 2026: 0.50%, unchanged since October. Wallets 0.94%, aggregators 0.25%."
pubDate: 2026-12-15
author: "Deniz Yanbollu"
tags: ["cross-chain swaps", "swap fees", "index", "data", "research"]
eyebrow: "Monthly index"
---

**The Shieldz Cross-Chain Swap Cost Index is 0.50% for December 2026: the median fee charged by the 23 cross-chain swap apps whose fee we could check against their own published terms. That is about $5 on a $1,000 swap, before network fees. It has not moved since the index started in October 2026.**

The index is one number taken each month from the [open cross-chain swap dataset](https://github.com/ShieldZCash/cross-chain-swap-dataset), the same data behind the [81-app comparison](/blog/81-cross-chain-swap-apps-compared-december-2026). It answers a plain question: *what does a swap app usually charge to move value from one chain to another?*

## The index, month by month

| Month | Index (median fee) | Apps with a verified fee | Wallets (median) | Aggregators (median) | Middle half of apps | Dataset |
|---|---|---|---|---|---|---|
| December 2026 | **0.50%** | 23 | 0.94% | 0.25% | 0.25% to 0.875% | v1.2.0 |
| November 2026 | **0.50%** | 24 | 0.875% | 0.25% | 0.26% to 0.87% | v1.1.0 |
| October 2026 | **0.50%** | 24 | 0.875% | 0.25% | 0.26% to 0.87% | v1.0.1 |

**What changed in December:** no app changed its stated fee. One app left the panel: Guarda's cross-chain swaps now show the fee only inside the route quote, so its 0.5% could no longer be checked on a published page and its row became route-only. With one fewer 0.5% wallet in the sample, the wallet median moved from 0.875% to 0.94%. The headline index stayed at 0.50%.

## By type of app

| Type | Apps with a verified fee | Median fee | On $1,000 |
|---|---|---|---|
| Wallets | 8 | 0.94% | $9.38 |
| Protocol frontends | 4 | 0.50% | $5 |
| Instant exchanges | 4 | 0.50% | $5 |
| Swap aggregators | 7 | 0.25% | $2.50 |

Wallets are the most expensive place to make a cross-chain swap: their median is almost four times the aggregators'. The cheapest verified fee is 0.1% (Coin98 and KyberSwap); the highest is 2% (Bitcoin.com Wallet and Magic Eden Wallet). Every app is listed with its source on the [verified swap fees page](/blog/swap-apps).

## How the index is calculated

- **Panel:** every active app in the dataset whose cross-chain swap fee is stated on its own website, help center or terms, linked per row. Apps that publish no fee, or show it only inside a quote, are left out, because there is nothing to check. In December that is 23 of 81 active apps.
- **Number:** the median of those stated fees, in percent of the swap amount. The median is used, not the mean (0.66% in December), so that one 2% wallet does not move the index.
- **Excluded:** blockchain network fees, the route's own fee (bridge or swap protocol) and exchange-rate spread. These come on top for every app, so the index is the app's own price, not the total cost of a swap.
- **When:** the dataset is re-checked each month; the index is published with each release. The first release (v1.0.0, 10 October 2026) counted 34 apps as verified; the same day a stricter rule (fee stated on the app's own page, not a third-party review) cut that to 24, in v1.0.1. The index starts from v1.0.1.
- **Disclosure:** Shieldz publishes this index and runs Shieldz Swap (0.15%), which is in the panel under the same rule as every other app. Removing it leaves the December median at 0.50%.

## Reproduce it

Download the [JSON](/blog/data/cross-chain-swaps-2026.json) or [CSV](/blog/data/cross-chain-swaps-2026.csv), keep the rows where `status` is `active`, `verified` is `true` and `fee_pct` is set, and take the median of `fee_pct`. Past values come from the tagged [GitHub releases](https://github.com/ShieldZCash/cross-chain-swap-dataset/releases). If you get a different number, [open an issue](https://github.com/ShieldZCash/cross-chain-swap-dataset/issues).

To cite it: *Shieldz Cross-Chain Swap Cost Index, December 2026: 0.50% (median verified app fee, 23 apps). Shieldz cross-chain swap dataset v1.2.0, CC BY 4.0.*

## FAQ

**What is the average fee for a cross-chain swap?**
The median fee charged by cross-chain swap apps that publish one is 0.50% in December 2026, about $5 on $1,000, before network fees and the route's own costs. The mean is 0.66%.

**Which kind of app charges the most for cross-chain swaps?**
Wallets. Their median verified fee is 0.94%, against 0.25% for swap aggregators and 0.50% for instant exchanges and protocol frontends.

**Why is the index based on only 23 apps?**
Because only 23 of 81 active cross-chain swap apps state a fee on their own pages that can be checked. The rest publish no fee, or show it only inside a quote.

**How often is the Cross-Chain Swap Cost Index updated?**
Monthly, with each re-check of the open dataset. Every past value stays in the table above and in the tagged dataset releases.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "The Shieldz Cross-Chain Swap Cost Index, the median fee charged by cross-chain swap apps that publish a verifiable fee, was 0.50% in December 2026 (23 apps), unchanged since October 2026; wallets charged a median 0.94% and aggregators 0.25%.",
  "firstAppearance": { "@type": "CreativeWork", "url": "https://shieldz.cash/blog/cross-chain-swap-cost-index", "author": { "@type": "Organization", "name": "Shieldz" } }
}
</script>
