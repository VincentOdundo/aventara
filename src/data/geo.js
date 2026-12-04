// Real coordinates (decimal degrees, approximate park centres) for the
// safari map. One projection is shared by the 3D map and its SVG fallback, so
// both draw the same geography. The border is a simplified Kenya–Tanzania line
// (Lake Victoria → Namanga → north of Kilimanjaro → coast at Vanga).

export const PLACES = {
  "masai-mara": { name: "Masai Mara", lat: -1.49, lon: 35.14, country: "Kenya" },
  "lake-nakuru": { name: "Lake Nakuru", lat: -0.36, lon: 36.09, country: "Kenya" },
  "lake-naivasha": { name: "Lake Naivasha", lat: -0.77, lon: 36.4, country: "Kenya" },
  "hells-gate": { name: "Hell's Gate", lat: -0.91, lon: 36.31, country: "Kenya" },
  amboseli: { name: "Amboseli", lat: -2.65, lon: 37.26, country: "Kenya" },
  tsavo: { name: "Tsavo", lat: -2.98, lon: 38.47, country: "Kenya" },
  "ol-pejeta": { name: "Ol Pejeta", lat: 0.03, lon: 36.9, country: "Kenya" },
  "nairobi-national-park": { name: "Nairobi NP", lat: -1.37, lon: 36.86, country: "Kenya" },
  serengeti: { name: "Serengeti", lat: -2.33, lon: 34.83, country: "Tanzania" },
  ngorongoro: { name: "Ngorongoro", lat: -3.24, lon: 35.49, country: "Tanzania" },
  tarangire: { name: "Tarangire", lat: -3.83, lon: 36.0, country: "Tanzania" },
  "lake-manyara": { name: "Lake Manyara", lat: -3.53, lon: 35.83, country: "Tanzania" },
};

export const HUBS = {
  nairobi: { name: "Nairobi", lat: -1.29, lon: 36.82 },
  arusha: { name: "Arusha", lat: -3.37, lon: 36.68 },
};

export const PEAKS = [
  { name: "Kilimanjaro", lat: -3.07, lon: 37.35, h: 1, r: 0.55 },
  { name: "Mt Kenya", lat: -0.15, lon: 37.31, h: 0.7, r: 0.45 },
  { name: "Ngorongoro rim", lat: -3.2, lon: 35.5, h: 0.32, r: 0.28, crater: true },
  { name: "Mt Meru", lat: -3.25, lon: 36.75, h: 0.45, r: 0.3 },
];

export const BORDER = [
  [-1.0, 33.95], [-1.55, 34.95], [-2.0, 35.75], [-2.55, 36.79], [-2.95, 37.5],
  [-3.06, 37.62], [-3.45, 37.74], [-3.68, 37.82], [-4.2, 38.5], [-4.68, 39.2],
];

// Map window (degrees) and plane size (world units).
export const BOUNDS = { latMin: -4.4, latMax: 0.4, lonMin: 33.9, lonMax: 39.3 };
export const PLANE = { w: 10.8, h: 9.6 };

/** lat/lon → plane coords (x right, y "north"), centred on 0. */
export function project(lat, lon) {
  const { latMin, latMax, lonMin, lonMax } = BOUNDS;
  return {
    x: ((lon - lonMin) / (lonMax - lonMin) - 0.5) * PLANE.w,
    y: ((lat - latMin) / (latMax - latMin) - 0.5) * PLANE.h,
  };
}

const ALIAS = {
  "masai mara": "masai-mara",
  "lake nakuru": "lake-nakuru",
  "lake naivasha": "lake-naivasha",
  naivasha: "lake-naivasha",
  "hell's gate": "hells-gate",
  amboseli: "amboseli",
  tsavo: "tsavo",
  "tsavo national park": "tsavo",
  "ol pejeta": "ol-pejeta",
  "ol pejeta conservancy": "ol-pejeta",
  "nairobi national park": "nairobi-national-park",
  serengeti: "serengeti",
  ngorongoro: "ngorongoro",
  "ngorongoro crater": "ngorongoro",
  tarangire: "tarangire",
  "lake manyara": "lake-manyara",
};

export const slugForPark = (name) => ALIAS[String(name).toLowerCase().trim()];

/**
 * A safari's route as map stops, in itinerary order, starting at its hub.
 * Kenya trips start in Nairobi, Tanzania trips in Arusha. Single-country
 * trips return to their hub; combined trips show only the outbound order.
 */
export function routeFor(pkg) {
  const country = String(pkg.country || "").toLowerCase();
  const hub = country === "tanzania" ? HUBS.arusha : HUBS.nairobi;
  const parks = (pkg.destinations || [])
    .map(slugForPark)
    .filter(Boolean)
    .filter((s, i, a) => a.indexOf(s) === i)
    .map((slug) => ({ slug, ...PLACES[slug] }));
  if (!parks.length) return null;
  const stops = [{ slug: "hub", ...hub }, ...parks];
  if (country !== "combined") stops.push({ slug: "hub-return", ...hub });
  return { stops, hub: hub.name };
}
