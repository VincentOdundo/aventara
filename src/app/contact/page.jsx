import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { buildMetadata } from "../../lib/metadata";
import { ORG_ID, breadcrumbLd, contactFaqs, faqLd, graph, pageCrumbs, webPageLd } from "../../lib/seo";
import { useWhatsApp } from "../../hooks/useWhatsApp";
import { PHOTOS as P } from "../../data/photos";
import { Photo } from "../../components/ui/Photo";
import { TripAdvisorCard } from "../../components/ui/TripAdvisorCard";
import TripAdvisorIcon from "../../components/ui/TripAdvisorIcon";
import { SOCIAL_LINKS } from "../../data/company";
import { JsonLd } from "../../components/seo/JsonLd";
import { Section, AnimatedSection, Breadcrumbs, FaqSection } from "../../components/ui";
import { PageHero } from "../../components/ui/PageHero";
import WhatsAppIcon from "../../components/ui/WhatsAppIcon";
import { ContactForm } from "../../components/contact/ContactForm";

const heroImg = P.giraffeSunset.src;

const title = "Contact Cima Brava Adventures — City Market, Nairobi";
const description =
  "Book a Kenya or Tanzania safari directly with our City Market, Nairobi desk. WhatsApp +254 112 346 049 or email for a confirmed USD quote within 24 hours.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/contact",
  imageAlt: "Contact Cima Brava Adventures at City Market, Nairobi for safari quotes",
});

function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.82a4.84 4.84 0 0 1-1-.13Z" />
    </svg>
  );
}

