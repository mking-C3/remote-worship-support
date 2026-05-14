# Remote Worship Support — marketing site

Static marketing site for **Remote Worship Support**. Built with Astro + Tailwind 4, deployed to Netlify, with a small content collection powering the Resources blog.

Live site: https://www.remoteworshipsupport.com

---

## Prerequisites

- Node.js **22.12 or newer**
- npm 10 or newer

## Install and run

```sh
npm install
npm run dev          # Local dev server, usually http://localhost:4321
npm run build        # Production build to ./dist
npm run preview      # Serve the production build locally
npm run check        # Astro + TypeScript type check
```

After cloning, run the dev server and hit `http://localhost:4321`.

## Project structure

```
src/
  components/         Reusable .astro components (Hero, PricingCard, etc.)
  layouts/            BaseLayout.astro wraps every page
  pages/              One file per route
  content/resources/  Blog posts in .mdx
  data/               Editable copy that lives outside markup:
                        site.ts     - name, email, phone, OG defaults
                        pricing.ts  - all pricing data (PLACEHOLDER prices)
  styles/global.css   Tailwind theme tokens, base styles, components
public/               Static assets served as-is (favicon, OG image, robots.txt)
```

## Where to update common things

See [CONTENT.md](./CONTENT.md) for the per-page guide. Quick reference:

- **Prices** — `src/data/pricing.ts` (all numbers are flagged `placeholder: true`)
- **Phone, email, tagline** — `src/data/site.ts`
- **Headshot** — drop `matt.png` into `public/` (already wired in home and About)
- **Logo** — `src/components/SiteHeader.astro`; OG image at `public/og-default.svg`
- **Add a resource article** — drop a new `.mdx` file into `src/content/resources/` with frontmatter

## Forms

Two forms post to **Netlify Forms**, registered by hidden static mirrors at the bottom of their page files (don't remove those):

| Form name | Page | Hidden mirror in |
|-----------|------|------------------|
| `discovery-call` | `/discovery-call` | `src/pages/discovery-call.astro` |
| `workshop-request` | `/workshop` | `src/pages/workshop.astro` |

**Notifications** are set per-form in the Netlify dashboard, *not* in code. After the first deploy:

1. Open the Netlify dashboard for the site
2. Go to **Forms → discovery-call → Settings → Form notifications**
3. Add an email notification to `info@remoteworshipsupport.com`
4. Repeat for **Forms → workshop-request** so workshop requests also email Matt

Set the workshop notification subject to something like `New workshop request from {{church}}` to make them easy to triage.

### Fallback: Formspree

If you ever deploy somewhere other than Netlify, set the `PUBLIC_FORM_ACTION` environment variable to your Formspree endpoint (e.g. `https://formspree.io/f/abcdwxyz`). The form will post there instead. No code change required.

## Deployment

### Netlify (primary)

Connect the repo to Netlify. Settings are baked into `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 22

The build is fully static — no environment variables required for v1.

### Cloudflare Pages (alternative)

1. Connect the repo, choose **Astro** as the framework preset.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Node version: `22`

Note: Netlify Forms is Netlify-only. On Cloudflare, use the Formspree fallback (see above).

## Analytics

No analytics by default. The base layout has a comment marker showing where to drop a Plausible or Fathom snippet when you want it. See `src/layouts/BaseLayout.astro`.

## CI

GitHub Actions runs `astro check` and `npm run build` on every push and PR. See `.github/workflows/ci.yml`. CI is informational — it does not block deploys.

## Editing notes

- **Pricing is flagged as placeholder.** Every entry in `src/data/pricing.ts` has `placeholder: true`. Remove the comment block and the flags after Matt confirms final prices.
- **OG image is an SVG.** Most social platforms render the SVG, but for maximum compatibility export `public/og-default.svg` to a 1200x630 PNG and update `defaultOgImage` in `src/data/site.ts`.
- **No em dashes anywhere in the copy.** This is a deliberate house style rule. Use commas, periods, parentheses, or restructure.
