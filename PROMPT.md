# Brief for an AI agent: build a client site from this boilerplate

Give this file to an AI coding agent together with the client's answers to the "Inputs"
list below. The agent works inside a clone of this repository.

You are building a lead-generation website for one real local business. The site is
generated from `src/site.config.ts`; your work is mostly filling that file with true,
specific content and replacing the demo photographs. The demo business (a plumbing
company in Austin, Texas) is fictional. None of its values may survive into the client site.

## Hard rules

1. **Never invent.** No made-up reviews, ratings, review counts, statistics, licences,
   certifications, awards, prices, team members, years in business or company history.
2. **Leave a field empty rather than guess.** Empty fields are not rendered. A page with
   less on it is better than a page with something false on it.
3. **Every claim must be confirmed by the client.** If a fact came from you and not from
   the client's answers, it does not go on the site. List it under "Claims needing client
   confirmation" in your report instead.
4. **No pages that differ only by a swapped noun.** Each service, sub-service and town
   page needs content that is true of that one thing. If you have nothing specific to
   say, leave the optional fields empty and say so in your report.
5. **Do not weaken the verifier.** A build is finished only when it ends with
   `[verify] … 0 errors`. Fix the cause; never edit `scripts/verify.mjs` to get a pass.
6. **Follow `AGENTS.md` and `DESIGN-SYSTEM.md`.** They win over anything in this brief
   that seems to conflict.

## Inputs to collect from the client

Ask for whatever is missing before you start. Do not fill gaps yourself.

| Input | Notes |
|---|---|
| Legal name and trading name | As registered, and as shown on the Google Business Profile |
| Address or service-area status | Street address and postcode exactly as on the Google Business Profile, or confirmation that the address is hidden there (service-area business) |
| Phone and email | The number and inbox that should receive leads |
| Opening hours | Per weekday, and whether urgent calls are answered outside them |
| Licence or registration | The number as issued, or none |
| Year founded | Or leave empty |
| Services | Each main service and its sub-services, with real starting prices or ranges where the client states them |
| Towns served | The list, plus anything true and specific about working in each |
| Photographs | The client's own: people, vehicles, premises, finished work, before and after pairs |
| Reviews | Real published reviews copied word for word, with the source and its public URL, and the rating and count exactly as the source shows them |
| Commitments and guarantees | What the business promises and keeps: warranty terms, arrival windows, written quotes |
| Questions and answers | What customers actually ask, with the client's real answers |
| Languages | Which locales the site needs |
| Brand | Existing colours, logo, fonts, if any |
| Lead delivery | A CRM webhook URL, or an inbox for formsubmit.co, or neither |
| Analytics | GTM, GA4, Clarity, Google Ads, Meta Pixel ids, and whether cookie consent is required (EU/UK: yes) |
| Domain | The production URL |

## Steps

### 1. Read before editing

`AGENTS.md`, `DESIGN-SYSTEM.md`, then the `DESIGN-[niche].md` brief for the trade. Read
`src/site.config.ts` top to bottom (every field is commented) and
`src/lib/config-types.ts` (the rule for each field is in its doc comment).

### 2. Pick the theme preset

In `brand`, spread the preset the niche brief names and override only what the client's
own brand requires.

| Brief | Preset |
|---|---|
| `DESIGN-home-services`, `DESIGN-waterproofing-specialist-services` | `home-services` |
| `DESIGN-medical` | `medical` |
| `DESIGN-legal` | `legal` |
| `DESIGN-beauty` | `beauty` |
| `DESIGN-real-estate`, `DESIGN-prefab-modular-homes` | `real-estate` |
| `DESIGN-automotive-repair-detailing` | `automotive` |
| `DESIGN-construction` | `construction` |
| `DESIGN-professional-cleaning-services`, `DESIGN-swimming-pool-construction` | `cleaning` |
| `DESIGN-fencing-gates-outdoor-structures` | `landscaping` |
| `DESIGN-pet-care-veterinary-services` | `pet-care` |
| `DESIGN-fitness-gyms-personal-training` | `fitness` |
| `DESIGN-local-education-tutoring`, `DESIGN-childcare-early-education` | `education` |
| `DESIGN-transportation` | `transportation` |
| `DESIGN-home-security-smart-home-automation` | `security` |
| `DESIGN-event-planning-catering-venues` | `events` |
| `DESIGN-funeral-memorial-services` | `funeral` |
| `DESIGN-custom-furniture-joinery` | `luxury` |

