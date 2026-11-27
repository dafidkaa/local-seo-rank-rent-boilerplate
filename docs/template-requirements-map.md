# Template requirements map

What each page template reads from `src/site.config.ts`, what it renders when a field is
empty, which JSON-LD nodes it emits and when it is indexable. Templates are in
`src/pages/[lang]/`. Shared wording (headings, labels, generic questions) comes from
`src/i18n/<locale>.ts` and is not listed here.

## On every page

| Item | Source | Empty behaviour |
|---|---|---|
| Header, utility bar | `business.phone`, `hours`, `emergencyService`, `licenseNumber`, `ctaMode`, `mainServices` | Phone, emergency and licence items are left out when not set |
| Estimate dialog and closing form | `business.cta`, `business.email`, all services (the service select), `integrations.crmWebhookUrl`, `integrations.formsubmitEmail` | With neither delivery option set, the form opens the visitor's mail app |
| Footer | `business`, `brand.imageCredit` | The credit line is left out when empty |
| JSON-LD | `WebSite` and the business node (`business.schemaType`, falling back to `LocalBusiness`) with address, geo, `areaServed` from `locations`, opening hours, `priceRange`, `foundingDate`, `sameAs`, offer catalogue from `mainServices` | Empty properties are dropped from the node |
| Head | Title and description (clamped to 65 and 160 characters), canonical, hreflang with `x-default`, Open Graph image from the page image or `brand.images.og`, link to the Markdown twin | hreflang is omitted on `noindex` pages and on single-locale sites |

Page nodes listed below are added to the same `@graph`. `FAQPage` and `Review` nodes are
emitted by `FaqSection` and `ReviewsSection` in their own script tags, from the items
that are visible on the page.

## Templates

