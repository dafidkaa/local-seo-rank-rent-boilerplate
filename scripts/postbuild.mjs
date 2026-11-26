#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadSiteConfig, projectRoot } from "./lib/load-config.mjs";
import { estimateTokens, mainToMarkdown, parsePage } from "./lib/html-to-markdown.mjs";

const DIST = path.join(projectRoot, "dist");
const { siteConfig, allServices } = await loadSiteConfig();
const siteUrl = (process.env.SITE_URL || siteConfig.siteUrl).replace(/\/$/, "");
const b = siteConfig.business;
const defaultLocale = siteConfig.defaultLocale;
const tr = (value, locale = defaultLocale) => value?.[locale] ?? value?.[defaultLocale] ?? "";

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

const pages = [];
for (const file of await walk(DIST)) {
  const rel = `/${path.relative(DIST, path.dirname(file)).split(path.sep).join("/")}/`.replace("//", "/");
  const page = parsePage(await readFile(file, "utf8"));
  if (!page.canonical || new URL(page.canonical).pathname !== rel) continue;
  pages.push({ rel, indexable: !/noindex/.test(page.robots), ...page });
}
pages.sort((a, b2) => a.rel.localeCompare(b2.rel));

// ── Markdown twins (/about/ → /about.md) ──────────────────────────────────────
const twins = [];
for (const page of pages) {
  const markdown = mainToMarkdown(page);
  const twinPath = `${page.rel.replace(/\/$/, "")}.md`;
  const target = path.join(DIST, twinPath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, markdown);
  twins.push({ page: page.rel, twin: twinPath, tokens: estimateTokens(markdown), markdown });
}
const home = twins.find((t) => t.page === `/${defaultLocale}/`);
if (home) await writeFile(path.join(DIST, "index.md"), home.markdown);

// ── sitemap.xml ───────────────────────────────────────────────────────────────
const xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const indexable = pages.filter((page) => page.indexable);
const urls = indexable.map((page) => {
  const alternates = page.alternates
    .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${xmlEscape(a.href)}"/>`)
    .join("\n");
  const lastmod = page.modified ? `\n    <lastmod>${String(page.modified).slice(0, 10)}</lastmod>` : "";
  return `  <url>\n    <loc>${xmlEscape(page.canonical)}</loc>${lastmod}${alternates ? `\n${alternates}` : ""}\n  </url>`;
});
await writeFile(
  path.join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`
);

// ── llms-full.txt (every indexable page as Markdown) ──────────────────────────
const priority = (rel) => (rel.split("/").length <= 3 ? 0 : rel.includes("/blog/") ? 2 : 1);
const indexablePaths = new Set(indexable.map((page) => page.rel));
const defaultTwins = twins
  .filter((t) => t.page.startsWith(`/${defaultLocale}/`) && indexablePaths.has(t.page))
  .sort((a, c) => priority(a.page) - priority(c.page) || a.page.localeCompare(c.page));
await writeFile(
  path.join(DIST, "llms-full.txt"),
  `# ${b.name}\n\n> ${tr(b.description)}\n\nThis file contains every page of ${siteUrl} as Markdown.\n\n---\n\n${defaultTwins.map((t) => t.markdown.trim()).join("\n\n---\n\n")}\n`
);

// ── Agent skills discovery (/.well-known/agent-skills/) ───────────────────────
const contactUrl = `${siteUrl}/${defaultLocale}/contact/`;
const skill = `---
name: request-estimate
description: Request an estimate or a callback from ${b.name} for ${tr(b.primaryService).toLowerCase()} in ${b.serviceArea}. Use when a person asks for a price, a quote, a visit or a callback from this business.
---

# Request an estimate from ${b.name}

${tr(b.description)}

## When to use

The person wants a price, a quote, an appointment or a callback for one of these services:

${allServices.map((s) => `- ${tr(s.title)} (\`${s.id}\`)`).join("\n")}

Service area: ${siteConfig.locations.map((l) => l.name).join(", ")}.

## How

