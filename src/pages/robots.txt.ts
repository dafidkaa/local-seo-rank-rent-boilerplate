import { siteConfig } from "@/site.config";
import { siteUrl } from "@/lib/site";

const yn = (value: boolean) => (value ? "yes" : "no");

const SEARCH_AND_ANSWER_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  "Applebot"
];
const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent", "Bytespider", "Amazonbot"];

export function GET() {
  const ai = siteConfig.ai;
  const hidden = siteConfig.locales.map((l) => `Disallow: /${l.code}/thank-you/`).join("\n");
  const group = (bots: string[], rule: string) => `${bots.map((bot) => `User-agent: ${bot}`).join("\n")}\n${rule}`;

  const body = [
    `# ${siteConfig.business.name}`,
    `# Content-Signal (contentsignals.org): search = listing in search results,`,
    `# ai-input = quoting in AI answers, ai-train = model training.`,
    "",
    `User-agent: *\nContent-Signal: search=${yn(ai.search)}, ai-input=${yn(ai.aiInput)}, ai-train=${yn(ai.aiTrain)}\nAllow: /\n${hidden}`,
    "",
    group(SEARCH_AND_ANSWER_BOTS, ai.aiInput ? `Allow: /\n${hidden}` : "Disallow: /"),
    "",
    group(TRAINING_BOTS, ai.aiTrain ? `Allow: /\n${hidden}` : "Disallow: /"),
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    ""
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
