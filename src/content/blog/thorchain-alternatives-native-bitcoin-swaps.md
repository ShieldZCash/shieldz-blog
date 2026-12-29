---
title: "THORChain Alternatives for Native Bitcoin Swaps: What Works After the 2026 Hacks (Live Quotes)"
seoTitle: "THORChain Alternatives for Native BTC Swaps (December 2026)"
description: "Five THORChain alternatives for native BTC, checked December 29, 2026: which are live, who lost money in the 2026 hacks, and same-minute quotes to 20 BTC."
pubDate: 2026-12-29
author: "Deniz Yanbollu"
tags: ["thorchain alternatives", "native bitcoin swap", "chainflip", "near intents", "cross-chain swap", "data"]
eyebrow: "Comparison"
image: "https://shieldz.cash/blog/og/thorchain-alternatives-dec-2026.png"
ogImage: "https://shieldz.cash/blog/og/thorchain-alternatives-dec-2026.png"
---

**The main THORChain alternatives for swapping native Bitcoin are Chainflip, NEAR Intents, BOB Gateway and Relay. All four returned live BTC quotes on December 29, 2026. THORChain was quoting too. MAYAChain was halted, and Garden returned no quote for the pairs we tested.**

Most comparisons of these protocols were written before the autumn of 2026, and that matters. Chainflip lost about $12.6 million on November 21 and only <a href="https://chainflip.io/blog/native-swaps-return-to-chainflip" rel="nofollow noopener" target="_blank">reopened native swaps on December 21</a>. NEAR Intents, MAYAChain, a Garden solver and THORChain itself were all hit in the same year. This guide covers what is running now, who paid for each loss, what the same bitcoin buys on each route, and what happens if your deposit gets flagged.

