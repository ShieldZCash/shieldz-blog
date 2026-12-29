---
title: "How to Swap a Large Amount of Bitcoin Without an Exchange: 1 to 100 BTC Tested"
seoTitle: "Swap a Large Amount of Bitcoin Without an Exchange (Tested)"
description: "We quoted 1 to 100 BTC into USDC and USDT from self-custody. Up to 20 BTC priced near market, 35 was our ceiling, and 100 needs THORChain or an OTC desk."
pubDate: 2026-12-29
author: "Deniz Yanbollu"
tags: ["large bitcoin swap", "btc to usdc", "btc to usdt", "self custody", "hardware wallet", "data"]
eyebrow: "Data"
---

**You can swap up to about 35 BTC (roughly $1.7 million) from your own wallet into USDC or USDT in one go, without an exchange account. On December 29, 2026, swaps of 10 and 20 BTC were quoted within 0.2% of the market price. At 40 BTC and above, Shieldz Swap had no quote, and the realistic options were THORChain or an OTC desk.**

"<a href="https://www.reddit.com/r/ledgerwallet/comments/1b68ke8/how_could_i_swap_a_large_amount_of_bitcoin/" rel="nofollow noopener" target="_blank">How could I swap a large amount of bitcoin without using a centralised exchange and without being scammed?</a>" is a real question from a Ledger owner on Reddit. The replies named a few protocols, but nobody gave a price, a size limit or a safe procedure. This guide gives all three.

