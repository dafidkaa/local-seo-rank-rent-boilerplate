# Design brief — Real estate (agencies, brokers, property management)

> **Wired in code:** `themePreset("real-estate")` -> primary #17402b, accent #b08a2e | Source Serif 4 + Instrument Sans | radius `sharp`, nav `overlay`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Established and locally fluent. Architectural photography, brass used with restraint, a confident serif.

## Palette & accent discipline
Preset palette: bottle green #17402b and brass #b08a2e on paper #f6f5ee. Brass is for the main action and small marks. Green is the suit; brass is the watch.

## Typography
Preset fonts: **Source Serif 4** for headings (weight 500) and **Instrument Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero with the header set inside the photograph (overlay nav, solid on scroll): one photograph of a property type the agency handles.
- `hero.title`: "Estate agents in <city>". `hero.text`: a hard fact, such as the year founded or the districts covered.
- Main action (`business.cta`): "Request a valuation". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for valuations and viewings.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For an agency the weight goes on the location pages, which work as area guides.

## Signature sections (put the real content here)
1. Location `detail` and `knowledge` per district: housing stock, streets, schools, transport, and price bands the agency can evidence.
2. Services (selling, letting, management, valuations): each `intro` explains how the fee works. `priceFrom` only for fees the agency publishes.
3. `facts`: year founded, licence or registration, offices. Sold or managed volumes only with a source the client can show.
4. Blog posts as dated market guides with their sources named. There is no listings feed: the site collects valuation and enquiry leads; link the portal profile in `business.sameAs`.

## Imagery direction
Golden-hour exteriors, wide interior shots, neighbourhood aerials, architectural detail. Verticals always straightened.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "modern house exterior golden hour"
- "luxury living room interior wide"
- "aerial suburban neighborhood"
- "architect detail facade"
- "house keys handover"
- "city residential street trees"

**Never:** fisheye interiors, oversaturated HDR, sold-sign cliches, photographs of properties the agency never handled.

## Copy tone
Assured, numbers-forward, locally fluent: name streets and districts.

## Do
- Show the property types the agency serves in the hero and on service pages
- Keep the preset's sharp corners: it reads architectural
- Date and source every market figure

## Don't
- Invented sold prices, days on market or "sold above asking" claims
- Promising a sale price or a timeline
- Generic skyline heroes
