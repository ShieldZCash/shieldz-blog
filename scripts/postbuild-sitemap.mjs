// The blog index is served and canonical at /blog/ (nginx 301s /blog there), but
// @astrojs/sitemap strips trailing slashes under trailingSlash: "never". Point
// the index entry at the URL that actually answers 200.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const f of readdirSync("dist").filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
  const p = `dist/${f}`;
  const xml = readFileSync(p, "utf8");
  const out = xml.replace("<loc>https://shieldz.cash/blog</loc>", "<loc>https://shieldz.cash/blog/</loc>");
  if (out !== xml) { writeFileSync(p, out); console.log(`${p}: blog index -> /blog/`); }
}
