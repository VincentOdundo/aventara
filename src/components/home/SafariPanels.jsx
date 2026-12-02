"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "../ui/Photo";

/**
 * Featured safaris as tall field-photo panels. Desktop: one panel is open
 * (photo, parks, price, CTA); the others are slim vertical spines showing the
 * day count and title. Hover OR keyboard focus opens a panel; nothing is pinned
 * or scroll-jacked. Below lg the panels become a swipeable row of full cards.
 *
 * panels: [{ slug, title, days, parks: string[], price: number, photo }]
 */
export function SafariPanels({ panels, seasonLabel }) {
  const [open, setOpen] = useState(0);

  return (
    <>
      {/* Desktop: expanding spines */}
      <ul
        data-component="safari-panels"
        className="hidden lg:flex gap-3 h-[min(78svh,44rem)]"
        aria-label="Featured safaris"
      >
        {panels.map((p, i) => {
          const active = i === open;
          return (
            <li
              key={p.slug}
              className="relative min-w-0 transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none"
              style={{ flexGrow: active ? 5 : 1, flexBasis: 0 }}
              onMouseEnter={() => setOpen(i)}
            >
              <Link
                href={`/safari/${p.slug}`}
                onFocus={() => setOpen(i)}
                className="group absolute inset-0 overflow-hidden rounded-2xl bg-safari-brown text-sand-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sunset-orange"
                aria-label={`${p.title}, ${p.days} days, from $${p.price.toLocaleString()} per person`}
              >
                <Photo
                  src={p.photo.src}
                  fill
                  sizes="(max-width: 1280px) 60vw, 50vw"
                  className={`w-full h-full transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] ${
                    active ? "scale-100 brightness-100" : "scale-[1.08] brightness-[.55] saturate-[.8]"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-midnight-black/85 via-midnight-black/25 to-transparent transition-opacity duration-700 ${
                    active ? "opacity-100" : "opacity-60"
                  }`}
                />

                {/* Spine (closed state) */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 flex flex-col items-center justify-between py-6 transition-opacity duration-500 ${
                    active ? "opacity-0" : "opacity-100 delay-200"
                  }`}
                >
                  <span className="font-label text-[11px] font-bold tracking-[0.25em] text-sunrise-yellow tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="[writing-mode:vertical-rl] rotate-180 font-headline font-bold text-lg tracking-wide whitespace-nowrap">
                    {p.title}
                  </span>
                  <span className="font-headline font-bold text-2xl text-sunrise-yellow">{p.days}d</span>
                </div>

                {/* Open state */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-8 xl:p-10 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
                    active ? "opacity-100 translate-y-0 delay-150" : "opacity-0 translate-y-4 pointer-events-none"
                  }`}
                >
                  <p className="font-label text-[11px] font-bold uppercase tracking-[0.25em] text-sunrise-yellow mb-3">
                    {String(i + 1).padStart(2, "0")} · {p.days} days · {p.parks.slice(0, 3).join(" · ")}
                  </p>
                  <h3 className="font-headline font-bold text-3xl xl:text-4xl leading-[1.05] max-w-md">
                    {p.title}
                  </h3>
                  <div className="mt-6 flex items-end justify-between gap-6">
                    <p>
                      <span className="block text-xs text-sand-cream/70">From, per person · {seasonLabel}</span>
                      <span className="font-headline font-bold text-4xl">${p.price.toLocaleString()}</span>
                    </p>
                    <span className="inline-flex items-center gap-2 rounded-full bg-sunrise-yellow text-midnight-black px-5 py-2.5 text-sm font-bold group-hover:gap-3 transition-all">
                      View itinerary <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mobile / tablet: swipe row of full cards */}
      <ul className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-8 px-8 pb-4 field-strip" aria-label="Featured safaris">
        {panels.map((p, i) => (
          <li key={p.slug} className="snap-start shrink-0 w-[78vw] sm:w-[46vw]">
            <Link
              href={`/safari/${p.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-safari-brown text-sand-cream"
            >
              <Photo src={p.photo.src} fill sizes="(max-width: 640px) 78vw, 46vw" className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-black/85 via-midnight-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-label text-[10px] font-bold uppercase tracking-[0.22em] text-sunrise-yellow mb-2">
                  {String(i + 1).padStart(2, "0")} · {p.days} days
                </p>
                <h3 className="font-headline font-bold text-xl leading-tight">{p.title}</h3>
                <p className="mt-3 text-sm">
                  <span className="text-sand-cream/70">From </span>
                  <span className="font-bold text-lg">${p.price.toLocaleString()}</span>
                  <span className="text-sand-cream/70"> pp</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
