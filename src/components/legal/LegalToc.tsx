"use client";

import { useEffect, useState } from "react";

export type LegalSection = { id: string; label: string };

/** "On this page" list; highlights the section being read. */
export default function LegalToc({ sections }: { sections: LegalSection[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      // Starts just below the 80px sticky header, so a heading jumped to from this list counts.
      { rootMargin: "-80px 0px -70% 0px" },
    );
    for (const { id } of sections) {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="legal-toc" aria-label="On this page">
      <strong>On this page</strong>
      <ol>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "is-active" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
