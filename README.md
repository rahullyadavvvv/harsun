# THE HARSUN THEORY — Activewear storefront

Static HTML/CSS/JS site. Needs only Node 18+ (no `npm install`).

## Commands
| Command | What it does |
|---|---|
| `npm run dev` | Serves the project at http://localhost:5500 and opens the browser (next free port if 5500 is busy) |
| `npm run build` | Builds the deployable site into `dist/` |
| `npm run preview` | Builds, then serves `dist/` exactly as it will go live |

`build.js` copies only the public files, adds `?v=<hash>` to CSS/JS (so visitors get updates after every deploy),
and, when the live URL is known, adds canonical links, an absolute share image and `sitemap.xml`.
The URL is read from `SITE_URL`, or automatically from Netlify (`URL`) / Vercel (`VERCEL_PROJECT_PRODUCTION_URL`).

## Deploy
**Netlify (recommended)** — `netlify.toml` is already set up (build `npm run build`, publish `dist`, cache + security headers).
- CLI: `npx netlify-cli deploy --prod` (log in once in the browser when asked), or
- Git: push this folder to GitHub, then in Netlify choose *Add new site → Import from Git*. Every push redeploys.

**Vercel** — `vercel.json` is set up the same way: `npx vercel --prod`.

**Custom domain** — add it in the Netlify/Vercel dashboard, then point your domain's DNS there.

## Pages
- `index.html` — home (hero slider, new arrivals, Find Your Fit, manifesto, community reels, Aura women, Shop Men's tabs, compression series, origin story, reviews, Harsun Tribe, SEO text)
- `shop.html` — collection with filters (`?cat=compression`, `?gender=women`, `?sale=1`, `?sort=new`)
- `product.html?id=4` — product detail
- `404.html` — not-found page (served automatically by Netlify/Vercel)

## Rebrand / edit
- Brand name, email, coupon → `BRAND` in `assets/js/data.js`
- Products, prices, images → `PRODUCTS` in `assets/js/data.js`
- Colours → CSS variables at the top of `assets/css/style.css`
- Icons and share image → `assets/img/` and `favicon.svg`
- Product photos are Unsplash placeholders; replace them with your own shoots before launch.

## Not done yet
Checkout is a placeholder (shows a message). Connect Razorpay / Shopify / WhatsApp ordering before taking real orders.
