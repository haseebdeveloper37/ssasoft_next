"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const YOUTUBE_ID = "I294hBtTvgA";

function embedUrl(muted: boolean) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    enablejsapi: "1", // lets us pause/resume via postMessage when it leaves/enters the viewport
  });
  if (muted) params.set("mute", "1");
  return `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?${params}`;
}

export default function CompanyFilm() {
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const startedRef = useRef(false);
  const [src, setSrc] = useState<string | null>(null);

  function command(func: "playVideo" | "pauseVideo") {
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  }

  // Autoplay (muted, as browsers require) once half the video is on screen;
  // pause when it scrolls away and resume when it comes back.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (startedRef.current) command("playVideo");
          else if (!reduced) {
            startedRef.current = true;
            setSrc(embedUrl(true));
          }
        } else {
          command("pauseVideo");
        }
      },
      { threshold: 0.5 },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={boxRef} className={"hv2-film" + (src ? " is-playing" : "")}>
      <Image
        className="hv2-film-cover"
        src="/images/meet-ssa-soft-cover.png"
        alt="SSA Soft team meeting around a conference table"
        fill
        sizes="90vw"
      />
      {/* Manual click plays with sound */}
      <button type="button" className="hv2-film-play" aria-label="Play company film" onClick={() => {
          startedRef.current = true;
          setSrc(embedUrl(false));
        }}>
        <svg viewBox="0 0 384 512" aria-hidden="true" focusable="false">
          <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
        </svg>
      </button>
      <div className="hv2-film-caption">
        <h3>Meet SSA Soft</h3>
        <p>Your technology partner. From idea to execution.</p>
      </div>
      {src && (
        <iframe
          ref={frameRef}
          src={src}
          title="SSA Soft company film"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
    </div>
  );
}
