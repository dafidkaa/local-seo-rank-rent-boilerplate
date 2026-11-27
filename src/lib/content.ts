import { siteConfig } from "@/site.config";
import { site } from "@/lib/site-data";
import { t } from "./routes";
import { hoursRows } from "./hours";
import { htmlLang } from "./site";
import { ui } from "@/i18n";

export const listFormat = (items: string[], locale: string) =>
  new Intl.ListFormat(htmlLang(locale), { style: "long", type: "conjunction" }).format(items);

export const hoursText = (locale: string) =>
  hoursRows(locale, ui("hours.closed", locale))
    .map((row) => `${row.label} ${row.text}`)
    .join(", ");

export const townNames = () => site.locations.map((location) => location.name);

export function baseVars(locale: string) {
  const b = siteConfig.business;
  const service = t(b.primaryService, locale);
  return {
    business: b.name,
    service,
    serviceLower: service.toLocaleLowerCase(htmlLang(locale)),
    primaryLower: service.toLocaleLowerCase(htmlLang(locale)),
    trade: t(b.tradeNoun, locale),
    city: b.city,
    region: b.regionCode || b.region,
    area: b.serviceArea,
    phone: b.phone,
    email: b.email,
    founded: b.foundedYear,
    description: t(b.description, locale),
    count: site.locations.length,
    towns: listFormat(townNames(), locale),
    hours: hoursText(locale)
  };
}

export const lower = (text: string, locale: string) => text.toLocaleLowerCase(htmlLang(locale));

export const facts = (locale: string) =>
  site.facts.map((fact) => ({ value: fact.value, label: t(fact.label, locale) }));

export const paragraphs = (text: string | undefined) =>
  (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

type ChildLike = { body?: Record<string, string>; faq?: unknown[] };

export const childIsIndexable = (child: ChildLike) =>
  Boolean(child.body && Object.values(child.body).some(Boolean)) || (child.faq?.length ?? 0) > 0;

export const localizedFaq = (
  items: ReadonlyArray<{ question: Record<string, string>; answer: Record<string, string> }> | undefined,
  locale: string
) => (items ?? []).map((item) => ({ q: t(item.question, locale), a: t(item.answer, locale) }));
