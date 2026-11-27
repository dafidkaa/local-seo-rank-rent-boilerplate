# Design brief — Medical and clinics (dental, physio, GP, medical aesthetics)

> **Wired in code:** `themePreset("medical")` -> primary #0e5e5a, accent #0c7d74 | Figtree (display and body) | radius `soft`, nav `solid`, hero `split`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Calm, clinical but warm, trustworthy. The visual equivalent of a quiet waiting room with good light.

## Palette & accent discipline
Preset palette: deep teal #0e5e5a with a second teal #0c7d74 as the accent, on a cool paper #f3f8f7. The main action reads as part of the palette, not as an alarm. Generous whitespace is part of the brand.

## Typography
Preset font: **Figtree** for headings (weight 650) and for body text. It is downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the light page ground, one calm clinic photograph beside it. Solid header with the utility bar (hours, phone).
- `hero.title`: "Dentists in <city>" or "Physiotherapy clinic in <city>". `hero.text`: a hard fact, such as the year opened or the registration body.
- Main action (`business.cta`): "Book an appointment". Second action: the phone number.
- Shared wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) ships worded for estimates and call-outs. Reword it for appointments.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a clinic the weight goes on the process steps (what a first appointment involves) and on each treatment's `intro` and `faq`.

## Signature sections (put the real content here)
1. `facts` row: year opened, registration body and number, insurers or schemes accepted. Real data only.
2. Process steps rewritten as a first appointment: arrival, assessment, plan, follow-up. Knowing what happens lowers the threshold to book.
3. Treatment `intro` and `faq`: what it involves, how long it takes, recovery, cost and insurance. No promise of an outcome.
4. `gallery` of the clinic interior on the main treatment pages: four to six light, tidy photographs. There is no practitioner-profile component; build one from config data if the clinic needs profiles.

## Imagery direction
Bright clinic interiors, equipment detail, gentle consultation moments (hands, profiles). Natural light. Nothing graphic: no needles in skin, no open-mouth macro shots.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "modern dental clinic interior"
- "doctor patient consultation calm"
- "medical reception bright"
- "physiotherapy session professional"
- "clean treatment room minimal"
- "healthcare professional portrait natural"

**Never:** surgical gore, stock doctors with crossed arms, fake lab settings, stock people presented as the clinic's staff.

## Copy tone
Plain language, reassuring, never alarmist. Explain a procedure the way a good practitioner would.

## Do
- Say next to the form how enquiry details are handled, and ask for contact details and a preferred time, not symptoms
- Answer cost, insurance and pain questions directly in `faq`
- Set `business.schemaType` to the specific type (`Dentist`, `MedicalClinic`) and `licenseNumber` to the real registration

## Don't
- Outcome guarantees, cure claims or success rates of any kind
- Before and after photographs without the patient's written consent
- Fear-based "what happens if you wait" copy, or invented certifications and memberships
