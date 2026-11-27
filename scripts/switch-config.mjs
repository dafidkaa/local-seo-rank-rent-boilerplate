#!/usr/bin/env node
import { copyFile, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { projectRoot } from "./lib/load-config.mjs";

const CONFIGS = path.join(projectRoot, "configs");
const TARGET = path.join(projectRoot, "src/site.config.ts");
const REQUIRED_EXPORTS = ["siteConfig", "allServices", "type Locale", "type ServiceItem", "type LocationItem"];
const REQUIRED_KEYS = ["hero", "facts", "commitments", "faq", "reviews", "ai", "locations", "mainServices", "secondaryCategories", "blogCategories"];

const available = (await readdir(CONFIGS)).filter((f) => f.endsWith(".config.ts")).map((f) => f.replace(".config.ts", "")).sort();
const name = process.argv[2];

if (!name || name === "--list") {
  console.log(`Available configs:\n${available.map((n) => `  ${n}`).join("\n")}\n\nUsage: node scripts/switch-config.mjs <name>`);
  process.exit(name ? 0 : 1);
}
if (!available.includes(name)) {
  console.error(`No config named "${name}". Available: ${available.join(", ")}`);
  process.exit(1);
}

const source = path.join(CONFIGS, `${name}.config.ts`);
const text = await readFile(source, "utf8");
const missing = [
  ...REQUIRED_EXPORTS.filter((e) => !new RegExp(`export\\s+(const\\s+)?${e.replace("type ", "type\\s+")}\\b`).test(text)).map((e) => `export ${e}`),
  ...REQUIRED_KEYS.filter((k) => !new RegExp(`^\\s{2}${k}\\s*:`, "m").test(text)).map((k) => `siteConfig.${k}`)
];
if (missing.length) {
  console.error(`configs/${name}.config.ts does not match the current config shape. Missing:\n${missing.map((m) => `  - ${m}`).join("\n")}\nUse src/site.config.ts (or configs/plumbing-austin.config.ts) as the reference.`);
  process.exit(1);
}

await copyFile(source, TARGET);
console.log(`Active config is now "${name}" (src/site.config.ts).`);

try {
  const { ensureFonts } = await import("./fonts.mjs");
  await ensureFonts({ force: true });
} catch (err) {
  console.warn(`Fonts were not refreshed (${err.message}). Run "npm run fonts" when online.`);
}
console.log(`Next: "npm run dev" to preview or "npm run build" to build and verify.`);
