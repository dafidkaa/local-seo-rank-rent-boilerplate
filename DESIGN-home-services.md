# Design brief — Home services (plumbing, HVAC, electrical, roofing, handyman)

> **Wired in code:** `themePreset("home-services")` -> primary #16334f, accent #f2a516 | Archivo + Public Sans | radius `soft`, nav `solid`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Dependable, fast, local, no-nonsense: the contractor a neighbour recommends.

## Palette & accent discipline
Preset palette: workwear navy #16334f and safety amber #f2a516 on a warm paper #f6f4ef. Amber is for the main action and small marks (step numbers, the logo mark). Navy carries the band, the hero scrim and the links.

## Typography
Preset fonts: **Archivo** for headings (weight 750) and **Public Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: one full-bleed photograph of the work with the copy on a navy scrim. Solid header with the utility bar, which shows the opening hours, the emergency line when `emergencyService` is true, and the licence number when set.
- `hero.title`: the trade and the place ("Plumbers in Austin, Texas"). `hero.text`: one hard fact, such as the founding year, the licence or the written price.
- Main action (`business.cta`): "Get a free estimate" when the estimate is free, otherwise "Request an estimate". Second action: the phone number.
- Urgent trades use `ctaMode: "form_phone"` so the number sits beside the button and in the mobile bar. Every estimate button opens the form dialog; the same form closes each page.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For this trade the weight goes on the service pages: what goes wrong, what it costs and how fast someone arrives.

## Signature sections (put the real content here)
1. `facts` row: founding year, towns covered, emergency cover, warranty term. Only what the client can prove.
2. Service `intro` and `priceFrom`: the causes of the fault in this area's housing, the method, and a real starting price.
3. `beforeAfter` on repair and replacement services, from the client's own job photographs.
4. Location `knowledge`: pipe materials, soil, water hardness and permit rules per town. Seasonal maintenance advice goes in dated blog posts.

## Imagery direction
Hands-on work close-ups, completed installs, a tidy branded van, tool detail shots. One human moment at most per page: the work leads.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "plumber repairing sink closeup"
- "technician tool belt"
- "water heater installation"
- "electrician panel work"
- "service van driveway"
- "modern kitchen faucet chrome"

**Never:** grinning posed crews, hard-hat stock cliches, watermarked tool collages.

## Copy tone
Plain, second person, short sentences. State prices and what they include.

## Do
- Lead each service `intro` with the outcome (fixed, dry, working), then the method
- State emergency cover once, in `facts` and the utility bar, with the real hours
- Answer "repair or replace" and "what does it cost" in every service `faq`

## Don't
- Red emergency banners: the utility bar and one fact are enough
- Clip-art wrenches or emoji: `Icon.astro` only
- Claiming 24/7 cover, licences or response times the business does not have (`emergencyService: true` prints a 24-hour statement)
