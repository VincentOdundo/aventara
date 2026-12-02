import Link from "next/link";
import { Section, Breadcrumbs, FaqSection } from "../ui";
import {
  breadcrumbLd,
  faqLd,
  graph,
  hubCrumbs,
  hubFaqs,
  offerCatalogLd,
  safariListLd,
  webPageLd,
} from "../../lib/seo";
import { safariPackages, getCurrentSeason, getSafarisByCountry } from "../../data/safaris";
import { HUB_CONTENT } from "../../data/hubContent";
import { PHOTOS as P } from "../../data/photos";
import { JsonLd } from "../seo/JsonLd";
import { SafarisFilterGrid } from "./SafarisFilterGrid";

const HERO_BY_COUNTRY = {
  kenya: P.elephantKiliLeft,
  tanzania: P.leopardTree,
  combined: P.kilimanjaro,
};

export function hubMetaForCountry(country) {
  return (
    {
      kenya: [
        "Kenya Budget Safari Packages & Prices (2–8 Days)",
        "Kenya budget safaris from 2 to 8 days with per-person prices for low and high season. Park fees, meals and transfers included.",
      ],
      tanzania: [
        "Tanzania Budget Safari Packages & Prices (3–6 Days)",
        "Serengeti, Ngorongoro, Tarangire and Lake Manyara safaris from 3 to 6 days, with per-person prices for low and high season.",
      ],
      combined: [
        "Kenya & Tanzania Combined Safaris (10–12 Days)",
        "Cross-border safaris from 10 to 12 days covering the Masai Mara, Amboseli, the Serengeti and Ngorongoro Crater in one booking.",
      ],
    }[country] || [
      "Kenya & Tanzania Safari Packages & Prices",
      "Every safari we run in Kenya and Tanzania, from a Nairobi half-day to 12 days across both countries, with prices for low and high season.",
    ]
  );
}

