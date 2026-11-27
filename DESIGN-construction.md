# Design brief — Construction (builders, renovation, excavation)

> **Wired in code:** `themePreset("construction")` -> primary #2a2724, accent #e2591a | Bricolage Grotesque + Hanken Grotesk | radius `sharp`, nav `solid`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Solid, organised, proud of the dirt. Strong grids, safety-orange punctuation, steel in low sun.

## Palette & accent discipline
Preset palette: concrete #2a2724 and safety orange #e2591a on a warm paper #f5f3ef. Orange is for the main action and small marks (the step numbers). Concrete does the heavy lifting.

## Typography
Preset fonts: **Bricolage Grotesque** for headings (weight 700) and **Hanken Grotesk** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: one photograph of the client's own site or finished project. Solid header with the utility bar.
- `hero.title`: "Builders in <city>" or "Home renovation in <city>". `hero.text`: a hard fact, such as the year founded or the licence.
- Main action (`business.cta`): "Request a quote". Second action: the phone number.
- Every estimate button opens the form dialog; the same form closes each page and sits on the contact page.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a builder the weight goes on photographs of finished work and on the scope, timeline and cost drivers of each service.

## Signature sections (put the real content here)
1. `gallery` on each service: six or more photographs of completed projects, all the client's own. This is the proof.
2. Service `intro`: scope, typical timeline, and what drives the cost, in that order.
3. `facts` and the about page: year founded, licence, insurance. Project counts only when the client has counted them.
4. `commitments`: site safety, a written schedule, payment stages, cleanup. Case studies go in blog posts with the area, dates and scope.

## Imagery direction
Sites in low sun, steel and concrete texture, drone top-downs, crews in PPE mid-task.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "construction site golden hour crane"
- "concrete pouring closeup"
- "steel structure beams sky"
- "excavator earthworks aerial"
- "construction worker welding sparks"
- "architectural framing timber site"

**Never:** hard-hat boardroom stock, pristine gloves that never worked, another builder's project.

## Copy tone
Foreman-direct. Scope, timeline, budget, in that order.

## Do
- Let the gallery carry the proof: real projects, wide photographs
- State the cost variables honestly in `intro` and `faq`; a quote starts with them
- Keep the weight of the preset: dark band, sharp corners, heavy display face

## Don't
- Yellow-and-black hazard stripes as decoration
- "Quality is our priority" filler: show the work
- Certifications, insurance cover or project counts that cannot be documented, or renders shown as completed work
