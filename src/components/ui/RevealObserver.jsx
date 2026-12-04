"use client";
import { useEffect } from "react";

/**
 * One-shot reveals for `.hz-reveal` / `.hz-unveil`. Adds `hz-js` to <html>
 * (CSS only hides anything under that class, so no-JS and pre-hydration
 * content stays visible), then marks each element `.is-in` the first time it
 * enters the viewport. Never reverses. Skipped under reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const root = document.documentElement;
    const els = [...document.querySelectorAll(".hz-reveal, .hz-unveil")];
    if (!("IntersectionObserver" in window) || !els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    // Anything already on screen is revealed in the same frame (no flash).
    const vh = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh * 0.88) el.classList.add("is-in");
      else io.observe(el);
    }
    root.classList.add("hz-js");
    return () => io.disconnect();
  }, []);
  return null;
}
