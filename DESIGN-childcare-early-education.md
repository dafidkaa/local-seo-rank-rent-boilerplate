# Design brief — Childcare and early education

> **Wired in code:** `themePreset("education")` -> primary #1b4f8f, accent #f2b01e | Lexend + Source Sans 3 | radius `round`, nav `solid`, hero `split`.
> No dedicated preset. Closest: `education`. For a setting for under-fives, override `fontDisplay: "Nunito"`, `fontBody: "Nunito Sans"` and `displayWeight: 800` (the pair the `pet-care` preset uses) for a rounder face.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Sunlit, safe, gently playful. Calm colours and visible care, not cartoon chaos.

## Palette & accent discipline
Preset palette: school blue #1b4f8f and pencil yellow #f2b01e on a cool paper #f5f7fb. Yellow is for the main action and small marks. The round radius softens everything else.

## Typography
Preset fonts: **Lexend** for headings (weight 600) and **Source Sans 3** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the light ground beside a bright playroom or a craft-table close-up with no identifiable child. Solid header with the utility bar.
- `hero.title`: "Nursery in <city>" or "Preschool in <city>". `hero.text`: a hard fact, such as the ages taken or the opening hours.
- Main action (`business.cta`): "Schedule a visit". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for visits and enrolment.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a nursery the weight goes on the rooms and age groups, the daily routine and the safety facts.

## Signature sections (put the real content here)
1. Rooms or age groups as services: each `intro` gives the ages, the group size, the staff ratio and the day from drop-off to pickup.
2. Process steps rewritten as enrolment: visit, offer or waiting list, settling in, first day. Be honest about the waiting list.
3. `facts` and `commitments`: registration number (`licenseNumber`), staff ratios, door security, meals. Real and specific.
4. `gallery` of the rooms and the outdoor area, without children's faces. Sample menus and schedules go in the service `intro` or a blog post.

## Imagery direction
Bright playrooms, craft-table close-ups (hands, paint, blocks), outdoor play equipment, reading corners. Children's faces minimal or oblique: privacy first.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "kindergarten playroom bright"
- "children painting hands closeup"
- "wooden toys montessori shelf"
- "outdoor playground sunny"
- "reading corner kids books"
- "teacher helping child craft"

**Never:** identifiable children's faces, clip-art rainbows, chaotic mess.

## Copy tone
Parent-to-parent warmth with an administrator's precision: hours, ratios, menus.

## Do
- Show the real daily schedule and the real menu
- Keep the split hero and the light grounds: sunlit, not saturated
- State the inspection or registration status exactly as issued

## Don't
- A child's face without the parents' written consent, or stock children presented as the setting's own
- Vague safety claims: specifics or silence
- An inspection rating that is out of date, or comic fonts and primary-colour riots
