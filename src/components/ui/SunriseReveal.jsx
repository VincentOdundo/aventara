"use client";
import { useEffect, useRef } from "react";
import { Photo } from "./Photo";

/**
 * "Rising sun" reveal: a sun-disc mask climbs from the horizon (bottom centre)
 * and widens with scroll until the photo fills the frame; then the copy lands.
 * Pure CSS clip-path driven by one custom property (--sun, 0..1) written on a
 * passive, rAF-throttled scroll listener. Under prefers-reduced-motion the
 * photo is shown whole and nothing is pinned.
 */
export function SunriseReveal({ photo, sizes = "100vw", children, className = "" }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      el.style.setProperty("--sun", "1");
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight; // scroll distance while the stage is pinned
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1;
      el.style.setProperty("--sun", p.toFixed(4));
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

  return (
    <section
      ref={root}
      data-component="sunrise-reveal"
      className={`sunrise relative h-[170svh] motion-reduce:h-auto bg-midnight-black ${className}`}
    >
      <div className="sticky top-0 h-[100svh] motion-reduce:relative overflow-hidden">
        {/* horizon line the sun rises from */}
        <div aria-hidden="true" className="sunrise__horizon absolute inset-x-0 bottom-[18%] h-px bg-sunrise-yellow/40" />
        <div className="sunrise__disc absolute inset-0">
          <Photo src={photo.src} fill sizes={sizes} className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-black/80 via-midnight-black/25 to-midnight-black/30" />
        </div>
        <div className="sunrise__copy relative z-10 h-full flex items-center justify-center px-8">
          {children}
        </div>
      </div>
    </section>
  );
}

export default SunriseReveal;
