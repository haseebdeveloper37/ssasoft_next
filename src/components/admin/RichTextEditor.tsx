"use client";

import { useEditor, EditorContent, ReactNodeViewRenderer, type Editor, type JSONContent } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect, useRef, useState } from "react";
import { editorExtensions } from "@/lib/editor/extensions";
import { CtaBanner, FaqItem, FaqQuestion } from "@/lib/editor/blocks";
import { uploadImage } from "./uploadImage";
import CtaBannerView from "./editor/CtaBannerView";

// Editor-only tweaks on top of the shared extensions: a form for CTA banners, and FAQ items shown
// open (as plain boxes) while editing; the site publishes them as collapsible <details>.
const clientExtensions = editorExtensions.map((ext) => {
  if (ext.name === "ctaBanner") return CtaBanner.extend({ addNodeView: () => ReactNodeViewRenderer(CtaBannerView) });
  if (ext.name === "faqItem") return FaqItem.extend({ renderHTML: () => ["div", { class: "pc-faq-item" }, 0] });
  if (ext.name === "faqQuestion") return FaqQuestion.extend({ renderHTML: () => ["div", { class: "pc-faq-q" }, 0] });
  return ext;
});

/** Brand colours first; the colour picker allows any other colour. */
const SWATCHES = ["#f5391c", "#2a2f9f", "#108ac1", "#0d1130", "#16a34a", "#6b7086"];
const HIGHLIGHTS = ["#fff3a3", "#ffe1d9", "#dfe4ff", "#d9f2e3", "#e0f2fe"];

type Props = {
  initialContent?: JSONContent | null;
  onChange: (json: JSONContent) => void;
  invalid?: boolean;
  placeholder?: string;
  label?: string;
  minHeight?: number;
};

