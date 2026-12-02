import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowRight, Sparkles, Calendar, Compass, Sun } from "lucide-react";
import { buildMetadata } from "../../../lib/metadata";
import {
  SITE_URL,
  breadcrumbLd,
  destinationCrumbs,
  destinationFaqs,
  destinationLd,
  faqLd,
  graph,
  safariListLd,
  safarisForDestination,
  truncateText,
  usd,
  webPageLd,
} from "../../../lib/seo";
import { destinations, getDestinationBySlug } from "../../../data/destinations";
import { DESTINATION_CONTENT } from "../../../data/destinationContent";
import { getCurrentSeason } from "../../../data/safaris";
import { Photo } from "../../../components/ui/Photo";
import { PARK_PORTRAITS } from "../../../data/photos";
import { ParkPrints } from "../../../components/destinations/ParkPrints";
import { JsonLd } from "../../../components/seo/JsonLd";
import { Section, AnimatedSection, StaggerContainer, Breadcrumbs, FaqSection } from "../../../components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

function destSeoCopy(dest) {
  const relatedSafaris = safarisForDestination(dest);
  const fromPrice = relatedSafaris.length
    ? Math.min(...relatedSafaris.map((s) => s.price.low))
    : null;
  const title = relatedSafaris.length
    ? `${dest.name} Safari Packages & Guide, ${dest.country}`
    : `${dest.name} Safari Guide, ${dest.country}`;
  const description = relatedSafaris.length
    ? truncateText(
        `What to expect in ${dest.name}, ${dest.country}, when to visit, and ${relatedSafaris.length === 1 ? "our safari" : `the ${relatedSafaris.length} safaris`} visiting there from ${usd(fromPrice)} per person.`,
        158,
      )
    : truncateText(
        `What to expect in ${dest.name}, ${dest.country}, best time to visit (${dest.bestTime}), wildlife highlights and custom private safaris from Nairobi.`,
        158,
      );
  return { relatedSafaris, title, description };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return {};
  const { title, description } = destSeoCopy(dest);
  return buildMetadata({
    title,
    description,
    path: `/destinations/${dest.slug}`,
    imageAlt: `${dest.name}, ${dest.country} wildlife safari`,
  });
}

