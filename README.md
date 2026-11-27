# Local SEO site boilerplate

A boilerplate that turns one config file into a complete local-business lead-generation
site. Astro 4, static output, route-based i18n, no client framework. The repository ships
with a fictional demo (a plumbing company in Austin, Texas, in English and Croatian) that
you replace with a real business's facts, photographs and copy.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

Edit `src/site.config.ts` (the file is commented field by field), then:

```bash
npm run build      # astro check, astro build, postbuild, verify
```

A build is finished only when the last line reads `[verify] … 0 errors`. Output is in
`dist/`. Node 20.11 or newer is required; the hosting configs use Node 22. The first run
downloads the theme's fonts into `public/fonts/`, so it needs network access once.

## What you get

### Page types

| Page | URL (demo) | Built from |
|---|---|---|
| Homepage | `/en/` | `hero`, `facts`, services, `commitments`, towns, `faq`, latest posts |
| Services hub | `/en/services/` | every service with its sub-services |
| Service | `/en/drain-cleaning/` | service `short`, `intro`, `priceFrom`, `faq`, `gallery`, `beforeAfter` |
| Sub-service | `/en/drain-cleaning/kitchen-drain-cleaning/` | child `short`, `body`, `faq` |
| Location | `/en/plumbing-in-austin/` | location `detail`, `knowledge`, `attractions`, map |
| Service area | `/en/service-area/` | all locations |
| About, contact, questions | `/en/about/` … | business facts, `commitments`, hours, all FAQs |
| Blog | `/en/blog/`, `/en/blog/<post>/` | Markdown in `src/content/blog/<locale>/` |
| Legal | `/en/privacy-policy/` … | Markdown in `src/content/legal/<locale>/` |

`docs/template-requirements-map.md` lists, per template, the config fields it reads, what
happens when a field is empty, its JSON-LD and its indexing rule.

### Search, answer-engine and AI layer (SEO, AEO, GEO)

- Title, description, canonical and Open Graph on every page; hreflang alternates with
  `x-default`, including translated service and location slugs.
- One JSON-LD `@graph` per page: `WebSite`, the business (the schema.org subtype set in
  `business.schemaType`), plus `WebPage`, `Service`, `BreadcrumbList`, `BlogPosting`,
  `AboutPage`, `ContactPage` as the page requires. FAQ sections emit `FAQPage` from their
  visible questions. `Review` markup is emitted only when `reviews.items` holds real reviews.
- `sitemap.xml` with hreflang alternates, containing indexable pages only.
- `robots.txt` with a Content-Signal line and separate groups for AI search bots and AI
  training bots, driven by `siteConfig.ai`.
- `llms.txt`, `llms-full.txt`, a Markdown twin of every page, and an agent skill under
  `/.well-known/agent-skills/` that describes how to request an estimate. The form in
  the estimate dialog carries WebMCP attributes as a progressive enhancement.
- Sub-service pages without `body` or `faq` are published `noindex` and left out of the
  sitemap, so thin pages do not reach the index.

### Build verifier

`scripts/verify.mjs` runs at the end of every build and fails it on: a missing title,
description, `lang` or absolute canonical; a duplicate title among indexable pages; anything
other than exactly one `h1`; an unfilled `{placeholder}`, a raw i18n key, `undefined` or
`NaN` in the text; an image without `alt` or `width`/`height`; a link or button without an
accessible name; a broken internal link; JSON-LD that does not parse or lacks `@type`; a
missing Markdown twin or a missing generated file. It warns on long titles, thin pages,
skipped heading levels and duplicate descriptions. Fix what it reports; do not loosen it.

### Fonts, images, scripts

- Fonts are downloaded from Google Fonts at build time and served from `/fonts/`. No font
  or image is loaded from a third-party origin at runtime.
- Config image strings point at `src/assets/` or an `https://` URL. `<Img>` outputs AVIF
  and WebP at several widths with real `width` and `height`.
- One client script (`src/scripts/site.ts`): analytics behind consent, the lead forms, the
  estimate dialog, the header. Pages work with JavaScript off.
- 17 theme presets with a contrast check (`npm run check:themes`).

## Building a site for a client

Give `PROMPT.md` to an AI agent, or follow the same steps by hand:

1. **Config.** Fill `business` in `src/site.config.ts` with the client's real data. Leave
   a field empty instead of guessing; empty fields are not rendered. `npm run setup` asks
   the basic questions and writes a starting config.
2. **Theme.** Spread a preset into `brand` (`...themePreset("home-services")`) and read the
   matching `DESIGN-[niche].md`. Override single colours when the client has its own.
   `npm run check:themes` checks every preset and the active config's `brand`, so run it
   after overriding a colour.
3. **Per-service content.** Give every service its own `intro`, a `priceFrom` when the
   client states one, and `faq`. Give every sub-service a `body` or `faq`. Pages that
   differ only by a swapped noun are thin content.
