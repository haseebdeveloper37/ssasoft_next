"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

/** How far down the page (px) before the button slides in. */
const SHOW_AFTER = 300;

/** Round "back to top" button in the bottom-right corner, like the live site's scroll-up button. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={"back-to-top" + (visible ? " is-visible" : "")}
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <ChevronUp size={20} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
