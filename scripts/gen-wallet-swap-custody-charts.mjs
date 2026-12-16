// Charts for "are-wallet-swaps-custodial", built from the dataset itself
// (public/data/cross-chain-swaps-2026.json) so a chart can never disagree with the table.
// 1) wallet-swap-custody-map.svg: the 35 wallets, grouped by who holds the coins mid-swap
// 2) wallet-swap-fee-transparency.svg: fee transparency per custody group
// 3) wallet-swap-verified-fees.svg: every verified wallet fee, with Shieldz Swap as reference
// Run: node scripts/gen-wallet-swap-custody-charts.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const T = { bg:"#161616", line:"#262626", grid:"#242424", ink:"#fafafa", muted:"#9c9c9c", faint:"#777", bar:"#3a3a3a", grnA:"#57d497", grnB:"#2fb573", red:"#f5361c", amber:"#d99a2b" };
const FONT = "ui-sans-serif,system-ui,sans-serif";
const MONO = "Menlo,ui-monospace,monospace";
mkdirSync("public/charts", { recursive: true });

const data = JSON.parse(readFileSync("public/data/cross-chain-swaps-2026.json", "utf8"));
const wallets = data.apps.filter((a) => a.status === "active" && a.category === "wallet");
const SOURCE = `Shieldz cross-chain swap dataset v${data.version}, ${data.updated}. Custody and fees from official pages only.`;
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

const GROUPS = [
  ["non-custodial", "Non-custodial", "Held by code (contract, vault, escrow)", T.grnB],
  ["hybrid", "Hybrid", "Some routes use a custodial exchange", T.amber],
  ["custodial", "Custodial", "Swaps go to an exchange's wallet", T.red],
];
const by = (k) => wallets.filter((a) => a.custody === k).sort((a, b) => a.name.localeCompare(b.name));

/* 1. Custody map: three columns of wallet names */
{
  const W = 900, colW = (W - 56) / 3, top = 100, lineH = 22;
  const maxRows = Math.max(...GROUPS.map(([k]) => by(k).length));
  const H = top + 74 + maxRows * lineH + 50;
  const body = GROUPS.map(([k, label, note, color], i) => {
    const x = 28 + i * colW, list = by(k);
    const head = `<rect x="${x}" y="${top}" width="${colW - 16}" height="58" rx="10" fill="${T.grid}" stroke="${T.line}"/>` +
      `<rect x="${x}" y="${top}" width="6" height="58" rx="3" fill="${color}"/>` +
      `<text x="${x + 18}" y="${top + 26}" font-size="17" font-weight="700" fill="${T.ink}" font-family="${FONT}">${label}: ${list.length}</text>` +
      `<text x="${x + 18}" y="${top + 46}" font-size="11.5" fill="${T.faint}" font-family="${FONT}">${esc(note)}</text>`;
    const names = list.map((a, j) => `<text x="${x + 18}" y="${top + 86 + j * lineH}" font-size="14" fill="${T.muted}" font-family="${FONT}">${esc(a.name)}</text>`).join("");
    return head + names;
  }).join("\n  ");
  const n = (k) => by(k).length;
  write("wallet-swap-custody-map", frame(W, H, `${n("hybrid") + n("custodial")} of ${wallets.length} wallets can send your swap to an exchange`,
    "Who holds your coins while a wallet's built-in cross-chain swap is in flight", "wallets", body,
    `Custody during a cross-chain swap for ${wallets.length} wallets. ` + GROUPS.map(([k, label]) => `${label} (${n(k)}): ${by(k).map((a) => a.name).join(", ")}`).join(". ") + "."));
}

