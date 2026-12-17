"use client";
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

type Item = { id: string; text: string };

/** Sidebar Table of Contents built from the post's H2s; highlights the section being read. */
export default function PostToc({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((h): h is HTMLElement => !!h);
    if (!headings.length) return;
    const onScroll = () => {
      // The last heading that has scrolled above the top quarter of the screen is the current section.
      const line = window.innerHeight * 0.25;
      let current = headings[0].id;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (!items.length) return null;
  return (
    <nav className="pp-card pp-toc" aria-labelledby="pp-toc-title">
      <button type="button" className="pp-toc-head" aria-expanded={open} aria-controls="pp-toc-list" onClick={() => setOpen(!open)}>
        <span id="pp-toc-title">Table of Contents</span>
        <ChevronUp size={18} aria-hidden="true" className={open ? "" : "is-closed"} />
      </button>
      {open && (
        <ol id="pp-toc-list" className="pp-toc-list">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>{i.text}</a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}
