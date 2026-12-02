"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Photo } from "./Photo";

/**
 * A filmstrip of tall field photographs: native horizontal scroll with snap
 * (touch, trackpad, keyboard), mouse drag on desktop, and arrow buttons.
 * Each frame carries a contact-sheet number and a one-line caption.
 *
 * frames: [{ photo, caption, place? }]  (photo = a PHOTOS entry, ideally `…Tall`)
 */
export function FieldStrip({ frames, label = "Field photographs", tone = "dark", className = "" }) {
  const track = useRef(null);
  const drag = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  };

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return undefined;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir) => {
    const el = track.current;
    if (!el) return;
    const frame = el.querySelector("[data-frame]");
    const w = frame ? frame.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * w * 2, behavior: reduce ? "auto" : "smooth" });
  };

  // Mouse drag (pointer type "mouse" only; touch already scrolls natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.style.scrollSnapType = "none";
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    track.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    if (!drag.current) return;
    track.current.style.scrollSnapType = "";
    drag.current = null;
  };

  const dark = tone === "dark";

  return (
    <div data-component="field-strip" className={`relative ${className}`}>
      <ol
        ref={track}
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
        className="field-strip flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 lg:scroll-px-12 px-6 lg:px-12 pb-6 cursor-grab active:cursor-grabbing select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-savannah-gold"
      >
        {frames.map(({ photo, caption, place }, idx) => (
          <li
            key={photo.src}
            data-frame
            className="snap-start shrink-0 w-[68vw] sm:w-[40vw] md:w-[30vw] lg:w-[22vw] xl:w-[19rem]"
          >
            <figure className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-safari-brown">
                <Photo
                  src={photo.src}
                  fill
                  sizes="(max-width: 640px) 68vw, (max-width: 1024px) 40vw, 304px"
                  draggable={false}
                  className="w-full h-full transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline gap-3">
                <span
                  className={`font-label text-[11px] font-bold tabular-nums tracking-[0.2em] ${
                    dark ? "text-sunrise-yellow" : "text-sunset-orange"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={`text-sm leading-snug ${dark ? "text-sand-cream/85" : "text-safari-brown/85"}`}>
                  {caption}
                  {place && (
                    <span className={dark ? "text-sand-cream/55" : "text-safari-brown/60"}> · {place}</span>
                  )}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <div className="hidden md:flex absolute -top-20 right-6 lg:right-12 gap-2">
        {[
          { dir: -1, Icon: ArrowLeft, disabled: edge.start, label: "Previous photographs" },
          { dir: 1, Icon: ArrowRight, disabled: edge.end, label: "Next photographs" },
        ].map(({ dir, Icon, disabled, label: l }) => (
          <button
            key={dir}
            type="button"
            onClick={() => { if (!disabled) step(dir); }}
            aria-disabled={disabled}
            aria-label={l}
            className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors aria-disabled:opacity-30 aria-disabled:cursor-default outline-offset-4 focus-visible:outline-2 focus-visible:outline-solid ${dark ? "focus-visible:outline-sunrise-yellow" : "focus-visible:outline-sunset-orange"} ${
              dark
                ? "border-sand-cream/25 text-sand-cream hover:not-aria-disabled:bg-sunrise-yellow hover:not-aria-disabled:text-midnight-black hover:not-aria-disabled:border-sunrise-yellow"
                : "border-safari-brown/25 text-safari-brown hover:not-aria-disabled:bg-safari-brown hover:not-aria-disabled:text-sand-cream"
            }`}
          >
            <Icon size={18} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default FieldStrip;