Where a brief shares a preset with another niche, it lists the values to override.
`npm run check:themes` checks every preset and the active config's `brand`: run it after
changing a colour and fix any failure (body text 4.5:1 minimum, see `DESIGN-SYSTEM.md`
section 5). Any Google Fonts family works for `fontDisplay` and `fontBody`; the build
downloads it.

### 3. Fill `business`

- `name`, `legalName`, `foundedYear`, `city`, `region`, `regionCode`, `country`,
  `serviceArea`, `phone`, `email`, `geo`.
- `streetAddress` and `postalCode` exactly as on the Google Business Profile. Both empty
  for a service-area business.
- `primaryService` and `tradeNoun` per locale ("Plumbing", "Plumbers"). They build the
  headings and the location URLs (`/en/plumbing-in-austin/`).
- `schemaType`: the most specific schema.org `LocalBusiness` subtype that fits.
  `primaryGbpCategory`: the Google Business Profile category.
- `hours` per weekday as `"HH:MM-HH:MM"` or `"closed"`. `emergencyService: true` only
  when calls are answered at any hour: it prints "24 hours" statements on the site.
- `licenseNumber`, `priceRange`, `sameAs` (public profile URLs): real values or empty.
- `ctaMode`: which contact actions appear (`form_phone`, `form_email`,
  `form_phone_email`, `phone_only`, `email_only`).
- `description`: two sentences on what the business does, where, since when.
- `cta`: the one main action, a verb plus what the visitor gets ("Get a free estimate").
- Set `siteUrl` to the production origin and `legalLastUpdated` to today's date.

### 4. Fill `hero`, `facts`, `commitments`, `faq`

- `hero.title`: the trade and the place in 2 to 8 words ("Plumbers in Austin, Texas").
  Not a slogan, a question or a boast.
- `hero.text`: one or two sentences with at least one hard fact from the client.
- `facts`: three or four short, checkable facts (a year, a town count that matches
  `locations`, a warranty term). An empty array hides the row.
- `commitments`: three to five promises the client makes and keeps, each specific enough
  that a customer could hold the business to it. Use the client's words.
- `faq`: the client's real questions and real answers. No filler questions.

### 5. Write the services

Replace `mainServices` (the three or so that get the most space) and
`secondaryCategories`. For each service:

- `title`, `short` (one sentence), `image` (a photograph of this work).
- `intro`: a paragraph that is true of this service only: what goes wrong, how the
  business handles it, what the customer sees.
- `priceFrom`: only a price or range the client stated. Omit it otherwise.
- `faq`: questions specific to this service, with the client's answers.
- `gallery` and `beforeAfter`: only with the client's own photographs.

For each sub-service in `children`: `title`, `short`, and a `body` of two or three
paragraphs (blank line between them) or a `faq`. A sub-service with neither is published
`noindex` and left out of the sitemap. That is the intended result when you have nothing
specific to write; do not pad it. Use `slug` to translate a URL per locale.

### 6. Write the locations

Replace `locations`. For each town: `id`, `name`, `region`, `detail` (one sentence on
the work there) and `knowledge` (one or two sentences of true local knowledge that
affects the job: housing stock, soil, water, regulations, access). Add `attractions`
only as real landmarks near where the business works, `geo` when known, and `image`
only when a real photograph of that town or of work done there exists. Do not write the
same sentence for every town with the name changed.

### 7. Replace the photographs

1. Put the client's files in `src/assets/<client>/` and reference them as
   `"<client>/file.jpg"`. Use local files, not remote URLs.
2. Open each photograph at full size and look at it before using it. Reject anything
   off-subject, blurred, showing another business's name or logo, or showing a landmark
   of a town the page is not about.
3. Set `brand.images` (`hero`, `about`, `work`, `area`, `cta`, `og`), `hero.image`, each
   service `image`, and any `gallery` or `beforeAfter`.
4. Write alt text that describes what is in the picture, in every locale. Not the keyword.
5. If the client has not supplied a photograph, a stock stand-in may show tools,
   materials and details of the trade. It must not show a person presented as the
   client's staff. A service or town with no fitting photograph gets none.
6. Set `brand.imageCredit` to the credit line stock requires, or remove it. Delete
   `src/assets/demo/` once no file in it is referenced.

