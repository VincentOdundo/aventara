import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Calendar,
  CheckCircle,
  XCircle,
  Utensils,
  Hotel,
  ChevronDown,
  Users,
  Compass,
  Truck,
  Clock,
  Briefcase,
} from "lucide-react";
import { buildMetadata } from "../../../lib/metadata";
import {
  SITE_URL,
  breadcrumbLd,
  destinationsForSafari,
  durationLabel as lengthOf,
  faqLd,
  graph,
  safariCrumbs,
  safariDescription,
  safariFaqs,
  safariLd,
  safariTitle,
  similarSafaris,
  usd,
  webPageLd,
} from "../../../lib/seo";
import {
  safariPackages,
  getSafariBySlug,
  getCurrentSeason,
  SEASONS,
} from "../../../data/safaris";
import { SAFARI_CONTENT } from "../../../data/safariContent";
import { Photo } from "../../../components/ui/Photo";
import { RouteTrace } from "../../../components/safari/RouteTrace";
import { TripAdvisorCard } from "../../../components/ui/TripAdvisorCard";
import { AnimatedSection, Breadcrumbs, FaqSection } from "../../../components/ui";
import { JsonLd } from "../../../components/seo/JsonLd";
import { SafariBookingCard } from "../../../components/safari/SafariBookingCard";
import { PageHero } from "../../../components/ui/PageHero";
import { SectionHead } from "../../../components/ui/SectionHead";
import { SafariMap } from "../../../components/map/SafariMap";
import { routeFor } from "../../../data/geo";

export const dynamicParams = false;

export function generateStaticParams() {
  return safariPackages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const safari = getSafariBySlug(slug);
  if (!safari) return {};
  return buildMetadata({
    title: safariTitle(safari),
    description: safariDescription(safari),
    path: `/safari/${safari.slug}`,
    imageAlt: `${safari.title} — ${safari.destinations.join(", ")}`,
  });
}

