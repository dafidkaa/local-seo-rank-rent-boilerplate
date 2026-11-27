import { siteConfig } from "@/site.config";
import { site } from "@/lib/site-data";
import { localizedPath, t } from "./routes";
import { absoluteUrl, htmlLang, siteUrl } from "./site";
import { openingHoursSpecification } from "./hours";

type SchemaNode = Record<string, unknown>;

type SeoInput = {
  locale: string;
  title: string;
  description: string;
  path?: string;
  /**
   * Per-locale path map for pages whose slug differs by locale (location
   * pages, translated service slugs). Keys are locale codes, values are the
   * path within that locale or a full path starting with "/".
   */
  localePaths?: Record<string, string>;
  /** Locales this page exists in, when not all (e.g. an untranslated blog post). */
  availableLocales?: string[];
  /** Path inside src/assets/ or a full URL. Defaults to brand.images.og. */
  image?: string;
  noindex?: boolean;
  /** Set false for pages that get no Markdown twin (the 404 page). */
  markdown?: boolean;
  ogType?: "website" | "article";
  article?: { publishedTime?: string; modifiedTime?: string; author?: string };
  schema?: unknown[];
};

export const buildCanonical = (locale: string, path = "") =>
  absoluteUrl(path.startsWith("/") ? path : localizedPath(locale, path));

export const buildAlternates = (path = "", localePaths?: Record<string, string>, available?: string[]) =>
  siteConfig.locales.filter((locale) => !available || available.includes(locale.code)).map((locale) => ({
    lang: htmlLang(locale.code),
    code: locale.code,
    label: locale.label,
    url: buildCanonical(locale.code, localePaths?.[locale.code] ?? path)
  }));

export const markdownTwin = (url: string) => {
  const u = new URL(url);
  u.pathname = u.pathname === "/" ? "/index.md" : `${u.pathname.replace(/\/$/, "")}.md`;
  return u.toString();
};

const clamp = (text: string, max: number) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 30)).replace(/[\s,;:–-]+$/, "")}…`;
};

export const seo = ({
  locale,
  title,
  description,
  path = "",
  localePaths,
  availableLocales,
  image = siteConfig.brand.images.og,
  noindex = false,
  markdown = true,
  ogType = "website",
  article,
  schema = []
}: SeoInput) => {
  const canonical = buildCanonical(locale, localePaths?.[locale] ?? path);
  return {
    locale,
    title: clamp(title, 65),
    description: clamp(description, 160),
    path,
    canonical,
    markdown: markdown ? markdownTwin(canonical) : undefined,
    image,
    noindex,
    ogType,
    article,
    alternates: buildAlternates(path, localePaths, availableLocales),
    schema: schema as SchemaNode[]
  };
};

export const ids = {
  website: `${siteUrl}/#website`,
  business: `${siteUrl}/#business`,
  page: (url: string) => `${url}#webpage`,
  breadcrumb: (url: string) => `${url}#breadcrumb`,
  service: (url: string) => `${url}#service`,
  article: (url: string) => `${url}#article`
};

const ref = (id: string) => ({ "@id": id });

const compact = <T extends SchemaNode>(node: T): T =>
  Object.fromEntries(
    Object.entries(node).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0))
  ) as T;

const postalAddress = () => {
  const b = siteConfig.business;
  return compact({
    "@type": "PostalAddress",
    streetAddress: b.streetAddress,
    addressLocality: b.city,
    addressRegion: (b as { regionCode?: string }).regionCode || b.region,
    postalCode: b.postalCode,
    addressCountry: b.country
  });
};

const areaServed = () =>
  site.locations.map((location) =>
    compact({
      "@type": "City",
      name: location.name,
      containedInPlace: location.region ? { "@type": "AdministrativeArea", name: location.region } : undefined
    })
  );

export const localBusinessSchema = (locale: string, image?: string): SchemaNode => {
  const b = siteConfig.business;
  const reviews = siteConfig.reviews;
  return compact({
    "@type": b.schemaType || "LocalBusiness",
    "@id": ids.business,
    name: b.name,
    legalName: b.legalName,
    description: t(b.description, locale),
    url: buildCanonical(siteConfig.defaultLocale),
    telephone: b.phone,
    email: b.email,
    image,
    address: postalAddress(),
    geo: b.geo ? { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng } : undefined,
    areaServed: areaServed(),
    openingHoursSpecification: openingHoursSpecification(),
    priceRange: b.priceRange,
    foundingDate: b.foundedYear,
    sameAs: [...(b.sameAs ?? []), reviews.profileUrl].filter(Boolean),
    knowsAbout: site.allServices.map((service) => t(service.title, locale)),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t(b.primaryService, locale),
      itemListElement: site.mainServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: t(service.title, locale),
          url: buildCanonical(locale, (service as { slug?: Record<string, string> }).slug?.[locale] ?? service.id)
        }
      }))
    }
  });
};

