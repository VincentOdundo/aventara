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
import { PageHero } from "../../../components/ui/PageHero";
import { SectionHead } from "../../../components/ui/SectionHead";
import { ClosingCta } from "../../../components/ui/ClosingCta";
import { SafariMap } from "../../../components/map/SafariMap";
import { mapRoutes } from "../../../lib/routes";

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
  const routes = mapRoutes(relatedSafaris);
  const fromNow = relatedSafaris.length ? Math.min(...relatedSafaris.map((x) => x.price[season])) : null;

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

      <PageHero
        id="park-title"
        photo={{ src: dest.image }}
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow={dest.country}
        title={relatedSafaris.length > 0 ? `${dest.name} safaris` : dest.name}
        ledger={[
          { label: "Best time", value: (dest.bestTime || "").split("(")[0].trim() },
          { label: "Our trips", value: relatedSafaris.length > 0 ? relatedSafaris.length : "Custom" },
          ...(fromNow ? [{ label: "From", value: usd(fromNow), note: "/person" }] : []),
        ]}
        lead={dest.tagline}
        actions={
          <>
            <Link href={relatedSafaris.length > 0 ? "#park-safaris" : "/safaris"} className="btn-explore px-6 py-3 text-sm">
              {relatedSafaris.length > 0 ? `See the ${dest.name} safaris` : "Explore trips"} <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-plan px-6 py-3 text-sm text-sand-cream">Plan a custom trip</Link>
          </>
        }
      />

      <section className="bg-midnight-black text-sand-cream py-20 md:py-28 pat pat-topo-dark" aria-labelledby="park-map-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="On the map" title={routes.length ? `Trips through ${dest.name}` : `Where ${dest.name} sits`} tone="dark" id="park-map-title">
            <p>{routes.length ? "Every published safari that visits this park, traced from its starting city." : "We reach this park on private, custom routes from Nairobi."}</p>
          </SectionHead>
          <SafariMap routes={routes} initial={0} chooser={routes.length > 1} aspect={routes.length > 1 ? "aspect-[4/5] md:aspect-[16/10]" : "aspect-[4/5] md:aspect-[21/9]"} />
        </div>
      </section>

      {/* Content */}
      <Section className="py-20 md:py-28 bg-sand-cream text-midnight-black font-body">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <AnimatedSection>
              <span className="hz-eyebrow text-sunset-orange mb-2 block">
                Destination Field Guide
              </span>
              <h2 className="hz-display text-3xl md:text-4xl text-midnight-black mb-6">
                About {dest.name}
              </h2>
              <div className="space-y-5 text-safari-brown/90 leading-relaxed text-lg mb-14 max-w-3xl">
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
                    className="flex items-start gap-3 border-t border-[var(--line)] pt-4"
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
                <div className="border-t border-[var(--line)] pt-8">
                  <h2 className="text-xl font-headline font-bold text-safari-brown mb-3 flex items-center gap-2">
                    <Sun size={18} className="text-sunset-orange" />
                    When to Visit {dest.name}
                  </h2>
                  <p className="text-sm text-safari-brown/90 leading-relaxed">
                    {editorial.bestTimeDetail}
                  </p>
                </div>

                <div className="border-t border-[var(--line)] pt-8">
                  <h2 className="text-xl font-headline font-bold text-safari-brown mb-3 flex items-center gap-2">
                    <Compass size={18} className="text-sunset-orange" />
                    Distances &amp; How {dest.name} Fits a Safari Route
                  </h2>
                  <p className="text-sm text-safari-brown/90 leading-relaxed mb-4">
                    {editorial.routeFit}
                  </p>
                  {editorial.nearbyLinks?.length > 0 && (
                    <div className="pt-3 border-t border-safari-brown/10">
                      <p className="text-xs hz-eyebrow text-sunset-orange mb-2">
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

                <div className="border-t border-[var(--line)] pt-8">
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
            <div className="sticky under-header-16 border-t-2 border-midnight-black pt-6 divide-y divide-[var(--line)]">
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
                    className="btn-destinations w-full bg-midnight-black text-sand-cream font-body font-semibold rounded-full py-3 px-6 text-sm inline-flex items-center justify-center gap-2  transition-all"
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
                    className="btn-explore w-full bg-sunrise-yellow text-midnight-black text-sm font-body font-bold rounded-full py-3 px-6 mt-5 inline-flex items-center justify-center gap-2  transition-all"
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
                    className="btn-explore w-full bg-sunrise-yellow text-midnight-black text-sm font-body font-bold rounded-full py-3 px-6 inline-flex items-center justify-center gap-2  transition-all"
                  >
                    Ask for a 24h Quote <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>
      <ClosingCta title={<>See {dest.name}<br />for yourself</>} />
    </>
  );
}
