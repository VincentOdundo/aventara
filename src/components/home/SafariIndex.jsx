"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "../ui/Photo";

/**
 * Featured safaris as a typographic index. Desktop (fine pointer): hovering a
 * row floods it dusk-dark and a field photo follows the cursor, eased with a
 * rAF lerp. Touch / small screens: each row carries its own thumbnail and the
 * float is never mounted. Reduced motion: the float snaps instead of easing.
 *
 * rows: [{ slug, title, days, parks: string[], price: number, photo }]
 */
export function SafariIndex({ rows, seasonLabel }) {
  const [active, setActive] = useState(null);
  const [fine, setFine] = useState(false);
  const float = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const set = () => setFine(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (!fine) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      const k = reduce ? 1 : 0.14;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      const el = float.current;
      if (el) {
        const w = el.offsetWidth, h = el.offsetHeight;
        el.style.transform = `translate3d(${pos.current.x - w / 2}px, ${pos.current.y - h / 2}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    const move = (e) => { target.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, [fine]);

  return (
    <div onPointerLeave={() => setActive(null)}>
      <ol className="relative isolate">
        {rows.map((r, i) => (
          <li
            key={r.slug}
            className="hz-index__row"
            onPointerEnter={(e) => {
              if (!fine) return;
              if (active === null) {
                target.current = pos.current = { x: e.clientX, y: e.clientY };
              }
              setActive(i);
            }}
          >
            <Link
              href={`/safari/${r.slug}`}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="grid grid-cols-[4.5rem_1fr_auto] lg:grid-cols-[4rem_minmax(0,1.4fr)_minmax(0,1fr)_8rem_3rem] items-center gap-x-4 lg:gap-x-8 py-5 lg:py-7 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset-orange"
              aria-label={`${r.title}: ${r.days} days, ${r.parks.join(", ")}, from $${r.price.toLocaleString()} per person`}
            >
              {/* thumb on touch, number on desktop */}
              <span className="lg:hidden relative block w-[4.5rem] aspect-[4/5] overflow-hidden rounded-sm bg-safari-brown">
                <Photo src={r.photo.src} fill sizes="72px" className="w-full h-full" />
              </span>
              <span className="hidden lg:block hz-num text-sm font-medium hz-index__muted text-safari-brown/60">
                {r.days}d
              </span>

              <span className="min-w-0">
                <span className="block font-headline font-semibold text-[1.35rem] sm:text-2xl lg:text-[2.1rem] leading-[1.05] tracking-[-0.02em]">
                  {r.title}
                </span>
                <span className="lg:hidden mt-1.5 block text-sm hz-index__muted text-safari-brown/70 truncate">
                  {r.days} days · {r.parks.join(" · ")}
                </span>
              </span>

              <span className="hidden lg:block text-sm leading-relaxed hz-index__muted text-safari-brown/70">
                {r.parks.join(" · ")}
              </span>

              <span className="text-right">
                <span className="block hz-eyebrow hz-index__muted text-safari-brown/60 !tracking-[0.12em]">
                  <span className="lg:hidden">From</span>
                  <span className="hidden lg:inline">{r.days} days · from</span>
                </span>
                <span className="block hz-num text-lg lg:text-2xl font-semibold hz-index__accent text-sunset-orange">
                  ${r.price.toLocaleString()}
                </span>
              </span>

              <span className="hidden lg:flex justify-end hz-index__accent text-sunset-orange" aria-hidden="true">
                <ArrowUpRight size={26} strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-safari-brown/65">
        Per person sharing, {seasonLabel} rates. Park fees, meals, stays and transfers included.
      </p>

      {fine && (
        <div ref={float} className="hz-index__float" data-on={active !== null} aria-hidden="true">
          {rows.map((r, i) => (
            <div key={r.slug} data-on={active === i}>
              <Photo src={r.photo.src} fill sizes="22rem" className="w-full h-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
