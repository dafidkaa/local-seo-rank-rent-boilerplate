# Design brief — Pet care and veterinary

> **Wired in code:** `themePreset("pet-care")` -> primary #0f6a62, accent #f58a4b | Nunito + Nunito Sans | radius `round`, nav `solid`, hero `split`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Warm competence. Playful at the edges, clinical where it counts.

## Palette & accent discipline
Preset palette: teal #0f6a62 and coral #f58a4b on paper #f4f9f7. Coral is for the main action and small marks; teal holds the medical trust.

## Typography
Preset fonts: **Nunito** for headings (weight 800) and **Nunito Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the light ground beside one good animal portrait. Solid header with the utility bar. Pets are the one hero where a face always works.
- `hero.title`: "Veterinary clinic in <city>" or "Dog grooming in <city>". `hero.text`: a hard fact, such as the year opened or the opening hours.
- Main action (`business.cta`): "Book a visit". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for appointments.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a clinic or groomer the weight goes on the services by animal and need, and on clear out-of-hours information.

## Signature sections (put the real content here)
1. Services by animal or by need (dogs, cats, exotics; grooming, boarding, surgery), each with its own `intro` and a real `priceFrom`.
2. `gallery` of the facility: exam rooms, grooming stations, boarding areas.
3. `facts` and the utility bar: opening hours and the real out-of-hours arrangement. Say whether the clinic covers nights itself or refers to an emergency hospital.
4. `faq`: vaccinations, what to bring, costs, and end-of-life care, written with great gentleness. There is no team component; build one from config data if the practice needs profiles.

## Imagery direction
Candid pets (head tilts, paws in macro), gentle exam moments, grooming results, play areas.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "dog head tilt portrait studio"
- "veterinarian examining cat gentle"
- "puppy paws closeup"
- "dog grooming result fluffy"
- "cat relaxing clinic"
- "pets playing daycare"

**Never:** cone-of-shame sad pets, surgical scenes, stock people in white coats presented as the team.

## Copy tone
Talks to the human, winks at the pet. Medical facts in plain words.

## Do
- Keep the round radius and the coral button: that is the friendly layer
- Make emergency information findable in two seconds: utility bar, `facts`, contact page
- Use real photographs of the team with their animals in place of any stock

## Don't
- Paw-print wallpaper patterns
- Promising a treatment outcome, or mixing grooming-cute and surgery-serious in one section
- `emergencyService: true` unless the practice itself answers at any hour
