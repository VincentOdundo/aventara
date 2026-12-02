import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";
import { buildMetadata } from "../../lib/metadata";
import { SITE_URL, breadcrumbLd, graph, imageGalleryLd, pageCrumbs, webPageLd } from "../../lib/seo";
import { PHOTOS as P } from "../../data/photos";
import { Photo } from "../../components/ui/Photo";
import { JsonLd } from "../../components/seo/JsonLd";
import { Section, AnimatedSection, Breadcrumbs } from "../../components/ui";
import { GalleryGrid } from "../../components/gallery/GalleryGrid";

const heroImg = P.elephantKiliLeft.src;

// Whole frames, never cropped: tall photos stay tall (GalleryGrid renders each
// at its own aspect ratio). The December 2026 field set comes first.
const item = (photo, caption, tags, fresh = false) => ({
  src: photo.src,
  image: photo.image,
  alt: photo.alt,
  caption,
  tags,
  fresh,
});

// Six frames for the contact-sheet hero (decorative: the grid below carries the alt text).
const heroSheet = [
  P.lionMoundTall,
  P.cheetahCubsTall,
  P.elephantEarsKiliTall,
  P.leopardBranchTall,
  P.giraffeHillsideTall,
  P.lionessesGreetingTall,
];

const GALLERY_FILTERS = [
  { id: "cats", label: "Big cats" },
  { id: "elephants", label: "Elephants" },
  { id: "giraffes", label: "Giraffes" },
  { id: "lakes", label: "Lakes & mountains" },
  { id: "on-safari", label: "On safari" },
];

const galleryImages = [
  item(P.lionMoundTall, "Male lion stepping down a red termite mound", ["cats"], true),
  item(P.cheetahCubsTall, "Cheetah mother leading two cubs along the track", ["cats", "on-safari"], true),
  item(P.elephantEarsKiliTall, "Elephant with ears spread below Mount Kilimanjaro", ["elephants", "lakes"], true),
  item(P.leopardBranchTall, "Leopard draped over a tree branch", ["cats"], true),
  item(P.lionessesGreetingTall, "Two lionesses greeting head to head", ["cats"], true),
  item(P.giraffeHillsideTall, "Giraffe against a green hillside", ["giraffes"], true),
  item(P.guestWindowTall, "Window seat, wide-open plains", ["on-safari"], true),
  item(P.cheetahTrackTall, "Cheetah walking the game-drive track", ["cats"], true),
  item(P.lionGoldenTall, "Male lion walking through golden grass", ["cats"], true),
  item(P.elephantsAcaciaTall, "Elephants sharing the shade of one acacia", ["elephants"], true),
  item(P.leopardGrassTall, "Leopard sitting up in green grass", ["cats"], true),
  item(P.vanSunsetTall, "Safari vehicle and acacia at sunset", ["on-safari"], true),
  item(P.lionLandCruiserTall, "Male lion passing a pop-top Land Cruiser", ["cats", "on-safari"], true),
  item(P.giraffeBrowsing, "Giraffe browsing the top of an acacia", ["giraffes"], true),
  item(P.cheetahProfileTall, "Cheetah standing side-on in the grass", ["cats"], true),
  item(P.giraffePortraitTall, "Giraffe portrait, head and neck", ["giraffes"], true),
  item(P.lionessShadeTall, "Lioness resting in the shade of a bush", ["cats"], true),
  item(P.bushSundownerTall, "Drinks set out on the plains at golden hour", ["on-safari"], true),
  item(P.youngLionTall, "Young male lion crossing green grassland", ["cats"], true),
  item(P.cheetahApproachTall, "Cheetah stepping out of the long grass", ["cats"], true),
  item(P.elephantMud, "African elephant raising its trunk", ["elephants"]),
  item(P.elephantKiliRight, "Bull elephant below Mount Kilimanjaro", ["elephants", "lakes"]),
  item(P.flamingoPair, "Lesser flamingos feeding on a Rift Valley lake", ["lakes"]),
  item(P.lionMale, "Male lion in the long grass", ["cats"]),
  item(P.lionPack, "Lion and lioness resting in the grass", ["cats"]),
  item(P.leopardTree, "Leopard asleep on a tree branch", ["cats"]),
  item(P.lionessYawn, "Lioness mid-yawn", ["cats"]),
  item(P.kilimanjaro, "Mount Kilimanjaro under a blue sky", ["lakes"]),
  item(P.nairobiGiraffes, "Giraffes with the Nairobi skyline", ["giraffes"]),
  item(P.rhinosFlamingos, "White rhinos beside a lake of flamingos", ["lakes"]),
  item(P.lionVehicle, "Collared lion beside a safari vehicle", ["cats", "on-safari"]),
  item(P.lionessFace, "Lioness looking into the camera", ["cats"]),
];

const title = "East Africa Safari Photo Gallery";
const description =
  "Wildlife and landscape photos from Cima Brava safaris in the Masai Mara, Amboseli, Lake Nakuru, Nairobi National Park, Serengeti and Ngorongoro Crater.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/gallery",
  markdown: false,
  imageAlt: "East Africa safari photography gallery by Cima Brava Adventures",
});

