import { siteConfig } from "@/site.config";

export const siteUrl = (process.env.SITE_URL || siteConfig.siteUrl).replace(/\/$/, "");

export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();

export const localeConfig = (locale: string) =>
  siteConfig.locales.find((l) => l.code === locale) ?? siteConfig.locales[0];

export const htmlLang = (locale: string) => {
  const cfg = localeConfig(locale) as { code: string; htmlLang?: string };
  return cfg.htmlLang ?? cfg.code;
};

export const isConfigured = (value: string | undefined | null) =>
  Boolean(value) && !/X{4,}|YOUR_|example\.(com|org)$/i.test(String(value));
