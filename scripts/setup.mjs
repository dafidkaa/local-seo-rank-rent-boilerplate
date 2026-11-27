#!/usr/bin/env node
import { createInterface } from "node:readline/promises";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { projectRoot } from "./lib/load-config.mjs";

const THEMES = ["home-services", "medical", "legal", "beauty", "real-estate", "automotive", "construction", "cleaning", "landscaping", "pet-care", "fitness", "education", "transportation", "security", "events", "funeral", "luxury"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const args = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const answersFile = flag("--answers");
const outFile = path.resolve(projectRoot, flag("--out") ?? "src/site.config.ts");

const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const q = (v) => JSON.stringify(v ?? "");
const per = (locales, value) => `{ ${locales.map((l) => `${l.code}: ${q(typeof value === "string" ? value : value?.[l.code] ?? value?.[locales[0].code] ?? "")}`).join(", ")} }`;

async function ask(rl, label, fallback = "") {
  const answer = (await rl.question(`${label}${fallback ? ` [${fallback}]` : ""}: `)).trim();
  return answer || fallback;
}

async function collect() {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const a = { business: {}, hours: {}, services: [], locations: [], hero: {}, integrations: {} };
  console.log("\nSite setup. Press Enter to accept a default. Leave optional answers empty rather than guessing.\n");

  const codes = (await ask(rl, "Locale codes, default first (comma separated)", "en")).split(",").map((c) => c.trim()).filter(Boolean);
  a.locales = [];
  for (const code of codes) {
    a.locales.push({
      code,
      label: await ask(rl, `  ${code}: language name`, code === "en" ? "English" : code),
      connector: await ask(rl, `  ${code}: connector word for location URLs (plumbing-IN-austin)`, code === "en" ? "in" : "u"),
      htmlLang: await ask(rl, `  ${code}: BCP 47 tag`, code === "en" ? "en-US" : code)
    });
  }
  const eachLocale = async (label, fallback = "") => {
    const out = {};
    for (const l of a.locales) out[l.code] = await ask(rl, `${label} (${l.code})`, fallback);
    return out;
  };

  const b = a.business;
  b.name = await ask(rl, "Business name");
  b.legalName = await ask(rl, "Registered legal name", b.name);
  b.foundedYear = await ask(rl, "Year founded");
  b.primaryService = await eachLocale("Primary service, e.g. Plumbing");
  b.tradeNoun = await eachLocale("People doing it, plural, e.g. Plumbers");
  b.schemaType = await ask(rl, "schema.org type (Plumber, Electrician, Dentist, LegalService, AutoRepair, HairSalon …)", "LocalBusiness");
  b.primaryGbpCategory = await ask(rl, "Google Business Profile primary category", b.schemaType);
  b.city = await ask(rl, "City");
  b.region = await ask(rl, "Region / state");
  b.regionCode = await ask(rl, "Region code (e.g. TX), optional");
  b.country = await ask(rl, "Country code", "US");
  b.serviceArea = await ask(rl, "Service area label", `${b.city} area`);
  b.streetAddress = await ask(rl, "Street address (leave empty for a service-area business)");
  b.postalCode = b.streetAddress ? await ask(rl, "Postcode") : "";
  b.lat = await ask(rl, "Latitude (optional)");
  b.lng = b.lat ? await ask(rl, "Longitude") : "";
  b.phone = await ask(rl, "Phone");
  b.email = await ask(rl, "Email");
  b.priceRange = await ask(rl, "Price range ($ to $$$$), optional");
  b.licenseNumber = await ask(rl, "Licence number, optional");
  b.emergencyService = /^y/i.test(await ask(rl, "Answer emergency calls outside opening hours? (y/n)", "n"));
  b.description = await eachLocale("One-sentence description of the business");
  b.cta = await eachLocale("Main button label", "Get a free estimate");

  const weekdays = await ask(rl, "Hours Monday to Friday (HH:MM-HH:MM or closed)", "08:00-17:00");
  for (const day of DAYS.slice(0, 5)) a.hours[day] = weekdays;
  a.hours.Saturday = await ask(rl, "Hours Saturday", "closed");
  a.hours.Sunday = await ask(rl, "Hours Sunday", "closed");

  a.theme = await ask(rl, `Theme preset (${THEMES.join(", ")})`, "home-services");

  const serviceCount = Number(await ask(rl, "How many main services?", "3"));
  for (let i = 0; i < serviceCount; i++) {
    const title = await eachLocale(`Service ${i + 1}: name`);
    a.services.push({ id: slug(title[a.locales[0].code]), title, short: await eachLocale(`Service ${i + 1}: one-sentence description`), children: [] });
  }

  const locationCount = Number(await ask(rl, "How many towns in the service area?", "1"));
  for (let i = 0; i < locationCount; i++) {
    const name = await ask(rl, `Town ${i + 1}: name`, i === 0 ? b.city : "");
    a.locations.push({
      id: slug(name),
      name,
      region: await ask(rl, `Town ${i + 1}: region`, b.region),
      detail: await ask(rl, `Town ${i + 1}: one sentence that is true of this town and your work there`),
      knowledge: await ask(rl, `Town ${i + 1}: local knowledge (housing stock, water, rules), optional`)
    });
  }

  a.hero.title = await eachLocale("Hero headline: trade and place in 2-8 words", `${b.tradeNoun[a.locales[0].code]} in ${b.city}`);
  a.hero.text = await eachLocale("Hero text: one or two sentences with a hard fact");

  a.integrations.crmWebhookUrl = await ask(rl, "Lead webhook URL (optional)");
  a.integrations.formsubmitEmail = a.integrations.crmWebhookUrl ? "" : await ask(rl, "Or formsubmit.co inbox for leads (optional)");
  a.integrations.ga4MeasurementId = await ask(rl, "GA4 measurement ID (optional)");
  a.integrations.requireCookieConsent = /^y/i.test(await ask(rl, "Ask for cookie consent (required in the EU/UK)? (y/n)", "n"));
  rl.close();
  return a;
}

export function renderConfig(a) {
  const L = a.locales;
  const b = a.business;
  if (!THEMES.includes(a.theme)) console.warn(`Unknown theme "${a.theme}", using home-services.`);
  const theme = THEMES.includes(a.theme) ? a.theme : "home-services";
  const geo = b.lat && b.lng ? `{ lat: ${Number(b.lat)}, lng: ${Number(b.lng)} }` : "undefined as { lat: number; lng: number } | undefined";
  const facts = [
    b.foundedYear ? `    { value: ${q(b.foundedYear)}, label: ${per(L, "Founded")} }` : "",
    a.locations.length > 1 ? `    { value: ${q(String(a.locations.length))}, label: ${per(L, "Towns covered")} }` : ""
  ].filter(Boolean);

  return `/**
 * site.config.ts — generated by "npm run setup".
 * See configs/plumbing-austin.config.ts for a fully commented reference.
 * Fill the empty arrays (commitments, faq) and the per-service intro/faq with
 * real content before launch, and replace the placeholder photographs.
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

export type Locale = ${L.map((l) => q(l.code)).join(" | ")};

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
  siteUrl: ${q(a.siteUrl ?? "https://example.com")},
  defaultLocale: ${q(L[0].code)} as Locale,
  legalLastUpdated: ${q(new Date().toISOString().slice(0, 10))},

  locales: [
${L.map((l) => `    { code: ${q(l.code)}, label: ${q(l.label)}, path: ${q(`/${l.code}`)}, connector: ${q(l.connector)}, htmlLang: ${q(l.htmlLang)} }`).join(",\n")}
  ] satisfies LocaleConfig[],

  business: {
    name: ${q(b.name)},
    legalName: ${q(b.legalName)},
    foundedYear: ${q(b.foundedYear)},
    primaryService: ${per(L, b.primaryService)},
    tradeNoun: ${per(L, b.tradeNoun)},
    schemaType: ${q(b.schemaType || "LocalBusiness")},
    primaryGbpCategory: ${q(b.primaryGbpCategory)},
    secondaryGbpCategories: [] as string[],
    city: ${q(b.city)},
    region: ${q(b.region)},
    regionCode: ${q(b.regionCode)},
    country: ${q(b.country)},
    serviceArea: ${q(b.serviceArea)},
    streetAddress: ${q(b.streetAddress)},
    postalCode: ${q(b.postalCode)},
    geo: ${geo},
    phone: ${q(b.phone)},
    email: ${q(b.email)},
    priceRange: ${q(b.priceRange)},
    licenseNumber: ${q(b.licenseNumber)},
    sameAs: [] as string[],
    ctaMode: "form_phone" as CtaMode,
    hours: {
${DAYS.map((d) => `      ${d}: ${q(a.hours[d] ?? "closed")}`).join(",\n")}
    },
    emergencyService: ${Boolean(b.emergencyService)},
    description: ${per(L, b.description)},
    cta: ${per(L, b.cta)}
  },

  brand: {
    ...themePreset(${q(theme)}),
    logoText: ${q(b.name)},
    logoIcon: "home",
    // Placeholder photographs from the demo: replace with the client's own.
    images: {
      hero: "demo/pipes-with-valves.jpg",
      about: "demo/pipe-wrenches.jpg",
      work: "demo/pipes-with-valves.jpg",
      area: "demo/pipes-with-valves.jpg",
      cta: "demo/pipe-wrenches.jpg",
      og: "demo/pipes-with-valves.jpg"
    },
    imageCredit: "Photographs via Wikimedia Commons"
  },

  hero: {
    image: "demo/pipes-with-valves.jpg",
    imageAlt: ${per(L, "")},
    title: ${per(L, a.hero.title)},
    text: ${per(L, a.hero.text)}
  } satisfies Hero,

  // Short, checkable facts. Only list what the business can prove.
  facts: [
${facts.join(",\n")}
  ] satisfies Fact[],

  // Three to five specific promises the business actually keeps: { title, text } per locale.
  commitments: [] satisfies Commitment[],

  // Real customer questions with this business's real answers: { question, answer } per locale.
  faq: [] satisfies FaqItem[],

  // Real, published reviews only. Leave empty until they exist.
  reviews: { source: "Google", profileUrl: "", rating: null, count: null, items: [] } as ReviewsConfig,

  integrations: {
    gtmId: "",
    ga4MeasurementId: ${q(a.integrations?.ga4MeasurementId)},
    clarityProjectId: "",
    googleAdsConversionId: "",
    metaPixelId: "",
    calendlyUrl: "",
    crmWebhookUrl: ${q(a.integrations?.crmWebhookUrl)},
    formsubmitEmail: ${q(a.integrations?.formsubmitEmail)},
    reviewWidgetEmbedHtml: "",
    googleMapEmbedUrl: "",
    googleSiteVerification: "",
    bingSiteVerification: "",
    requireCookieConsent: ${Boolean(a.integrations?.requireCookieConsent)}
  },

  ai: { search: true, aiInput: true, aiTrain: false },

  locations: [
${a.locations.map((l) => `    { id: ${q(l.id)}, name: ${q(l.name)}, region: ${q(l.region)}, detail: ${q(l.detail)}${l.knowledge ? `, knowledge: ${q(l.knowledge)}` : ""}, mapEmbedQuery: ${q(`${l.name}, ${l.region}`)} }`).join(",\n")}
  ] satisfies LocationItem[],

  mainServices: [
${a.services.map((s) => `    {
      id: ${q(s.id)},
      title: ${per(L, s.title)},
      short: ${per(L, s.short)},
      children: [${(s.children ?? []).map((c) => `\n        { id: ${q(c.id)}, title: ${per(L, c.title)}, short: ${per(L, c.short)}, faq: [] }`).join(",")}${s.children?.length ? "\n      " : ""}]
    }`).join(",\n")}
  ] satisfies ServiceItem[],

  secondaryCategories: [] as ServiceItem[],

  blogCategories: [
    { id: "guides", label: ${per(L, "Guides")} },
    { id: "tips", label: ${per(L, "Tips")} },
    { id: "diy", label: ${per(L, "Do it yourself")} },
    { id: "company-news", label: ${per(L, "Company news")} }
  ] satisfies BlogCategory[]
};

export const allServices = [...siteConfig.mainServices, ...siteConfig.secondaryCategories];
`;
}

const answers = answersFile ? JSON.parse(await readFile(path.resolve(projectRoot, answersFile), "utf8")) : await collect();

if (!answersFile && !flag("--out")) {
  const exists = await access(outFile).then(() => true, () => false);
  if (exists) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    const ok = /^y/i.test(await rl.question("src/site.config.ts exists. Overwrite it? (y/n) "));
    rl.close();
    if (!ok) {
      console.log("Nothing written.");
      process.exit(0);
    }
  }
}

await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, renderConfig(answers));
console.log(`Wrote ${path.relative(projectRoot, outFile)}. Next: fill commitments, faq and per-service content, then "npm run build".`);
