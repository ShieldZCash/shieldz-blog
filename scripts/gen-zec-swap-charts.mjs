// Charts for the ZEC swap post.
// btc-to-zec-all-in-cost.svg: total cost of BTC -> ZEC by size (measured)
// Measurements: live swap.shieldz.cash/v1/quote, 2026-12-23 21:02 UTC, median of 5 rounds, against Coinbase mid.
// The November charts (zec-btc-routes, zec-swap-costs) stay in public/charts for old embeds.
// Run: node scripts/gen-zec-swap-charts.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const T = { bg:"#161616", line:"#262626", grid:"#242424", ink:"#fafafa", muted:"#9c9c9c", faint:"#777", bar:"#3a3a3a", grnA:"#57d497", grnB:"#2fb573" };
const FONT = "ui-sans-serif,system-ui,sans-serif";
const MONO = "Menlo,ui-monospace,monospace";
mkdirSync("public/charts", { recursive: true });

const frame = (W, H, title, sub, unit, source, body, aria) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${aria}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${T.grnB}"/><stop offset="1" stop-color="${T.grnA}"/></linearGradient></defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${T.bg}" stroke="${T.line}"/>
  <rect x="0" y="0" width="${W}" height="5" fill="${T.grnB}"/>
  <text x="28" y="44" font-size="20" font-weight="700" fill="${T.ink}" font-family="${FONT}">${title}</text>
  <text x="28" y="66" font-size="13" fill="${T.faint}" font-family="${FONT}">${sub}</text>
  <text x="${W - 28}" y="44" text-anchor="end" font-size="13" font-weight="600" fill="${T.grnA}" font-family="${FONT}">${unit}</text>
  ${body}
  <text x="28" y="${H - 16}" font-size="11" fill="${T.faint}" font-family="${FONT}">${source}</text>
  <text x="${W - 28}" y="${H - 16}" text-anchor="end" font-size="11" fill="${T.faint}" font-family="${MONO}">shieldz.cash</text>
</svg>
`;

function hbars(rows, { W, top, rowH, labelW, max, min = 0 }) {
  const x0 = 28 + labelW, plotW = W - x0 - 190;
  return rows.map((r, i) => {
    const y = top + i * rowH;
    const w = Math.max(4, ((r.val - min) / (max - min)) * plotW);
    return `<text x="28" y="${y + 20}" font-size="15" font-weight="600" fill="${r.good ? T.ink : T.muted}" font-family="${FONT}">${r.name}</text>` +
      `<text x="28" y="${y + 39}" font-size="11.5" fill="${T.faint}" font-family="${FONT}">${r.note}</text>` +
      `<rect x="${x0}" y="${y + 6}" width="${w.toFixed(1)}" height="30" rx="8" fill="${r.good ? "url(#g)" : T.bar}"/>` +
      `<text x="${(x0 + w + 12).toFixed(1)}" y="${y + 27}" font-size="16" font-weight="700" fill="${r.good ? T.grnA : T.ink}" font-family="${FONT}">${r.label}</text>`;
  }).join("\n  ");
}

const pct = (v) => `${v.toFixed(2)}%`;

{
  const rows = [
    { name: "0.001 BTC", note: "about $47", val: 0.94 },
    { name: "0.003 BTC", note: "about $141", val: 0.61 },
    { name: "0.01 BTC", note: "about $470", val: 0.52, good: true },
    { name: "0.1 BTC", note: "about $4,700", val: 0.52, good: true },
    { name: "0.5 BTC", note: "about $23,500", val: 0.56, good: true },
    { name: "1 BTC", note: "about $47,100", val: 0.56, good: true },
    { name: "2 BTC", note: "about $94,200", val: 0.58, good: true },
  ].map((r) => ({ ...r, label: pct(r.val) }));
  const W = 860, top = 96, rowH = 52, H = top + rows.length * rowH + 44;
  const body = hbars(rows, { W, top, rowH, labelW: 170, max: 1.05 });
  writeFileSync("public/charts/btc-to-zec-all-in-cost.svg", frame(W, H,
    "What a BTC to ZEC swap costs, by size", "Fees (0.35%) plus market spread. Shorter bar = more ZEC for your bitcoin.", "all-in cost",
    "Source: Shieldz Swap router, 2026-12-23, median of 5 quotes vs Coinbase. Your own network fee is extra.", body,
    `All-in cost of swapping BTC to ZEC by size on 2026-12-23: ${rows.map((r) => `${r.name} ${r.label}`).join(", ")}.`));
}
console.log("ok");
