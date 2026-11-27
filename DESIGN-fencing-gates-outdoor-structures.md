# Design brief — Fencing, gates and outdoor structures

> **Wired in code:** `themePreset("landscaping")` -> primary #1d5234, accent #cf8414 | Bitter + Figtree | radius `soft`, nav `solid`, hero `photo`.
> The `landscaping` preset is shared with lawn, tree and garden trades. No override is needed for fencing.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Straight lines, tidy yards, plain honesty. The most geometric of the outdoor trades.

## Palette & accent discipline
Preset palette: forest green #1d5234 and harvest ochre #cf8414 on paper #f5f6ee. Ochre is for the main action and small marks; green carries the outdoor trust.

## Typography
Preset fonts: **Bitter** for headings (weight 650) and **Figtree** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: one clean fence line photographed at an angle. Solid header with the utility bar.
- `hero.title`: "Fencing contractors in <city>". `hero.text`: a hard fact, such as the year founded or the workmanship warranty.
- Main action (`business.cta`): "Get a fence quote". Second action: the phone number.
- Every estimate button opens the form dialog; the same form closes each page and sits on the contact page.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For fencing the weight goes on the materials, the photographs of finished runs and the local rules.

## Signature sections (put the real content here)
1. Materials as services or sub-services (timber, metal, composite): each `intro` or `body` gives lifespan, upkeep and the cost per metre or foot when the client states it.
2. `gallery` per material, with wide photographs. Buyers choose by look. `beforeAfter` for replacement jobs.
3. `faq` on boundaries, permits, height limits and neighbours, with local rules in location `knowledge`. Say who to check with; do not give legal advice.
4. `commitments`: the workmanship warranty in plain terms, post depth and fixings, cleanup.

## Imagery direction
Fence lines at a perspective angle, gate hardware close-ups, fresh posts and levels, finished yards.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "wooden fence backyard perspective"
- "modern metal gate detail"
- "fence post installation level"
- "composite fence panels closeup"
- "garden pergola timber"
- "white picket fence house"

**Never:** warped DIY failures, catalogue renders, lumberyard stock.

## Copy tone
Measured, material-literate, plain about costs per metre or foot.

## Do
- Lead each material page with the facts a buyer compares: cost, lifespan, upkeep
- Name the towns: fencing is a short-distance trade, and the location pages matter
- Use wide photographs: fences need width

## Don't
- Green as wallpaper: it is structure
- Skipping the permit and boundary questions in `faq`
- Warranty terms or lifespans the client has not put in writing