export default function ContactPage() {
  const crumbs = pageCrumbs("Contact", "/contact");
  const breadcrumb = breadcrumbLd(crumbs, "/contact");
  const faqs = contactFaqs();
  const { generateInquiry } = useWhatsApp();

  const ld = graph(
    webPageLd({
      path: "/contact",
      title,
      description,
      image: heroImg,
      type: "ContactPage",
      mainEntityId: ORG_ID,
      breadcrumbId: breadcrumb["@id"],
    }),
    breadcrumb,
    faqLd(faqs),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      <PageHero
        id="contact-title"
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow="City Market · Nairobi, Kenya"
        title="Contact Cima Brava Adventures"
        ledger={[
          { label: "Reply", value: "24h" },
          { label: "Desk", value: "City Market" },
        ]}
        lead="Speak directly with our safari desk in Nairobi for shared 4x4 seats, private departures and custom Kenya or Tanzania quotes."
        actions={
          <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-explore px-6 py-3 text-sm">
            <WhatsAppIcon size={18} /> WhatsApp +254 112 346 049
          </a>
        }
      />

      <Section className="py-20 md:py-28 bg-sand-cream text-midnight-black font-body">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <AnimatedSection animation="left">
              <span className="hz-eyebrow text-sunset-orange mb-3 block">
                Direct Nairobi Safari Desk
              </span>
              <h2 className="hz-display text-4xl md:text-5xl mb-8">Request a quote</h2>
              <p className="text-safari-brown/85 leading-relaxed mb-8 font-body" data-speakable="true">
                Cima Brava Adventures operates directly from City Market in central
                Nairobi without overseas booking brokers. Send your target dates,
                traveller count, and preferred parks on WhatsApp or email — we
                check live vehicle seats and camp availability and reply within 24
                hours with a final per-person US dollar quote and day-by-day
                schedule.
              </p>

              <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <div className="flex items-start gap-4 py-5">
                  <Phone size={18} strokeWidth={1.5} className="text-sunset-orange mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-sm text-midnight-black">
                      Phone &amp; WhatsApp Reservations
                    </p>
                    <a
                      href="tel:+254112346049"
                      className="text-safari-brown/85 text-sm hover:text-sunset-orange transition-colors"
                    >
                      +254 112 346 049
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail size={18} strokeWidth={1.5} className="text-sunset-orange mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-sm text-midnight-black">Email</p>
                    <a
                      href="mailto:cimabravaadventures@gmail.com"
                      className="text-safari-brown/85 text-sm hover:text-sunset-orange transition-colors"
                    >
                      cimabravaadventures@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <MapPin size={18} strokeWidth={1.5} className="text-sunset-orange mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-sm text-midnight-black">Operations Base</p>
                    <p className="text-safari-brown/85 text-sm">
                      City Market, Muindi Mbingu Street, Nairobi, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock size={18} strokeWidth={1.5} className="text-sunset-orange mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-sm text-midnight-black">
                      Response Time &amp; Departures
                    </p>
                    <p className="text-safari-brown/85 text-sm">
                      Replies within 24 hours · Daily Kenya &amp; Tanzania departures
                      year-round
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3">
                <figure className="relative aspect-[3/4] rounded-sm overflow-hidden bg-safari-brown hz-unveil">
                  <Photo src={P.giraffePortraitTall.src} fill sizes="(max-width: 1024px) 45vw, 18vw" className="w-full h-full" />
                </figure>
                <figure className="relative aspect-[3/4] rounded-sm overflow-hidden bg-safari-brown hz-unveil mt-8">
                  <Photo src={P.cheetahApproachTall.src} fill sizes="(max-width: 1024px) 45vw, 18vw" className="w-full h-full" />
                </figure>
              </div>

              <div className="mt-10 pt-8 border-t border-current/15">
                <p className="hz-eyebrow text-safari-brown mb-4">
                  Follow Our Field Updates
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-11 h-11 rounded-full border border-[var(--line)] text-midnight-black flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow transition-colors"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-11 h-11 rounded-full border border-[var(--line)] text-midnight-black flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow transition-colors"
                  >
                    <TikTokIcon size={18} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-11 h-11 rounded-full border border-[var(--line)] text-midnight-black flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow transition-colors"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.tripadvisor}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Find us on TripAdvisor"
                    title="Find us on TripAdvisor"
                    className="w-11 h-11 rounded-full border border-[var(--line)] text-midnight-black flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow transition-colors"
                  >
                    <TripAdvisorIcon size={18} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-11 h-11 rounded-full border border-[var(--line)] text-midnight-black flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow transition-colors"
                  >
                    <WhatsAppIcon size={18} />
                  </a>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={generateInquiry("Custom Safari Request")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-destinations w-full inline-flex items-center justify-center gap-3 bg-midnight-black text-sand-cream border border-current/15 px-8 py-4 rounded-full font-semibold  transition-all active:scale-95"
                >
                  <WhatsAppIcon size={20} className="text-sunrise-yellow" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/company-profile"
                  className="btn-plan w-full inline-flex items-center justify-center gap-2 border-2 border-savannah-gold text-midnight-black bg-sand-cream px-8 py-3.5 rounded-full font-bold hover:bg-savannah-gold/15 transition-all"
                >
                  <span>View 2026–2027 Rate Card</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-3">
            <AnimatedSection animation="right">
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>

        <div className="mt-24 border-t border-[var(--line)] pt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="hz-display text-2xl md:text-3xl mb-4">
              Pickup &amp; Service Areas
            </h2>
            <p className="text-sm text-safari-brown/85 leading-relaxed mb-3">
              All Kenya road safaris include complimentary pickup and drop-off
              across Nairobi CBD, City Market, Westlands, Kilimani, Karen,
              Lang&apos;ata, Wilson Airport, and Jomo Kenyatta International Airport
              (JKIA).
            </p>
            <p className="text-sm text-safari-brown/85 leading-relaxed">
              Northern Tanzania routes start from Arusha hotels, with Kilimanjaro
              International Airport (JRO) transfers and Namanga border handovers
              arranged on combined bookings.
            </p>
          </div>

          <div>
            <h2 className="hz-display text-2xl md:text-3xl mb-4">
              What to Include for a Fast Quote
            </h2>
            <ul className="space-y-2 text-sm text-safari-brown/85">
              <li className="flex items-start gap-2">
                <CheckCircle size={15} className="text-sunset-orange mt-0.5 shrink-0" />
                <span>Preferred start date (or travel month for low vs high season rates)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={15} className="text-sunset-orange mt-0.5 shrink-0" />
                <span>Number of adults and any children (ages 0–11 qualify for child rates)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={15} className="text-sunset-orange mt-0.5 shrink-0" />
                <span>Shared 4x4 group seat (max 7) or private 4x4 vehicle preference</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={15} className="text-sunset-orange mt-0.5 shrink-0" />
                <span>Room setup (twin/double sharing vs private single room)</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="hz-display text-2xl md:text-3xl mb-4">
              Why Book Directly With Our Nairobi Desk
            </h2>
            <p className="text-sm text-safari-brown/85 leading-relaxed mb-3">
              Booking directly in Nairobi cuts out overseas agency markups while
              keeping every statutory cost transparent upfront — non-resident park
              fees, 4x4 Land Cruiser transport, camps, and meals are stated clearly
              in US dollars with free cancellation up to 30 days prior.
            </p>
            <p className="text-xs font-bold text-safari-brown space-x-2">
              <Link href="/safaris/kenya" className="text-sunset-orange hover:underline">
                Kenya Safaris
              </Link>
              <span>·</span>
              <Link href="/safaris/tanzania" className="text-sunset-orange hover:underline">
                Tanzania Safaris
              </Link>
              <span>·</span>
              <Link href="/safaris/combined" className="text-sunset-orange hover:underline">
                Combined Trips
              </Link>
              <span>·</span>
              <Link href="/destinations/ol-pejeta" className="text-sunset-orange hover:underline">
                Ol Pejeta
              </Link>
              <span>·</span>
              <Link href="/destinations/tsavo" className="text-sunset-orange hover:underline">
                Tsavo
              </Link>
            </p>
          </div>
        </div>

        <TripAdvisorCard variant="compact" className="mt-12" />

        <FaqSection faqs={faqs} title="Booking & quote questions" className="mt-16 max-w-4xl" />
      </Section>
    </>
  );
}
