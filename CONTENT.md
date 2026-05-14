# Content guide

Where each piece of copy lives. Read this when you need to update wording.

## Site-wide

| What | File |
|------|------|
| Company name, email, phone, tagline, default OG image | `src/data/site.ts` |
| Top navigation links | `src/data/site.ts` (`nav`) |
| Logo wordmark + mark | `src/components/SiteHeader.astro` |
| Footer copy | `src/components/SiteFooter.astro` |
| Global colors, fonts, button styles | `src/styles/global.css` |
| Page metadata (title, description, OG) | The `BaseLayout` props on each page in `src/pages/` |

## Per-page

| Page | File |
|------|------|
| Home | `src/pages/index.astro` |
| How It Works | `src/pages/how-it-works.astro` |
| Pricing (data) | `src/data/pricing.ts` |
| Pricing (layout) | `src/pages/pricing.astro` |
| Workshop (data) | `src/data/workshop.ts` |
| Workshop (layout) | `src/pages/workshop.astro` |
| Workshop form | `src/components/WorkshopForm.astro` |
| About | `src/pages/about.astro` |
| Discovery Call | `src/pages/discovery-call.astro` |
| Resources index | `src/pages/resources/index.astro` |
| Resource article template | `src/pages/resources/[...slug].astro` |
| /thanks | `src/pages/thanks.astro` |
| /thanks-workshop | `src/pages/thanks-workshop.astro` |
| /404 | `src/pages/404.astro` |

## The Foundations Workshop

The on site Saturday training. Lives at `/workshop`. All pricing, attendee limits, travel rules, lead time, and bundle credit values live in `src/data/workshop.ts`. Every dollar figure and the 75 mile radius are flagged `// CONFIRM WITH MATT BEFORE LAUNCH` in that file. Run `grep "CONFIRM WITH MATT"` from the project root to see what still needs decisions.

Cross links to the workshop page exist in:
- Site header and footer nav (via `src/data/site.ts`)
- Home page (new section between "The three tracks" and "What this is not")
- Pricing page (CtaBanner between Track C and Hardware section)
- About page (one sentence before the closing CTA)
- Resources index (one line at the bottom)

The Netlify form name is `workshop-request`. The hidden static form at the bottom of `src/pages/workshop.astro` is what Netlify's build agent scans to register the form. Do not remove it. Email notifications go to `info@remoteworshipsupport.com`, configured in the Netlify dashboard (see README → Forms).

### Workshop decisions still pending

- **Subscription bundle credit method.** Currently a flat $200 within 30 days. Matt has not decided if this should stay flat or scale as 10% of the first three months (which would be $26.70 on Steady, $47.70 on Stable, $83.70 on Solid). Edit `subscriptionBundle` in `src/data/workshop.ts` if the model changes.
- **Waiver and payment terms.** Deferred for v1. When you have a document, link to it from `/workshop` somewhere between the "What's included" and "Pricing" sections, and from the request form.
- **Calendar embed.** Not on the page in v1. Form is the only path to request a date.

## Pricing

All prices, tier names, and feature lists live in **one file**: `src/data/pricing.ts`. Edit there and the pricing page + comparison table update automatically.

Pricing matches `remote-a1-pitch-v3.html` (the approved one-pager). Subscription tiers are **Steady / Stable / Solid** at $89 / $159 / $279 per month, 12 month term. Track B pay as you go is per-service ($125 / $95 / $200) plus credit blocks ($300 / $500). Track C Roam is $299 / $449 per month, 12 month term. Hardware is $1,299 one time.

Add-ons (extra rehearsal $65, holiday support $175, IEM build $99, wireless setup $99) live in the same file under `addOns`.

## Resources (blog)

Each article is a single `.mdx` file in `src/content/resources/`. The frontmatter schema is enforced by `src/content.config.ts`:

```yaml
---
title: "Article title"
description: "One-sentence description for the index and SEO"
pubDate: 2026-05-13
author: "Matt"                  # optional, defaults to Matt
tags: ["volunteer guide"]       # optional
draft: false                    # set true to hide from production
---

Body in Markdown or MDX.
```

The filename becomes the URL slug. `welcome.mdx` → `/resources/welcome`.

Seed articles already on the site:
- `welcome.mdx`
- `gain-structure-basics.mdx`
- `feedback-anticipation.mdx`

## Assets to swap before launch

These are clearly marked as placeholders in code. Search the repo for `PLACEHOLDER` to find them.

1. **Headshot** — replace the dark "M" block in `src/pages/index.astro` (Credibility section) and `src/pages/about.astro`. Drop the file at `public/matt.png` and switch the placeholder block for an `<img>` tag.
2. **Logo** — the header mark is currently a small SVG waveform. Replace the SVG block at the top of `src/components/SiteHeader.astro` if you have a real logo. The wordmark next to it can also be replaced with an `<img src="/logo.svg" alt="Remote Worship Support" />`.
3. **OG image** — `public/og-default.svg` is the source. Export a 1200x630 PNG to `public/og-default.png`, then update `defaultOgImage` in `src/data/site.ts` to `/og-default.png`.
4. **Hardware photos** — when product photos are available, replace the SVG diagram in `src/pages/how-it-works.astro` ("What is in the kit" Diagram block) with a real image.
5. **Testimonials** — the pull quote on the home page is generic ("the pastor we keep meeting"). The emergency-support testimonial on the pricing one-pager ("Feedback hit during the message. I texted, they were in our console in under 8 minutes...") is not on the site yet. Add a real attribution before publishing.
6. **Apple touch icon** — drop a 180x180 PNG at `public/apple-touch-icon.png`. The reference is already wired in `src/components/SeoHead.astro`.
7. **favicon.png fallback** — a `.png` favicon is referenced for browsers that prefer it. Add `public/favicon.png` (32x32) if desired.

## Voice rules (do not break)

1. **No em dashes or en dashes anywhere.** Use commas, periods, parentheses, or restructure.
2. The volunteer is the hero. Matt is the coach.
3. "We" not "I" when describing what gets delivered.
4. No "transform," "unlock," "leverage," "elevate," "synergy," "solutions."
5. Specific over abstract. Beelink SER5 beats "premium hardware kit."