export default async function SafariDetailPage({ params }) {
  const { slug } = await params;
  const safari = getSafariBySlug(slug);
  if (!safari) notFound();

  const crumbs = safariCrumbs(safari);
  const faqs = safariFaqs(safari);
  const editorial = SAFARI_CONTENT[safari.slug];
  const safariPath = `/safari/${safari.slug}`;
  const breadcrumb = breadcrumbLd(crumbs, safariPath);
  const title = safariTitle(safari);
  const desc = safariDescription(safari);
  const season = getCurrentSeason();

  const durationLabel = safari.days === 0.5 ? "Half Day" : `${safari.days} Days`;
  const maxGroupLabel =
    safari.maxGroupSize ||
    (safari.days < 1
      ? "Private"
      : safari.difficulty === "Budget" && safari.country !== "nairobi"
        ? "Max 7"
        : "Max 6");
  const mealsLabel = safari.itinerary.every((day) => /^none/i.test(day.meals))
    ? "Not included"
    : safari.days < 1
      ? "As listed"
      : "Full Board";
  const parks = destinationsForSafari(safari);
  const route = routeFor(safari);
  const mapRoute = route && { id: safari.slug, title: safari.title, stops: route.stops };
  const routeLine = route
    ? route.stops.filter((st, i, a) => i === 0 || st.slug !== "hub-return").map((st) => st.name).join(" → ") +
      (route.stops.at(-1).slug === "hub-return" ? ` → ${route.hub}` : "")
    : null;
  const related = similarSafaris(safari);

  const ld = graph(
    webPageLd({
      path: safariPath,
      title,
      description: desc,
      image: safari.image,
      mainEntityId: `${SITE_URL}${safariPath}#trip`,
      breadcrumbId: breadcrumb["@id"],
    }),
    safariLd(safari),
    breadcrumb,
    faqLd(faqs),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      <PageHero
        id="safari-title"
        photo={{ src: safari.image }}
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow={`${safari.country === "combined" ? "Kenya & Tanzania" : safari.country === "nairobi" ? "Nairobi" : safari.country[0].toUpperCase() + safari.country.slice(1)} · ${durationLabel}`}
        title={safari.title}
        ledger={[
          { label: "From", value: usd(safari.price[season]), note: "/person" },
          { label: "Group", value: maxGroupLabel },
          { label: "Meals", value: mealsLabel },
        ]}
        lead={safari.subtitle}
        actions={
          <>
            <a href="#booking" className="btn-explore px-6 py-3 text-sm">Check dates &amp; book</a>
            {route && <a href="#route" className="btn-plan px-6 py-3 text-sm text-sand-cream">See the route</a>}
          </>
        }
      />

      {route && (
        <section id="route" className="bg-midnight-black text-sand-cream py-20 md:py-28 pat pat-topo-dark scroll-mt-24" aria-labelledby="route-title">
          <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
            <SectionHead label="The route" title={`From ${route.hub}`} tone="dark" id="route-title">
              <p className="hz-num text-sand-cream/85">{routeLine}</p>
              <p className="mt-3 text-sm text-sand-cream/60">
                {[...new Set(safari.destinations)].length} {[...new Set(safari.destinations)].length === 1 ? "park" : "parks"} · {durationLabel.toLowerCase()} · road transfers in a pop-top 4x4
              </p>
            </SectionHead>
            <SafariMap routes={[mapRoute]} chooser={false} aspect="aspect-[4/5] md:aspect-[21/9]" />
          </div>
        </section>
      )}

      {/* Sticky Nav Bar */}
      <nav aria-label="On this page" className="bg-sand-cream/90 backdrop-blur-md sticky under-header z-30 border-b border-[var(--line)]">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 flex items-center gap-8 overflow-x-auto py-3 text-sm font-body">
          <a href="#overview" className="font-semibold text-midnight-black whitespace-nowrap">
            Overview
          </a>
          <a href="#itinerary" className="font-medium text-safari-brown hover:text-sunset-orange transition-colors whitespace-nowrap">
            Itinerary
          </a>
          <a href="#seasonal-rates" className="font-medium text-safari-brown hover:text-sunset-orange transition-colors whitespace-nowrap">
            Seasonal Pricing
          </a>
          <a href="#included" className="font-medium text-safari-brown hover:text-sunset-orange transition-colors whitespace-nowrap">
            What&apos;s Included
          </a>
          <a href="#booking" className="font-medium text-safari-brown hover:text-sunset-orange transition-colors whitespace-nowrap">
            Book Now
          </a>
          <a href="#faq" className="font-medium text-safari-brown hover:text-sunset-orange transition-colors whitespace-nowrap">
            Questions
          </a>
        </div>
      </nav>

      <div className="bg-sand-cream">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimatedSection id="overview" className="mb-14 scroll-mt-[120px]">
                <h2 className="hz-display text-4xl md:text-5xl mb-8">Why this route</h2>
                {editorial?.overviewParagraphs && (
                  <div className="space-y-5 mb-10 text-safari-brown/90 text-lg leading-relaxed max-w-3xl">
                    {editorial.overviewParagraphs.map((para, i) => (
                      <p key={i} data-speakable={i === 0 ? "true" : undefined}>
                        {para}
                      </p>
                    ))}
                  </div>
                )}

                {(parks.length > 0 || related.length > 0) && (
                  <div className="mb-8 border-l-2 border-savannah-gold pl-5 py-1 text-sm leading-relaxed text-safari-brown font-body">
                    {editorial?.relatedCopy && <p className="mb-2.5">{editorial.relatedCopy}</p>}
                    <p className="text-xs text-safari-brown/85 flex flex-wrap items-center gap-x-2 gap-y-1">
                      {parks.length > 0 && (
                        <>
                          <span className="hz-eyebrow text-sunset-orange">
                            Park guides:
                          </span>
                          {parks.map((park, idx) => (
                            <React.Fragment key={park.slug}>
                              <Link
                                href={`/destinations/${park.slug}`}
                                className="font-bold text-safari-brown underline decoration-savannah-gold underline-offset-2 hover:text-sunset-orange"
                              >
                                {park.name}
                              </Link>
                              {idx < parks.length - 1 && <span>·</span>}
                            </React.Fragment>
                          ))}
                        </>
                      )}
                      {related.length > 0 && (
                        <>
                          <span className="hz-eyebrow text-sunset-orange ml-1">
                            Compare routes:
                          </span>
                          {related.map((other, idx) => (
                            <React.Fragment key={other.slug}>
                              <Link
                                href={`/safari/${other.slug}`}
                                className="font-bold text-safari-brown underline decoration-savannah-gold underline-offset-2 hover:text-sunset-orange"
                              >
                                {other.title}
                              </Link>
                              {idx < related.length - 1 && <span>·</span>}
                            </React.Fragment>
                          ))}
                        </>
                      )}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2.5">
                  {safari.highlights.map((h, idx) => (
                    <span
                      key={idx}
                      className="bg-surface-container-low text-safari-brown px-3.5 py-1.5 rounded-full text-xs font-body font-semibold"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </AnimatedSection>

              {/* Always-Visible Seasonal Pricing Table */}
              <div
                id="seasonal-rates"
                className="mb-16 scroll-mt-[120px] border-t border-[var(--line)] pt-10"
              >
                <h2 className="hz-display text-3xl md:text-4xl mb-3">Rates by season</h2>
                <p className="text-sm font-body text-safari-brown/80 mb-5">
                  All rates below are per person in US dollars for {safari.title}.
                  Multi-day sharing rates apply when two or more travellers share a
                  room or tent.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm font-body">
                    <thead>
                      <tr className="border-b border-[var(--line)] text-xs uppercase tracking-wider text-safari-brown/80">
                        <th className="py-3 pr-4 font-bold">Season</th>
                        <th className="py-3 pr-4 font-bold">Travel Dates</th>
                        <th className="py-3 pr-4 font-bold">2+ Sharing (per person)</th>
                        <th className="py-3 font-bold">Single Room (1 traveller)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-safari-brown/10 text-safari-brown">
                      <tr>
                        <td className="py-3 pr-4 font-bold">Low Season</td>
                        <td className="py-3 pr-4">{SEASONS.low.dates}</td>
                        <td className="py-3 pr-4 font-bold text-sunset-orange hz-num text-lg">
                          {usd(safari.price.low)}
                        </td>
                        <td className="py-3 font-semibold">
                          {safari.singlePrice
                            ? usd(safari.singlePrice.low)
                            : usd(safari.price.low)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-bold">High Season</td>
                        <td className="py-3 pr-4">{SEASONS.high.dates}</td>
                        <td className="py-3 pr-4 font-bold text-sunset-orange hz-num text-lg">
                          {usd(safari.price.high)}
                        </td>
                        <td className="py-3 font-semibold">
                          {safari.singlePrice
                            ? usd(safari.singlePrice.high)
                            : usd(safari.price.high)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Itinerary (native <details> elements — SSR readable with zero JS) */}
              <div
                id="itinerary"
                className="mb-14 scroll-mt-[120px] md:scroll-mt-[136px] lg:scroll-mt-[150px]"
              >
                <h2 className="hz-display text-4xl md:text-5xl mb-10">Day by day</h2>
                <RouteTrace>
                <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
                  {safari.itinerary.map((day, idx) => (
                    <details
                      key={day.day}
                      open={idx === 0}
                      className="group"
                    >
                      <summary
                        data-route-stop
                        className="relative flex items-center justify-between py-5 cursor-pointer list-none hover:text-sunset-orange transition-colors"
                      >
                        <span className="route-dot" aria-hidden="true" />
                        <div className="flex items-center gap-5">
                          <span className="hz-eyebrow text-sunset-orange w-14 shrink-0">Day {day.day}</span>
                          <div>
                            <h3 className="text-xl font-headline font-semibold text-midnight-black group-hover:text-sunset-orange transition-colors">
                              {day.title}
                            </h3>
                            <p className="text-xs font-body text-sunset-orange font-semibold mt-0.5 flex items-center gap-1.5">
                              <MapPin size={12} /> {day.destination}
                            </p>
                          </div>
                        </div>
                        <ChevronDown
                          size={18}
                          className="text-safari-brown/75 transition-transform duration-300 group-open:rotate-180 shrink-0"
                        />
                      </summary>
                      <div className="pb-6 flex flex-col md:flex-row gap-6">
                        {day.image && (
                          <div className="md:w-1/3 shrink-0 rounded-sm overflow-hidden aspect-[4/3] relative">
                            <Photo
                              src={day.image}
                              fill
                              sizes="(max-width: 768px) 100vw, 250px"
                              className="w-full h-full"
                            />
                          </div>
                        )}
                        <div className="flex-1 space-y-4">
                          <p className="text-safari-brown/85 font-body text-sm leading-relaxed whitespace-pre-line">
                            {day.description}
                          </p>
                          <div className="flex flex-wrap gap-2.5 text-xs font-body">
                            <span className="flex items-center gap-1.5 bg-surface-container-low text-safari-brown px-3.5 py-1.5 rounded-full font-semibold">
                              <Utensils size={12} className="text-sunset-orange" />{" "}
                              {day.meals}
                            </span>
                            {day.accommodation && (
                              <span className="flex items-center gap-1.5 bg-surface-container-low text-safari-brown px-3.5 py-1.5 rounded-full font-semibold">
                                <Hotel size={12} className="text-sunset-orange" />{" "}
                                {day.accommodation}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
                </RouteTrace>
              </div>

              {/* Route & Practical Logistics */}
              {editorial?.logistics && (
                <div className="mb-14 border-t border-[var(--line)] pt-10">
                  <h2 className="hz-display text-3xl md:text-4xl mb-8">On the road</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm font-body text-safari-brown/85">
                    <div className="flex items-start gap-3">
                      <Clock size={18} className="text-sunset-orange mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-bold text-safari-brown mb-1">
                          Departure &amp; Return
                        </h3>
                        <p>{editorial.logistics.departure}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Compass size={18} className="text-sunset-orange mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-bold text-safari-brown mb-1">
                          Road Legs &amp; Distances
                        </h3>
                        <p>{editorial.logistics.driving}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Truck size={18} className="text-sunset-orange mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-bold text-safari-brown mb-1">
                          Safari Vehicle &amp; Group Size
                        </h3>
                        <p>{editorial.logistics.vehicle}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Briefcase size={18} className="text-sunset-orange mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-bold text-safari-brown mb-1">
                          Stays &amp; Luggage Guidance
                        </h3>
                        <p>{editorial.logistics.stayAndLuggage}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Included / Excluded */}
              <div
                id="included"
                className="scroll-mt-[120px] md:scroll-mt-[136px] lg:scroll-mt-[150px]"
              >
                <h2 className="hz-display text-4xl md:text-5xl mb-10">What&apos;s included</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="border-t-2 border-safari-brown/20 pt-5">
                    <h3 className="font-headline font-bold text-lg mb-4 text-safari-brown">
                      ✓ Included
                    </h3>
                    <ul className="space-y-3">
                      {safari.included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm font-body">
                          <CheckCircle size={16} className="text-savannah-gold mt-0.5 flex-shrink-0" />
                          <span className="text-safari-brown/85">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t-2 border-crane-red/35 pt-5">
                    <h3 className="font-headline font-bold text-lg mb-4 text-crane-red">
                      ✗ Excluded
                    </h3>
                    <ul className="space-y-3">
                      {safari.excluded.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm font-body">
                          <XCircle size={16} className="text-crane-red mt-0.5 flex-shrink-0" />
                          <span className="text-safari-brown/85">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {safari.optionalActivities && safari.optionalActivities.length > 0 && (
                  <div className="mt-10 border-t border-[var(--line)] pt-8">
                    <h3 className="font-headline font-bold text-lg mb-4 text-safari-brown">
                      Optional Add-On Experiences
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {safari.optionalActivities.map((act, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-4 py-3 border-b border-[var(--line)] text-sm"
                        >
                          <span className="font-medium text-safari-brown">{act.name}</span>
                          <span className="font-bold text-sunset-orange shrink-0">
                            ${act.price}/pp
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <FaqSection
                faqs={faqs}
                title={`${safari.title}: questions and answers`}
                className="mt-16"
              />

              {/* Park guides and similar trips */}
              <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
                {parks.length > 0 && (
                  <div className="border-t border-[var(--line)] pt-6">
                    <h2 className="font-headline font-bold text-lg mb-4 text-safari-brown">
                      Parks on this safari
                    </h2>
                    <ul className="space-y-2 text-sm font-body">
                      {parks.map((park) => (
                        <li key={park.slug}>
                          <Link
                            href={`/destinations/${park.slug}`}
                            className="font-bold text-safari-brown hover:text-sunset-orange underline-offset-2 hover:underline"
                          >
                            {park.name} guide
                          </Link>
                          <span className="text-safari-brown/75"> · {park.country}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {related.length > 0 && (
                  <div className="border-t border-[var(--line)] pt-6">
                    <h2 className="font-headline font-bold text-lg mb-4 text-safari-brown">
                      Related itineraries
                    </h2>
                    <ul className="space-y-2 text-sm font-body">
                      {related.map((other) => (
                        <li key={other.slug}>
                          <Link
                            href={`/safari/${other.slug}`}
                            className="font-bold text-safari-brown hover:text-sunset-orange underline-offset-2 hover:underline"
                          >
                            {other.title}
                          </Link>
                          <span className="text-safari-brown/75">
                            {" "}
                            · {lengthOf(other.days)} · from {usd(other.price.low)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <TripAdvisorCard variant="compact" className="mt-12" />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1" id="pricing">
              <SafariBookingCard safari={safari} initialSeason={season} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
