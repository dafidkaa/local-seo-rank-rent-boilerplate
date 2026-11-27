# AGENTS.md

Instructions for AI agents (and people) working in this repository.

## What this is

A boilerplate that turns one config file into a complete local-business lead-generation
site: Astro 4, static output, route-based i18n, no client framework. It is a template,
not a production site. The active demo is a fictional plumbing company in Austin, Texas.

**Read before changing anything visual:** `DESIGN-SYSTEM.md` (the rules every site follows)
and the `DESIGN-[niche].md` brief for the trade.

**Browser Support:** Allow Newly Available Baseline features as progressive enhancement
(view transitions, `details[name]`, `@starting-style`, `interpolate-size`, speculation
rules, WebMCP attributes). Nothing may depend on them: the page must work without each one.

## Key file map

| File | Purpose |
|---|---|
| `src/site.config.ts` | The active site: business facts, brand, hero, services, locations, proof, integrations |
| `src/lib/config-types.ts` | Types for every config field, with the rule for each field in its doc comment |
| `src/lib/site-data.ts` | Typed views of config collections (`site.mainServices`, `site.locations` …). Templates read these |
| `src/lib/themes.ts` | 17 niche presets: colours, fonts, radius, nav and hero composition |
| `src/i18n/{en,hr}.ts` | Copy shared by every business in a locale: labels, headings, form text |
| `src/i18n/index.ts` | `ui()` and `blocks()`. A missing key or unfilled `{placeholder}` fails the build |
| `src/lib/routes.ts` | `t()`, `localizedPath()`, `servicePath()`, `locationPath()`, `telHref()` |
| `src/lib/seo.ts` | `seo()`, JSON-LD node builders, `buildGraph()` |
| `src/lib/content.ts` | `baseVars()`, `facts()`, `localizedFaq()`, `childIsIndexable()` |
| `src/lib/images.ts` + `src/components/Img.astro` | Resolves config image strings and renders responsive AVIF/WebP |
| `src/layouts/BaseLayout.astro` | Head, brand CSS variables, JSON-LD graph, header, footer, dialog |
| `src/scripts/site.ts` | The one client script: analytics with consent, lead forms, dialog, header |
| `src/styles/global.css` | Tokens, base, primitives. Component styles live in each component |
| `src/content/blog/<locale>/*.md` | Blog posts, one file per locale, same filename across locales |
| `src/content/legal/<locale>/*.md` | Privacy, terms, disclaimer with `{business}`-style tokens |
| `scripts/fonts.mjs` | Downloads the theme's Google Fonts into `public/fonts/` (runs before dev/build) |
| `scripts/postbuild.mjs` | Markdown twins, `sitemap.xml`, `llms-full.txt`, agent skill, `_headers`, `_redirects` |
| `scripts/verify.mjs` | Fails the build on SEO, accessibility, link and structured-data defects |
| `scripts/check-themes.mjs` | Contrast check for every theme preset |
| `scripts/switch-config.mjs`, `scripts/setup.mjs` | Activate an example config; interactive wizard |
| `edge/markdown.js`, `functions/`, `netlify/` | `Accept: text/markdown` negotiation on Cloudflare Pages and Netlify |

## Commands

```bash
npm run dev            # dev server on localhost:4321
npm run build          # astro check → astro build → postbuild → verify
npm run verify         # re-run the verifier against dist/
npm run check:themes   # contrast check for all presets
npm run fonts          # re-download self-hosted fonts for the active config
npm run setup          # interactive config wizard
npm run switch <name>  # activate configs/<name>.config.ts  (--list shows them)
```

A build is finished only when it ends with `[verify] … 0 errors`. Fix what it reports;
never loosen the verifier to get a pass.

## Config system

- `src/site.config.ts` is the active config. `configs/*.config.ts` are complete examples;
  `plumbing-austin` restores the demo.
- Every config exports `siteConfig`, `allServices` and the types `Locale`, `LocalizedText`,
  `ServiceItem`, `LocationItem`, `Hero`, `Fact`, `Commitment`, `FaqItem`, `BlogCategory`.
