# Design system

The rules every site built from this boilerplate follows. They are distilled from four
design references (the taste skill, Impeccable, UI/UX Pro Max and Hallmark) and Google's
Modern Web Guidance, reduced to what applies to a local-service lead-generation site.
Where the references agree, the rule is a ban. Where they differ, the stricter one is used.

A `DESIGN-[niche].md` brief adds the trade-specific layer on top of this file.

## 1. What a page is for

A visitor arrives with a problem and one question: can these people fix it, here, at a fair
price? The first screen answers it: what the business does, where, one hard fact, and a way
to act. Everything after that removes a doubt. Nothing decorates.

- The first screen holds the `h1`, one or two sentences, the main action, and a phone number.
- One main action per site, worded the same everywhere: `business.cta`.
- Photographs lead. Words support them. No drawn substitutes for photographs.

## 2. Copy

- **`h1` names the trade and the place** in 2 to 8 words: "Plumbers in Austin, Texas".
  Never a slogan, a question or a boast ("most trusted", "number one").
- **The first screen carries a hard fact**: a year, opening hours, a licence, a town count.
- **Headings name a thing** ("Plumbing services in Austin", "What drain cleaning costs").
  No questions outside FAQ entries, no colons, no exclamation marks.
- **Buttons are a verb plus what the visitor gets**: "Get a free estimate", "Send estimate
  request". Never "Learn more", "Read more", "Click here", "Submit".
- **Body text is what you would say to a customer at the door.** One concrete detail per
  paragraph. Cut: seamless, effortless, cutting-edge, hassle-free, peace of mind, trusted
  experts, quality you can count on, we pride ourselves, look no further.
- **Claims come from the config.** A template never states a price, guarantee or response
  time on its own.
- **No invented proof**, ever: reviews, ratings, counts, logos, awards, team, history.
- Target length: homepage about 600 to 900 words, service page 400 to 700 of mostly unique
  copy. Depth belongs on the page it is about, not repeated on every page.

## 3. Layout

- Container: 80rem maximum with fluid side padding. Left and right content edges match.
- Sections are spaced `--section-pad` (72px to 128px). More space above a heading than below.
- Two-column sections use one of two shared templates so their inner edges line up down the
  page: `--split-narrow-wide` (5fr 7fr) and `--split-wide-narrow` (7fr 5fr).
- Three grounds: the page (`--paper`), a sunk surface (`.section-light`) and one brand band
  (`.on-band`). The hero photograph and the footer use the brand dark. No other fills.
- Content sits on the ground, separated by hairlines (`--line`). A bordered card is for
  something that is a unit and is clickable or a form. Never a card inside a card.
- No section is a row of identical icon-heading-text cards. Use a definition list
  (`.fact-list`), a link list (`LinkGrid`) or photographs.
- Mobile first: one column under 36rem, buttons full width in the hero, a fixed two-button
  bar (call, estimate) that appears once the hero has scrolled away.

## 4. Type

- Display and body fonts come from the theme preset and are self-hosted. Display weight and
  tracking are per preset (`displayWeight`, `displayTracking`): serifs sit lighter.
- Scale (fluid, in `rem`): `--text-4xl` hero `h1`, `--text-3xl` section `h2`,
  `--text-2xl` sub-section, `--text-xl` `h3`, `--text-lg` lead, `--text-base` 17px body.
- One size per heading level on a page. Body measure at most 68ch. `text-wrap: balance` on
  headings, `pretty` on paragraphs.
- No all-caps labels, no letter-spaced kickers, **no eyebrow above a heading**.
- Numbers that line up use `font-variant-numeric: tabular-nums`.

## 5. Colour

- Every colour is a token. Components never contain a literal colour.
- A preset supplies `primary`, `secondary`, `accent`, `accentDark`, `accentLight`, `dark`,
  `light`. Surfaces, text and lines are mixed from `dark` and `light`, so neutrals carry the
  brand's hue instead of grey.
- The accent is for the main action and small marks (step numbers, the logo mark). It is not
  a background and not a text colour on light grounds; links use the primary.
- Contrast: body text 7:1 where possible and never under 4.5:1, labels 4.5:1, large text
  3:1. `npm run check:themes` enforces this for every preset. Button label colour is
  computed (`readableOn`) so any accent gets a readable label.
