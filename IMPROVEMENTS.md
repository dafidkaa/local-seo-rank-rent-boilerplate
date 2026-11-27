# Roadmap

What v3 changed, and what is still open. `AGENTS.md` and `DESIGN-SYSTEM.md` describe the
current system; this file only tracks the difference between them and what is missing.

## Done in v3

### Content and honesty

- Prices, licences, guarantees and response times live in the config and render only
  when their field is filled. Templates do not state them on their own.
- New config sections: one static `hero`, `facts`, `commitments`, `faq`, `reviews`, `ai`.
- Per-service `intro`, `priceFrom` and `faq`; per-sub-service `body` and `faq`;
  per-location `detail` and `knowledge`.
- Sub-service pages without `body` or `faq` are published `noindex` and left out of the
  sitemap.
- No review UI and no rating markup while `reviews.items` is empty. Review markup, when
  present, is per review and never an `AggregateRating` on the business itself.
- A missing i18n key or an unfilled `{placeholder}` fails the build.

### Design

- Removed: the hero slider, eyebrow labels, gradient buttons and text, glow and orbs,
  count-up statistics, scroll-triggered reveals, and the identical short-answer,
  pros-and-cons and comparison-table blocks that appeared on every page.
- One homepage hero in two compositions (`photo`, `split`) chosen by the theme preset.
- Shared two-column templates, three grounds (page, sunk surface, brand band), hairlines
  in place of cards, definition lists and link lists in place of icon-card rows.
- 17 presets with per-preset display weight and tracking, and a contrast check
  (`npm run check:themes`). Button label colour is computed from the accent.
- One client script (`src/scripts/site.ts`). Estimate buttons are links to the contact
  page, enhanced into a native `<dialog>`; pages work with JavaScript off.

### Performance and assets

- Fonts are downloaded at build time and self-hosted (`scripts/fonts.mjs`).
- `<Img>` renders AVIF and WebP at several widths with real dimensions; only the LCP
  image gets `fetchpriority="high"`.
- Demo photographs are local files with a credits list (`src/assets/demo/CREDITS.md`).

### Search, answer engines and agents

- One JSON-LD `@graph` per page with stable `@id`s; the business uses the schema.org
  subtype from `business.schemaType`.
- `sitemap.xml` with hreflang alternates, generated from the built pages.
- `robots.txt` with Content-Signal and separate groups for AI search and training bots.
- `llms.txt`, `llms-full.txt`, a Markdown twin of every page, and an agent skill under
  `/.well-known/agent-skills/`.
- `Accept: text/markdown` negotiation on Cloudflare Pages and Netlify.
- WebMCP attributes on the estimate form in the dialog.
- `_headers` (with a CSP built from the active integrations) and `_redirects` generated
  at build time.

### Tooling

- `scripts/verify.mjs` fails the build on SEO, accessibility, link and structured-data
  defects.
- `npm run switch` validates a config against the current shape before activating it.
  Three example configs: `plumbing-austin`, `dualmark`, `isitagentready`.
- Lead delivery falls back from webhook to formsubmit.co to the visitor's mail app, and
  never shows a success state for a request that was not sent.
- Legal pages and blog posts are Markdown content collections, one folder per locale.

## Open

| # | Gap | Notes |
|---|---|---|
| a | Astro 4 to a newer Astro major | The site is on Astro 4. The `@dualmark/astro` adapter needs Astro 6; until then the Markdown twins and negotiation come from `scripts/postbuild.mjs` and `edge/markdown.js` |
| b | Demo photographs are stand-ins | They come from Wikimedia Commons. Every real site needs the client's own photographs |
| c | Croatian needs a native-speaker review | The `hr` legal texts, blog posts and trade terms need to be read by a native speaker before use |
| d | Legal pages are templates | Privacy policy, terms and disclaimer need a lawyer's review for each client and jurisdiction |
| e | No per-service comparison tables or pros and cons | The old ones were identical filler on every page and were removed. Reintroduce them only as per-service config content |
| f | No Lighthouse or Core Web Vitals run in CI | The verifier checks markup, not performance |
| g | Vercel headers and redirects parity | `_headers` and `_redirects` are not read by Vercel; a generated `vercel.json` would be needed |
| h | Reviews are pasted by hand | Reviews go into the config manually. There is no Google Business Profile import |
