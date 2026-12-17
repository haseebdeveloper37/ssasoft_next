"use client";

import { useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { uploadImage } from "@/components/admin/uploadImage";
import { slugify } from "@/lib/slug";
import { IMAGE_LIMIT_LABEL } from "@/lib/upload-limits";
import { TECH_LOGOS, type CaseStudyContent, type CsImage } from "@/lib/case-studies/content";
import { saveCaseStudy, trashCaseStudy, type CaseStudyInput } from "./actions";

export type CaseStudyFormValues = {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  clientName: string;
  industryName: string;
  status: "DRAFT" | "PUBLISHED";
  featured: boolean;
  sortOrder: number;
  publishedAt: string | null;
  featuredImage: { id: string; url: string; alt: string } | null;
  content: CaseStudyContent;
  seo: { title: string; description: string; noindex: boolean };
};

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif";

// ─── Small building blocks ────────────────────────────────────────────────────

function Field({ label, hint, value, onChange, rows, maxLength = 500, placeholder }: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number; maxLength?: number; placeholder?: string;
}) {
  return (
    <label>
      <span>{label}{hint && <small> · {hint}</small>}</span>
      {rows
        ? <textarea rows={rows} value={value} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        : <input value={value} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

/** Upload or replace one image; stores url, size and alt text. */
function ImageField({ label, hint, value, onChange }: { label: string; hint?: string; value: CsImage | null; onChange: (v: CsImage | null) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const m = await uploadImage(file, value?.alt ?? "");
      onChange({ url: m.url, alt: value?.alt ?? m.alt ?? "", width: m.width, height: m.height });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  };
  return (
    <div className="adm-cs-image">
      <span className="adm-cs-label">{label}{hint && <small> · {hint}</small>}</span>
      {value ? (
        <div className="adm-cs-image-row">
          {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
          <img src={value.url} alt="" />
          <div>
            <label>Alt text <small>(describe the image for screen readers and Google)</small>
              <input value={value.alt} maxLength={500} onChange={(e) => onChange({ ...value, alt: e.target.value })} />
            </label>
            <div className="adm-row">
              <button type="button" className="adm-link" disabled={busy} onClick={() => ref.current?.click()}>{busy ? "Uploading…" : "Replace"}</button>
              <button type="button" className="adm-link-danger" onClick={() => onChange(null)}>Remove</button>
            </div>
          </div>
        </div>
      ) : (
        <button type="button" className="adm-dropzone" disabled={busy} onClick={() => ref.current?.click()}>
          {busy ? "Uploading…" : "Upload image"}
          <small>JPG, PNG, WebP, GIF or AVIF · max {IMAGE_LIMIT_LABEL}</small>
        </button>
      )}
      <input ref={ref} type="file" hidden accept={ACCEPT} onChange={(e) => pick(e.target.files?.[0])} />
      {error && <p className="adm-field-error">{error}</p>}
    </div>
  );
}

/** A list of items with Add, Remove and Move up/down. */
function Repeater<T>({ label, items, onChange, make, render, addLabel, max = 24, itemTitle }: {
  label?: string; items: T[]; onChange: (items: T[]) => void; make: () => T; render: (item: T, set: (next: T) => void, index: number) => ReactNode;
  addLabel: string; max?: number; itemTitle?: (item: T, index: number) => string;
}) {
  const move = (i: number, by: number) => {
    const next = [...items];
    const [it] = next.splice(i, 1);
    next.splice(i + by, 0, it);
    onChange(next);
  };
  return (
    <div className="adm-cs-repeater">
      {label && <span className="adm-cs-label">{label} <small>({items.length})</small></span>}
      {items.map((item, i) => (
        <div key={i} className="adm-cs-item">
          <div className="adm-cs-item-bar">
            <b>{itemTitle ? itemTitle(item, i) : `#${i + 1}`}</b>
            <span className="adm-row">
              <button type="button" className="adm-link" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">↑</button>
              <button type="button" className="adm-link" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down">↓</button>
              <button type="button" className="adm-link-danger" onClick={() => onChange(items.filter((_, j) => j !== i))}>Remove</button>
            </span>
          </div>
          {render(item, (next) => onChange(items.map((x, j) => (j === i ? next : x))), i)}
        </div>
      ))}
      {items.length < max && <button type="button" className="adm-btn" onClick={() => onChange([...items, make()])}>+ {addLabel}</button>}
    </div>
  );
}

/** One line per entry (tags, short lists). */
function LinesField({ label, hint, items, onChange, max }: { label: string; hint?: string; items: string[]; onChange: (v: string[]) => void; max: number }) {
  return (
    <label>
      <span>{label} <small>· one per line{hint ? `, ${hint}` : ""} (max {max})</small></span>
      <textarea rows={Math.min(Math.max(items.length + 1, 3), 8)} value={items.join("\n")}
        onChange={(e) => onChange(e.target.value.split("\n").slice(0, max))}
        onBlur={(e) => onChange(e.target.value.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, max))} />
    </label>
  );
}

/** A collapsible section panel, with an optional "Show on page" switch. */
function Panel({ title, hint, show, onShow, open, children }: {
  title: string; hint?: string; show?: boolean; onShow?: (v: boolean) => void; open?: boolean; children: ReactNode;
}) {
  return (
    <details className={`adm-cs-panel${show === false ? " is-hidden" : ""}`} open={open}>
      <summary>
        <span>{title}{show === false && <small> · hidden</small>}</span>
        {hint && <small>{hint}</small>}
      </summary>
      <div className="adm-cs-panel-body">
        {onShow && (
          <label className="adm-check"><input type="checkbox" checked={show} onChange={(e) => onShow(e.target.checked)} /> Show this section on the page</label>
        )}
        {children}
      </div>
    </details>
  );
}

/** Eyebrow + heading + intro, shared by most sections. */
function SectionHead({ value, set, intro = true }: { value: { eyebrow: string; heading: string; intro: string }; set: (p: Partial<{ eyebrow: string; heading: string; intro: string }>) => void; intro?: boolean }) {
  return (
    <>
      <div className="adm-grid-2">
        <Field label="Small label above heading" value={value.eyebrow} maxLength={80} onChange={(eyebrow) => set({ eyebrow })} />
        <Field label="Heading" value={value.heading} maxLength={200} onChange={(heading) => set({ heading })} />
      </div>
      {intro && <Field label="Intro" hint="optional; blank line = new paragraph" rows={3} maxLength={2000} value={value.intro} onChange={(v) => set({ intro: v })} />}
    </>
  );
}

const twoDigits = (i: number) => String(i + 1).padStart(2, "0");

// ─── The form ─────────────────────────────────────────────────────────────────

export default function CaseStudyForm({ initial, industries, publicPath }: { initial: CaseStudyFormValues; industries: string[]; publicPath: string }) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof CaseStudyFormValues>(k: K, val: CaseStudyFormValues[K]) => setV((p) => ({ ...p, [k]: val }));
  const sec = <K extends keyof CaseStudyContent>(k: K, patch: Partial<CaseStudyContent[K]>) =>
    setV((p) => ({ ...p, content: { ...p.content, [k]: { ...p.content[k], ...patch } } }));
  const c = v.content;

  const submit = (status: CaseStudyFormValues["status"]) => {
    setMessage(null);
    setErrors({});
    const payload: CaseStudyInput = {
      id: v.id,
      title: v.title,
      slug: v.slug,
      summary: v.summary,
      clientName: v.clientName,
      industryName: v.industryName,
      status,
      featured: v.featured,
      sortOrder: Number(v.sortOrder) || 0,
      featuredImageId: v.featuredImage?.id ?? null,
      featuredImageAlt: v.featuredImage?.alt,
      // Screenshot rows left without an image are dropped rather than failing the save.
      content: { ...v.content, results: { ...v.content.results, images: v.content.results.images.filter(Boolean) } },
      seo: v.seo,
    };
    startTransition(async () => {
      const res = await saveCaseStudy(payload);
      if (!res.ok) {
        setErrors(res.fieldErrors ?? {});
        setMessage({ kind: "error", text: res.error });
        return;
      }
      setV((p) => ({ ...p, id: res.data.id, slug: res.data.slug, status }));
      setSlugTouched(true);
      setMessage({ kind: "ok", text: status === "PUBLISHED" ? "Published. The case study is live." : "Draft saved." });
      if (!v.id) router.replace(`/admin/case-studies/${res.data.id}/`);
      else router.refresh();
    });
  };

  const onTrash = () => {
    if (!v.id) return;
    startTransition(async () => {
      const res = await trashCaseStudy(v.id!);
      if (!res.ok) return setMessage({ kind: "error", text: res.error });
      router.replace("/admin/case-studies/");
    });
  };

  const onPickFeatured = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const m = await uploadImage(file, v.featuredImage?.alt ?? "");
      set("featuredImage", { id: m.id, url: m.url, alt: v.featuredImage?.alt ?? m.alt ?? "" });
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "Upload failed." });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const err = (k: string) => errors[k] && <p className="adm-field-error">{errors[k]}</p>;
  const isLive = initial.status === "PUBLISHED";

  return (
    <form className="adm-post-form" onSubmit={(e) => e.preventDefault() /* only the buttons save */}>
      <div className="adm-post-main">
        <label className="adm-sr" htmlFor="cs-title">Title</label>
        <input id="cs-title" className={`adm-title-input${errors.title ? " is-invalid" : ""}`} placeholder="Case study title, e.g. ICNA Relief Canada"
          value={v.title} maxLength={255} required
          onChange={(e) => {
            const title = e.target.value;
            setV((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));
          }} />
        {err("title")}
        <div className="adm-permalink">
          <span>Permalink:</span>
          <code>{publicPath.replace(/[^/]+\/$/, "")}</code>
          <input aria-label="Slug" value={v.slug} maxLength={200}
            onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }}
            onBlur={() => set("slug", slugify(v.slug || v.title))} />
        </div>
        <p className="adm-muted adm-cs-help">
          Each panel below is one section of the public page, in page order. Empty sections are left out automatically;
          untick &ldquo;Show this section&rdquo; to hide one that has content.
        </p>

        {/* 1. Hero */}
        <Panel title="1 · Hero" hint="Top of the page" open>
          <Field label="Small label above the title" placeholder="Nonprofit Software Development Case Study" value={c.hero.eyebrow} maxLength={120} onChange={(eyebrow) => sec("hero", { eyebrow })} />
          <Field label="Page headline (H1)" hint="leave empty to use the title" value={c.hero.headline} maxLength={255} placeholder={v.title}
            onChange={(headline) => sec("hero", { headline })} />
          <Field label="Intro" rows={3} maxLength={1000} value={c.hero.intro} onChange={(intro) => sec("hero", { intro })} />
          <div className="adm-grid-2">
            <Field label="Button text" value={c.hero.ctaLabel} maxLength={60} onChange={(ctaLabel) => sec("hero", { ctaLabel })} />
            <Field label="Button link" value={c.hero.ctaUrl} maxLength={2048} placeholder="/contact-us/" onChange={(ctaUrl) => sec("hero", { ctaUrl })} />
          </div>
          {err("content.hero.ctaUrl")}
          <LinesField label="Tags" hint="shown as pills" max={8} items={c.hero.tags} onChange={(tags) => sec("hero", { tags })} />
          <ImageField label="Hero image" hint="landscape, about 1200×675" value={c.hero.image} onChange={(image) => sec("hero", { image })} />
          <fieldset className="adm-cs-fieldset">
            <legend>Highlight card under the image <small>(hidden when the card title is empty)</small></legend>
            <div className="adm-grid-2">
              <Field label="Small label" placeholder="One connected platform" value={c.hero.card.eyebrow} maxLength={60} onChange={(eyebrow) => sec("hero", { card: { ...c.hero.card, eyebrow } })} />
              <Field label="Card title" placeholder="Giving, connected." value={c.hero.card.title} maxLength={120} onChange={(title) => sec("hero", { card: { ...c.hero.card, title } })} />
            </div>
            <LinesField label="Numbered points" max={6} items={c.hero.card.items} onChange={(items) => sec("hero", { card: { ...c.hero.card, items } })} />
            <LinesField label="Small notes at the bottom" max={4} items={c.hero.card.footnotes} onChange={(footnotes) => sec("hero", { card: { ...c.hero.card, footnotes } })} />
          </fieldset>
        </Panel>

        {/* 2. Glimpse */}
        <Panel title="2 · Project Glimpse" hint="Key facts grid" show={c.glimpse.show} onShow={(show) => sec("glimpse", { show })}>
          <SectionHead value={c.glimpse} set={(p) => sec("glimpse", p)} intro={false} />
          <Repeater label="Facts" items={c.glimpse.facts} max={12} addLabel="Add fact" make={() => ({ label: "", value: "" })}
            itemTitle={(f, i) => f.label || `Fact ${i + 1}`} onChange={(facts) => sec("glimpse", { facts })}
            render={(f, setF) => (
              <div className="adm-grid-2">
                <Field label="Label" value={f.label} maxLength={60} onChange={(label) => setF({ ...f, label })} />
                <Field label="Value" value={f.value} maxLength={200} onChange={(value) => setF({ ...f, value })} />
              </div>
            )} />
        </Panel>

        {/* 3. Overview */}
        <Panel title="3 · Project Overview" hint="Text + business model diagram" show={c.overview.show} onShow={(show) => sec("overview", { show })}>
          <SectionHead value={c.overview} set={(p) => sec("overview", p)} intro={false} />
          <Field label="Text" hint="blank line = new paragraph" rows={8} maxLength={6000} value={c.overview.body} onChange={(body) => sec("overview", { body })} />
          <fieldset className="adm-cs-fieldset">
            <legend>Business model diagram <small>(who gives → the platform → who benefits; hidden when the centre box is empty)</small></legend>
            <Field label="Small label" value={c.overview.diagram.eyebrow} maxLength={80} onChange={(eyebrow) => sec("overview", { diagram: { ...c.overview.diagram, eyebrow } })} />
            <Repeater label="Top boxes" items={c.overview.diagram.sources} max={3} addLabel="Add top box" make={() => ({ title: "", text: "" })}
              itemTitle={(n, i) => n.title || `Box ${i + 1}`} onChange={(sources) => sec("overview", { diagram: { ...c.overview.diagram, sources } })}
              render={(n, setN) => (
                <div className="adm-grid-2">
                  <Field label="Title" value={n.title} maxLength={200} onChange={(title) => setN({ ...n, title })} />
                  <Field label="Text" value={n.text} maxLength={1000} onChange={(text) => setN({ ...n, text })} />
                </div>
              )} />
            <LinesField label="Arrow labels under the top boxes" hint="in the same order" max={3} items={c.overview.diagram.sourceLabels}
              onChange={(sourceLabels) => sec("overview", { diagram: { ...c.overview.diagram, sourceLabels } })} />
            <div className="adm-grid-2">
              <Field label="Centre box title" value={c.overview.diagram.hub.title} maxLength={200} onChange={(title) => sec("overview", { diagram: { ...c.overview.diagram, hub: { ...c.overview.diagram.hub, title } } })} />
              <Field label="Centre box text" value={c.overview.diagram.hub.text} maxLength={1000} onChange={(text) => sec("overview", { diagram: { ...c.overview.diagram, hub: { ...c.overview.diagram.hub, text } } })} />
            </div>
            <Field label="Arrow label under the centre box" value={c.overview.diagram.hubLabel} maxLength={60} onChange={(hubLabel) => sec("overview", { diagram: { ...c.overview.diagram, hubLabel } })} />
            <div className="adm-grid-2">
              <Field label="Bottom box title" value={c.overview.diagram.outcome.title} maxLength={200} onChange={(title) => sec("overview", { diagram: { ...c.overview.diagram, outcome: { ...c.overview.diagram.outcome, title } } })} />
              <Field label="Bottom box text" value={c.overview.diagram.outcome.text} maxLength={1000} onChange={(text) => sec("overview", { diagram: { ...c.overview.diagram, outcome: { ...c.overview.diagram.outcome, text } } })} />
            </div>
          </fieldset>
        </Panel>

        {/* 4 + 5. Challenges and their solutions */}
        <Panel title="4 · Business Challenges" hint="Each challenge also holds its solution (section 5)" show={c.challenges.show} onShow={(show) => sec("challenges", { show })}>
          <SectionHead value={c.challenges} set={(p) => sec("challenges", p)} />
          <Repeater label="Challenges" items={c.challenges.items} max={20} addLabel="Add challenge"
            make={() => ({ title: "", text: "", shortLabel: "", solutionTitle: "", solutionText: "" })}
            itemTitle={(it, i) => `${twoDigits(i)} · ${it.title || "New challenge"}`} onChange={(items) => sec("challenges", { items })}
            render={(it, setIt) => (
              <>
                <Field label="Challenge title" value={it.title} maxLength={200} onChange={(title) => setIt({ ...it, title })} />
                <Field label="Challenge text" rows={3} maxLength={1000} value={it.text} onChange={(text) => setIt({ ...it, text })} />
                <Field label="Short name for the solution table" hint="optional, falls back to the title" value={it.shortLabel} maxLength={80}
                  placeholder={it.title} onChange={(shortLabel) => setIt({ ...it, shortLabel })} />
                <Field label="Solution title" value={it.solutionTitle} maxLength={200} onChange={(solutionTitle) => setIt({ ...it, solutionTitle })} />
                <Field label="Solution text" rows={3} maxLength={1000} value={it.solutionText} onChange={(solutionText) => setIt({ ...it, solutionText })} />
              </>
            )} />
        </Panel>

        <Panel title="5 · Our Solution" hint="Dark section with the challenge → solution table" show={c.solution.show} onShow={(show) => sec("solution", { show })}>
          <SectionHead value={c.solution} set={(p) => sec("solution", p)} />
          <div className="adm-grid-2">
            <Field label="Link text after the intro" hint="optional" value={c.solution.linkLabel} maxLength={120} onChange={(linkLabel) => sec("solution", { linkLabel })} />
            <Field label="Link URL" value={c.solution.linkUrl} maxLength={2048} placeholder="/services/custom-software-development/" onChange={(linkUrl) => sec("solution", { linkUrl })} />
          </div>
          {err("content.solution.linkUrl")}
          <div className="adm-grid-2">
            <Field label="Left column heading" value={c.solution.challengeColumn} maxLength={60} onChange={(challengeColumn) => sec("solution", { challengeColumn })} />
            <Field label="Right column heading" value={c.solution.solutionColumn} maxLength={60} onChange={(solutionColumn) => sec("solution", { solutionColumn })} />
          </div>
          <p className="adm-muted">The table rows come from the challenges in section 4 (their solution title and text).</p>
        </Panel>

        {/* 6. Features */}
        <Panel title="6 · Platform Capabilities" hint="Numbered feature cards" show={c.features.show} onShow={(show) => sec("features", { show })}>
          <SectionHead value={c.features} set={(p) => sec("features", p)} />
          <Repeater label="Features" items={c.features.items} addLabel="Add feature" make={() => ({ title: "", text: "" })}
            itemTitle={(f, i) => `${twoDigits(i)} · ${f.title || "New feature"}`} onChange={(items) => sec("features", { items })}
            render={(f, setF) => (
              <>
                <Field label="Title" value={f.title} maxLength={200} onChange={(title) => setF({ ...f, title })} />
                <Field label="Text" rows={2} maxLength={1000} value={f.text} onChange={(text) => setF({ ...f, text })} />
              </>
            )} />
        </Panel>

        {/* 7. Tech */}
        <Panel title="7 · Technology Stack" hint="Logo tiles" show={c.tech.show} onShow={(show) => sec("tech", { show })}>
          <SectionHead value={c.tech} set={(p) => sec("tech", p)} />
          <Repeater label="Technologies" items={c.tech.items} addLabel="Add technology" make={() => ({ name: "", logo: "" })}
            itemTitle={(t, i) => t.name || `Technology ${i + 1}`} onChange={(items) => sec("tech", { items })}
            render={(t, setT) => <TechItem value={t} onChange={setT} />} />
        </Panel>

        {/* 8. Results */}
        <Panel title="8 · Results & Impact" hint="Outcomes + screenshots" show={c.results.show} onShow={(show) => sec("results", { show })}>
          <SectionHead value={c.results} set={(p) => sec("results", p)} />
          <Repeater label="Results" items={c.results.items} addLabel="Add result" make={() => ({ title: "", text: "" })}
            itemTitle={(r, i) => r.title || `Result ${i + 1}`} onChange={(items) => sec("results", { items })}
            render={(r, setR) => (
              <>
                <Field label="Title" value={r.title} maxLength={200} onChange={(title) => setR({ ...r, title })} />
                <Field label="Text" rows={2} maxLength={1000} value={r.text} onChange={(text) => setR({ ...r, text })} />
              </>
            )} />
          <Repeater<CsImage | null> label="Screenshots" items={c.results.images} max={12} addLabel="Add screenshot" make={() => null}
            itemTitle={(img, i) => img?.alt || `Screenshot ${i + 1}`}
            onChange={(images) => sec("results", { images: images as CsImage[] })}
            render={(img, setImg) => <ImageField label="Image" value={img} onChange={setImg} />} />
          {c.results.images.some((i) => !i) && <p className="adm-muted">Screenshot rows without an image are skipped when you save.</p>}
        </Panel>

        {/* 9. Comparison */}
        <Panel title="9 · Before / After" hint="Two-column comparison table" show={c.comparison.show} onShow={(show) => sec("comparison", { show })}>
          <SectionHead value={c.comparison} set={(p) => sec("comparison", p)} intro={false} />
          <div className="adm-grid-2">
            <Field label="Left column heading" value={c.comparison.beforeLabel} maxLength={80} onChange={(beforeLabel) => sec("comparison", { beforeLabel })} />
            <Field label="Right column heading" value={c.comparison.afterLabel} maxLength={80} onChange={(afterLabel) => sec("comparison", { afterLabel })} />
          </div>
          <Repeater label="Rows" items={c.comparison.rows} max={20} addLabel="Add row" make={() => ({ before: "", after: "" })}
            itemTitle={(r, i) => r.before || `Row ${i + 1}`} onChange={(rows) => sec("comparison", { rows })}
            render={(r, setR) => (
              <div className="adm-grid-2">
                <Field label="Before" value={r.before} maxLength={300} onChange={(before) => setR({ ...r, before })} />
                <Field label="After" value={r.after} maxLength={300} onChange={(after) => setR({ ...r, after })} />
              </div>
            )} />
        </Panel>

        {/* 10. CTA */}
        <Panel title="10 · Call to Action" hint="Blue band at the bottom (buttons are fixed)" show={c.cta.show} onShow={(show) => sec("cta", { show })}>
          <div className="adm-grid-2">
            <Field label="Small label" value={c.cta.eyebrow} maxLength={80} onChange={(eyebrow) => sec("cta", { eyebrow })} />
            <Field label="Heading" value={c.cta.heading} maxLength={200} onChange={(heading) => sec("cta", { heading })} />
          </div>
          <Field label="Text" rows={3} maxLength={1000} value={c.cta.text} onChange={(text) => sec("cta", { text })} />
        </Panel>
      </div>

      <aside>
        <section className="adm-box">
          <h2>Publish</h2>
          <p>Status: <strong>{isLive ? "Published" : "Draft"}</strong></p>
          <div className="adm-publish-actions">
            <button type="button" className="adm-btn" disabled={pending} onClick={() => submit("DRAFT")}>
              {isLive ? "Switch to draft" : "Save draft"}
            </button>
            <button type="button" className="adm-btn adm-btn-primary" disabled={pending} onClick={() => submit("PUBLISHED")}>
              {pending ? "Saving…" : isLive ? "Update" : "Publish"}
            </button>
          </div>
          {message && <p className={message.kind === "ok" ? "adm-ok" : "adm-field-error"} role="status">{message.text}</p>}
          {v.id && isLive && <p><a href={publicPath} target="_blank" rel="noopener">View case study ↗</a></p>}
          {v.id && <button type="button" className="adm-link-danger" disabled={pending} onClick={onTrash}>Move to Trash</button>}
        </section>

        <section className="adm-box">
          <h2>Archive card &amp; details</h2>
          <label>Client name
            <input value={v.clientName} maxLength={255} className={errors.clientName ? "is-invalid" : ""} onChange={(e) => set("clientName", e.target.value)} />
          </label>
          {err("clientName")}
          <label>Industry <small>(filter tab on the archive page)</small>
            <input list="cs-industries" value={v.industryName} maxLength={191} placeholder="e.g. Nonprofit" onChange={(e) => set("industryName", e.target.value)} />
            <datalist id="cs-industries">{industries.map((i) => <option key={i} value={i} />)}</datalist>
          </label>
          <label>Card summary <small>(archive card text and default meta description)</small>
            <textarea rows={4} value={v.summary} maxLength={1000} className={errors.summary ? "is-invalid" : ""} onChange={(e) => set("summary", e.target.value)} />
          </label>
          {err("summary")}
          <label className="adm-check"><input type="checkbox" checked={v.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured (listed first)</label>
          <label>Order <small>(lower numbers come first)</small>
            <input type="number" value={v.sortOrder} min={-9999} max={9999} onChange={(e) => set("sortOrder", Number(e.target.value))} />
          </label>
        </section>

        <section className="adm-box">
          <h2>Featured image</h2>
          {v.featuredImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
              <img className="adm-featured-preview" src={v.featuredImage.url} alt={v.featuredImage.alt} />
              <label>Alt text
                <input value={v.featuredImage.alt} maxLength={500} placeholder="Describe the image" onChange={(e) => set("featuredImage", { ...v.featuredImage!, alt: e.target.value })} />
              </label>
              <div className="adm-row">
                <button type="button" className="adm-link" disabled={uploading} onClick={() => fileRef.current?.click()}>Replace</button>
                <button type="button" className="adm-link-danger" onClick={() => set("featuredImage", null)}>Remove</button>
              </div>
            </>
          ) : (
            <button type="button" className="adm-dropzone" disabled={uploading} onClick={() => fileRef.current?.click()}>
              {uploading ? "Uploading…" : "Set featured image"}
              <small>Archive card and social sharing · 1200×630 recommended</small>
            </button>
          )}
          <input ref={fileRef} type="file" hidden accept={ACCEPT} onChange={(e) => onPickFeatured(e.target.files?.[0])} />
        </section>

        <section className="adm-box">
          <h2>SEO</h2>
          <label>SEO title <small>(defaults to the title)</small>
            <input value={v.seo.title} maxLength={255} onChange={(e) => set("seo", { ...v.seo, title: e.target.value })} />
          </label>
          <label>Meta description <small>(defaults to the card summary; ~155 characters)</small>
            <textarea rows={3} value={v.seo.description} maxLength={500} onChange={(e) => set("seo", { ...v.seo, description: e.target.value })} />
          </label>
          <label className="adm-check"><input type="checkbox" checked={v.seo.noindex} onChange={(e) => set("seo", { ...v.seo, noindex: e.target.checked })} /> Hide from search engines</label>
        </section>
      </aside>
    </form>
  );
}

