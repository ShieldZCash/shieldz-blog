---
title: "Do Crypto Swap Apps Require KYC? None Up Front, but 30 of 81 Can Hold Your Swap (2026)"
seoTitle: "Do Swap Apps Require KYC? 30 of 81 Can Hold Your Swap"
description: "No cross-chain swap app asks for ID up front, but 30 of 81 can hold a flagged swap until you verify. Which ones, why, and how custody decides it. 2026 data."
pubDate: 2026-12-16
author: "Deniz Yanbollu"
tags: ["no kyc swap", "crypto swap kyc", "cross-chain swap", "non-custodial", "instant exchange", "data"]
eyebrow: "Data"
image: "https://shieldz.cash/blog/og/do-cross-chain-swap-apps-require-kyc.png"
---

**Do crypto swap apps require KYC? Not up front: none of the 81 cross-chain swap apps we checked asks for an account or an ID before you swap. But 30 of the 81 (37%) can hold a swap after your coins have arrived and ask you to verify your identity before they release it.** Every one of those 30 has one thing in common: at some point, your coins sit in a company's wallet.

The numbers come from the December 2026 edition of our open [Cross-Chain Swap Apps dataset](https://github.com/ShieldZCash/cross-chain-swap-dataset) (v1.2.0, re-checked on 15 December 2026), which classifies every app by custody, KYC and fee from its own pages and terms. The full study is [81 cross-chain swap apps compared (December 2026)](/blog/81-cross-chain-swap-apps-compared-december-2026); the wallet side of the same question is in [Is your wallet's swap custodial?](/blog/are-wallet-swaps-custodial)

## "No KYC" and "no KYC unless flagged" are different promises

Almost every swap app advertises no account and no KYC. Read the terms and there are two different products behind that line:

- **No KYC.** The app never touches your coins. You sign a transaction into a contract, a protocol vault or a solver escrow, and the protocol delivers the other coin or refunds you. There is no deposit address for anyone to freeze, so there is nothing to hold you to. 51 of 81 apps work this way.
- **Risk-based KYC.** You send coins to an operator's deposit address. Before it sends the other coin, its compliance system scores the deposit. If the score trips a threshold, the swap stops until you pass identity verification or accept a refund. 30 of 81 apps work this way.

The difference matters because of the order of events. With risk-based KYC, you only learn the swap is held **after** you have sent the funds.

<figure style="margin:28px 0">
  <a href="/blog/charts/swap-kyc-by-category.svg"><img src="/blog/charts/swap-kyc-by-category.svg" alt="KYC by category across 81 cross-chain swap apps: THORChain and Maya front-ends 6 of 6 no KYC; aggregators 20 no KYC, 1 risk-based; wallets 25 no KYC, 10 risk-based; instant exchanges 15 of 15 risk-based; exchange comparison sites 4 of 4 risk-based." width="860" height="442" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">Every instant exchange and every exchange comparison site can hold a flagged swap. Protocol front-ends and almost all aggregators cannot.</figcaption>
</figure>

## Custody decides it

Sort the same 81 apps by who holds the coins during the swap and the pattern is exact:

<figure style="margin:28px 0">
  <a href="/blog/charts/swap-kyc-by-custody.svg"><img src="/blog/charts/swap-kyc-by-custody.svg" alt="KYC by custody across 81 cross-chain swap apps: non-custodial 45 of 45 no KYC; hybrid 6 no KYC and 6 risk-based; custodial 24 of 24 risk-based." width="860" height="348" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">All 45 non-custodial apps have no KYC. All 24 custodial apps can hold a swap for KYC. Hybrid apps split down the middle.</figcaption>
</figure>

- **All 45 non-custodial apps: no KYC.** Not one of them has a mechanism to hold your coins, so not one of them can make release depend on your identity.
- **All 24 custodial apps: risk-based KYC.** Not one of them runs a deposit address without an AML check behind it.
- **The 12 hybrid apps split 6 and 6.** Six (Bitcoin.com Wallet, Cake Wallet, Trezor Suite, Zengo, RocketX and the comparison site CypherGoat) say in their own terms that a swap can be held. The other six (Exodus, imToken, Ledger Wallet, Magic Eden Wallet, Rango and Rubic) say nothing about holds, so we record them as no KYC. But when one of them hands your swap to an instant exchange, that exchange's AML policy applies all the same.

So the practical question is not "does this app do KYC?" but "will my coins sit in someone's wallet?" If the answer is no, there is nobody who can hold them.

## What the instant exchanges say

All 15 instant exchanges in the dataset are custodial and risk-based. Their own policies are specific about when and how a swap is stopped:

- **ChangeNOW** halts flagged swaps and verifies identity through SumSub.
- **Changelly** asks for a passport for swaps up to €10,000 per 48 hours, and more documents beyond that.
- **ChangeHero** notes that the only point at which a swap can be paused is after your funds arrive.
- **Exolix**'s AML policy lets it suspend a transaction without telling you it has been flagged.
- **SideShift.ai** has no accounts, but geoblocks some countries outright.
- **Houdini Swap** routes each swap through two exchanges for privacy, which means two custodians and two AML checks.

The same rules reach every wallet and site that sends swaps to these exchanges: Atomic Wallet, Coinomi, Guarda, Stack Wallet, Tangem and Xverse send all their cross-chain swaps there, and Atomic says KYC can be requested on large swaps. **RocketX**, the one aggregator on the list, mixes exchange liquidity into its routes and says in its own FAQ that suspicious swaps are put on hold for verification.

## The comparison sites that rate KYC risk

If you do use an instant exchange, two of the comparison sites make the risk visible before you send:

- **Trocador** rates every partner exchange from A to D for KYC risk, and refunds you if an exchange fails to deliver without a documented AML reason, except on D-rated exchanges.
- **SwapSpace** shows a KYC-likelihood indicator on each offer.

Neither changes the mechanics: once you pick an exchange, your coins go to it. But they turn an invisible risk into a label you can read.

## All 30 apps that can hold a swap for KYC

| App | Type | Custody mid-swap | Routes through |
| --- | --- | --- | --- |
| Alfacash | Instant exchange | Custodial | Own liquidity |
| Changee | Instant exchange | Custodial | Exchange partners |
| ChangeHero | Instant exchange | Custodial | Exchange partners |
| Changelly | Instant exchange | Custodial | Exchange partners |
| ChangeNOW | Instant exchange | Custodial | Own liquidity and exchange partners |
| Exolix | Instant exchange | Custodial | Exchange partners |
| FixedFloat | Instant exchange | Custodial | Own liquidity |
| Godex | Instant exchange | Custodial | Exchange partners |
| Houdini Swap | Instant exchange | Custodial | Two-hop exchange routing for privacy |
| LetsExchange | Instant exchange | Custodial | Exchange partners |
| Quickex | Instant exchange | Custodial | Exchange partners |
| SideShift.ai | Instant exchange | Custodial | Own liquidity |
| SimpleSwap | Instant exchange | Custodial | Exchange partners |
| StealthEX | Instant exchange | Custodial | Exchange partners |
| Swapter | Instant exchange | Custodial | Exchange partners |
| CypherGoat | Exchange comparison site | Hybrid | 20+ instant exchanges plus THORChain |
| SwapSpace | Exchange comparison site | Custodial | Compares instant exchanges |
| Swapzone | Exchange comparison site | Custodial | Compares instant exchanges |
| Trocador | Exchange comparison site | Custodial | Compares instant exchanges, rates KYC risk |
| Atomic Wallet | Wallet | Custodial | ChangeNOW |
| Bitcoin.com Wallet | Wallet | Hybrid | Verse DEX, SideShift, ChangeNOW, FixedFloat and others (14 providers) |
| Cake Wallet | Wallet | Hybrid | ChangeNOW, Exolix, Trocador, SideShift, SwapTrade, LetsExchange, SimpleSwap, StealthEX, XOSwap; Chainflip, NEAR Intents, Jupiter, Swaps.xyz |
| Coinomi | Wallet | Custodial | Changelly, n.exchange |
| Guarda | Wallet | Custodial | Instant-exchange partners |
| Stack Wallet | Wallet | Custodial | ChangeNOW, Trocador |
| Tangem | Wallet | Custodial | Changelly, ChangeNOW, ChangeHero, SimpleSwap (cross-chain); 1inch, OKX DEX, LI.FI, Jupiter (same-chain) |
| Trezor Suite | Wallet | Hybrid | ChangeHero, Changelly, ChangeNOW, Godex, SideShift.ai (custodial) and 1inch, LI.FI |
| Xverse | Wallet | Custodial | Changelly (EVM and Solana to BTC) |
| Zengo | Wallet | Hybrid | Changelly, THORChain, Swaps.xyz |
| RocketX | Aggregator | Hybrid | DEXes, bridges and CEX liquidity |

Source: [Cross-Chain Swap Apps dataset v1.2.0](https://github.com/ShieldZCash/cross-chain-swap-dataset), checked 15 December 2026. Download it as [JSON](/blog/data/cross-chain-swaps-2026.json) or [CSV](/blog/data/cross-chain-swaps-2026.csv), CC BY 4.0.

## How to swap without a KYC hold

1. **Choose a non-custodial route.** THORChain and Maya front-ends, protocol-based aggregators, and wallets that route through protocols (THORChain, Chainflip, NEAR Intents, Relay, Across, deBridge, LI.FI) leave no deposit address for anyone to hold.
2. **Read the provider name on the quote.** If it is an exchange (Changelly, ChangeNOW, ChangeHero, SimpleSwap, SideShift, Godex, FixedFloat, Exolix, LetsExchange), your coins will go to that company first and its AML policy applies.
3. **If you must use an exchange, check its rating first.** Trocador's A to D scale and SwapSpace's indicator exist for exactly this.
4. **Know your options if a swap is held.** In the policies we read, a held swap ends one of two ways: you complete verification and the swap goes through, or you ask for a refund, which exchanges usually send to the address you paid from. Keep your deposit transaction ID and order number.

A KYC check is not a sign that an exchange is a scam. It is how a custodial business manages its own legal risk. But it is a risk you take on only when you hand your coins to that business, and the app rarely says which kind of swap you are getting.

## Where Shieldz Swap fits

Shieldz publishes the dataset, and [Shieldz Swap](https://swap.shieldz.cash) is one of the 81 rows, held to the same rules. It is **non-custodial with no KYC**: it asks NEAR Intents, Chainflip and Relay for a price at the same moment, and you send from your own wallet (including a Ledger, Trezor or Keystone) into the protocol you pick. There is no account and no deposit address of ours. The fee is **0.15%**, shown on every quote (0.05% on swaps of $500,000 or more, except Chainflip routes).

Where it is weaker: three protocols and 45 chains. Coins that no protocol supports, Monero being the obvious one, are only reachable through instant exchanges. For those, a custodial route with a KYC-rated exchange is the honest answer.

## FAQ

**Do crypto swap apps require KYC?**
Not up front. None of the 81 cross-chain swap apps in our December 2026 dataset requires an account or ID before a swap. But 30 of them (37%) can hold a flagged swap after your coins arrive until you verify your identity.

**Which swap apps can ask for KYC?**
All 15 instant exchanges (including ChangeNOW, Changelly, ChangeHero, SimpleSwap, FixedFloat and Exolix), all 4 exchange comparison sites, 10 of 35 wallets (such as Tangem, Atomic, Guarda, Coinomi and Xverse) and one aggregator, RocketX. In every case the swap passes through a custodial exchange.

**Which swap apps never hold a swap for KYC?**
The 45 non-custodial apps, including THORChain and Maya front-ends, protocol aggregators and wallets that route only through protocols. They never receive your coins, so they have nothing to hold.

**What happens if my swap is held for KYC?**
The exchange pauses it after your deposit arrives. In the policies we read, you can complete identity verification so the swap goes through, or request a refund, usually to the address you paid from.

**Is a no-KYC swap legal?**
Swapping from your own wallet through a non-custodial protocol is how decentralized exchanges work and is legal in most countries. You remain responsible for your own tax and reporting obligations where you live.

## Swap without a deposit address

[Open Shieldz Swap](https://swap.shieldz.cash) with the wallet you already use: three non-custodial routes side by side, no account, and the amount you receive after every fee. Not sure which app fits? [Which cross-chain swap app should you use?](/blog/best-cross-chain-swap-app) More from the same data: [the wallets that hand swaps to exchanges](/blog/are-wallet-swaps-custodial), the monthly [Cross-Chain Swap Cost Index](/blog/cross-chain-swap-cost-index), and [how to swap from a hardware wallet](/blog/swap-crypto-with-hardware-wallet). Accepting crypto rather than swapping it? See [how to accept crypto payments without KYC](/blog/accept-crypto-payments-without-kyc).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "Do crypto swap apps require KYC?", "acceptedAnswer": { "@type": "Answer", "text": "Not up front. None of the 81 cross-chain swap apps in the Shieldz December 2026 dataset requires an account or ID before a swap. But 30 of them (37%) can hold a flagged swap after your coins arrive until you verify your identity." } },
    { "@type": "Question", "name": "Which swap apps can ask for KYC?", "acceptedAnswer": { "@type": "Answer", "text": "All 15 instant exchanges (including ChangeNOW, Changelly, ChangeHero, SimpleSwap, FixedFloat and Exolix), all 4 exchange comparison sites, 10 of 35 wallets (such as Tangem, Atomic, Guarda, Coinomi and Xverse) and one aggregator, RocketX. In every case the swap passes through a custodial exchange." } },
    { "@type": "Question", "name": "Which swap apps never hold a swap for KYC?", "acceptedAnswer": { "@type": "Answer", "text": "The 45 non-custodial apps, including THORChain and Maya front-ends, protocol aggregators and wallets that route only through protocols. They never receive your coins, so they have nothing to hold." } },
    { "@type": "Question", "name": "What happens if my swap is held for KYC?", "acceptedAnswer": { "@type": "Answer", "text": "The exchange pauses it after your deposit arrives. In the policies reviewed, you can complete identity verification so the swap goes through, or request a refund, usually to the address you paid from." } },
    { "@type": "Question", "name": "Is a no-KYC swap legal?", "acceptedAnswer": { "@type": "Answer", "text": "Swapping from your own wallet through a non-custodial protocol is how decentralized exchanges work and is legal in most countries. You remain responsible for your own tax and reporting obligations where you live." } }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "None of 81 cross-chain swap apps requires KYC before a swap, but 30 (37%) can hold a flagged swap for identity verification; all 24 custodial apps can, and none of the 45 non-custodial apps can.",
  "firstAppearance": { "@type": "CreativeWork", "url": "https://shieldz.cash/blog/do-cross-chain-swap-apps-require-kyc", "author": { "@type": "Organization", "name": "Shieldz" } },
  "isBasedOn": "https://github.com/ShieldZCash/cross-chain-swap-dataset"
}
</script>
