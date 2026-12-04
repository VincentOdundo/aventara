import { routeFor } from "../data/geo";

/** Safari packages → SafariMap routes (skips trips with no mappable parks). */
export function mapRoutes(packages) {
  return packages
    .map((s) => {
      const r = routeFor(s);
      if (!r) return null;
      return {
        id: s.slug,
        title: s.title,
        href: `/safari/${s.slug}`,
        meta: `${s.days}d`,
        stops: r.stops,
      };
    })
    .filter(Boolean);
}
