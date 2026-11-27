export type Localized<L extends string> = Record<L, string>;

export type LocaleConfigOf<L extends string> = {
  code: L;
  label: string;
  path: string;
  /** Grammatical connector used in location URL slugs, e.g. "in" → /plumbing-in-austin/ */
  connector: string;
  /** BCP 47 tag for <html lang>, hreflang and date formatting. Defaults to `code`. */
  htmlLang?: string;
};

export type FaqItemOf<L extends string> = { question: Localized<L>; answer: Localized<L> };

export type ServiceChildOf<L extends string> = {
  id: string;
  slug?: Partial<Localized<L>>;
  title: Localized<L>;
  short: Localized<L>;
  /**
   * Two or three paragraphs (separate with a blank line) that are true of this
   * job only. A sub-service page is indexable only when it has `body` or `faq`;
   * without either it is published as noindex and left out of the sitemap.
   */
  body?: Localized<L>;
  faq: FaqItemOf<L>[];
};

export type ServiceItemOf<L extends string> = {
  id: string;
  /** Translated URL slug per locale; locales without an entry use `id`. */
  slug?: Partial<Localized<L>>;
  title: Localized<L>;
  short: Localized<L>;
  /** A photograph of this work. Falls back to brand.images.work when omitted. */
  image?: string;
  /**
   * Unique copy for this service's page. Fill these for every service: pages
   * that differ only by the service name are scaled, thin content.
   */
  intro?: Localized<L>;
  /** Real starting price or range, e.g. { en: "from $149" }. Omit rather than guess. */
  priceFrom?: Localized<L>;
  /** Service-specific questions with real answers (rendered above the generic ones). */
  faq?: FaqItemOf<L>[];
  gallery?: Array<{ src: string; alt: string }>;
  beforeAfter?: {
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  };
  children: ServiceChildOf<L>[];
};

export type LocationItem = {
  id: string;
  name: string;
  region: string;
  /** Only when a real photograph of the town or of work done there exists. */
  image?: string;
  detail: string;
  /** 1-2 sentences of true local knowledge: housing stock, soil, water, regulations. */
  knowledge?: string;
  attractions?: string[];
  mapEmbedQuery?: string;
  geo?: { lat: number; lng: number };
};

export type HeroOf<L extends string> = {
  image: string;
  imageAlt: Localized<L>;
  /** Names the trade and the place in 2-8 words: "Plumbers in Austin, Texas". */
  title: Localized<L>;
  /** One or two sentences with at least one hard fact (year, hours, licence, area). */
  text: Localized<L>;
};

export type FactOf<L extends string> = { value: string; label: Localized<L> };

export type ReviewItem = {
  author: string;
  text: string;
  rating: number;
  /** ISO date the review was published at its source */
  date?: string;
  location?: string;
  service?: string;
};

export type ReviewsConfig = {
  /** Where the reviews were published, e.g. "Google" */
  source: string;
  /** Public URL where a visitor can read them all */
  profileUrl: string;
  /** Rating and count exactly as the source shows them. Leave null until real. */
  rating: number | null;
  count: number | null;
  items: ReviewItem[];
};

export type CommitmentOf<L extends string> = { title: Localized<L>; text: Localized<L> };

export type BlogCategoryOf<L extends string> = { id: string; label: Localized<L> };

export type CtaMode = "form_phone" | "form_email" | "form_phone_email" | "phone_only" | "email_only";
