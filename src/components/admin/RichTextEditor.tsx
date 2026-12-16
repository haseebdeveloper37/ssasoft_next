"use client";

import { useEditor, EditorContent, type Editor, type JSONContent } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import { useRef, useState } from "react";
import { editorExtensions } from "@/lib/editor/extensions";
import { uploadImage } from "./uploadImage";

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
    extensions: [...editorExtensions, Placeholder.configure({ placeholder })],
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
      <span className="adm-tb-sep" />
      {btn("🔗", "Insert / edit link", setLink, editor.isActive("link"))}
      {btn("⛓̸", "Remove link", () => editor.chain().focus().unsetLink().run(), false, !editor.isActive("link"))}
      <span className="adm-tb-sep" />
      {btn("• List", "Bulleted list", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
      {btn("1. List", "Numbered list", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
      {btn("❝", "Quote", () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"))}
      {btn("{ }", "Code block", () => editor.chain().focus().toggleCodeBlock().run(), editor.isActive("codeBlock"))}
      {btn("―", "Horizontal line", () => editor.chain().focus().setHorizontalRule().run())}
      <span className="adm-tb-sep" />
      {btn(uploading ? "Uploading…" : "🖼 Image", "Insert image", () => fileRef.current?.click(), false, uploading)}
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" hidden
        onChange={(e) => onPickImage(e.target.files?.[0])} />
      <span className="adm-tb-sep" />
      {btn("↶", "Undo (Ctrl+Z)", () => editor.chain().focus().undo().run(), false, !editor.can().undo())}
      {btn("↷", "Redo (Ctrl+Y)", () => editor.chain().focus().redo().run(), false, !editor.can().redo())}
    </div>
  );
}
