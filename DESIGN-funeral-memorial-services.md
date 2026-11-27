# Design brief — Funeral and memorial services

> **Wired in code:** `themePreset("funeral")` -> primary #333e4c, accent #8a691f | EB Garamond + Source Sans 3 | radius `soft`, nav `solid`, hero `split`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Dignity, calm, room to breathe. The design must never perform; it holds the door open.

## Palette & accent discipline
Preset palette: muted slate #333e4c and soft gold #8a691f on paper #f6f5f2. Gold is for the single main action and small marks. Nothing saturated.

## Typography
Preset fonts: **EB Garamond** for headings (weight 500) and **Source Sans 3** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the light ground beside one calm photograph (soft landscape or a light-filled room). Solid header with the utility bar and the phone number. The slowest, quietest page of all the presets.
- `hero.title`: "Funeral directors in <city>". `hero.text`: a hard fact, such as the year founded and when the phone is answered.
- Main action (`business.cta`): "Speak with us". Second action: the phone number. Use `ctaMode: "form_phone"`: calls dominate this trade.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) in gentle, plain language.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a funeral home the weight goes on two paths (a death has occurred; planning ahead), on plain costs and on what happens next.

## Signature sections (put the real content here)
1. The two paths as the first two main services: immediate need, and planning ahead. Each `intro` says what to do first.
2. Process steps rewritten gently: the first call, bringing the person into care, arrangements, the service.
3. Costs: a real `priceFrom` and plain answers in each service `faq`. Vague prices create anxiety.
4. Blog posts as practical guides: documents, registering a death, timelines. `gallery` of the rooms and gardens.

## Imagery direction
Soft window light, single flowers, candles, calm landscapes, peaceful rooms. Never a casket in close-up, never a grieving face.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "white lily single soft light"
- "candle flame calm dark"
- "peaceful garden path morning"
- "chapel interior light window"
- "white roses closeup gentle"
- "calm lake sunrise mist"

**Never:** cemeteries-at-dusk drama, hands-clasped stock grief, anything gothic.

## Copy tone
Short sentences, second person, no stacked euphemisms. Warmth without sentimentality.

## Do
- Keep the phone number prominent on every screen
- State costs plainly, including what is not included
- Keep every ground light: the split hero and the pale surfaces

## Don't
- Urgency language of any kind: "act now", "limited", "today only", countdowns
- Stock photographs of actors grieving, or upselling language
- `emergencyService: true` unless the phone is answered at any hour
