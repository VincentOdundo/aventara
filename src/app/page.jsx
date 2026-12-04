import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "../lib/metadata";
import {
  ORG_ID,
  faqLd,
  generalFaqs,
  graph,
  offerCatalogLd,
  safariListLd,
  truncateText,
  usd,
  webPageLd,
} from "../lib/seo";
import { safariPackages, allPackages, getCurrentSeason, getSafarisByCountry } from "../data/safaris";
import { destinations } from "../data/destinations";
import { PHOTOS as P } from "../data/photos";
import { SOCIAL_LINKS } from "../data/company";
import { FaqSection } from "../components/ui";
import WhatsAppIcon from "../components/ui/WhatsAppIcon";
import { Photo } from "../components/ui/Photo";
import { TripAdvisorCard } from "../components/ui/TripAdvisorCard";
import { JsonLd } from "../components/seo/JsonLd";
import { FieldStrip } from "../components/ui/FieldStrip";
import { SafariIndex } from "../components/home/SafariIndex";
import { SectionHead } from "../components/ui/SectionHead";
import { ClosingCta } from "../components/ui/ClosingCta";
import { SafariMap } from "../components/map/SafariMap";
import { mapRoutes } from "../lib/routes";

const fromPrice = Math.min(
  ...safariPackages.filter((s) => s.days >= 1).map((s) => s.price.low),
);
const dayTripPrice = Math.min(...allPackages.nairobi.map((s) => s.price.low));
const homeTitle = "Cima Brava Adventures Safaris — Kenya & Tanzania Budget Safaris";
const homeDesc = truncateText(
  `Cima Brava Adventures Safaris (Cima Brava Safaris) runs shared & private 4x4 Kenya & Tanzania safaris from Nairobi from ${usd(fromPrice)}/pp — park fees, stays & meals included.`,
  158,
);

export const metadata = buildMetadata({
  title: homeTitle,
  description: homeDesc,
  path: "/",
  imageAlt: P.elephantKiliRight.alt,
});

// "Straight off the game drive": our own frames, tall originals, strongest first.
const fieldFrames = [
  { photo: P.lionMoundTall, caption: "Male lion coming off a termite mound" },
  { photo: P.cheetahCubsTall, caption: "Cheetah mother walking two cubs down the track" },
  { photo: P.leopardBranchTall, caption: "Leopard draped along a branch" },
  { photo: P.elephantEarsKiliTall, caption: "Elephant, ears out, under Kilimanjaro", place: "Amboseli" },
  { photo: P.lionessesGreetingTall, caption: "Two lionesses greeting" },
  { photo: P.giraffeHillsideTall, caption: "Giraffe on a green hillside" },
  { photo: P.cheetahTrackTall, caption: "Cheetah walking the game-drive track" },
  { photo: P.leopardGrassTall, caption: "Leopard watching from the grass" },
  { photo: P.elephantsAcaciaTall, caption: "Elephants sharing one acacia's shade" },
  { photo: P.lionLandCruiserTall, caption: "Lion passing the Land Cruiser, engine off" },
];

// Editorial broken grid: one photo per place it can honestly stand for.
const destSlots = [
  { slug: "masai-mara", photo: P.leopardRockTall, frame: "lg:col-span-7 aspect-[4/5] lg:aspect-[6/7]" },
  { slug: "serengeti", photo: P.cheetahMound, frame: "lg:col-span-4 lg:col-start-9 lg:mt-48 aspect-[4/5]" },
  { slug: "ngorongoro", photo: P.lionessLying, frame: "lg:col-span-4 lg:col-start-2 aspect-[4/5]" },
  { slug: "amboseli", photo: P.tuskerKili, frame: "lg:col-span-6 lg:col-start-7 lg:mt-40 aspect-[3/2]" },
];

