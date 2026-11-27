# Design brief — Professional cleaning services

> **Wired in code:** `themePreset("cleaning")` -> primary #0c5c8c, accent #0a7f96 | Plus Jakarta Sans + DM Sans | radius `round`, nav `solid`, hero `split`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Crisp, light-flooded, systematised. The design itself should feel cleaned.

## Palette & accent discipline
Preset palette: clear blue #0c5c8c and aqua #0a7f96 on a cool paper #f2f8fa. Aqua is for the main action and small marks; blue carries the structure. White space is the product demonstration.

## Typography
Preset fonts: **Plus Jakarta Sans** for headings (weight 700) and **DM Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the light ground beside one bright interior photograph. Solid header with the utility bar.
- `hero.title`: "House cleaning in <city>" or "Office cleaning in <city>". `hero.text`: a hard fact, such as the year founded or the towns covered.
- Main action (`business.cta`): "Get a cleaning quote". Second action: the phone number.
- Every estimate button opens the form dialog; the same form closes each page and sits on the contact page.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a cleaning company the weight goes on what each package includes, room by room.

## Signature sections (put the real content here)
1. The checklist: each service `intro` and sub-service `body` lists rooms and tasks. Vague scope loses cleaning quotes.
2. Packages as sub-services (one-off, weekly, fortnightly, end of tenancy), each `short` stating the frequency, with a real `priceFrom`.
3. `beforeAfter` on deep-clean services, from the client's own jobs.
4. `commitments`: staff vetting and insurance, products used, the re-clean policy, key handling. Only what is true.

## Imagery direction
Sun-flooded clean interiors, microfibre and suds in macro, a gloved hand on chrome, neatly arranged supplies.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "bright clean living room sunlight"
- "microfiber cloth cleaning closeup"
- "cleaning supplies neatly arranged"
- "sparkling kitchen chrome faucet"
- "professional cleaner apartment"
- "fresh towels folded spa"

**Never:** hazmat-looking suits, filthy shock photographs, mop-bucket stock from 2005.

## Copy tone
Checklist clarity. Rooms, tasks, frequencies: concrete nouns.

## Do
- Keep the lightest visual weight of all the trades: the split hero and the light grounds
- Keep the round corners: the brand is soft and fresh
- Show the actual checklist per package

## Don't
- Germ and bacteria scare visuals
- "Eco", "non-toxic" or "hospital-grade" claims without the product to back them
- Vetting, insurance or satisfaction guarantees the company does not have in writing
