---
title: "How to Move $1 Million USDT From Tron to USDC on Ethereum in One Swap"
seoTitle: "Move $1M USDT From Tron to USDC on Ethereum in One Swap"
description: "Large USDT on Tron can become USDC on Ethereum in one swap. Live quotes from $1,000 to $3 million, the real cost, where liquidity ends, and safe steps."
pubDate: 2026-12-29
author: "Deniz Yanbollu"
tags: ["usdt tron to usdc ethereum", "usdt trc20 to usdc erc20", "large usdt transfer", "stablecoin swap", "self custody", "data"]
eyebrow: "Data"
---

**Yes, you can turn $1 million of USDT on Tron into USDC on Ethereum in one swap, from your own wallet. On December 29, 2026, 1,000,000 USDT was quoted at 997,643 USDC, a cost of about 0.15% at market prices. The estimated time was seconds after the deposit. The largest size that got a quote was $2 million.**

You may have read that this takes two steps: move USDT to Ethereum, then trade it for USDC. It doesn't have to. A cross-chain route takes USDT on Tron and pays out USDC on Ethereum, so you sign once.

*Disclosure: we run [Shieldz Swap](https://swap.shieldz.cash/) and earn a fee when you use it: 0.15%, or 0.05% from $500,000 except on Chainflip routes. We include the sizes we couldn't fill and a competitor that quoted more.*

## The short answer

- **Up to $2 million:** one swap. Expect to pay about 0.14% to 0.17% from $510,000 up, plus a few TRX.
- **Above $2 million:** no single quote on our routes. Split it, or ask an OTC desk.
- **Fastest:** Relay, at about 6 seconds after your deposit is detected.
- **Highest quote:** often THORChain, if you can wait hours for a large swap.
- **What you need:** USDT in your own Tron wallet, some TRX and an Ethereum address.

## What does it cost to move large USDT from Tron to USDC?

**At $1 million, about $1,470. At $2 million, about $3,440.** These quotes were taken from our live router at about 18:13 UTC on December 29, 2026, with our fee and the protocol's costs included.

| You send (USDT, Tron) | Best quote (USDC, Ethereum) | Route | Guaranteed minimum | Cost at market prices | Time after deposit |
|---|---|---|---|---|---|
| 1,000 | **995** | NEAR Intents | 994 | $4 (0.43%) | 1.4 min |
| 10,000 | **9,967** | Chainflip | 9,957 | $24 (0.24%) | 3 min |
| 100,000 | **99,706** | Chainflip | 99,607 | $205 (0.21%) | 3 min |
| 510,000 | **508,858** | Relay | 508,349 | $691 (0.14%) | 6 s |
| 1,000,000 | **997,643** | Relay | 996,645 | $1,472 (0.15%) | 6 s |
| 2,000,000 | **1,994,785** | Relay | 1,992,790 | $3,444 (0.17%) | 6 s |
| 2,500,000 | no quote | none | | | |
| 3,000,000 | no quote | none | | | |

"Cost at market prices" compares the dollar value of what you send and what you receive, using <a href="https://api.kraken.com/0/public/Ticker?pair=USDCUSD,USDTZUSD" rel="nofollow noopener" target="_blank">Kraken's prices</a> at the time: about $0.9989 for USDT and $0.9998 for USDC.

<figure style="margin:28px 0">
  <a href="/blog/charts/tron-usdt-to-usdc-cost-dec-2026.svg"><img src="/blog/charts/tron-usdt-to-usdc-cost-dec-2026.svg" alt="Cost of swapping USDT on Tron to USDC on Ethereum by size, best Shieldz quote on 2026-12-29: $1,000 0.43% (NEAR Intents), $10,000 0.24% (Chainflip), $100,000 0.21% (Chainflip), $510,000 0.14% (Relay), $1 million 0.15% (Relay), $2 million 0.17% (Relay). No quote at $2.5 million or $3 million." width="860" height="416" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">Best Shieldz quote at each size. The rate falls from $500,000, where our fee drops to 0.05% on Relay and NEAR Intents.</figcaption>
</figure>

### Why you receive 2,357 fewer coins, but lose less than that

On $1 million you get 2,357 fewer USDC than the USDT you sent. That isn't all fees:

- **About $890 is the price difference.** USDT was trading about 0.09% below USDC, so one USDT was not worth one USDC to begin with.
- **About $1,470 is the actual cost.** Of that, around $500 is our fee, and the rest is the route's fees and price.

If you only need dollars on Ethereum and don't mind which coin, compare USDT too. The same $1 million returned 998,647 USDT on Ethereum.

## Is Shieldz the cheapest way?

**Not always. THORChain, which we don't route through, quoted more at $1 million and $2 million in both rounds, but the $1 million swap would take about 2.5 hours.**

| Size | Best Shieldz quote | Time | THORChain quote | Time |
|---|---|---|---|---|
| 100,000 USDT | 99,706 USDC | 3 min | 99,916 USDC | 20 min |
| 510,000 USDT | 508,858 USDC | 6 s | 509,574 USDC | 77 min |
| 1,000,000 USDT | 997,643 USDC | 6 s | 999,166 USDC | 2.5 h |
| 2,000,000 USDT | 1,994,785 USDC | 6 s | 1,998,332 USDC | 5.0 h |
| 3,000,000 USDT | no quote |  | 2,996,978 USDC | 7.6 h |

THORChain's figures come from its <a href="https://dev.thorchain.org/swap-guide/quickstart-guide.html" rel="nofollow noopener" target="_blank">public quote API</a> with no app fee added, and most apps charge one. At $1 million, it quoted about 1,500 USDC more. Its quotes also moved between our two rounds, by up to about $1,000, and at $510,000 Relay was ahead in the first one. Whether the extra is worth hours of waiting is your call.

A centralized exchange can also be cheap if you already have a verified account with high limits. You would deposit USDT, trade it, and withdraw USDC, and the exchange holds the money in between.

## Which route should you choose?

| Route | Sizes it quoted | Estimated time | Good to know |
|---|---|---|---|
| **Relay** | $1,000 to $2 million | About 6 seconds | Best Shieldz quote at $510,000 and above. It reported a maximum of about $2.01 million |
| **Chainflip** | $1,000 to $510,000 | 3 to 8 minutes | Best at $10,000 and $100,000. No 0.05% rate. <a href="https://chainflip.io/blog/native-swaps-return-to-chainflip" rel="nofollow noopener" target="_blank">Reopened on December 21</a> after a November exploit |
| **NEAR Intents** | $1,000 to $2 million | About 1.5 minutes | Best at $1,000. <a href="https://docs.near-intents.org/resources/chain-support" rel="nofollow noopener" target="_blank">Supports Tron</a> directly |

Routes come and go. When we tested this pair in October, [$2 million got no quote](/blog/swap-1-million-usdt-usdc). Always check the live quote for your exact size.

## Should you receive on Ethereum, Arbitrum or Base?

**Choose the chain where you will use the money. The price was practically the same.** These are the best quotes a minute or two later:

| Receive on | 1,000,000 USDT | 2,000,000 USDT |
|---|---|---|
| USDC on Ethereum | 997,651 | 1,994,804 |
| USDC on Arbitrum | 997,642 | 1,994,782 |
| USDC on Base | 997,642 | 1,994,782 |
| USDT on Ethereum | 998,647 | 1,996,778 |

Ethereum suits custody and large DeFi markets. Arbitrum and Base are much cheaper for sending afterwards. For smaller amounts and Solana, see [swapping USDT to USDC](/blog/swap-usdt-to-usdc).

## How to move large USDT from Tron to USDC, step by step

1. **Hold the USDT in a wallet you control.** Withdraw it from the exchange first if that is where it is. A refund to an exchange address can need a manual review.
2. **Add some TRX.** Tron charges its network fee in TRX. We would keep at least 20 TRX in the wallet, enough for a test and the main transfer in most cases.
3. **Quote the full amount.** Enter the exact size and compare the amount received, the guaranteed minimum and the time on every route.
4. **Check the receiving address.** Use an Ethereum address you control, starting with 0x, and verify it on your hardware wallet if you have one.
5. **Send a test of a few hundred dollars.** Use the same route and address, then confirm that the USDC arrived and that you can move it.
6. **Get a new quote and send the full amount.** Check the amount and the deposit address on your device before you approve. Don't reuse the deposit address from the test.
7. **Keep the records.** Save the Tron and Ethereum transaction IDs and the quote, for your accounts and in case you need support.

Check your own size here: [1,000,000 USDT on Tron to USDC on Ethereum](https://swap.shieldz.cash/swap?from=TRON.USDT-TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t&to=ETH.USDC-0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48&amount=1000000). You can see every route without connecting a wallet. Ledger, Trezor and Keystone can all [pay from Tron](/blog/swap-crypto-with-hardware-wallet).

### How much TRX do you need?

The fee depends on the transaction, not on the amount, so $1 million costs about the same to send as $100. Tangem's December guide puts a plain USDT transfer at <a href="https://tangem.com/en/learning-hub/post/usdt-trc20-transfer-fee/" rel="nofollow noopener" target="_blank">about 6.77 TRX, or 13.37 TRX to an address that holds no USDT</a>. A deposit address may be new, so plan for the higher figure. The fee pays for <a href="https://developers.tron.network/docs/resource-model" rel="nofollow noopener" target="_blank">Energy and Bandwidth</a>, and a failed transfer can still use it up.

## What can go wrong with a large stablecoin swap?

**The main risks are a wrong address, a refund and a freeze, and you can reduce all three before you send.**

- **Wrong address or network.** A blockchain transfer can't be reversed. Check every character on the device, not only the first and last few.
- **The swap doesn't fill.** Relay <a href="https://docs.relay.link/references/api/api_core_concepts/refunds" rel="nofollow noopener" target="_blank">refunds on the chain you sent from</a>, minus gas. If the refund address belongs to an exchange, it <a href="https://docs.relay.link/references/api/api_core_concepts/execution-errors" rel="nofollow noopener" target="_blank">may need a manual review</a>.
- **A flagged deposit.** Routes screen for stolen or sanctioned funds. Keep proof of where a large balance came from.
- **An issuer freeze.** <a href="https://tether.to/en/legal/" rel="nofollow noopener" target="_blank">Tether</a> and <a href="https://www.circle.com/legal/usdc-terms" rel="nofollow noopener" target="_blank">Circle</a> can both freeze or block tokens under their terms. Swapping doesn't remove that risk; it moves you from one issuer to the other.

Exchanging one token for another can also be taxable. HMRC, for example, counts <a href="https://www.gov.uk/hmrc-internal-manuals/cryptoassets-manual/crypto22100" rel="nofollow noopener" target="_blank">exchanging tokens for a different type of token</a> as a disposal. The gain on a stablecoin is usually small, but you may still have to report it.

## Can you just hold USDC on Tron?

**No. Circle ended support for it.** It <a href="https://www.circle.com/blog/circle-is-discontinuing-support-for-usdc-on-the-tron-blockchain" rel="nofollow noopener" target="_blank">stopped minting USDC on Tron</a> in February 2024 and helped its own customers move out until February 2025. If an app offers you "USDC on Tron" now, it isn't a token Circle supports. That is why moving from USDT on Tron to USDC always means changing chains.

## How we tested

- **Quotes:** eight sizes from $1,000 to $3 million, in two rounds between 18:13 and 18:14 UTC on December 29, 2026. The tables show the second round. Failed sizes were asked twice in each round.
- **Limits:** these are quotes, not completed swaps, from one evening. We didn't test between $2 million and $2.5 million.

## FAQ

**Can you swap USDT on Tron to USDC on Ethereum in one transaction?**
Yes. You sign one deposit on Tron and the USDC arrives at your Ethereum address. You don't need to convert to USDT on Ethereum first, and you don't need an exchange account.

**How much does it cost to move $1 million USDT from Tron to USDC on Ethereum?**
On December 29, 2026, 1,000,000 USDT returned 997,643 USDC. At market prices that is a cost of about $1,470, or 0.15%, including our 0.05% fee. The TRX network fee is extra.

**What is the largest amount I can move in one swap?**
2,000,000 USDT was the largest size that got a quote. At 2,500,000 and 3,000,000 no route quoted, so you would need more than one swap.

**How long does it take?**
The best route estimated about 6 seconds after your Tron deposit is detected. NEAR Intents estimated about a minute and a half.

**Is there USDC on Tron?**
Not from Circle any more. It stopped minting USDC on Tron in February 2024 and supported transfers for its own customers until February 2025. Old tokens may still exist, but Circle no longer supports them.

**Do I need ETH to receive USDC on Ethereum?**
No, you can receive it without any ETH. You will need ETH to send the USDC onward.

**Why do I get less than 1 USDC for each USDT?**
There are two reasons: fees, and the market price. When we tested, USDT traded about 0.09% below USDC, which accounts for roughly $890 of the difference on $1 million.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "On December 29, 2026, 1,000,000 USDT on Tron was quoted at 997,643 USDC on Ethereum in a single non-custodial swap, a cost of about 0.15% at market prices.",
  "firstAppearance": {
    "@type": "CreativeWork",
    "url": "https://shieldz.cash/blog/move-large-usdt-tron-to-usdc-ethereum",
    "author": {
      "@type": "Organization",
      "name": "Shieldz"
    }
  }
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to move large USDT from Tron to USDC on Ethereum",
  "description": "Swap USDT on Tron for USDC on Ethereum in one cross-chain swap from your own wallet.",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Hold the USDT in a wallet you control",
      "text": "Withdraw it from the exchange first if that is where it is. A refund to an exchange address can need a manual review."
    },
    {
      "@type": "HowToStep",
      "name": "Add some TRX",
      "text": "Tron charges its network fee in TRX. We would keep at least 20 TRX in the wallet, enough for a test and the main transfer in most cases."
    },
    {
      "@type": "HowToStep",
      "name": "Quote the full amount",
      "text": "Enter the exact size and compare the amount received, the guaranteed minimum and the time on every route."
    },
    {
      "@type": "HowToStep",
      "name": "Check the receiving address",
      "text": "Use an Ethereum address you control, starting with 0x, and verify it on your hardware wallet if you have one."
    },
    {
      "@type": "HowToStep",
      "name": "Send a test of a few hundred dollars",
      "text": "Use the same route and address, then confirm that the USDC arrived and that you can move it."
    },
    {
      "@type": "HowToStep",
      "name": "Get a new quote and send the full amount",
      "text": "Check the amount and the deposit address on your device before you approve. Don't reuse the deposit address from the test."
    },
    {
      "@type": "HowToStep",
      "name": "Keep the records",
      "text": "Save the Tron and Ethereum transaction IDs and the quote, for your accounts and in case you need support."
    }
  ]
}
</script>