const principles = [
  {
    title: "Expert local guides",
    desc: "Kenyan and Tanzanian naturalists with decades of experience, sharing secrets of the bush through stories and tracks.",
  },
  {
    title: "Safety guaranteed",
    desc: "Fully insured vehicles, certified drivers, and 24/7 support throughout your journey across East Africa.",
  },
  {
    title: "Photography ready",
    desc: "Custom 4x4 pop-top safari vehicles with dust-free camera mounts and guaranteed window seats.",
  },
  {
    title: "Conservation first",
    desc: "Every booking supports local wildlife protection and community empowerment initiatives.",
  },
  {
    title: "Small groups",
    desc: "Maximum 6–7 guests per 4x4 cruiser ensuring intimate, window-seat wildlife encounters.",
  },
  {
    title: "Flexible booking",
    desc: "Free cancellation up to 30 days before departure. Reschedule with no extra fees.",
  },
];

export default function HomePage() {
  const faqs = generalFaqs();
  const season = getCurrentSeason();
  const featured = [
    ["2-day-masai-mara-overnight-budget", P.lionMoundTall],
    ["3-day-masai-mara-budget", P.cheetahCubsTall],
    ["3-day-amboseli-budget", P.elephantEarsKiliTall],
    ["6-day-tanzania-safari", P.lionGoldenTall],
    ["12-day-kenya-tanzania-complete", P.leopardBranchTall],
  ]
    .map(([slug, photo]) => {
      const s = safariPackages.find((x) => x.slug === slug);
      return s && { slug, title: s.title, days: s.days, parks: s.destinations, price: s.price[season], photo };
    })
    .filter(Boolean);
  const collections = [
    { label: "Kenya", to: "/safaris/kenya", count: getSafarisByCountry("kenya").length },
    { label: "Tanzania", to: "/safaris/tanzania", count: getSafarisByCountry("tanzania").length },
    { label: "Kenya & Tanzania", to: "/safaris/combined", count: getSafarisByCountry("combined").length },
  ];
  const featuredDestinations = destSlots.map((slot) => ({
    ...destinations.find((d) => d.slug === slot.slug),
    ...slot,
  }));

  const ld = graph(
    webPageLd({ path: "/", title: homeTitle, description: homeDesc, mainEntityId: ORG_ID }),
    safariListLd(safariPackages, "Kenya and Tanzania safari packages"),
    offerCatalogLd(safariPackages),
    faqLd(faqs),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />
      {/* ========== HERO — first light over Kilimanjaro ========== */}
      <section className="hz-hero bg-midnight-black text-sand-cream flex flex-col" aria-labelledby="home-title">
        <div className="hz-hero__media" aria-hidden="false">
          <div className="hz-hero__drift absolute inset-0">
            <Photo
              src={P.elephantKiliRight.src}
              fill
              priority
              sizes="100vw"
              className="w-full h-full"
            />
          </div>
        </div>
        <div className="hz-hero__veil" />

        <div className="mt-auto w-full max-w-screen-2xl mx-auto px-6 lg:px-12 pt-32 pb-8 md:pb-10">
          <h1 id="home-title">
            <span className="hz-fade block hz-eyebrow text-sand-cream/85 mb-5 md:mb-7" style={{ "--d": 0 }}>
              Kenya &amp; Tanzania budget safaris from Nairobi
            </span>
            <span className="hz-display hz-hero__title block">
              <span className="hz-line"><span style={{ "--d": 0 }}>Untamed</span></span>
              <span className="hz-line"><span className="text-sunrise-yellow" style={{ "--d": 1 }}>East Africa</span></span>
            </span>
          </h1>

          <div className="hz-rule mt-6 md:mt-8" />

          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-5 pt-5 md:pt-6 items-start">
            <p className="hz-fade lg:col-span-2" style={{ "--d": 1 }}>
              <span className="block hz-eyebrow text-sand-cream/60">From</span>
              <span className="hz-num text-xl md:text-2xl font-semibold">{usd(fromPrice)}</span>
              <span className="text-sm text-sand-cream/70"> /person</span>
            </p>
            <p className="hz-fade lg:col-span-2" style={{ "--d": 2 }}>
              <span className="block hz-eyebrow text-sand-cream/60">Per 4x4</span>
              <span className="text-xl md:text-2xl font-semibold">Max 7</span>
              <span className="text-sm text-sand-cream/70"> window seats</span>
            </p>
            <p
              className="hz-fade col-span-2 lg:col-span-4 text-sm md:text-base text-sand-cream/80 leading-relaxed max-w-md"
              style={{ "--d": 3 }}
              data-speakable="true"
            >
              Shared and private 4x4 safaris across Kenya and Tanzania, with park
              fees, meals and transfers already in the price.
            </p>
            <div className="hz-fade col-span-2 lg:col-span-4 flex flex-wrap gap-3 lg:justify-end" style={{ "--d": 4 }}>
              <Link href="/safaris" className="btn-explore px-6 py-3 text-sm">
                <span>Explore trips</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-plan px-6 py-3 text-sm text-sand-cream">
                <span>Plan a custom trip</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== THE WINDOW SEAT ========== */}
      <section className="hz-grass bg-sand-cream text-midnight-black py-24 md:py-36" style={{ "--grass": "var(--color-sand-cream)" }} aria-labelledby="window-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <p className="hz-eyebrow text-safari-brown/60 mb-8">
            The Cima Brava difference
          </p>
          <h2
            id="window-title"
            className="hz-display text-[clamp(2.6rem,6.2vw,7.5rem)] hz-reveal"
          >
            <span className="block">Seven seats.</span>
            <span className="block"><span className="text-sunset-orange">Every one</span> a window.</span>
          </h2>

          <div className="grid grid-cols-12 gap-x-6 gap-y-12 mt-16 md:mt-24 items-end">
            <figure className="col-span-12 md:col-span-7 lg:col-span-6 relative aspect-[4/5] overflow-hidden rounded-sm bg-safari-brown hz-unveil">
              <Photo src={P.guestWindowTall.src} fill sizes="(max-width: 768px) 92vw, 46vw" className="w-full h-full" />
            </figure>

            <div className="col-span-12 md:col-span-5 lg:col-span-5 lg:col-start-8">
              <p className="text-lg md:text-xl leading-relaxed text-safari-brown/90 hz-reveal">
                Operating as Cima Brava Adventures Safaris (widely known to
                travellers as Cima Brava Safaris), our City Market, Nairobi desk
                runs honest shared and private 4x4 safaris across Kenya and
                Tanzania. Every seat has a window and a share of the pop-up roof,
                from the first drive at dawn to the last light.
              </p>

              <dl className="grid grid-cols-2 mt-12 border-t border-[var(--line)]">
                {[
                  [safariPackages.length, "Safari itineraries"],
                  [10, "Parks and reserves"],
                  [7, "Guests per vehicle, at most"],
                  ["24h", "Reply time on quotes"],
                ].map(([v, l], i) => (
                  <div
                    key={l}
                    className={`py-6 border-b border-[var(--line)] ${i % 2 === 0 ? "pr-6 border-r" : "pl-6"} hz-reveal`}
                  >
                    <dd className="hz-display hz-num text-5xl md:text-6xl text-midnight-black">{v}</dd>
                    <dt className="mt-2 text-sm text-safari-brown/70">{l}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURED SAFARIS — typographic index ========== */}
      <section className="bg-sand-cream text-midnight-black pb-24 md:pb-36" aria-labelledby="safaris-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="Featured safaris" title="Pick your route" id="safaris-title">
            <p>
              From a two-day Mara overnight to twelve days across both countries.
              Prices are per person and already include park fees.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              {collections.map((c) => (
                <li key={c.to}>
                  <Link href={c.to} className="group inline-flex items-baseline gap-1.5 text-midnight-black hover:text-sunset-orange transition-colors">
                    <span className="underline decoration-[var(--line)] underline-offset-[6px] group-hover:decoration-sunset-orange">{c.label}</span>
                    <sup className="hz-num text-[0.7em] text-safari-brown/60">{c.count}</sup>
                  </Link>
                </li>
              ))}
            </ul>
          </SectionHead>

          <SafariIndex rows={featured} seasonLabel={season === "high" ? "high season" : "low season"} />

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Link href="/safaris" className="btn-destinations px-7 py-3.5 text-sm">
              <span>All {safariPackages.length} safaris</span>
              <ArrowRight size={16} />
            </Link>
            <Link href="/safari/half-day-nairobi-tour" className="text-sm font-medium text-safari-brown/80 hover:text-sunset-orange transition-colors">
              Only a morning in Nairobi? Half-day tour from {usd(dayTripPrice)} →
            </Link>
          </div>
        </div>
      </section>

      {/* ========== THE CIRCUIT — 3D relief map ========== */}
      <section className="bg-midnight-black text-sand-cream py-24 md:py-32 pat pat-topo-dark" aria-labelledby="circuit-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="The circuit" title="Trace the road" tone="dark" id="circuit-title">
            <p>Every park at its real position. Kenya trips leave from Nairobi, Tanzania trips from Arusha. Pick one to see where it goes.</p>
          </SectionHead>
          <SafariMap routes={mapRoutes(featured.map((f) => safariPackages.find((x) => x.slug === f.slug)))} initial={1} />
        </div>
      </section>

      {/* ========== DESTINATIONS — editorial broken grid ========== */}
      <section className="bg-sand-cream text-midnight-black py-24 md:py-36" aria-labelledby="dest-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="Where we drive" title="Mara to the crater" id="dest-title">
            <p>
              From Kenya&apos;s sweeping savannahs to Tanzania&apos;s ancient
              craters: the landscapes our routes are built around.
            </p>
            <Link href="/destinations" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-midnight-black hover:text-sunset-orange transition-colors">
              All destinations <ArrowRight size={15} />
            </Link>
          </SectionHead>

          <ul className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-14">
            {featuredDestinations.map((d, i) => (
              <li key={d.slug} className={`${d.frame.split(" ").filter((c) => c.startsWith("lg:")).join(" ")}`}>
                <Link href={`/destinations/${d.slug}`} className="hz-dest group block">
                  <div
                    className={`relative overflow-hidden rounded-sm bg-safari-brown hz-unveil ${d.frame.split(" ").filter((c) => c.startsWith("aspect")).join(" ")}`}
                  >
                    <Photo
                      src={d.photo.src}
                      fill
                      sizes={i === 0 ? "(max-width: 1024px) 92vw, 56vw" : "(max-width: 1024px) 92vw, 34vw"}
                      className="hz-dest__img w-full h-full"
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 items-baseline border-t border-[var(--line)] pt-4">
                    <div>
                      <span className="hz-eyebrow text-sunset-orange">{d.country}</span>
                      <h3 className={`hz-display mt-1 ${i === 0 ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"} group-hover:text-sunset-orange transition-colors`}>
                        {d.name}
                      </h3>
                      <p className="mt-2 text-sm text-safari-brown/75 max-w-md">{d.tagline}</p>
                    </div>
                    <ArrowUpRight className="hz-dest__arrow text-sunset-orange" size={24} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ========== FIELD NOTES — dusk ========== */}
      <section aria-labelledby="field-notes-title" className="relative bg-midnight-black text-sand-cream py-24 md:py-32 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="Field notes" title="Straight off the game drive" tone="dark" id="field-notes-title">
            <p>
              Frames from recent Cima Brava drives: the cats, the elephants and
              the light you can expect from a window seat in our 4x4s.{" "}
              <Link href="/gallery" className="text-sunrise-yellow underline decoration-sunrise-yellow/40 underline-offset-4 hover:decoration-sunrise-yellow">
                See the full gallery
              </Link>
            </p>
          </SectionHead>
        </div>
        <FieldStrip frames={fieldFrames} label="Photographs from recent Cima Brava game drives" />
      </section>

      {/* ========== PRINCIPLES — type only ========== */}
      <section className="bg-sand-cream text-midnight-black py-24 md:py-36" aria-labelledby="principles-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="How we run it" title="Wild by nature, run with care" id="principles-title" />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-16">
            {principles.map((item, i) => (
              <li key={item.title} className="border-t border-[var(--line)] py-8 hz-reveal">
                <h3 className="text-xl font-semibold tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-safari-brown/80">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========== PRICE LEDGER ========== */}
      <section className="bg-surface-container-low text-midnight-black py-24 md:py-36" aria-labelledby="prices-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="Every price, published" title="Safari packages & pricing" id="prices-title">
            <p>
              No hidden fees. Every package includes accommodation, meals,
              transport, park fees and an expert guide. The current season is
              highlighted.
            </p>
          </SectionHead>

          <div role="table" aria-label="Safari package prices per person" className="text-sm md:text-base">
            <div role="row" className="hidden md:grid grid-cols-12 gap-4 pb-4 hz-eyebrow text-safari-brown/60">
              <span role="columnheader" className="col-span-4">Safari package</span>
              <span role="columnheader" className="col-span-1">Days</span>
              <span role="columnheader" className="col-span-3">Destinations</span>
              <span role="columnheader" className={`col-span-2 text-right ${season === "low" ? "text-sunset-orange" : ""}`}>Low season</span>
              <span role="columnheader" className={`col-span-2 text-right ${season === "high" ? "text-sunset-orange" : ""}`}>High season</span>
            </div>
            {safariPackages.map((s) => {
              const days = s.days === 0.5 ? "½" : s.days;
              const cell = (k) => (
                <span className={`hz-num font-semibold ${season === k ? "text-sunset-orange" : "text-safari-brown/65"}`}>
                  ${s.price[k].toLocaleString()}
                  {s.singlePrice && s.singlePrice[k] !== s.price[k] && (
                    <span className="block text-xs font-normal text-safari-brown/60">Single ${s.singlePrice[k].toLocaleString()}</span>
                  )}
                </span>
              );
              return (
                <div
                  role="row"
                  key={s.id}
                  className="group relative grid grid-cols-12 gap-x-4 gap-y-2 py-5 border-t border-[var(--line)] hover:bg-sand-cream/70 transition-colors md:items-center"
                >
                  <span role="cell" className="col-span-12 md:col-span-4">
                    <Link
                      href={`/safari/${s.slug}`}
                      className="font-semibold text-midnight-black group-hover:text-sunset-orange transition-colors after:absolute after:inset-0"
                    >
                      {s.title}
                    </Link>
                  </span>
                  <span role="cell" className="col-span-3 md:col-span-1 hz-num text-safari-brown/80 whitespace-nowrap">
                    {days}<span className="md:hidden"> {s.days === 0.5 ? "day" : "days"}</span>
                  </span>
                  <span role="cell" className="col-span-9 md:col-span-3 text-safari-brown/70 truncate">
                    {s.destinations.slice(0, 3).join(", ")}
                    {s.destinations.length > 3 && "…"}
                  </span>
                  <span role="cell" className="col-span-6 md:col-span-2 md:text-right">
                    <span className="md:hidden hz-eyebrow text-safari-brown/55 mr-2">Low</span>
                    {cell("low")}
                  </span>
                  <span role="cell" className="col-span-6 md:col-span-2 text-right">
                    <span className="md:hidden hz-eyebrow text-safari-brown/55 mr-2">High</span>
                    {cell("high")}
                  </span>
                </div>
              );
            })}
            <div className="border-t border-[var(--line)]" />
          </div>

          <TripAdvisorCard variant="banner" className="max-w-5xl mt-20" />
        </div>
      </section>

      {/* ========== QUESTIONS ========== */}
      <section className="bg-sand-cream text-midnight-black py-24 md:py-32">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid grid-cols-12 gap-x-6">
          <p className="col-span-12 lg:col-span-2 hz-eyebrow text-safari-brown/60 mb-8 lg:pt-3">
            Questions
          </p>
          <FaqSection
            faqs={faqs}
            title="Safari prices and booking: questions and answers"
            className="col-span-12 lg:col-span-8"
          />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
