/**
 * Example config: DualMark Digital, a local SEO agency in Austin, Texas (single locale)
 * Activate with: node scripts/switch-config.mjs dualmark
 * See src/site.config.ts (or configs/plumbing-austin.config.ts) for the fully
 * commented reference. Photographs below are placeholders from the plumbing
 * demo: replace them with the client's own before launch.
 */

import { themePreset } from "@/lib/themes";
import type {
  BlogCategoryOf,
  CommitmentOf,
  CtaMode,
  FactOf,
  FaqItemOf,
  HeroOf,
  LocaleConfigOf,
  Localized,
  LocationItem as LocationItemBase,
  ReviewsConfig,
  ServiceItemOf
} from "@/lib/config-types";

export type Locale = "en";

export type LocaleConfig = LocaleConfigOf<Locale>;
export type LocalizedText = Localized<Locale>;
export type ServiceItem = ServiceItemOf<Locale>;
export type LocationItem = LocationItemBase;
export type Hero = HeroOf<Locale>;
export type Fact = FactOf<Locale>;
export type BlogCategory = BlogCategoryOf<Locale>;
export type Commitment = CommitmentOf<Locale>;
export type FaqItem = FaqItemOf<Locale>;
export type HeroSlide = Hero;

export const siteConfig = {
  siteUrl: "https://dualmark.dev",
  defaultLocale: "en" as Locale,
  legalLastUpdated: "2026-01-15",

  locales: [{ code: "en", label: "English", path: "/en", connector: "in", htmlLang: "en-US" }] satisfies LocaleConfig[],

  business: {
    name: "DualMark Digital",
    legalName: "DualMark Digital LLC",
    foundedYear: "2022",
    primaryService: { en: "Local SEO" },
    tradeNoun: { en: "Local SEO agency" },
    schemaType: "ProfessionalService",
    primaryGbpCategory: "Marketing agency",
    secondaryGbpCategories: [
    "Advertising agency",
    "Internet marketing service",
    "SEO service",
    "Consultant"
  ],
    city: "Austin",
    region: "Texas",
    regionCode: "TX",
    country: "US",
    serviceArea: "Austin Metro",
    streetAddress: "",
    postalCode: "",
    geo: { lat: 30.26715, lng: -97.74306 },
    phone: "+1 (512) 555-0120",
    email: "hello@dualmark.dev",
    priceRange: "",
    licenseNumber: "",
    sameAs: [] as string[],
    ctaMode: "form_phone" as CtaMode,
    hours: {
    "Monday": "09:00-18:00",
    "Tuesday": "09:00-18:00",
    "Wednesday": "09:00-18:00",
    "Thursday": "09:00-18:00",
    "Friday": "09:00-18:00",
    "Saturday": "10:00-14:00",
    "Sunday": "closed"
  },
    emergencyService: false,
    description: { en: "DualMark Digital is a local SEO agency in Austin, Texas. It works on Google Business Profiles, citations and reviews for service businesses in the Austin metro area." },
    cta: { en: "Get a free SEO audit" }
  },

  brand: {
    ...themePreset("cleaning"),
    logoText: "DualMark Digital",
    logoIcon: "search",
    images: {
      hero: "demo/pipes-with-valves.jpg",
      about: "demo/pipe-wrenches.jpg",
      work: "demo/pipes-with-valves.jpg",
      area: "demo/austin-skyline.jpg",
      cta: "demo/pipe-wrenches.jpg",
      og: "demo/pipes-with-valves.jpg"
    },
    imageCredit: "Photographs via Wikimedia Commons"
  },

  hero: {
    image: "demo/pipes-with-valves.jpg",
    imageAlt: { en: "Two painted pipes with valves against a wall" },
    title: { en: "Local SEO agency in Austin, Texas" },
    text: { en: "Google Business Profile work, citation building and review management for service businesses in the Austin metro area, since 2022." }
  } satisfies Hero,

  facts: [
    {
      "value": "2022",
      "label": {
        "en": "Working in Austin since"
      }
    },
    {
      "value": "9",
      "label": {
        "en": "Towns covered"
      }
    },
    {
      "value": "3",
      "label": {
        "en": "Services, one team"
      }
    }
  ] satisfies Fact[],

  commitments: [
    {
      "title": {
        "en": "An audit before a proposal"
      },
      "text": {
        "en": "We look at your profile, listings and reviews first and show you what we found, whether or not you hire us."
      }
    },
    {
      "title": {
        "en": "Month-to-month work"
      },
      "text": {
        "en": "No long contract. You can stop at the end of any month."
      }
    },
    {
      "title": {
        "en": "A written report every month"
      },
      "text": {
        "en": "Rankings, calls and direction requests from your Google Business Profile, in one page."
      }
    }
  ] satisfies Commitment[],

  faq: [
    {
      "question": {
        "en": "How long does local SEO take to show results?"
      },
      "answer": {
        "en": "Profile fixes usually show within a few weeks. Citations and reviews build over three to six months."
      }
    },
    {
      "question": {
        "en": "Do you work with businesses outside Austin?"
      },
      "answer": {
        "en": "We focus on the Austin metro area: Austin, Round Rock, Cedar Park, Georgetown, Pflugerville, Leander, Lakeway, Bee Cave and Buda."
      }
    },
    {
      "question": {
        "en": "What does the free audit include?"
      },
      "answer": {
        "en": "Your Google Business Profile, your listings in the main directories and your reviews, with a list of what to fix first."
      }
    }
  ] satisfies FaqItem[],

  reviews: { source: "Google", profileUrl: "", rating: null, count: null, items: [] } as ReviewsConfig,

  integrations: {
    gtmId: "",
    ga4MeasurementId: "",
    clarityProjectId: "",
    googleAdsConversionId: "",
    metaPixelId: "",
    calendlyUrl: "",
    crmWebhookUrl: "",
    formsubmitEmail: "",
    reviewWidgetEmbedHtml: "",
    googleMapEmbedUrl: "",
    googleSiteVerification: "",
    bingSiteVerification: "",
    requireCookieConsent: false
  },

  ai: { search: true, aiInput: true, aiTrain: false },

  locations: [
    {
      "id": "austin",
      "name": "Austin",
      "region": "Texas",
      "detail": "Central Austin businesses, from downtown startups to South Congress shops.",
      "mapEmbedQuery": "Austin, Texas"
    },
    {
      "id": "round-rock",
      "name": "Round Rock",
      "region": "Texas",
      "detail": "Business parks and residential service companies north of Austin.",
      "mapEmbedQuery": "Round Rock, Texas"
    },
    {
      "id": "cedar-park",
      "name": "Cedar Park",
      "region": "Texas",
      "detail": "Family-owned businesses and suburban service providers.",
      "mapEmbedQuery": "Cedar Park, Texas"
    },
    {
      "id": "georgetown",
      "name": "Georgetown",
      "region": "Texas",
      "detail": "Businesses around the historic square and in the newer developments.",
      "mapEmbedQuery": "Georgetown, Texas"
    },
    {
      "id": "pflugerville",
      "name": "Pflugerville",
      "region": "Texas",
      "detail": "Neighborhood services and small businesses.",
      "mapEmbedQuery": "Pflugerville, Texas"
    },
    {
      "id": "leander",
      "name": "Leander",
      "region": "Texas",
      "detail": "New businesses in a fast-growing town.",
      "mapEmbedQuery": "Leander, Texas"
    },
    {
      "id": "lakeway",
      "name": "Lakeway",
      "region": "Texas",
      "detail": "Lake-area businesses and professional services.",
      "mapEmbedQuery": "Lakeway, Texas"
    },
    {
      "id": "bee-cave",
      "name": "Bee Cave",
      "region": "Texas",
      "detail": "Retail and professional services west of Austin.",
      "mapEmbedQuery": "Bee Cave, Texas"
    },
    {
      "id": "buda",
      "name": "Buda",
      "region": "Texas",
      "detail": "Local businesses south of Austin.",
      "mapEmbedQuery": "Buda, Texas"
    }
  ] satisfies LocationItem[],

  mainServices: [
    {
      "id": "local-seo",
      "title": {
        "en": "Local SEO"
      },
      "short": {
        "en": "Work on your Google Business Profile, your pages and your listings so nearby customers find you in Maps and local results."
      },
      "intro": {
        "en": "Local results depend on three things Google states openly: relevance, distance and prominence. Distance you cannot change. We work on the other two: a complete, accurate profile and pages that match what people search for, and consistent listings and reviews that show the business is known."
      },
      "priceFrom": {
        "en": "from $600 a month"
      },
      "faq": [
        {
          "question": {
            "en": "What is the map pack?"
          },
          "answer": {
            "en": "The block of three businesses with a map that Google shows above the normal results for local searches."
          }
        },
        {
          "question": {
            "en": "Do I need a website to rank locally?"
          },
          "answer": {
            "en": "A Google Business Profile can rank without one, but a website with a page per service and town gives Google more to match against."
          }
        }
      ],
      "children": [
        {
          "id": "google-business-profile",
          "title": {
            "en": "Google Business Profile Optimization"
          },
          "short": {
            "en": "Profile setup, categories, services, photos and posts, kept up to date."
          },
          "body": {
            "en": "Most local searches end on a Google Business Profile, not on a website. The profile decides whether you appear in the map results at all.\n\nWe set the primary and secondary categories, list each service with its own description, add photographs of real work, and keep hours and holiday closures current."
          },
          "faq": []
        },
        {
          "id": "local-keyword-research",
          "title": {
            "en": "Local Keyword Research"
          },
          "short": {
            "en": "The search terms customers in your area use, grouped by service and town."
          },
          "faq": []
        },
        {
          "id": "on-page-local-seo",
          "title": {
            "en": "On-Page Local SEO"
          },
          "short": {
            "en": "Titles, headings and page copy that say what you do and where."
          },
          "faq": []
        }
      ]
    },
    {
      "id": "citation-building",
      "title": {
        "en": "Citation Building"
      },
      "short": {
        "en": "Your business name, address and phone listed the same way across the directories, maps and review sites that matter."
      },
      "children": [
        {
          "id": "nap-consistency",
          "title": {
            "en": "NAP Consistency Audit"
          },
          "short": {
            "en": "A check of your name, address and phone across the main directories."
          },
          "faq": []
        },
        {
          "id": "directory-submissions",
          "title": {
            "en": "Directory Submissions"
          },
          "short": {
            "en": "Manual listings in general and trade-specific directories."
          },
          "faq": []
        },
        {
          "id": "citation-cleanup",
          "title": {
            "en": "Citation Cleanup"
          },
          "short": {
            "en": "Duplicates removed, wrong details corrected, unverified listings claimed."
          },
          "faq": []
        }
      ]
    },
    {
      "id": "review-management",
      "title": {
        "en": "Review Management"
      },
      "short": {
        "en": "A steady flow of real customer reviews and a reply to each one."
      },
      "children": [
        {
          "id": "review-generation",
          "title": {
            "en": "Review Generation"
          },
          "short": {
            "en": "A simple way to ask every customer for a review after the job."
          },
          "faq": []
        },
        {
          "id": "review-response",
          "title": {
            "en": "Review Response Service"
          },
          "short": {
            "en": "Replies to every review, written for your approval."
          },
          "faq": []
        },
        {
          "id": "review-monitoring",
          "title": {
            "en": "Review Monitoring"
          },
          "short": {
            "en": "An alert for each new review and a monthly summary."
          },
          "faq": []
        }
      ]
    }
  ] satisfies ServiceItem[],

  secondaryCategories: [] as ServiceItem[],

  blogCategories: [
    { id: "guides", label: { en: "Guides" } },
    { id: "tips", label: { en: "Tips" } },
    { id: "diy", label: { en: "Do it yourself" } },
    { id: "company-news", label: { en: "Company news" } }
  ] satisfies BlogCategory[]
};

export const allServices = [...siteConfig.mainServices, ...siteConfig.secondaryCategories];
