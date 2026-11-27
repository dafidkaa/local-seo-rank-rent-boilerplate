# Design brief — Swimming pool construction and care

> **Wired in code:** `themePreset("cleaning")` -> primary #0c5c8c, accent #0a7f96 | Plus Jakarta Sans + DM Sans | radius `round`, nav `solid`, hero `split`.
> No dedicated preset. Closest: `cleaning` (clear blue and aqua). Override `personality: { radius: "soft", nav: "solid", hero: "photo" }` so a full-bleed photograph of a finished pool leads. For a builder whose brand is not blue use `construction`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Turquoise calm with a construction backbone. Resort photography, contractor credibility.

## Palette & accent discipline
Preset palette: clear blue #0c5c8c and aqua #0a7f96 on a cool paper #f2f8fa. Aqua belongs to the water in the photographs; in the interface it is for the main action and small marks only.

## Typography
Preset fonts: **Plus Jakarta Sans** for headings (weight 700) and **DM Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
With the `hero: "photo"` override: one full-bleed photograph of a pool the client built, in low sun or at dusk with the lights on. Solid header with the utility bar.
- `hero.title`: "Pool builders in <city>". `hero.text`: a hard fact, such as the year founded or the licence.
- Main action (`business.cta`): "Get a build quote". Second action: the phone number.
- Reword `process.steps` in `src/i18n/<locale>.ts` for a build: design, excavation, shell, finish, filling.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a pool builder the weight goes on photographs of finished pools, the build timeline and the finishes.

## Signature sections (put the real content here)
1. Process steps rewritten as the build, with real durations in the service `intro`. Say what weather and permits do to the schedule.
2. `gallery`: finished pools, wide, all the client's own. `beforeAfter` for renovations.
3. Finishes as sub-services (tile, pebble, quartz), each `body` covering cost, lifespan and upkeep.
4. Maintenance plans as a service with a real `priceFrom`: the recurring work.

## Imagery direction
Water texture in macro, infinity edges, pools at dusk with lighting, construction-stage photographs.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "infinity pool sunset luxury"
- "pool water texture ripples"
- "backyard pool lighting dusk"
- "pool construction excavation"
- "pool tile mosaic underwater"
- "pool deck loungers modern"

**Never:** crowded public pools, inflatable-flamingo kitsch, oversaturated chlorine blue.

## Copy tone
The evening swim, then the specification. Describe the result, then the rebar.

## Do
- Show the build stages honestly
- Use wide photographs: pools need width
- State what the quote includes: excavation, electrics, landscaping, cover

## Don't
- Renders or another builder's pool presented as finished work
- Hiding the timeline realities
- Tiny gallery images
