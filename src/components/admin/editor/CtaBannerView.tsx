"use client";

import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";

/** In-editor form for a CTA banner; the published version is styled by the site (.pc-cta). */
export default function CtaBannerView({ node, updateAttributes, deleteNode, selected }: NodeViewProps) {
  const a = node.attrs as { title: string; text: string; buttonLabel: string; buttonUrl: string };
  const field = (key: keyof typeof a, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="adm-cta-field">
      <span>{label}</span>
      <input value={a[key] ?? ""} onChange={(e) => updateAttributes({ [key]: e.target.value })} {...props} />
    </label>
  );
  return (
    <NodeViewWrapper className={`adm-cta-block${selected ? " is-selected" : ""}`} contentEditable={false} data-drag-handle="">
      <div className="adm-cta-head">
        <strong>CTA banner</strong>
        <button type="button" className="adm-link-danger" onClick={deleteNode}>Remove</button>
      </div>
      <div className="adm-cta-grid">
        {field("title", "Heading", { maxLength: 200 })}
        {field("buttonLabel", "Button text", { maxLength: 80 })}
        {field("text", "Text", { maxLength: 600 })}
        {field("buttonUrl", "Button link", { maxLength: 2048, placeholder: "/contact-us/ or https://…" })}
      </div>
    </NodeViewWrapper>
  );
}
