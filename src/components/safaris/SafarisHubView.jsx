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
import { PageHero } from "../ui/PageHero";
import { ClosingCta } from "../ui/ClosingCta";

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

      <PageHero
        id="hub-title"
        photo={heroPhoto}
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow={`${country ? (country === "combined" ? "Cross-border" : country.charAt(0).toUpperCase() + country.slice(1)) : "East Africa"} · ${baseSafaris.length} package${baseSafaris.length === 1 ? "" : "s"}`}
        title={pageTitle}
        ledger={[
          { label: "From", value: "$" + fromPrice(baseSafaris).toLocaleString(), note: "/person" },
          { label: "Season", value: season === "high" ? "High" : "Low" },
        ]}
        lead={pageDesc}
        actions={<a href="#packages" className="btn-explore px-6 py-3 text-sm">See the packages</a>}
      />

      {/* Guide + price ledger */}
      <section className="bg-sand-cream text-midnight-black py-20 md:py-28">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <h2 className="hz-display text-4xl md:text-5xl mb-8">{hubGuide.heading}</h2>
            <div className="space-y-4 text-safari-brown/85 leading-relaxed">
              {hubGuide.paragraphs.map((p, idx) => (
                <p key={idx} data-speakable={idx === 0 ? "true" : undefined}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {hubGuide.quickLinks.map((ql) => (
                <Link key={ql.to} href={ql.to} className="font-semibold text-sunset-orange hover:underline underline-offset-4">
                  {ql.label} &rarr;
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="hz-eyebrow text-safari-brown/65 mb-4">
              Price ledger · per person · {season === "high" ? "high" : "low"} season
            </p>
            <ul className="border-t border-[var(--line)]">
              {ledger.map((row) => {
                const current = (row.key === "all" && !country) || row.key === country;
                return (
                  <li key={row.key} className="border-b border-[var(--line)]">
                    <Link
                      href={row.to}
                      aria-current={current ? "page" : undefined}
                      className={`group grid grid-cols-[1fr_auto_auto] items-baseline gap-4 py-4 transition-colors hover:text-sunset-orange ${current ? "text-sunset-orange" : "text-midnight-black"}`}
                    >
                      <span className="hz-display text-2xl">{row.label}</span>
                      <span className="text-xs text-safari-brown/70 hz-num">{row.count} trip{row.count === 1 ? "" : "s"}</span>
                      <span className="hz-num text-xl font-semibold text-right min-w-[6.5rem]">
                        <span className="text-xs font-medium text-safari-brown/70 mr-1">from</span>${row.from.toLocaleString()}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <Section id="packages" className="py-20 md:py-28 bg-surface-container-low scroll-mt-20">
        <SafarisFilterGrid baseSafaris={baseSafaris} initialSeason={season} />

        <FaqSection
          faqs={faqs}
          title={`${pageTitle}: questions and answers`}
          className="mt-24 max-w-4xl"
        />
      </Section>

      <ClosingCta />
    </>
  );
}
