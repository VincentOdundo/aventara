import { BORDER, PEAKS, PLACES, PLANE, project } from "../../data/geo";

/**
 * Flat SVG version of the safari map: same projection as the 3D relief.
 * Server-renderable; it is the no-JS, reduced-motion, no-WebGL and
 * pre-load state. Park labels link to their destination pages.
 */
const P = (lat, lon) => {
  const { x, y } = project(lat, lon);
  return [x, -y];
};

function arcPath(stops) {
  let d = "";
  for (let i = 0; i < stops.length - 1; i++) {
    const [ax, ay] = P(stops[i].lat, stops[i].lon);
    const [bx, by] = P(stops[i + 1].lat, stops[i + 1].lon);
    if (i === 0) d += `M${ax.toFixed(3)} ${ay.toFixed(3)}`;
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const dist = Math.hypot(bx - ax, by - ay);
    const cx = mx - (by - ay) * 0.18, cy = my + (bx - ax) * 0.18 - dist * 0.12;
    d += ` Q${cx.toFixed(3)} ${cy.toFixed(3)} ${bx.toFixed(3)} ${by.toFixed(3)}`;
  }
  return d;
}

export function SafariMapFlat({ stops, parks, className = "", labels = true }) {
  const show = parks ?? Object.keys(PLACES);
  const onRoute = new Set((stops || []).map((s) => s.slug));
  const pad = 0.3;
  const vb = `${-PLANE.w / 2 - pad} ${-PLANE.h / 2 - pad} ${PLANE.w + pad * 2} ${PLANE.h + pad * 2}`;
  const border = BORDER.map(([la, lo]) => P(la, lo).map((n) => n.toFixed(3)).join(",")).join(" ");
  return (
    <svg viewBox={vb} className={`block w-full h-full ${className}`} role="img" aria-label="Map of the Kenya and Tanzania safari circuit">
      <defs>
        <radialGradient id="flat-fade" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#2A1500" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0A0906" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-PLANE.w / 2 - pad} y={-PLANE.h / 2 - pad} width={PLANE.w + pad * 2} height={PLANE.h + pad * 2} fill="url(#flat-fade)" />
      {/* relief as concentric contour rings around the peaks */}
      {PEAKS.map((pk) => {
        const [x, y] = P(pk.lat, pk.lon);
        return [1, 2, 3, 4].map((k) => (
          <circle key={pk.name + k} cx={x} cy={y} r={pk.r * k * 0.42} fill="none" stroke="#F59E0B" strokeOpacity={0.28 - k * 0.05} strokeWidth="0.018" />
        ));
      })}
      <polyline points={border} fill="none" stroke="#FDF6E3" strokeOpacity="0.4" strokeWidth="0.025" strokeDasharray="0.08 0.07" />
      <text {...(() => { const [x, y] = P(-2.1, 38.6); return { x, y }; })()} fill="#FDF6E3" fillOpacity="0.4" fontSize="0.2" letterSpacing="0.06" className="uppercase">Kenya</text>
      <text {...(() => { const [x, y] = P(-4.15, 37.2); return { x, y }; })()} fill="#FDF6E3" fillOpacity="0.4" fontSize="0.2" letterSpacing="0.06" className="uppercase">Tanzania</text>
      {stops && stops.length > 1 && (
        <path d={arcPath(stops)} fill="none" stroke="#FFD34D" strokeWidth="0.045" strokeLinecap="round" pathLength="1" className="hz-route-draw" />
      )}
      {show.map((slug) => {
        const p = PLACES[slug];
        if (!p) return null;
        const [x, y] = P(p.lat, p.lon);
        const on = !stops || onRoute.has(slug);
        return (
          <a key={slug} href={`/destinations/${slug}`} className="group">
            <circle cx={x} cy={y} r={stops && on ? 0.09 : 0.065} fill={stops && on ? "#FFD34D" : "#FDF6E3"} fillOpacity={on ? 1 : 0.35} />
            {labels && (
              <text x={x + 0.14} y={y + 0.07} fontSize="0.21" fill="#FDF6E3" fillOpacity={on ? 0.9 : 0.35} className="group-hover:fill-[#FFD34D]">
                {p.name}
              </text>
            )}
          </a>
        );
      })}
      {stops?.[0] && (() => {
        const [x, y] = P(stops[0].lat, stops[0].lon);
        return (
          <g>
            <circle cx={x} cy={y} r="0.11" fill="none" stroke="#FFD34D" strokeWidth="0.03" />
            <text x={x + 0.16} y={y - 0.12} fontSize="0.2" fill="#FFD34D">{stops[0].name}</text>
          </g>
        );
      })()}
    </svg>
  );
}

export default SafariMapFlat;
