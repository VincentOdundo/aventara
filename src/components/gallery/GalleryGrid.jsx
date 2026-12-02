"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Masonry gallery that never crops: every frame renders at its own aspect
 * ratio (tall phone frames stay tall). Subject filters, and a lightbox with
 * keyboard control (Esc, ←, →), a counter, scroll lock and focus restore.
 *
 * images: [{ src, image, caption, tags: string[], fresh?: boolean }]
 */
/** Relative height of a frame (height / width), from the static import's size. */
const ratio = (img) => {
  const im = typeof img.image === "object" ? img.image : null;
  return im?.width && im?.height ? im.height / im.width : 1;
};

/** Greedy shortest-column packing that keeps each item's original index. */
function balance(items, n) {
  const cols = Array.from({ length: n }, () => ({ h: 0, items: [] }));
  items.forEach((img, idx) => {
    const col = cols.reduce((a, b) => (b.h < a.h - 0.01 ? b : a));
    col.items.push({ img, idx });
    col.h += ratio(img);
  });
  return cols.map((c) => c.items);
}

function Tile({ img, onOpen }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      className="group relative block w-full overflow-hidden rounded-xl bg-safari-brown/10 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset-orange"
      aria-label={`Open photo: ${img.caption}`}
    >
      <Image
        src={img.image || img.src}
        alt={img.alt || img.caption}
        sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
        placeholder={typeof img.image === "object" && img.image?.blurDataURL ? "blur" : "empty"}
        className="w-full h-auto transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
      />
      {img.fresh && (
        <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-[0.18em] bg-sunrise-yellow text-midnight-black px-2.5 py-1 rounded-full">
          New
        </span>
      )}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-midnight-black/80 via-midnight-black/30 to-transparent text-sand-cream text-xs md:text-sm font-body leading-snug opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300">
        {img.caption}
      </span>
    </button>
  );
}

export function GalleryGrid({ images, filters = [] }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null); // index into `shown`
  const lastTrigger = useRef(null);
  const closeBtn = useRef(null);

  const shown = useMemo(
    () => (filter === "all" ? images : images.filter((img) => img.tags?.includes(filter))),
    [images, filter],
  );

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const go = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, go]);

  const current = open === null ? null : shown[open];

  return (
    <>
      {filters.length > 0 && (
        <div role="group" aria-label="Filter photographs" className="flex flex-wrap gap-2 mb-10">
          {[{ id: "all", label: "All" }, ...filters].map((f) => {
            const count =
              f.id === "all" ? images.length : images.filter((i) => i.tags?.includes(f.id)).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-body font-semibold transition-colors ${
                  active
                    ? "bg-safari-brown text-sand-cream"
                    : "text-safari-brown hover:bg-safari-brown/8 border border-safari-brown/20"
                }`}
              >
                {f.label}
                <span className={`ml-2 tabular-nums text-xs ${active ? "text-sunrise-yellow" : "text-safari-brown/80"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* One balanced layout per breakpoint (2 / 3 / 4 columns). Items go, in
          reading order, into the currently shortest column, so new frames
          spread across the top rows instead of filling column 1 first.
          Hidden layouts are display:none, so their lazy images never load. */}
      {[
        { n: 2, cls: "flex md:hidden" },
        { n: 3, cls: "hidden md:flex xl:hidden" },
        { n: 4, cls: "hidden xl:flex" },
      ].map(({ n, cls }) => (
        <div key={n} className={`${cls} gap-3 md:gap-5 items-start`}>
          {balance(shown, n).map((col, c) => (
            <ul key={c} className="flex-1 min-w-0 flex flex-col gap-3 md:gap-5">
              {col.map(({ img, idx }) => (
                <li key={img.src}>
                  <Tile img={img} onOpen={(el) => { lastTrigger.current = el; setOpen(idx); }} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[60] bg-midnight-black/95 backdrop-blur-sm flex flex-col"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 md:px-8 py-4 text-sand-cream">
            <span className="font-label text-xs font-bold tracking-[0.25em] tabular-nums text-sunrise-yellow">
              {String(open + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}
            </span>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              className="w-11 h-11 rounded-full border border-sand-cream/25 hover:bg-sand-cream hover:text-midnight-black flex items-center justify-center transition-colors"
              aria-label="Close photo"
            >
              <X size={22} />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 px-4 md:px-24 pb-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-full">
              <Image
                key={current.src}
                src={current.image || current.src}
                alt={current.alt || current.caption}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {[
              { dir: -1, Icon: ChevronLeft, side: "left-2 md:left-6", label: "Previous photo" },
              { dir: 1, Icon: ChevronRight, side: "right-2 md:right-6", label: "Next photo" },
            ].map(({ dir, Icon, side, label }) => (
              <button
                key={dir}
                type="button"
                onClick={() => go(dir)}
                aria-label={label}
                className={`absolute ${side} top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-midnight-black/60 border border-sand-cream/20 text-sand-cream hover:bg-sunrise-yellow hover:text-midnight-black hover:border-sunrise-yellow flex items-center justify-center transition-colors`}
              >
                <Icon size={24} />
              </button>
            ))}
          </div>

          <p className="text-center text-sand-cream/90 font-body text-sm md:text-base px-6 pb-6" onClick={(e) => e.stopPropagation()}>
            {current.caption}
          </p>
        </div>
      )}
    </>
  );
}
