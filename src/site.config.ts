/**
 * site.config.ts — the single source of truth for one site.
 *
 * Everything a visitor or a search engine reads as a fact about the business
 * comes from this file: name, phone, hours, services, locations, proof.
 * UI copy that is the same for every business lives in src/i18n/[locale].ts.
 *
 * BUILDING A NEW SITE
 *   1. Read DESIGN-SYSTEM.md, then the DESIGN-[niche].md brief for the trade.
 *   2. Fill `business` with real data. Leave a field empty rather than guess:
 *      empty fields are simply not rendered.
 *   3. Pick a theme preset in `brand` and point `images` at real photographs.
 *   4. Replace `mainServices` / `secondaryCategories`, giving every service its
 *      own `intro` and `faq` so no two pages say the same thing.
 *   5. Replace `locations`, writing `knowledge` from what is true of each town.
 *   6. Run `npm run dev` to preview and `npm run build` to verify.
 *
 * DEMO NICHE: residential plumbing in Austin, Texas. The demo business and
 * its numbers are fictional; replace every value before going live.
 */

import { themePreset } from "./lib/themes";
import type {
  BlogCategoryOf,
  CtaMode,
  CommitmentOf,
  FactOf,
  FaqItemOf,
  HeroOf,
  LocaleConfigOf,
  Localized,
  LocationItem as LocationItemBase,
  ReviewsConfig,
  ServiceItemOf
} from "./lib/config-types";

// To add a locale: add its code here, add it to `locales`, create src/i18n/[code].ts.
export type Locale = "en" | "hr";

export type LocaleConfig = LocaleConfigOf<Locale>;
export type LocalizedText = Localized<Locale>;
export type ServiceItem = ServiceItemOf<Locale>;
export type LocationItem = LocationItemBase;
export type Hero = HeroOf<Locale>;
export type Fact = FactOf<Locale>;
export type BlogCategory = BlogCategoryOf<Locale>;
export type Commitment = CommitmentOf<Locale>;
export type FaqItem = FaqItemOf<Locale>;
/** @deprecated the homepage has one static hero; use `Hero`. */
export type HeroSlide = Hero;

