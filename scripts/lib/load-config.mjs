import { build } from "esbuild";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export const projectRoot = root;

export async function loadSiteConfig(file = "src/site.config.ts") {
  const result = await build({
    entryPoints: [path.join(root, file)],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    logLevel: "silent",
    alias: { "@": path.join(root, "src") }
  });
  const dir = path.join(root, "node_modules/.cache/site-config");
  await mkdir(dir, { recursive: true });
  const out = path.join(dir, `config-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  await writeFile(out, result.outputFiles[0].text);
  try {
    return await import(pathToFileURL(out).href);
  } finally {
    await rm(out, { force: true });
  }
}