- Never: gradient text, glow or blurred orbs, gradient buttons, purple-to-blue gradients,
  violet as a brand colour, a coloured left border on a card or callout.

## 6. Components

| Component | Use |
|---|---|
| `Hero` | `variant="home"` (photo or split, per preset) or the inner band with breadcrumbs |
| `FactsBar` | The config's `facts` as a row. Hidden when empty |
| `ServiceCard` | Photograph, title, one sentence, sub-service links |
| `LinkGrid` | Rows of links with an optional note: sub-services, towns, related pages |
| `Commitments` | The config's `commitments` as a definition list beside a photograph |
| `ProcessSection` | Numbered steps on the brand band (numbers are allowed: order matters) |
| `FaqSection` | Native `details` accordion, one open at a time, emits FAQPage JSON-LD |
| `ReviewsSection` | Real reviews from the config. Renders nothing while there are none |
| `FinalCta` | Phone, opening hours and the working form |
| `EstimateForm` | Name, phone, optional email, service, details |
| `FormPopup` | The form in a native `<dialog>`; every estimate button opens it |
| `Gallery`, `BeforeAfter` | Optional proof on service pages (`service.gallery`, `service.beforeAfter`) |
| `MapEmbed` | Lazy Google Map for a town or address |

Buttons: one primary (solid accent), one secondary (outline). 48px minimum height.
Forms: visible labels above fields, one name field, `autocomplete` on every field, errors
under their field in words that say what to type, a submit label that names the action.

## 7. Motion

- The hero copy enters once on load (`data-enter`). That is the page's entrance.
- Everything interactive answers the pointer: buttons step up 1px and press down, linked
  photographs scale 1.03 inside their frame, titles draw an underline, arrows slide 4px.
- Easing is `--ease-out`; durations 140ms (fast), 220ms (base), 480ms (photographs).
- Never: a fade or slide on scroll for sections, cards or rows; carousels; auto-rotation;
  parallax; count-up numbers; bounce easing; `transition: all`; animating `width`, `height`,
  `top` or `left`.
- Every animation has a `prefers-reduced-motion` rule, and no content depends on JavaScript
  to become visible.

## 8. Photographs

- Use the client's own photographs wherever they exist: the people, the van, finished work.
- Stock is a stand-in. It may show tools, materials and details of the trade. It must not
  show a person presented as the client's staff, another business's name or logo, or a
  landmark of a town the page is not about. List every stand-in for the client to replace.
- Look at each photograph at full size before using it. A wrong photograph is worse than
  none: services and locations render without an image when none fits.
- Config image strings point at `src/assets/` or an `https://` URL; `<Img>` produces AVIF
  and WebP at several widths with real `width`/`height`. The LCP image alone gets
  `fetchpriority="high"`; everything else is lazy.
- No caption under a photograph. Credits go in one footer line (`brand.imageCredit`).
- Alt text describes what is in the picture, not the keyword you want to rank for.

## 9. Theme presets

`src/lib/themes.ts` holds 17 presets. Each sets colours, fonts and a personality:

| Field | Values | Effect |
|---|---|---|
| `radius` | `sharp`, `soft`, `round` | Corner scale and button shape |
| `nav` | `solid`, `overlay` | Utility bar plus solid header, or a header set inside the hero photograph |
| `hero` | `photo`, `split` | Full-bleed photograph with copy on a brand scrim, or copy on the page ground beside the photograph |

Dark photo heroes suit trades, automotive, legal, fitness. Split heroes on a light ground
suit clinics, salons, childcare, cleaning. Override single values in `siteConfig.brand`
when the client has its own colours, then run `npm run check:themes`.

## 10. Before a site ships

`npm run build` must end with `[verify] … 0 errors`. Then check by eye, at 1440, 768 and 390:

- The first screen says what, where, one fact, and shows the action and the phone number.
- No photograph is off-subject, blurred, repeated on one page or showing another business.
- No heading sits above an empty or thin block; no section repeats what another said.
- Tab through the page: the skip link is first, every focus ring is visible, the dialog
  traps focus and closes on Escape.
- Submit the form empty, then filled, and confirm where the lead arrives.
- Every claim on the page is one the client has confirmed.