*Disclosure: we run [Shieldz Swap](https://swap.shieldz.cash/), which charges 0.15% (0.05% from $500,000, except on Chainflip routes) and sends swaps through Chainflip, NEAR Intents, BOB Gateway, Relay, MAYAChain and Garden. We don't route through THORChain, so we earn nothing when you use it. Check our numbers against the linked sources.*

## The short answer

- **Highest quote:** Chainflip, in all 11 tests it answered, out of 12. Its quotes are estimates, and it has the most recent serious hack.
- **Highest guaranteed minimum on BTC to USDC, up to 2 BTC:** BOB Gateway. The biggest headline quote did not carry the biggest floor.
- **Fastest estimate for small swaps:** Relay, at seconds for 0.02 to 0.2 BTC. At 2 BTC its estimate rose to 20 minutes.
- **20 BTC into USDC on Ethereum:** NEAR Intents was the only alternative that quoted it.
- **When to stay with THORChain:** you want its pools and validator set, and its quote is close. In our tests the best alternative beat it by 0.21% to 0.94%.
- **Avoid for now:** MAYAChain, which refused every pair in our status check.

## Which native Bitcoin swap routes are working right now?

**Five of the seven routes we checked returned a native BTC quote on December 29, 2026: THORChain, Chainflip, NEAR Intents, BOB Gateway and Relay.** We checked between 15:00 and 16:07 UTC.

| Route | Status on December 29, 2026 | How it settles a BTC swap | 2026 security incident |
|---|---|---|---|
| **THORChain** | Quoting BTC | Validator-run vaults and liquidity pools | $10.7M, May 15; smaller events in the autumn |
| **Chainflip** | Quoting BTC | Validator-run vaults and an on-chain market maker auction | $736K, September 12; about $12.6M, November 21 |
| **NEAR Intents** | Quoting BTC | One-time deposit address, filled by competing market makers | $3.8M, September 29 to October 1, returned in full |
| **BOB Gateway** | Quoting BTC | A solver takes the BTC and pays out on the other chain | None confirmed in our search |
| **Relay** | Quoting BTC | A solver fills the order from its own funds | None confirmed in our search |
| **MAYAChain** | Halted: "trading is halted, can't process swap" | Validator-run vaults, forked from THORChain | $1.7M taken, August |
| **Garden** | No quote on the pairs we tested | Atomic swaps with time-locked contracts | About $450K from a solver, July 26 |

"None confirmed in our search" is not a safety rating. It means we found no confirmed exploit, and a younger or smaller route has had less time to be attacked.

Status changes quickly. THORChain publishes its own at the <a href="https://gateway.liquify.com/chain/thorchain_api/thorchain/inbound_addresses" rel="nofollow noopener" target="_blank">inbound addresses endpoint</a>, and its <a href="https://docs.thorchain.org/what-is-thorchain-and-rune" rel="nofollow noopener" target="_blank">documentation</a> tells users to check there because individual chains are sometimes paused. Our [route status page](https://swap.shieldz.cash/status) checks the others every hour.

## How much do you get on each route? Same-minute quotes

**Chainflip gave the highest quote in every test it answered, and the best alternative beat THORChain by 0.21% to 0.94%.** We quoted 0.02, 0.2, 2 and 20 BTC into three assets between 16:05 and 16:07 UTC on December 29, 2026. Bitcoin was about $48,200, so that is roughly $1,000 to $960,000.

How to read the tables:

- The alternatives are Shieldz Swap quotes, **after our fee**.
- THORChain's figures come straight from its <a href="https://dev.thorchain.org/swap-guide/quickstart-guide.html" rel="nofollow noopener" target="_blank">public quote API</a>, with rapid streaming on and **no app fee added**. Most apps that use THORChain add one, so this comparison favours THORChain.
- A dash means the route returned no quote in that check. It may still work at another time.
- These are quotes, not completed swaps.

<figure style="margin:28px 0">
  <a href="/blog/charts/thorchain-alternatives-quote-gap-dec-2026.svg"><img src="/blog/charts/thorchain-alternatives-quote-gap-dec-2026.svg" alt="How much more the best alternative quoted than THORChain on 2026-12-29: 0.02 BTC to USDC +0.52% (Chainflip), 0.2 BTC to USDC +0.61% (Chainflip), 2 BTC to USDC +0.57% (Chainflip), 20 BTC to USDC +0.21% (NEAR Intents), 0.02 BTC to USDT +0.40% (Chainflip), 0.2 BTC to USDT +0.38% (Chainflip), 2 BTC to USDT +0.37% (Chainflip), 20 BTC to USDT +0.49% (Chainflip), 0.02 BTC to ETH +0.94% (Chainflip), 0.2 BTC to ETH +0.86% (Chainflip), 2 BTC to ETH +0.89% (Chainflip), 20 BTC to ETH +0.86% (Chainflip)." width="860" height="692" loading="lazy" style="width:100%;height:auto;border-radius:16px"></a>
  <figcaption style="font-size:13px;color:#949494;margin-top:8px">The best alternative quoted 0.21% to 0.94% more than THORChain. The gap was widest on BTC to ETH.</figcaption>
</figure>

### BTC to USDC on Ethereum

| You send | Chainflip (USDC) | NEAR Intents (USDC) | BOB Gateway (USDC) | Relay (USDC) | THORChain (USDC) |
|---|---|---|---|---|---|
| 0.02 BTC | **962.08** | 958.76 | 959.75 | 957.08 | 957.13 |
| 0.2 BTC | **9,622.01** | 9,590.51 | 9,602.87 | 9,575.97 | 9,563.48 |
| 2 BTC | **96,221** | 95,897 | 96,036 | 95,727 | 95,678 |
| 20 BTC | – | **959,116** | – | – | 957,103 |

### BTC to USDT on Tron (TRC-20)

| You send | Chainflip (USDT) | NEAR Intents (USDT) | BOB Gateway (USDT) | Relay (USDT) | THORChain (USDT) |
|---|---|---|---|---|---|
| 0.02 BTC | **958.44** | 957.78 | 955.42 | 955.14 | 954.60 |
| 0.2 BTC | **9,625.20** | 9,586.30 | 9,605.10 | 9,571.30 | 9,588.58 |
| 2 BTC | **96,303** | 95,886 | 96,102 | 95,692 | 95,949 |
| 20 BTC | **962,980** | 959,527 | – | – | 958,245 |

### BTC to ETH on Ethereum

| You send | Chainflip (ETH) | NEAR Intents (ETH) | BOB Gateway (ETH) | Relay (ETH) | THORChain (ETH) |
|---|---|---|---|---|---|
| 0.02 BTC | **0.6245** | – | – | – | 0.6187 |
| 0.2 BTC | **6.2450** | – | 6.2223 | 6.2015 | 6.1917 |
| 2 BTC | **62.4690** | – | 62.1882 | – | 61.9184 |
| 20 BTC | **624.6285** | – | – | – | 619.2880 |

### The highest quote is not the highest guarantee

**On BTC to USDC, Chainflip had the highest quote at 0.02, 0.2 and 2 BTC, but BOB Gateway had the highest guaranteed minimum each time.** The minimum is what you are protected down to before the swap is refunded instead of filled.

| Guaranteed minimum (USDC) | Chainflip | NEAR Intents | BOB Gateway | Relay |
|---|---|---|---|---|
| 0.02 BTC | 952.46 | 950.13 | **953.80** | 953.35 |
| 0.2 BTC | 9,525.79 | 9,504.20 | **9,544.29** | 9,538.63 |
| 2 BTC | 95,259 | 95,034 | **95,460** | 95,354 |

If you want the best likely result, compare the quotes. If you can't tolerate a worse fill, compare the minimums. A good swap screen shows both.

### How long each route expects to take

| BTC to USDC, estimated time | Chainflip | NEAR Intents | BOB Gateway | Relay | THORChain |
|---|---|---|---|---|---|
| 0.02 BTC | 17 min | 14 min | 5 min | 4 s | 10 min |
| 0.2 BTC | 17 min | 14 min | 5 min | 4 s | 12 min |
| 2 BTC | 17 min | 14 min | 5 min | 20 min | 30 min |
| 20 BTC | – | 14 min | – | – | 68 min |

THORChain's longer times on big swaps are deliberate. It splits a large order into many small ones, a method it calls <a href="https://docs.thorchain.org/technical-documentation/thorchain-finance/continuous-liquidity-pools" rel="nofollow noopener" target="_blank">streaming</a>, which trades time for a better price. Chainflip waits for <a href="https://docs.chainflip.io/protocol/swapping-basics" rel="nofollow noopener" target="_blank">three Bitcoin confirmations, about 30 minutes</a> by its own documentation, so treat its shorter estimate with care.

## Which protocol is cheapest on completed swaps?

**NEAR Intents and THORChain were the cheapest in DefiLlama's study of completed swaps, and Chainflip was the most expensive.** That is the opposite of our quote ranking for Chainflip, so read both.

<a href="https://defillama.com/research/spotlight/thorchain-cross-chain-btc-to-eth-swap-cost" rel="nofollow noopener" target="_blank">DefiLlama Research</a> analysed 2,741 BTC to ETH swaps of $1,000 or more, made between September 15 and October 25, 2026:

| Protocol | Median all-in cost | On a $10,000 swap |
|---|---|---|
| NEAR Intents | 0.463% | $46.30 |
| THORChain | 0.472% | $47.20 |
| Chainflip | 0.534% | $53.40 |

The dollar column is our arithmetic from the median. Three things explain part of the gap between that study and our tables:

1. **It measured fills; we measured quotes.** Quotes can be better than what finally arrives.
2. **It includes app fees.** DefiLlama set NEAR's at 0.40% and used each project's own app for the other two. Ours include 0.15%, and nothing for THORChain.
3. **It predates Chainflip's November hack and relaunch.** Liquidity may have changed since.

DefiLlama also warns that NEAR Intents is in a subsidy phase and may not stay this cheap. The practical lesson is to compare live quotes on the day, because a ranking from two months ago won't tell you today's best price.

## What happened in the 2026 hacks, and who lost money?

**Five of the seven routes had a confirmed security incident in 2026, but the losses did not land on the same people.** For someone making a one-off swap, who absorbs the loss matters more than the headline figure.

| Date | Protocol | Amount | What failed | Who carried the loss |
|---|---|---|---|---|
| May 15 | THORChain | $10.7M | Flaw in the vault signing scheme | Protocol reserve first, then savers |
| July 26 | Garden | About $450K | One solver's off-chain database | The solver, according to Garden |
| August | MAYAChain | $1.7M taken | Six chained software bugs | Liquidity pools, down about $10.9M in value |
| September 12 | Chainflip | $736K | Tron memo handling | Covered from surplus vault funds |
| Sept 29 to Oct 1 | NEAR Intents | $3.8M | Refunds that left credit behind | Nobody in the end: returned in full |
| November 21 | Chainflip | About $12.6M | Stolen validator key shares | Liquidity providers, and users with swaps in progress |

### THORChain: $10.7 million in May, then a rough autumn

An attacker joined as a validator, slowly leaked other validators' key fragments, rebuilt one vault's private key and drained it. THORChain's <a href="https://blog.thorchain.org/thorchain-quarterly-report-q2-2026" rel="nofollow noopener" target="_blank">second-quarter report</a> puts the loss at about $10.7 million and says the network restarted on June 22 after about five weeks. The <a href="https://blog.thorchain.org/thorchain-exploit-report-2" rel="nofollow noopener" target="_blank">technical report</a> explains how the attack worked. Under the <a href="https://dev.thorchain.org/architecture/adr-028-exploit-conciliation.html" rel="nofollow noopener" target="_blank">recovery decision</a>, the protocol's own reserve took losses first and savers absorbed part of the rest.

The autumn brought more interruptions:

- **October 31 to November 3:** a one-block Ethereum reorganisation led THORChain to <a href="https://www.timesofblockchain.com/news/thorchain-eth-solvency/" rel="nofollow noopener" target="_blank">pay out 10 ETH it had never received</a>. The ETH was returned, and most chains were <a href="https://blog.thorchain.org/state-of-the-network-november-2026" rel="nofollow noopener" target="_blank">paused for two days</a>.
- **November 25:** a reviewer found <a href="https://www.bitcoin.com/exchanges/reviews/thorchain/" rel="nofollow noopener" target="_blank">bitcoin trading halted</a>. It was running again when they checked on December 3.
- **December 11:** an address-checking flaw let someone <a href="https://www.cryptotimes.io/2026/12/14/thorchain-hack-exploit-drains-0-667-eth-ethereum-trading-halted/" rel="nofollow noopener" target="_blank">withdraw the same funds repeatedly</a>, costing 0.667 ETH. Node operators' bonds covered it.

THORChain's halts are meant to protect its vaults. For a swapper, they mean the route can close with little warning.

### Chainflip: two exploits in ten weeks

The <a href="https://chainflip.io/blog/tron-usdt-exploit-what-happened-and-what-happens-next" rel="nofollow noopener" target="_blank">September exploit</a> took 736,442 USDT by tricking the network into refunding deposits twice on Tron. Validators then <a href="https://chainflip.io/blog/proposal-008-passed-making-tron-usdt-lps-whole" rel="nofollow noopener" target="_blank">voted to compensate liquidity providers</a> from surplus funds.

The <a href="https://chainflip.io/blog/incident-report-vault-exploit-21-november-2026-part-1" rel="nofollow noopener" target="_blank">November exploit</a> was much larger: 133.34 BTC, 520.22 ETH, 3.25 million USDC and 758,141 USDT. Chainflip's <a href="https://chainflip.io/blog/incident-report-vault-exploit-21-november-2026-part-2" rel="nofollow noopener" target="_blank">investigation</a> points to a flaw in ZeroMQ, an outside networking library, that let the attacker copy key shares from validators.

Some users with swaps in progress were caught in it. Under the proposed <a href="https://chainflip.io/blog/introducing-the-chainflip-recovery-fund" rel="nofollow noopener" target="_blank">recovery fund</a> they are paid before liquidity providers, with claims under $5,000 first. If that includes you, look up your swap on the <a href="https://chainflip.io/recovery" rel="nofollow noopener" target="_blank">recovery page</a>.

### Is Chainflip safe to use again?

**Chainflip is live, and it says the flaw is fixed on every validator, but the relaunch is only eight days old as of this article.** Its <a href="https://chainflip.io/blog/native-swaps-return-to-chainflip" rel="nofollow noopener" target="_blank">relaunch post</a> says the network moved to new machines with new keys, and that only approved operators can run a validator. Boost, Lending and Stablecoin Strategies remain offline. The <a href="https://chainflip.io/blog/incident-report-vault-exploit-21-november-2026-part-3" rel="nofollow noopener" target="_blank">third incident report</a> listed further work, such as separating the signing process, as still in progress when it was written.

Restricting who can validate reduces one risk and makes the network less open. Whether that is a good trade depends on what you wanted from it. If you use Chainflip now, starting with a small swap is sensible.

### NEAR Intents: $3.8 million taken and returned

An attacker made deposit notifications fail so that deposits were refunded while the internal credit stayed. <a href="https://guardian.security/blog/near-intents-exploit-explained/" rel="nofollow noopener" target="_blank">Guardian's analysis</a> says they withdrew about $3.8 million, and that it took about 40 hours to notice. The money came back in full, and the project's postmortem, <a href="https://thedefiant.io/news/security/near-intents-postmortem-links-3-8-million-exploit-to-deposit-bug" rel="nofollow noopener" target="_blank">reported by The Defiant</a>, says all affected users were made whole. <a href="https://blocksec.com/blog/near-intents-refund-exploit-security" rel="nofollow noopener" target="_blank">BlockSec</a> published a code-level review.

The good outcome depended on the attacker returning the money. The slow detection is the part to remember.

### MAYAChain and Garden

<a href="https://cointelegraph.com/news/maya-protocol-1-7m-exploit-network-halt" rel="nofollow noopener" target="_blank">MAYAChain</a> halted in August after an attacker chained six bugs and took about $1.7 million. More than four months later, it still refused our quotes.

<a href="https://cointelegraph.com/news/garden-finance-app-offline-450k-htlc-exploit" rel="nofollow noopener" target="_blank">Garden</a> says July's incident hit one independent solver's database, and that no user funds were lost. It gave the same account of an <a href="https://garden.finance/blog/garden-incident-report-october-30-2025" rel="nofollow noopener" target="_blank">$11.4 million theft in October 2025</a>. Security firm Blockaid had described July's drain as coming from Garden's contracts, which Garden disputes.

## Can your bitcoin be frozen on a non-custodial route?

**Yes, on some routes. "Non-custodial" means no company runs an account for you. It does not mean every deposit is certain to be swapped or returned at once.** This is the least understood part of native Bitcoin swaps, and the rules differ by protocol.

| Route | What its documentation says about a flagged deposit | Could you be asked for ID? |
|---|---|---|
| **BOB Gateway, wallet connected** | Checked before you send. If it fails, nothing leaves your wallet | Not at that point |
| **BOB Gateway, sent by QR or address** | Checked after your BTC arrives. The solver must hold flagged funds during a review | **Yes, ID or a liveness check** |
| **Relay** | The fill is cancelled and funds stay in the protocol, where the depositor can withdraw them | Not stated on that page |
| **Garden** | Solvers are told not to start the swap, and you refund yourself after it expires | Not stated on that page |
| **NEAR Intents** | Addresses are screened when you ask for a quote. We found no published rule for a deposit flagged later | Not stated on that page |
| **Chainflip** | The app or broker can reject a deposit. In one reported case the funds were refunded | Not documented where we looked |
| **THORChain** | Declined a request to block a hacker's addresses | No identity step in the protocol |

Sources: <a href="https://www.gobob.xyz/en/blog/wallet-screening-explained" rel="nofollow noopener" target="_blank">BOB Gateway</a>, <a href="https://docs.relay.link/security/transaction-screening" rel="nofollow noopener" target="_blank">Relay</a>, <a href="https://garden.finance/docs/home/compliance/address_screening" rel="nofollow noopener" target="_blank">Garden</a>, <a href="https://docs.near-intents.org/security-compliance/risk-and-compliance" rel="nofollow noopener" target="_blank">NEAR Intents</a>, <a href="https://tozvan.com/fund-tracing/bitget-exploiter-deposit-chainflip-broker-rejection" rel="nofollow noopener" target="_blank">a rejected Chainflip deposit</a> and <a href="https://www.coindesk.com/tech/2026/09/28/thorchain-rejects-bitget-request-to-block-hacker-as-usd6-million-moves-to-bitcoin" rel="nofollow noopener" target="_blank">CoinDesk on THORChain</a>.

Three points follow from this:

1. **Sending without connecting a wallet has a cost on BOB Gateway.** It is convenient, and we offer it, but your address can only be checked after the coins arrive. BOB itself recommends a connected wallet if you want screening done first.
2. **Location rules apply too.** NEAR Intents lists <a href="https://docs.near-intents.org/security-compliance/restricted-jurisdictions" rel="nofollow noopener" target="_blank">restricted countries</a>, and those rules also cover apps built on its swap API.
3. **THORChain's neutrality cuts both ways.** Nobody screens you at the protocol level, but the apps in front of it can. It also means stolen funds pass through, which has drawn public criticism.

## The five alternatives, one by one

### Chainflip: the best quotes, the freshest scar

Chainflip is the closest design to THORChain: validators hold native BTC in shared vaults, and swaps settle on its own chain. Market makers compete to fill each order.

- **Good for:** the highest quote, especially BTC to ETH and larger swaps.
- **Fees:** a <a href="https://chainflip.io/blog/crypto-swap-size-best-amount-swap" rel="nofollow noopener" target="_blank">0.10% network fee with a $0.50 minimum</a>, plus liquidity and app fees and gas.
- **Watch for:** deposit addresses <a href="https://docs.chainflip.io/protocol/how-swapping-works" rel="nofollow noopener" target="_blank">stay open for 24 hours</a>. Late deposits may not be recognised, and coins sent straight to a vault are lost.
- **Weak point:** two exploits in 2026 and a very recent relaunch.

More detail: [how Shieldz routes through Chainflip](https://swap.shieldz.cash/protocols/chainflip).

### NEAR Intents: the all-rounder for size

You send BTC to a <a href="https://docs.near-intents.org/integration/distribution-channels/1click-api/about-1click-api" rel="nofollow noopener" target="_blank">one-time deposit address</a> and market makers compete to deliver the other asset.

- **Good for:** large swaps into stablecoins. It was the only alternative to quote 20 BTC into USDC.
- **Fees:** the protocol charges almost nothing today, according to DefiLlama, so the app fee is most of what you pay.
- **Weak point:** less decentralised than THORChain or Chainflip in DefiLlama's assessment, and October's exploit went unnoticed for about 40 hours.

More detail: [NEAR Intents on Shieldz](https://swap.shieldz.cash/protocols/near).

### BOB Gateway: strong minimums, stricter screening

A solver takes your BTC and releases the asset you asked for on the other chain.

- **Good for:** BTC to stablecoins, with a higher floor than the other routes in our USDC tests and estimates of about five to six minutes.
- **Fees:** <a href="https://docs.gobob.xyz/gateway/fees" rel="nofollow noopener" target="_blank">no protocol fee today</a>. The solver's margin is inside the rate, and apps can add their own.
- **Refunds:** <a href="https://docs.gobob.xyz/gateway/refunds" rel="nofollow noopener" target="_blank">automatic to your Bitcoin refund address</a> if the swap can't complete, minus the miner fee.
- **Weak point:** going from BTC to a token, <a href="https://www.gobob.xyz/en/blog/bob-gateway-vs-thorchain" rel="nofollow noopener" target="_blank">the solver holds your bitcoin</a> once you pay, and that direction isn't verified by Bitcoin proofs. The reverse direction is.

More detail: [BOB Gateway on Shieldz](https://swap.shieldz.cash/protocols/bob).

### Relay: speed for smaller amounts

Relay's solvers pay you from their own funds, which is why its estimates are measured in seconds.

- **Good for:** small swaps where time matters more than the last few dollars.
- **Refunds:** paid <a href="https://docs.relay.link/references/api/api_core_concepts/refunds" rel="nofollow noopener" target="_blank">on the chain you sent from</a>, minus gas.
- **Watch for:** sending from an exchange. If the refund is set to go to the original sender and that is a known exchange address, <a href="https://docs.relay.link/features/deposit-addresses" rel="nofollow noopener" target="_blank">Relay won't send it automatically</a>.
- **Weak point:** the lowest or second-lowest quote in every test it answered, and nothing at 20 BTC.

More detail: [Relay on Shieldz](https://swap.shieldz.cash/protocols/relay).

### Garden: the cleanest design, patchy availability

Garden uses <a href="https://garden.finance/docs/contracts/overview" rel="nofollow noopener" target="_blank">atomic swaps</a>: contracts built so that either both sides complete or both get their money back.

- **Good for:** people who care most about not trusting whoever fills the order.
- **Weak point:** it returned no quote in any of our 12 tests, and its solvers were hit in both 2025 and 2026.

More detail: [Garden on Shieldz](https://swap.shieldz.cash/protocols/garden).

## When is THORChain still the better choice?

**Choose THORChain when its live quote is competitive, you value a protocol that doesn't screen users, or you want to avoid relying on a single solver.** We don't earn from it, and it still deserves a fair hearing:

- **It performs well on completed swaps.** In DefiLlama's study it was within 0.01 percentage points of the cheapest route.
- **It handles size.** It quoted all 12 of our tests, including every 20 BTC swap. Only Chainflip came close, with 11.
- **It is heavily used.** THORChain reports <a href="https://blog.thorchain.org/state-of-the-network-november-2026" rel="nofollow noopener" target="_blank">$5.31 billion in swap volume for November 2026</a>.

The arguments against it are the frequent halts, long waits on big orders, and the <a href="https://dev.thorchain.org/concepts/memos.html" rel="nofollow noopener" target="_blank">memo</a> that each Bitcoin transaction normally carries. Not every wallet can add one. <a href="https://dev.thorchain.org/swap-guide/memoless-swaps.html" rel="nofollow noopener" target="_blank">Memoless swaps</a> solve that by encoding a reference in the amount, so the amount must be sent exactly.

Compare the apps themselves in [Shieldz vs THORSwap](https://swap.shieldz.cash/vs/thorswap).

## Which route should you pick?

| Your situation | Start with | Why |
|---|---|---|
| Taking profit from BTC into USDC, under about $100,000 | BOB Gateway or Chainflip | Highest floor or highest quote |
| Moving $500,000 or more into stablecoins | NEAR Intents, Chainflip, THORChain | The only ones that quoted 20 BTC |
| BTC to ETH | Chainflip, then BOB Gateway | Best two quotes wherever both answered |
| You need it within minutes | Relay | Shortest estimates up to 0.2 BTC |
| You don't want to use a recently hacked vault | BOB Gateway or Relay | No confirmed 2026 exploit found, but you rely on a solver |
| You want no protocol-level screening | THORChain | Declined to block addresses, even under pressure |
| Your coins are on an exchange | Withdraw to your own wallet first | Refunds to exchange addresses can fail |

## How to swap native Bitcoin without THORChain

1. **Move the BTC to a wallet you control.** Don't send a swap deposit straight from an exchange.
2. **Compare live quotes.** Open [Shieldz Swap](https://swap.shieldz.cash/), choose BTC and the coin you want, and look at the amount received, the minimum and the time for every route.
3. **Check the route's name and status.** Use the [status page](https://swap.shieldz.cash/status), and the protocol's own announcements if it was recently paused.
4. **Enter an address you control on the receiving chain.** Check the network: USDT on Tron and USDT on Ethereum are different tokens. If you are asked for a refund address, use your own Bitcoin address.
5. **Send a small test first.** On a large swap, the extra miner fee is cheap insurance.
6. **Send the exact amount before the quote expires.** Never reuse an old deposit address.
7. **Keep the transaction ID and swap link until the coins arrive.** You will need them for any refund.

Ready to compare? See live routes for [BTC to USDC](https://swap.shieldz.cash/swap/btc-to-usdc), [BTC to USDT on Tron](https://swap.shieldz.cash/swap/btc-to-usdt), [BTC to ETH](https://swap.shieldz.cash/swap/btc-to-eth) and [BTC to SOL](https://swap.shieldz.cash/swap/btc-to-sol). Using a Ledger, Trezor or Keystone? Follow the [hardware wallet guide](https://shieldz.cash/blog/swap-crypto-with-hardware-wallet). Swapping six figures or more? Read [what a large swap really costs](https://shieldz.cash/blog/large-crypto-swaps).

## What about wrapped Bitcoin or an instant exchange?

**Both work, but each swaps protocol risk for trust in a company.** Wrapped bitcoin such as WBTC or cbBTC is a token that depends on a custodian holding the real coins. It suits people who want to use BTC inside Ethereum apps. Our guide to [wrapped and native tokens](https://swap.shieldz.cash/learn/wrapped-vs-native-tokens) explains the difference.

Instant exchanges take your deposit into their own wallets and send back the other coin. They are simple and support many assets, but the operator can stop a swap and ask for identity documents. In our December data, [30 of 81 swap apps could hold a flagged swap for verification](https://shieldz.cash/blog/do-cross-chain-swap-apps-require-kyc).

## How we tested

- **Quotes:** 12 combinations (0.02, 0.2, 2 and 20 BTC into USDC on Ethereum, USDT on Tron and ETH), taken between 16:05:42 and 16:06:32 UTC on December 29, 2026. Each pair of requests to Shieldz's router and THORChain's API ran within seconds of each other.
- **Fees:** Shieldz quotes include our fee. THORChain quotes include its network and liquidity fees but no app fee. The Bitcoin miner fee you pay to send is extra on all of them.
- **Status:** THORChain's from its own API. The others from our router's responses, so a route could be down for us and working elsewhere.
- **Incidents:** from each project's own reports where they exist, otherwise named news or security publications.
- **Limits:** one snapshot in one minute. We didn't complete these swaps, so we can't say which route would have delivered the most.

Found a mistake? Tell us on <a href="https://discord.gg/8AmvrMmvMp" rel="nofollow noopener" target="_blank">Discord</a> and we'll correct it here.

For larger amounts, see our [1 to 100 BTC test into USDC and USDT](/blog/swap-large-amount-of-bitcoin-without-exchange).

## FAQ

**What is the best THORChain alternative for native Bitcoin swaps?**
There isn't one best alternative. On December 29, 2026, Chainflip gave the highest quote in all 11 tests it answered, BOB Gateway had the highest guaranteed minimum on BTC to USDC up to 2 BTC, and NEAR Intents was the only alternative to quote 20 BTC into USDC.

**Is THORChain working right now?**
THORChain was quoting native BTC swaps at 16:06 UTC on December 29, 2026. It pauses often, including a two-day halt that ended on November 3, so check its status before sending.

**Is Chainflip back online after the hack?**
Yes. Chainflip restarted native swaps on December 21, 2026, a month after an attacker took about $12.6 million from its Bitcoin and Ethereum vaults. Boost, Lending and Stablecoin Strategies were still offline at relaunch.

**Is MAYAChain working?**
Not when we checked. On December 29, 2026, MAYAChain refused quotes with the message "trading is halted, can't process swap". It first halted after a $1.7 million exploit in August.

**Which is cheaper, THORChain, Chainflip or NEAR Intents?**
On completed BTC to ETH swaps from September 15 to October 25, 2026, DefiLlama measured median costs of 0.463% on NEAR Intents, 0.472% on THORChain and 0.534% on Chainflip. In our live quotes on December 29, Chainflip offered the most. Compare on the day.

**Can I swap Bitcoin to USDC without an exchange?**
Yes. Chainflip, NEAR Intents, BOB Gateway, Relay and THORChain all quoted native BTC to USDC on Ethereum on December 29, 2026. For 0.02 BTC the quotes ranged from 957.08 to 962.08 USDC.

**Can a non-custodial Bitcoin swap be frozen?**
It can on some routes. BOB Gateway says a flagged deposit sent without connecting a wallet must be held for review, and that you may be asked for ID. Relay says the depositor can withdraw a blocked deposit, and Garden says you can refund after the swap expires.

**Did users lose money in the 2026 cross-chain hacks?**
Some did. Chainflip's November exploit affected liquidity providers and users with swaps in progress, and THORChain savers absorbed part of May's loss. NEAR Intents says affected users were made whole, and Garden says no user funds were lost.

**How long does a native Bitcoin swap take?**
Estimates on December 29, 2026 ranged from seconds on Relay for small amounts to between 17 and 27 minutes on Chainflip. THORChain estimated 10 minutes for 0.02 BTC and up to 2 hours 45 minutes for 20 BTC into USDT, because it splits large orders.

**Do I need to connect a wallet to swap native BTC?**
No. Several routes give you a deposit address that you can pay from any Bitcoin wallet. Connecting one can still help: BOB Gateway screens connected wallets before any coins leave, not after.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Claim",
  "text": "On December 29, 2026, five of seven native Bitcoin swap routes returned live BTC quotes: THORChain, Chainflip, NEAR Intents, BOB Gateway and Relay. MAYAChain was halted and Garden returned no quote.",
  "firstAppearance": {
    "@type": "CreativeWork",
    "url": "https://shieldz.cash/blog/thorchain-alternatives-native-bitcoin-swaps",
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
  "text": "In 12 same-minute quotes for swapping 0.02 to 20 native BTC into USDC, USDT or ETH on December 29, 2026, the best THORChain alternative beat THORChain's quote by 0.21% to 0.94%, and Chainflip gave the highest quote in all 11 tests it answered.",
  "firstAppearance": {
    "@type": "CreativeWork",
    "url": "https://shieldz.cash/blog/thorchain-alternatives-native-bitcoin-swaps",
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
  "name": "How to swap native Bitcoin without THORChain",
  "description": "Swap native BTC to USDC, USDT, ETH or SOL from your own wallet by comparing Chainflip, NEAR Intents, BOB Gateway and Relay.",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Move the BTC to a wallet you control",
      "text": "Don't send a swap deposit straight from an exchange."
    },
    {
      "@type": "HowToStep",
      "name": "Compare live quotes",
      "text": "Open Shieldz Swap, choose BTC and the coin you want, and look at the amount received, the minimum and the time for every route."
    },
    {
      "@type": "HowToStep",
      "name": "Check the route's name and status",
      "text": "Use the status page, and the protocol's own announcements if it was recently paused."
    },
    {
      "@type": "HowToStep",
      "name": "Enter an address you control on the receiving chain",
      "text": "Check the network: USDT on Tron and USDT on Ethereum are different tokens. If you are asked for a refund address, use your own Bitcoin address."
    },
    {
      "@type": "HowToStep",
      "name": "Send a small test first",
      "text": "On a large swap, the extra miner fee is cheap insurance."
    },
    {
      "@type": "HowToStep",
      "name": "Send the exact amount before the quote expires",
      "text": "Never reuse an old deposit address."
    },
    {
      "@type": "HowToStep",
      "name": "Keep the transaction ID and swap link until the coins arrive",
      "text": "You will need them for any refund."
    }
  ]
}
</script>
