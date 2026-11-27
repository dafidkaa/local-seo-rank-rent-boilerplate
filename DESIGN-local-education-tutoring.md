# Design brief — Local education and tutoring

> **Wired in code:** `themePreset("education")` -> primary #1b4f8f, accent #f2b01e | Lexend + Source Sans 3 | radius `round`, nav `solid`, hero `split`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Optimistic rigour. School-blue seriousness with a pencil-yellow mark: encouraging, not stiff.

## Palette & accent discipline
Preset palette: school blue #1b4f8f and pencil yellow #f2b01e on a cool paper #f5f7fb. Yellow is for the main action and small marks (the step numbers). Blue structures everything.

## Typography
Preset fonts: **Lexend** for headings (weight 600) and **Source Sans 3** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Split hero: copy on the light ground beside one photograph of one-to-one teaching. Solid header with the utility bar.
- `hero.title`: "Maths tutors in <city>". `hero.text`: a hard fact, such as the year founded or the levels taught.
- Main action (`business.cta`): "Book a free assessment" when it is free, otherwise "Book an assessment". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for assessments and lessons.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a tutoring business the weight goes on the subject pages and on the method, told through the process steps.

## Signature sections (put the real content here)
1. Subjects and levels as services and sub-services: each `intro` names the syllabus or exam board, the session format and the group size.
2. Process steps rewritten as the method: assessment, plan, sessions, review.
3. `facts`: year founded, tutors' qualifications, background checks. Results only from real cohorts, with the year and the cohort size stated.
4. `faq`: pricing, scheduling, progress reports, cancellations. There is no tutor-profile component; build one from config data if needed.

## Imagery direction
Focused study moments, notebooks and annotation close-ups, bright tidy desks, one-to-one tutoring across a table.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "student studying focused desk"
- "tutor explaining one on one"
- "notebook math notes closeup"
- "bright study room minimal"
- "teenager laptop learning home"
- "stack of books warm light"

**Never:** staged classroom cheering, apple-on-desk cliches, stressed-child stock.

## Copy tone
Speaks to parents, respects the student. Concrete outcomes over promises.

## Do
- Keep the round corners: serious does not mean stiff
- Say what a parent receives after each term: the report, the review meeting
- Cover pricing, scheduling and progress reporting in `faq`

## Don't
- Guaranteeing grades or exam results
- Pass rates or grade improvements without the cohort and the year
- Walls of accreditation logos, or childish illustration packs