export function SafarisHubView({ country = null }) {
  const heroPhoto = HERO_BY_COUNTRY[country] || P.lionPack;
  const hubGuide = HUB_CONTENT[country || "all"] || HUB_CONTENT.all;
  const hubSeo = hubMetaForCountry(country);
  const crumbs = hubCrumbs(country);
  const faqs = hubFaqs(country);
  const baseSafaris = country ? getSafarisByCountry(country) : safariPackages;
  const pagePath = country ? `/safaris/${country}` : "/safaris";
  const breadcrumb = breadcrumbLd(crumbs, pagePath);
  const season = getCurrentSeason();
  const fromPrice = (list) => Math.min(...list.map((x) => x.price[season]));
  const ledger = [
    { key: "all", label: "All safaris", to: "/safaris", list: safariPackages },
    { key: "kenya", label: "Kenya", to: "/safaris/kenya", list: getSafarisByCountry("kenya") },
    { key: "tanzania", label: "Tanzania", to: "/safaris/tanzania", list: getSafarisByCountry("tanzania") },
    { key: "combined", label: "Kenya & Tanzania", to: "/safaris/combined", list: getSafarisByCountry("combined") },
    { key: "half-day", label: "Nairobi half-day tour", to: "/safari/half-day-nairobi-tour", list: safariPackages.filter((x) => x.slug === "half-day-nairobi-tour") },
  ].map((r) => ({ ...r, count: r.list.length, from: fromPrice(r.list) }));

  const pageTitle =
    country === "kenya"
      ? "Kenya Budget Safari Packages"
      : country === "tanzania"
        ? "Tanzania Budget Safari Packages"
        : country === "combined"
          ? "Kenya & Tanzania Combined Safaris"
          : "Kenya & Tanzania Safari Packages";

  const pageDesc = country
    ? country === "combined"
      ? "Cross-border overland expeditions spanning Kenya and Tanzania via Namanga in one booking."
      : country === "kenya"
        ? "Daily shared and private 4x4 safaris from Nairobi covering Masai Mara, Amboseli, Lake Nakuru and Lake Naivasha."
        : "Northern Circuit 4x4 safaris from Arusha covering Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara."
    : "From Nairobi half-day tours and 2-day Mara escapes to 12-day cross-border safaris — compare seasonal USD rates, parks and itineraries.";

  const ld = graph(
    webPageLd({
      path: pagePath,
      title: hubSeo[0],
      description: hubSeo[1],
      image: heroPhoto.src,
      type: "CollectionPage",
      breadcrumbId: breadcrumb["@id"],
    }),
    breadcrumb,
    safariListLd(baseSafaris, hubSeo[0]),
    offerCatalogLd(baseSafaris, hubSeo[0]),
    faqLd(faqs),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      {/* Ledger hero: prices written plainly in the margin. */}
      <section className="bg-sand-cream pt-32 md:pt-40 pb-14 md:pb-20" aria-labelledby="hub-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-6">
            <Breadcrumbs crumbs={crumbs} className="mb-8" />
            <span className="text-xs uppercase tracking-[0.35em] text-sunset-orange font-body font-bold mb-4 block">
              {country
                ? country === "combined"
                  ? "Cross-Border"
                  : country.charAt(0).toUpperCase() + country.slice(1)
                : "East Africa"}{" "}
              · {baseSafaris.length} package{baseSafaris.length === 1 ? "" : "s"}
            </span>
            <h1 id="hub-title" className="text-4xl md:text-6xl font-headline font-bold text-safari-brown tracking-[-0.02em] leading-[1.02]">
              {pageTitle}
            </h1>
            <p className="text-safari-brown/80 font-body mt-5 max-w-xl leading-relaxed">{pageDesc}</p>
          </div>

          <div className="lg:col-span-6">
            <p className="font-label text-[11px] font-bold uppercase tracking-[0.25em] text-safari-brown/80 mb-3">
              Price ledger · per person · {season === "high" ? "high" : "low"} season
            </p>
            <ul className="border-t border-safari-brown/20">
              {ledger.map((row) => {
                const current = (row.key === "all" && !country) || row.key === country;
                return (
                  <li key={row.key} className="border-b border-safari-brown/20">
                    <Link
                      href={row.to}
                      aria-current={current ? "page" : undefined}
                      className={`group grid grid-cols-[1fr_auto_auto] items-baseline gap-4 py-4 transition-colors hover:text-sunset-orange ${
                        current ? "text-sunset-orange" : "text-midnight-black"
                      }`}
                    >
                      <span className="font-headline font-bold text-xl md:text-2xl">{row.label}</span>
                      <span className="text-xs text-safari-brown/80 tabular-nums">
                        {row.count} trip{row.count === 1 ? "" : "s"}
                      </span>
                      <span className="font-headline font-bold text-xl md:text-2xl tabular-nums text-right min-w-[6.5rem]">
                        <span className="text-xs font-body font-semibold text-safari-brown/80 mr-1">from</span>${row.from.toLocaleString()}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>


      {/* Unique Collection Editorial Guide */}
      <section className="bg-sand-cream border-b border-savannah-gold/20">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-10">
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-safari-brown mb-4">
              {hubGuide.heading}
            </h2>
            <div className="space-y-3 text-sm md:text-[15px] font-body text-safari-brown/85 leading-relaxed">
              {hubGuide.paragraphs.map((p, idx) => (
                <p key={idx} data-speakable={idx === 0 ? "true" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-body">
              {hubGuide.quickLinks.map((ql) => (
                <Link
                  key={ql.to}
                  href={ql.to}
                  className="font-bold text-sunset-orange hover:underline underline-offset-2"
                >
                  {ql.label} &rarr;
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <Section className="py-16 md:py-20 bg-sand-cream">
        <SafarisFilterGrid baseSafaris={baseSafaris} initialSeason={season} />

        <FaqSection
          faqs={faqs}
          title={`${pageTitle}: questions and answers`}
          className="mt-20 max-w-4xl"
        />
      </Section>
    </>
  );
}
