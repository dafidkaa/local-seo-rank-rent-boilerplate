#!/usr/bin/env node
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { projectRoot } from "./lib/load-config.mjs";
import { find, findAll, parsePage, textOf } from "./lib/html-to-markdown.mjs";

const DIST = path.join(projectRoot, "dist");
const exists = (p) => access(p).then(() => true, () => false);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const rawText = (node) =>
  node.type === "text" ? node.value : ["script", "style", "svg"].includes(node.tagName) ? "" : (node.children ?? []).map(rawText).join("");

const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();
let wordTotal = 0;
let pageCount = 0;

for (const file of await walk(DIST)) {
  const rel = "/" + path.relative(DIST, file).split(path.sep).join("/");
  const page = parsePage(await readFile(file, "utf8"));
  const fail = (msg) => errors.push(`${rel}: ${msg}`);
  const warn = (msg) => warnings.push(`${rel}: ${msg}`);
  const main = find(page.tree, (n) => n.tagName === "main");
  if (!main) continue;
  pageCount++;
  const noindex = /noindex/.test(page.robots);

  if (!page.lang) fail("missing <html lang>");
  if (!page.title) fail("missing <title>");
  else if (page.title.length > 65) warn(`title is ${page.title.length} characters (aim for 65 or fewer)`);
  if (!page.description) fail("missing meta description");
  else if (page.description.length < 50 || page.description.length > 165) warn(`meta description is ${page.description.length} characters (aim for 50-160)`);
  if (!page.canonical || !/^https?:\/\//.test(page.canonical)) fail("canonical is missing or not absolute");

  if (!noindex) {
    if (titles.has(page.title)) fail(`duplicate <title> (also on ${titles.get(page.title)})`);
    titles.set(page.title, rel);
    if (descriptions.has(page.description)) warn(`duplicate meta description (also on ${descriptions.get(page.description)})`);
    descriptions.set(page.description, rel);
  }

  const h1 = findAll(page.tree, (n) => n.tagName === "h1");
  if (h1.length !== 1) fail(`${h1.length} <h1> elements (need exactly 1)`);

  let last = 0;
  for (const h of findAll(main, (n) => /^h[1-6]$/.test(n.tagName))) {
    const level = Number(h.tagName[1]);
    if (last && level > last + 1) warn(`heading jumps from h${last} to h${level} ("${textOf(h).trim().slice(0, 40)}")`);
    last = level;
  }

  const text = textOf(main).replace(/\s+/g, " ");
  const placeholder = text.match(/\{[a-zA-Z]+\}/);
  if (placeholder) fail(`unfilled placeholder ${placeholder[0]}`);
  if (/\bundefined\b|\[object Object\]|\bNaN\b/.test(text)) fail("renders 'undefined', 'NaN' or '[object Object]'");
  const rawKey = text.match(/\b(?:nav|home|pages|form|cta|blog|footer|hours|header|reviews)\.[a-zA-Z]+(?:\.[a-zA-Z]+)+\b/);
  if (rawKey) fail(`raw i18n key in text: ${rawKey[0]}`);
  const words = text.split(" ").filter(Boolean).length;
  wordTotal += words;
  if (!noindex && words < 120 && !/\/contact\//.test(rel)) warn(`only ${words} words of main content (thin page)`);

  for (const img of findAll(page.tree, (n) => n.tagName === "img")) {
    const p = img.properties ?? {};
    if (p.alt === undefined) fail(`<img> without alt (${String(p.src).slice(0, 60)})`);
    if (!p.width || !p.height) fail(`<img> without width/height (${String(p.src).slice(0, 60)})`);
  }
  const eager = findAll(page.tree, (n) => n.tagName === "img" && n.properties?.fetchPriority === "high");
  if (eager.length > 1) warn(`${eager.length} images with fetchpriority="high" (keep it to the LCP image)`);

  for (const el of findAll(page.tree, (n) => n.tagName === "a" || n.tagName === "button")) {
    const name = (rawText(el).trim() || el.properties?.ariaLabel || "").toString();
    const hasImg = find(el, (n) => n.tagName === "img" && n.properties?.alt);
    if (!name && !hasImg) fail(`<${el.tagName}> without an accessible name`);
  }

  for (const a of findAll(page.tree, (n) => n.tagName === "a" && typeof n.properties?.href === "string")) {
    const href = a.properties.href;
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const clean = decodeURIComponent(href.split("#")[0].split("?")[0]);
    const target = clean.endsWith("/") ? path.join(DIST, clean, "index.html") : path.join(DIST, clean);
    if (!(await exists(target))) fail(`broken internal link ${href}`);
  }

  for (const script of findAll(page.tree, (n) => n.tagName === "script" && n.properties?.type === "application/ld+json")) {
    try {
      const data = JSON.parse(textOf({ type: "element", tagName: "div", children: script.children }));
      const nodes = data["@graph"] ?? [data];
      for (const node of nodes) if (!node["@type"]) fail("JSON-LD node without @type");
    } catch {
      fail("JSON-LD does not parse");
    }
  }

  if (page.markdown) {
    const twin = path.join(DIST, new URL(page.markdown).pathname);
    if (!(await exists(twin))) fail(`markdown twin ${new URL(page.markdown).pathname} was not generated`);
  }
}

for (const required of ["robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "_headers", ".well-known/agent-skills/index.json"]) {
  if (!(await exists(path.join(DIST, required)))) errors.push(`/${required}: missing`);
}

const show = (list, label) => {
  if (!list.length) return;
  console.log(`\n${label} (${list.length})`);
  for (const line of list.slice(0, 40)) console.log(`  ${line}`);
  if (list.length > 40) console.log(`  … and ${list.length - 40} more`);
};
show(warnings, "Warnings");
show(errors, "Errors");
console.log(`\n[verify] ${pageCount} pages, average ${Math.round(wordTotal / Math.max(pageCount, 1))} words, ${errors.length} errors, ${warnings.length} warnings`);
if (errors.length) process.exit(1);