### 8. Reviews

Paste real reviews into `reviews.items` word for word, with `source`, `profileUrl`, and
`rating` and `count` exactly as the source shows them. If the client supplied none, leave
`items` empty and `rating` and `count` as `null`. No review section or rating markup is
then emitted, which is correct.

### 9. Shared copy and locales

- `src/i18n/<locale>.ts` holds the copy every business in a locale shares. Read
  `process.steps`, `cta.*`, `form.*` and `header.*`: they are worded for a trade that
  gives estimates. Reword them when the niche brief says so (a clinic books
  appointments, a law firm schedules consultations) and confirm with the client that the
  process steps describe how the business works. Keep every key and `{placeholder}`.
- Never put a price, guarantee, licence or response time in an i18n file. Those are the
  client's statements and belong in the config.
- If a locale is added: follow "Adding a locale" in `README.md`, translate the i18n file
  and every config value, and flag the translation for a native-speaker review.
- If the site has one locale: remove the other from the `Locale` type and `locales` and
  delete its values from the config.

### 10. Blog posts

Delete the demo posts. Write posts in `src/content/blog/<locale>/`, one Markdown file
per locale with the same filename across locales. Frontmatter: `title`, `description`
(170 characters at most), `date`, optional `updated`, `category` (an id from
`blogCategories`), `image`, `imageAlt`, optional `author`, `relatedServices` (service
ids). Write about what this business knows from doing the work. A post that could
appear unchanged on a competitor's site is not worth publishing. No posts is acceptable.

### 11. Legal pages

`src/content/legal/<locale>/` holds `privacy-policy.md`, `terms-and-conditions.md` and
`disclaimer.md` with tokens such as `{business}`, `{legalName}`, `{email}`, `{phone}`,
`{city}`, `{region}` and `{siteUrl}`. They are templates. Read each one against what the
site actually does (which analytics load, where leads are sent, which country's law
applies), correct what is wrong, and tell the client they need a lawyer's review.

### 12. Integrations

- Lead delivery, in priority order: `crmWebhookUrl`, then `formsubmitEmail` (the client
  must confirm formsubmit.co's one-time activation email before leads arrive), then
  neither, in which case the form opens the visitor's mail app addressed to
  `business.email`.
- Analytics ids the client supplied; leave the rest empty. `requireCookieConsent: true`
  for EU and UK audiences.
- `googleSiteVerification` and `bingSiteVerification` tokens when the client has them.
- `ai`: keep `search` and `aiInput` on unless the client objects; `aiTrain` is the
  client's decision.

### 13. Build until it passes

```bash
npm run build
```

Repeat until the last line is `[verify] N pages, … 0 errors, … warnings`. Read the
warnings as well: a "thin page" warning means a page needs real content or should not
exist. Search the built site for leftovers of the demo: "Austin", "Plumbing", "512".

### 14. Check by eye

Run `npm run preview` and go through the checklist in `DESIGN-SYSTEM.md` section 10 at
1440, 768 and 390 pixels wide:

- The first screen says what, where, one fact, and shows the action and the phone number.
- No photograph is off-subject, blurred, repeated on one page or showing another business.
- No heading sits above an empty or thin block; no section repeats what another said.
- Tab through the page: the skip link is first, every focus ring is visible, the dialog
  traps focus and closes on Escape.
- Submit the form empty, then filled, and confirm where the lead arrives.
- Every claim on the page is one the client has confirmed.

## Report back

End with a report containing these lists. An empty list is written as "none".

1. **Assumptions made**: every decision you took without an explicit client answer
   (preset choice, service grouping, wording of shared copy, which locale to drop).
2. **Fields left empty**: each config field or optional section you left empty for lack
   of real information, and what the client would need to supply to fill it. Include
   sub-services that are `noindex` because they have no `body` or `faq`.
3. **Stand-in photographs to replace**: each stock or placeholder image, where it is
   used, and what client photograph should replace it.
4. **Claims needing client confirmation**: each fact you left off the site because the
   client had not confirmed it, and each price, guarantee, licence, date or number that
   is on the site on the strength of an answer you could not check against a document.
5. **Text needing human review**: translated text for a native speaker, and the legal
   pages for a lawyer.
6. **Build result**: the final `[verify]` line and any remaining warnings.
