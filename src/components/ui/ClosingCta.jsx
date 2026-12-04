import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { SOCIAL_LINKS } from "../../data/company";

/**
 * The page's last word: dusk section, display title, two actions, and the
 * sun rising on the horizon line where the footer begins. Its #cta-title
 * hides the footer's own CTA row (globals.css) so the ask isn't repeated.
 */
export function ClosingCta({
  title = (<>Your African<br />story awaits</>),
  lead = "Tell us your dates and group size. We reply with a full quote within 24 hours.",
  primary = { href: "/safaris", label: "Explore trips" },
  motto = true,
}) {
  return (
    <section
      className="relative bg-midnight-black text-sand-cream overflow-hidden pt-28 md:pt-40 pb-[min(40vw,24rem)] text-center hz-grain"
      aria-labelledby="cta-title"
    >
      <div className="relative z-10 max-w-screen-xl mx-auto px-6">
        {motto && (
          <p className="font-script text-3xl md:text-4xl text-sunrise-yellow hz-reveal">Wild by Nature. Guided by Heart.</p>
        )}
        <h2 id="cta-title" className="hz-display text-[clamp(2.6rem,7.4vw,8.5rem)] mt-4 hz-reveal">{title}</h2>
        {lead && <p className="mt-8 text-lg text-sand-cream/75 max-w-xl mx-auto leading-relaxed hz-reveal">{lead}</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-3 hz-reveal">
          <Link href={primary.href} className="btn-explore px-8 py-4 text-base">
            <span>{primary.label}</span>
            <ArrowRight size={18} />
          </Link>
          <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-plan px-8 py-4 text-base text-sand-cream">
            <WhatsAppIcon size={18} />
            <span>Plan on WhatsApp</span>
          </a>
        </div>
      </div>
      <div className="hz-sun" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-sand-cream/25 z-10" aria-hidden="true" />
    </section>
  );
}

export default ClosingCta;
