import { handle } from "../../edge/markdown.js";

export default (request, context) => {
  if (request.headers.get("x-markdown-internal")) return context.next();
  return handle(
    request,
    (url) => fetch(url, { headers: { "x-markdown-internal": "1" } }),
    () => context.next()
  );
};

export const config = { path: "/*", excludedPath: ["/_astro/*", "/fonts/*"] };
