# Design brief — Events (planning, catering, venues)

> **Wired in code:** `themePreset("events")` -> primary #5c1830, accent #c2405f | Cormorant + Jost | radius `round`, nav `overlay`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Celebratory and composed: the organised friend with good taste. Romance in the photographs, precision in the copy.

## Palette & accent discipline
Preset palette: wine #5c1830 and rose #c2405f on warm blush #fbf5f3. Rose is for the main action and small marks; wine holds the structure. Photography supplies the rest of the colour.

## Typography
Preset fonts: **Cormorant** for headings (weight 600) and **Jost** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero with the header set inside the photograph (overlay nav, solid on scroll): one photograph, the venue dressed or a table in detail.
- `hero.title`: "Wedding venue in <city>" or "Event caterers in <city>". `hero.text`: a hard fact, such as the capacity or the year founded.
- Main action (`business.cta`): "Check your date". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for date enquiries and planning.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For an events business the weight goes on photographs of real events and on what each package includes.

## Signature sections (put the real content here)
1. `gallery` per event type (weddings, corporate, private), from real events, with the hosts' permission.
2. Packages as sub-services: each `short` and `body` says what is included, with a real `priceFrom` on the service.
3. Process steps rewritten as the planning: first call, proposal, planning meetings, the day.
4. `reviews`: real ones, copied from their source. `faq`: capacity, deposits, cancellation, dietary needs.

## Imagery direction
Dressed tables in macro, ambient lighting, florals in close-up, candid laughter mid-moment, wide venue shots at dusk.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "wedding table setting candles"
- "event venue fairy lights dusk"
- "catering plating elegant"
- "floral centerpiece closeup"
- "celebration toast candid"
- "banquet hall decorated wide"

**Never:** posed group grins, balloon-arch clip-art aesthetics, harsh flash.

## Copy tone
Warm, organised, plural (your day, our checklist). Logistics said gracefully.

## Do
- Keep "Check your date" as the one main action: it asks for little
- Keep the round corners and pill buttons: soft is the language
- Name the venues, the menus and the capacities

## Don't
- A styled shoot presented as a real event
- Inflated capacity, or "we make memories" filler
- Script fonts, or every service crammed into the hero