- Top-level keys: `siteUrl`, `defaultLocale`, `legalLastUpdated`, `locales`, `business`,
  `brand`, `hero`, `facts`, `commitments`, `faq`, `reviews`, `integrations`, `ai`,
  `locations`, `mainServices`, `secondaryCategories`, `blogCategories`.
- The `SITE_URL` environment variable overrides `siteUrl` at build time.
- Translatable values are `Record<Locale, string>`; resolve them with `t(value, locale)`.
- Images are a path inside `src/assets/` (`"demo/hero.jpg"`) or an `https://` URL. Render
  them with `<Img>`, never a raw `<img>`.

## Content rules (these protect rankings and trust)

1. **Facts and claims live in the config, never in templates or i18n.** Prices, licences,
   guarantees, response times, years in business are the client's statements. If the config
   field is empty, the element is not rendered.
2. **Never invent proof.** No made-up reviews, ratings, counts, statistics, awards, team
   members or company history. `reviews.items` stays empty until real reviews exist; while
   it is empty no review UI or rating markup is emitted.
3. **Every page needs content of its own.** Give each service an `intro`, `priceFrom` when
   real, and `faq`; give each location true `detail` and `knowledge`; give each sub-service
   a `body` or `faq`. Pages that differ only by a swapped noun are scaled, thin content.
4. **Sub-service pages without `body` or `faq` are published `noindex`** and left out of the
   sitemap. Write the content to make them indexable; do not remove the rule.
5. **Copy:** headings name a thing; buttons are a verb plus what the visitor gets; no
   exclamation marks, questions as headings, slogans or filler. See `DESIGN-SYSTEM.md`.

## Conventions

- All visible template text comes from `ui("key", locale, vars)` or the config. No
  hardcoded strings and no `locale === "hr"` branches.
- Links: `localizedPath(locale, path)` and the helpers in `routes.ts`. Phone links: `telHref()`.
- Page SEO: call `seo({...})`, then set `meta.schema = [...]` with nodes from `seo.ts`.
  `BaseLayout` adds the WebSite and business nodes and emits one `@graph`.
- `FaqSection` emits FAQPage JSON-LD from its visible items. Do not add a second copy.
- CSS: tokens from `global.css`, styles scoped in the component. No `!important`, no
  literal colours in components, no Tailwind.
- Icons: `<Icon name="…" />` from the set in `src/lib/icons.ts`. Never emoji.
- Client JS belongs in `src/scripts/site.ts`. Pages work with JavaScript off (the estimate
  buttons are links to the contact page, enhanced into a dialog).
- Lead delivery: `integrations.crmWebhookUrl` → `integrations.formsubmitEmail` → the
  visitor's mail app. The site never shows a success state for a request that was not sent.

## Page templates

| Template | URL | Built from |
|---|---|---|
| `[lang]/index.astro` | `/en/` | `hero`, `facts`, services, `commitments`, areas, `faq`, posts |
| `[lang]/services.astro` | `/en/services/` | all services with their sub-services |
| `[lang]/[slug].astro` | `/en/drain-cleaning/` | service `short`, `intro`, `priceFrom`, `faq`, children |
| `[lang]/[parent]/[child].astro` | `/en/drain-cleaning/kitchen-drain-cleaning/` | child `short`, `body`, `faq` |
| `[lang]/[location].astro` | `/en/plumbing-in-austin/` | location `detail`, `knowledge`, `attractions`, map |
| `[lang]/service-area.astro` | `/en/service-area/` | all locations |
| `[lang]/about.astro`, `contact.astro`, `faq.astro` | | business facts, `commitments`, hours, all FAQs |
| `[lang]/blog/…` | `/en/blog/…` | `src/content/blog/<locale>/` |

## What not to do

- Do not add a slider, carousel, auto-rotating element, eyebrow label above a heading,
  gradient text, glow, scroll-triggered fade on cards or sections, or count-up number.
- Do not hotlink images or fonts from third-party origins at runtime.
- Do not add an npm package without checking `package.json` and a real need.
- Do not commit `.env` files. Do not edit `astro.config.mjs` `site`; set `SITE_URL`.
- Do not add comments to code unless they explain a constraint a reader could not infer.
- Do not skip, weaken or delete a check in `scripts/verify.mjs` to make a build pass.