export const siteConfig = {

  /** Production origin. The SITE_URL environment variable overrides it at build time. */
  siteUrl:         "https://example.com",
  defaultLocale:   "en" as Locale,
  legalLastUpdated:"2026-01-15",

  locales: [
    { code: "en", label: "English",  path: "/en", connector: "in", htmlLang: "en-US" },
    { code: "hr", label: "Hrvatski", path: "/hr", connector: "u",  htmlLang: "hr" }
  ] satisfies LocaleConfig[],

  // ── Business Data ─────────────────────────────────────────────────────────
  business: {
    name:          "Austin Pro Plumbing",
    legalName:     "Austin Pro Plumbing LLC",
    foundedYear:   "2012",
    primaryService: {
      en: "Plumbing",
      hr: "Vodoinstalaterske usluge"
    },
    /** The person doing the work, plural: used in headings like "Plumbers in Austin". */
    tradeNoun: {
      en: "Plumbers",
      hr: "Vodoinstalateri"
    },
    /**
     * schema.org LocalBusiness subtype — use the most specific one that fits
     * (Plumber, Electrician, HVACBusiness, RoofingContractor, Dentist, LegalService,
     * AutoRepair, HairSalon, RealEstateAgent, MovingCompany, Locksmith,
     * GeneralContractor, HousePainter, VeterinaryCare …). "LocalBusiness" if none fits.
     */
    schemaType:    "Plumber",
    primaryGbpCategory:    "Plumber",
    secondaryGbpCategories:[
      "Drainage service",
      "Water heater repair service",
      "Pipe repair service",
      "Emergency plumber",
      "Sewer repair service"
    ],
    city:          "Austin",
    region:        "Texas",
    regionCode:    "TX",
    country:       "US",
    serviceArea:   "Austin Metro",
    /**
     * Street address and postcode exactly as on the Google Business Profile.
     * A service-area business that hides its address there leaves both empty.
     */
    streetAddress: "",
    postalCode:    "",
    /** Coordinates of the premises, or of the town centre for a service-area business. */
    geo:           { lat: 30.26715, lng: -97.74306 },
    phone:         "+1 (512) 555-0192",
    email:         "hello@austinproplumbing.com",
    /** "$" to "$$$$", or a real range such as "$150–$4,000". Empty to omit. */
    priceRange:    "$$",
    /** Trade licence or registration as issued. Shown as a fact when present. */
    licenseNumber: "",
    /** Public profile URLs (Google Business Profile, Facebook, Yelp, BBB …). */
    sameAs:        [] as string[],
    /**
     * Which contact actions appear in the hero, header and footer.
     * "form_phone" | "form_email" | "form_phone_email" | "phone_only" | "email_only"
     */
    ctaMode:       "form_phone" as CtaMode,
    /** Opening hours per weekday as "HH:MM-HH:MM" (24h), or "closed". */
    hours: {
      Monday:    "07:00-18:00",
      Tuesday:   "07:00-18:00",
      Wednesday: "07:00-18:00",
      Thursday:  "07:00-18:00",
      Friday:    "07:00-18:00",
      Saturday:  "08:00-16:00",
      Sunday:    "closed"
    },
    /** True when urgent calls are answered outside opening hours. */
    emergencyService: true,
    description: {
      en: "Austin Pro Plumbing is a licensed plumbing company serving homes and businesses across the Austin metro area since 2012: drain cleaning, water heaters, leak detection and repair, with a written price before any work starts.",
      hr: "Austin Pro Plumbing je licencirana vodoinstalaterska tvrtka koja od 2012. radi za kućanstva i tvrtke na širem području Austina: čišćenje odvoda, bojleri, otkrivanje i popravak curenja, uz pisanu cijenu prije početka radova."
    },
    cta: {
      en: "Get a free estimate",
      hr: "Zatražite besplatnu procjenu"
    }
  },

  // ── Brand / Visual Identity ───────────────────────────────────────────────
  // Spread a niche preset from src/lib/themes.ts (home-services, medical, legal,
  // beauty, real-estate, automotive, construction, cleaning, landscaping,
  // pet-care, fitness, education, transportation, security, events, funeral,
  // luxury), then override single values when the client has its own colours.
  brand: {
    ...themePreset("home-services"),

    logoText:      "Austin Pro Plumbing",
    /** Lucide-style icon name from src/components/Icon.astro used as the mark. */
    logoIcon:      "wrench",

    /**
     * Photographs. Either a path inside src/assets/ ("demo/hero.jpg") or a full
     * https:// URL. Local files and Unsplash/Wikimedia URLs are resized and
     * re-encoded to AVIF/WebP at build time and served from this site.
     * Use the client's own photographs wherever they exist.
     */
    images: {
      hero:    "demo/soldering-copper-pipe.jpg",
      about:   "demo/pipe-wrenches.jpg",
      work:    "demo/plumber-under-kitchen-sink.jpg",
      area:    "demo/austin-skyline.jpg",
      cta:     "demo/pipe-wrenches.jpg",
      og:      "demo/plumber-under-kitchen-sink.jpg"
    },
    /** One short credit line for the footer when stock or licensed photographs are used. */
    imageCredit: "Photographs via Wikimedia Commons"
  },

  // ── Homepage hero ─────────────────────────────────────────────────────────
  hero: {
    image:    "demo/soldering-copper-pipe.jpg",
    imageAlt: {
      en: "A propane torch soldering a joint on a copper water pipe",
      hr: "Plamenik lemi spoj na bakrenoj vodovodnoj cijevi"
    },
    title: {
      en: "Plumbers in Austin, Texas",
      hr: "Vodoinstalateri u Austinu, Texas"
    },
    text: {
      en: "Licensed plumbers serving the Austin metro area since 2012. Drain cleaning, water heaters and leak repair, with a written price before work starts.",
      hr: "Licencirani vodoinstalateri na širem području Austina od 2012. Čišćenje odvoda, bojleri i popravak curenja, uz pisanu cijenu prije početka radova."
    }
  } satisfies Hero,

  // ── Facts ─────────────────────────────────────────────────────────────────
  // Short, checkable facts shown as a row under the hero and on inner pages.
  // Only list what the business can prove. An empty array hides the row.
  facts: [
    { value: "2012",  label: { en: "Serving Austin since",      hr: "U Austinu od" } },
    { value: "9",     label: { en: "Towns in our service area", hr: "Gradova u području rada" } },
    { value: "24/7",  label: { en: "Emergency call-outs",       hr: "Hitne intervencije" } },
    { value: "1 yr",  label: { en: "Warranty on labour",        hr: "Jamstvo na rad" } }
  ] satisfies Fact[],

  // ── How the business works ────────────────────────────────────────────────
  // Three to five promises the business actually keeps, each one specific
  // enough that a customer could hold you to it. These are the business's own
  // claims: write only what is true of it.
  commitments: [
    {
      title: { en: "The price is written down first", hr: "Cijena je unaprijed napisana" },
      text:  { en: "After looking at the job we send the price by text or email. Work starts when you say yes, and the invoice matches that number.", hr: "Nakon pregleda posla cijenu šaljemo porukom ili e-poštom. Radovi počinju kad potvrdite, a račun odgovara toj cijeni." }
    },
    {
      title: { en: "A two-hour arrival window", hr: "Dolazak unutar dva sata" },
      text:  { en: "You get a two-hour window and a call when the plumber is on the way, so you are not kept waiting at home all day.", hr: "Dobivate termin od dva sata i poziv kad majstor krene, tako da ne čekate cijeli dan kod kuće." }
    },
    {
      title: { en: "One year of warranty on labour", hr: "Godinu dana jamstva na rad" },
      text:  { en: "If a repair we made fails within twelve months, we come back and fix it at no charge. Parts carry the manufacturer's warranty.", hr: "Ako popravak koji smo izveli zakaže unutar dvanaest mjeseci, vraćamo se i popravljamo bez naknade. Za dijelove vrijedi jamstvo proizvođača." }
    },
    {
      title: { en: "The work area left clean", hr: "Čisto mjesto rada" },
      text:  { en: "Floors are covered before work starts and old parts, packaging and water are taken away when it ends.", hr: "Podove prekrivamo prije početka, a stare dijelove, ambalažu i vodu odnosimo po završetku." }
    }
  ] satisfies Commitment[],

  // ── Homepage questions ────────────────────────────────────────────────────
  // Real questions customers ask, answered with this business's real answers.
  // Shown on the homepage and the FAQ page, and marked up as FAQPage.
  faq: [
    {
      question: { en: "How fast can a plumber get to me?", hr: "Koliko brzo vodoinstalater može doći?" },
      answer:   { en: "For burst pipes and active leaks we send the nearest plumber straight away, at any hour. Everything else is booked into a two-hour window, usually the same or the next working day.", hr: "Kod puknutih cijevi i aktivnog curenja odmah šaljemo najbližeg majstora, u bilo koje doba. Sve ostalo dogovaramo u terminu od dva sata, obično isti ili sljedeći radni dan." }
    },
    {
      question: { en: "Do you charge for an estimate?", hr: "Naplaćujete li procjenu?" },
      answer:   { en: "No. Looking at the job and writing the price is free. You pay only for work you approve.", hr: "Ne. Pregled posla i pisana cijena su besplatni. Plaćate samo radove koje odobrite." }
    },
    {
      question: { en: "Which towns do you cover?", hr: "Koja mjesta pokrivate?" },
      answer:   { en: "Austin, Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Lakeway, Bee Cave and Buda.", hr: "Austin, Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Lakeway, Bee Cave i Buda." }
    },
    {
      question: { en: "What should I do while I wait for an emergency call-out?", hr: "Što učiniti dok čekam hitnu intervenciju?" },
      answer:   { en: "Close the main water valve, usually near the meter or where the supply enters the house, and switch off the water heater. Move anything valuable away from the water and take photos for your insurer.", hr: "Zatvorite glavni ventil, obično kod vodomjera ili na ulazu vode u kuću, i isključite bojler. Maknite vrijedne stvari od vode i fotografirajte štetu za osiguranje." }
    }
  ] satisfies FaqItem[],

  // ── Reviews ───────────────────────────────────────────────────────────────
  // Real, published reviews only, copied word for word from their source.
  // While `items` is empty nothing about reviews or ratings is rendered and no
  // rating markup is emitted. Never invent a review, a rating or a count.
  reviews: {
    source:     "Google",
    profileUrl: "",
    rating:     null,
    count:      null,
    items:      []
  } as ReviewsConfig,

  // ── Analytics & Integrations ──────────────────────────────────────────────
  integrations: {
    gtmId:                   "",
    ga4MeasurementId:        "",
    clarityProjectId:        "",
    /** Google Ads conversion send_to value, e.g. "AW-123456789/AbCdEfGhIj". */
    googleAdsConversionId:   "",
    metaPixelId:             "",
    calendlyUrl:             "",
    /**
     * Lead delivery, in priority order:
     *   1. crmWebhookUrl  — POST JSON to your CRM, Zapier, Make or n8n endpoint
     *   2. formsubmitEmail — formsubmit.co AJAX to this inbox (confirm the
     *      one-time activation email before leads flow)
     *   3. neither set    — the form opens the visitor's mail app addressed to
     *      business.email; the site never claims a request was sent when it was not.
     */
    crmWebhookUrl:           "",
    formsubmitEmail:         "",
    reviewWidgetEmbedHtml:   "",
    googleMapEmbedUrl:       "",
    /** Site verification tokens (the content="" value of each meta tag). */
    googleSiteVerification:  "",
    bingSiteVerification:    "",
    /** Ask for consent before loading analytics. Required in the EU/UK. */
    requireCookieConsent:    false
  },

  // ── AI & agents ───────────────────────────────────────────────────────────
  // Content-Signal values written to robots.txt (contentsignals.org).
  // search: listing in search results · aiInput: quoting in AI answers
  // (AI Overviews, ChatGPT, Perplexity) · aiTrain: use as model training data.
  ai: {
    search:  true,
    aiInput: true,
    aiTrain: false
  },

  // ── Service Areas / Locations ─────────────────────────────────────────────
  locations: [
    {
      id:     "austin",
      name:   "Austin",
      region: "Texas",
      detail: "Central Austin neighborhoods, historic homes, and busy commercial corridors — all with unique plumbing challenges.",
      knowledge: "Austin is the state capital of Texas and home to over 1 million residents. The city features a mix of historic bungalows in neighborhoods like Hyde Park and Bouldin Creek, mid-century homes in South Austin, and modern high-rises downtown. Older properties often have cast-iron or galvanized steel pipes that require specialized care.",
      attractions: ["Texas State Capitol", "Sixth Street Entertainment District", "Barton Springs Pool", "South Congress Avenue"],
      mapEmbedQuery: "Austin, Texas"
    },
    {
      id:     "round-rock",
      name:   "Round Rock",
      region: "Texas",
      detail: "Fast-growing residential subdivisions and business parks north of Austin.",
      knowledge: "Round Rock is one of the fastest-growing cities in the United States, located just 20 miles north of Austin. The city is known for its master-planned communities, top-rated schools, and the Dell Technologies campus. Newer construction dominates, but the city also has a historic downtown district with older commercial properties.",
      attractions: ["Dell Diamond (Round Rock Express baseball)", "Old Settlers Park", "Round Rock Premium Outlets", "Brushy Creek Regional Trail"],
      mapEmbedQuery: "Round Rock, Texas"
    },
    {
      id:     "cedar-park",
      name:   "Cedar Park",
      region: "Texas",
      detail: "Family homes, local shops, and suburban plumbing service requests.",
      knowledge: "Cedar Park is a suburban city northwest of Austin known for its family-friendly neighborhoods, strong school district, and rapidly expanding commercial corridor along US-183. The city has seen explosive growth over the past decade, with many homes built in the 2000s and 2010s now reaching the age where plumbing maintenance becomes important.",
      attractions: ["H-E-B Center at Cedar Park (AHL hockey arena)", "Brushy Creek Lake Park", "Twin Lakes Park", "Cedar Park Town Center"],
      mapEmbedQuery: "Cedar Park, Texas"
    },
    {
      id:     "georgetown",
      name:   "Georgetown",
      region: "Texas",
      detail: "Historic properties, newer developments, and planned communities with diverse plumbing needs.",
      knowledge: "Georgetown is known as the 'Most Beautiful Town Square in Texas' and sits at the northern edge of the Austin metro. The city blends a charming Victorian-era downtown with large master-planned communities like Sun City Georgetown, one of the largest active-adult communities in the country. This mix of historic and modern properties creates diverse service needs.",
      attractions: ["Georgetown Town Square", "Inner Space Cavern", "Blue Hole Regional Park", "Lake Georgetown"],
      mapEmbedQuery: "Georgetown, Texas"
    },
    {
      id:     "pflugerville",
      name:   "Pflugerville",
      region: "Texas",
      detail: "Residential neighborhoods, rental homes, and small-business properties.",
      knowledge: "Pflugerville is a suburban city northeast of Austin that has grown significantly due to its proximity to major tech employers and relatively affordable housing. The city is predominantly residential, with a large number of rental properties and single-family homes built in the 1990s and 2000s.",
      attractions: ["Lake Pflugerville", "Pflugerville Community Library", "Stone Hill Town Center", "Typhoon Texas Waterpark"],
      mapEmbedQuery: "Pflugerville, Texas"
    },
    {
      id:     "leander",
      name:   "Leander",
      region: "Texas",
      detail: "Rapidly expanding communities where reliable same-day scheduling matters.",
      knowledge: "Leander is one of the fastest-growing cities in Texas, located northwest of Austin along the MetroRail corridor. The city has transformed from a small rural community into a major suburban hub, with thousands of new homes built each year. Crystal Falls, Travisso, and Bryson are among the most well-known master-planned communities in the area.",
      attractions: ["Crystal Falls Golf Club", "Leander MetroRail Station", "Devine Lake Park", "Leander Activity Center"],
      mapEmbedQuery: "Leander, Texas"
    },
    {
      id:     "lakeway",
      name:   "Lakeway",
      region: "Texas",
      detail: "Lake-area homes and premium service expectations.",
      knowledge: "Lakeway is an affluent community on the shores of Lake Travis, west of Austin. The area is known for its luxury homes, golf courses, and waterfront properties. Many residences are built on rocky terrain, which presents unique challenges for plumbing installations and repairs. Homeowners in Lakeway typically expect premium service and fast response times.",
      attractions: ["Lake Travis", "Lakeway Resort and Spa", "Rough Hollow Yacht Club", "Lakeway City Park"],
      mapEmbedQuery: "Lakeway, Texas"
    },
    {
      id:     "bee-cave",
      name:   "Bee Cave",
      region: "Texas",
      detail: "Residential and retail plumbing service calls west of Austin.",
      knowledge: "Bee Cave is a small city in the Texas Hill Country west of Austin, known for its upscale retail, luxury residential developments, and proximity to Lake Travis. The Hill Country terrain means many properties are built on limestone, which can complicate underground plumbing work. The Shops at the Galleria is a major commercial hub in the area.",
      attractions: ["The Shops at the Galleria", "Hamilton Pool Preserve (nearby)", "Barton Creek Greenbelt access", "Lake Travis Zipline Adventures"],
      mapEmbedQuery: "Bee Cave, Texas"
    },
    {
      id:     "buda",
      name:   "Buda",
      region: "Texas",
      detail: "Homes and local businesses south of the city.",
      knowledge: "Buda is a rapidly growing city south of Austin along the I-35 corridor. Once a quiet small town, Buda has become a popular destination for Austin commuters seeking more affordable housing. The city has a charming historic downtown and a growing number of master-planned communities. Many older homes in the area have aging plumbing infrastructure.",
      attractions: ["Buda City Park", "Garlic Festival (annual)", "Cabela's Buda", "Sunfield Community Park"],
      mapEmbedQuery: "Buda, Texas"
    }
  ],

  // ── Main Services (top-level service pages + subservice children) ─────────
  mainServices: [
    {
      id:    "drain-cleaning",
      title: { en: "Drain Cleaning", hr: "Čišćenje odvoda" },
      short: { en: "Fast, effective drain cleaning for clogged sinks, showers, toilets, and main sewer lines.", hr: "Brzo i učinkovito čišćenje začepljenih odvoda za sudopere, tuševe, WC-e i glavne kanalizacijske vodove." },
      image: "demo/sink-basin-disposal.jpg",
      intro: {
        en: "Most blocked drains in Austin homes come from three things: grease in kitchen lines, hair and soap in bathroom traps, and tree roots in older clay sewer laterals. We clear the blockage with a cable machine or a hydro-jetter, then run a camera through the line when the clog keeps coming back, so you see the cause before deciding on a repair.",
        hr: "Većina začepljenih odvoda u kućama nastaje iz tri razloga: masnoća u kuhinjskim cijevima, dlake i sapun u kupaonskim sifonima te korijenje u starijim glinenim kanalizacijskim priključcima. Začepljenje uklanjamo strojem sa sajlom ili visokotlačnim ispiranjem, a kod ponavljanja kroz cijev provlačimo kameru da prije popravka vidite uzrok."
      },
      priceFrom: { en: "from $149 for a single fixture", hr: "od 149 USD za jedan odvod" },
      faq: [
        {
          question: { en: "Is chemical drain cleaner safe to use first?", hr: "Je li sigurno prvo upotrijebiti kemijsko sredstvo za odvode?" },
          answer:   { en: "We advise against it. Caustic cleaners rarely clear a solid clog, can damage older pipes, and leave a line full of chemicals that the plumber then has to work in. A plunger or a hand snake is the safer first try.", hr: "Ne preporučujemo. Kaustična sredstva rijetko uklone čvrsto začepljenje, mogu oštetiti starije cijevi i ostavljaju cijev punu kemikalija u kojoj majstor zatim mora raditi. Sigurniji prvi pokušaj su gumeni zvon ili ručna sajla." }
        },
        {
          question: { en: "When does a clog need a camera inspection?", hr: "Kada je za začepljenje potrebna inspekcija kamerom?" },
          answer:   { en: "When the same drain blocks again within a few months, when several fixtures back up at once, or when sewage comes up in the lowest drain of the house. Those point to the main line, not a single trap.", hr: "Kada se isti odvod ponovno začepi unutar nekoliko mjeseci, kada se više odvoda začepi istodobno ili kada kanalizacija izbija na najnižem odvodu u kući. To upućuje na glavni vod, a ne na pojedini sifon." }
        }
      ],
      children: [
        {
          id:    "kitchen-drain-cleaning",
          title: { en: "Kitchen Drain Cleaning", hr: "Čišćenje kuhinjskog odvoda" },
          short: { en: "Grease, food buildup, and soap scum cleared fast from kitchen sink drains.", hr: "Brzo uklanjanje masnoće, ostataka hrane i sapunskog taloga iz kuhinjskih odvoda." },
          body: {
            en: "A kitchen drain blocks slowly. Fat poured down warm sets hard a few feet along the pipe, catches coffee grounds and rice, and narrows the line until the sink stands full.\n\nWe cable the line from the cleanout or through the trap, flush it with hot water, and check that the dishwasher branch and the disposal drain freely before leaving. Where the pipe is coated end to end, hydro-jetting scours the wall of the pipe instead of punching a hole through the clog.",
            hr: "Kuhinjski odvod začepljuje se polako. Masnoća izlivena topla stvrdne se metar-dva niz cijev, zadržava talog kave i rižu te sužava cijev dok sudoper ne ostane pun.\n\nCijev čistimo sajlom kroz revizijski otvor ili sifon, ispiremo vrućom vodom i prije odlaska provjeravamo otječu li slobodno priključak perilice i drobilica. Kada je cijev obložena cijelom dužinom, visokotlačno ispiranje čisti stijenku cijevi umjesto da samo probije začepljenje."
          },
          faq: [
            {
              question: { en: "How often should I clean my kitchen drain?", hr: "Koliko često trebam čistiti kuhinjski odvod?" },
              answer:   { en: "We recommend professional cleaning every 1–2 years, or immediately if you notice slow draining or odors.", hr: "Preporučujemo profesionalno čišćenje svakih 1–2 godine, ili odmah ako primijetite sporo otjecanje ili neugodne mirise." }
            }
          ]
        },
        {
          id:    "bathroom-drain-cleaning",
          title: { en: "Bathroom Drain Cleaning", hr: "Čišćenje kupaonskog odvoda" },
          short: { en: "Hair, soap, and debris removed from shower, tub, and sink drains.", hr: "Uklanjanje dlaka, sapuna i ostataka iz odvoda tuša, kade i umivaonika." },
          faq: []
        },
        {
          id:    "main-sewer-line-cleaning",
          title: { en: "Main Sewer Line Cleaning", hr: "Čišćenje glavnog kanalizacijskog voda" },
          short: { en: "Hydro-jetting and snaking for full main line clogs and root intrusion.", hr: "Hidro-mlazno čišćenje i provlačenje za potpuna začepljenja glavnog voda i prodor korijenja." },
          faq: []
        }
      ]
    },
    {
      id:    "water-heater-services",
      title: { en: "Water Heater Services", hr: "Usluge bojlera" },
      short: { en: "Water heater installation, repair, and replacement for tank and tankless systems.", hr: "Ugradnja, popravak i zamjena bojlera za sustave s tankom i bez tanka." },
      image: "demo/tankless-water-heaters.jpg",
      intro: {
        en: "A tank water heater in Austin lasts eight to twelve years; the hard water here shortens that when the tank is never flushed. We repair what is worth repairing (thermostats, elements, gas valves, anode rods) and tell you plainly when replacement is the cheaper path. New tank and tankless units are installed with the permit and inspection the City of Austin requires.",
        hr: "Bojler sa spremnikom traje osam do dvanaest godina; tvrda voda skraćuje taj vijek ako se spremnik nikada ne ispire. Popravljamo ono što se isplati popraviti (termostate, grijače, plinske ventile, anode) i jasno kažemo kada je zamjena jeftiniji put. Nove bojlere sa spremnikom i protočne uređaje ugrađujemo uz potrebne dozvole i pregled."
      },
      priceFrom: { en: "repairs from $189, replacement from $1,450 installed", hr: "popravci od 189 USD, zamjena od 1.450 USD s ugradnjom" },
      faq: [
        {
          question: { en: "Should I repair or replace my water heater?", hr: "Trebam li popraviti ili zamijeniti bojler?" },
          answer:   { en: "Repair it when it is under eight years old and the tank itself is dry. Replace it when the tank leaks, when rust shows in the hot water, or when the repair costs more than half of a new unit.", hr: "Popravite ga ako je mlađi od osam godina i sam spremnik ne curi. Zamijenite ga kada spremnik curi, kada se u toploj vodi pojavi hrđa ili kada popravak stoji više od polovice cijene novog uređaja." }
        },
        {
          question: { en: "Is a tankless water heater worth it?", hr: "Isplati li se protočni bojler?" },
          answer:   { en: "It suits households that run out of hot water or want the floor space back. It costs more to install, often needs a larger gas line, and must be descaled yearly in hard-water areas.", hr: "Odgovara kućanstvima kojima ponestaje tople vode ili koja žele osloboditi prostor. Ugradnja je skuplja, često traži veći plinski priključak, a u područjima s tvrdom vodom uređaj treba godišnje čistiti od kamenca." }
        }
      ],
      children: [
        {
          id:    "water-heater-repair",
          title: { en: "Water Heater Repair", hr: "Popravak bojlera" },
          short: { en: "No hot water? Strange noises? We diagnose and fix water heater issues fast.", hr: "Nema tople vode? Čudni zvukovi? Brzo dijagnosticiramo i popravljamo probleme s bojlerom." },
          faq: []
        },
        {
          id:    "water-heater-installation",
          title: { en: "Water Heater Installation", hr: "Ugradnja bojlera" },
          short: { en: "Professional installation of tank and tankless water heaters with permit handling.", hr: "Profesionalna ugradnja bojlera s tankom i bez tanka uz pribavljanje dozvola." },
          faq: []
        },
        {
          id:    "tankless-water-heaters",
          title: { en: "Tankless Water Heaters", hr: "Protočni bojleri" },
          short: { en: "Endless hot water and lower energy bills with a modern tankless system.", hr: "Neograničena topla voda i niži računi za energiju s modernim protočnim sustavom." },
          faq: []
        }
      ]
    },
    {
      id:    "leak-detection-repair",
      title: { en: "Leak Detection & Repair", hr: "Otkrivanje i popravak curenja" },
      short: { en: "Advanced leak detection technology to find and fix hidden leaks before they cause serious damage.", hr: "Napredna tehnologija za otkrivanje i popravak skrivenih curenja prije nego uzrokuju ozbiljnu štetu." },
      image: "demo/flexible-supply-hose.jpg",
      intro: {
        en: "Many Austin houses sit on a concrete slab with the water lines running underneath, so a leak can run for weeks before it shows as a warm patch of floor, a damp wall or a water bill that has doubled. We locate it with acoustic listening equipment and a thermal camera before opening anything, then repair the pipe or reroute it overhead.",
        hr: "Mnoge kuće stoje na betonskoj ploči ispod koje prolaze vodovodne cijevi, pa curenje može trajati tjednima prije nego što se pokaže kao topla mrlja na podu, vlažan zid ili udvostručen račun za vodu. Mjesto curenja pronalazimo akustičnom opremom i termalnom kamerom prije bilo kakvog otvaranja, a zatim cijev popravljamo ili je preusmjeravamo kroz strop."
      },
      priceFrom: { en: "leak location from $295", hr: "lociranje curenja od 295 USD" },
      faq: [
        {
          question: { en: "How do I check for a hidden leak myself?", hr: "Kako sam mogu provjeriti postoji li skriveno curenje?" },
          answer:   { en: "Turn off every tap and appliance, then watch the water meter for fifteen minutes. If the dial moves, water is leaving the system somewhere.", hr: "Zatvorite sve slavine i uređaje, a zatim petnaest minuta promatrajte vodomjer. Ako se brojčanik pomiče, voda negdje izlazi iz sustava." }
        },
        {
          question: { en: "Does homeowner insurance cover a slab leak?", hr: "Pokriva li osiguranje kuće curenje ispod ploče?" },
          answer:   { en: "Policies usually pay for getting to the pipe and for the water damage, and usually not for the pipe repair itself. We give you photos and a written report to send with the claim.", hr: "Police obično pokrivaju pristup cijevi i štetu od vode, a obično ne i sam popravak cijevi. Dajemo vam fotografije i pisano izvješće za prijavu štete." }
        }
      ],
      children: [
        {
          id:    "slab-leak-detection",
          title: { en: "Slab Leak Detection", hr: "Otkrivanje curenja u temeljnoj ploči" },
          short: { en: "Non-invasive detection of leaks under concrete slabs using acoustic and thermal technology.", hr: "Neinvazivno otkrivanje curenja ispod betonskih ploča akustičnom i termalnom tehnologijom." },
          faq: []
        },
        {
          id:    "pipe-repair-replacement",
          title: { en: "Pipe Repair & Replacement", hr: "Popravak i zamjena cijevi" },
          short: { en: "From pinhole leaks to full repipes — we handle pipe repairs of all sizes.", hr: "Od sitnih curenja do potpune zamjene cijevi — rješavamo popravke svih veličina." },
          faq: []
        },
        {
          id:    "emergency-plumbing",
          title: { en: "Emergency Plumbing", hr: "Hitna vodoinstalaterska usluga" },
          short: { en: "24/7 emergency plumbing response for burst pipes, major leaks, and flooding.", hr: "Hitna vodoinstalaterska usluga 24/7 za pukle cijevi, velika curenja i poplave." },
          faq: []
        }
      ]
    }
  ] satisfies ServiceItem[],

  // ── Secondary Service Categories ──────────────────────────────────────────
  secondaryCategories: [
    {
      id:    "bathroom-plumbing",
      title: { en: "Bathroom Plumbing", hr: "Kupaonska vodoinstalacija" },
      short: { en: "Complete bathroom plumbing services including toilets, sinks, showers, and tubs.", hr: "Kompletne kupaonske vodoinstalaterske usluge uključujući WC-e, umivaonik, tuševe i kade." },
      image: "demo/bathroom-sink.jpg",
      children: [
        { id: "toilet-repair",        title: { en: "Toilet Repair",         hr: "Popravak WC-a"          }, short: { en: "Running, leaking, or clogged toilets fixed fast.", hr: "Brzi popravak WC-a koji curi, teče ili je začepljen." }, faq: [] },
        { id: "toilet-installation",  title: { en: "Toilet Installation",   hr: "Ugradnja WC-a"          }, short: { en: "New toilet supply and installation with proper sealing.", hr: "Nabava i ugradnja novog WC-a s pravilnim brtvljenjem." }, faq: [] },
        { id: "shower-installation",  title: { en: "Shower Installation",   hr: "Ugradnja tuša"          }, short: { en: "Custom shower plumbing and fixture installation.", hr: "Prilagođena vodoinstalacija tuša i ugradnja armatura." }, faq: [] },
        { id: "bathtub-services",     title: { en: "Bathtub Services",      hr: "Usluge kade"            }, short: { en: "Bathtub installation, repair, and drain services.", hr: "Ugradnja, popravak i usluge odvoda kade." }, faq: [] },
        { id: "sink-faucet-repair",   title: { en: "Sink & Faucet Repair",  hr: "Popravak sudopere i slavine" }, short: { en: "Dripping faucets and leaky sinks repaired or replaced.", hr: "Popravak ili zamjena kapajućih slavina i propusnih sudopera." }, faq: [] },
        { id: "bathroom-remodel-plumbing", title: { en: "Bathroom Remodel Plumbing", hr: "Vodoinstalacija pri renovaciji kupaonice" }, short: { en: "Plumbing rough-in and finish work for bathroom remodels.", hr: "Gruba i završna vodoinstalacija pri renovaciji kupaonice." }, faq: [] }
      ]
    },
    {
      id:    "kitchen-plumbing",
      title: { en: "Kitchen Plumbing", hr: "Kuhinjska vodoinstalacija" },
      short: { en: "Kitchen sink, garbage disposal, dishwasher, and refrigerator line services.", hr: "Usluge kuhinjskog sudopera, drobilice otpada, perilice posuđa i priključka hladnjaka." },
      image: "demo/filling-glass-at-kitchen-sink.jpg",
      children: [
        { id: "garbage-disposal",     title: { en: "Garbage Disposal",      hr: "Drobilica otpada"       }, short: { en: "Garbage disposal installation, repair, and replacement.", hr: "Ugradnja, popravak i zamjena drobilice otpada." }, faq: [] },
        { id: "kitchen-sink-repair",  title: { en: "Kitchen Sink Repair",   hr: "Popravak kuhinjskog sudopera" }, short: { en: "Leaks, clogs, and faucet repairs for kitchen sinks.", hr: "Popravak curenja, začepljenja i slavina kuhinjskog sudopera." }, faq: [] },
        { id: "dishwasher-plumbing",  title: { en: "Dishwasher Plumbing",   hr: "Priključak perilice posuđa" }, short: { en: "Dishwasher supply and drain line installation.", hr: "Ugradnja dovodnog i odvodnog priključka perilice posuđa." }, faq: [] },
        { id: "water-filtration",     title: { en: "Water Filtration",      hr: "Filtracija vode"        }, short: { en: "Under-sink and whole-home water filtration system installation.", hr: "Ugradnja sustava za filtraciju vode ispod sudopera i za cijeli dom." }, faq: [] },
        { id: "kitchen-remodel-plumbing", title: { en: "Kitchen Remodel Plumbing", hr: "Vodoinstalacija pri renovaciji kuhinje" }, short: { en: "Full plumbing services for kitchen renovation projects.", hr: "Kompletne vodoinstalaterske usluge za projekte renovacije kuhinje." }, faq: [] },
        { id: "refrigerator-line",    title: { en: "Refrigerator Water Line", hr: "Priključak hladnjaka" }, short: { en: "Ice maker and refrigerator water line installation.", hr: "Ugradnja priključka za led i vodu hladnjaka." }, faq: [] }
      ]
    },
    {
      id:    "sewer-services",
      title: { en: "Sewer Services", hr: "Kanalizacijske usluge" },
      short: { en: "Sewer line inspection, cleaning, repair, and replacement for residential and commercial properties.", hr: "Inspekcija, čišćenje, popravak i zamjena kanalizacijskih vodova za stambene i poslovne nekretnine." },
      image: "demo/drain-inspection-access.jpg",
      children: [
        { id: "sewer-camera-inspection", title: { en: "Sewer Camera Inspection", hr: "Kamera inspekcija kanalizacije" }, short: { en: "Video inspection to diagnose sewer line problems without digging.", hr: "Video inspekcija za dijagnozu problema kanalizacijskog voda bez kopanja." }, faq: [] },
        { id: "sewer-line-repair",    title: { en: "Sewer Line Repair",     hr: "Popravak kanalizacijskog voda" }, short: { en: "Trenchless and traditional sewer line repair options.", hr: "Opcije popravka kanalizacijskog voda bez rovova i tradicionalne metode." }, faq: [] },
        { id: "sewer-line-replacement", title: { en: "Sewer Line Replacement", hr: "Zamjena kanalizacijskog voda" }, short: { en: "Full sewer line replacement when repair is no longer viable.", hr: "Potpuna zamjena kanalizacijskog voda kada popravak više nije moguć." }, faq: [] },
        { id: "hydro-jetting",        title: { en: "Hydro Jetting",         hr: "Hidro-mlazno čišćenje"  }, short: { en: "High-pressure water jetting to clear severe blockages and root intrusion.", hr: "Čišćenje teških začepljenja i prodora korijenja vodom pod visokim tlakom." }, faq: [] },
        { id: "grease-trap-cleaning", title: { en: "Grease Trap Cleaning",  hr: "Čišćenje mastolovca"    }, short: { en: "Commercial grease trap pumping and cleaning services.", hr: "Pumpanje i čišćenje komercijalnih mastolovaca." }, faq: [] },
        { id: "root-intrusion-removal", title: { en: "Root Intrusion Removal", hr: "Uklanjanje prodora korijenja" }, short: { en: "Remove tree root intrusion from sewer lines before it causes a backup.", hr: "Uklanjanje prodora korijenja drveća iz kanalizacijskih vodova prije nego uzrokuje povrat." }, faq: [] }
      ]
    },
    {
      id:    "outdoor-plumbing",
      title: { en: "Outdoor Plumbing", hr: "Vanjska vodoinstalacija" },
      short: { en: "Outdoor faucets, irrigation, sprinkler systems, and underground line services.", hr: "Vanjske slavine, navodnjavanje, sustavi za zalijevanje i podzemni vodovi." },
      image: "demo/pipes-with-valves.jpg",
      children: [
        { id: "outdoor-faucet-repair", title: { en: "Outdoor Faucet Repair", hr: "Popravak vanjske slavine" }, short: { en: "Leaking or broken outdoor hose bibs and spigots repaired.", hr: "Popravak propusnih ili pokvarenih vanjskih slavina i priključaka za crijevu." }, faq: [] },
        { id: "sprinkler-system",     title: { en: "Sprinkler System Plumbing", hr: "Vodoinstalacija sustava za zalijevanje" }, short: { en: "Backflow prevention and water supply for irrigation systems.", hr: "Zaštita od povrata i dovod vode za sustave navodnjavanja." }, faq: [] },
        { id: "underground-pipe",     title: { en: "Underground Pipe Repair", hr: "Popravak podzemnih cijevi" }, short: { en: "Locate and repair underground water and sewer line leaks.", hr: "Lociranje i popravak curenja podzemnih vodovodnih i kanalizacijskih vodova." }, faq: [] },
        { id: "gas-line-services",    title: { en: "Gas Line Services",     hr: "Usluge plinskih vodova"  }, short: { en: "Gas line installation, repair, and leak detection.", hr: "Ugradnja, popravak i otkrivanje curenja plinskih vodova." }, faq: [] },
        { id: "well-pump-services",   title: { en: "Well Pump Services",    hr: "Usluge pumpe za bunar"  }, short: { en: "Well pump installation, repair, and pressure tank services.", hr: "Ugradnja, popravak i usluge tlačnog tanka pumpe za bunar." }, faq: [] },
        { id: "pressure-regulation",  title: { en: "Pressure Regulation",   hr: "Regulacija tlaka"       }, short: { en: "Water pressure regulators installed and adjusted for optimal flow.", hr: "Ugradnja i podešavanje regulatora tlaka vode za optimalan protok." }, faq: [] }
      ]
    },
    {
      id:    "commercial-plumbing",
      title: { en: "Commercial Plumbing", hr: "Komercijalna vodoinstalacija" },
      short: { en: "Commercial plumbing services for offices, restaurants, retail, and multi-unit properties.", hr: "Komercijalne vodoinstalaterske usluge za urede, restorane, maloprodaju i višestambene nekretnine." },
      image: "demo/water-heater-thermostat.jpg",
      children: [
        { id: "commercial-drain-cleaning", title: { en: "Commercial Drain Cleaning", hr: "Komercijalno čišćenje odvoda" }, short: { en: "High-capacity drain cleaning for restaurants, offices, and retail.", hr: "Čišćenje odvoda velikog kapaciteta za restorane, urede i maloprodaju." }, faq: [] },
        { id: "commercial-water-heater",   title: { en: "Commercial Water Heaters", hr: "Komercijalni bojleri"         }, short: { en: "Commercial water heater installation and service for businesses.", hr: "Ugradnja i servis komercijalnih bojlera za poslovne objekte." }, faq: [] },
        { id: "backflow-testing",          title: { en: "Backflow Testing & Prevention", hr: "Testiranje i zaštita od povrata" }, short: { en: "Annual backflow preventer testing and certification.", hr: "Godišnje testiranje i certifikacija zaštite od povrata." }, faq: [] },
        { id: "commercial-remodel",        title: { en: "Commercial Remodel Plumbing", hr: "Komercijalna renovacijska vodoinstalacija" }, short: { en: "Plumbing for commercial tenant improvements and buildouts.", hr: "Vodoinstalacija za komercijalne preuređaje i nadogradnje." }, faq: [] },
        { id: "preventive-maintenance",    title: { en: "Preventive Maintenance",    hr: "Preventivno održavanje"     }, short: { en: "Scheduled plumbing maintenance programs for commercial properties.", hr: "Programi zakazanog vodoinstalaterskog održavanja za poslovne nekretnine." }, faq: [] },
        { id: "code-compliance",           title: { en: "Code Compliance",           hr: "Usklađenost s propisima"    }, short: { en: "Plumbing inspections and upgrades for code compliance.", hr: "Vodoinstalaterske inspekcije i nadogradnje za usklađenost s propisima." }, faq: [] }
      ]
    }
  ] satisfies ServiceItem[],

  // ── Blog Categories ───────────────────────────────────────────────────────
  blogCategories: [
    { id: "guides",       label: { en: "Guides",        hr: "Vodiči"    } },
    { id: "tips",         label: { en: "Tips & Tricks",  hr: "Savjeti"   } },
    { id: "diy",          label: { en: "DIY vs Pro",     hr: "DIY vs Pro"} },
    { id: "company-news", label: { en: "Company News",   hr: "Vijesti"   } }
  ] satisfies BlogCategory[]

};

export const allServices = [...siteConfig.mainServices, ...siteConfig.secondaryCategories];