/** One technology tile: pick a known logo or upload one. */
function TechItem({ value, onChange }: { value: { name: string; logo: string }; onChange: (v: { name: string; logo: string }) => void }) {
  const known = TECH_LOGOS.find((t) => t.logo === value.logo);
  return (
    <div className="adm-cs-tech">
      <label>Logo
        <select value={known ? known.logo : value.logo ? "custom" : ""}
          onChange={(e) => {
            const pick = TECH_LOGOS.find((t) => t.logo === e.target.value);
            if (pick) onChange({ name: value.name || pick.name, logo: pick.logo });
            else if (e.target.value === "") onChange({ ...value, logo: "" });
          }}>
          <option value="">No logo (shows initials)</option>
          {TECH_LOGOS.map((t) => <option key={t.logo} value={t.logo}>{t.name}</option>)}
          {value.logo && !known && <option value="custom">Uploaded logo</option>}
        </select>
      </label>
      <Field label="Name shown under the logo" value={value.name} maxLength={80} onChange={(name) => onChange({ ...value, name })} />
      <ImageField label="Or upload a logo" hint="square PNG/WebP" value={value.logo && !known ? { url: value.logo, alt: "", width: null, height: null } : null}
        onChange={(img) => onChange({ ...value, logo: img?.url ?? "" })} />
    </div>
  );
}
