/**
 * Horizon section header: a small label, a display title and an optional
 * aside, laid on the 12-column grid. Works on light (cream) and dark (dusk)
 * sections via `tone`.
 */
export function SectionHead({ label, title, children, tone = "light", id, as: H = "h2", className = "" }) {
  const muted = tone === "dark" ? "text-sand-cream/60" : "text-safari-brown/65";
  return (
    <header className={`grid grid-cols-12 gap-x-6 gap-y-6 items-end mb-12 md:mb-16 ${className}`}>
      {label && (
        <p className={`col-span-12 lg:col-span-2 hz-eyebrow ${muted} self-start lg:pt-3`}>{label}</p>
      )}
      <H
        id={id}
        className={`col-span-12 ${label ? "lg:col-span-6" : "lg:col-span-8"} hz-display text-[clamp(2.4rem,5.6vw,5.6rem)] hz-reveal`}
      >
        {title}
      </H>
      {children && (
        <div className={`col-span-12 lg:col-span-4 hz-reveal ${tone === "dark" ? "text-sand-cream/75" : "text-safari-brown/80"} leading-relaxed`}>
          {children}
        </div>
      )}
    </header>
  );
}

export default SectionHead;
