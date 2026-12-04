import Link from "next/link";
import { Shield, Heart, Award, Users, TreePine, ArrowRight, Play } from "lucide-react";
import { buildMetadata } from "../../lib/metadata";
import { ORG_ID, breadcrumbLd, graph, pageCrumbs, webPageLd } from "../../lib/seo";
import { PHOTOS as P } from "../../data/photos";
import { Photo } from "../../components/ui/Photo";
import { JsonLd } from "../../components/seo/JsonLd";
import { Section, AnimatedSection, StaggerContainer, Breadcrumbs } from "../../components/ui";
import { JournalStatement } from "../../components/ui/JournalStatement";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHead } from "../../components/ui/SectionHead";
import { ClosingCta } from "../../components/ui/ClosingCta";

const heroImg = P.tuskerKili.src;
const sideImg = P.guestWindowTall.src;

// "On the road": three moments from our own drives, staggered like contact prints.
const onTheRoad = [
  { photo: P.lionLandCruiserTall, title: "Close, not crowded", text: "A male lion walks past a pop-top 4x4. With seven seats at most, everyone gets the view." },
  { photo: P.vanSunsetTall, title: "Last light", text: "Days in the parks start early and run to gate closing, so the drive back often meets the sunset." },
  { photo: P.cheetahCubsTall, title: "Room to watch", text: "A cheetah walks her cubs down the track. We keep our distance and let the animals set the pace." },
];

const title = "About Cima Brava Adventures Safaris — Nairobi Safari Operator";
const description =
  "Based at City Market, Nairobi, Cima Brava Adventures Safaris (Cima Brava Safaris) runs transparent shared and private 4x4 safaris across Kenya and Tanzania.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/about",
  imageAlt: "About Cima Brava Adventures Nairobi safari operator",
});

