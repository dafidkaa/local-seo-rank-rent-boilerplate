import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { siteConfig } from "@/site.config";

const localImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{jpg,jpeg,png,webp,avif}",
  { eager: true }
);

export type ResolvedImage =
  | { kind: "local"; image: ImageMetadata }
  | { kind: "remote"; src: string };

export const isRemote = (src: string) => /^https?:\/\//.test(src);

export function resolveImage(src: string): ResolvedImage {
  if (isRemote(src)) return { kind: "remote", src };
  const key = `/src/assets/${src.replace(/^\/?(src\/assets\/)?/, "")}`;
  const mod = localImages[key];
  if (!mod) {
    throw new Error(
      `Image "${src}" was not found. Put the file in src/assets/ and reference it relative to that folder (e.g. "demo/hero.jpg"), or use a full https:// URL.`
    );
  }
  return { kind: "local", image: mod.default };
}

const absolute = (path: string) => new URL(path, siteConfig.siteUrl).toString();

export async function shareImage(src: string | undefined) {
  if (!src) return undefined;
  const resolved = resolveImage(src);
  if (resolved.kind === "remote") return { url: resolved.src, width: 1200, height: 630 };
  const out = await getImage({ src: resolved.image, width: 1200, height: 630, format: "jpg", quality: 80 });
  return { url: absolute(out.src), width: 1200, height: 630 };
}

export async function absoluteImage(src: string | undefined, width = 1200) {
  if (!src) return undefined;
  const resolved = resolveImage(src);
  if (resolved.kind === "remote") return resolved.src;
  const out = await getImage({ src: resolved.image, width: Math.min(width, resolved.image.width), format: "jpg", quality: 80 });
  return absolute(out.src);
}

export const plainSrc = (src: string) => {
  const resolved = resolveImage(src);
  return resolved.kind === "remote" ? resolved.src : resolved.image.src;
};
