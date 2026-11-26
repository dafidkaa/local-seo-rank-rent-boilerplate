/**
 * i18n Flat-File System
 * =====================
 * All UI copy strings live in locale files (en.ts, hr.ts, etc.).
 * The site.config.ts holds structured data (services, locations, hours).
 * This separation makes it trivial for AI tools to:
 *   1. Translate a site: copy en.ts → de.ts, translate every value
 *   2. Add a locale: create the new locale file + add to siteConfig.locales
 *
 * HOW TO ADD A NEW LOCALE:
 *   1. Copy src/i18n/en.ts → src/i18n/[code].ts
 *   2. Translate every string value (keys stay in English)
 *   3. Add { code: "[code]", label: "...", path: "/[code]", connector: "..." }
 *      to siteConfig.locales in site.config.ts
 *
 * HOW TO ADD A NEW STRING:
 *   1. Add the key and value to en.ts
 *   2. Add the same key to every other locale file
 *   3. Read it in a component with the ui() helper below
 */

import en from "./en";
import hr from "./hr";

export type TranslationKeys = typeof en;

const locales: Record<string, unknown> = { en, hr };

type Vars = Record<string, string | number>;

export const interpolate = (value: string, vars?: Vars): string =>
  vars ? value.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match)) : value;

function interpolateDeep<T>(value: T, vars?: Vars): T {
  if (typeof value === "string") return interpolate(value, vars) as T;
  if (Array.isArray(value)) return value.map((item) => interpolateDeep(item, vars)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, interpolateDeep(v, vars)])) as T;
  }
  return value;
}

function resolve(key: string, locale: string): unknown {
  const walk = (dict: unknown) => key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], dict);
  return walk(locales[locale]) ?? walk(locales.en);
}

const assertFilled = (key: string, value: string) => {
  const left = value.match(/\{(\w+)\}/);
  if (left) throw new Error(`i18n: "${key}" still contains the placeholder ${left[0]} — pass it in vars.`);
  return value;
};

/**
 * UI string by dot-notation key. A missing key or an unfilled {placeholder}
 * fails the build, so neither can reach a published page.
 */
export function ui(key: string, locale: string, vars?: Vars): string {
  const val = resolve(key, locale);
  if (typeof val !== "string") throw new Error(`i18n: missing string "${key}" (locale "${locale}"). Add it to src/i18n/en.ts.`);
  return assertFilled(key, interpolate(val, vars));
}

/** Structured copy (objects/arrays of strings), deep-interpolated. */
export function blocks<T = unknown>(key: string, locale: string, vars?: Vars): T {
  const val = resolve(key, locale);
  if (val === undefined) throw new Error(`i18n: missing block "${key}" (locale "${locale}"). Add it to src/i18n/en.ts.`);
  return interpolateDeep(val, vars) as T;
}

export { en, hr };
