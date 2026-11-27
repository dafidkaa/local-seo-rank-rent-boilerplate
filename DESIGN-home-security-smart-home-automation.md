# Design brief — Home security and smart home automation

> **Wired in code:** `themePreset("security")` -> primary #141a24, accent #1f6fe0 | Schibsted Grotesk (display and body) | radius `sharp`, nav `solid`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Precise, quietly technical, reassuring. The calm of a well-lit shop with a locksmith's credibility.

## Palette & accent discipline
Preset palette: graphite #141a24 and signal blue #1f6fe0 on a light grey #f4f5f7. Blue is for the main action and small marks. Graphite restraint everywhere else.

## Typography
Preset font: **Schibsted Grotesk** for headings (weight 700) and for body text. It is downloaded at build time and self-hosted.

## Navigation & hero
Photo hero: a house at night with warm windows, or a device close-up, under a calm `h1` about certainty, never fear. Solid header with the utility bar.
- `hero.title`: "Alarm installers in <city>" or "Smart home installers in <city>". `hero.text`: a hard fact, such as the installer licence or the year founded.
- Main action (`business.cta`): "Book a security assessment". Second action: the phone number.
- Reword `process.steps` in `src/i18n/<locale>.ts` for an installation: survey, quote, install, handover.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For an installer the weight goes on the system pages, where buyers compare components and monitoring.

## Signature sections (put the real content here)
1. Systems as services (alarms, CCTV, access control, smart home): each `intro` lists the components, exact compatibilities and what monitoring includes.
2. Self-monitoring against professional monitoring: explained in the service `faq` and in a sub-service `body` each. This is the buying decision.
3. Process steps rewritten as an installation, with realistic timing for each step.
4. `facts` and the about page: installer licence or accreditation number. Name a platform or brand only when the company supports it.

## Imagery direction
Device close-ups, the app on a phone in a hand, a doorbell camera at a door, warm-lit homes at night (safe, not scary).

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "smart doorbell camera closeup"
- "home security app phone hand"
- "modern house night warm windows"
- "security camera wall minimal"
- "smart home hub device desk"
- "keypad door lock modern"

**Never:** balaclava burglars, red alarm dramatics, server-room stock.

## Copy tone
Calm competence. Sell certainty and convenience; never sell fear.

## Do
- Give exact specifications and compatibilities: buyers compare hard
- Keep the preset's sharp radius and single typeface: precision is the language
- State what happens when an alarm triggers, step by step

## Don't
- Crime statistics as scare copy
- "Military-grade", "unhackable" or a guaranteed police response
- Logos of platforms the company does not support, or red anywhere near the palette
