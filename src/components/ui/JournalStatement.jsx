"use client";
import { useEffect, useRef } from "react";

/**
 * A journal statement that "lights" word by word as the reader scrolls.
 * Unlit words are a mid brown that still passes 3:1 at display size; lit words
 * are ink; highlighted phrases light in sunset orange. One CSS variable (--p,
 * 0..1) on the container drives everything; each word knows its position (--i).
 * No JS / reduced motion: --p defaults to 1 (fully lit, plain text).
 *
 * lines: [[{ t: "A Nairobi desk,", hl: true }, { t: "not a booking portal." }], ...]
 */
export function JournalStatement({ lines, as: Tag = "p", className = "", signoff }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.9 - r.top) / (r.height + vh * 0.5);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const total = lines.reduce((n, line) => n + line.reduce((m, seg) => m + seg.t.split(" ").length, 0), 0);
  let i = 0;

  return (
    <div ref={ref} data-component="journal-statement" className={`journal-statement ${className}`}>
      <Tag className="journal-statement__text">
        {lines.map((line, li) => (
          <span key={li} className="journal-statement__line" style={{ "--step": li }}>
            {line.map((seg, si) =>
              seg.t.split(" ").map((w, wi) => {
                const idx = i++;
                return (
                  <span
                    key={`${si}-${wi}`}
                    className={seg.hl ? "jw jw--hl" : "jw"}
                    style={{ "--i": (idx / total).toFixed(4) }}
                  >
                    {w}{" "}
                  </span>
                );
              }),
            )}
          </span>
        ))}
      </Tag>
      {signoff && <p className="journal-statement__signoff">{signoff}</p>}
    </div>
  );
}

export default JournalStatement;
