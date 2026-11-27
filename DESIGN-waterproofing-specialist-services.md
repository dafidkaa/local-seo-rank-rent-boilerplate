# Design brief — Waterproofing and damp specialists

> **Wired in code:** `themePreset("home-services")` -> primary #16334f, accent #f2a516 | Archivo + Public Sans | radius `soft`, nav `solid`, hero `photo`.
> No dedicated preset. Uses `home-services` unchanged; for a contractor who mainly does structural work, `construction` also fits.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Forensic calm. The trade sells relief from a creeping worry: show dryness, light and method.

## Palette & accent discipline
Preset palette: workwear navy #16334f and safety amber #f2a516 on a warm paper #f6f4ef. Amber is for the main action and small marks; navy carries the engineering trust.

## Typography
Preset fonts: **Archivo** for headings (weight 750) and **Public Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: a dry, bright basement after the work. Solid header with the utility bar.
- `hero.title`: "Basement waterproofing in <city>". `hero.text`: a hard fact, such as the warranty term or the year founded.
- Main action (`business.cta`): "Book a free inspection" when it is free, otherwise "Book an inspection". Second action: the phone number.
- Reword `process.steps` in `src/i18n/<locale>.ts` for a survey: inspection, written report, the work, the warranty.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a damp specialist the weight goes on the methods, the before and after proof and the warranty terms.

## Signature sections (put the real content here)
1. Methods as services or sub-services (interior sealing, exterior membrane, drainage, injection): each `intro` or `body` says when it applies and what drives its cost.
2. `beforeAfter`: the strongest proof in this trade. The client's own jobs only.
3. `faq` and blog posts on the signs of damp (tide marks, efflorescence, musty smell): educational, not alarming.
4. `commitments`: the warranty in years with its written terms, and what the inspection covers.

## Imagery direction
Basement transformations, membrane application, drainage installation, moisture meters in use, dry bright finished rooms.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "basement renovation bright dry"
- "waterproof membrane application"
- "drainage installation house foundation"
- "moisture meter wall inspection"
- "sump pump installation clean"
- "foundation crack repair closeup"

**Never:** horror-film mould close-ups, flood disaster photographs, generic rain stock.

## Copy tone
Diagnostic and exact: causes, methods, guarantees. Calm the worry with method.

## Do
- Explain what happens if the damp is left, in facts and without drama
- Use the process steps to take the risk out of the first call
- Put the real warranty years in `facts` and `commitments`

## Don't
- Fear-driven flood imagery
- Promising a permanent fix before a survey
- A "lifetime guarantee" without written terms
