/**
 * Hrvatski UI tekstovi — vidi upute u en.ts. Ključevi moraju ostati isti.
 */

const hr = {

  nav: {
    services:     "Usluge",
    locations:    "Područje rada",
    blog:         "Vodiči",
    about:        "O nama",
    faq:          "Pitanja",
    contact:      "Kontakt",
    allServices:  "Pogledajte sve usluge",
    allLocations: "Pogledajte cijelo područje rada",
  },

  header: {
    emergency: "Hitne intervencije 0–24",
    license:   "Licenca {number}",
  },

  hours: {
    closed:         "Zatvoreno",
    emergencyLabel: "Hitni slučajevi",
    emergencyValue: "0–24, svaki dan",
  },

  home: {
    title:       "{trade} {city}, {region} | {business}",
    description: "{business}: {serviceLower} za kućanstva i tvrtke u gradu {city} i na području {area}. Nazovite {phone} ili zatražite procjenu putem obrasca.",
    services: {
      heading: "{service} — {city}",
      more:    "Ostali poslovi koje preuzimamo",
    },
    work: {
      heading: "Kako radi {business}",
      about:   "Pročitajte više o tvrtki",
    },
    process: {
      heading: "Od prvog poziva do završenog posla",
    },
    areas: {
      heading: "{trade} — {area}",
      lead:    "Radimo u {count} mjesta oko grada {city}. Otvorite svoje za lokalne pojedinosti.",
    },
    faq: {
      heading: "Česta pitanja — {city}",
      lead:    "Odgovori na ono što ljudi pitaju prije dogovora termina.",
      all:     "Pročitajte sva pitanja",
    },
    blog: {
      heading: "Vodiči i savjeti",
      all:     "Pročitajte sve vodiče",
    },
  },

  servicesPage: {
    title:       "{service} — {city} | {business}",
    description: "Sve usluge koje {business} pruža u gradu {city} i na području {area}, uz opis što svaka obuhvaća.",
    heading:     "{service} — {city}",
    lead:        "{count} usluga, svaka sa svojom stranicom: što obuhvaća, kako se izvodi i kako dogovoriti termin.",
    includes:    "Obuhvaća",
  },

  process: {
    steps: [
      { title: "Javite nam što se događa",  body: "Nazovite ili pošaljite obrazac. Opišite problem, lokaciju i koliko je hitno." },
      { title: "Dobivate pisanu cijenu",    body: "Pregledamo posao i šaljemo cijenu prije početka radova." },
      { title: "Izvodimo radove",           body: "Kvalificirani majstor dolazi u dogovorenom terminu i obavlja posao." },
      { title: "Zajedno provjeravamo",      body: "Pokazujemo što je napravljeno i na što obratiti pozornost." },
    ],
  },

  reviews: {
    heading: "Recenzije — {source}",
    summary: "{rating} od 5 na temelju {count} recenzija ({source})",
    readAll: "Pročitajte sve recenzije — {source}",
    stars:   "{rating} od 5 zvjezdica",
  },

  cta: {
    heading:    "Zatražite procjenu — {city}",
    subheading: "Opišite problem i lokaciju. Javljamo se sa sljedećim korakom i cijenom.",
    callLabel:  "Nazovite",
    orCall:     "Ili nazovite",
    formTitle:  "Zatražite procjenu",
    formSub:    "Četiri polja, oko minute.",
  },

  form: {
    name:               "Ime i prezime",
    phone:              "Telefon",
    email:              "E-pošta",
    optional:           "(nije obavezno)",
    service:            "Usluga",
    servicePlaceholder: "Odaberite uslugu",
    serviceOther:       "Nešto drugo",
    details:            "Što se događa",
    consentPre:         "Slažem se da se moji podaci koriste za odgovor na ovaj upit, kako je opisano u dokumentu",
    privacyNote:        "Vaše podatke koristimo samo za odgovor na ovaj upit. Pogledajte",
    privacyPolicy:      "pravila privatnosti",
    submit:             "Pošaljite upit za procjenu",
    sending:            "Slanje…",
    error:              "Upit nije poslan. Molimo nazovite {phone}.",
    mailSubject:        "Upit za procjenu",
    mailFallback:       "Otvorila se vaša aplikacija za e-poštu s ispunjenim upitom. Pošaljite tu poruku da biste nam se javili.",
    toolDescription:    "Zatražite procjenu ili povratni poziv od tvrtke {business} za uslugu {service} na području {area}. Koristiti kada posjetitelj želi cijenu, ponudu, dolazak ili povratni poziv.",
    errors: {
      name:    "Upišite ime i prezime.",
      phone:   "Upišite broj telefona na koji vas možemo nazvati.",
      email:   "Upišite adresu e-pošte poput ime@primjer.hr ili ostavite prazno.",
      service: "Odaberite uslugu koju trebate.",
      consent: "Označite kućicu za pristanak prije slanja.",
    },
  },

  thankYou: {
    title:   "Upit je zaprimljen | {business}",
    heading: "Vaš upit za procjenu je zaprimljen",
    body:    "Imamo vaše podatke i javit ćemo vam se oko sljedećeg koraka. Ako je hitno, nazovite {phone}.",
    back:    "Natrag na početnu stranicu",
  },

  blog: {
    readMore:     "Pročitajte vodič",
    viewAll:      "Pročitajte sve vodiče",
    minRead:      "min čitanja",
    relatedPosts: "Povezani vodiči",
    categories:   "Kategorije",
    allPosts:     "Svi vodiči",
    updated:      "Ažurirano",
  },

  footer: {
    servicesHeading: "Usluge",
    areasHeading:    "Područje rada",
    companyHeading:  "Tvrtka",
    hours:           "Radno vrijeme",
    links: {
      privacy:    "Pravila privatnosti",
      terms:      "Uvjeti korištenja",
      sitemap:    "Mapa stranica",
      disclaimer: "Odricanje od odgovornosti",
    },
  },

  cookie: {
    heading:   "Kolačići na ovoj stranici",
    body:      "Koristimo analitičke kolačiće kako bismo vidjeli koje stranice pomažu posjetiteljima. Postavljaju se samo ako ih prihvatite.",
    acceptAll: "Prihvati analitičke kolačiće",
    rejectAll: "Odbij",
  },

  notFound: {
    title:   "Stranica nije pronađena",
    heading: "Ova stranica ne postoji",
    body:    "Adresa je možda pogrešno upisana ili je stranica premještena.",
    cta:     "Idite na početnu stranicu",
  },

  mobileCta: {
    call: "Nazovite",
  },

  a11y: {
    skipToContent: "Preskoči na glavni sadržaj",
    openMenu:      "Otvori izbornik",
    closeMenu:     "Zatvori izbornik",
    closeDialog:   "Zatvori",
    mainNav:       "Glavna navigacija",
    breadcrumb:    "Navigacijski put",
    homeLink:      "{name}, početna stranica",
  },

  pages: {
    common: {
      home:      "Početna",
      learnMore: "Pogledajte: {name}",
    },
    service: {
      title:       "{service} — {city} | {business}",
      description: "{short} {business} radi u gradu {city} i na području {area}. Nazovite {phone}.",
      h1:          "{service} — {city}",
      covers:      "Što usluga obuhvaća",
      price:       "Cijena usluge",
      priceText:   "{service}: {price}. Točan iznos dobivate napismeno prije početka radova.",
      process:     "Kako izgleda posao",
      gallery:     "Izvedeni radovi",
      beforeAfter: "Prije i poslije",
      faq:         "Pitanja o usluzi",
      faqLead:     "Sve ostalo pitajte na {phone}.",
      areas:       "Gdje izvodimo ovu uslugu",
      other:       "Ostale usluge",
      faqArea:     { q: "Gdje nudite ovu uslugu?", a: "{business} ovu uslugu pruža u mjestima: {towns}." },
      faqBook:     { q: "Kako dogovoriti termin?", a: "Nazovite {phone} ili pošaljite obrazac za procjenu na ovoj stranici. Radno vrijeme: {hours}." },
    },
    location: {
      title:       "{service} — {location}, {region} | {business}",
      description: "{detail} Nazovite {phone} ili zatražite procjenu putem obrasca.",
      h1:          "{service} — {location}",
      local:       "Rad u mjestu {location}",
      landmarks:   "Radimo u blizini",
      services:    "Usluge dostupne u mjestu {location}",
      process:     "Kako izgleda posao",
      map:         "Karta: {location}, {region}",
      faq:         "Pitanja — {location}",
      nearby:      "Obližnja mjesta koja pokrivamo",
      faqServe:    { q: "Radi li {business} u mjestu {location}?", a: "Da. {location} je dio našeg područja rada, zajedno s mjestima: {towns}." },
      faqHours:    { q: "Kada možete doći u {location}?", a: "Radno vrijeme: {hours}." },
      faqHoursEmergency: "Na hitne pozive odgovaramo u bilo koje doba.",
      faqServices: { q: "Koje su usluge dostupne u mjestu {location}?", a: "Sve: {services}." },
    },
    child: {
      title:       "{child} — {city} | {business}",
      description: "{short} {business}, {city}. Nazovite {phone}.",
      h1:          "{child} — {city}",
      partOf:      "Ova usluga dio je naše usluge: {parent}.",
      parentLink:  "Pogledajte: {parent}",
      siblings:    "Povezane usluge",
      faq:         "Pitanja o usluzi",
    },
    serviceArea: {
      title:       "Područje rada: {city} i {area} | {business}",
      description: "{business} pokriva {count} mjesta na području {area}: {towns}.",
      h1:          "Područje rada",
      lead:        "{business} radi u {count} mjesta na području {area}. Svako ima svoju stranicu s lokalnim pojedinostima.",
      map:         "Karta područja rada",
      faq:         "Pitanja o području rada",
      faqOutside:  { q: "Što ako moje mjesto nije na popisu?", a: "Nazovite {phone}. Ako ste blizu nekog od navedenih mjesta, najčešće ipak možemo doći." },
      faqTowns:    { q: "Koja mjesta pokriva {business}?", a: "{towns}." },
    },
    about: {
      title:       "O nama — {business} | {city}",
      description: "{description}",
      h1:          "O tvrtki {business}",
      how:         "Kako radimo",
      facts:       "Tvrtka ukratko",
      founded:     "Godina osnutka",
      legalName:   "Registrirani naziv",
      license:     "Licenca",
      area:        "Područje rada",
      services:    "Čime se bavimo",
    },
    contact: {
      title:       "Kontakt — {business} | {city}",
      description: "Nazovite {phone}, pišite na {email} ili pošaljite obrazac za procjenu. {business} radi u gradu {city} i na području {area}.",
      h1:          "Kontakt",
      lead:        "Za hitne slučajeve nazovite. Za sve ostalo obrazac stiže do nas jednako dobro.",
      phone:       "Telefon",
      email:       "E-pošta",
      address:     "Adresa",
      areaLabel:   "Područje rada",
      hours:       "Radno vrijeme",
      formTitle:   "Pošaljite upit za procjenu",
      map:         "Karta",
    },
    faq: {
      title:       "Pitanja i odgovori | {business}",
      description: "Odgovori o uslugama u gradu {city}: dogovor termina, cijene, područje rada i svaka usluga.",
      h1:          "Pitanja i odgovori",
      lead:        "Što ljudi pitaju prije dogovora termina.",
      general:     "Dogovor termina i područje rada",
    },
    blog: {
      title:       "Vodiči i savjeti | {business}",
      description: "Vodiči tvrtke {business}: što možete provjeriti sami, koliko što stoji i kada nazvati majstora.",
      h1:          "Vodiči i savjeti",
      lead:        "Pišu ih ljudi koji izvode radove u gradu {city}.",
      search:      "Pretražite vodiče",
      noResults:   "Nijedan vodič ne odgovara pretrazi.",
      newer:       "Noviji vodiči",
      older:       "Stariji vodiči",
      page:        "Stranica {page} od {total}",
      contents:    "Na ovoj stranici",
      share:       "Podijelite",
      copyLink:    "Kopiraj poveznicu",
      copied:      "Poveznica je kopirana",
      by:          "Autor: {author}",
    },
    legal: {
      updated: "Zadnje ažuriranje: {date}",
    },
  },
} as const;
export default hr;
