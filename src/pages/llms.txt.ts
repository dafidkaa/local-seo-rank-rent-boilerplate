import { siteConfig } from "@/site.config";
import { site } from "@/lib/site-data";
import { blogPostPath, localizedPath, locationPath, servicePath, servicesHubPath, serviceAreaPath, t } from "@/lib/routes";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { hoursText, townNames } from "@/lib/content";
import { postsFor } from "@/lib/blog";

export async function GET() {
  const locale = siteConfig.defaultLocale;
  const b = siteConfig.business;
  const abs = (path: string) => absoluteUrl(path);
  const posts = await postsFor(locale);
  const address = [b.streetAddress, b.postalCode, b.city, b.regionCode || b.region, b.country].filter(Boolean).join(", ");

  const lines = [
    `# ${b.name}`,
    "",
    `> ${t(b.description, locale)}`,
    "",
    `- Business type: ${b.primaryGbpCategory}`,
    `- Location: ${address}`,
    `- Service area: ${townNames().join(", ")}`,
    b.phone ? `- Phone: ${b.phone}` : "",
    b.email ? `- Email: ${b.email}` : "",
    `- Opening hours: ${hoursText(locale)}${b.emergencyService ? "; emergency calls answered at any hour" : ""}`,
    b.foundedYear ? `- Founded: ${b.foundedYear}` : "",
    b.licenseNumber ? `- Licence: ${b.licenseNumber}` : "",
    "",
    `Every page is also available as Markdown: add \`.md\` to the page path (for example ${siteUrl}/${locale}/contact.md), or request the page with \`Accept: text/markdown\`.`,
    "",
    "## Services",
    "",
    ...[...site.mainServices, ...site.secondaryCategories].map(
      (service) => `- [${t(service.title, locale)}](${abs(servicePath(locale, service))}): ${t(service.short, locale)}`
    ),
    `- [All services](${abs(servicesHubPath(locale))})`,
    "",
    "## Service area",
    "",
    ...site.locations.map((location) => `- [${location.name}](${abs(locationPath(locale, location.id))}): ${location.detail}`),
    `- [Full service area](${abs(serviceAreaPath(locale))})`,
    "",
    "## Company",
    "",
    `- [About](${abs(localizedPath(locale, "about"))}): who runs the business and how it works`,
    `- [Questions and answers](${abs(localizedPath(locale, "faq"))}): booking, prices, service area`,
    `- [Contact](${abs(localizedPath(locale, "contact"))}): phone, email, opening hours and the estimate request form`,
    "",
    ...(posts.length
      ? ["## Guides", "", ...posts.slice(0, 20).map((post) => `- [${post.data.title}](${abs(blogPostPath(locale, post.key))}): ${post.data.description}`), ""]
      : []),
    "## Optional",
    "",
    `- [Full site as Markdown](${siteUrl}/llms-full.txt)`,
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    ...siteConfig.locales.filter((l) => l.code !== locale).map((l) => `- [${l.label} version](${abs(localizedPath(l.code))})`),
    ""
  ].filter((line, i, all) => !(line === "" && all[i - 1] === ""));

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
