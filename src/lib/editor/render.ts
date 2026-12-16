import "server-only";
import { generateHTML } from "@tiptap/html";
import { editorExtensions } from "@/lib/editor/extensions";

// The browser sends TipTap JSON. Never trust it (or browser-made HTML): rebuild a clean document
// with only the node and mark types the editor offers, then render HTML on the server.

type Mark = { type: string; attrs?: Record<string, unknown> };
type Node = { type: string; attrs?: Record<string, unknown>; content?: Node[]; marks?: Mark[]; text?: string };

const NODE_TYPES = new Set([
  "doc", "paragraph", "text", "heading", "bulletList", "orderedList", "listItem",
  "blockquote", "codeBlock", "horizontalRule", "hardBreak", "image",
]);
const MARK_TYPES = new Set(["bold", "italic", "underline", "strike", "code", "link"]);

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const SAFE_IMG_SRC = /^(\/uploads\/[a-z0-9/._-]+|https:\/\/[^\s"'<>]+)$/i;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : null);

function cleanMarks(marks: unknown): Mark[] | undefined {
  if (!Array.isArray(marks)) return undefined;
  const out: Mark[] = [];
  for (const m of marks as Mark[]) {
    if (!m || typeof m.type !== "string" || !MARK_TYPES.has(m.type)) continue;
    if (m.type === "link") {
      const href = str(m.attrs?.href, 2048)?.trim();
      if (!href || !SAFE_HREF.test(href)) continue;
      out.push({ type: "link", attrs: { href } });
    } else out.push({ type: m.type });
  }
  return out.length ? out : undefined;
}

function cleanNode(node: unknown): Node | null {
  if (!node || typeof node !== "object") return null;
  const n = node as Node;
  if (typeof n.type !== "string" || !NODE_TYPES.has(n.type)) return null;

  if (n.type === "text") {
    if (typeof n.text !== "string" || !n.text) return null;
    return { type: "text", text: n.text, marks: cleanMarks(n.marks) };
  }

  const out: Node = { type: n.type };
  if (n.type === "heading") {
    const level = Number(n.attrs?.level);
    out.attrs = { level: [2, 3, 4].includes(level) ? level : 2 };
  } else if (n.type === "orderedList") {
    const start = Number(n.attrs?.start);
    out.attrs = { start: Number.isInteger(start) && start > 0 ? start : 1 };
  } else if (n.type === "codeBlock") {
    const lang = str(n.attrs?.language, 30);
    out.attrs = { language: lang && /^[a-z0-9+#-]+$/i.test(lang) ? lang : null };
  } else if (n.type === "image") {
    const src = str(n.attrs?.src, 2048)?.trim();
    if (!src || !SAFE_IMG_SRC.test(src)) return null;
    out.attrs = { src, alt: str(n.attrs?.alt, 500) ?? "", title: str(n.attrs?.title, 255) };
    return out;
  }

  if (Array.isArray(n.content)) {
    const children = n.content.map(cleanNode).filter((c): c is Node => c !== null);
    if (children.length) out.content = children;
  }
  return out;
}

export type RenderedContent = { json: Node; html: string; text: string };

/** All the text inside a node, with line breaks where blocks or hard breaks were. */
function plainText(node: Node): string {
  if (node.type === "text") return node.text ?? "";
  if (node.type === "hardBreak") return "\n";
  const inner = (node.content ?? []).map(plainText);
  const isBlockParent = (node.content ?? []).some((c) => c.type !== "text" && c.type !== "hardBreak");
  return inner.join(isBlockParent ? "\n" : "");
}

/** Plain-text paragraphs (lines kept with hard breaks) that the schema always accepts. */
function asParagraphs(node: Node): Node[] {
  return plainText(node)
    .split(/\n{2,}/)
    .map((block) => block.split("\n").map((l) => l.trim()).filter(Boolean))
    .filter((lines) => lines.length)
    .map((lines) => ({
      type: "paragraph",
      content: lines.flatMap((line, i) => (i ? [{ type: "hardBreak" }, { type: "text", text: line }] : [{ type: "text", text: line }])),
    }));
}

const renderDoc = (content: Node[]) => generateHTML({ type: "doc", content }, editorExtensions);

/**
 * Sanitises editor JSON and renders it to HTML. Throws only if the input isn't a TipTap document at all.
 * Content pasted from Word, Google Docs or WordPress can produce structures the schema rejects; instead
 * of refusing the whole save, any top-level block that fails is kept as plain text.
 */
export function renderEditorContent(input: unknown): RenderedContent {
  const doc = cleanNode(input);
  if (!doc || doc.type !== "doc") throw new Error("Invalid editor content.");
  if (!doc.content) doc.content = [{ type: "paragraph" }];

  let html: string;
  try {
    html = renderDoc(doc.content);
  } catch (err) {
    console.warn("[editor] some blocks could not be rendered; keeping them as plain text:", err instanceof Error ? err.message : err);
    doc.content = doc.content.flatMap((block) => {
      try {
        renderDoc([block]);
        return [block];
      } catch {
        return asParagraphs(block);
      }
    });
    if (!doc.content.length) doc.content = [{ type: "paragraph" }];
    html = renderDoc(doc.content);
  }
  const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  return { json: doc, html, text };
}
