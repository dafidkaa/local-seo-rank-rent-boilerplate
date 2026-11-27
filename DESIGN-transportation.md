# Design brief — Transportation (limo, shuttle, moving, courier)

> **Wired in code:** `themePreset("transportation")` -> primary #14306b, accent #f0c215 | Sora + Public Sans | radius `soft`, nav `solid`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Punctual, polished, certain of the road. Navy dependability with a taxi-yellow mark.

## Palette & accent discipline
Preset palette: deep navy #14306b and taxi yellow #f0c215 on a cool paper #f4f6fa. Yellow is for the main action and small marks; navy is the uniform.

## Typography
Preset fonts: **Sora** for headings (weight 650) and **Public Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: the client's own vehicle at a three-quarter angle. Solid header with the utility bar and the phone number.
- `hero.title`: "Airport transfers in <city>" or "Removals in <city>". `hero.text`: a hard fact, such as the year founded or the hours of operation.
- Main action (`business.cta`): "Get a quote". Second action: the phone number.
- Reword `process.steps` in `src/i18n/<locale>.ts` for a booking: quote, confirmation, pickup, arrival.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a transport business the weight goes on the vehicles or service types and on the coverage: towns, airports, journey times.

## Signature sections (put the real content here)
1. Vehicles or service types as services: capacity, luggage, what is included, and a real `priceFrom`.
2. Location pages as the coverage map: `knowledge` names the airports, stations and typical journey times from each town.
3. Process steps rewritten as a booking, with what the customer receives at each step.
4. `commitments`: licence and insurance, the waiting-time policy, fixed or metered prices, invoicing for company accounts.

## Imagery direction
Clean vehicles at a three-quarter angle, chauffeur detail (door, gloves), road landscapes at dawn, careful loading for movers.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "black sedan three quarter view"
- "chauffeur opening car door"
- "highway dawn long exposure"
- "moving boxes careful loading"
- "luxury van interior leather"
- "city street taxi motion"

**Never:** stretch-limo prom kitsch, traffic-jam misery, map-pin clip art, vehicles that are not in the fleet.

## Copy tone
Minute-accurate. Times, capacities, coverage: promise only what dispatch can keep.

## Do
- Name the towns and airports served
- State what the price includes: waiting time, tolls, luggage
- Photograph the actual fleet

## Don't
- On-time rates or ride counts nobody has measured
- Speedometer cliches, or yellow as a large background (the taxi-sign effect)
- Vague service areas