1. Confirm with the person which service they need, where the property is and how urgent it is. Never submit without their explicit go-ahead: the request shares their name and phone number with the business.
2. Open ${contactUrl}. In browsers that support WebMCP the estimate form is exposed as the tool \`request_estimate\`; otherwise fill the form fields:
   - \`name\` (required): the person's full name
   - \`phone\` (required): a number the business can call back
   - \`email\` (optional)
   - \`service\` (required): one of the ids above, or \`other\`
   - \`details\` (optional): what is wrong, where, how urgent
3. Submit the form. A page titled "request received" confirms it was sent.
${b.phone ? `\nFor anything urgent, tell the person to call ${b.phone} instead.${b.emergencyService ? " Emergency calls are answered at any hour." : ""}\n` : ""}
## Do not

- Do not invent prices, availability or arrival times. Only the business can confirm those.
- Do not submit more than one request per person and job.
`;
const skillDir = path.join(DIST, ".well-known/agent-skills/request-estimate");
await mkdir(skillDir, { recursive: true });
await writeFile(path.join(skillDir, "SKILL.md"), skill);
await writeFile(
  path.join(DIST, ".well-known/agent-skills/index.json"),
  JSON.stringify(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: [
        {
          name: "request-estimate",
          type: "skill-md",
          description: `Request an estimate or a callback from ${b.name} for ${tr(b.primaryService).toLowerCase()} in ${b.serviceArea}.`,
          url: "/.well-known/agent-skills/request-estimate/SKILL.md",
          digest: `sha256:${createHash("sha256").update(skill).digest("hex")}`
        }
      ]
    },
    null,
    2
  ) + "\n"
);

// ── _redirects ────────────────────────────────────────────────────────────────
let redirects = "";
try {
  redirects = (await readFile(path.join(projectRoot, "public/_redirects"), "utf8")).trimEnd() + "\n";
} catch {}
if (!/^\/\s/m.test(redirects)) redirects += `/ /${defaultLocale}/ 301\n`;
await writeFile(path.join(DIST, "_redirects"), redirects);

// ── _headers ──────────────────────────────────────────────────────────────────
const i = siteConfig.integrations;
const origin = (url) => {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
};
const analytics = Boolean(i.gtmId || i.ga4MeasurementId || i.googleAdsConversionId);
const csp = {
  "default-src": ["'self'"],
  "script-src": ["'self'", "'unsafe-inline'", analytics && "https://www.googletagmanager.com", i.clarityProjectId && "https://www.clarity.ms", i.metaPixelId && "https://connect.facebook.net"],
  "style-src": ["'self'", "'unsafe-inline'"],
  "font-src": ["'self'"],
  "img-src": ["'self'", "data:", analytics && "https://www.googletagmanager.com https://www.google-analytics.com https://www.google.com https://www.googleadservices.com", i.metaPixelId && "https://www.facebook.com", "https://images.unsplash.com"],
  "connect-src": ["'self'", origin(i.crmWebhookUrl), i.formsubmitEmail && "https://formsubmit.co", analytics && "https://www.google-analytics.com https://www.googletagmanager.com https://region1.google-analytics.com", i.clarityProjectId && "https://*.clarity.ms", i.metaPixelId && "https://www.facebook.com"],
  "frame-src": ["https://www.google.com https://maps.google.com", i.calendlyUrl && "https://calendly.com"],
  "form-action": ["'self'", "mailto:"],
  "base-uri": ["'self'"],
  "object-src": ["'none'"],
  "frame-ancestors": ["'none'"]
};
const cspValue = Object.entries(csp)
  .map(([k, v]) => `${k} ${v.filter(Boolean).join(" ")}`)
  .join("; ");

const homeLinks = [
  `</llms.txt>; rel="describedby"; type="text/plain"`,
  `</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"`,
  `</sitemap.xml>; rel="sitemap"; type="application/xml"`
];
const localeHomes = siteConfig.locales.map((l) => `/${l.code}/`);
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: ${cspValue}
  Vary: Accept

${["/", ...localeHomes]
  .map((p) => `${p}\n${homeLinks.map((l) => `  Link: ${l}`).join("\n")}\n  Link: <${p === "/" ? "/index.md" : `${p.replace(/\/$/, "")}.md`}>; rel="alternate"; type="text/markdown"`)
  .join("\n\n")}

/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex
  X-AEO-Version: 1.0
  Cache-Control: public, max-age=3600

/llms.txt
  Content-Type: text/plain; charset=utf-8
  X-Robots-Tag: noindex

/llms-full.txt
  Content-Type: text/plain; charset=utf-8
  X-Robots-Tag: noindex

/.well-known/agent-skills/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=3600

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
  Access-Control-Allow-Origin: *

/sitemap.xml
  Cache-Control: public, max-age=3600
`;
await writeFile(path.join(DIST, "_headers"), headers);

await writeFile(
  path.join(DIST, "markdown-manifest.json"),
  JSON.stringify(Object.fromEntries(twins.map((t) => [t.twin, t.tokens])), null, 0) + "\n"
);

console.log(
  `[postbuild] ${twins.length} Markdown twins, sitemap.xml (${indexable.length} URLs), llms-full.txt, agent skill, _headers, _redirects`
);
