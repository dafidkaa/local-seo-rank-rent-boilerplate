# Design brief — Prefab and modular homes

> **Wired in code:** `themePreset("real-estate")` -> primary #17402b, accent #b08a2e | Source Serif 4 + Instrument Sans | radius `sharp`, nav `overlay`, hero `photo`.
> No dedicated preset. Closest: `real-estate` (sharp corners, overlay header on an architectural photograph). If the serif reads too traditional, override `fontDisplay: "Instrument Sans"` and `displayWeight: 600`. For a builder-led brand use `construction`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Architectural, precise, optimistic: engineering you can live in.

## Palette & accent discipline
Preset palette: bottle green #17402b and brass #b08a2e on paper #f6f5ee. Brass is for the main action and small marks. Let the architecture photography breathe.

## Typography
Preset fonts: **Source Serif 4** for headings (weight 500) and **Instrument Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero with the header set inside the photograph (overlay nav, solid on scroll): one exterior of a house the company has built.
- `hero.title`: "Prefab homes in <region>". `hero.text`: a hard fact, such as the year founded or the build time the company can document.
- Main action (`business.cta`): "Request a catalogue". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for catalogue requests and site consultations.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a prefab builder the weight goes on the model pages, the build timeline and what the price includes.

## Signature sections (put the real content here)
1. Models as services: floor area, bedrooms, energy class, and a `priceFrom` or the factors that set the price. A `gallery` per model.
2. Process steps rewritten as the build: design, factory, delivery, assembly, with real durations.
3. Cost factors in each `intro` and `faq`: foundation, transport, connections, permits. Say what the price includes and what it does not.
4. `facts`: year founded, certifications, homes delivered when counted. "Modular or traditional build" is a `faq` entry or a blog post.

## Imagery direction
Modern prefab exteriors, factory assembly, crane installation, minimal interiors with wood tones.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "modern prefab house exterior"
- "modular home construction crane"
- "timber frame factory production"
- "minimal scandinavian interior wood"
- "architect blueprint model"
- "container home modern design"

**Never:** trailer-park connotations, construction-site chaos, renders passed off as photographs.

## Copy tone
Spec-literate but warm. Talk timelines and energy bills, not buzzwords.

## Do
- Show price ranges or cost factors: modular buyers research hard
- Give the photographs wide margins: architecture needs air
- Say in the alt text when an image is a render

## Don't
- Renders shown as built homes
- Energy-saving figures without the calculation behind them
- A hero cluttered with badges: one line and the action
