---
title: "Is Your Wallet's Swap Custodial? 14 of 35 Wallets Hand Cross-Chain Swaps to an Exchange (2026)"
seoTitle: "Are Wallet Swaps Custodial? 14 of 35 Are (2026 Data)"
description: "14 of 35 crypto wallets send some or all cross-chain swaps through a custodial exchange. Which ones, what they charge, and how to spot it on the quote."
pubDate: 2026-12-16
author: "Deniz Yanbollu"
tags: ["wallet swap", "custodial swap", "cross-chain swap", "non-custodial", "hardware wallet", "data"]
eyebrow: "Data"
image: "https://shieldz.cash/blog/og/are-wallet-swaps-custodial.png"
---

**Is your wallet's swap custodial? For 14 of the 35 wallets we checked, the answer is yes, at least for some cross-chain swaps.** Your keys stay on your phone or hardware device, but when you press "swap" from one chain to another, your coins are sent to an exchange's deposit address, and you wait for that exchange to send the other coin back. 6 wallets do this for every cross-chain swap, 8 more do it on some routes, and only 2 of those 14 publish a fee you can check.

These numbers come from the December 2026 edition of our open [Cross-Chain Swap Apps dataset](https://github.com/ShieldZCash/cross-chain-swap-dataset) (v1.2.0, every row re-checked on 15 December 2026), which covers 81 swap apps, 35 of them wallets. The full study is [81 cross-chain swap apps compared (December 2026)](/blog/81-cross-chain-swap-apps-compared-december-2026). This post zooms in on one question from it: what happens to your coins when the swap button is inside your wallet.

## Self-custody wallet, custodial swap

A wallet being "self-custody" describes who holds the keys. It says nothing about who holds the coins during a swap. There are two ways a wallet can move you from, say, ETH to BTC:

- **Non-custodial route.** Your wallet signs a transaction into a smart contract, a protocol vault (THORChain, Chainflip) or a solver escrow (NEAR Intents, Relay). Code holds the coins in flight, and a failed swap refunds by code.
- **Custodial route.** Your wallet sends your coins to a deposit address owned by an instant exchange (Changelly, ChangeNOW, ChangeHero, SimpleSwap and similar). A company now holds them, and you are trusting it to send the other coin. If its compliance system flags the deposit, the swap can stop until you verify your identity.

Exodus says it plainly in its own help center: during a swap, "your chosen crypto is sent to the wallet of the third-party exchange API provider". That is the custodial route, built into a self-custody wallet.

<figure style="margin:28px 0">
  <a href="/blog/charts/wallet-swap-custody-map.svg"><img src="/blog/charts/wallet-swap-custody-map.svg" alt="Custody during a cross-chain swap for 35 wallets. Non-custodial (21): Backpack, Base App, Binance Wallet, BitBox, Bitget Wallet, Brave Wallet, Coin98, Edge Wallet, Gem Wallet, KeepKey, Keplr, MetaMask, OKX Wallet, Phantom, Rabby Wallet, Rainbow, SafePal, TokenPocket, Trust Wallet, Unstoppable Wallet, Zerion. Hybrid (8): Bitcoin.com Wallet, Cake Wallet, Exodus, imToken, Ledger Wallet, Magic Eden Wallet, Trezor Suite, Zengo. Custodial (6): Atomic Wallet, Coinomi, Guarda, Stack Wallet, Tangem, Xverse." width="900" height="686" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">21 wallets keep cross-chain swaps in contracts, vaults or escrow. 8 mix exchanges into their route list. 6 send every cross-chain swap to an exchange.</figcaption>
</figure>

## The 6 wallets where every cross-chain swap goes through an exchange

- **Tangem** says cross-chain swaps only appear with its centralized providers: Changelly, ChangeNOW, ChangeHero and SimpleSwap. Same-chain swaps use DEX aggregators, cross-chain swaps do not.
- **Xverse** sends EVM and Solana to BTC swaps through Changelly, with a fixed 10% slippage tolerance.
- **Atomic Wallet** routes through ChangeNOW and says KYC can be requested on large swaps.
- **Coinomi** uses Changelly and n.exchange, which price their fee into the rate.
- **Guarda** uses instant-exchange partners. Its fee article (partners at about 0.5%) was removed in December 2026; its current pages say each exchange sets its own fee.
- **Stack Wallet** uses ChangeNOW and Trocador and adds "a tiny fee" of its own, with no percentage published.

## The 8 wallets that mix exchanges with protocols

These show one "best rate" list in which some offers are protocols and some are exchanges. Which one you get depends on the pair and the moment.

- **Ledger Wallet**: 15+ providers, including Uniswap, 1inch, NEAR Intents and THORChain, next to Changelly and Exodus. Ledger's developer docs give the quote formula (partner rate x (1 - Ledger fee - partner fee) - withdrawal fee), but neither fee size is published.
- **Trezor Suite**: ChangeHero, Changelly, ChangeNOW, Godex and SideShift (custodial) alongside 1inch and LI.FI.
- **Exodus**: third-party exchange providers plus XO Swap (DEXes, bridges, market makers). Exodus takes a share of the spread, advertised as starting at 0.5%.
- **Cake Wallet**: nine instant exchanges plus Chainflip, NEAR Intents, Jupiter and Swaps.xyz.
- **Zengo**: Changelly, THORChain and Swaps.xyz. Its help center says up to 4% processing fee, its product page says 0.5% plus a spread.
- **Bitcoin.com Wallet**: Verse DEX with a 2% service fee on cross-chain swaps, plus a CEX mode via SideShift and ChangeNOW.
- **Magic Eden Wallet**: XO Swap, with a 2% platform fee on cross-chain swaps, the highest published cross-chain fee in the whole dataset.
- **imToken**: bridges such as Bridgers (SWFT), Tokenlon and cBridge, each with its own fee.

## Exchange-routed wallets rarely tell you the price

Fee transparency is poor across wallets in general: only 8 of 35 state a fee we could verify on a current official page. But it is worst exactly where custody is weakest.

<figure style="margin:28px 0">
  <a href="/blog/charts/wallet-swap-fee-transparency.svg"><img src="/blog/charts/wallet-swap-fee-transparency.svg" alt="Fee transparency by custody across 35 wallets: non-custodial 6 verified fee, 3 no fee of its own, 12 unpublished; hybrid 2 verified, 6 unpublished; custodial 0 verified, 3 no fee of its own, 3 unpublished." width="860" height="368" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">Of the 14 wallets that can route through an exchange, only Bitcoin.com Wallet and Magic Eden Wallet state a fee we could verify, and both charge 2%.</figcaption>
</figure>

None of the 6 fully custodial wallets publishes a verifiable fee. Three of them (Atomic, Coinomi, Guarda) say they add nothing themselves, which means the whole cost is set by the exchange partner and only visible in the quote. We record those as "no fee of its own", not as 0%, because an instant exchange's spread can include a commission paid back to the wallet.

## What the wallets that do publish a fee charge

<figure style="margin:28px 0">
  <a href="/blog/charts/wallet-swap-verified-fees.svg"><img src="/blog/charts/wallet-swap-verified-fees.svg" alt="Verified cross-chain swap fees of 8 wallets, lowest first: Coin98 0.1%, Shieldz Swap (ours, not a wallet) 0.15%, Zerion 0.67%, Phantom 0.85%, MetaMask 0.875%, Base App 1%, BitBox 1.5%, Bitcoin.com Wallet 2%, Magic Eden Wallet 2%." width="860" height="554" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">The median verified wallet fee is 0.94%, almost four times the 0.25% median of swap aggregators. Shieldz Swap is shown in green for reference; it is an aggregator, not a wallet.</figcaption>
</figure>

The median of the 8 verified wallet fees is **0.94%**, about $9.40 on a $1,000 swap before network fees. The cheapest, Coin98 at 0.1%, applies only to the tokens its own SpaceGate bridge lists. The two most expensive are both hybrid wallets. Each wallet with a verified fee has its own page with the source and date: [Zerion](/blog/swap-apps/zerion), [Phantom](/blog/swap-apps/phantom), [MetaMask](/blog/swap-apps/metamask), [Base App](/blog/swap-apps/base-app), [BitBox](/blog/swap-apps/bitbox), [Bitcoin.com Wallet](/blog/swap-apps/bitcoin-com-wallet), [Magic Eden Wallet](/blog/swap-apps/magic-eden-wallet) and [Coin98](/blog/swap-apps/coin98). For a dollar-by-dollar comparison of the big wallets, see [crypto swap fees compared](/blog/crypto-swap-fees-compared).

## Hardware wallets are not an exception

People buy a hardware wallet to stop trusting third parties with their coins, so this is the group where custodial swaps surprise most:

| Hardware wallet | Cross-chain swap custody | Routes |
| --- | --- | --- |
| Tangem | Custodial | Changelly, ChangeNOW, ChangeHero, SimpleSwap |
| Ledger Wallet | Hybrid | 15+ providers, protocols and exchanges mixed |
| Trezor Suite | Hybrid | 5 instant exchanges plus 1inch and LI.FI |
| BitBox | Non-custodial | SwapKit (NEAR Intents), flat 1.5% |
| KeepKey | Non-custodial | THORChain, Maya, Relay, 0x, Chainflip |
| SafePal | Non-custodial | deBridge, Orbiter and others |

The device still signs every transaction, so nobody can take coins you did not send. But on a custodial route, the transaction you sign is a plain transfer to an exchange's address, and from that moment the outcome depends on that company. If you want to keep your device and avoid that step, see [how to swap crypto with a hardware wallet](/blog/swap-crypto-with-hardware-wallet): Ledger, Trezor and Keystone can sign non-custodial cross-chain swaps straight from the browser.

## How to tell which route you got

You do not need our dataset to check a single swap. Before you confirm:

1. **Read the provider name on the quote.** Most wallets show it. A protocol name (THORChain, Chainflip, NEAR Intents, Relay, Across, deBridge, LI.FI) means a non-custodial route. An exchange name (Changelly, ChangeNOW, ChangeHero, SimpleSwap, SideShift, Godex, FixedFloat, Exolix, LetsExchange) means your coins go to that company first.
2. **Look at what you are signing.** A non-custodial swap usually calls a contract or deposits into a protocol vault with a memo. A custodial one is a plain send to an address you have never seen, often with an order ID.
3. **Check the terms for "AML" or "verification".** Instant exchanges keep the right to hold a flagged deposit until you pass KYC or accept a refund. All 15 instant exchanges in our dataset work this way, and so do the wallets that route through them: 10 of the 35 wallets have risk-based KYC for that reason. Across all 81 apps the pattern is exact, see [do crypto swap apps require KYC?](/blog/do-cross-chain-swap-apps-require-kyc)
4. **Compare the amount received, not the fee line.** When a wallet publishes no fee, the cost is in the rate. The only fair comparison is how much of the other coin arrives.

<figure style="margin:28px 0">
  <a href="/blog/img/swap-route-picker.png"><img src="/blog/img/swap-route-picker.png" alt="The Shieldz Swap form for 1.25 ETH to USDC with the route list open: Relay marked Best at 3,110.16 USDC in about 24 seconds, Chainflip at 3,112.63 USDC (+0.08%) in about 168 seconds, and NEAR Intents at 3,109.14 USDC (-0.03%) in about 54 seconds." width="508" height="770" loading="lazy" style="width:100%;max-width:508px;height:auto;border-radius:16px;border:1px solid #262626;display:block;margin:0 auto" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">What a route list that names the protocol looks like: every option is a non-custodial protocol, with the amount you receive and the time it takes.</figcaption>
</figure>

## All 35 wallets

Custody describes who holds your coins while the swap is in flight, not who holds the keys. "Wallet fee" is what the wallet adds on top of the route; "partner sets cost" means the wallet claims no fee of its own and the full cost is in the partner's rate.

| Wallet | Custody mid-swap | KYC | Wallet fee | Routes through |
| --- | --- | --- | --- | --- |
| Atomic Wallet | Custodial | Risk-based | None claimed, partner sets cost | ChangeNOW |
| Coinomi | Custodial | Risk-based | None claimed, partner sets cost | Changelly, n.exchange |
| Guarda | Custodial | Risk-based | None claimed, partner sets cost | Instant-exchange partners |
| Stack Wallet | Custodial | Risk-based | Not published | ChangeNOW, Trocador |
| Tangem | Custodial | Risk-based | Not published | Changelly, ChangeNOW, ChangeHero, SimpleSwap (cross-chain); 1inch, OKX DEX, LI.FI, Jupiter (same-chain) |
| Xverse | Custodial | Risk-based | Not published | Changelly (EVM and Solana to BTC) |
| Bitcoin.com Wallet | Hybrid | Risk-based | 2% | Verse DEX, SideShift, ChangeNOW, FixedFloat and others (14 providers) |
| Cake Wallet | Hybrid | Risk-based | Not published | ChangeNOW, Exolix, Trocador, SideShift, SwapTrade, LetsExchange, SimpleSwap, StealthEX, XOSwap; Chainflip, NEAR Intents, Jupiter, Swaps.xyz |
| Exodus | Hybrid | None | 0.5% (not verified) | Third-party exchange providers and XO Swap (DEXes, bridges, market makers) |
| imToken | Hybrid | None | Not published | Bridgers (SWFT), Tokenlon, cBridge, Router |
| Ledger Wallet | Hybrid | None | Not published | 15+ providers: Uniswap, 1inch, OKX DEX, NEAR Intents, THORChain (via SwapKit), Velora, Exodus, Changelly |
| Magic Eden Wallet | Hybrid | None | 2% | XO Swap (Exodus) |
| Trezor Suite | Hybrid | Risk-based | Not published | ChangeHero, Changelly, ChangeNOW, Godex, SideShift.ai (custodial) and 1inch, LI.FI |
| Zengo | Hybrid | Risk-based | Not published | Changelly, THORChain, Swaps.xyz |
| Backpack | Non-custodial | None | None claimed, partner sets cost | Wormhole and aggregated bridge routes |
| Base App | Non-custodial | None | 1% | DEX aggregators and Socket (Bungee) for bridging |
| Binance Wallet | Non-custodial | None | Not published | Binance Bridge and third-party bridge providers |
| BitBox | Non-custodial | None | 1.5% | SwapKit (NEAR Intents) |
| Bitget Wallet | Non-custodial | None | Not published | Bridges and aggregators |
| Brave Wallet | Non-custodial | None | None claimed, partner sets cost | LI.FI, NEAR Intents (since v1.88) |
| Coin98 | Non-custodial | None | 0.1% | SpaceGate (own bridge) for listed tokens |
| Edge Wallet | Non-custodial | None | Not published | THORChain, Maya, Rango, LI.FI, SwapKit, 0x |
| Gem Wallet | Non-custodial | None | Not published | 20+ providers incl. THORChain, Chainflip, Relay, Mayan, Uniswap, Jupiter, OKX DEX |
| KeepKey | Non-custodial | None | Not published | THORChain, Maya, Relay, 0x, Chainflip, ShapeShift |
| Keplr | Non-custodial | None | Not published | Skip:Go, Squid |
| MetaMask | Non-custodial | None | 0.875% | Bridge aggregation (several providers) |
| OKX Wallet | Non-custodial | None | 0.5% (not verified) | OKX DEX cross-chain aggregator |
| Phantom | Non-custodial | None | 0.85% | LI.FI (bridges), 0x and Jupiter for the swap legs |
| Rabby Wallet | Non-custodial | None | Not published | Bridge aggregators |
| Rainbow | Non-custodial | None | Not published | Bridge aggregators |
| SafePal | Non-custodial | None | 0.2% (not verified) | deBridge, Orbiter and other providers in SafePal Swap |
| TokenPocket | Non-custodial | None | Not published | Transit Swap aggregator |
| Trust Wallet | Non-custodial | None | 0.7% (not verified) | THORChain, 1inch, Mimic, Axelar (and Harbor per its explorer) |
| Unstoppable Wallet | Non-custodial | None | None claimed, partner sets cost | THORChain, NEAR Intents, 1inch |
| Zerion | Non-custodial | None | 0.67% | LI.FI |

Source: [Cross-Chain Swap Apps dataset v1.2.0](https://github.com/ShieldZCash/cross-chain-swap-dataset), checked 15 December 2026 (a few pages behind bot checks keep their November values). Download it as [JSON](/blog/data/cross-chain-swaps-2026.json) or [CSV](/blog/data/cross-chain-swaps-2026.csv), CC BY 4.0.

## When a custodial swap is still a fair choice

Custodial routes are not a scam by default. Instant exchanges often cover coins no protocol supports (Monero is the obvious case), many have run for years, and for a small swap the risk of a hold is low. Cake Wallet and Stack Wallet use them precisely because their users hold privacy coins that contract-based routes cannot reach. The problem is not that the option exists. It is that the wallet rarely tells you which kind of swap you are about to make, and almost never what it costs.

## Where Shieldz Swap fits

Shieldz publishes this dataset, and [Shieldz Swap](https://swap.shieldz.cash) is one of its 81 rows, held to the same rules. It is an aggregator, not a wallet: you connect the wallet you already use (including a Ledger, Trezor or Keystone), and it asks **NEAR Intents, Chainflip and Relay** for a price at the same moment. Every route is non-custodial, there is no account and no KYC of its own, and the fee is **0.15%**, shown on every quote (0.05% on swaps of $500,000 or more, except Chainflip routes). That is lower than every verified wallet fee except Coin98's token-limited 0.1%.

Where it is weaker: three protocols and 45 chains, where some wallets reach coins it does not, such as Monero through an instant exchange. If you need one of those, the honest answer is a custodial route with your eyes open.

## FAQ

**Are wallet swaps custodial?**
Some are. Of 35 crypto wallets with a built-in cross-chain swap, 6 send every cross-chain swap to a custodial exchange, 8 do it on some routes, and 21 keep the coins in contracts, vaults or escrow the whole way (Shieldz dataset, December 2026).

**Is a swap custodial if my keys never leave my device?**
It can be. Keys decide who can sign, not where the coins go. On a custodial route you sign a normal transfer to an exchange's deposit address, and the exchange holds your coins until it sends the other coin back.

**Which hardware wallets use custodial exchanges for swaps?**
Tangem routes all cross-chain swaps through custodial exchanges. Ledger Wallet and Trezor Suite mix exchanges such as Changelly and ChangeNOW with non-custodial protocols. BitBox, KeepKey and SafePal route through non-custodial protocols.

**Can a wallet swap ask me for KYC?**
Yes, when it routes through an instant exchange. 10 of the 35 wallets can have a swap held for identity verification because a partner exchange flags it. Non-custodial routes have no deposit address for anyone to hold.

**How can I avoid a custodial swap?**
Read the provider name on the quote and pick a protocol route (THORChain, Chainflip, NEAR Intents, Relay, Across, deBridge, LI.FI), or use a non-custodial aggregator such as Shieldz Swap with the wallet you already have.

## Swap without handing your coins to an exchange

[Open Shieldz Swap](https://swap.shieldz.cash) with the wallet you already use, compare three non-custodial routes side by side, and see the amount you receive after every fee. More from the data: the monthly [Cross-Chain Swap Cost Index](/blog/cross-chain-swap-cost-index), every [swap app fee page](/blog/swap-apps), and [how cross-chain swap routing works](/blog/cross-chain-crypto-payments).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "Are wallet swaps custodial?", "acceptedAnswer": { "@type": "Answer", "text": "Some are. Of 35 crypto wallets with a built-in cross-chain swap, 6 send every cross-chain swap to a custodial exchange, 8 do it on some routes, and 21 keep the coins in contracts, vaults or escrow the whole way (Shieldz cross-chain swap dataset v1.2.0, December 2026)." } },
    { "@type": "Question", "name": "Is a swap custodial if my keys never leave my device?", "acceptedAnswer": { "@type": "Answer", "text": "It can be. Keys decide who can sign, not where the coins go. On a custodial route you sign a normal transfer to an exchange's deposit address, and the exchange holds your coins until it sends the other coin back." } },
    { "@type": "Question", "name": "Which hardware wallets use custodial exchanges for swaps?", "acceptedAnswer": { "@type": "Answer", "text": "Tangem routes all cross-chain swaps through custodial exchanges. Ledger Wallet and Trezor Suite mix exchanges such as Changelly and ChangeNOW with non-custodial protocols. BitBox, KeepKey and SafePal route through non-custodial protocols." } },
    { "@type": "Question", "name": "Can a wallet swap ask me for KYC?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, when it routes through an instant exchange. 10 of the 35 wallets can have a swap held for identity verification because a partner exchange flags it. Non-custodial routes have no deposit address for anyone to hold." } },
    { "@type": "Question", "name": "How can I avoid a custodial swap?", "acceptedAnswer": { "@type": "Answer", "text": "Read the provider name on the quote and pick a protocol route (THORChain, Chainflip, NEAR Intents, Relay, Across, deBridge, LI.FI), or use a non-custodial aggregator such as Shieldz Swap with the wallet you already have." } }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "14 of 35 crypto wallets with a built-in cross-chain swap hand some or all cross-chain swaps to a custodial exchange: 6 always, 8 on some routes.",
  "firstAppearance": { "@type": "CreativeWork", "url": "https://shieldz.cash/blog/are-wallet-swaps-custodial", "author": { "@type": "Organization", "name": "Shieldz" } },
  "isBasedOn": "https://github.com/ShieldZCash/cross-chain-swap-dataset"
}
</script>
