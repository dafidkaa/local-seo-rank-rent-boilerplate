import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { ensureFonts } from "./scripts/fonts.mjs";

const localFonts = {
  name: "local-fonts",
  hooks: {
    "astro:config:setup": async ({ logger }) => {
      try {
        await ensureFonts({ quiet: true });
      } catch (err) {
        logger.warn(`Could not refresh self-hosted fonts (${err.message}). Using the files already in public/fonts/.`);
      }
    }
  }
};

export default defineConfig({
  site: process.env.SITE_URL || "https://example.com",
  integrations: [localFonts, mdx()],
  output: "static",
  trailingSlash: "always",
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  experimental: { clientPrerender: true },
  build: { inlineStylesheets: "auto" },
  vite: {
    server: { allowedHosts: true }
  },
  image: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" }
    ]
  }
});
