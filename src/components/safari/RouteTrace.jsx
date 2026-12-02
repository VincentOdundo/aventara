"use client";
import { useEffect, useRef } from "react";

/**
 * A route traced in the margin of the itinerary: a hairline that fills in
 * sunset orange as the reader moves down the days; each day's dot
 * ([data-route-stop]) lights once the line reaches it. Writes --p on the
 * wrapper and toggles data-passed on stops. No JS / reduced motion: the route
 * is drawn in full (CSS default --p: 1, all stops lit).
 */
export function RouteTrace({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    el.dataset.live = "true";
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const reach = window.innerHeight * 0.55 - r.top; // px of the route "travelled"
      const p = Math.min(1, Math.max(0, reach / r.height));
      el.style.setProperty("--p", p.toFixed(4));
      el.querySelectorAll("[data-route-stop]").forEach((stop) => {
        const y = stop.getBoundingClientRect().top - r.top + 14;
        stop.toggleAttribute("data-passed", y <= reach);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    el.addEventListener("toggle", onScroll, true); // <details> open/close changes heights
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.removeEventListener("toggle", onScroll, true);
    };
  }, []);

  return (
    <div ref={ref} data-component="route-trace" className={`route-trace ${className}`}>
      {children}
    </div>
  );
}

export default RouteTrace;
