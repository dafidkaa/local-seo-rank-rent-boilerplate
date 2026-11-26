/**
 * Markdown for agents — shared logic for the Cloudflare Pages and Netlify edge
 * handlers. Implements the Dualmark AEO conventions on top of the static
 * `.md` twins that `npm run build` writes next to every page:
 *
 *   GET /en/contact/  with  Accept: text/markdown   → the body of /en/contact.md
 *   GET /en/contact.md                              → Markdown with token count
 *   GET /en/contact/  (HTML)                        → adds Link: <…md>; rel="alternate"
 */

export const twinPath = (pathname) => (pathname === "/" ? "/index.md" : `${pathname.replace(/\/$/, "")}.md`);

export const isPagePath = (pathname) => !/\.[a-z0-9]+$/i.test(pathname);

export function prefersMarkdown(accept) {
  if (!accept) return false;
  let markdown = -1;
  let html = -1;
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().split(";");
    const q = Number((params.find((p) => p.trim().startsWith("q=")) ?? "q=1").split("=")[1]);
    if (type.trim().toLowerCase() === "text/markdown") markdown = Math.max(markdown, q);
    if (type.trim().toLowerCase() === "text/html") html = Math.max(html, q);
  }
  return markdown > 0 && markdown >= html;
}

export async function asMarkdown(response) {
  const body = await response.text();
  const headers = new Headers(response.headers);
  headers.set("Content-Type", "text/markdown; charset=utf-8");
  headers.set("X-Markdown-Tokens", String(Math.ceil(body.length / 4)));
  headers.set("X-Robots-Tag", "noindex");
  headers.set("X-AEO-Version", "1.0");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Vary", "Accept");
  headers.delete("Content-Length");
  headers.delete("Content-Encoding");
  headers.delete("ETag");
  return new Response(body, { status: 200, headers });
}

export function withAlternateLink(response, pathname) {
  const type = response.headers.get("Content-Type") ?? "";
  if (!type.includes("text/html") || response.status !== 200) return response;
  const headers = new Headers(response.headers);
  headers.append("Link", `<${twinPath(pathname)}>; rel="alternate"; type="text/markdown"`);
  headers.append("Vary", "Accept");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

/**
 * @param {Request} request
 * @param {(request?: Request | URL | string) => Promise<Response>} fetchAsset  fetches a static asset by URL
 * @param {() => Promise<Response>} next  continues to the static response for this request
 */
export async function handle(request, fetchAsset, next) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return next();

  if (isPagePath(url.pathname) && prefersMarkdown(request.headers.get("Accept"))) {
    const twin = await fetchAsset(new URL(twinPath(url.pathname), url));
    if (twin.ok) return asMarkdown(twin);
  }

  const response = await next();
  if (url.pathname.endsWith(".md") && response.ok) return asMarkdown(response);
  if (isPagePath(url.pathname)) return withAlternateLink(response, url.pathname);
  return response;
}
