import "server-only";
import { slugify } from "@/lib/slug";

export type TocItem = { id: string; text: string };

const decode = (s: string) =>
  s.replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const stripTags = (html: string) => decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

/**
 * Gives every H2 in the post an id and returns the Table of Contents. Ids come from the heading text
 * (e.g. #why-digital-transformation-is-no-longer-optional), so links to a section stay readable.
 */
export function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const text = stripTags(inner);
    if (!text) return `<h2>${inner}</h2>`;
    const base = slugify(text).slice(0, 80) || "section";
    let id = base;
    for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

type JsonNode = { type?: string; text?: string; content?: JsonNode[] };

const textOf = (n: JsonNode): string =>
  n.type === "text" ? n.text ?? "" : (n.content ?? []).map(textOf).join(n.content?.some((c) => c.type !== "text") ? " " : "");

/** Question/answer pairs from the post's FAQ blocks, for FAQPage structured data. */
export function faqFromContent(content: unknown): { question: string; answer: string }[] {
  const out: { question: string; answer: string }[] = [];
  const walk = (n: JsonNode) => {
    if (n.type === "faqItem") {
      const q = n.content?.find((c) => c.type === "faqQuestion");
      const a = n.content?.find((c) => c.type === "faqAnswer");
      const question = q ? textOf(q).trim() : "";
      const answer = a ? textOf(a).replace(/\s+/g, " ").trim() : "";
      if (question && answer) out.push({ question, answer });
      return;
    }
    n.content?.forEach(walk);
  };
  if (content && typeof content === "object") walk(content as JsonNode);
  return out;
}
