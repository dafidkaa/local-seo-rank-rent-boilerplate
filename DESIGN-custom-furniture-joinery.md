# Design brief — Custom furniture and joinery

> **Wired in code:** `themePreset("luxury")` -> primary #1d1a17, accent #a9834a | Bodoni Moda + Jost | radius `sharp`, nav `overlay`, hero `photo`.
> No dedicated preset. Closest: `luxury` (ink, champagne, serif display, overlay header). No override is needed; replace the accent only when the workshop has its own colour.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Craft, provenance, patience. Wood grain in macro, dark backdrops, champagne marks: a portfolio first, a website second.

## Palette & accent discipline
Preset palette: ink #1d1a17 and champagne #a9834a on paper #f7f5f0. Champagne is for the main action and small marks (the numbered steps). Never a fill.

## Typography
Preset fonts: **Bodoni Moda** for headings (weight 500) and **Jost** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero with the header set inside the photograph (overlay nav, solid on scroll): one piece, well lit, under a serif `h1`.
- `hero.title`: "Bespoke furniture makers in <city>". `hero.text`: a hard fact, such as the year the workshop opened.
- Main action (`business.cta`): "Discuss a commission". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for commissions.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a workshop the weight goes on large photographs of finished pieces and on the materials.

## Signature sections (put the real content here)
1. `gallery` on every service: finished pieces photographed in real interiors, with alt text that names the timber and the finish.
2. Service `intro` per type of piece (kitchens, wardrobes, tables): timbers, joints, finishes. A sub-service `body` per timber or range.
3. Process steps rewritten as a commission: consultation, drawing, build, delivery, with the real lead times.
4. `commitments`: lead time, deposit terms, the guarantee on the joinery, where the timber comes from.

## Imagery direction
Joinery detail in macro, wood grain, hand tools, workshop window light, finished pieces in real interiors.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "woodworking joinery detail macro"
- "walnut wood grain texture"
- "craftsman workshop window light"
- "handmade furniture in interior"
- "chisel hand tool woodwork"
- "dovetail joint closeup"

**Never:** flat-pack looks, catalogue white-box shots, sawdust chaos, another maker's piece.

## Copy tone
First person plural, slow sentences, the vocabulary of the material. Price stated as what it buys.

## Do
- One idea per section and plenty of space around the photographs
- Photographs at 3:2 and at least 1600 pixels wide
- Keep the serif display face: it is the brand

## Don't
- Discounts, urgency or countdowns
- "Handmade" or "solid wood" for machine-cut or veneered parts
- A timber certification the workshop does not hold
