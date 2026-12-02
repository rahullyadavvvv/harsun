// Production build: copies the public site into dist/ and
//  - adds ?v=<hash> to local CSS/JS so browsers pick up new versions after each deploy
//  - turns og:image into an absolute URL and adds canonical / og:url when the site URL is known
//  - writes sitemap.xml and adds it to robots.txt
// Site URL comes from SITE_URL, or Netlify's URL, or Vercel's production URL.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
const OUT = path.join(ROOT, "dist");
const SITE_URL = (process.env.SITE_URL || process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "")).replace(/\/+$/, "");

const PAGES = ["index.html", "shop.html", "product.html", "404.html"];
const FILES = ["favicon.svg", "site.webmanifest", "robots.txt"];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(ROOT, "assets"), path.join(OUT, "assets"), { recursive: true });
FILES.forEach((f) => fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f)));

const hash = (rel) => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, rel))).digest("hex").slice(0, 8);

for (const page of PAGES) {
  let html = fs.readFileSync(path.join(ROOT, page), "utf8");
  html = html.replace(/(href|src)="(assets\/(?:css|js)\/[^"?]+)"/g, (_, attr, rel) => `${attr}="${rel}?v=${hash(rel)}"`);
  if (SITE_URL) {
    html = html.replace('content="assets/img/og-image.jpg"', `content="${SITE_URL}/assets/img/og-image.jpg"`);
    if (page !== "404.html") {
      const url = page === "index.html" ? `${SITE_URL}/` : `${SITE_URL}/${page}`;
      html = html.replace("</title>", `</title>\n  <link rel="canonical" href="${url}">\n  <meta property="og:url" content="${url}">`);
    }
  }
  fs.writeFileSync(path.join(OUT, page), html);
}

if (SITE_URL) {
  const data = fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8");
  const ids = [...data.matchAll(/\{\s*id:\s*(\d+)/g)].map((m) => m[1]);
  const urls = [`${SITE_URL}/`, `${SITE_URL}/shop.html`, ...ids.map((id) => `${SITE_URL}/product.html?id=${id}`)];
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(OUT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u.replace(/&/g, "&amp;")}</loc><lastmod>${today}</lastmod></url>`).join("\n") + `\n</urlset>\n`);
  fs.appendFileSync(path.join(OUT, "robots.txt"), `Sitemap: ${SITE_URL}/sitemap.xml\n`);
}

const count = (dir) => fs.readdirSync(dir, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(dir, e.name)) : 1), 0);
console.log(`\n  Built ${count(OUT)} files into dist/`);
console.log(SITE_URL ? `  Site URL: ${SITE_URL} (canonical, share image and sitemap added)\n` : "  No SITE_URL set: share image stays relative, no sitemap. Set SITE_URL=https://your-domain to add them.\n");
