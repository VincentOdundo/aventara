import fs from "node:fs";
const p = "src/app/gallery/page.jsx";
let s = fs.readFileSync(p, "utf8");
const start = s.indexOf("const galleryImages = [");
const end = s.indexOf("];", start) + 2;
const block = `// Whole frames, never cropped: tall photos stay tall (GalleryGrid renders each
// at its own aspect ratio). The December 2026 field set comes first.
const item = (photo, caption, tags, fresh = false) => ({
  src: photo.src,
  image: photo.image,
  alt: photo.alt,
  caption,
  tags,
  fresh,
});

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
];`;
s = s.slice(0, start) + block + s.slice(end);
fs.writeFileSync(p, s);
console.log("ok");
