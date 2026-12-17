"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";

type Logo = { src: string; name: string; width: number; height: number };

// Display sizes mirror the WordPress carousel.
const logos: Logo[] = [
  { src: "/images/clients/impiricus.webp", name: "Impiricus", width: 95, height: 28 },
  { src: "/images/clients/ismartworks.svg", name: "iSmartWorks", width: 168, height: 40 },
  { src: "/images/clients/rxlink.svg", name: "RxLink", width: 123, height: 36 },
  { src: "/images/clients/ems-now.png", name: "EMS Now", width: 150, height: 35 },
  { src: "/images/clients/icna-relief.svg", name: "ICNA Relief", width: 123, height: 25 },
  { src: "/images/clients/healthlink-pharmacy.svg", name: "HealthLink Pharmacy", width: 116, height: 32 },
  { src: "/images/clients/university-korner.svg", name: "University Korner", width: 147, height: 24 },
  { src: "/images/clients/dryclean-depot.png", name: "Dryclean Depot", width: 180, height: 20 },
  { src: "/images/clients/webmd.svg", name: "WebMD", width: 105, height: 37 },
  { src: "/images/clients/wareef.svg", name: "Wareef", width: 66, height: 43 },
];

// slides per view / slides per step, matching the Elementor settings.
const LAYOUTS = {
  desktop: { spv: 5, step: 2 },
  tablet: { spv: 3, step: 1 },
  mobile: { spv: 2, step: 2 },
};
const AUTOPLAY_MS = 3500;

function getLayout() {
  if (typeof window === "undefined") return LAYOUTS.desktop;
  if (window.matchMedia("(max-width: 767px)").matches) return LAYOUTS.mobile;
  if (window.matchMedia("(max-width: 1024px)").matches) return LAYOUTS.tablet;
  return LAYOUTS.desktop;
}

export default function TrustedBy() {
  const n = logos.length;
  const [layout, setLayout] = useState(LAYOUTS.desktop);
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { spv, step } = layout;

  // Track breakpoint, reduced-motion and tab visibility.
  useEffect(() => {
    const update = () => {
      setLayout(getLayout());
      setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    const onVisibility = () => setHidden(document.hidden);
    update();
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Breakpoint changed: restart from the first slide.
  useEffect(() => {
    setAnimate(false);
    setPos(0);
  }, [layout]);

  const advance = useCallback(() => {
    setAnimate(true);
    // If a wrap-around snap was missed, normalise before stepping.
    setPos((p) => (p >= n ? p - n : p) + step);
  }, [n, step]);

  useEffect(() => {
    if (paused || reduced || hidden) return;
    const id = window.setInterval(advance, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [advance, paused, reduced, hidden, pos]);

  // After sliding onto the cloned slides, jump back to the real ones without animation.
  function handleTransitionEnd() {
    if (pos >= n) {
      setAnimate(false);
      setPos(pos - n);
    }
  }

  function goTo(page: number) {
    setAnimate(true);
    setPos(page * step);
  }

  const pages = Math.ceil(n / step);
  const activePage = Math.floor((pos % n) / step);
  // Clones of the first slides let the track keep moving forward when it loops.
  const slides = [...logos, ...logos.slice(0, spv + step)];

  return (
    <section className="hv2-trusted" aria-labelledby="hv2-trusted-heading">
      <div className="hv2-container">
        <div className="hv2-trusted-head">
          <span className="hv2-trusted-line" aria-hidden="true" />
          <p id="hv2-trusted-heading" className="hv2-trusted-title">Trusted by growing businesses</p>
          <span className="hv2-trusted-line" aria-hidden="true" />
        </div>

        <div
          className="hv2-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Trusted by growing businesses"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          style={{ "--spv": spv } as React.CSSProperties}
        >
          <div className="hv2-carousel-viewport">
            <div
              className="hv2-carousel-track"
              aria-live="off"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translateX(calc(${-pos} * (100% + var(--hv2-gap)) / ${spv}))`,
                transition: animate ? undefined : "none",
              }}
            >
              {slides.map((logo, i) => {
                const clone = i >= n;
                return (
                  <div
                    key={logo.src + i}
                    className="hv2-logo-card"
                    role={clone ? undefined : "group"}
                    aria-roledescription={clone ? undefined : "slide"}
                    aria-label={clone ? undefined : `${i + 1} of ${n}`}
                    aria-hidden={clone || undefined}
                  >
                    <Image
                      src={logo.src}
                      alt={clone ? "" : logo.name}
                      width={logo.width}
                      height={logo.height}
                      style={{ "--logo-w": logo.width } as CSSProperties}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hv2-carousel-dots" aria-label="Slides">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={"hv2-carousel-dot" + (i === activePage ? " is-active" : "")}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === activePage || undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
