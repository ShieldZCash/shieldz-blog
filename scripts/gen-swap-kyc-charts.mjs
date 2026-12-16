// Charts for "do-cross-chain-swap-apps-require-kyc", built from the dataset itself
// (public/data/cross-chain-swaps-2026.json) so a chart can never disagree with the table.
// 1) swap-kyc-by-category.svg  2) swap-kyc-by-custody.svg
// Run: node scripts/gen-swap-kyc-charts.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const T = { bg:"#161616", line:"#262626", grid:"#242424", ink:"#fafafa", muted:"#9c9c9c", faint:"#777", bar:"#3a3a3a", grnA:"#57d497", grnB:"#2fb573", red:"#f5361c", amber:"#d99a2b" };
const FONT = "ui-sans-serif,system-ui,sans-serif";
const MONO = "Menlo,ui-monospace,monospace";
mkdirSync("public/charts", { recursive: true });

const data = JSON.parse(readFileSync("public/data/cross-chain-swaps-2026.json", "utf8"));
const active = data.apps.filter((a) => a.status === "active");
const SOURCE = `Shieldz cross-chain swap dataset v${data.version}, ${data.updated}. KYC and custody from official pages and terms.`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const pct = (x) => `${+x.toFixed(3)}%`;

const frame = (W, H, title, sub, unit, body, aria) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(aria)}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${T.grnB}"/><stop offset="1" stop-color="${T.grnA}"/></linearGradient></defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${T.bg}" stroke="${T.line}"/>
  <rect x="0" y="0" width="${W}" height="5" fill="${T.grnB}"/>
  <text x="28" y="44" font-size="20" font-weight="700" fill="${T.ink}" font-family="${FONT}">${esc(title)}</text>
  <text x="28" y="66" font-size="13" fill="${T.faint}" font-family="${FONT}">${esc(sub)}</text>
  <text x="${W - 28}" y="44" text-anchor="end" font-size="13" font-weight="600" fill="${T.grnA}" font-family="${FONT}">${unit}</text>
  ${body}
  <text x="28" y="${H - 16}" font-size="11" fill="${T.faint}" font-family="${FONT}">${esc(SOURCE)}</text>
  <text x="${W - 28}" y="${H - 16}" text-anchor="end" font-size="11" fill="${T.faint}" font-family="${MONO}">shieldz.cash</text>
</svg>
`;
const write = (name, svg) => { writeFileSync(`public/charts/${name}.svg`, svg); console.log(`wrote public/charts/${name}.svg`); };


const KYC = [["none", T.grnB, "No KYC: no account, nothing to hold"], ["risk-based", T.red, "Risk-based: no account, but a flagged swap can be held for KYC"]];
const legend = (H) => KYC.map(([, color, label], i) => `<rect x="28" y="${H - 76 + i * 20}" width="14" height="14" rx="3" fill="${color}"/><text x="48" y="${H - 64 + i * 20}" font-size="12.5" fill="${T.muted}" font-family="${FONT}">${esc(label)}</text>`).join("");

function stacked(rows, { W, x0, top, rowH }) {
  const plotW = W - x0 - 60;
  return rows.map((r, i) => {
    const y = top + i * rowH; let x = x0;
    const segs = KYC.map(([k, color]) => {
      const m = r.all.filter((a) => a.kyc === k).length; if (!m) return "";
      const w = (m / r.all.length) * plotW;
      const s = `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="30" fill="${color}"/>` +
        (w > 22 ? `<text x="${(x + w / 2).toFixed(1)}" y="${y + 20}" text-anchor="middle" font-size="13" font-weight="700" fill="#0e0e0e" font-family="${FONT}">${m}</text>` : "");
      x += w; return s;
    }).join("");
    return `<text x="28" y="${y + 20}" font-size="15" font-weight="600" fill="${T.muted}" font-family="${FONT}">${esc(r.label)} (${r.all.length})</text>` + segs;
  }).join("\n  ");
}
const desc = (rows) => rows.map((r) => `${r.label}: ${r.all.filter((a) => a.kyc === "none").length} no KYC, ${r.all.filter((a) => a.kyc === "risk-based").length} risk-based`).join("; ");
const nRisk = active.filter((a) => a.kyc === "risk-based").length;

/* 1. KYC by category */
{
  const LABEL = { aggregator: "Aggregators", wallet: "Wallets", frontend: "THORChain/Maya front-ends", "instant-exchange": "Instant exchanges", "exchange-aggregator": "Exchange comparison sites" };
  const rows = Object.entries(LABEL).map(([c, label]) => ({ label, all: active.filter((a) => a.category === c) }))
    .sort((a, b) => a.all.filter((x) => x.kyc === "risk-based").length / a.all.length - b.all.filter((x) => x.kyc === "risk-based").length / b.all.length);
  const W = 860, top = 100, rowH = 50, H = top + rows.length * rowH + 92;
  write("swap-kyc-by-category", frame(W, H, `${nRisk} of ${active.length} swap apps can hold a flagged swap for KYC`,
    "No app asks for ID up front. These can ask after your coins have arrived.", "apps",
    stacked(rows, { W, x0: 318, top, rowH }) + legend(H), `KYC by category across ${active.length} cross-chain swap apps: ${desc(rows)}.`));
}

/* 2. Custody predicts KYC */
{
  const rows = [["non-custodial", "Non-custodial"], ["hybrid", "Hybrid"], ["custodial", "Custodial"]].map(([k, label]) => ({ label, all: active.filter((a) => a.custody === k) }));
  const W = 860, top = 100, rowH = 52, H = top + rows.length * rowH + 92;
  write("swap-kyc-by-custody", frame(W, H, "Custody predicts KYC: no deposit address, nothing to freeze",
    "Cross-chain swap apps by who holds the coins mid-swap, and whether a swap can be held for KYC", "apps",
    stacked(rows, { W, x0: 230, top, rowH }) + legend(H), `KYC by custody across ${active.length} cross-chain swap apps: ${desc(rows)}.`));
}
