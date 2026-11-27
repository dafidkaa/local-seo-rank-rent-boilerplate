/**
 * Example config: Is It Agent Ready, an online AI-readiness consultancy (single locale, one location)
 * Activate with: node scripts/switch-config.mjs isitagentready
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
  siteUrl: "https://isitagentready.com",
  defaultLocale: "en" as Locale,
  legalLastUpdated: "2026-01-15",

  locales: [{ code: "en", label: "English", path: "/en", connector: "for", htmlLang: "en-US" }] satisfies LocaleConfig[],

  business: {
    name: "Is It Agent Ready",
    legalName: "Is It Agent Ready LLC",
    foundedYear: "2025",
    primaryService: { en: "AI Readiness Assessment" },
    tradeNoun: { en: "AI readiness assessments" },
    schemaType: "ProfessionalService",
    primaryGbpCategory: "Software company",
    secondaryGbpCategories: [
    "Technology company",
    "Consultant",
    "Business management consultant"
  ],
    city: "Austin",
    region: "Texas",
    regionCode: "TX",
    country: "US",
    serviceArea: "online, worldwide",
    streetAddress: "",
    postalCode: "",
    geo: { lat: 30.26715, lng: -97.74306 },
    phone: "+1 (512) 555-0130",
    email: "hello@isitagentready.com",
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
    "Saturday": "closed",
    "Sunday": "closed"
  },
    emergencyService: false,
    description: { en: "Is It Agent Ready assesses whether a business's processes, data and systems are ready for AI agents, and turns the result into a score and a step-by-step plan." },
    cta: { en: "Request an audit" }
  },

  brand: {
    ...themePreset("security"),
    logoText: "Is It Agent Ready",
    logoIcon: "shield-check",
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
    title: { en: "AI readiness assessments for businesses" },
    text: { en: "An audit of your processes, data and systems that ends in a readiness score and a plan for a first AI agent pilot. Delivered online since 2025." }
  } satisfies Hero,

  facts: [
    {
      "value": "2025",
      "label": {
        "en": "Founded"
      }
    },
    {
      "value": "3",
      "label": {
        "en": "Stages: audit, score, plan"
      }
    },
    {
      "value": "Online",
      "label": {
        "en": "Delivered remotely"
      }
    }
  ] satisfies Fact[],

  commitments: [
    {
      "title": {
        "en": "A score you can check"
      },
      "text": {
        "en": "Every point in the score links to the evidence behind it, so your team can verify or dispute it."
      }
    },
    {
      "title": {
        "en": "One pilot before a programme"
      },
      "text": {
        "en": "The plan starts with a single workflow, with a clear measure of whether it worked."
      }
    },
    {
      "title": {
        "en": "No tool reselling"
      },
      "text": {
        "en": "We do not take commission from software vendors, so recommendations are not tied to a product."
      }
    }
  ] satisfies Commitment[],

  faq: [
    {
      "question": {
        "en": "What do you need from us for an audit?"
      },
      "answer": {
        "en": "Access to the people who run the processes, a list of the systems they use and sample data. No production credentials."
      }
    },
    {
      "question": {
        "en": "How long does an audit take?"
      },
      "answer": {
        "en": "Two to three weeks for a business with up to ten core processes."
      }
    },
    {
      "question": {
        "en": "Do you build the agents as well?"
      },
      "answer": {
        "en": "No. We assess and plan; your team or a partner of your choice builds."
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
      "id": "online",
      "name": "Online",
      "region": "Worldwide",
      "detail": "Assessments are run remotely for businesses in any country, in English."
    }
  ] satisfies LocationItem[],

  mainServices: [
    {
      "id": "ai-readiness-audit",
      "title": {
        "en": "AI Readiness Audit"
      },
      "short": {
        "en": "An assessment of your processes, data quality and systems against what an AI agent needs to do the work."
      },
      "intro": {
        "en": "Most failed agent projects fail before any model is involved: the process was never written down, the data lives in someone's inbox, or the system has no API. The audit checks those three things for each process you want to automate and reports what is ready, what needs work and what should be left alone."
      },
      "priceFrom": {
        "en": "fixed fee, quoted after a scoping call"
      },
      "faq": [
        {
          "question": {
            "en": "Which processes should we audit first?"
          },
          "answer": {
            "en": "The ones with high volume and clear rules: intake, scheduling, status updates, first-line support."
          }
        },
        {
          "question": {
            "en": "Is our data shared with model providers?"
          },
          "answer": {
            "en": "No. The audit reads sample data inside your environment and nothing is sent to a third party."
          }
        }
      ],
      "children": [
        {
          "id": "process-analysis",
          "title": {
            "en": "Process Analysis"
          },
          "short": {
            "en": "Each workflow mapped and rated for how well it suits automation."
          },
          "body": {
            "en": "An agent can only take over a process that is written down, has clear inputs and outputs, and has a way to tell a good result from a bad one.\n\nWe sit with the people who do the work, map each step, and rate it on those three points. Processes that depend on unwritten judgement are flagged as candidates for documentation first."
          },
          "faq": []
        },
        {
          "id": "data-readiness",
          "title": {
            "en": "Data Readiness Check"
          },
          "short": {
            "en": "Whether the data an agent would need exists, is accurate and can be reached."
          },
          "faq": []
        },
        {
          "id": "infrastructure-review",
          "title": {
            "en": "Infrastructure Review"
          },
          "short": {
            "en": "Your current systems and their APIs, checked for what an agent can connect to."
          },
          "faq": []
        }
      ]
    },
    {
      "id": "agent-readiness-score",
      "title": {
        "en": "Agent Readiness Score"
      },
      "short": {
        "en": "A single score per process with the reasons behind it and the fixes that would raise it."
      },
      "children": [
        {
          "id": "scoring-methodology",
          "title": {
            "en": "Scoring Methodology"
          },
          "short": {
            "en": "How the score is built: people, process and technology, each rated against written criteria."
          },
          "faq": []
        },
        {
          "id": "gap-analysis",
          "title": {
            "en": "Gap Analysis"
          },
          "short": {
            "en": "The shortest list of changes that moves a process from not ready to ready."
          },
          "faq": []
        }
      ]
    },
    {
      "id": "implementation-roadmap",
      "title": {
        "en": "Implementation Roadmap"
      },
      "short": {
        "en": "A step-by-step plan from the audit to a first agent in production."
      },
      "children": [
        {
          "id": "pilot-planning",
          "title": {
            "en": "Pilot Planning"
          },
          "short": {
            "en": "One workflow, one measure of success, one deadline."
          },
          "faq": []
        },
        {
          "id": "team-enablement",
          "title": {
            "en": "Team Enablement"
          },
          "short": {
            "en": "Training for the people who will work beside the agent."
          },
          "faq": []
        },
        {
          "id": "scale-strategy",
          "title": {
            "en": "Scale Strategy"
          },
          "short": {
            "en": "What to automate next, and the monitoring that must exist first."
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
