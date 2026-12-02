import { Photo } from "../ui/Photo";

// Off-grid placements for up to six prints (desktop). Each print has a size,
// a vertical offset, a slight rotation and a drift depth (scroll parallax).
const LAYOUT = [
  { cls: "md:col-span-7", offset: "md:mt-0", rot: "-1.2deg", depth: "-28px", aspect: "aspect-[3/2]" },
  { cls: "md:col-span-5", offset: "md:mt-24", rot: "1.4deg", depth: "36px", aspect: "aspect-[4/5]" },
  { cls: "md:col-span-4 md:col-start-2", offset: "md:-mt-6", rot: "1deg", depth: "20px", aspect: "aspect-[4/5]" },
  { cls: "md:col-span-6", offset: "md:mt-6", rot: "-1.6deg", depth: "-36px", aspect: "aspect-[3/2]" },
  { cls: "md:col-span-5 md:col-start-3", offset: "md:mt-6", rot: "0.8deg", depth: "26px", aspect: "aspect-[3/2]" },
  { cls: "md:col-span-4", offset: "md:mt-20", rot: "-0.9deg", depth: "-22px", aspect: "aspect-[4/5]" },
];

/**
 * "Prints tucked in the journal": the park's field frames placed off-grid at
 * slight angles, drifting at different depths as the section scrolls past
 * (CSS scroll-driven animation; still prints where unsupported or under
 * reduced motion). Server component, no JS.
 */
export function ParkPrints({ images, name }) {
  return (
    <ul data-component="park-prints" className="park-prints grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-x-8 md:gap-y-0 items-start" aria-label={`Photographs from ${name}`}>
      {images.slice(0, 6).map((src, i) => {
        const l = LAYOUT[i];
        return (
          <li
            key={src}
            className={`${l.cls} ${l.offset} park-print`}
            style={{ "--rot": l.rot, "--depth": l.depth }}
          >
            <figure className={`relative ${l.aspect} rounded-xl overflow-hidden bg-safari-brown ring-[6px] md:ring-8 ring-surface-container-lowest`}>
              <Photo src={src} fill sizes="(max-width: 768px) 50vw, 40vw" className="w-full h-full" />
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

export default ParkPrints;
