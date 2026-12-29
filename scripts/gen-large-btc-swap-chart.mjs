// Chart for the large Bitcoin swap post: largest single swap that got a quote, 2026-12-29.
// Run: node scripts/gen-large-btc-swap-chart.mjs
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

{
  const rows = [{"name": "SideShift", "note": "BTC to USDC, its page maximum", "val": 1.25, "label": "1.25 BTC", "good": false}, {"name": "Shieldz Swap", "note": "BTC to USDT (Ethereum)", "val": 25, "label": "25 BTC", "good": true}, {"name": "Shieldz Swap", "note": "BTC to USDC (Ethereum)", "val": 30, "label": "30 BTC", "good": true}, {"name": "Shieldz Swap", "note": "BTC to USDT (Tron)", "val": 30, "label": "30 BTC", "good": true}, {"name": "THORChain", "note": "All three pairs, largest size tested", "val": 100, "label": "100 BTC", "good": false}];
  const W = 860, top = 96, rowH = 46, H = top + rows.length * rowH + 44;
  const body = hbars(rows, { W, top, rowH, labelW: 230, max: 100 });
  writeFileSync("public/charts/large-btc-swap-limits-dec-2026.svg", frame(W, H,
    "Largest single Bitcoin swap that got a quote", "Sizes tested up to 100 BTC. Shieldz returned no quote at 40, 50 or 100 BTC.", "BTC per swap",
    "Source: Shieldz Swap router, THORChain quote API and SideShift's BTC to USDC page, 2026-12-29. Quotes, not fills.", body,
    `Largest single Bitcoin swap quoted on 2026-12-29: ${rows.map((r) => `${r.name} ${r.note} ${r.label}`).join(", ")}.`));
}
