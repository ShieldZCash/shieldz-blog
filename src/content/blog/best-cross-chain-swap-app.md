---
title: "Which Cross-Chain Swap App Should You Use? A Decision Guide From 81 Apps (December 2026)"
seoTitle: "Best Cross-Chain Swap App? Pick by What You Need (2026)"
description: "There is no single best cross-chain swap app. Pick by what you swap, where your coins sit and what you can accept. A decision guide built on 81 apps and live quotes."
pubDate: 2026-12-17
author: "Deniz Yanbollu"
tags: ["best cross-chain swap", "cross-chain swap", "no kyc swap", "non-custodial", "bitcoin swap", "data"]
eyebrow: "Guide"
image: "https://shieldz.cash/blog/og/best-cross-chain-swap-app.png"
---

**There is no single best cross-chain swap app. The right one depends on three questions: what you are swapping (native Bitcoin, stablecoins between networks, or tokens between EVM chains), whether you accept a company holding your coins during the swap, and how much you will pay for the convenience.** Answer those three and the 81 active apps in our dataset narrow to a handful.

This guide uses the December 2026 edition of the open [Cross-Chain Swap Apps dataset](https://github.com/ShieldZCash/cross-chain-swap-dataset) (v1.2.0, 81 active apps, each fee linked to its source) and live quotes from the [Cross-Chain Swap Cost Index](https://swap.shieldz.cash/fee-index), which prices 13 popular pairs at $1,000 every hour.

**Disclosure:** Shieldz publishes the dataset and runs one of the 81 apps, Shieldz Swap. It is held to the same fields and sources as every other app, and this guide says where it is not the right pick.

## The short answer

| If you want to... | Look at | Why |
|---|---|---|
| Swap native BTC to ETH, SOL or USDT with no account | Non-custodial apps with native Bitcoin: Shieldz Swap (0.15%), KyberSwap (0.1%), ASGARDEX (0.3%), THORSwap (0.5%) | No deposit address held by a company, so nothing can be frozen for KYC |
| Move USDT between Tron, Ethereum and BNB Chain | A non-custodial router that reaches Tron, or an instant exchange if you accept custody | Few non-custodial apps reach Tron; instant exchanges do, but all 15 can hold a swap for KYC |
| Move tokens between EVM chains (Ethereum, Base, Arbitrum) | EVM aggregators: KyberSwap (0.1%), Shieldz Swap (0.15%), Jumper (0.25%) | Competitive, deep routes; fees are low on all of them |
| Swap from a Ledger, Trezor or Keystone | An app that signs on the device without a wallet's own swap fee | Wallet swaps charge a median 0.94% |
| Pay the lowest possible price on BTC/ETH and you already have a verified exchange account | A centralized exchange | Trading fees of 0.1% or less, but an account, KYC and custody |
| Buy with a card or cash out to a bank | An on-ramp or exchange | No cross-chain swap app here handles fiat |

The rest of this page explains each row, with the numbers behind it.

## 1. Native Bitcoin, no account

Most people asking for a cross-chain swap want to turn real Bitcoin into ETH, SOL or a stablecoin, or the other way round, without opening an exchange account. 53 of the 81 apps can move native BTC. Only 18 of those 53 do it **without custody and without KYC**: the app never receives your coins, so it has nothing to freeze.

Of those 18, eight publish a fee that can be checked:

| App | Fee | Routes through |
|---|---|---|
| KyberSwap | 0.10% | NEAR Intents, Across, Relay and others |
| Shieldz Swap | 0.15% | NEAR Intents, Chainflip, Relay and others, compared on every quote |
| ASGARDEX | 0.30% | THORChain, Maya, Chainflip, NEAR Intents |
| LeoDex | 0.45% | THORChain, Chainflip, Maya, NEAR Intents, Relay |
| THORSwap | 0.50% | THORChain, Maya, Chainflip |
| Vultisig | 0.50% | THORChain, Maya, LI.FI |
| THORWallet | 1.25% | THORChain, Maya |
| BitBox (wallet) | 1.50% | SwapKit (NEAR Intents) |

The fee an app publishes is only part of the cost. Network fees, the protocol's own fee and price impact come on top, so compare the amount you receive, not the headline fee. On December 17, 2026 at 20:13 UTC, a $1,000 swap of **BTC to ETH** on Shieldz Swap cost **0.45% all-in** through NEAR Intents, with Relay at 0.88%; **BTC to SOL** cost 0.45% and **BTC to USDT on Tron** 0.51%. The [cost index](https://swap.shieldz.cash/fee-index) updates these every hour.

**Pick Shieldz Swap here if** you want to send from any wallet without connecting it (you can pay a deposit address straight from a hardware wallet or another app), see several protocols priced side by side, and pay a flat 0.15%. **Pick a THORChain front-end** if you want THORChain's pools specifically. **Pick KyberSwap** if you are already in an EVM wallet and the pair is one it routes well.

## 2. USDT between Tron, Ethereum and BNB Chain

USDT on Tron (TRC-20) and USDT on Ethereum (ERC-20) are the same dollar on two networks, and a plain transfer cannot cross between them. This is where most people end up at an instant exchange, because many non-custodial apps do not reach Tron at all.

The trade-off is custody. All 15 instant exchanges in the dataset take your USDT into their own wallet first, and all 15 can hold a swap that their compliance system flags until you verify your identity ([details](/blog/do-cross-chain-swap-apps-require-kyc)). A non-custodial route avoids that: on December 17, moving $1,000 of **USDT from TRC-20 to ERC-20** on Shieldz Swap cost **0.42% all-in** through Relay and arrived in seconds; ERC-20 to TRC-20 cost 0.41%.

## 3. Between EVM chains

Moving ETH or USDC between Ethereum, Base, Arbitrum and other EVM chains is the most competitive corner of the market. Aggregators with verified fees here include KyberSwap (0.1%), Shieldz Swap (0.15%), Jumper / LI.FI (0.25%), SushiSwap (0.35%) and Matcha (0.4%). Costs are low across the board: **USDC from Ethereum to Base** cost **0.17% all-in** on Shieldz Swap on December 17.

**Pick whichever you already use.** The gap between good EVM aggregators is small; what matters more is avoiding the wallet's built-in swap, below.

## 4. From a hardware wallet

The swap button inside a wallet is the most expensive place to swap. Wallets that publish a fee charge a median **0.94%**: MetaMask 0.875%, Phantom 0.85%, Base App 1%, BitBox 1.5%, Bitcoin.com Wallet and Magic Eden Wallet 2%. And 14 of the 35 wallets in the dataset pass your swap to a custodial exchange behind the button ([which ones](/blog/are-wallet-swaps-custodial)).

With Shieldz Swap you can swap native BTC, SOL and ZEC from a Ledger, Trezor or Keystone, with every swap approved on the device's screen ([how it works](/blog/swap-crypto-with-hardware-wallet)).

## 5. When a centralized exchange is the better choice

If you already have a verified account on a large exchange and you are swapping a liquid pair like BTC to ETH, the exchange's trading fee (often 0.1% or less) can beat any cross-chain route. The costs are elsewhere: identity checks, your coins held by the exchange while it swaps, withdrawal fees, and the chance a withdrawal is paused. If none of that bothers you, use the exchange.

## 6. Where Shieldz Swap is not the answer

- **Fiat.** Shieldz Swap has no card purchases and no bank withdrawals.
- **A fixed rate locked before you send.** Shieldz quotes are estimates until the swap confirms; some instant exchanges sell fixed rates, with custody.
- **The very lowest published fee.** KyberSwap (0.1%) and Coin98 (0.1%) publish lower fees than Shieldz Swap's 0.15%. The all-in cost on a given pair can still differ either way, so compare the amount received.
- **When its routes are down.** Every router depends on the protocols behind it. On December 17, Chainflip and MAYAChain were refusing new swaps through Shieldz Swap, which routed through NEAR Intents and Relay instead. The live view is at [swap.shieldz.cash/status](https://swap.shieldz.cash/status).

## How to check any app before you swap

1. **Find out who holds the coins.** If you send to a deposit address the app controls, it is custodial and can hold your swap. If you sign into a protocol contract, vault or solver escrow, it is not.
2. **Compare the amount you receive, not the fee.** Quote the same amount on two apps and compare the output.
3. **Check that the route is up.** A halted protocol is a refunded or delayed swap.
4. **Start small** on an app you have not used before.

Swapping native Bitcoin and unsure about THORChain? See [THORChain alternatives for native BTC swaps](https://shieldz.cash/blog/thorchain-alternatives-native-bitcoin-swaps), with live quotes and the 2026 hacks.

## FAQ

**What is the best cross-chain swap app?**
It depends on what you swap. For native Bitcoin without an account, the non-custodial, no-KYC apps with the lowest published fees are KyberSwap (0.1%), Shieldz Swap (0.15%) and ASGARDEX (0.3%). For USDT between Tron and other networks, a non-custodial router like Shieldz Swap avoids the custody and KYC holds of instant exchanges. For the lowest price on a liquid pair with an existing verified account, a centralized exchange.

**What is the cheapest way to swap BTC to ETH without KYC?**
Use a non-custodial app that reaches native Bitcoin and compare the amount received. On December 17, 2026, a $1,000 BTC to ETH swap on Shieldz Swap cost 0.45% all-in through NEAR Intents, including its 0.15% fee. Live figures are at swap.shieldz.cash/fee-index.

**Are cross-chain swap apps safe?**
Non-custodial apps never hold your coins, so they cannot freeze them; the risk sits with the protocol that executes the swap, which refunds a swap it cannot complete. Custodial apps (24 of 81) hold your coins during the swap and can pause it for KYC.

**How much does a cross-chain swap cost?**
On December 17, 2026, a $1,000 swap on 13 popular pairs cost a median 0.45% all-in on Shieldz Swap, from 0.17% (USDC Ethereum to Base) to 0.77% (ZEC to BTC). Published app fees across 23 apps have a median of 0.5%, and wallets charge a median 0.94%.

**Which swap apps do not require KYC?**
None of the 81 asks for ID up front, but 30 can hold a flagged swap until you verify. The 45 non-custodial apps, including Shieldz Swap, THORChain front-ends and most aggregators, cannot hold a swap because they never receive your coins.

## Try it

[Open Shieldz Swap](https://swap.shieldz.cash), pick two coins and see every route priced side by side, with the amount you receive after every fee. Check the hourly [route status](https://swap.shieldz.cash/status) and [cost index](https://swap.shieldz.cash/fee-index) first, or read the full [81-app comparison](/blog/81-cross-chain-swap-apps-compared-december-2026).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "What is the best cross-chain swap app?", "acceptedAnswer": { "@type": "Answer", "text": "It depends on what you swap. For native Bitcoin without an account, the non-custodial, no-KYC apps with the lowest published fees are KyberSwap (0.1%), Shieldz Swap (0.15%) and ASGARDEX (0.3%). For USDT between Tron and other networks, a non-custodial router like Shieldz Swap avoids the custody and KYC holds of instant exchanges. For the lowest price on a liquid pair with an existing verified account, a centralized exchange." } },
    { "@type": "Question", "name": "What is the cheapest way to swap BTC to ETH without KYC?", "acceptedAnswer": { "@type": "Answer", "text": "Use a non-custodial app that reaches native Bitcoin and compare the amount received. On December 17, 2026, a $1,000 BTC to ETH swap on Shieldz Swap cost 0.45% all-in through NEAR Intents, including its 0.15% fee. Live figures are at https://swap.shieldz.cash/fee-index." } },
    { "@type": "Question", "name": "Are cross-chain swap apps safe?", "acceptedAnswer": { "@type": "Answer", "text": "Non-custodial apps never hold your coins, so they cannot freeze them; the risk sits with the protocol that executes the swap, which refunds a swap it cannot complete. Custodial apps (24 of 81) hold your coins during the swap and can pause it for KYC." } },
    { "@type": "Question", "name": "How much does a cross-chain swap cost?", "acceptedAnswer": { "@type": "Answer", "text": "On December 17, 2026, a $1,000 swap on 13 popular pairs cost a median 0.45% all-in on Shieldz Swap, from 0.17% (USDC Ethereum to Base) to 0.77% (ZEC to BTC). Published app fees across 23 apps have a median of 0.5%, and wallets charge a median 0.94%." } },
    { "@type": "Question", "name": "Which swap apps do not require KYC?", "acceptedAnswer": { "@type": "Answer", "text": "None of the 81 asks for ID up front, but 30 can hold a flagged swap until you verify. The 45 non-custodial apps, including Shieldz Swap, THORChain front-ends and most aggregators, cannot hold a swap because they never receive your coins." } }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "Of 81 cross-chain swap apps, 18 swap native Bitcoin without custody or KYC; among the 8 of those that publish a fee, the lowest are KyberSwap (0.1%), Shieldz Swap (0.15%) and ASGARDEX (0.3%).",
  "firstAppearance": { "@type": "CreativeWork", "url": "https://shieldz.cash/blog/best-cross-chain-swap-app", "author": { "@type": "Organization", "name": "Shieldz" } },
  "isBasedOn": "https://github.com/ShieldZCash/cross-chain-swap-dataset"
}
</script>
