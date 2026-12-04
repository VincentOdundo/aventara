import { Photo } from "./Photo";

/**
 * Inner-page hero in the home hero's grammar: eyebrow, display title sitting
 * on a horizon rule, then a ledger row (facts) and actions under the line.
 *
 *  photo     PHOTOS entry → full-bleed photograph with a dusk scrim.
 *            Omit for a dusk hero with the sun-ray pattern instead.
 *  ledger    [{ label, value, note? }] — short facts under the horizon.
 *  top       node above the eyebrow (breadcrumbs).
 *  compact   shorter hero for utility pages.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  photo,
  ledger = [],
  actions,
  top,
  compact = false,
  id = "page-title",
  children,
}) {
  // Column plan under the horizon: ledger (2 cols each) + lead + actions = 12,
  // or actions drop to their own row when the ledger is long.
  const n = ledger.length;
  const leadSpan = n >= 3 ? "lg:col-span-6" : n === 2 ? "lg:col-span-4" : n === 1 ? "lg:col-span-5" : "lg:col-span-6";
  const actSpan = n >= 3 ? "lg:col-span-12 lg:justify-start" : n === 1 ? "lg:col-span-5 lg:justify-end" : n === 2 ? "lg:col-span-4 lg:justify-end" : "lg:col-span-6 lg:justify-end";
  return (
    <section
      className={`hz-hero hz-grain ${compact ? "hz-ph--compact" : ""} bg-midnight-black text-sand-cream flex flex-col ${photo ? "" : "pat pat-rays"}`}
      aria-labelledby={id}
    >
      {photo && (
        <>
          <div className="hz-hero__media">
            <div className="hz-hero__drift absolute inset-0">
              <Photo src={photo.src} fill priority sizes="100vw" className="w-full h-full" />
            </div>
          </div>
          <div className="hz-hero__veil" />
        </>
      )}

      <div className="relative z-[2] mt-auto w-full max-w-screen-2xl mx-auto px-6 lg:px-12 pt-32 pb-8 md:pb-10">
        {top && <div className="hz-fade mb-6" style={{ "--d": 0 }}>{top}</div>}
        {eyebrow && (
          <p className="hz-fade hz-eyebrow text-sand-cream/80 mb-5 md:mb-6" style={{ "--d": 0 }}>
            {eyebrow}
          </p>
        )}
        <h1
          id={id}
          className={`hz-display hz-ph__title ${typeof title === "string" && title.length > 34 ? "hz-ph__title--long max-w-[24ch]" : "max-w-[18ch]"}`}
        >
          <span className="hz-line"><span style={{ "--d": 0 }}>{title}</span></span>
        </h1>

        <div className="hz-rule mt-6 md:mt-8" />

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-5 pt-5 md:pt-6 items-start">
          {ledger.map((f, i) => (
            <p key={f.label} className="hz-fade lg:col-span-2" style={{ "--d": i + 1 }}>
              <span className="block hz-eyebrow text-sand-cream/55">{f.label}</span>
              <span className="hz-num text-xl md:text-2xl font-semibold">{f.value}</span>
              {f.note && <span className="text-sm text-sand-cream/65"> {f.note}</span>}
            </p>
          ))}
          {lead && (
            <div
              className={`hz-fade col-span-2 ${leadSpan} text-sm md:text-base text-sand-cream/80 leading-relaxed max-w-xl`}
              style={{ "--d": ledger.length + 1 }}
            >
              {lead}
            </div>
          )}
          {actions && (
            <div
              className={`hz-fade col-span-2 ${actSpan} flex flex-wrap gap-3`}
              style={{ "--d": ledger.length + 2 }}
            >
              {actions}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

export default PageHero;
