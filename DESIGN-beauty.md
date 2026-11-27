# Design brief — Beauty (salons, spas, aesthetics)

> **Wired in code:** `themePreset("beauty")` -> primary #7a2242, accent #b23a63 | Fraunces + DM Sans | radius `round`, nav `solid`, hero `split`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Sensorial, airy, editorial. Soft light, texture close-ups, unhurried pacing: a magazine spread that takes bookings.

## Palette & accent discipline
Preset palette: rosewood #7a2242 and rose #b23a63 on warm blush #fbf4f3. Rose is for the main action and small marks. Photography carries the colour; the interface stays quiet around it.

## Typography
Preset fonts: **Fraunces** for headings (weight 450) and **DM Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the blush ground beside one photograph of a treatment or of the room. Solid header. The round radius gives pill-shaped buttons.
- `hero.title`: "Hair salon in <city>" or "Day spa in <city>". `hero.text`: a hard fact, such as the year opened or the opening hours.
- Main action (`business.cta`): "Book an appointment". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for bookings.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a salon the weight goes on the treatment pages: the service list works as the treatment menu.

## Signature sections (put the real content here)
1. Treatments as services and sub-services: name, duration in `short`, real `priceFrom`. The sub-service list on each service page reads as a menu.
2. `gallery` on treatment pages: close-ups of the salon's own results, with the client's consent.
3. `commitments`: products used, patch-test policy, cancellation terms, hygiene. Specific enough to be held to.
4. `hero.image` and `brand.images.about`: the room itself, in soft natural light. Gift cards and packages are a service entry, not a banner.

## Imagery direction
Soft natural light, treatment close-ups, botanical, towel and stone textures, serene interiors. Editorial portraits are welcome here, with the model's consent.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "spa treatment ambience candles"
- "salon interior soft light"
- "facial treatment closeup serene"
- "botanical skincare flatlay"
- "massage stones towels texture"
- "elegant manicure detail"

**Never:** clinical white boxes, duck-face selfies, harsh flash photography.

## Copy tone
Second person, sensory verbs, short lines. Describe the feeling, list the facts.

## Do
- Keep the round radius: the pill buttons are part of the brand
- Give every treatment a real duration and a real price
- Answer patch tests, aftercare and how long results last in `faq`

## Don't
- Discount shouting ("50% OFF"): state prices calmly
- Retouched results, results from another salon, or before and after photographs without consent
- Medical claims for cosmetic treatments ("removes wrinkles permanently")