*Disclosure: we run [Shieldz Swap](https://swap.shieldz.cash/) and earn a fee when you use it: 0.15%, or 0.05% from $500,000 except on Chainflip routes. The tables include the sizes we couldn't fill and a competitor that could.*

## The short answer

| Amount | What we would do | Why |
|---|---|---|
| Up to 20 BTC | One swap into USDC or USDT | Quotes were within 0.2% of market on every pair we tested |
| 20 to 35 BTC | One swap, but compare THORChain too | Only one of our routes quoted, at about 0.37% to 0.60% below market |
| 35 to 100 BTC | THORChain, several smaller swaps over time, or an OTC desk | We had no quote from 40 BTC up |
| Over 100 BTC | Talk to OTC desks first | We didn't test beyond 100 BTC |
| Any amount, if you need dollars in a bank | A regulated desk or exchange | A swap can only pay out in crypto |

## What does it cost to swap 1 to 100 BTC?

**On swaps of 1 to 20 BTC, the best quote was between 0.15% below and 0.07% above the market price, after our fee.** We asked our live router and THORChain's public API for the same swaps, seconds apart, between 17:48 and 17:52 UTC. Bitcoin was trading at about $48,000.

"Against market" compares the dollar value of the quote with Coinbase's BTC price at that moment. It includes every fee except the miner fee you pay to send.

### BTC to USDC on Ethereum

| You send | Best Shieldz quote (USDC) | Route | Guaranteed minimum | Against market | Time | THORChain quote | Against market | Time |
|---|---|---|---|---|---|---|---|---|
| 1 BTC | **48,029** | Chainflip | 47,621 | -0.05% | 17 min | 47,911 | -0.29% | 20 min |
| 10 BTC | **479,634** | Chainflip | 475,653 | -0.15% | 17 min | 479,154 | -0.25% | 44 min |
| 15 BTC | **720,003** | Chainflip | 714,099 | -0.07% | 24 min | 717,410 | -0.43% | 56 min |
| 20 BTC | **960,196** | Chainflip | 952,419 | -0.03% | 26 min | 958,308 | -0.22% | 68 min |
| 25 BTC | **1,196,490** | NEAR Intents | 1,188,594 | -0.37% | 14 min | 1,195,685 | -0.43% | 80 min |
| 30 BTC | **1,435,781** | NEAR Intents | 1,426,305 | -0.38% | 14 min | 1,434,825 | -0.44% | 1.5 h |
| 40 BTC | no quote | none | | | | 1,913,100 | -0.43% | 1.9 h |
| 50 BTC | no quote | none | | | | 2,395,774 | -0.18% | 2.3 h |
| 100 BTC | no quote | none | | | | 4,782,523 | -0.39% | 4.3 h |

### BTC to USDT on Tron

| You send | Best Shieldz quote (USDT) | Route | Guaranteed minimum | Against market | Time | THORChain quote | Against market | Time |
|---|---|---|---|---|---|---|---|---|
| 1 BTC | **48,024** | Chainflip | 47,611 | -0.06% | 17 min | 47,844 | -0.44% | 20 min |
| 10 BTC | **480,286** | Chainflip | 476,251 | -0.04% | 22 min | 478,471 | -0.42% | 1.5 h |
| 15 BTC | **720,935** | Chainflip | 714,951 | -0.03% | 24 min | 718,287 | -0.40% | 2.1 h |
| 20 BTC | **960,864** | Chainflip | 952,889 | -0.02% | 26 min | 956,795 | -0.45% | 2.8 h |
| 25 BTC | **1,196,734** | NEAR Intents | 1,188,836 | -0.46% | 14 min | 1,197,146 | -0.42% | 3.4 h |
| 30 BTC | **1,435,811** | NEAR Intents | 1,426,191 | -0.48% | 14 min | 1,436,575 | -0.43% | 4.0 h |
| 40 BTC | no quote | none | | | | 1,915,434 | -0.42% | 5.2 h |
| 50 BTC | no quote | none | | | | 2,391,993 | -0.45% | 6.4 h |
| 100 BTC | no quote | none | | | | 4,784,000 | -0.43% | 12.4 h |

### BTC to USDT on Ethereum

| You send | Best Shieldz quote (USDT) | Route | Guaranteed minimum | Against market | Time | THORChain quote | Against market | Time |
|---|---|---|---|---|---|---|---|---|
| 1 BTC | **48,058** | Chainflip | 47,649 | +0.05% | 17 min | 47,863 | -0.36% | 20 min |
| 10 BTC | **480,530** | Chainflip | 476,542 | +0.04% | 22 min | 478,641 | -0.36% | 69 min |
| 15 BTC | **721,516** | Chainflip | 715,528 | +0.05% | 24 min | 717,961 | -0.44% | 1.6 h |
| 20 BTC | **961,157** | Chainflip | 953,179 | +0.05% | 26 min | 957,283 | -0.35% | 2.0 h |
| 25 BTC | **1,194,648** | NEAR Intents | 1,186,644 | -0.60% | 14 min | 1,196,604 | -0.44% | 2.4 h |
| 30 BTC | no quote | none | | | | 1,435,924 | -0.44% | 2.8 h |
| 40 BTC | no quote | none | | | | 1,914,567 | -0.47% | 3.6 h |
| 50 BTC | no quote | none | | | | 2,393,210 | -0.36% | 4.5 h |
| 100 BTC | no quote | none | | | | 4,786,419 | -0.39% | 8.6 h |

How to read these tables:

- **They are quotes, not completed swaps.** Chainflip's headline is an estimate, so your result depends on the price when your bitcoin confirms. **Plan for a real cost nearer 0.4% on Chainflip.** <a href="https://defillama.com/research/spotlight/thorchain-cross-chain-btc-to-eth-swap-cost" rel="nofollow noopener" target="_blank">DefiLlama's study of 2,741 BTC to ETH swaps</a> put the typical Chainflip swap at 0.53%, about 0.13% of it beyond fees. With our lower fee, that points to roughly 0.4%. The study covers a different pair and mostly smaller swaps.
- **THORChain's figures have no app fee added.** Most apps that use it charge one, so the comparison favours THORChain.
- **Stablecoins are valued at their market price,** about $0.9998 for USDC and $0.9989 for USDT on <a href="https://api.kraken.com/0/public/Ticker?pair=USDCUSD,USDTZUSD" rel="nofollow noopener" target="_blank">Kraken</a> at the time.
- **Liquidity moves.** We repeated 10, 20 and 30 BTC a few minutes later and got the same picture. Tomorrow could be different.

## Where does the liquidity run out?

**Our largest single quote was 35 BTC into USDC on Ethereum or USDT on Tron, and 25 BTC into USDT on Ethereum.** The main test reached 30 BTC. We checked 35 BTC separately: USDC quoted at 17:51 and 18:15 UTC, while USDT on Tron failed at 17:52 and quoted at 18:15. That is how quickly the limit moves.

<figure style="margin:28px 0">
  <a href="/blog/charts/large-btc-swap-limits-dec-2026.svg"><img src="/blog/charts/large-btc-swap-limits-dec-2026.svg" alt="Largest single Bitcoin swap that got a quote on 2026-12-29: SideShift BTC to USDC 1.25 BTC, Shieldz Swap BTC to USDT on Ethereum 25 BTC, Shieldz Swap BTC to USDC 30 BTC, Shieldz Swap BTC to USDT on Tron 30 BTC, THORChain 100 BTC, the largest size tested." width="860" height="370" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">Sizes tested on Shieldz and THORChain: 1, 10, 11, 15, 20, 25, 30, 40, 50 and 100 BTC. SideShift's figure is the maximum shown on its own page. Later checks also got 35 BTC into USDC and into USDT on Tron.</figcaption>
</figure>

What each route did as the amount grew:

- **Chainflip** had our best quote on every pair up to 20 BTC, and none from 25 BTC up. It <a href="https://chainflip.io/blog/native-swaps-return-to-chainflip" rel="nofollow noopener" target="_blank">reopened native swaps on December 21</a> after a <a href="https://chainflip.io/blog/incident-report-vault-exploit-21-november-2026-part-2" rel="nofollow noopener" target="_blank">November exploit</a>, so weigh that before sending a large amount.
- **NEAR Intents** was the only one of our routes that quoted 25 and 30 BTC. At 30 BTC into USDC, the quote was about $5,400 below market.
- **Relay** quoted 10 BTC into USDC, but with the lowest amount of the three.
- **BOB Gateway** reported a limit of 0 BTC during this test.
- **THORChain**, which Shieldz doesn't route through, quoted every size. It splits a large swap into many small ones, so 100 BTC would take an estimated 4 to 12 hours.

Some instant swap sites stop much earlier. <a href="https://sideshift.ai/btc/usdc" rel="nofollow noopener" target="_blank">SideShift's BTC to USDC page</a> showed a maximum of about 1.25 BTC, roughly $60,000. In <a href="https://www.analyticsinsight.net/cryptocurrency-analytics-insight/how-to-swap-100k-in-crypto-without-a-centralized-exchange-aggregators-rfq-and-otc-compared" rel="nofollow noopener" target="_blank">one published test</a> of a 100,000 USDT swap on an aggregator, 31 of 49 offers couldn't take the full amount.

## Should you split a large Bitcoin swap?

**Split when the full amount gets no quote or when you want less at risk in one transaction. Don't split 10 or 20 BTC just to get a better price.** In our USDC test, 20 BTC was quoted as close to market as 1 BTC was.

Splitting has three costs:

1. **You may lose the lower fee.** Our 0.05% rate starts at $500,000 per swap. On NEAR Intents, 10 BTC (about $480,000) was quoted 0.40% below market, and 11 BTC (about $528,000) 0.29% below. Chainflip routes charge 0.15% at any size.
2. **You pay a miner fee each time.**
3. **The price can move between swaps.** That can help or hurt you.

There is also no promise that liquidity refills straight away. If you swap 25 BTC and want to do another 25, get a new quote for the second one.

### What other large swappers do

We looked at public Chainflip data from June 29 to October 28, 2026, before its November exploit. After removing refunds and any address that received three or more large swaps:

- **118 swaps were worth $500,000 or more,** $104.9 million in total. 90 of them were between $500,000 and $1 million, and none were above $5 million.
- **BTC to ETH was the most common direction (32), then BTC to stablecoins (24).**
- **Splitting looks common.** We found 126 groups of 2 to 10 swaps, each under $500,000, going to the same address on the same pair and adding up to $500,000 or more. BTC to stablecoins was the largest type, with 45 groups.

This is one protocol, and our filter is a rule of thumb. The data shows addresses and amounts, not who was behind them or why.

## How to swap a large amount of Bitcoin from cold storage

1. **Move the coins to a wallet you control.** If the BTC is already on a Ledger, Trezor or Keystone, leave it there. Don't send a swap deposit straight from an exchange account, because a refund may go back to an address you don't control.
2. **Quote the full amount first.** Enter the real size before you connect anything. A quote for 1 BTC tells you nothing about 25 BTC.
3. **Compare the guaranteed minimum as well as the headline.** The headline is an estimate on some routes. The minimum is the figure to plan around.
4. **Confirm the receiving address on your device.** Display your own Ethereum or Tron address on the hardware wallet and check every character. Make sure the network matches the token you picked.
5. **Send a small test along the same route.** Swap a small amount to the same address, wait until it arrives, and check that you can move it.
6. **Get a fresh quote and send the full amount.** Check the amount and deposit address on the device screen, and pay a miner fee high enough to confirm quickly. Never reuse the deposit address from the test.
7. **Save the records.** Keep the transaction IDs, the swap link, the time and the dollar value. You need them for a refund, for tax and for any bank or desk you deal with later.

Ledger's own advice is to <a href="https://support.ledger.com/article/360020838914-zd" rel="nofollow noopener" target="_blank">assume your computer is compromised</a>, check addresses on the device, and always send a small amount first. Test payments do work: in one address poisoning campaign, Chainalysis found <a href="https://www.chainalysis.com/blog/address-poisoning-scam/" rel="nofollow noopener" target="_blank">756 addresses that had sent only $1 to $100</a> to the scammer, probably as tests. Another victim of the same campaign nearly lost about $68 million in one transfer.

Ready to check your size? Get a live quote for [BTC to USDC](https://swap.shieldz.cash/swap/btc-to-usdc) or [BTC to USDT](https://swap.shieldz.cash/swap/btc-to-usdt) without connecting a wallet. For device setup, see [how to swap with a hardware wallet](/blog/swap-crypto-with-hardware-wallet).

## USDC or USDT for a large amount?

**Choose by where you will use it next, and remember that both can be frozen by the company that issues them.**

| | USDC | USDT |
|---|---|---|
| Can the issuer freeze it? | Yes. Circle's terms let it <a href="https://www.circle.com/legal/usdc-terms" rel="nofollow noopener" target="_blank">block addresses</a> it links to illegal activity | Yes. Tether's terms let it <a href="https://tether.to/en/legal/" rel="nofollow noopener" target="_blank">freeze tokens</a>, and it helped <a href="https://tether.io/news/tether-supports-freeze-of-more-than-344-million-in-usdt-in-coordination-with-ofac-and-u-s-law-enforcement/" rel="nofollow noopener" target="_blank">freeze $344 million</a> in April 2026 |
| Can you redeem it directly for dollars? | Not as an individual: Circle Mint is <a href="https://www.circle.com/usdc" rel="nofollow noopener" target="_blank">for institutions only</a> | Check Tether's current terms for your country |
| Largest single quote in our test | 35 BTC (Ethereum) | 35 BTC (Tron), 25 BTC (Ethereum) |

With seven figures in one stablecoin, you depend on one issuer. Holding two is a simple way to reduce that risk.

## Can a large swap be stopped or refunded?

**Yes. "Non-custodial" doesn't mean nobody can stop it.** If the price moves below your guaranteed minimum, the swap can be refunded instead of filled. Some routes also screen deposits for stolen funds, and one may ask for ID if a deposit is flagged. We compared the rules in [what happens to a flagged deposit on each route](/blog/thorchain-alternatives-native-bitcoin-swaps#can-your-bitcoin-be-frozen-on-a-non-custodial-route).

For a large amount, keep proof of where the coins came from, such as old exchange statements or purchase records. Set a refund address that you control.

## Swap or OTC desk?

**Use a desk if you need dollars, a price agreed with a person, or more than the on-chain routes can fill.** Use a swap if you want to stay in crypto, keep your own keys and see the price before you commit.

| | Non-custodial swap | OTC desk |
|---|---|---|
| Account and ID check | No account | Yes |
| Pays out dollars to a bank | No | Usually |
| Who holds the coins during the trade | The protocol, for minutes to hours | Depends on the desk's settlement terms |
| Typical size | Up to 35 BTC on our routes when tested | Kraken's desk reportedly starts at <a href="https://www.analyticsinsight.net/cryptocurrency-analytics-insight/how-to-swap-100k-in-crypto-without-a-centralized-exchange-aggregators-rfq-and-otc-compared" rel="nofollow noopener" target="_blank">about $100,000</a> |
| Who you deal with | Software | <a href="https://support.kraken.com/articles/360021967711-introducing-the-kraken-otc-desk" rel="nofollow noopener" target="_blank">A trading team</a> |

Trezor owners can also reach <a href="https://trezor.io/guides/sending-receiving-staking-funds/trading-crypto-in-trezor-suite/trade-crypto-in-trezor-suite" rel="nofollow noopener" target="_blank">large over-the-counter trades</a> from inside Trezor Suite. For other pairs and the fee tiers, see our [large crypto swaps data](/blog/large-crypto-swaps).

## Is swapping Bitcoin for a stablecoin taxable?

**In many countries, yes, even though you never touched a bank.** In the UK, HMRC lists <a href="https://www.gov.uk/hmrc-internal-manuals/cryptoassets-manual/crypto22100" rel="nofollow noopener" target="_blank">exchanging tokens for a different type of token</a> as a disposal. In the US, the IRS says digital assets, stablecoins included, are <a href="https://www.irs.gov/filing/digital-assets" rel="nofollow noopener" target="_blank">generally treated as property</a>, and individuals <a href="https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-digital-asset-transactions" rel="nofollow noopener" target="_blank">report the gain or loss</a>. Moving coins between your own wallets is generally not a sale.

At this size, speak to a tax adviser before you swap, not after. This article is general information, not tax or investment advice.

## How we tested

- **Shieldz quotes:** the live router, with our fee included, for 10 sizes on three pairs, on December 29, 2026. When a size failed, we asked a second time before writing "no quote".
- **THORChain quotes:** its <a href="https://dev.thorchain.org/swap-guide/quickstart-guide.html" rel="nofollow noopener" target="_blank">public quote API</a>, with rapid streaming on.
- **Market price:** the midpoint of Coinbase's <a href="https://api.exchange.coinbase.com/products/BTC-USD/ticker" rel="nofollow noopener" target="_blank">BTC-USD order book</a>, read with each quote.
- **On-chain sample:** 97,479 regular swaps from Chainflip's public explorer.
- **Limits:** these are quotes from a few minutes on one day. We didn't complete the swaps.

## FAQ

**What is the best way to swap a large amount of Bitcoin without an exchange?**
Quote the full amount on a non-custodial cross-chain swap, send a small test first, then sign the deposit from your own wallet. On December 29, 2026, Shieldz Swap quoted single swaps up to 35 BTC into USDC. Above that, THORChain quoted up to the 100 BTC we tested, and an OTC desk is the other option.

**Can I swap 10 BTC to USDT or USDC in one transaction?**
Yes. In our test, 10 BTC returned 479,634 USDC on Ethereum or 480,286 USDT on Tron, within 0.2% of the market price. Allow for a real cost nearer 0.4%, because these are quotes. The estimated time was 17 to 22 minutes.

**Can I swap 100 BTC without an exchange?**
Not in one swap on Shieldz when we tested: nothing quoted at 40, 50 or 100 BTC. THORChain quoted 100 BTC, with an estimated time of about 4 to 12 hours depending on the stablecoin. For that size, compare it with a regulated OTC desk.

**Is it cheaper to split a large Bitcoin swap?**
Usually not at 10 to 20 BTC, where the quotes were already close to the market price. Splitting helps when the full size gets no quote, or when you want to limit what is at risk in any one swap. Each part also pays its own miner fee.

**Can I swap Bitcoin directly from a Ledger or Trezor?**
Yes. Shieldz Swap connects to Ledger, Trezor and Keystone in the browser. The keys stay on the device and you approve the amount and deposit address on its screen.

**Can I get dollars in my bank this way?**
No. A cross-chain swap ends in crypto, such as USDC or USDT. To get dollars you need a service that pays out to banks, and it will ask for identification.

**Do I pay tax if I swap Bitcoin for a stablecoin?**
Often, yes. HMRC counts exchanging one token for a different one as a disposal, and the IRS treats digital assets, stablecoins included, as property. Rules differ by country, so ask an adviser before a large swap.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "On December 29, 2026, Shieldz Swap quoted single swaps of up to 35 BTC into USDC on Ethereum or USDT on Tron, and returned no quote at 40, 50 or 100 BTC.",
  "firstAppearance": {
    "@type": "CreativeWork",
    "url": "https://shieldz.cash/blog/swap-large-amount-of-bitcoin-without-exchange",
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
  "@type": "Claim",
  "text": "On December 29, 2026, swaps of 10 and 20 BTC into USDC or USDT from self-custody were quoted within 0.2% of Coinbase's market price, fees included.",
  "firstAppearance": {
    "@type": "CreativeWork",
    "url": "https://shieldz.cash/blog/swap-large-amount-of-bitcoin-without-exchange",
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
  "name": "How to swap a large amount of Bitcoin from cold storage",
  "description": "Swap BTC from a hardware wallet into USDC or USDT without an exchange account.",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Move the coins to a wallet you control",
      "text": "If the BTC is already on a Ledger, Trezor or Keystone, leave it there. Don't send a swap deposit straight from an exchange account, because a refund may go back to an address you don't control."
    },
    {
      "@type": "HowToStep",
      "name": "Quote the full amount first",
      "text": "Enter the real size before you connect anything. A quote for 1 BTC tells you nothing about 25 BTC."
    },
    {
      "@type": "HowToStep",
      "name": "Compare the guaranteed minimum as well as the headline",
      "text": "The headline is an estimate on some routes. The minimum is the figure to plan around."
    },
    {
      "@type": "HowToStep",
      "name": "Confirm the receiving address on your device",
      "text": "Display your own Ethereum or Tron address on the hardware wallet and check every character. Make sure the network matches the token you picked."
    },
    {
      "@type": "HowToStep",
      "name": "Send a small test along the same route",
      "text": "Swap a small amount to the same address, wait until it arrives, and check that you can move it."
    },
    {
      "@type": "HowToStep",
      "name": "Get a fresh quote and send the full amount",
      "text": "Check the amount and deposit address on the device screen, and pay a miner fee high enough to confirm quickly. Never reuse the deposit address from the test."
    },
    {
      "@type": "HowToStep",
      "name": "Save the records",
      "text": "Keep the transaction IDs, the swap link, the time and the dollar value. You need them for a refund, for tax and for any bank or desk you deal with later."
    }
  ]
}
</script>
