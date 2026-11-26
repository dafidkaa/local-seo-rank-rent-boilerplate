import { handle } from "../edge/markdown.js";

export const onRequest = ({ request, next, env }) => handle(request, (url) => env.ASSETS.fetch(url), next);
