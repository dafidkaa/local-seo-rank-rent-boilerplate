import { createMarkdownProcessor } from "@astrojs/markdown-remark";

let processor: Awaited<ReturnType<typeof createMarkdownProcessor>> | undefined;

export async function renderMarkdown(source: string) {
  processor ??= await createMarkdownProcessor();
  const { code } = await processor.render(source);
  return code;
}

export const fillTokens = (text: string, tokens: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match);
