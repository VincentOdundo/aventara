import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "../lib/metadata";
import { PHOTOS as P } from "../data/photos";
import { Photo } from "../components/ui/Photo";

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

export default function NotFound() {
  return (
    <section className="bg-sand-cream text-midnight-black font-body pt-28 md:pt-36 pb-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        <figure className="md:col-span-5 relative aspect-[4/5] max-h-[70svh] w-full rounded-[2rem] overflow-hidden bg-safari-brown">
          <Photo
            src={P.leopardGrassTall.src}
            fill
            priority
            sizes="(max-width: 768px) 92vw, 38vw"
            className="w-full h-full"
          />
          <figcaption className="absolute left-5 bottom-4 text-[11px] uppercase tracking-[0.2em] font-bold text-sand-cream bg-midnight-black/55 backdrop-blur-sm px-3 py-1.5 rounded-full">
            Even the leopard is looking elsewhere
          </figcaption>
        </figure>

        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-[0.3em] text-sunset-orange font-bold mb-4">
            Error 404 · Trail gone cold
          </p>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-safari-brown mb-5 leading-[1.02] tracking-[-0.02em]">
            We could not find that page
          </h1>
          <p className="text-safari-brown/80 mb-10 max-w-lg">
            The link may be old or mistyped. These pages will get you back on the
            trail.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 border-t border-safari-brown/15">
            {LINKS.map((link) => (
              <li key={link.to} className="border-b border-safari-brown/15">
                <Link
                  href={link.to}
                  className="group flex items-center justify-between gap-3 py-4 sm:pr-6 text-sm font-bold text-safari-brown hover:text-sunset-orange transition-colors"
                >
                  {link.label}
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
