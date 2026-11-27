/**
 * English UI strings
 * ==================
 * Copy that is the same for every business in this locale: labels, headings,
 * form text. Facts and claims about one business (prices, guarantees, licences,
 * response times) never belong here — they live in src/site.config.ts.
 *
 * Writing rules (see DESIGN-SYSTEM.md, "Copy"):
 *   - Headings name a thing; no questions, no slogans, no exclamation marks.
 *   - Buttons are a verb plus what the visitor gets.
 *   - Keep placeholders such as {city}, {service}, {business} intact.
 *
 * To add a locale: copy this file to [code].ts, translate every value, keep
 * every key, and register the locale in site.config.ts and i18n/index.ts.
 */

const en = {

  nav: {
    services:     "Services",
    locations:    "Service area",
    blog:         "Guides",
    about:        "About",
    faq:          "Questions",
    contact:      "Contact",
    allServices:  "See all services",
    allLocations: "See the full service area",
  },

  header: {
    emergency: "Emergency call-outs 24/7",
    license:   "Licence {number}",
  },

  hours: {
    closed:         "Closed",
    emergencyLabel: "Emergencies",
    emergencyValue: "24 hours, every day",
  },

  home: {
    title:       "{trade} in {city}, {region} | {business}",
    description: "{business}: {serviceLower} for homes and businesses in {city} and {area}. Call {phone} or request an estimate online.",
    services: {
      heading: "{service} services in {city}",
      more:    "More {serviceLower} work we take on",
    },
    work: {
      heading: "How {business} works",
      about:   "Read about the company",
    },
    process: {
      heading: "From first call to finished job",
    },
    areas: {
      heading: "{trade} across {area}",
      lead:    "We work in {count} towns around {city}. Open yours for local details and directions.",
    },
    faq: {
      heading: "Questions about {serviceLower} in {city}",
      lead:    "Answers to what people ask before they book.",
      all:     "Read all questions",
    },
    blog: {
      heading: "{service} guides",
      all:     "Read all guides",
    },
  },

  servicesPage: {
    title:       "{service} services in {city} | {business}",
    description: "Every {serviceLower} service {business} provides in {city} and {area}, with what each one covers.",
    heading:     "{service} services in {city}",
    lead:        "{count} services, each with its own page: what it covers, how it is done and how to book.",
    includes:    "Includes",
  },

  process: {
    steps: [
      { title: "Tell us what is wrong",  body: "Call or send the form. Say what is happening, where, and how urgent it is." },
      { title: "Get a price in writing", body: "We look at the job and send the price before any work starts." },
      { title: "We do the work",         body: "A qualified technician arrives in the agreed time window and does the job." },
      { title: "Check it together",      body: "We show you what was done and what to watch for afterwards." },
    ],
  },

  reviews: {
    heading: "Reviews on {source}",
    summary: "{rating} out of 5 from {count} reviews on {source}",
    readAll: "Read all reviews on {source}",
    stars:   "{rating} out of 5 stars",
  },

  cta: {
    heading:    "Get a {serviceLower} estimate in {city}",
    subheading: "Tell us what is wrong and where. We reply with the next step and a price.",
    callLabel:  "Call",
    orCall:     "Or call",
    formTitle:  "Request an estimate",
    formSub:    "Four fields, about a minute.",
  },

  form: {
    name:               "Name",
    phone:              "Phone",
    email:              "Email",
    optional:           "(optional)",
    service:            "Service",
    servicePlaceholder: "Choose a service",
    serviceOther:       "Something else",
    details:            "What is happening",
    consentPre:         "I agree that my details are used to answer this request, as described in the",
    privacyNote:        "We use your details only to answer this request. See the",
    privacyPolicy:      "privacy policy",
    submit:             "Send estimate request",
    sending:            "Sending…",
    error:              "Your request could not be sent. Please call {phone}.",
    mailSubject:        "Estimate request",
    mailFallback:       "Your email app has opened with your request filled in. Send that email to reach us.",
    toolDescription:    "Request an estimate or a callback from {business} for {service} in {area}. Use when the visitor wants a price, a quote, a visit or a callback.",
    errors: {
      name:    "Enter your name.",
      phone:   "Enter a phone number we can call, digits only.",
      email:   "Enter an email address like name@example.com, or leave it empty.",
      service: "Choose the service you need.",
      consent: "Tick the box to agree before sending.",
    },
  },

  thankYou: {
    title:   "Request received | {business}",
    heading: "Your estimate request is in",
    body:    "We have your details and will contact you about the next step. If it is urgent, call {phone}.",
    back:    "Back to the homepage",
  },

  blog: {
    readMore:     "Read the guide",
    viewAll:      "Read all guides",
    minRead:      "min read",
    relatedPosts: "Related guides",
    categories:   "Categories",
    allPosts:     "All guides",
    updated:      "Updated",
  },

  footer: {
    servicesHeading: "Services",
    areasHeading:    "Service area",
    companyHeading:  "Company",
    hours:           "Opening hours",
    links: {
      privacy:    "Privacy policy",
      terms:      "Terms",
      sitemap:    "Sitemap",
      disclaimer: "Disclaimer",
    },
  },

  cookie: {
    heading:   "Cookies on this site",
    body:      "We use analytics cookies to see which pages help visitors. They are set only if you accept.",
    acceptAll: "Accept analytics cookies",
    rejectAll: "Reject",
  },

  notFound: {
    title:   "Page not found",
    heading: "This page does not exist",
    body:    "The address may be mistyped, or the page has moved.",
    cta:     "Go to the homepage",
  },

  mobileCta: {
    call: "Call",
  },

  a11y: {
    skipToContent: "Skip to main content",
    openMenu:      "Open menu",
    closeMenu:     "Close menu",
    closeDialog:   "Close",
    mainNav:       "Main",
    breadcrumb:    "Breadcrumb",
    homeLink:      "{name}, homepage",
  },

  // ── Page templates ───────────────────────────────────────────────────────────
  // Headings and connective copy for the generated pages. Everything specific
  // to one service or town comes from site.config.ts (short, intro, faq,
  // priceFrom, body, detail, knowledge). Placeholders are filled per page.
  pages: {
    common: {
      home:      "Home",
      learnMore: "See {name}",
    },
    service: {
      title:       "{service} in {city} | {business}",
      description: "{short} {business} works in {city} and {area}. Call {phone}.",
      h1:          "{service} in {city}",
      covers:      "What {serviceLower} covers",
      price:       "What {serviceLower} costs",
      priceText:   "{service}: {price}. You get the exact figure in writing before work starts.",
      process:     "How a {serviceLower} job runs",
      gallery:     "{service} jobs",
      beforeAfter: "Before and after",
      faq:         "Questions about {serviceLower}",
      faqLead:     "Ask anything else on {phone}.",
      areas:       "Where we do {serviceLower}",
      other:       "Other {primaryLower} services",
      faqArea:     { q: "Where do you offer {serviceLower}?", a: "{business} offers {serviceLower} in {towns}." },
      faqBook:     { q: "How do I book {serviceLower}?", a: "Call {phone} or send the estimate form on this page. Opening hours: {hours}." },
    },
    location: {
      title:       "{service} in {location}, {region} | {business}",
      description: "{detail} Call {phone} or request an estimate online.",
      h1:          "{service} in {location}",
      local:       "Working in {location}",
      landmarks:   "We work near",
      services:    "{service} services in {location}",
      process:     "How a job in {location} runs",
      map:         "Map of {location}, {region}",
      faq:         "Questions from {location}",
      nearby:      "Nearby towns we cover",
      faqServe:    { q: "Does {business} work in {location}?", a: "Yes. {location} is part of our service area, together with {towns}." },
      faqHours:    { q: "When can you come to {location}?", a: "Opening hours: {hours}." },
      faqHoursEmergency: "Emergency call-outs are answered at any hour.",
      faqServices: { q: "Which {serviceLower} services are available in {location}?", a: "All of them: {services}." },
    },
    child: {
      title:       "{child} in {city} | {business}",
      description: "{short} {business}, {city}. Call {phone}.",
      h1:          "{child} in {city}",
      partOf:      "{child} is part of our {parentLower} service.",
      parentLink:  "See {parentLower}",
      siblings:    "More {parentLower} services",
      faq:         "Questions about {childLower}",
    },
    serviceArea: {
      title:       "{service} service area: {city} and {area} | {business}",
      description: "{business} covers {count} towns in {area}: {towns}.",
      h1:          "{service} service area",
      lead:        "{business} works in {count} towns across {area}. Each has its own page with local details.",
      map:         "Map of the service area",
      faq:         "Questions about the service area",
      faqOutside:  { q: "What if my town is not listed?", a: "Call {phone}. If you are close to one of the listed towns we can usually still come." },
      faqTowns:    { q: "Which towns does {business} cover?", a: "{towns}." },
    },
    about: {
      title:       "About {business} | {trade} in {city}",
      description: "{description}",
      h1:          "About {business}",
      how:         "How we work",
      facts:       "The company in brief",
      founded:     "Founded",
      legalName:   "Registered name",
      license:     "Licence",
      area:        "Service area",
      services:    "What we do",
    },
    contact: {
      title:       "Contact {business} | {trade} in {city}",
      description: "Call {phone}, email {email} or send the estimate form. {business} works in {city} and {area}.",
      h1:          "Contact {business}",
      lead:        "Call for anything urgent. For everything else the form reaches us just as well.",
      phone:       "Phone",
      email:       "Email",
      address:     "Address",
      areaLabel:   "Service area",
      hours:       "Opening hours",
      formTitle:   "Send an estimate request",
      map:         "Map",
    },
    faq: {
      title:       "{service} questions and answers | {business}",
      description: "Answers about {serviceLower} in {city}: booking, prices, service area and each service.",
      h1:          "Questions and answers",
      lead:        "What people ask {business} before they book.",
      general:     "Booking and service area",
    },
    blog: {
      title:       "{service} guides | {business}",
      description: "Guides from {business} on {serviceLower}: what to check yourself, what things cost and when to call.",
      h1:          "{service} guides",
      lead:        "Written by the people who do the work in {city}.",
      search:      "Search guides",
      noResults:   "No guide matches that search.",
      newer:       "Newer guides",
      older:       "Older guides",
      page:        "Page {page} of {total}",
      contents:    "On this page",
      share:       "Share",
      copyLink:    "Copy link",
      copied:      "Link copied",
      by:          "By {author}",
    },
    legal: {
      updated: "Last updated {date}",
    },
  },
} as const;
export default en;
export type UIStrings = typeof en;