export default async function DestinationDetailPage({ params }) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const { relatedSafaris, title, description } = destSeoCopy(dest);
  const editorial = DESTINATION_CONTENT[dest.slug];
  const crumbs = destinationCrumbs(dest);
  const faqs = destinationFaqs(dest, relatedSafaris);
  const destPath = `/destinations/${dest.slug}`;
  const breadcrumb = breadcrumbLd(crumbs, destPath);
  const season = getCurrentSeason();

  const ld = graph(
    webPageLd({
      path: destPath,
      title,
      description,
      image: dest.image,
      mainEntityId: `${SITE_URL}${destPath}#destination`,
      breadcrumbId: breadcrumb["@id"],
    }),
    destinationLd(dest),
    breadcrumb,
    relatedSafaris.length
      ? safariListLd(relatedSafaris, `Safaris visiting ${dest.name}`)
      : null,
    faqLd(faqs),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      {/* Journal-page hero: the park's name and facts on the page, its frame pinned beside them. */}
      <section className="field-map bg-sand-cream pt-28 md:pt-36 pb-14 md:pb-20" aria-labelledby="park-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs crumbs={crumbs} className="mb-8" />
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-sunset-orange font-body font-bold mb-4">
              <MapPin size={14} aria-hidden="true" /> {dest.country}
            </span>
            <h1 id="park-title" className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold text-safari-brown tracking-[-0.02em] leading-[0.98]">
              {dest.name}
              {relatedSafaris.length > 0 ? " " : null}
              {relatedSafaris.length > 0 ? <span className="block text-2xl md:text-3xl mt-3 text-sunset-orange tracking-normal">Safaris</span> : null}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-safari-brown/85 font-body leading-relaxed max-w-2xl">
              {dest.tagline}
            </p>

            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-safari-brown/20 pt-6 max-w-2xl">
              <div>
                <dt className="font-label text-[11px] uppercase tracking-[0.2em] font-bold text-safari-brown/80 mb-1">Best time</dt>
                <dd className="font-headline font-bold text-lg text-midnight-black leading-snug">{(dest.bestTime || "").split("(")[0].trim()}</dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase tracking-[0.2em] font-bold text-safari-brown/80 mb-1">Our trips here</dt>
                <dd className="font-headline font-bold text-lg text-midnight-black">
                  {relatedSafaris.length > 0 ? `${relatedSafaris.length} safari${relatedSafaris.length === 1 ? "" : "s"}` : "Custom routes"}
                </dd>
              </div>
              {relatedSafaris.length > 0 && (
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-[0.2em] font-bold text-safari-brown/80 mb-1">From, per person</dt>
                  <dd className="font-headline font-bold text-lg text-sunset-orange">
                    ${Math.min(...relatedSafaris.map((x) => x.price[season])).toLocaleString()}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href={relatedSafaris.length > 0 ? "#park-safaris" : "/safaris"}
                className="btn-explore inline-flex items-center gap-2 rounded-full px-7 py-3"
              >
                {relatedSafaris.length > 0 ? `See the ${dest.name} safaris` : "Explore Trips"} <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-plan inline-flex items-center gap-2 rounded-full px-7 py-3 text-midnight-black">
                Plan Your Adventure
              </Link>
            </div>
          </div>

          <figure className="order-first lg:order-none lg:col-span-5 relative aspect-[4/3] lg:aspect-[4/5] lg:max-h-[80svh] w-full rounded-[2rem] overflow-hidden bg-safari-brown lg:rotate-[0.6deg]">
            <Photo
              src={(PARK_PORTRAITS[dest.slug] || { src: dest.image }).src}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="w-full h-full"
            />
            <figcaption className="absolute left-5 bottom-5 text-[11px] uppercase tracking-[0.2em] font-bold text-sand-cream bg-midnight-black/55 backdrop-blur-sm px-3 py-1.5 rounded-full">
              {dest.name} · field frame
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Content */}
      <Section className="py-16 md:py-24 bg-sand-cream text-midnight-black font-body">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <AnimatedSection>
              <span className="text-xs uppercase tracking-[0.3em] text-sunset-orange font-body font-bold mb-2 block">
                Destination Field Guide
              </span>
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-safari-brown mb-6">
                About {dest.name}
              </h2>
              <div className="space-y-4 text-safari-brown/90 font-body leading-relaxed text-[15px] md:text-base mb-10">
                <p data-speakable="true">{dest.description}</p>
                {editorial?.overviewParagraphs?.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-2xl md:text-3xl font-headline font-bold text-safari-brown mb-6">
                Wildlife &amp; Landscape Highlights
              </h2>
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 mb-12">
                {dest.highlights.map((h, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 border-t border-safari-brown/12 pt-4"
                  >
                    <Sparkles size={17} className="text-sunset-orange mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-body font-medium text-midnight-black leading-relaxed">
                      {h}
                    </span>
                  </div>
                ))}
              </StaggerContainer>
            </AnimatedSection>

            {editorial && (
              <AnimatedSection className="space-y-8 mb-12">
                <div className="border-t border-safari-brown/15 pt-8">
                  <h2 className="text-xl font-headline font-bold text-safari-brown mb-3 flex items-center gap-2">
                    <Sun size={18} className="text-sunset-orange" />
                    When to Visit {dest.name}
                  </h2>
                  <p className="text-sm text-safari-brown/90 leading-relaxed">
                    {editorial.bestTimeDetail}
                  </p>
                </div>

                <div className="border-t border-safari-brown/15 pt-8">
                  <h2 className="text-xl font-headline font-bold text-safari-brown mb-3 flex items-center gap-2">
                    <Compass size={18} className="text-sunset-orange" />
                    Distances &amp; How {dest.name} Fits a Safari Route
                  </h2>
                  <p className="text-sm text-safari-brown/90 leading-relaxed mb-4">
                    {editorial.routeFit}
                  </p>
                  {editorial.nearbyLinks?.length > 0 && (
                    <div className="pt-3 border-t border-safari-brown/10">
                      <p className="text-xs font-bold uppercase tracking-wider text-sunset-orange mb-2">
                        Parks commonly paired with {dest.name}
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {editorial.nearbyLinks.map((nb) => (
                          <li key={nb.slug}>
                            <Link
                              href={`/destinations/${nb.slug}`}
                              className="font-bold text-safari-brown underline decoration-savannah-gold underline-offset-2 hover:text-sunset-orange"
                            >
                              {nb.label}
                            </Link>
                            <span className="text-safari-brown/80"> — {nb.note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="border-t border-safari-brown/15 pt-8">
                  <h2 className="text-xl font-headline font-bold text-safari-brown mb-3 flex items-center gap-2">
                    <Calendar size={18} className="text-sunset-orange" />
                    What a Typical Day in {dest.name} Looks Like
                  </h2>
                  <p className="text-sm text-safari-brown/90 leading-relaxed">
                    {editorial.typicalDay}
                  </p>
                </div>
              </AnimatedSection>
            )}

            {dest.gallery && dest.gallery.length > 0 && (
              <AnimatedSection>
                <h2 className="text-2xl font-headline font-bold text-safari-brown mb-6">
                  Scenes from {dest.name}
                </h2>
                <ParkPrints images={dest.gallery} name={dest.name} />
              </AnimatedSection>
            )}

            <FaqSection
              faqs={faqs}
              title={`${dest.name}: questions and answers`}
              className="mt-14"
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky under-header-16 bg-surface-container-low/85 rounded-2xl p-7 divide-y divide-safari-brown/12">
              <div className="pb-6">
                <h2 className="font-headline font-bold text-lg text-safari-brown mb-4">
                  Quick Facts
                </h2>
                <div className="space-y-4 text-sm font-body">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-sunset-orange mt-0.5" />
                    <div>
                      <p className="font-bold text-midnight-black">Country</p>
                      <Link
                        href={dest.country === "Kenya" ? "/kenya" : "/tanzania"}
                        className="text-sunset-orange font-semibold hover:underline underline-offset-2"
                      >
                        {dest.country} Safari Guide
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar size={16} className="text-sunset-orange mt-0.5" />
                    <div>
                      <p className="font-bold text-midnight-black">Best Time to Visit</p>
                      <p className="text-safari-brown/80">{dest.bestTime}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-safari-brown/10 space-y-3">
                  <Link
                    href="/contact"
                    className="btn-plan w-full border-2 border-savannah-gold text-midnight-black hover:bg-savannah-gold/15 font-body font-bold rounded-full py-3 px-6 text-sm inline-flex items-center justify-center gap-2 transition-all"
                  >
                    Request a Custom Quote
                  </Link>
                  <Link
                    href="/destinations"
                    className="btn-destinations w-full bg-gradient-to-r from-midnight-black via-safari-brown to-midnight-black text-sand-cream font-body font-semibold rounded-full py-3 px-6 text-sm inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
                  >
                    All Destinations <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {relatedSafaris.length > 0 ? (
                <div id="park-safaris" className="pt-6 scroll-mt-28">
                  <h2 className="font-headline font-bold text-lg text-safari-brown mb-4">
                    Safaris visiting {dest.name}
                  </h2>
                  <div className="divide-y divide-safari-brown/10 font-body">
                    {relatedSafaris.map((safari) => (
                      <Link
                        key={safari.id}
                        href={`/safari/${safari.slug}`}
                        className="flex items-center justify-between py-3 group"
                      >
                        <div className="pr-3">
                          <p className="font-bold text-sm text-midnight-black group-hover:text-sunset-orange transition-colors">
                            {safari.title}
                          </p>
                          <p className="text-xs text-safari-brown/75">
                            {safari.days === 0.5 ? "Half day" : `${safari.days} days`}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-bold text-sunset-orange text-sm">
                            ${safari.price[season].toLocaleString()}
                          </p>
                          <p className="text-xs text-safari-brown/75">/person</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/safaris"
                    className="btn-explore w-full bg-gradient-to-b from-sunrise-yellow to-savannah-gold text-midnight-black text-sm font-body font-bold rounded-full py-3 px-6 mt-5 inline-flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition-all"
                  >
                    Compare All Safaris <ArrowRight size={15} />
                  </Link>
                </div>
              ) : (
                <div className="pt-6">
                  <h2 className="font-headline font-bold text-lg text-safari-brown mb-3">
                    Custom Private {dest.name} Safaris
                  </h2>
                  <p className="text-sm text-safari-brown/80 leading-relaxed mb-4">
                    We organize private 4x4 itineraries to {dest.name} from Nairobi
                    tailored to your dates, group size, and preferred camps — often
                    paired with{" "}
                    <Link
                      href="/safari/3-day-amboseli-budget"
                      className="font-bold text-sunset-orange hover:underline"
                    >
                      Amboseli
                    </Link>{" "}
                    or the{" "}
                    <Link
                      href="/safari/3-day-masai-mara-budget"
                      className="font-bold text-sunset-orange hover:underline"
                    >
                      Masai Mara
                    </Link>
                    .
                  </p>
                  <Link
                    href="/contact"
                    className="btn-explore w-full bg-gradient-to-b from-sunrise-yellow to-savannah-gold text-midnight-black text-sm font-body font-bold rounded-full py-3 px-6 inline-flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition-all"
                  >
                    Ask for a 24h Quote <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