/* 2. Fee transparency by custody group */
{
  const KINDS = [["verified", T.grnB, "States a fee we verified"], ["route-only", T.amber, "Claims no fee of its own: cost set by the partner"], ["other", T.bar, "No rate published, or not verifiable"]];
  const kind = (a) => (a.verified ? "verified" : a.fee_type === "route-only" ? "route-only" : "other");
  const W = 860, x0 = 230, plotW = W - x0 - 60, top = 100, rowH = 52, H = top + GROUPS.length * rowH + 112;
  let body = GROUPS.map(([k, label], i) => {
    const all = by(k), y = top + i * rowH; let x = x0;
    const segs = KINDS.map(([kk, color]) => {
      const m = all.filter((a) => kind(a) === kk).length; if (!m) return "";
      const w = (m / all.length) * plotW;
      const s = `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="30" fill="${color}"/>` +
        (w > 22 ? `<text x="${(x + w / 2).toFixed(1)}" y="${y + 20}" text-anchor="middle" font-size="13" font-weight="700" fill="${kk === "other" ? T.ink : "#0e0e0e"}" font-family="${FONT}">${m}</text>` : "");
      x += w; return s;
    }).join("");
    return `<text x="28" y="${y + 20}" font-size="15" font-weight="600" fill="${T.muted}" font-family="${FONT}">${label} (${all.length})</text>` + segs;
  }).join("\n  ");
  body += KINDS.map(([, color, label], i) => `<rect x="28" y="${H - 96 + i * 20}" width="14" height="14" rx="3" fill="${color}"/><text x="48" y="${H - 84 + i * 20}" font-size="12.5" fill="${T.muted}" font-family="${FONT}">${esc(label)}</text>`).join("");
  const v = (k) => by(k).filter((a) => a.verified).length;
  const vex = v("hybrid") + v("custodial"), nex = by("hybrid").length + by("custodial").length;
  write("wallet-swap-fee-transparency", frame(W, H, `Exchange-routed wallets almost never state a fee: ${vex} of ${nex}`,
    "Wallets by custody during the swap, and whether they publish a fee you can check", "wallets", body,
    `Fee transparency by custody across ${wallets.length} wallets: ` + GROUPS.map(([k, label]) => `${label}: ${v(k)} verified fee, ${by(k).filter((a) => kind(a) === "route-only").length} no fee of its own, ${by(k).filter((a) => kind(a) === "other").length} unpublished`).join("; ") + "."));
}

/* 3. Verified wallet fees, lowest first, with Shieldz Swap as a labelled reference */
{
  const shieldz = data.apps.find((a) => a.name === "Shieldz Swap");
  const rows = wallets.filter((a) => a.verified).map((a) => ({ name: a.name, note: a.custody, val: a.fee_pct }));
  rows.push({ name: "Shieldz Swap (ours)", note: `${shieldz.custody}, aggregator, not a wallet`, val: shieldz.fee_pct, good: true });
  rows.sort((a, b) => a.val - b.val);
  const W = 860, top = 96, rowH = 46, labelW = 250, barH = 26, x0 = 28 + labelW, plotW = W - x0 - 130;
  const max = Math.max(...rows.map((r) => r.val));
  const H = top + rows.length * rowH + 44;
  const body = rows.map((r, i) => {
    const y = top + i * rowH, w = Math.max(4, (r.val / max) * plotW), ty = y + barH / 2 + 5;
    const fill = r.good ? "url(#g)" : r.note === "non-custodial" ? T.bar : T.amber;
    return `<text x="28" y="${y + 13}" font-size="15" font-weight="600" fill="${r.good ? T.ink : T.muted}" font-family="${FONT}">${esc(r.name)}</text>` +
      `<text x="28" y="${y + 30}" font-size="11.5" fill="${T.faint}" font-family="${FONT}">${esc(r.note)}</text>` +
      `<rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="${barH}" rx="7" fill="${fill}"/>` +
      `<text x="${(x0 + w + 10).toFixed(1)}" y="${ty}" font-size="14" font-weight="700" fill="${r.good ? T.grnA : T.ink}" font-family="${FONT}">${pct(r.val)} · $${(r.val * 10).toFixed(2).replace(/\.00$/, "")}</text>`;
  }).join("\n  ");
  const wv = rows.filter((r) => !r.good);
  write("wallet-swap-verified-fees", frame(W, H, `The ${wv.length} wallets that state a cross-chain swap fee`,
    "Fee the wallet adds, and what it costs on a $1,000 swap, before network and route fees", "fee · on $1,000", body,
    `Verified cross-chain swap fees of ${wv.length} wallets, lowest first: ${rows.map((r) => `${r.name} ${pct(r.val)}`).join(", ")}.`));
}
