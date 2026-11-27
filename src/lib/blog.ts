import { getCollection, type CollectionEntry } from "astro:content";
import { siteConfig } from "@/site.config";

export type Post = CollectionEntry<"blog"> & { locale: string; key: string };

export const PAGE_SIZE = 10;

const split = (entry: CollectionEntry<"blog">) => {
  const [locale, ...rest] = entry.slug.split("/");
  return { locale, key: rest.join("/") };
};

export async function allPosts(): Promise<Post[]> {
  const entries = await getCollection("blog", ({ data }) => !data.draft);
  const configured = new Set<string>(siteConfig.locales.map((l) => l.code));
  return entries
    .map((entry) => Object.assign(entry, split(entry)))
    .filter((post) => configured.has(post.locale))
    .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());
}

export async function postsFor(locale: string) {
  return (await allPosts()).filter((post) => post.locale === locale);
}

export async function localesFor(key: string) {
  return (await allPosts()).filter((post) => post.key === key).map((post) => post.locale);
}

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 220));
