# Design brief — Fitness (gyms, personal training, studios)

> **Wired in code:** `themePreset("fitness")` -> primary #17181b, accent #b4e21f | Big Shoulders Display + Hanken Grotesk | radius `sharp`, nav `overlay`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Voltage. High contrast, hard light, volt on near-black. The one niche where loud is right.

## Palette & accent discipline
Preset palette: near-black #17181b and volt #b4e21f on a light grey #f5f5f3. Volt is for the main action and small marks only. As a background or a large area it cheapens the page.

## Typography
Preset fonts: **Big Shoulders Display** for headings (weight 800) and **Hanken Grotesk** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero with the header set inside the photograph (overlay nav, solid on scroll): one gritty training moment under a large condensed `h1`.
- `hero.title`: "Gym in <city>" or "Personal training in <city>". `hero.text`: a hard fact, such as the opening hours or the year opened.
- Main action (`business.cta`): "Start a free trial" only when the trial is free, otherwise "Book a session". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for trials and sessions.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a gym the weight goes on the programme pages and on real prices and times.

## Signature sections (put the real content here)
1. Programmes as services: each `intro` says who it is for, session length, intensity and who coaches it. `priceFrom` is the real membership or session price.
2. Class times: there is no timetable component. State the times in each programme's `intro` and keep them current, or build a table component fed from the config.
3. `gallery` of the floor and the kit. `beforeAfter` only with the member's written consent.
4. `facts` and `commitments`: opening hours, contract and cancellation terms, coach qualifications. Real ones.

## Imagery direction
Chalk dust, barbell knurling in macro, hard gym light, mid-rep effort, dark backgrounds.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "barbell gym dark dramatic"
- "athlete training chalk dust"
- "kettlebell closeup gym floor"
- "personal trainer coaching session"
- "gym interior moody light"
- "running stairs outdoor dawn"

**Never:** mirror selfies, stock high-fives, neon-sign cliches.

## Copy tone
Imperative, rhythmic, short. A coach's voice: demanding but on your side.

## Do
- Keep the preset dark: photo hero, brand band, sharp corners
- Print the real prices and the contract terms
- One decisive hero photograph of the actual gym

## Don't
- Transformation promises ("lose 10 kg in 30 days") or body-shaming angles
- Invented member counts, or before and after photographs without consent
- Volt backgrounds or large volt areas
