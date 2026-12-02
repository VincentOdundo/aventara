"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "../ui/Photo";

/**
 * The journal's table of contents: every park as a numbered row (name, country,
 * best months). Hovering or focusing a row swaps the sticky preview frame on
 * desktop; on phones each row carries its own thumbnail instead.
 *
 * parks: [{ slug, name, country, bestTime, image }]
 */
export function ParkIndex({ parks }) {
  const [active, setActiveRaw] = useState(0);
  // Only frames that have been shown are mounted, so the page loads one preview, not twelve.
  const [seen, setSeen] = useState(() => new Set([0]));
  const setActive = (i) => {
    setActiveRaw(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
  };
  const short = (t = "") => t.split("(")[0].trim();

  return (
    <div data-component="park-index" className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      <ol className="lg:col-span-7 border-t border-safari-brown/15" aria-label="Parks and reserves">
        {parks.map((p, i) => (
          <li key={p.slug} className="border-b border-safari-brown/15">
            <Link
              href={`/destinations/${p.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group grid grid-cols-[auto_1fr_auto] lg:grid-cols-[3rem_1fr_9rem_2rem] items-center gap-4 py-4 md:py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunset-orange ${
                i === active ? "lg:text-sunset-orange" : "text-midnight-black"
              } hover:text-sunset-orange`}
            >
              <span className="hidden lg:block font-label text-xs font-bold tabular-nums tracking-[0.2em] text-safari-brown/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="lg:hidden relative w-16 h-16 rounded-lg overflow-hidden bg-safari-brown shrink-0">
                <Photo src={p.image} fill sizes="64px" className="w-full h-full" alt="" />
              </span>
              <span className="min-w-0">
                <span className="block font-headline font-bold text-xl sm:text-2xl md:text-4xl leading-tight tracking-[-0.01em] lg:truncate">
                  {p.name}
                </span>
                <span className="block text-xs uppercase tracking-[0.18em] font-bold text-safari-brown/75 mt-1 lg:hidden">
                  {p.country} · {short(p.bestTime)}
                </span>
              </span>
              <span className="hidden lg:block text-right text-xs leading-snug text-safari-brown/80">
                <span className="block uppercase tracking-[0.18em] font-bold">{p.country}</span>
                <span className="block">{short(p.bestTime)}</span>
              </span>
              <ArrowUpRight
                size={22}
                aria-hidden="true"
                className="justify-self-end transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block lg:col-span-5 sticky under-header-16">
        <figure className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-safari-brown">
          {parks.map((p, i) => seen.has(i) && (
            <Photo
              key={p.slug}
              src={p.image}
              fill
              priority={i === 0}
              sizes="40vw"
              alt={i === active ? undefined : ""}
              className={`w-full h-full transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${
                i === active ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
              }`}
            />
          ))}
          <figcaption className="absolute left-5 bottom-5 right-5 flex items-end justify-between gap-4 text-sand-cream">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold bg-midnight-black/55 backdrop-blur-sm px-3 py-1.5 rounded-full">
              {String(active + 1).padStart(2, "0")} · {parks[active].name}
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