export default function AboutPage() {
  const crumbs = pageCrumbs("About Us", "/about");
  const breadcrumb = breadcrumbLd(crumbs, "/about");
  const ld = graph(
    webPageLd({
      path: "/about",
      title,
      description,
      image: heroImg,
      type: "AboutPage",
      mainEntityId: ORG_ID,
      breadcrumbId: breadcrumb["@id"],
    }),
    breadcrumb,
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      <PageHero
        id="about-title"
        photo={P.tuskerKili}
        top={<Breadcrumbs crumbs={crumbs} tone="light" />}
        eyebrow="City Market · Nairobi, Kenya"
        title="About Cima Brava Adventures"
        ledger={[
          { label: "Itineraries", value: 17 },
          { label: "Per 4x4", value: "Max 7" },
        ]}
        lead="An independent Kenyan safari operator running shared and private 4x4 trips across Kenya and Tanzania."
        actions={
          <>
            <Link href="/safaris" className="btn-explore px-6 py-3 text-sm">Explore trips <ArrowRight size={16} /></Link>
            <Link href="/gallery" className="btn-plan px-6 py-3 text-sm text-sand-cream">Field gallery</Link>
          </>
        }
      />

      {/* The desk's statement, lit word by word as you read */}
      <section className="bg-sand-cream text-midnight-black py-24 md:py-36 pat pat-topo" aria-label="Our statement">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-x-6">
          <p className="lg:col-span-2 hz-eyebrow text-safari-brown/65 mb-8 lg:pt-4">The desk</p>
          <div className="lg:col-span-10">
            <JournalStatement
              lines={[
                [{ t: "A Nairobi desk,", hl: true }],
                [{ t: "not a booking portal." }],
                [{ t: "Seventeen itineraries," }],
                [{ t: "every price published,", hl: true }],
                [{ t: "park fees already in it," }],
                [{ t: "and a reply within a day.", hl: true }],
              ]}
              signoff="— the Cima Brava desk, City Market"
            />
          </div>
        </div>
      </section>

      <Section className="py-20 md:py-28 bg-sand-cream text-midnight-black font-body">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection animation="left">
            <span className="hz-eyebrow text-sunset-orange mb-4 block">
              Who We Are
            </span>
            <h2 className="hz-display text-3xl md:text-4xl text-midnight-black tracking-[-0.02em] mb-6">
              A Local Nairobi Safari Operator Built on Price Clarity
            </h2>
            <div className="space-y-4 text-safari-brown/85 leading-relaxed font-body">
              <p data-speakable="true">
                Cima Brava Adventures Safaris — also known as Cima Brava Safaris
                and Cima Brava Adventures — is an independent Kenyan tour
                operator based at City Market in central Nairobi. We run shared
                and private 4x4 overland safaris across{" "}
                <Link href="/kenya" className="font-bold text-safari-brown underline decoration-savannah-gold hover:text-sunset-orange">
                  Kenya
                </Link>{" "}
                and{" "}
                <Link href="/tanzania" className="font-bold text-safari-brown underline decoration-savannah-gold hover:text-sunset-orange">
                  Tanzania
                </Link>{" "}
                — from half-day capital outings for transit layovers to 12-day
                cross-border journeys spanning the Masai Mara, Lake Nakuru,
                Amboseli, Tarangire, Serengeti, and Ngorongoro Crater.
              </p>
              <p>
                Too many travellers booking East African safaris online face
                opaque &ldquo;inquire for price&rdquo; forms or surprise park-fee
                add-ons upon arrival in Nairobi. Every one of our 17 published
                itineraries displays exact low-season (Jan–Jun) and high-season
                (Jul–Dec) USD per-person rates upfront — with park entry fees,
                camp or lodge stays, full-board meals, bottled water, and airport
                transfers clearly itemized before you commit.
              </p>
              <h3 className="text-xl font-headline font-bold text-safari-brown mt-6 mb-2">
                Our Vehicles, Guides &amp; Field Standards
              </h3>
              <p>
                Every multi-day safari runs in a custom pop-up roof 4x4 safari
                Land Cruiser capped at seven guests so every traveller enjoys a
                window seat and unobstructed photographic roof access. Our
                English-speaking Kenyan and Tanzanian driver-guides know the
                seasonal wildlife corridors, river crossing patterns, and border
                handover procedures at Namanga firsthand.
              </p>
              <h3 className="text-xl font-headline font-bold text-safari-brown mt-6 mb-2">
                Our Commitment to Conservation &amp; Communities
              </h3>
              <p>
                Responsible travel means paying statutory conservation levies
                properly, respecting wildlife viewing distances inside parks,
                partnering with locally owned camps such as Miti Mingi Eco Camp
                and Nyati Safari Camp, and ensuring optional cultural visits
                support Maasai community households directly.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="right" className="lg:sticky lg:top-28 self-start">
            <div className="relative max-w-lg mx-auto lg:ml-auto lg:mr-0">
              <div className="rounded-sm overflow-hidden relative aspect-[4/5] bg-safari-brown hz-unveil">
                <Photo src={sideImg} fill sizes="(max-width: 1024px) 92vw, 40vw" className="w-full h-full" />
              </div>
              <div className="mt-5 border-t border-[var(--line)] pt-4">
                <p className="hz-display text-2xl text-midnight-black">
                  City Market, Nairobi
                </p>
                <p className="text-sm text-safari-brown/70 mt-1">
                  Direct dispatch · 17 published itineraries
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      {/* ON THE ROAD: staggered contact prints from our own drives */}
      <section aria-labelledby="on-the-road" className="bg-midnight-black text-sand-cream py-20 md:py-28">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <span className="hz-eyebrow text-sunrise-yellow block mb-3">
                On the road with us
              </span>
              <h2 id="on-the-road" className="hz-display text-4xl md:text-6xl">
                What a day looks like
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-sunrise-yellow hover:gap-3 transition-all"
            >
              All field photographs <ArrowRight size={16} />
            </Link>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
            {onTheRoad.map(({ photo, title: t, text }, idx) => (
              <figure key={t} className={idx === 1 ? "md:mt-24" : idx === 2 ? "md:mt-10" : ""}>
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden bg-safari-brown hz-unveil">
                  <Photo src={photo.src} fill sizes="(max-width: 768px) 92vw, 30vw" className="w-full h-full" />
                </div>
                <figcaption className="mt-5">
                  <h3 className="text-xl font-headline font-bold mb-2">{t}</h3>
                  <p className="text-sm text-sand-cream/75 leading-relaxed max-w-sm">{text}</p>
                </figcaption>
              </figure>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand-cream">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <SectionHead label="How we operate" title="Five principles behind every departure">
            <p>From honest seasonal wildlife advice to transparent room rates, these standards govern every trip we dispatch.</p>
          </SectionHead>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {[
              {
                icon: <Award size={22} />,
                title: "Published USD Transparency",
                desc: "Low and high season per-person rates, single-room prices, optional extras, and inclusions are published openly on every safari page.",
              },
              {
                icon: <Shield size={22} />,
                title: "Honest Wildlife Expectations",
                desc: "We tell you clearly when Kilimanjaro clouds roll in, why Nakuru flamingo counts fluctuate, and how long each road leg takes — no inflated promises.",
              },
              {
                icon: <TreePine size={22} />,
                title: "Conservation First",
                desc: "We enforce strict off-road and wildlife-distance rules and support sanctuaries including Lake Nakuru, Ol Pejeta, and community conservancies.",
              },
              {
                icon: <Users size={22} />,
                title: "Small 4x4 Groups (Max 7)",
                desc: "Shared departures are capped at seven travellers per Land Cruiser so everyone gets a window seat, plus private 4x4 departures on your own dates.",
              },
              {
                icon: <Heart size={22} />,
                title: "Direct Local Accountability",
                desc: "When you message WhatsApp or email, you speak directly with the Nairobi team coordinating your vehicle, camp check-ins, and border transfers.",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="border-t border-[var(--line)] pt-7"
              >
                <h3 className="text-xl font-headline font-semibold text-midnight-black mb-3">{value.title}</h3>
                <p className="text-sm text-safari-brown/85 leading-relaxed font-body">
                  {value.desc}
                </p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <ClosingCta
        title={<>Plan your East<br />African safari</>}
        lead="Email cimabravaadventures@gmail.com or message us on WhatsApp with your dates and group size for a 24-hour quote."
      />
    </>
  );
}
