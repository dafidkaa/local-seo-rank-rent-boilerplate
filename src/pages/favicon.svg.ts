import { siteConfig } from "@/site.config";
import { iconPaths } from "@/lib/icons";
import { contrastRatio } from "@/lib/themes";

export function GET() {
  const brand = siteConfig.brand;
  const mark = contrastRatio(brand.accent, brand.primary) >= 3 ? brand.accent : brand.accentLight;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${brand.primary}"/><g transform="translate(6 6) scale(0.8333)" fill="none" stroke="${mark}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${iconPaths(brand.logoIcon ?? "home")}</g></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