export default function GalleryPage() {
  const crumbs = pageCrumbs("Gallery", "/gallery");
  const breadcrumb = breadcrumbLd(crumbs, "/gallery");
  const ld = graph(
    webPageLd({
      path: "/gallery",
      title,
      description,
      image: heroImg,
      type: "WebPage",
      mainEntityId: `${SITE_URL}/gallery#gallery`,
      breadcrumbId: breadcrumb["@id"],
    }),
    breadcrumb,
    imageGalleryLd(galleryImages),
  );

  return (
    <>
      <JsonLd id="page-jsonld" data={ld} />

      {/* Contact-sheet hero: the gallery opens on many frames, not one. */}
      <section className="relative overflow-hidden bg-midnight-black text-sand-cream pt-28 md:pt-36">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-7">
            <Breadcrumbs crumbs={crumbs} tone="light" className="mb-6" />
            <span className="text-xs uppercase tracking-[0.4em] text-sunrise-yellow font-bold mb-3 block">
              Our Moments
            </span>
            <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-[-0.02em] leading-[0.98]">
              Safari Gallery
            </h1>
            <p className="font-script italic text-3xl md:text-4xl text-sunrise-yellow mt-3">
              Wild by Nature. Guided by Heart.
            </p>
          </div>
          <p className="md:col-span-4 md:col-start-9 text-sand-cream/75 leading-relaxed md:pb-3">
            Lions, cheetahs, leopards and elephants from the Masai Mara,
            Amboseli, the Rift Valley lakes and Nairobi, shown whole, the way
            they were shot.
          </p>
        </div>

        <ul
          aria-hidden="true"
          className="mt-12 md:mt-16 grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 px-3 md:px-4 -mb-16 md:-mb-24"
        >
          {heroSheet.map((photo, i) => (
            <li
              key={photo.src}
              className={`relative aspect-[3/4] rounded-xl overflow-hidden bg-safari-brown ${
                i % 2 ? "translate-y-8 md:translate-y-12" : ""
              } ${i > 2 ? "hidden md:block" : ""}`}
            >
              <Photo
                src={photo.src}
                alt=""
                fill
                priority={i < 3}
                sizes="(max-width: 768px) 33vw, 17vw"
                className="w-full h-full"
              />
            </li>
          ))}
        </ul>
        <div className="relative h-16 md:h-24 bg-gradient-to-b from-transparent to-midnight-black" />
      </section>

      <Section className="py-16 md:py-24 bg-sand-cream text-midnight-black font-body">
        <AnimatedSection className="grid md:grid-cols-12 gap-6 items-end mb-10 md:mb-14">
          <div className="md:col-span-7">
            <span className="text-xs uppercase tracking-[0.35em] text-sunset-orange font-bold block mb-3">
              {galleryImages.length} frames · {galleryImages.filter((i) => i.fresh).length} new this season
            </span>
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-safari-brown tracking-[-0.02em] leading-[1.05]">
              Every frame, uncropped
            </h2>
          </div>
          <p className="md:col-span-5 text-safari-brown/80 leading-relaxed">
            Cats on termite mounds, cheetah cubs on the track, elephants under
            Kilimanjaro. The newest frames are from recent Cima Brava drives;
            tap any photo to see it full size.
          </p>
        </AnimatedSection>

        <GalleryGrid images={galleryImages} filters={GALLERY_FILTERS} />

        <AnimatedSection className="mt-24 pt-14 border-t border-safari-brown/15 text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-sunset-orange font-bold block mb-3">
            Follow the Expedition
          </span>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-safari-brown mb-4">
            See More From the Bush
          </h2>
          <p className="text-safari-brown/80 max-w-xl mx-auto mb-8 font-body">
            Follow @cima_brava_adventures on Instagram and TikTok for daily wildlife
            sightings, golden hour drives, and behind-the-scenes safari stories.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/safaris"
              className="btn-explore inline-flex items-center gap-3 bg-gradient-to-b from-sunrise-yellow to-savannah-gold text-midnight-black font-bold px-8 py-3.5 rounded-full shadow-md hover:brightness-105 transition-all"
            >
              <span>Explore Trips</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://www.instagram.com/cima_brava_adventures?mdxt=MWQ1OHpkOWQ1bHZoaQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-destinations inline-flex items-center gap-2 bg-gradient-to-r from-midnight-black via-safari-brown to-midnight-black text-sand-cream font-semibold px-8 py-3.5 rounded-full shadow-md hover:brightness-110 transition-all"
            >
              <Instagram size={18} className="text-sunrise-yellow" />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.tiktok.com/@cima_brava_adventures"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-plan inline-flex items-center gap-2 border-2 border-savannah-gold text-midnight-black bg-sand-cream font-bold px-8 py-3.5 rounded-full hover:bg-savannah-gold/15 transition-all"
            >
              <span>TikTok</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </AnimatedSection>
      </Section>
    </>
  );
}
