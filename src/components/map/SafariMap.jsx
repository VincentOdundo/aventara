"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HUBS, PLACES } from "../../data/geo";
import { SafariMapFlat } from "./SafariMapFlat";

const MINOR = new Set(["hells-gate", "lake-naivasha", "nairobi-national-park"]);

/**
 * The safari circuit as a 3D relief map (Three.js), with every park at its
 * real coordinates and the chosen safari's route drawn as an arc from its hub.
 *
 * Progressive: the server renders the flat SVG map; on the client, once the
 * map nears the viewport, three.js is loaded and the relief fades in over it.
 * Stays flat under prefers-reduced-motion, Save-Data, or without WebGL.
 *
 * routes: [{ id, title, href?, meta?, stops: [{ slug, name, lat, lon }] }]
 */
export function SafariMap({ routes = [], initial = 0, parks, aspect = "aspect-[4/5] md:aspect-[16/10]", chooser = true, className = "" }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const sceneRef = useRef(null);
  const labelRefs = useRef({});
  const [mode, setMode] = useState("flat");
  const [active, setActive] = useState(routes.length ? Math.min(initial, routes.length - 1) : -1);
  const show = parks ?? Object.keys(PLACES);
  const route = active >= 0 ? routes[active] : null;

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = navigator.connection;
    const slow = conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""));
    const gl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
    if (reduce || slow || !gl) return undefined;

    let disposed = false;
    let visIO;
    const loadIO = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      loadIO.disconnect();
      const { createScene } = await import("./scene");
      if (disposed || !canvas.current) return;
      const s = createScene(canvas.current, { small: window.innerWidth < 768 });
      sceneRef.current = s;
      s.onFrame = (pts) => {
        for (const [slug, p] of Object.entries(pts)) {
          const node = labelRefs.current[slug];
          if (node) node.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
        }
      };
      setMode("3d");
      const ro = new ResizeObserver(() => s.resize());
      ro.observe(el);
      visIO = new IntersectionObserver(([v]) => (v.isIntersecting && !document.hidden ? s.start() : s.stop()));
      visIO.observe(el);
      const onVis = () => (document.hidden ? s.stop() : s.start());
      document.addEventListener("visibilitychange", onVis);
      s._cleanup = () => { ro.disconnect(); visIO.disconnect(); document.removeEventListener("visibilitychange", onVis); };
    }, { rootMargin: "300px" });
    loadIO.observe(el);
    return () => {
      disposed = true;
      loadIO.disconnect();
      sceneRef.current?._cleanup?.();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.setRoute(route ? route.stops : null);
  }, [route, mode]);

  const onRoute = new Set((route?.stops || []).map((s) => s.slug));

  return (
    <div className={`grid gap-8 lg:grid-cols-12 items-start ${className}`}>
      <div
        ref={box}
        className={`relative overflow-hidden ${aspect} ${chooser && routes.length > 1 ? "lg:col-span-8" : "lg:col-span-12"}`}
      >
        {/* flat map: SSR + fallback; fades out once the relief is live */}
        <div className={`absolute inset-0 p-4 transition-opacity duration-700 ${mode === "3d" ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
          <SafariMapFlat stops={route?.stops} parks={show} />
        </div>

        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${mode === "3d" ? "opacity-100" : "opacity-0"}`}
        />

        {mode === "3d" && (
          <ul className="absolute inset-0 pointer-events-none" aria-label="Parks on the map">
            {show.map((slug) => {
              const p = PLACES[slug];
              const on = !route || onRoute.has(slug);
              // Rift Valley cluster: these labels only show when on the traced route
              const minor = MINOR.has(slug) && !onRoute.has(slug);
              return (
                <li
                  key={slug}
                  ref={(n) => { labelRefs.current[slug] = n; }}
                  className="absolute left-0 top-0 will-change-transform"
                >
                  <Link
                    href={`/destinations/${slug}`}
                    onPointerEnter={() => sceneRef.current?.setHover(slug)}
                    onPointerLeave={() => sceneRef.current?.setHover(null)}
                    onFocus={() => sceneRef.current?.setHover(slug)}
                    onBlur={() => sceneRef.current?.setHover(null)}
                    className={`${minor ? "opacity-0 focus-visible:opacity-100 hover:opacity-100" : ""} pointer-events-auto block -translate-x-1/2 -translate-y-[calc(100%+6px)] whitespace-nowrap text-[11px] md:text-xs font-medium tracking-wide px-1.5 py-0.5 rounded-sm transition-colors outline-none focus-visible:outline-2 focus-visible:outline-sunrise-yellow ${
                      on ? "text-sand-cream hover:text-midnight-black hover:bg-sunrise-yellow" : "text-sand-cream/35 hover:text-sand-cream"
                    }`}
                  >
                    {p.name}
                  </Link>
                </li>
              );
            })}
            {Object.entries(HUBS).map(([key, hb]) => (
              <li
                key={key}
                ref={(n) => { labelRefs.current[`hub:${key}`] = n; }}
                className="absolute left-0 top-0 will-change-transform"
              >
                <span className="block -translate-x-1/2 translate-y-2 whitespace-nowrap hz-eyebrow !text-[10px] text-sunrise-yellow">{hb.name}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pointer-events-none absolute left-4 bottom-3 right-4 flex justify-between text-[10px] uppercase tracking-[0.14em] text-sand-cream/45">
          <span>{route ? `${route.stops[0].name} start` : "Kenya · Tanzania"}</span>
          <span>Stylised relief · real park positions</span>
        </div>
      </div>

      {chooser && routes.length > 1 && (
        <div className="lg:col-span-4">
          <p className="hz-eyebrow text-sand-cream/55 mb-4">Trace a route</p>
          <ul className="border-t border-sand-cream/10" role="list">
            {routes.map((r, i) => (
              <li key={r.id} className="border-b border-sand-cream/10">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`group w-full text-left py-4 flex items-baseline justify-between gap-4 transition-colors ${
                    i === active ? "text-sunrise-yellow" : "text-sand-cream/80 hover:text-sand-cream"
                  }`}
                >
                  <span className="font-medium leading-snug">{r.title}</span>
                  <span className="hz-num text-xs text-sand-cream/50 shrink-0">{r.meta}</span>
                </button>
              </li>
            ))}
          </ul>
          {route?.href && (
            <Link href={route.href} className="btn-explore mt-6 px-6 py-3 text-sm">
              View this itinerary <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default SafariMap;
