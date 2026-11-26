# QOS Website

Marketing and awareness website for **QOS Management Inc.**, a product and application development company
(services: mobile apps, SaaS, business automation, AI integration; industries: healthcare, retail, education, delivery).

## Stack
Next.js 16 (App Router, fully static) · React 19 · TypeScript (strict) · Tailwind CSS 4 · lucide-react · pnpm · Node 22.
No database, no forms, no cookies, no third-party scripts.

## Run locally
```bash
pnpm install
cp .env.example .env.local
pnpm dev                 # http://localhost:3000
```

## Quality checks
```bash
pnpm typecheck && pnpm lint
pnpm build               # must pass before any deploy
npx playwright install chromium   # once
pnpm test:e2e            # 54 checks: every page, axe WCAG 2.2 AA, sources, articles, SEO files, headers, nav
pnpm check               # all of the above in order
```

## Environment variables
| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production origin (no trailing slash): canonical URLs, sitemap, robots, structured data |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` only on the live production site; otherwise search engines are blocked |

## Where things are
| Path | What |
|---|---|
| `src/content/` | **All words**: `site.ts` (company facts), `pages.ts`, `solutions.ts` (8 areas), `problems.ts` (problem stories, QOS Method, photos), `sources.ts` (every statistic's source), `articles.ts` (Insights), `legal.ts`, `schema.ts` |
| `src/app/` | Routes, `sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, social images (`opengraph-image.tsx`), icons |
| `src/components/art/LineArt.tsx` | "The QOS line" monoline SVG illustrations |
| `src/components/motion/` | Background paths, spotlight, marquee, count-up stats, method beam (CSS-first; off for reduced motion) |
| `public/images/` | Unsplash photos (Unsplash License; credit shown on each image) |
| `src/components/sections/` | Page sections and templates (detail, hub, legal) |
| `src/components/layout/` | Header, footer, section and container |
| `src/app/globals.css` | Brand tokens (Bold Red palette) and illustration styles |
| `next.config.ts` | Security headers (CSP, HSTS, frame, referrer, permissions), inline CSS |
| `tests/e2e/` | Playwright + axe end-to-end checks |

## Adding an article
Append an object to `src/content/articles.ts` (Markdown body). It is added to /articles, the sitemap, llms.txt and gets a social image automatically.

## Content rules
- Every statistic must come from `src/content/sources.ts` and show its source link.
- Never name clients. Industries only; example projects describe typical engagements.
- No invented figures. Company numbers stay as placeholders until QOS confirms them.
- Privacy Notice and Terms are drafts until counsel review: set `reviewed: true` and `lastUpdated` in `src/content/legal.ts`.