export const organizationSchema = localBusinessSchema;

export const websiteSchema = (locale: string): SchemaNode => ({
  "@type": "WebSite",
  "@id": ids.website,
  name: siteConfig.business.name,
  url: `${siteUrl}/`,
  inLanguage: siteConfig.locales.map((l) => htmlLang(l.code)),
  publisher: ref(ids.business),
  description: t(siteConfig.business.description, locale)
});

export const searchActionSchema = websiteSchema;

export const webPageSchema = (
  locale: string,
  name: string,
  url: string,
  description?: string,
  type: string | string[] = "WebPage"
): SchemaNode =>
  compact({
    "@type": type,
    "@id": ids.page(url),
    url,
    name,
    description,
    inLanguage: htmlLang(locale),
    isPartOf: ref(ids.website),
    about: ref(ids.business)
  });

export const aboutPageSchema = (locale: string): SchemaNode => {
  const url = buildCanonical(locale, "about");
  return { ...webPageSchema(locale, siteConfig.business.name, url, undefined, "AboutPage"), mainEntity: ref(ids.business) };
};

export const contactPageSchema = (locale: string): SchemaNode => {
  const url = buildCanonical(locale, "contact");
  return { ...webPageSchema(locale, siteConfig.business.name, url, undefined, "ContactPage"), mainEntity: ref(ids.business) };
};

export const serviceSchema = (
  locale: string,
  name: string,
  path: string,
  area?: string,
  extra: { description?: string; priceFrom?: string; image?: string } = {}
): SchemaNode => {
  const url = buildCanonical(locale, path);
  return compact({
    "@type": "Service",
    "@id": ids.service(url),
    name,
    serviceType: name,
    description: extra.description,
    url,
    image: extra.image,
    provider: ref(ids.business),
    areaServed: area ? { "@type": "City", name: area } : areaServed(),
    offers: extra.priceFrom
      ? { "@type": "Offer", description: extra.priceFrom, availability: "https://schema.org/InStock" }
      : undefined
  });
};

export const breadcrumbSchema = (items: Array<{ name: string; url: string }>): SchemaNode => ({
  "@type": "BreadcrumbList",
  "@id": ids.breadcrumb(items[items.length - 1]?.url ?? siteUrl),
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

export const articleSchema = (input: {
  headline: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  wordCount?: number;
  author?: string;
  locale?: string;
}): SchemaNode =>
  compact({
    "@type": "BlogPosting",
    "@id": ids.article(input.url),
    headline: input.headline,
    description: input.description,
    url: input.url,
    mainEntityOfPage: ref(ids.page(input.url)),
    image: input.image,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    wordCount: input.wordCount,
    inLanguage: input.locale ? htmlLang(input.locale) : undefined,
    author: input.author ? { "@type": "Person", name: input.author } : ref(ids.business),
    publisher: ref(ids.business)
  });

export const faqSchema = (questions: Array<{ question: string; answer: string }>): SchemaNode => ({
  "@type": "FAQPage",
  mainEntity: questions.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer }
  }))
});

/**
 * Review markup is emitted only for reviews copied from a real public source,
 * and never as an AggregateRating on the business itself: Google treats a
 * business rating its own LocalBusiness as self-serving and ignores it.
 */
export const reviewNodes = (): SchemaNode[] =>
  siteConfig.reviews.items.map((review) =>
    compact({
      "@type": "Review",
      itemReviewed: ref(ids.business),
      author: { "@type": "Person", name: review.author },
      datePublished: review.date,
      reviewBody: review.text,
      reviewRating: { "@type": "Rating", ratingValue: review.rating, bestRating: 5 },
      publisher: siteConfig.reviews.source ? { "@type": "Organization", name: siteConfig.reviews.source } : undefined
    })
  );

export const buildGraph = (locale: string, nodes: SchemaNode[], businessImage?: string) => {
  const seen = new Set<string>();
  const graph: SchemaNode[] = [];
  for (const raw of [websiteSchema(locale), localBusinessSchema(locale, businessImage), ...nodes]) {
    if (!raw) continue;
    const { "@context": _context, ...node } = raw as SchemaNode & { "@context"?: unknown };
    const id = node["@id"] as string | undefined;
    if (id) {
      if (seen.has(id)) continue;
      seen.add(id);
    }
    graph.push(node);
  }
  return { "@context": "https://schema.org", "@graph": graph };
};
