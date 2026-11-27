# Design brief — Automotive (repair, detailing, tyres)

> **Wired in code:** `themePreset("automotive")` -> primary #15191f, accent #d8281d | Saira + Public Sans | radius `sharp`, nav `solid`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Technical confidence, garage-floor honesty, some showmanship in the photography.

## Palette & accent discipline
Preset palette: asphalt #15191f and signal red #d8281d on a light grey #f4f4f2. Red is strictly for the main action and small marks. On asphalt it is loud; ration it.

## Typography
Preset fonts: **Saira** for headings (weight 700) and **Public Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: one low-key photograph (paint gloss or workshop light) under a bold `h1`. Solid header with the utility bar and the phone number.
- `hero.title`: "Car repair in <city>" or "Car detailing in <city>". `hero.text`: a hard fact, such as the year opened or the makes serviced.
- Main action (`business.cta`): "Get a quote". Second action: the phone number.
- Every estimate button opens the form dialog; the same form closes each page and sits on the contact page.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a workshop the weight goes on the service pages: what is included, what it costs and how long the car is away.

## Signature sections (put the real content here)
1. `beforeAfter` on detailing and paint-correction services: the shop's own cars, same angle, same light.
2. Packages as sub-services (wash, detail, correction), each `short` saying what is included, with a real `priceFrom` on the service.
3. `gallery` of the shop: bays, lifts, diagnostic equipment. Equipment proves capability.
4. `facts` and `commitments`: turnaround times, warranty on parts and labour, makes serviced. Name makes in text; no manufacturer logos.

## Imagery direction
Paint reflections in macro, beading water, engine bays, workshop light, wheel detail. Dark, glossy, high contrast.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "car paint polishing closeup"
- "water beads car hood macro"
- "mechanic workshop dramatic light"
- "engine bay detail clean"
- "alloy wheel closeup gloss"
- "car headlight restoration"

**Never:** showroom stock supercars (unless serviced), oily chaos, salesman handshakes.

## Copy tone
Fluent in the trade but readable. Name the processes (paint correction stages) plainly.

## Do
- Put real turnaround times in `commitments`
- Keep the preset's sharp radius and its Saira display face
- Name the equipment and products the shop uses

## Don't
- Red backgrounds: red is for the button
- Speed lines, checkered flags, or one car photograph repeated down the page
- "Authorised" or "approved" wording, or a manufacturer's logo, without the authorisation