| Template | Config fields read | When a field is empty | Page JSON-LD | Indexable |
|---|---|---|---|---|
| `index.astro` (`/en/`) | `hero.title`, `hero.text`, `hero.image`, `hero.imageAlt`, `facts`, `mainServices` (first one large, with up to three sub-service links each), `secondaryCategories`, `commitments`, `brand.images.work`, `locations`, `brand.images.area`, `reviews`, `faq`, latest three blog posts | No `facts`: no facts row. No `secondaryCategories`: no "more services" block. No `commitments`: section not rendered. No `brand.images.area`: no photograph beside the towns. No `reviews.items`: nothing about reviews. No `faq`: no FAQ section. No posts: no guides section | `WebPage`; `FAQPage` when `faq` has items; `Review` nodes when `reviews.items` has items | Yes |
| `services.astro` (`/en/services/`) | Every service: `title`, `short`, `image`, `children[].title` | A service without `image` renders without a photograph | `CollectionPage`, `BreadcrumbList` | Yes |
| `[slug].astro` (`/en/drain-cleaning/`) | Service `title`, `short`, `image`, `intro`, `priceFrom`, `faq`, `children`, `beforeAfter`, `gallery`, `slug`; `locations`; all other services | No `image`: `brand.images.work`. No `intro`: no lead paragraph. No `priceFrom`: no price block and no `Offer`. No `children`: no "covers" list. No `gallery` or `beforeAfter`: not rendered. No `faq`: only the two generic questions (where, how to book) | `WebPage`, `Service` (description from `intro` or `short`; `Offer` when `priceFrom` is set), `BreadcrumbList`, `FAQPage` | Yes |
| `[parent]/[child].astro` (`/en/drain-cleaning/kitchen-drain-cleaning/`) | Child `title`, `short`, `body`, `faq`, `slug`; parent `title`, `image`; sibling children | No `body`: only the sentence linking to the parent service. No `faq`: no FAQ section. Image is the parent's, or `brand.images.work` | `WebPage`, `Service`, `BreadcrumbList`; `FAQPage` when the child has `faq` | Only when the child has `body` or `faq`. Otherwise `noindex, follow` and not in the sitemap |
| `[location].astro` (`/en/plumbing-in-austin/`) | Location `name`, `region`, `detail`, `knowledge`, `attractions`, `image`, `mapEmbedQuery`, `geo`; all services; other locations; `business.emergencyService` | No `knowledge`: the "Working in …" heading has no paragraph under it, so fill it. No `attractions`: no landmarks list. No `image`: `brand.images.work`. No `mapEmbedQuery`: the map uses "name, region" | `WebPage` with `spatialCoverage` (`City`, plus `geo` when set), `BreadcrumbList`, `FAQPage` (three generic questions) | Yes |
| `service-area.astro` (`/en/service-area/`) | `locations` (`name`, `detail`), `brand.images.area`, `business.city`, `business.region` | A list of whatever locations exist | `CollectionPage`, `BreadcrumbList`, `FAQPage` (two generic questions) | Yes |
| `about.astro` (`/en/about/`) | `business.description`, `brand.images.about`, `facts`, `commitments`, `foundedYear`, `legalName`, `licenseNumber`, `locations`, all services, `reviews` | Each of the facts row, the commitments section, the founded, legal name and licence rows, and the reviews section is left out when its field is empty | `AboutPage`, `BreadcrumbList`; `Review` nodes when real | Yes |
| `contact.astro` (`/en/contact/`) | `business.phone`, `email`, `streetAddress`, `postalCode`, `city`, `region`, `hours`, `emergencyService`, `brand.images.cta`, `integrations.googleMapEmbedUrl` | No phone or email: that row is left out. No `streetAddress`: the row lists the towns served and the map shows the city | `ContactPage`, `BreadcrumbList` | Yes |
| `faq.astro` (`/en/faq/`) | `faq`, every service's `faq` | No `faq`: no general section. Services without `faq` get no group | `WebPage` typed `FAQPage`, `BreadcrumbList`, one `FAQPage` per rendered group | Yes |
| `blog/index.astro`, `blog/page/[page].astro` | Posts in `src/content/blog/<locale>/` (10 per page), `blogCategories` | No posts: the page is still built, with an empty list | `CollectionPage`, `BreadcrumbList` | Yes |
| `blog/[post].astro` | Post frontmatter (`title`, `description`, `date`, `updated`, `category`, `image`, `imageAlt`, `author`, `relatedServices`) and body | No `image`: no header photograph. Fewer than three `h2`s: no contents list. No `relatedServices`: no services block. hreflang lists only the locales the post exists in | `WebPage`, `BlogPosting`, `BreadcrumbList` | Yes, unless `draft: true` (not built) |
| `privacy-policy.astro`, `terms-and-conditions.astro`, `legal/[page].astro` (disclaimer) | `src/content/legal/<locale>/*.md`, tokens from `business`, `legalLastUpdated` | A locale without its own file uses the default locale's text | None beyond the site-wide nodes | Yes |
| `thank-you.astro` | `business.phone` | No phone: no call button | None beyond the site-wide nodes | No: `noindex`, and disallowed in `robots.txt` |
| `404.astro` (`/404.html`) | Default locale only | | None beyond the site-wide nodes | No: `noindex`, no Markdown twin |
| `src/pages/index.astro` (`/`) | `defaultLocale` | | None | No: `noindex`, forwards to `/<defaultLocale>/`; `_redirects` adds a 301 on hosts that read it |

## Indexing rules in one place

- `noindex` pages get `noindex, follow`, no hreflang links, and are left out of
  `sitemap.xml` and `llms-full.txt`. They still get a Markdown twin (except the 404 page).
- Sub-service pages are indexable only with `body` or `faq` (`childIsIndexable()` in
  `src/lib/content.ts`). Write the content to change that; do not remove the rule.
- Two indexable pages may not share a `<title>`: the verifier fails the build.
- The verifier warns when an indexable page other than the contact page has fewer than
  120 words of main content.
