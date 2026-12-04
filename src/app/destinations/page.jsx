import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "../../lib/metadata";
import {
  breadcrumbLd,
  destinationListLd,
  destinationsHubFaqs,
  faqLd,
  graph,
  pageCrumbs,
  webPageLd,
} from "../../lib/seo";
import { destinations } from "../../data/destinations";
import { PHOTOS as P, PARK_PORTRAITS } from "../../data/photos";
import { JsonLd } from "../../components/seo/JsonLd";
import { Breadcrumbs, FaqSection } from "../../components/ui";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHead } from "../../components/ui/SectionHead";
import { ClosingCta } from "../../components/ui/ClosingCta";
import { DestTile } from "../../components/destinations/DestTile";
import { SafariMap } from "../../components/map/SafariMap";
import { safariPackages } from "../../data/safaris";
import { mapRoutes } from "../../lib/routes";
import { ParkIndex } from "../../components/destinations/ParkIndex";

const heroImg = P.lionVehicle.src;


const title = "Safari Destinations in Kenya & Tanzania";
const description =
  "The parks and reserves on our routes: Masai Mara, Amboseli, Lake Nakuru, Lake Naivasha, Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/destinations",
  imageAlt: "Safari destinations across Kenya and Tanzania national parks",
});

export default function DestinationsHubPage() {
  const crumbs = pageCrumbs("Destinations", "/destinations");
  const breadcrumb = breadcrumbLd(crumbs, "/destinations");
  const faqs = destinationsHubFaqs();
  const kenyaDestinations = destinations.filter((d) => d.country === "Kenya");
  const tzDestinations = destinations.filter((d) => d.country === "Tanzania");
  // A spread of routes to trace: short Kenya, long Kenya, Tanzania, both countries.
  const routes = mapRoutes(
    [
      "3-day-masai-mara-budget",
      "3-day-amboseli-budget",
      "5-day-triple-gem-kenya",
      "8-day-mara-nakuru-amboseli-budget",
      "3-day-serengeti-ngorongoro",
      "5-day-tanzania-complete",
      "12-day-kenya-tanzania-complete",
    ]
      .map((slug) => safariPackages.find((x) => x.slug === slug))
      .filter(Boolean),
  );

  const ld = graph(
    webPageLd({
      path: "/destinations",
      title,
      description,
      image: heroImg,
      type: "CollectionPage",
      breadcrumbId: breadcrumb["@id"],
    }),
    breadcrumb,
    destinationListLd(destinations),
    faqLd(faqs),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      <PageHero
        id="destinations-title"
        photo={P.lionVehicle}
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow={`${destinations.length} parks · 2 countries`}
        title="Safari destinations in Kenya & Tanzania"
        ledger={[
          { label: "Kenya", value: kenyaDestinations.length, note: "parks" },
          { label: "Tanzania", value: tzDestinations.length, note: "parks" },
        ]}
        lead="Every park on our routes, with the months we rate best. Pick one to see what lives there and which safaris go."
        actions={
          <>
            <Link href="/safaris" className="btn-explore px-6 py-3 text-sm">Explore trips <ArrowRight size={16} /></Link>
            <Link href="/contact" className="btn-plan px-6 py-3 text-sm text-sand-cream">Plan a custom trip</Link>
          </>
        }
      />

      {/* The circuit in relief: every park at its real position, routes traced from the hub */}
      <section className="bg-midnight-black text-sand-cream py-24 md:py-32 pat pat-topo-dark" aria-labelledby="circuit-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="The circuit" title="One road, two countries" tone="dark" id="circuit-title">
            <p>
              Kenya trips leave from Nairobi, Tanzania trips from Arusha. Pick a
              safari to trace its route across the parks.
            </p>
          </SectionHead>
          <SafariMap routes={routes} initial={0} />
        </div>
      </section>

      {/* Index of every park */}
      <section className="bg-sand-cream text-midnight-black py-24 md:py-32" aria-labelledby="index-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="Every park" title="The index" id="index-title">
            <p>Name, country and the months we rate best, at a glance.</p>
          </SectionHead>
          <ParkIndex
            parks={destinations.map((d) => ({
              slug: d.slug,
              name: d.name,
              country: d.country,
              bestTime: d.bestTime,
              image: (PARK_PORTRAITS[d.slug] || { src: d.image }).src,
            }))}
          />
        </div>
      </section>

      {[
        { key: "kenya", label: "Kenya", title: "Heart of the savannah", list: kenyaDestinations, guide: "/kenya", trips: "/safaris/kenya", bg: "bg-sand-cream" },
        { key: "tanzania", label: "Tanzania", title: "Endless horizons", list: tzDestinations, guide: "/tanzania", trips: "/safaris/tanzania", bg: "bg-surface-container-low" },
      ].map((c) => (
        <section key={c.key} className={`${c.bg} text-midnight-black py-24 md:py-32`} aria-labelledby={`${c.key}-title`}>
          <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
            <SectionHead label={c.label} title={c.title} id={`${c.key}-title`}>
              <div className="flex flex-wrap gap-3">
                <Link href={c.trips} className="btn-destinations px-6 py-3 text-sm">{c.label} safaris <ArrowRight size={15} /></Link>
                <Link href={c.guide} className="btn-plan px-6 py-3 text-sm text-midnight-black">{c.label} guide</Link>
              </div>
            </SectionHead>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
              {c.list.map((dest, i) => (
                <li key={dest.id} className={i % 3 === 1 ? "lg:mt-24" : ""}>
                  <DestTile dest={dest} photo={(PARK_PORTRAITS[dest.slug] || {}).src} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="bg-sand-cream text-midnight-black py-24 md:py-32">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid grid-cols-12 gap-x-6">
          <p className="col-span-12 lg:col-span-2 hz-eyebrow text-safari-brown/65 mb-8 lg:pt-3">Questions</p>
          <FaqSection faqs={faqs} title="Kenya & Tanzania safari destinations: questions and answers" className="col-span-12 lg:col-span-8" />
        </div>
      </section>

      <ClosingCta title={<>Chart your<br />East Africa</>} />
    </>
  );
}
