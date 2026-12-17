// One page per cross-chain swap app whose fee we verified, built from the same
// JSON the study and the GitHub dataset ship (public/data/cross-chain-swaps-2026.json).
// Only verified rows get a page: an unverified row has no number to stand on,
// and a page without one would be thin.
import { readFileSync } from "node:fs";

export const DATA = JSON.parse(readFileSync("public/data/cross-chain-swaps-2026.json", "utf8"));
export const STUDY_URL = DATA.canonical; // current edition of the 81-app study
export const REPO = "https://github.com/ShieldZCash/cross-chain-swap-dataset";
export const SITE = "https://shieldz.cash";

export const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/\./g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");

export const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export const CATEGORY = {
  aggregator: { one: "swap aggregator", many: "swap aggregators" },
  "exchange-aggregator": { one: "exchange aggregator", many: "exchange aggregators" },
  frontend: { one: "protocol frontend", many: "protocol frontends" },
  "instant-exchange": { one: "instant exchange", many: "instant exchanges" },
  wallet: { one: "wallet", many: "wallets" },
};

export const pct = (x) => `${Number(x.toFixed(3))}%`;
// Medians are summaries, not stated fees: two decimals (0.9375 -> 0.94%).
export const pct2 = (x) => `${Number(x.toFixed(2))}%`;
export const usd = (x) => `$${x.toFixed(2).replace(/\.00$/, "")}`;
export const longDate = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
export const monthYear = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" });

export function verifiedApps() {
  const active = DATA.apps.filter((a) => a.status === "active");
  const v = active.filter((a) => a.verified && a.fee_pct != null);
  const sorted = [...v].sort((a, b) => a.fee_pct - b.fee_pct || a.name.localeCompare(b.name));
  const overallMedian = median(sorted.map((a) => a.fee_pct));
  const catMedian = {};
  for (const c of new Set(v.map((a) => a.category))) {
    catMedian[c] = median(v.filter((a) => a.category === c).map((a) => a.fee_pct));
  }
  return sorted.map((a) => {
    const cheaper = sorted.filter((b) => b.fee_pct < a.fee_pct).length;
    const same = sorted.filter((b) => b.fee_pct === a.fee_pct).length;
    // Cheaper verified apps that hold funds no more than this one does.
    const alternatives = sorted
      .filter((b) => b.name !== a.name && b.fee_pct < a.fee_pct && (a.custody === "custodial" || b.custody !== "custodial"))
      .slice(0, 3)
      .map((b) => ({ ...b, slug: slugify(b.name) }));
    return {
      ...a,
      slug: slugify(a.name),
      rank: cheaper + 1,
      tied: same > 1,
      total: sorted.length,
      overallMedian,
      catMedian: catMedian[a.category],
      catCount: v.filter((b) => b.category === a.category).length,
      alternatives,
      feeOn1000: (1000 * a.fee_pct) / 100,
    };
  });
}

export const isPublisher = (a) => /shieldz/i.test(a.name);

export const custodyText = {
  "non-custodial": "non-custodial: the swap runs from your own wallet and the app never holds your funds",
  custodial: "custodial: you send funds to the service's deposit address and it holds them until it pays out",
  hybrid: "hybrid: some routes run from your own wallet, others go through a custodial partner",
};
export const kycText = {
  none: "no KYC: no account or identity check to swap",
  "risk-based": "risk-based KYC: no account needed, but a swap can be paused for identity checks if flagged",
  required: "KYC required before swapping",
};
