#!/usr/bin/env node
import { build } from "esbuild";
import { pathToFileURL } from "node:url";
import { mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { loadSiteConfig, projectRoot } from "./lib/load-config.mjs";

const out = path.join(projectRoot, "node_modules/.cache/themes.mjs");
const result = await build({ entryPoints: [path.join(projectRoot, "src/lib/themes.ts")], bundle: true, write: false, format: "esm", logLevel: "silent" });
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, result.outputFiles[0].text);
const { themes, contrastRatio, readableOn } = await import(pathToFileURL(out).href);
await rm(out, { force: true });

const mix = (a, b, pctA) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round((v * pctA + pb[i] * (100 - pctA)) / 100).toString(16).padStart(2, "0")).join("")}`;
};

const { siteConfig } = await loadSiteConfig();
const candidates = { ...themes, "active config (brand)": siteConfig.brand };

let failures = 0;
for (const [name, t] of Object.entries(candidates)) {
  const paper = t.light;
  const sunk = mix(t.primary, t.light, 5);
  const muted = mix(t.dark, t.light, 80);
  const subtle = mix(t.dark, t.light, 68);
  const onBandMuted = mix(t.primary, "#ffffff", 22);
  const accentOnBand = contrastRatio(t.accent, t.primary) >= 3 ? t.accent : t.accentLight;
  const checks = [
    ["ink on paper", t.dark, paper, 7],
    ["muted on paper", muted, paper, 4.5],
    ["muted on sunk", muted, sunk, 4.5],
    ["subtle on paper", subtle, paper, 4.5],
    ["white on band", "#ffffff", t.primary, 4.5],
    ["muted on band", onBandMuted, t.primary, 4.5],
    ["muted on footer", onBandMuted, t.dark, 4.5],
    ["button label", readableOn(t.accent, t.dark), t.accent, 4.5],
    ["accent on band (large)", accentOnBand, t.primary, 3],
    ["link (primary) on paper", t.primary, paper, 4.5]
  ];
  const bad = checks.filter(([, fg, bg, min]) => contrastRatio(fg, bg) < min);
  failures += bad.length;
  console.log(`${bad.length ? "FAIL" : "ok  "} ${name.padEnd(22)} ${bad.map(([label, fg, bg, min]) => `${label} ${contrastRatio(fg, bg).toFixed(2)}:1 < ${min}`).join("; ")}`);
}
console.log(`\n[themes] ${Object.keys(themes).length} presets and the active config checked, ${failures} contrast failures`);
if (failures) process.exit(1);
