# Design brief — Legal (law firms, notaries, accountants)

> **Wired in code:** `themePreset("legal")` -> primary #1c232e, accent #a8632a | Newsreader + Public Sans | radius `sharp`, nav `overlay`, hero `photo`.
> Read **DESIGN-SYSTEM.md** first. It holds the rules every site follows (copy, layout, type,
> colour, motion, photographs). This brief adds the trade-specific layer.

## Positioning & feel
Measured authority. Serif headings, hairlines, no flash. The site equivalent of a firm handshake.

## Palette & accent discipline
Preset palette: ink #1c232e and bronze #a8632a on paper #f7f5f1. Bronze is for the single main action and small marks. Never a large bronze area.

## Typography
Preset fonts: **Newsreader** for headings (weight 500) and **Public Sans** for body text. Both are downloaded at build time and self-hosted.

## Navigation & hero
Photo hero with the header set inside the photograph (overlay nav, solid on scroll): one architectural or office photograph and a serif `h1`. The quietest hero of all the presets.
- `hero.title`: "Family lawyers in <city>". `hero.text`: a hard fact, such as the year founded or the bar the firm is admitted to.
- Main action (`business.cta`): "Schedule a consultation". Second action: the phone number.
- Reword the shared estimate wording in `src/i18n/<locale>.ts` (`cta.*`, `form.*`, `process.steps`) for consultations and engagements.

## Section rhythm
The templates fix the order: hero with the facts row, services, commitments, process, service area, reviews when real ones exist, FAQ, closing form. A section whose config field is empty is not rendered, so cut by leaving a field empty, not by editing a template. For a firm the weight goes on the practice-area pages and on the process steps, rewritten as how an engagement runs.

## Signature sections (put the real content here)
1. Practice areas as services: each `intro` says who the service is for, what the firm does and how fees are charged. `priceFrom` only for fixed fees the firm publishes.
2. Process steps as an engagement: first call, engagement letter, the work, review. Fee clarity builds trust.
3. `facts` and the about page: year founded, bar or registration number (`licenseNumber`), jurisdictions. Verifiable facts only; otherwise leave them out.
4. `faq`: fees, timelines, confidentiality, what to bring to a first meeting. There is no partner-profile component; build one from config data if the firm needs profiles.

## Imagery direction
Architecture, courthouse columns, wood-and-books office detail, the city at dusk. People sparingly and formally.

**Photograph search terms** (verify that every result shows the subject). Client photographs first; stock only as stand-ins.
- "law office interior wood"
- "courthouse columns architecture"
- "professional meeting documents"
- "city skyline dusk"
- "fountain pen signing document"
- "library bookshelves classic"

**Never:** gavels, scales of justice, handshake stock: the three cliches of the trade.

## Copy tone
Precise, unhurried, no superlatives. Write like counsel, not like marketing.

## Do
- Keep the preset's sharp corners and serif display face
- Name the courts and jurisdictions the firm practises in, in location `knowledge`
- Publish client reviews only where the local bar rules allow it, and exactly as written

## Don't
- "Best lawyer", "top-rated", "number one", or any ranking the firm cannot cite
- Win rates or past results presented as a promise of outcome
- Exclamation marks, or stock justice iconography
