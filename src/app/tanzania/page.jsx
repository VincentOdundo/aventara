import Link from "next/link";
import { ArrowRight, Sun, CloudRain } from "lucide-react";
import { buildMetadata } from "../../lib/metadata";
import {
  breadcrumbLd,
  countryFaqs,
  faqLd,
  graph,
  pageCrumbs,
  safariListLd,
  usd,
  webPageLd,
} from "../../lib/seo";
import { allPackages } from "../../data/safaris";
import { PHOTOS as P } from "../../data/photos";
import { Photo } from "../../components/ui/Photo";
import { JsonLd } from "../../components/seo/JsonLd";
import { Breadcrumbs, FaqSection } from "../../components/ui";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHead } from "../../components/ui/SectionHead";
import { ClosingCta } from "../../components/ui/ClosingCta";
import { SafariIndex } from "../../components/home/SafariIndex";
import { SafariMap } from "../../components/map/SafariMap";
import { mapRoutes } from "../../lib/routes";
import { getCurrentSeason } from "../../data/safaris";

const heroImg = P.elephantKiliRight.src;
const kiliImg = P.kilimanjaro.src;
const migrationImg = P.wildebeest.src;
const lionImg = P.lionGoldenTall.src;
const leopardImg = P.leopardRockTall.src;
const elephantImg = P.elephantsAcaciaTall.src;
const rhinoImg = P.rhinosTall.src;
const drySeasonImg = P.giraffeSunset.src;
const greenSeasonImg = P.lionPack.src;
const cultureImg1 = P.lionLandCruiserTall.src;
const cultureImg2 = P.egretShore.src;

const title = "Tanzania Safari Guide: Serengeti, Ngorongoro & Budget Trips";
const description =
  "Northern Tanzania safaris from 3 to 6 days: Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara, starting in Arusha.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/tanzania",
  imageAlt: "Tanzania northern circuit safari plains below Mount Kilimanjaro",
});