export default function RichTextEditor({ initialContent, onChange, invalid, placeholder = "Start writing your post…", label = "Post content", minHeight }: Props) {
  const editor = useEditor({
    extensions: [...clientExtensions, Placeholder.configure({ placeholder })],
    content: initialContent ?? "",
    immediatelyRender: false, // avoids SSR hydration mismatch in Next.js
    editorProps: { attributes: { class: "adm-prose", "aria-label": label, ...(minHeight ? { style: `min-height:${minHeight}px` } : {}) } },
    // ProseMirror builds node/mark attrs with Object.create(null). React's server-action serializer
    // only sends plain objects, so it would turn those attrs into unreadable "temporary references"
    // on the server. A JSON round-trip gives plain objects.
    onUpdate: ({ editor }) => onChange(JSON.parse(JSON.stringify(editor.getJSON())) as JSONContent),
  });

  return (
    <div className={`adm-editor${invalid ? " is-invalid" : ""}`}>
      {editor && <Toolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  // No manual re-render needed: TipTap v2's useEditor re-renders on every transaction,
  // so the active states below stay current.

  const btn = (label: string, title: string, run: () => void, active = false, disabled = false) => (
    <button type="button" title={title} aria-label={title} aria-pressed={active} disabled={disabled}
      className={`adm-tb-btn${active ? " is-active" : ""}`} onMouseDown={(e) => e.preventDefault()} onClick={run}>
      {label}
    </button>
  );

  const block =
    editor.isActive("heading", { level: 2 }) ? "h2"
    : editor.isActive("heading", { level: 3 }) ? "h3"
    : editor.isActive("heading", { level: 4 }) ? "h4"
    : "p";

  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL (https://…, /page, or mailto:)", prev ?? "https://");
    if (url === null) return;
    if (url.trim() === "") return void editor.chain().focus().extendMarkRange("link").unsetLink().run();
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const onPickImage = async (file: File | undefined) => {
    if (!file) return;
    const alt = window.prompt("Describe this image (alt text, for accessibility and SEO):", "") ?? "";
    setUploading(true);
    try {
      const media = await uploadImage(file, alt);
      editor.chain().focus().setImage({ src: media.url, alt: media.alt ?? alt }).run();
    } catch (e) {
      window.alert(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="adm-toolbar" role="toolbar" aria-label="Formatting">
      <select aria-label="Text style" value={block} onChange={(e) => {
        const v = e.target.value;
        const chain = editor.chain().focus();
        if (v === "p") chain.setParagraph().run();
        else chain.setHeading({ level: Number(v.slice(1)) as 2 | 3 | 4 }).run();
      }}>
        <option value="p">Paragraph</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
        <option value="h4">Heading 4</option>
      </select>
      <span className="adm-tb-sep" />
      {btn("B", "Bold (Ctrl+B)", () => editor.chain().focus().toggleBold().run(), editor.isActive("bold"))}
      {btn("I", "Italic (Ctrl+I)", () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"))}
      {btn("U", "Underline (Ctrl+U)", () => editor.chain().focus().toggleUnderline().run(), editor.isActive("underline"))}
      {btn("S", "Strikethrough", () => editor.chain().focus().toggleStrike().run(), editor.isActive("strike"))}
      {btn("</>", "Inline code", () => editor.chain().focus().toggleCode().run(), editor.isActive("code"))}
      <ColorMenu label="A" title="Text colour" swatches={SWATCHES}
        current={editor.getAttributes("textStyle").color as string | undefined}
        onPick={(c) => editor.chain().focus().setColor(c).run()}
        onClear={() => editor.chain().focus().unsetColor().run()} />
      <ColorMenu label="▮" title="Highlight" swatches={HIGHLIGHTS} highlight
        current={editor.getAttributes("highlight").color as string | undefined}
        onPick={(c) => editor.chain().focus().setHighlight({ color: c }).run()}
        onClear={() => editor.chain().focus().unsetHighlight().run()} />
      <span className="adm-tb-sep" />
      {btn("🔗", "Insert / edit link", setLink, editor.isActive("link"))}
      {btn("⛓̸", "Remove link", () => editor.chain().focus().unsetLink().run(), false, !editor.isActive("link"))}
      <span className="adm-tb-sep" />
      {btn("• List", "Bulleted list", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
      {btn("1. List", "Numbered list", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
      {btn("❝", "Quote", () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"))}
      {btn("{ }", "Code block", () => editor.chain().focus().toggleCodeBlock().run(), editor.isActive("codeBlock"))}
      {btn("―", "Horizontal line", () => editor.chain().focus().setHorizontalRule().run())}
      <select aria-label="Insert block" value="" onChange={(e) => {
        const v = e.target.value;
        e.target.value = "";
        const chain = editor.chain().focus();
        if (v === "table") chain.insertTable({ rows: 3, cols: 2, withHeaderRow: true }).run();
        else if (v === "cta") chain.insertCtaBanner().run();
        else if (v === "faq") chain.insertFaq().run();
      }}>
        <option value="">＋ Insert block…</option>
        <option value="table">Table</option>
        <option value="cta">CTA banner</option>
        <option value="faq">FAQ (questions &amp; answers)</option>
      </select>
      <span className="adm-tb-sep" />
      {btn(uploading ? "Uploading…" : "🖼 Image", "Insert image", () => fileRef.current?.click(), false, uploading)}
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" hidden
        onChange={(e) => onPickImage(e.target.files?.[0])} />
      <span className="adm-tb-sep" />
      {editor.isActive("table") && (
        <span className="adm-tb-context" role="group" aria-label="Table">
          <span className="adm-tb-label">Table:</span>
          {btn("+ Row", "Add row below", () => editor.chain().focus().addRowAfter().run())}
          {btn("+ Col", "Add column to the right", () => editor.chain().focus().addColumnAfter().run())}
          {btn("− Row", "Delete row", () => editor.chain().focus().deleteRow().run())}
          {btn("− Col", "Delete column", () => editor.chain().focus().deleteColumn().run())}
          {btn("Header", "Turn the first row into a header (or back)", () => editor.chain().focus().toggleHeaderRow().run())}
          {btn("Delete table", "Delete the whole table", () => editor.chain().focus().deleteTable().run())}
        </span>
      )}
      {editor.isActive("faqList") && (
        <span className="adm-tb-context" role="group" aria-label="FAQ">
          <span className="adm-tb-label">FAQ:</span>
          {btn("+ Question", "Add a question below this one", () => editor.chain().focus().addFaqQuestion().run())}
          {btn("Remove question", "Remove this question and its answer", () => removeFaqItem(editor))}
        </span>
      )}
      <span className="adm-tb-sep" />
      {btn("↶", "Undo (Ctrl+Z)", () => editor.chain().focus().undo().run(), false, !editor.can().undo())}
      {btn("↷", "Redo (Ctrl+Y)", () => editor.chain().focus().redo().run(), false, !editor.can().redo())}
    </div>
  );
}

/** Deletes the FAQ item around the cursor (or the whole FAQ when it is the last one). */
function removeFaqItem(editor: Editor) {
  const { $from } = editor.state.selection;
  for (let d = $from.depth; d > 0; d--) {
    if ($from.node(d).type.name !== "faqItem") continue;
    const list = $from.node(d - 1);
    const [from, to] = list.childCount > 1 ? [$from.before(d), $from.after(d)] : [$from.before(d - 1), $from.after(d - 1)];
    editor.chain().focus().deleteRange({ from, to }).run();
    return;
  }
}

/** A toolbar button that opens a small palette: preset swatches, a picker for any colour, and "None". */
function ColorMenu({ label, title, swatches, current, onPick, onClear, highlight }: {
  label: string; title: string; swatches: string[]; current?: string; highlight?: boolean;
  onPick: (color: string) => void; onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  return (
    <span className="adm-color" ref={ref}>
      <button type="button" title={title} aria-label={title} aria-expanded={open} className="adm-tb-btn"
        onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen(!open)}>
        <span className="adm-color-label" style={highlight ? { background: current ?? "#fff3a3" } : { color: current ?? "inherit" }}>{label}</span>
        <span className="adm-color-bar" style={{ background: current ?? (highlight ? "#fff3a3" : "#0d1130") }} />
      </button>
      {open && (
        <span className="adm-color-pop" role="dialog" aria-label={title}>
          {swatches.map((c) => (
            <button key={c} type="button" className="adm-swatch" style={{ background: c }} title={c} aria-label={`${title} ${c}`}
              onMouseDown={(e) => e.preventDefault()} onClick={() => { onPick(c); setOpen(false); }} />
          ))}
          <label className="adm-swatch adm-swatch-custom" title="Any colour…">
            <span aria-hidden="true">＋</span>
            <input type="color" aria-label={`${title}: any colour`} defaultValue={current ?? swatches[0]}
              onChange={(e) => onPick(e.target.value)} />
          </label>
          <button type="button" className="adm-swatch-none" onMouseDown={(e) => e.preventDefault()} onClick={() => { onClear(); setOpen(false); }}>None</button>
        </span>
      )}
    </span>
  );
}
