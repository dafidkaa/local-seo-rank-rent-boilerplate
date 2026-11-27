import { fromHtml } from "hast-util-from-html";

const SKIP = new Set(["script", "style", "noscript", "svg", "nav", "form", "dialog", "iframe", "button", "template", "picture", "img", "video", "audio", "canvas", "input", "select", "textarea"]);
const BLOCK = new Set(["p", "div", "section", "article", "header", "footer", "main", "aside", "figure", "figcaption", "address", "li", "ul", "ol", "dl", "dt", "dd", "table", "blockquote", "details", "summary", "h1", "h2", "h3", "h4", "h5", "h6", "nav"]);

const clean = (text) => text.replace(/\s+/g, " ");
const esc = (text) => text.replace(/([\\`*_[\]])/g, "\\$1");

export function findAll(node, test, out = []) {
  if (node.type === "element" && test(node)) out.push(node);
  for (const child of node.children ?? []) findAll(child, test, out);
  return out;
}

export const find = (node, test) => findAll(node, test)[0];

export const textOf = (node) => {
  if (node.type === "text") return node.value;
  if (node.type === "element" && SKIP.has(node.tagName)) return "";
  return (node.children ?? []).map(textOf).join("");
};

function inline(node, ctx) {
  if (node.type === "text") return esc(clean(node.value));
  if (node.type !== "element" || SKIP.has(node.tagName)) return "";
  if (node.properties?.ariaHidden === "true" || node.properties?.hidden !== undefined) return "";
  const inner = () => (node.children ?? []).map((c) => inline(c, ctx)).join("");
  switch (node.tagName) {
    case "a": {
      const href = node.properties?.href;
      const groups = leafGroups(node, ctx);
      const label = clean(groups.length > 1 ? groups[0] : inner()).trim();
      const rest = groups.length > 1 ? `: ${groups.slice(1).join(" ")}` : "";
      if (!label) return "";
      if (!href || String(href).startsWith("#")) return `${label}${rest}`;
      return `[${label}](${new URL(String(href), ctx.base).toString()})${rest}`;
    }
    case "strong":
    case "b": {
      const t = inner().trim();
      return t ? `**${t}**` : "";
    }
    case "em":
    case "i": {
      const t = inner().trim();
      return t ? `*${t}*` : "";
    }
    case "code":
      return `\`${textOf(node)}\``;
    case "br":
      return "\n";
    case "time":
    case "span":
    case "small":
    case "abbr":
    case "label":
    default:
      return inner();
  }
}

function leafGroups(node, ctx) {
  const groups = [];
  const visit = (n) => {
    if (n.type !== "element" || SKIP.has(n.tagName) || n.properties?.ariaHidden === "true") return;
    const elementChildren = (n.children ?? []).filter((c) => c.type === "element" && !SKIP.has(c.tagName));
    if (elementChildren.length === 0) {
      const text = clean(textOf(n)).trim();
      if (text) groups.push(esc(text));
    } else elementChildren.forEach(visit);
  };
  (node.children ?? []).forEach(visit);
  return groups;
}

const hasBlockChild = (node) => (node.children ?? []).some((c) => c.type === "element" && BLOCK.has(c.tagName));

function block(node, ctx, out) {
  if (node.type === "text") {
    const t = esc(clean(node.value)).trim();
    if (t) out.push(t);
    return;
  }
  if (node.type !== "element" || SKIP.has(node.tagName)) return;
  if (node.properties?.ariaHidden === "true" || node.properties?.hidden !== undefined) return;
  const tag = node.tagName;

  if (/^h[1-6]$/.test(tag)) {
    const t = clean(inline(node, ctx)).trim();
    if (t) out.push(`${"#".repeat(Number(tag[1]))} ${t}`);
    return;
  }
  if (tag === "p" || tag === "summary" || tag === "figcaption" || tag === "dt" || tag === "dd") {
    const t = clean(inline(node, ctx)).trim();
    if (!t) return;
    out.push(tag === "summary" ? `### ${t}` : tag === "dt" ? `**${t}**` : t);
    return;
  }
  if (tag === "ul" || tag === "ol") {
    const items = (node.children ?? []).filter((c) => c.type === "element" && c.tagName === "li");
    const lines = items
      .map((li, i) => {
        const parts = [];
        if (hasBlockChild(li)) (li.children ?? []).forEach((c) => block(c, ctx, parts));
        else parts.push(clean(inline(li, ctx)).trim());
        const text = parts.filter(Boolean).join(" — ").replace(/\n+/g, " ");
        return text ? `${tag === "ol" ? `${i + 1}.` : "-"} ${text.replace(/^#+\s*/, "").replace(/ — #+\s*/g, " — ")}` : "";
      })
      .filter(Boolean);
    if (lines.length) out.push(lines.join("\n"));
    return;
  }
  if (tag === "dl") {
    const rows = [];
    const collect = (n) => {
      for (const c of n.children ?? []) {
        if (c.type !== "element") continue;
        if (c.tagName === "dt") rows.push({ dt: clean(inline(c, ctx)).trim(), dd: [] });
        else if (c.tagName === "dd" && rows.length) rows[rows.length - 1].dd.push(clean(inline(c, ctx)).trim());
        else collect(c);
      }
    };
    collect(node);
    const lines = rows.filter((r) => r.dt).map((r) => `- **${r.dt}:** ${r.dd.join(" ")}`);
    if (lines.length) out.push(lines.join("\n"));
    return;
  }
  if (tag === "blockquote") {
    const parts = [];
    (node.children ?? []).forEach((c) => block(c, ctx, parts));
    if (parts.length) out.push(parts.map((p) => `> ${p}`).join("\n>\n"));
    return;
  }
  if (tag === "table") {
    const rows = findAll(node, (n) => n.tagName === "tr").map((tr) =>
      (tr.children ?? []).filter((c) => c.type === "element" && (c.tagName === "td" || c.tagName === "th")).map((c) => clean(inline(c, ctx)).trim().replace(/\|/g, "\\|"))
    );
    if (!rows.length) return;
    const [head, ...body] = rows;
    out.push([`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...body.map((r) => `| ${r.join(" | ")} |`)].join("\n"));
    return;
  }
  if (tag === "a" && hasBlockChild(node)) {
    const parts = [];
    (node.children ?? []).forEach((c) => block(c, ctx, parts));
    const href = node.properties?.href;
    if (parts.length && href) {
      const url = new URL(String(href), ctx.base).toString();
      parts[0] = parts[0].replace(/^(#+ )?(.*)$/s, (_, marks = "", text) => `${marks}[${text}](${url})`);
    }
    out.push(...parts);
    return;
  }
  if (tag === "hr") {
    out.push("---");
    return;
  }
  if (!hasBlockChild(node) && !BLOCK.has(tag)) {
    const t = clean(inline(node, ctx)).trim();
    if (t) out.push(t);
    return;
  }
  if (!hasBlockChild(node)) {
    const t = clean(inline(node, ctx)).trim();
    if (t) out.push(t);
    return;
  }
  (node.children ?? []).forEach((c) => block(c, ctx, out));
}

export function parsePage(html) {
  const tree = fromHtml(html, { fragment: false });
  const head = find(tree, (n) => n.tagName === "head");
  const meta = (name, attr = "name") =>
    find(head ?? tree, (n) => n.tagName === "meta" && n.properties?.[attr] === name)?.properties?.content;
  const links = findAll(head ?? tree, (n) => n.tagName === "link");
  const rel = (value) => links.find((l) => (l.properties?.rel ?? []).includes(value));
  return {
    tree,
    title: textOf(find(head ?? tree, (n) => n.tagName === "title") ?? { children: [] }).trim(),
    description: meta("description") ?? "",
    robots: meta("robots") ?? "",
    canonical: rel("canonical")?.properties?.href,
    modified: meta("article:modified_time", "property"),
    lang: find(tree, (n) => n.tagName === "html")?.properties?.lang,
    alternates: links
      .filter((l) => (l.properties?.rel ?? []).includes("alternate") && l.properties?.hrefLang)
      .map((l) => ({ lang: l.properties.hrefLang, href: l.properties.href })),
    markdown: links.find((l) => l.properties?.type === "text/markdown")?.properties?.href
  };
}

export function mainToMarkdown(page) {
  const main = find(page.tree, (n) => n.tagName === "main");
  if (!main) return "";
  const out = [];
  block(main, { base: page.canonical }, out);
  const deduped = out.filter((chunk, i) => chunk && chunk !== out[i - 1]);
  const header = [`> ${page.description}`, `Source: ${page.canonical}`].filter((l) => l.length > 2).join("\n\n");
  const body = deduped.join("\n\n").replace(/\n{3,}/g, "\n\n");
  return (body.startsWith("# ") ? body.replace(/^(# .*)\n\n/, `$1\n\n${header}\n\n`) : `# ${page.title}\n\n${header}\n\n${body}`).trim() + "\n";
}

export const estimateTokens = (text) => Math.ceil(text.length / 4);
