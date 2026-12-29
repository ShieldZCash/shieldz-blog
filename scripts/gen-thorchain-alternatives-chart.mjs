// Chart for the THORChain alternatives post: best alternative quote vs THORChain's, 12 tests.
// Measurements: Shieldz Swap quotes (after our fee) vs THORChain's quote API (no app fee), 2026-12-29 16:05 to 16:07 UTC.
// Run: node scripts/gen-thorchain-alternatives-chart.mjs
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
  const rows = [{"name": "0.02 BTC to USDC", "note": "Chainflip", "val": 0.52}, {"name": "0.2 BTC to USDC", "note": "Chainflip", "val": 0.61}, {"name": "2 BTC to USDC", "note": "Chainflip", "val": 0.57}, {"name": "20 BTC to USDC", "note": "NEAR Intents", "val": 0.21}, {"name": "0.02 BTC to USDT", "note": "Chainflip", "val": 0.4}, {"name": "0.2 BTC to USDT", "note": "Chainflip", "val": 0.38}, {"name": "2 BTC to USDT", "note": "Chainflip", "val": 0.37}, {"name": "20 BTC to USDT", "note": "Chainflip", "val": 0.49}, {"name": "0.02 BTC to ETH", "note": "Chainflip", "val": 0.94}, {"name": "0.2 BTC to ETH", "note": "Chainflip", "val": 0.86}, {"name": "2 BTC to ETH", "note": "Chainflip", "val": 0.89}, {"name": "20 BTC to ETH", "note": "Chainflip", "val": 0.86}].map((r) => ({ ...r, good: true, label: `+${pct(r.val)}` }));
  const W = 860, top = 96, rowH = 46, H = top + rows.length * rowH + 44;
  const body = hbars(rows, { W, top, rowH, labelW: 170, max: 1.05 });
  writeFileSync("public/charts/thorchain-alternatives-quote-gap-dec-2026.svg", frame(W, H,
    "Best alternative vs THORChain: how much more it quoted", "12 tests, same minute. The route with the highest quote is named under each test.", "above THORChain",
    "Source: Shieldz Swap (after fee) and THORChain quote API (no app fee), 2026-12-29. Quotes, not fills.", body,
    `Best alternative quote above THORChain's on 2026-12-29: ${rows.map((r) => `${r.name} ${r.label} (${r.note})`).join(", ")}.`));
}
console.log("ok");
