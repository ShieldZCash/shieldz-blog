---
title: "BlockBee Alternatives (2026): 5 Crypto Gateways Compared, Including $0 Fee"
description: "BlockBee charges 1% (0.25% only above $25M a month). Five alternatives compared on fees, custody, KYC and setup, two of them at $0 platform fee."
pubDate: 2026-12-14
author: "Deniz Yanbollu"
tags: ["blockbee alternatives", "blockbee", "cryptapi", "nowpayments", "coingate", "btcpay server", "payram", "crypto payment gateway", "comparison"]
eyebrow: "Comparison"
---

[BlockBee](https://blockbee.io) (formerly CryptAPI) is a popular crypto payment gateway for WooCommerce stores and API users: no KYC, payment forwarding to your own wallet, and a fee that starts at 1%. People start looking for a BlockBee alternative for one of three reasons: the 1% fee on every payment, the forwarding address in the middle, or a feature BlockBee doesn’t have, such as fiat payouts.

This post compares BlockBee with the five alternatives that come up most, on fees, custody, KYC and setup. Everything about BlockBee comes from its own [fees page](https://blockbee.io/fees), [docs](https://docs.blockbee.io/api/raw/kb/fees/how-much-are-your-transaction-fees) and [homepage](https://blockbee.io), checked on 2026-12-14. A note on who is writing: we build [Shieldz](https://shieldz.cash), one of the alternatives, and say so where it matters. If you are choosing between BlockBee and NOWPayments specifically, our [BlockBee vs NOWPayments](/blog/blockbee-vs-nowpayments) head-to-head goes deeper on subscriptions.

## The short answer

- **To drop the 1% fee and keep things hosted:** Shieldz. $0 platform fee, every payment settles straight into your wallet, no KYC, no server.
- **To self-host open-source software:** BTCPay Server. 0% fee, you run the server.
- **For a stablecoin-first self-hosted box:** PayRam. 0% fee, closed source, you run the server.
- **For EUR payouts and compliance paperwork:** CoinGate, at about 1% with business verification.
- **For the biggest coin list and a managed subscription engine:** NOWPayments, at 1%.

## BlockBee in one paragraph

BlockBee gives you a checkout page, reusable deposit links, an API and official plugins for WooCommerce, Magento, OpenCart, PrestaShop, Odoo and WHMCS. Its homepage lists 100+ cryptocurrencies. Each payment goes to an address BlockBee generates and is then forwarded to the wallet you set, minus the fee. There is no KYC and no fiat payout: you receive crypto. Mass payouts run from a wallet that BlockBee describes as self-custodial but hosted on its servers.

## What BlockBee actually charges

BlockBee’s rate depends on your volume over the previous 30 days, recalculated daily. Its fees page also mentions an “industry risk tier”, which the docs don’t explain.

<table><thead><tr><th>Monthly volume</th><th>Deposit fee</th><th>Payout fee</th></tr></thead><tbody><tr><td>Under $10,000</td><td>1.00%</td><td>0.50%</td></tr><tr><td>$10,000 to $24,999</td><td>0.90%</td><td>0.45%</td></tr><tr><td>$50,000 to $99,999</td><td>0.80%</td><td>0.40%</td></tr><tr><td>$100,000 to $249,999</td><td>0.75%</td><td>0.375%</td></tr><tr><td>$1M to $2.49M</td><td>0.60%</td><td>0.30%</td></tr><tr><td>$25M and up</td><td>0.25%</td><td>0.125%</td></tr></tbody></table>

Selected rows from [blockbee.io/fees](https://blockbee.io/fees); there are twelve tiers in all. Network fees come on top. Each coin also has a **minimum fee**: the docs give the formula as “Final Fee = max(Percentage Fee, Minimum Fee)”, and payments below a coin’s minimum transaction value are disregarded. So the “as low as 0.25%” headline needs $25 million a month, and most stores pay 0.9% to 1%.

<figure style="margin:28px 0">
  <a href="/blog/charts/blockbee-alternatives-yearly-fees.svg"><img src="/blog/charts/blockbee-alternatives-yearly-fees.svg" alt="Platform fees per year at 10,000 and 100,000 dollars a month: BlockBee 1,080 and 9,000 dollars, NOWPayments 1,200 and 12,000, CoinGate about 1,200 and 12,000, BTCPay Server 0 and 0, PayRam 0 and 0, Shieldz 0 and 0. Network fees and server costs not included." width="920" height="470" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">Platform fees only. BTCPay Server and PayRam need a server you pay for; Shieldz needs none. Network fees apply to all six.</figcaption>
</figure>

## BlockBee alternatives side by side

<table><thead><tr><th></th><th>Platform fee</th><th>Custody</th><th>KYC to start</th><th>Hosting</th><th>Fiat payouts</th></tr></thead><tbody><tr><td><strong>BlockBee</strong></td><td>1% down to 0.25%</td><td>Forwards via its own address</td><td>None</td><td>Hosted</td><td>No</td></tr><tr><td><strong>Shieldz</strong></td><td>$0</td><td>Straight to your wallet</td><td>None</td><td>Hosted</td><td>No</td></tr><tr><td><strong>BTCPay Server</strong></td><td>0%</td><td>Your wallet</td><td>None</td><td>You run it</td><td>No</td></tr><tr><td><strong>PayRam</strong></td><td>0%</td><td>Sweeps to your cold wallet</td><td>None</td><td>You run it</td><td>No</td></tr><tr><td><strong>NOWPayments</strong></td><td>1%</td><td>Wallet payouts or custody balance</td><td>Not to start; yes for fiat</td><td>Hosted</td><td>Yes, after verification</td></tr><tr><td><strong>CoinGate</strong></td><td>~1%</td><td>Custodial, briefly</td><td>KYB required</td><td>Hosted</td><td>Yes (EUR)</td></tr></tbody></table>

## Shieldz: the $0-fee hosted alternative

[Shieldz](https://shieldz.cash) is the closest swap for a BlockBee store: hosted, no KYC, crypto in, crypto out. The differences are the fee and the path the money takes. The platform fee is $0, and each payment goes directly from the buyer to your wallet, with no forwarding address in between, so there is nothing for Shieldz to hold. Buyers who pay through the checkout widget in a coin you don’t settle in pay a 0.15% swap fee on their side, and your amount arrives in full.

<figure style="margin:28px 0">
  <a href="/blog/img/crypto-payment-checkout.png"><img src="/blog/img/crypto-payment-checkout.png" alt="The Shieldz hosted checkout for a $49 invoice, letting the buyer pick USD Coin, Ethereum, BNB, Avalanche or Tether, labelled non-custodial with $0 fees" width="1200" height="984" loading="lazy" style="width:100%;height:auto;border-radius:16px;border:1px solid #262626" /></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">The Shieldz hosted checkout. The buyer picks a coin and network, and the payment lands in the merchant's wallet.</figcaption>
</figure>

It works with [WooCommerce](/blog/accept-crypto-payments-woocommerce), [Easy Digital Downloads](/blog/sell-digital-downloads-for-crypto-edd), [GiveWP](/blog/accept-crypto-donations-givewp), a [payment link](https://shieldz.cash/tools/payment-link) with no website at all, or the [API and SDKs](https://shieldz.cash/docs). Stablecoins settle on five chains, plus Bitcoin and shielded Zcash; other coins come in through the swap.

What Shieldz doesn’t have: plugins for Magento, OpenCart, PrestaShop, Odoo or WHMCS, a mass-payout tool, or a coin list as long as BlockBee’s for direct settlement. If you depend on one of those, weigh it against the 1%.

## BTCPay Server and PayRam: 0% if you run the server

[BTCPay Server](https://btcpayserver.org) is the open-source, self-hosted default: MIT-licensed, Bitcoin and Lightning first, altcoins and stablecoins through plugins. [PayRam](/blog/payram-alternatives) is self-hosted too but stablecoin-first and closed source, with a permanent deposit address per customer that suits deposit-style businesses. Both charge 0%. Both swap the percentage for a server bill and your time: updates, backups and uptime are yours. Our [self-hosted crypto payment gateway comparison](/blog/self-hosted-crypto-payment-gateway) covers both, plus Bitcart.

## NOWPayments and CoinGate: when you need fiat

BlockBee doesn’t pay out in fiat. If you need that, the two usual picks both cost about the same 1%. NOWPayments has 350+ coins, a subscription engine with email reminders and fiat payouts after verification; see [BlockBee vs NOWPayments](/blog/blockbee-vs-nowpayments). CoinGate is an EU-regulated Lithuanian company that settles in EUR but requires business verification before you go live; see [BTCPay Server vs CoinGate](/blog/btcpay-server-vs-coingate). Neither saves you money compared with BlockBee at normal volumes.

## How to switch from BlockBee

1. **Keep BlockBee running** until the new gateway has taken a few real payments. Payments already sent to BlockBee addresses still forward.
2. **Use the same receiving wallet.** Your BlockBee payout address can be your Shieldz or BTCPay settlement address, so your bookkeeping doesn’t change.
3. **Swap the plugin or the API call.** On WooCommerce, install the new plugin, test with a small order, then disable BlockBee. Over the API, move order creation and listen for the new gateway’s paid webhook.
4. **Check the minimums.** BlockBee ignores payments under a coin’s minimum; if you sell cheap items, confirm the new gateway accepts your smallest price.

## FAQ

**What is the best BlockBee alternative?**
It depends on what you want to change. To stop paying a percentage fee without running a server, Shieldz ($0 platform fee, settles straight to your wallet). To self-host open-source software, BTCPay Server. For fiat (EUR) payouts and compliance paperwork, CoinGate. For a larger coin list and managed subscriptions, NOWPayments.

<p><strong>How much does BlockBee charge?</strong>
BlockBee&#x27;s fees page lists 1% on deposits and 0.5% on payouts for merchants under $10,000 a month, falling in steps to 0.25% and 0.125% above $25 million a month, plus blockchain network fees. Each coin also has a minimum fee and a minimum transaction value.</p>

**Is BlockBee non-custodial?**
BlockBee calls itself non-custodial and forwards each payment to your wallet, but the payment first lands on an address BlockBee generates, so funds pass through it for the time the forward takes. Shieldz and BTCPay Server settle to your own address with no intermediate address.

**Does BlockBee require KYC?**
No, BlockBee does not ask for KYC to start. NOWPayments lets you start without it but requires verification for fiat payouts, and CoinGate requires business verification (KYB) before live payments. Shieldz and BTCPay Server need none.

**Is there a free alternative to BlockBee?**
Yes. Shieldz charges a $0 platform fee and needs no server, and BTCPay Server and PayRam charge 0% but run on a server you pay for. Network fees apply on every option.

<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is the best BlockBee alternative?","acceptedAnswer":{"@type":"Answer","text":"It depends on what you want to change. To stop paying a percentage fee without running a server, Shieldz ($0 platform fee, settles straight to your wallet). To self-host open-source software, BTCPay Server. For fiat (EUR) payouts and compliance paperwork, CoinGate. For a larger coin list and managed subscriptions, NOWPayments."}},{"@type":"Question","name":"How much does BlockBee charge?","acceptedAnswer":{"@type":"Answer","text":"BlockBee's fees page lists 1% on deposits and 0.5% on payouts for merchants under $10,000 a month, falling in steps to 0.25% and 0.125% above $25 million a month, plus blockchain network fees. Each coin also has a minimum fee and a minimum transaction value."}},{"@type":"Question","name":"Is BlockBee non-custodial?","acceptedAnswer":{"@type":"Answer","text":"BlockBee calls itself non-custodial and forwards each payment to your wallet, but the payment first lands on an address BlockBee generates, so funds pass through it for the time the forward takes. Shieldz and BTCPay Server settle to your own address with no intermediate address."}},{"@type":"Question","name":"Does BlockBee require KYC?","acceptedAnswer":{"@type":"Answer","text":"No, BlockBee does not ask for KYC to start. NOWPayments lets you start without it but requires verification for fiat payouts, and CoinGate requires business verification (KYB) before live payments. Shieldz and BTCPay Server need none."}},{"@type":"Question","name":"Is there a free alternative to BlockBee?","acceptedAnswer":{"@type":"Answer","text":"Yes. Shieldz charges a $0 platform fee and needs no server, and BTCPay Server and PayRam charge 0% but run on a server you pay for. Network fees apply on every option."}}]}</script>
