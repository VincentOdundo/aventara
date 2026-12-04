import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "../lib/metadata";

const LINKS = [
  { to: "/safaris", label: "All safari packages and prices" },
  { to: "/safaris/kenya", label: "Kenya safaris" },
  { to: "/safaris/tanzania", label: "Tanzania safaris" },
  { to: "/safaris/combined", label: "Kenya & Tanzania safaris" },
  { to: "/destinations", label: "Parks and reserves" },
  { to: "/contact", label: "Ask for a quote" },
];

export const metadata = buildMetadata({
  title: "Page Not Found",
  description:
    "This page does not exist. Browse our Kenya and Tanzania safari packages or contact us for a quote.",
  path: "/404",
  noindex: true,
  markdown: false,
});

/**
 * "Off the track": the zero in 404 is the logo's sun, set halfway below the
 * horizon; a dashed game-drive track wanders off the edge of the page.
 */
export default function NotFound() {
  return (
    <section className="relative min-h-[100svh] bg-midnight-black text-sand-cream overflow-hidden hz-grain pat pat-rays flex flex-col" aria-labelledby="nf-title">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[30%] w-full h-[40%] pointer-events-none"
      >
        <path
          d="M-20 330 C 220 300, 300 380, 520 320 S 860 210, 1000 260 S 1300 120, 1480 60"
          fill="none"
          stroke="#FFD34D"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeDasharray="10 12"
          pathLength="1"
          className="hz-route-draw"
          style={{ strokeDasharray: "0.008 0.01" }}
        />
      </svg>

      <div className="relative z-[2] mt-auto w-full max-w-screen-2xl mx-auto px-6 lg:px-12 pt-32 pb-10">
        <p className="hz-eyebrow text-sand-cream/60 mb-6">Error 404 · Off the track</p>

        <div className="relative flex items-end justify-start gap-[2vw] select-none" aria-hidden="true">
          <span className="hz-display text-[clamp(7rem,min(26vw,34vh),24rem)] leading-[0.8]">4</span>
          <span className="relative block w-[clamp(5.5rem,min(19vw,25vh),17rem)] aspect-square mb-[1vw]">
            <span
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle at 50% 40%, var(--color-sunrise-yellow), var(--color-savannah-gold) 50%, var(--color-sunset-orange))",
                clipPath: "inset(0 0 50% 0)",
              }}
            />
          </span>
          <span className="hz-display text-[clamp(7rem,min(26vw,34vh),24rem)] leading-[0.8]">4</span>
        </div>
        <div className="hz-rule" />

        <div className="grid lg:grid-cols-12 gap-x-6 gap-y-10 pt-8">
          <div className="lg:col-span-5">
            <h1 id="nf-title" className="hz-display text-4xl md:text-5xl">This trail has gone cold</h1>
            <p className="mt-4 text-sand-cream/70 max-w-md leading-relaxed">
              The link may be old or mistyped. Any of these will get you back on the road.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-x-8 border-t border-sand-cream/15">
            {LINKS.map((link) => (
              <li key={link.to} className="border-b border-sand-cream/15">
                <Link
                  href={link.to}
                  className="group flex items-center justify-between gap-3 py-4 text-sm font-medium text-sand-cream/85 hover:text-sunrise-yellow transition-colors"
                >
                  {link.label}
                  <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
