---
title: "How to Swap BTC to ZEC Without an Exchange (December 2026)"
description: "Swap BTC to native ZEC with no account. On 2026-12-23, swaps of 0.01 to 2 BTC cost 0.59% to 0.68%, all fees included. Steps, fees, timing and shielding."
pubDate: 2026-11-10
updatedDate: 2026-12-23
author: "Deniz Yanbollu"
tags: ["swap btc to zec", "btc to zec", "bitcoin to zcash", "usdt to zec", "zec to btc", "zcash", "near intents", "maya protocol", "non-custodial"]
eyebrow: "Guide"
swapBanner: true
image: "https://shieldz.cash/blog/og/swap-btc-to-zec.png"
---

**Yes, you can swap BTC to ZEC without an exchange account.** You send bitcoin from any wallet to a one-time deposit address, and native ZEC arrives at your own Zcash address. On 2026-12-23, swapping between 0.01 and 2 BTC on [Shieldz Swap](https://swap.shieldz.cash/swap/btc-to-zec) cost 0.59% to 0.68% of the amount with every fee included, and the quoted time was about 15 minutes.

## The short answer

- **Cost:** 0.1 BTC bought 6.4655 ZEC, a total cost of 0.64% against the market price.
- **Size:** the percentage barely moves from 0.01 BTC to 2 BTC. Under about 0.003 BTC, fixed fees start to show.
- **Time:** quoted at about 15 minutes. A low Bitcoin network fee can make it much longer.
- **What you need:** a transparent Zcash address (`t1`, `t3` or `tex1`) and a Bitcoin address for refunds. No wallet connection and no sign-up.
- **Privacy:** the ZEC lands on a transparent address. Shield it in your wallet afterwards.

Shieldz publishes this guide and runs the swap app in it. The quotes are live measurements with the method stated below, so you can repeat them.

## How to swap BTC to ZEC, step by step

1. **Get a Zcash address.** In your own Zcash wallet, copy the *transparent* address. It starts with `t1`.
2. **Open [BTC to ZEC on Shieldz Swap](https://swap.shieldz.cash/swap/btc-to-zec)** and enter how much bitcoin you want to swap.
3. **Paste your Zcash address** where you receive the coins.
4. **Choose to pay by QR code.** Enter a Bitcoin address you control. It is used only if the swap has to be refunded.
5. **Check the quote:** the ZEC you receive, the minimum you accept and the expected time.
6. **Send the exact BTC amount** to the address shown, within the hour. Pick a network fee that confirms soon.
7. **Wait for the ZEC,** then shield it if you want it private.

Try a small amount first if you have never done this. Bitcoin transactions cannot be reversed.

## What it costs to swap BTC to ZEC

We asked the Shieldz router for quotes from 0.001 to 2 BTC on 2026-12-23, at about 20:15 UTC, and compared each one with the Coinbase spot prices at that moment (BTC near $47,000, ZEC near $722).

<figure style="margin:28px 0">
  <a href="/blog/charts/btc-to-zec-cost-by-size.svg"><img src="/blog/charts/btc-to-zec-cost-by-size.svg" alt="Total cost of swapping BTC to ZEC by size on 2026-12-23: 0.001 BTC 0.99%, 0.003 BTC 0.65%, 0.01 BTC 0.59%, 0.1 BTC 0.64%, 0.5 BTC 0.64%, 1 BTC 0.66%, 2 BTC 0.68%." width="860" height="504" loading="lazy" style="width:100%;height:auto;border-radius:16px"></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">From 0.01 BTC up to 2 BTC, the cost stayed between 0.59% and 0.68%.</figcaption>
</figure>

| You send | About | ZEC received | Total cost |
|---|---|---|---|
| 0.001 BTC | $47 | 0.06442449 | 0.99% |
| 0.003 BTC | $141 | 0.19394292 | 0.65% |
| 0.01 BTC | $470 | 0.64685389 | 0.59% |
| 0.05 BTC | $2,350 | 3.23274303 | 0.64% |
| 0.1 BTC | $4,700 | 6.46553923 | 0.64% |
| 0.5 BTC | $23,500 | 32.32514076 | 0.64% |
| 1 BTC | $47,000 | 64.63944327 | 0.66% |
| 2 BTC | $94,000 | 129.25445065 | 0.68% |

A first pass a minute earlier came out slightly cheaper, at 0.52% to 0.60% for the same 0.01 to 2 BTC range. Prices move between a quote and a reference price, so read these as "a bit over half a percent", not as a fixed tariff.

### Where the money goes

- **Shieldz service fee: 0.15%.**
- **NEAR Intents platform fee: 0.20%.** This is the [published minimum share](https://docs.near-intents.org/integration/distribution-channels/1click-api/fee-config) that its 1Click API keeps on a swap like this one.
- **ZEC payout: 0.00032 ZEC,** about $0.23. It is flat, which is why a $47 swap costs more in percent.
- **The rest is the market maker's spread,** plus price movement during the measurement.

All of that is already taken out of the ZEC amount you are shown. The one cost on top is the Bitcoin network fee your wallet pays to send. Our [swap fee comparison](/blog/crypto-swap-fees-compared) shows what other apps charge.

## How long a BTC to ZEC swap takes

The quotes said 920 seconds, a little over 15 minutes. Almost all of it is Bitcoin: your deposit has to confirm, and a Bitcoin block arrives every 10 minutes on average, sometimes much later. Zcash is quick by comparison, with a block about every 75 seconds.

Two things slow a swap down:

- **A low network fee.** If your wallet offers "economy" and "priority", economy can leave the deposit waiting for hours.
- **Sending late.** The deposit address takes your bitcoin for 60 minutes. A deposit that arrives after that is refunded instead of swapped.

## If something goes wrong

Every quote comes with a minimum. For BTC to ZEC it was about 1.4% below the quoted amount. If the price moves so far that the swap cannot meet the minimum, the bitcoin goes back to your refund address, less a refund fee of about 0.00002 BTC.

That makes the refund address important. Use one from your own wallet. If you are withdrawing from an exchange, do not use the exchange's sending address, because a refund there may never be credited to you.

## Transparent in, shielded after

Swaps deliver to a **transparent** Zcash address: `t1`, `t3`, or the `tex1` format from [ZIP 320](https://zips.z.cash/zip-0320). They cannot pay a shielded `zs` address or a unified `u1` address directly, and the app refuses those rather than risk your coins.

To make the ZEC private, receive it in your own wallet and move it to your shielded balance. It takes one extra transaction.

Be realistic about what this hides. Your Bitcoin deposit is public, and so is the ZEC payment to your transparent address. Similar amounts minutes apart can be linked by anyone who looks. Shielding protects what you do **after** that point, not the swap itself.

Selling something and want to be paid in private ZEC instead? That needs no swap at all: see [how to accept Zcash payments, including shielded ZEC](/blog/how-to-accept-zcash-payments).

## Which routes deliver real ZEC

Few cross-chain protocols pay out native ZEC. Shieldz Swap connects to two that do:

- **NEAR Intents** quotes a price from competing market makers and gives you a one-time deposit address. It works from any Bitcoin wallet, and it filled every quote in this guide.
- **Maya Protocol** swaps through its own pools of native coins. **ZEC trading on Maya was paused when we checked on 2026-12-23,** according to [the network's own settings](https://mayanode.mayachain.info/mayachain/mimir), so it returned no quotes.

When both are running, the app asks both and shows the better one. When we first published this guide on 2026-11-10, Maya was slightly cheaper at 0.01 BTC (0.32% against 0.39%) and NEAR Intents was far cheaper at 0.1 BTC (0.49% against 1.64%), because a larger swap moves the price in Maya's pools.

## USDT, USDC or ETH to ZEC

The same swap works from other coins, and it is faster because there is no Bitcoin confirmation to wait for. These were quoted at about 2 to 4 minutes:

| You send | ZEC received | Total cost |
|---|---|---|
| 150 USDT on Tron | 0.20554175 | 0.76% |
| 500 USDT on Tron | 0.68579565 | 0.66% |
| 2,000 USDT on Tron | 2.74379679 | 0.63% |
| 10,000 USDT on Tron | 13.72319311 | 0.60% |
| 1,000 USDT on Ethereum | 1.37366224 | 0.50% |
| 1,000 USDC on Arbitrum | 1.37502743 | 0.53% |
| 1 ETH on Ethereum | 2.08398239 | 0.43% |

A 100 USDT swap from Tron was refused that evening with a temporary $100 minimum, since 100 USDT was worth a few cents less. Start here: [USDT to ZEC](https://swap.shieldz.cash/swap/usdt-to-zec). If your USDT is on another network, see [how to move USDT and USDC between chains](/blog/move-usdt-usdc-between-chains).

## ZEC to BTC, and back to dollars

Going the other way, you send ZEC to a deposit address and choose what comes out:

| You send | You receive | Total cost |
|---|---|---|
| 1 ZEC | 0.01525864 BTC | 0.80% |
| 10 ZEC | 0.15277336 BTC | 0.68% |
| 50 ZEC | 0.76371271 BTC | 0.70% |
| 10 ZEC | 7,188.57 USDC on Arbitrum | 0.66% |
| 10 ZEC | 7,186.78 USDT on Tron | 0.80% |

You also give a transparent Zcash address for refunds. Start at [ZEC to BTC](https://swap.shieldz.cash/swap/zec-to-btc).

## Swap app, instant exchange or regular exchange?

- **A cross-chain swap app** needs no account, and the ZEC goes to your own wallet. You are responsible for the addresses you paste.
- **An instant exchange** looks similar, but it takes custody of your coins during the swap and can stop to ask for ID. In our data, [30 of 81 swap apps can hold a flagged swap](/blog/do-cross-chain-swap-apps-require-kyc) this way.
- **A regular exchange** can be cheaper if you already have a verified account there. You need to pass identity checks, the exchange must list ZEC where you live, and you pay a withdrawal fee to get the coins out.

For a wider view, see [which cross-chain swap app to use](/blog/best-cross-chain-swap-app).

## How we measured

Each quote was a live request to the Shieldz Swap router on 2026-12-23 between 20:15 and 20:17 UTC. Total cost is the dollar value of what you send minus the dollar value of what you receive, divided by what you send, using Coinbase spot prices refreshed during the run. It includes every fee except the network fee your own wallet pays. These are quotes, not completed swaps, and your price will differ.

## FAQ

**Can I swap BTC to ZEC without an exchange?**
Yes. You send native BTC from your own wallet to a one-time deposit address, and native ZEC is paid to your Zcash address. Shieldz Swap needs no account and no wallet connection for this.

**What is the cheapest way to swap BTC to ZEC?**
Compare the ZEC you actually receive, not the advertised fee. On 2026-12-23, Shieldz Swap quoted a total cost of 0.59% to 0.68% for 0.01 to 2 BTC. A regular exchange can be cheaper if you already have a verified account, once you count its withdrawal fee.

**How long does a BTC to ZEC swap take?**
About 15 minutes in our quotes. Most of that is waiting for the Bitcoin transaction to confirm, so a low network fee can make it take hours.

**What is the minimum amount for a BTC to ZEC swap?**
A swap of 0.001 BTC, about $47, was quoted without a problem on 2026-12-23. Minimums change with network conditions, and the app tells you when an amount is too small.

**Can I receive shielded ZEC directly from a swap?**
No. The ZEC is paid to a transparent address (`t1`, `t3` or `tex1`). Receive it in your own wallet and shield it from there, which takes one transaction.

**Is swapping BTC to ZEC private?**
Not by itself. The Bitcoin deposit and the ZEC payment to a transparent address are both public. Only what you do after shielding the ZEC is private.

**Can I swap ZEC back to BTC?**
Yes. Send ZEC to the deposit address and receive native BTC. Swapping 10 ZEC cost 0.68% in our test.

## Try it

Open [BTC to ZEC on Shieldz Swap](https://swap.shieldz.cash/swap/btc-to-zec) and enter an amount. You see the exact ZEC you would receive before you send anything. Keeping your keys on a hardware wallet? Read [swapping crypto with a hardware wallet](/blog/swap-crypto-with-hardware-wallet). Moving a large amount? See [large crypto swaps](/blog/large-crypto-swaps).

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to swap BTC to ZEC",
  "description": "Swap native bitcoin to native Zcash from any wallet, without an exchange account.",
  "totalTime": "PT15M",
  "step": [
    { "@type": "HowToStep", "name": "Get a Zcash address", "text": "In your own Zcash wallet, copy the transparent address. It starts with t1." },
    { "@type": "HowToStep", "name": "Enter an amount", "text": "Open BTC to ZEC on Shieldz Swap and enter how much bitcoin you want to swap." },
    { "@type": "HowToStep", "name": "Paste your Zcash address", "text": "Paste the transparent Zcash address where you receive the coins." },
    { "@type": "HowToStep", "name": "Choose to pay by QR code", "text": "Enter a Bitcoin address you control. It is used only if the swap has to be refunded." },
    { "@type": "HowToStep", "name": "Check the quote", "text": "Check the ZEC you receive, the minimum you accept and the expected time." },
    { "@type": "HowToStep", "name": "Send the BTC", "text": "Send the exact amount to the address shown, within the hour, with a network fee that confirms soon." },
    { "@type": "HowToStep", "name": "Receive and shield", "text": "Wait for the ZEC to arrive, then shield it in your wallet if you want it private." }
  ]
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "Swapping between 0.01 and 2 BTC to native ZEC on Shieldz Swap cost 0.59% to 0.68% of the amount on 2026-12-23, with every fee included except the sender's own network fee.",
  "firstAppearance": { "@type": "CreativeWork", "url": "https://shieldz.cash/blog/swap-btc-to-zec", "datePublished": "2026-12-23" }
}
</script>
