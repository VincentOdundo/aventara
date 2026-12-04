import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "../ui/Photo";

/** Editorial destination tile: photo, then caption on a hairline (no card box). */
export function DestTile({ dest, photo, aspect = "aspect-[4/5]", sizes = "(max-width: 768px) 92vw, 33vw", big = false }) {
  return (
    <Link href={`/destinations/${dest.slug}`} className="hz-dest group block">
      <div className={`relative overflow-hidden rounded-sm bg-safari-brown hz-unveil ${aspect}`}>
        <Photo src={photo || dest.image} fill sizes={sizes} className="hz-dest__img w-full h-full" />
      </div>
      <div className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 items-baseline border-t border-[var(--line)] pt-4">
        <div>
          <span className="hz-eyebrow text-sunset-orange">{dest.country}{dest.bestTime ? ` · ${dest.bestTime.split("(")[0].trim()}` : ""}</span>
          <h3 className={`hz-display mt-1.5 ${big ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"} group-hover:text-sunset-orange transition-colors`}>
            {dest.name}
          </h3>
          {dest.tagline && <p className="mt-2 text-sm text-safari-brown/75 max-w-md">{dest.tagline}</p>}
        </div>
        <ArrowUpRight className="hz-dest__arrow text-sunset-orange" size={24} strokeWidth={1.5} aria-hidden="true" />
      </div>
    </Link>
  );
}

export default DestTile;