export default function TanzaniaPage() {
  const crumbs = pageCrumbs("Tanzania Safari Guide", "/tanzania");
  const breadcrumb = breadcrumbLd(crumbs, "/tanzania");
  const faqs = countryFaqs("tanzania");
  const tanzaniaPackages = allPackages.tanzania;
  const season = getCurrentSeason();
  const rows = tanzaniaPackages.map((pkg) => ({ slug: pkg.slug, title: pkg.title, days: pkg.days, parks: pkg.destinations, price: pkg.price[season], photo: { src: pkg.image } }));
  const routes = mapRoutes([...tanzaniaPackages, ...allPackages.combined]);

  const ld = graph(
    webPageLd({
      path: "/tanzania",
      title,
      description,
      image: heroImg,
      breadcrumbId: breadcrumb["@id"],
    }),
    breadcrumb,
    safariListLd(tanzaniaPackages, "Tanzania Budget Safari Packages"),
    faqLd(faqs),
  );

  return (
    <div className="bg-sand-cream text-midnight-black font-body">
      <JsonLd id="page-jsonld" data={ld} />

      <PageHero
        photo={P.kilimanjaro}
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow="Northern circuit field guide"
        title="Tanzania safari guide"
        ledger={[
          { label: "Packages", value: tanzaniaPackages.length },
          { label: "From", value: usd(Math.min(...tanzaniaPackages.map((k) => k.price.low))), note: "/person" },
        ]}
        lead="Plan an Arusha-based northern circuit safari across the Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara, or cross overland from Kenya."
        actions={
          <>
            <Link href="/safaris/tanzania" className="btn-explore px-6 py-3 text-sm">Tanzania safaris <ArrowRight size={16} /></Link>
            <Link href="/safaris/combined" className="btn-plan px-6 py-3 text-sm text-sand-cream">Kenya &amp; Tanzania</Link>
          </>
        }
      />

      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7">
            <span className="text-sunset-orange hz-eyebrow mb-4 block">
              Northern Circuit Overview
            </span>
            <h2 className="hz-display text-4xl md:text-6xl mb-8">
              How Northern Tanzania&apos;s Four Parks Connect
            </h2>
            <div className="space-y-5 text-safari-brown/90 text-base leading-relaxed font-body">
              <p data-speakable="true">
                Over a third of Tanzania&apos;s landmass is protected for
                wildlife conservation, and the Northern Circuit out of Arusha
                concentrates four world-class ecosystems along a single scenic
                corridor.{" "}
                <Link href="/destinations/tarangire" className="font-bold text-safari-brown underline decoration-savannah-gold hover:text-sunset-orange">
                  Tarangire National Park
                </Link>{" "}
                and{" "}
                <Link href="/destinations/lake-manyara" className="font-bold text-safari-brown underline decoration-savannah-gold hover:text-sunset-orange">
                  Lake Manyara
                </Link>{" "}
                sit just two hours west of Arusha, making ideal Day 1 openers or
                final-morning stops before climbing the Rift Valley wall to the{" "}
                <Link href="/destinations/ngorongoro" className="font-bold text-safari-brown underline decoration-savannah-gold hover:text-sunset-orange">
                  Ngorongoro Crater
                </Link>{" "}
                rim (3.5 hours) and descending onto the vast plains of{" "}
                <Link href="/destinations/serengeti" className="font-bold text-safari-brown underline decoration-savannah-gold hover:text-sunset-orange">
                  Serengeti National Park
                </Link>{" "}
                (6–7 hours from Arusha).
              </p>
              <p>
                Because TANAPA park conservation fees in Tanzania are higher than
                in Kenya, our published 3-to-6-day budget itineraries use
                full-service wilderness camping at Nyani Camp (central Serengeti)
                and Simba Campsite (Ngorongoro rim) with a private camp chef
                preparing hot meals — keeping prices honest ($650 to $1,650 per
                person) while keeping you inside the parks at dawn and dusk. Lodge
                upgrades are quoted on request.
              </p>
              <p>
                Arriving via Kilimanjaro International Airport (JRO) puts you
                roughly one hour from Arusha, while travellers flying into Nairobi
                can join our{" "}
                <Link href="/safaris/combined" className="font-bold text-sunset-orange hover:underline">
                  10-to-12-day Kenya &amp; Tanzania overland itineraries
                </Link>{" "}
                crossing directly at Namanga after Amboseli.
              </p>
            </div>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] bg-surface-container-low relative overflow-hidden rounded-md">
              <Photo className="w-full h-full scale-110" fill sizes="(max-width: 768px) 100vw, 40vw" src={kiliImg} />
            </div>

            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-safari-brown flex items-center justify-center p-8 rounded-full border-4 border-sand-cream hidden lg:flex">
              <p className="text-sunrise-yellow text-center font-headline italic text-lg leading-tight">
                Arusha to Serengeti &amp; Crater.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-midnight-black text-sand-cream py-24 md:py-32 pat pat-topo-dark" aria-labelledby="tz-map-title">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="Routes from Arusha" title="The northern circuit, traced" tone="dark" id="tz-map-title">
            <p>Tanzania trips leave from Arusha; the combined safaris cross at Namanga from Nairobi. Pick one to trace it.</p>
          </SectionHead>
          <SafariMap routes={routes} initial={0} />
        </div>
      </section>

      <section className="bg-surface-container-low py-24 md:py-32 px-6 lg:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <span className="text-sunset-orange hz-eyebrow mb-3 block">
              Big Five &amp; Migration
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-safari-brown font-bold mb-6">
              Wildlife Across Tanzania&apos;s Northern Circuit
            </h2>
            <p className="text-safari-brown/85 font-body">
              Serengeti&apos;s permanent Seronera rivers hold dense resident prides
              of lions, leopards, and cheetahs year-round, Ngorongoro Crater
              shelters northern Tanzania&apos;s most reliable black rhinos, and
              Tarangire draws hundreds of elephants along its dry season riverbed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[800px]">
            <Link
              href="/destinations/serengeti"
              className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-md cursor-pointer min-h-[280px]"
            >
              <Photo
                className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                src={migrationImg}
                focus="52% 55%"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-black/75 via-midnight-black/15 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10">
                <h3 className="font-headline text-3xl text-sand-cream font-bold mb-2">
                  Serengeti &amp; The Great Migration
                </h3>
                <p className="text-sand-cream/85 font-body text-sm max-w-md">
                  Over two million wildebeest, zebras, and gazelles circle Serengeti
                  year-round — from February southern calving to July–October
                  northern river crossings.
                </p>
              </div>
            </Link>

            {[
              { img: lionImg, label: "Seronera Lions" },
              { img: leopardImg, label: "Kopje Leopards" },
              { img: elephantImg, label: "Tarangire Elephants" },
              { img: rhinoImg, label: "Ngorongoro Rhinos" },
            ].map((item) => (
              <div key={item.label} className="group relative overflow-hidden rounded-md min-h-[220px]">
                <Photo
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  src={item.img}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-black/55 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-sunrise-yellow hz-eyebrow px-3 py-1 rounded-full bg-safari-brown/80 border border-current/15 backdrop-blur-md">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <h2 className="font-headline text-4xl md:text-5xl text-safari-brown font-bold mb-16 text-center">
          Best Times to Visit Tanzania
        </h2>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-current/15 hidden md:block"></div>
          <div className="space-y-20">
            <div className="relative flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2 md:text-right">
                <span className="text-sunset-orange hz-eyebrow mb-2 block">
                  June – October
                </span>
                <h3 className="font-headline text-3xl text-safari-brown font-bold mb-4">
                  The Long Dry Season
                </h3>
                <p className="text-safari-brown/85 font-body leading-relaxed">
                  Thinned vegetation and shrinking rivers concentrate elephant
                  herds along the Tarangire River and predators across central
                  Seronera, while the Great Migration pushes into the northern
                  Serengeti toward the Mara River.
                </p>
              </div>
              <div className="relative z-10 w-12 h-12 bg-sunrise-yellow rounded-full border-4 border-sand-cream flex items-center justify-center shrink-0">
                <Sun size={20} className="text-midnight-black" />
              </div>
              <div className="md:w-1/2">
                <div className="aspect-video relative bg-surface-container-low rounded-md overflow-hidden">
                  <Photo className="w-full h-full" fill sizes="(max-width: 768px) 100vw, 50vw" src={drySeasonImg} />
                </div>
              </div>
            </div>

            <div className="relative flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="md:w-1/2 text-left">
                <span className="text-sunset-orange hz-eyebrow mb-2 block">
                  December – May
                </span>
                <h3 className="font-headline text-3xl text-safari-brown font-bold mb-4">
                  Calving &amp; Green Season
                </h3>
                <p className="text-safari-brown/85 font-body leading-relaxed">
                  From January through March, hundreds of thousands of wildebeest
                  calve on the southern Serengeti short-grass plains, triggering
                  intense cheetah and lion activity at low-season package prices
                  — followed by lush green skies and migratory birdlife in April
                  and May.
                </p>
              </div>
              <div className="relative z-10 w-12 h-12 bg-safari-brown rounded-full border-4 border-sand-cream flex items-center justify-center shrink-0">
                <CloudRain size={20} className="text-sunrise-yellow" />
              </div>
              <div className="md:w-1/2">
                <div className="aspect-video relative bg-surface-container-low rounded-md overflow-hidden">
                  <Photo className="w-full h-full" fill sizes="(max-width: 768px) 100vw, 50vw" src={greenSeasonImg} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-midnight-black text-sand-cream py-24 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 w-[78%] aspect-[3/4] rounded-sm overflow-hidden hz-unveil">
              <Photo className="w-full h-full" fill sizes="(max-width: 768px) 100vw, 45vw" src={cultureImg1} />
            </div>
            <div className="absolute top-16 right-0 w-[44%] aspect-[4/5] rounded-sm overflow-hidden z-20 ring-8 ring-midnight-black hz-unveil">
              <Photo className="w-full h-full" fill sizes="30vw" src={cultureImg2} />
            </div>
          </div>
          <div>
            <span className="text-sunrise-yellow hz-eyebrow mb-6 block">
              Practical Tanzania Logistics
            </span>
            <h2 className="hz-display text-4xl md:text-6xl mb-10 text-sand-cream">
              Visas, Rim Temperatures &amp; Zanzibar Connections
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-headline font-bold text-xl mb-2 text-sunrise-yellow">
                  Tanzania e-Visa &amp; Yellow Fever Rules
                </h3>
                <p className="font-body text-sand-cream/85 leading-relaxed text-sm">
                  Apply online for a Tanzania Tourist e-Visa ahead of travel (or
                  obtain visa on arrival at Kilimanjaro Airport or Namanga).
                  Anyone crossing overland from Kenya must carry a valid
                  international Yellow Fever certificate.
                </p>
              </div>
              <div className="h-px bg-sand-cream/15 w-full"></div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-2 text-sunrise-yellow">
                  Ngorongoro Highlands &amp; Onward Zanzibar Flights
                </h3>
                <p className="font-body text-sand-cream/85 leading-relaxed text-sm">
                  Pack a warm fleece for chilly nights at 2,300 metres on the
                  Ngorongoro Crater rim. After returning to Arusha, daily direct
                  flights from Arusha Airport (ARK) and Kilimanjaro (JRO) reach
                  Zanzibar&apos;s beaches in roughly 75 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <span className="text-sunset-orange hz-eyebrow mb-2 block">
              Tanzania Safari Packages &amp; Parks
            </span>
            <h2 className="hz-display text-3xl md:text-4xl text-midnight-black">
              Published Northern Circuit Safaris
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-body">
            {[
              { label: "Serengeti", to: "/destinations/serengeti" },
              { label: "Ngorongoro Crater", to: "/destinations/ngorongoro" },
              { label: "Tarangire", to: "/destinations/tarangire" },
              { label: "Lake Manyara", to: "/destinations/lake-manyara" },
            ].map((park) => (
              <Link
                key={park.to}
                href={park.to}
                className="px-3.5 py-1.5 rounded-full bg-surface-container-low font-bold text-safari-brown hover:bg-safari-brown hover:text-sand-cream transition-colors"
              >
                {park.label}
              </Link>
            ))}
          </div>
        </div>

        <SafariIndex rows={rows} seasonLabel={season === "high" ? "high season" : "low season"} />
        <div className="h-20" />

        <FaqSection
          faqs={faqs}
          title="Tanzania safaris: questions and answers"
          className="max-w-4xl"
        />
      </section>

      <ClosingCta title={<>Ready for northern<br />Tanzania?</>} primary={{ href: "/safaris/tanzania", label: "Explore Tanzania trips" }} />
    </div>
  );
}
