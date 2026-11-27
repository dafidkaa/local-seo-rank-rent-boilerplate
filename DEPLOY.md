# Deployment

The build produces a static site in `dist/`. Any static host can serve it. This guide
covers Cloudflare Pages, Netlify and Vercel, and what differs between them.

## Settings that apply everywhere

| Setting | Value |
|---|---|
| Node version | 22 |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `SITE_URL` = the production origin, for example `https://example-plumbing.com` |

`SITE_URL` overrides `siteUrl` in `src/site.config.ts` at build time. Canonicals,
hreflang, the sitemap, `robots.txt`, `llms.txt` and JSON-LD URLs are all built from it,
so a build without the right value publishes the wrong URLs. Do not edit the `site`
property in `astro.config.mjs`.

`npm run build` runs `astro check`, `astro build`, `scripts/postbuild.mjs` and
`scripts/verify.mjs`. If the verifier reports an error the command exits non-zero and the
host does not deploy. That is intended: fix the error.

The build downloads the theme's fonts from Google Fonts when the families in the config
have changed. If the build machine cannot reach Google Fonts, the files already in
`public/fonts/` are used, so commit that folder after changing fonts locally.

## What the build generates for the host

`scripts/postbuild.mjs` writes two host files into `dist/` on every build:

- **`_headers`**: security headers (`X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`, `Strict-Transport-Security`), a `Content-Security-Policy` built
  from the integrations that are set in the config, `Link` headers on the home pages,
  content types for the `.md`, `llms.txt` and `llms-full.txt` files, and cache rules for
  `/_astro/*` and `/fonts/*`.
- **`_redirects`**: the contents of `public/_redirects` plus a 301 from `/` to the
  default locale (`/en/`).

Cloudflare Pages and Netlify read both files. Vercel reads neither (see the Vercel
section). Because the CSP is generated from the config, adding an analytics id or a
webhook URL and rebuilding is enough; there is no header file to edit by hand.

## Markdown content negotiation

The build writes a Markdown twin next to every page: `/en/contact/` has
`/en/contact.md`, and `/` has `/index.md`. These are static files and work on any host.

An edge function adds negotiation on top:

- A request for a page URL that sends `Accept: text/markdown` receives the body of the
  `.md` twin instead of the HTML.
- Markdown responses carry `X-Markdown-Tokens` (an estimate of the token count),
  `X-Robots-Tag: noindex` and `Vary: Accept`.
- HTML responses gain a `Link: <….md>; rel="alternate"; type="text/markdown"` header.

The logic is in `edge/markdown.js`, with one thin wrapper per host:

| Host | File | How it runs |
|---|---|---|
| Cloudflare Pages | `functions/_middleware.js` | Automatically, as Pages Functions middleware on every request |
| Netlify | `netlify/edge-functions/markdown.js` | Automatically, as an edge function on `/*` (not `/_astro/*` or `/fonts/*`) |
| Vercel and others | none | No negotiation; the `.md` URLs still work as static files |

To test after a deploy:

```bash
curl -sI -H "Accept: text/markdown" https://your-domain/en/contact/
```

The response should have `content-type: text/markdown` and an `x-markdown-tokens` header.

## Cloudflare Pages

### Git integration

1. In the Cloudflare dashboard open **Workers & Pages**, create a **Pages** project and
   connect the Git repository.
2. Build settings: framework preset `Astro`, build command `npm run build`, output
   directory `dist`.
3. Environment variables: `SITE_URL` and `NODE_VERSION` = `22`.
4. Deploy. `_headers`, `_redirects` and `functions/_middleware.js` are picked up without
   further configuration.

### GitHub Actions

`.github/workflows/deploy.yml` builds one of the configs in `configs/` and uploads `dist`
to a Pages project. It is disabled by default: it only runs on manual dispatch until you
uncomment the `push` trigger.

1. Repository secrets: `CLOUDFLARE_API_TOKEN` (a token with the "Edit Cloudflare Pages"
   permission), `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_PROJECT_NAME`.
2. Repository variable: `SITE_URL`.
3. Run the workflow from the **Actions** tab. Leave the config input empty to deploy
   `src/site.config.ts` as committed, or enter a name from `configs/`
   (`plumbing-austin`, `dualmark`, `isitagentready`, or your own file) to deploy that
   config instead. The workflow uses Node 22.

`.github/workflows/verify.yml` builds and verifies every pull request and every push to
`main`, so a change that breaks the verifier is caught before it is deployed.

## Netlify

1. In Netlify choose **Add new site**, then **Import an existing project**, and select
   the repository.
2. `netlify.toml` already sets the build command, the publish directory and Node 22.
   Leave the build fields as detected.
3. Environment variables: `SITE_URL`.
4. Deploy. `_headers`, `_redirects` and the edge function in `netlify/edge-functions/`
   are picked up without further configuration.

## Vercel

1. In Vercel choose **Add New**, then **Project**, and import the repository.
2. Project settings: build command `npm run build` (not `astro build`, which skips the
   postbuild and verify steps), output directory `dist`, Node.js version 22.
   Environment variables: `SITE_URL`.
3. Deploy.

Vercel does not read `_headers` or `_redirects`, and this repository has no Vercel edge
function. On Vercel as it stands:

- The security headers, the CSP and the cache rules from `_headers` are not applied.
- The 301 from `/` to the default locale is not applied. The root page still forwards
  with a meta refresh and a canonical link, which works but is weaker than a redirect.
- `Accept: text/markdown` negotiation does not happen. The `.md` URLs work, but without
  the `X-Robots-Tag: noindex` header and the cache rule that `_headers` would set.

To get parity you would need a `vercel.json` with `headers` and `redirects` entries that
mirror the generated files. The repository does not include one; it is listed as open in
`IMPROVEMENTS.md`. Use Cloudflare Pages or Netlify if you need these features now.

## After the first deploy

1. Attach the real domain, confirm HTTPS works, and make sure `SITE_URL` is that domain
   (scheme included, no trailing path). Redeploy after changing it.
2. Open `/robots.txt`. Check the `Content-Signal` line matches `siteConfig.ai` and the
   `Sitemap:` line shows the real domain.
3. Open `/sitemap.xml`. Every `<loc>` should use the real domain, and no `thank-you` or
   `noindex` page should be listed.
4. Open `/llms.txt` and one Markdown twin, for example `/en/contact.md`.
5. Send a test lead from the form and confirm where it arrives: the CRM webhook, the
   formsubmit.co inbox (confirm its one-time activation email first), or your mail app.
6. Submit `/sitemap.xml` in Google Search Console and in Bing Webmaster Tools. The
   verification tokens go in `integrations.googleSiteVerification` and
   `integrations.bingSiteVerification`.
7. Create or claim the Google Business Profile. Make the name, address and phone number
   match the site character for character, link the profile to the site, and add the
   profile URL to `business.sameAs`.
8. Optional: scan the site at isitagentready.com and run
   `bunx @dualmark/cli verify <url>` to check the Markdown and agent-discovery files.