4. **Locations.** Write `detail` and `knowledge` from what is true of each town.
5. **Photographs.** Put the client's files in `src/assets/<client>/`, reference them as
   `"<client>/file.jpg"`, and write alt text that describes the picture. The demo
   photographs are Wikimedia Commons stand-ins (`src/assets/demo/CREDITS.md`).
6. **Proof.** `facts`, `commitments` and `faq` hold only what the client confirms.
   `reviews.items` stays empty until real, published reviews are copied in with their
   source URL. Nothing about reviews or ratings is rendered while it is empty.
7. **Locales.** To drop a locale, remove it from the `Locale` type and `locales` and
   delete its values from the config. To add one, see below.
8. **Lead delivery.** In `integrations`, in priority order:
   `crmWebhookUrl` (JSON POST to a CRM, Zapier, Make or n8n), then `formsubmitEmail`
   (formsubmit.co, which needs a one-time activation email confirmed), then neither: the
   form opens the visitor's mail app addressed to `business.email`. The site never shows
   a success state for a request that was not sent.
9. **Build and check.** `npm run build` until `[verify] … 0 errors`, then the by-eye
   checklist in `DESIGN-SYSTEM.md` section 10.

## Generated files

Written into `dist/` on every build.

| File | Source | Purpose |
|---|---|---|
| `sitemap.xml` | `scripts/postbuild.mjs` | Indexable pages with hreflang alternates and `lastmod` where known |
| `robots.txt` | `src/pages/robots.txt.ts` | Content-Signal (`search`, `ai-input`, `ai-train`) from `siteConfig.ai`, bot groups, sitemap URL |
| `llms.txt` | `src/pages/llms.txt.ts` | Business summary and links to services, towns, company pages, guides |
| `llms-full.txt` | `scripts/postbuild.mjs` | Every indexable default-locale page as Markdown in one file |
| `<page>.md` | `scripts/postbuild.mjs` | Markdown twin of each page (`/en/contact/` → `/en/contact.md`), plus `/index.md` |
| `/.well-known/agent-skills/` | `scripts/postbuild.mjs` | `index.json` and `request-estimate/SKILL.md` |
| `_headers` | `scripts/postbuild.mjs` | Security headers, a CSP built from the active integrations, cache rules, `Link` headers |
| `_redirects` | `scripts/postbuild.mjs` | `public/_redirects` plus `/` → `/<defaultLocale>/` |

`_headers` and `_redirects` are read by Cloudflare Pages and Netlify. See `DEPLOY.md`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on `localhost:4321` |
| `npm run build` | `astro check`, `astro build`, `postbuild`, `verify` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run verify` | Re-run the verifier against `dist/` |
| `npm run check` | Type-check only |
| `npm run check:themes` | Contrast check for all presets |
| `npm run fonts` | Re-download the self-hosted fonts for the active config |
| `npm run setup` | Interactive config wizard |
| `npm run switch <name>` | Activate `configs/<name>.config.ts` (`--list` shows them) |

## Example configs

`configs/` holds complete configs. `npm run switch <name>` copies one over
`src/site.config.ts` after checking that it matches the current config shape, then
refreshes the fonts.

| Name | Site |
|---|---|
| `plumbing-austin` | The demo: a plumbing company, English and Croatian. Restores the default |
| `dualmark` | A local SEO agency, single locale |
| `isitagentready` | An online consultancy, single locale, one location |

The two non-plumbing examples reuse the plumbing photographs as placeholders.

## Adding a locale

1. Add the code to the `Locale` type and an entry to `locales` in `src/site.config.ts`
   (`code`, `label`, `path`, the `connector` word for location URLs, `htmlLang`).
2. Copy `src/i18n/en.ts` to `src/i18n/<code>.ts`, translate every value, keep every key
   and `{placeholder}`, and register the file in `src/i18n/index.ts`.
3. Add the new locale's value to every translatable field in the config. `astro check`
   reports missing values in typed fields; any other field falls back to the default
   locale, so read the built pages as well.
4. Add `src/content/legal/<code>/` (the default locale's text is used until it exists)
   and, for a blog in that language, `src/content/blog/<code>/` with the same filenames.
5. Have a native speaker read the result.

## Further reading

- `AGENTS.md`: file map, conventions and content rules for anyone changing the code.
- `DESIGN-SYSTEM.md`: the copy, layout, type, colour, motion and photograph rules.
- `DESIGN-[niche].md`: one brief per trade (preset, hero, where the real content goes).
- `PROMPT.md`: the brief to give an AI agent that builds a client site.
- `DEPLOY.md`: Cloudflare Pages, Netlify, Vercel, and the checklist after the first deploy.
- `IMPROVEMENTS.md`: what v3 changed and what is still open.
