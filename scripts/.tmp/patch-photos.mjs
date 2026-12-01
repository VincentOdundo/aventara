import fs from "node:fs";
const p = "src/data/photos.js";
let s = fs.readFileSync(p, "utf8");

const files = [
  ["lionLandCruiser", "lion-land-cruiser"],
  ["bushSundowner", "bush-sundowner"],
  ["lionessShade", "lioness-shade"],
  ["leopardBranch", "leopard-branch"],
  ["guestWindow", "guest-window"],
  ["lionMound", "lion-termite-mound"],
  ["lionessesGreeting", "lionesses-greeting"],
  ["cheetahProfile", "cheetah-profile"],
  ["lionGolden", "lion-golden-grass"],
  ["leopardGrass", "leopard-grass"],
  ["elephantsAcacia", "elephants-acacia"],
  ["elephantEarsKili", "elephant-ears-kilimanjaro"],
  ["cheetahTrack", "cheetah-track"],
  ["cheetahApproach", "cheetah-approach"],
  ["vanSunset", "van-sunset"],
  ["cheetahCubs", "cheetah-cubs-track"],
  ["giraffePortrait", "giraffe-portrait"],
  ["giraffeHillside", "giraffe-hillside"],
  ["youngLion", "young-lion-walk"],
];

const imports = [
  "// Field set (December 2026): our own game-drive photos. Tall originals live in",
  "// src/assets/field; a wide 3:2 crop of each is cut by scripts/build-assets.mjs.",
  'import giraffeBrowsingSrc from "../assets/field/giraffe-browsing.jpg";',
  ...files.map(([k, f]) => `import ${k}TallSrc from "../assets/field/${f}.jpg";`),
  ...files.map(([k, f]) => `import ${k}Src from "../assets/crops/${f}.jpg";`),
].join("\n");

const anchor = "\nconst wide = (img, alt, focus) => ({";
if (!s.includes(anchor)) throw new Error("anchor missing");
s = s.replace(anchor, "\n" + imports + "\n" + anchor);

// [key, alt, wideFocus, tallFocus]
const META = [
  ["lionMound", "A dark-maned male lion steps down a red termite mound, staring straight at the camera", "45% 40%", "38% 42%"],
  ["lionLandCruiser", "A male lion walks across short green grass a few metres from a pop-top safari Land Cruiser", "45% 55%", "45% 42%"],
  ["bushSundowner", "Drinks and an ice bucket laid out on a table in the bush, with a safari vehicle parked by an acacia behind", "40% 60%", "50% 55%"],
  ["lionessShade", "A lioness rests in the shade of a bush and looks back over her shoulder at the camera", "60% 45%", "60% 42%"],
  ["leopardBranch", "A leopard lies draped along a tree branch against a pale sky", "55% 50%", "60% 45%"],
  ["guestWindow", "A smiling traveller in sunglasses leans out of a safari van window over open green plains", "40% 40%", "45% 38%"],
  ["lionessesGreeting", "Two lionesses press their heads together in a close greeting", "40% 50%", "45% 45%"],
  ["cheetahProfile", "A cheetah stands side-on in short green grass, looking out across the plains", "45% 50%", "45% 55%"],
  ["lionGolden", "A male lion walks straight toward the camera through golden grass in low sun", "50% 50%", "50% 60%"],
  ["leopardGrass", "A leopard sits upright in green grass, watching something off to the right", "62% 55%", "62% 62%"],
  ["elephantsAcacia", "Two elephants shelter in the shade of a lone acacia on dry golden plains, a flat-topped mountain on the horizon", "50% 60%", "50% 60%"],
  ["elephantEarsKili", "An elephant spreads its ears toward the camera with snow-capped Mount Kilimanjaro rising behind", "55% 35%", "55% 50%"],
  ["cheetahTrack", "A cheetah walks toward the camera along a dusty game-drive track", "50% 45%", "55% 48%"],
  ["cheetahApproach", "A cheetah strides out of long grass onto a dirt track, head up", "50% 40%", "55% 38%"],
  ["vanSunset", "A pop-top safari vehicle parked beside an acacia silhouette as the sun sets over the plains", "55% 55%", "55% 50%"],
  ["cheetahCubs", "A cheetah mother leads two cubs down a twin-rut track, a game-drive vehicle waiting behind", "55% 50%", "45% 48%"],
  ["giraffePortrait", "Close portrait of a giraffe's head and neck against a bush-covered hillside", "35% 45%", "40% 30%"],
  ["giraffeHillside", "A giraffe stands tall against a green hillside of low bush", "45% 30%", "65% 40%"],
  ["youngLion", "A young male lion with a short mane walks across green grassland", "50% 55%", "40% 45%"],
];
const q = (t) => JSON.stringify(t);
const entries = [
  "",
  "  /* ---- field set, December 2026 (src/assets/field) ----",
  "     Each photo has a wide crop (cards, itinerary thumbs, wide panels) and its",
  "     tall original (`…Tall`: portrait panels, filmstrips, the gallery). Alt text",
  "     says only what is in the frame; a place is named only where it is visible. */",
  `  giraffeBrowsing: wide(giraffeBrowsingSrc, ${q("A giraffe stretches its neck to browse the top of an acacia tree in green woodland")}, "62% 35%"),`,
  ...META.flatMap(([k, alt, wf, tf]) => [
    `  ${k}: wide(${k}Src, ${q(alt)}, ${q(wf)}),`,
    `  ${k}Tall: tall(${k}TallSrc, ${q(alt)}, ${q(tf)}),`,
  ]),
].join("\n");

const close = '    "50% 45%",\n  ),\n};';
if (!s.includes(close)) throw new Error("registry close missing");
s = s.replace(close, '    "50% 45%",\n  ),\n' + entries + "\n};");

const pools = {
  mara: "[P.lionPack, P.cheetahCubs, P.leopardRock, P.lionLandCruiser, P.vanSunset, P.lionessesGreeting, P.wildebeest, P.leopardGrass, P.cheetahMound, P.youngLion, P.lionVehicle, P.lionessResting]",
  amboseli: "[P.elephantKiliRight, P.elephantEarsKili, P.tuskerKili, P.elephantKiliLeft, P.kilimanjaro, P.sunsetAcacia]",
  serengeti: "[P.leopardTree, P.lionGolden, P.cheetahTrack, P.leopardBranch, P.wildebeest, P.cheetahProfile, P.cheetahMound, P.lionVehicle, P.lionessResting]",
  ngorongoro: "[P.lionessResting, P.lionessShade, P.lionVehicle, P.wildebeest, P.lionPack]",
  tarangire: "[P.elephantTrunkUp, P.elephantsAcacia, P.sunsetAcacia]",
  manyara: "[P.flamingoPair, P.giraffeHillside, P.giraffeSunset, P.elephantTrunkUp]",
};
for (const [k, v] of Object.entries(pools)) {
  const re = new RegExp(`^  ${k}: \\[.*\\],$`, "m");
  if (!re.test(s)) throw new Error("pool " + k);
  s = s.replace(re, `  ${k}: ${v},`);
}

s = s.replace(
  "honestly stand for (see `places`).",
  "honestly stand for (see PLACE_POOLS).",
);

s += `
/**
 * Our own game-drive photos (wide crops), strongest first. Used where the page
 * says they are ours: the home filmstrip, the gallery and the About page.
 */
export const FIELD_SET = [
  P.lionMound, P.cheetahCubs, P.leopardBranch, P.elephantEarsKili, P.lionessesGreeting,
  P.giraffeHillside, P.cheetahTrack, P.lionGolden, P.leopardGrass, P.elephantsAcacia,
  P.lionLandCruiser, P.cheetahProfile, P.giraffePortrait, P.youngLion, P.lionessShade,
  P.cheetahApproach, P.vanSunset, P.bushSundowner, P.giraffeBrowsing, P.guestWindow,
];

/** The tall original of a field photo (for portrait slots); the photo itself if it has none. */
export function tallOf(photo) {
  const key = Object.keys(PHOTOS).find((k) => PHOTOS[k] === photo);
  return PHOTOS[\`\${key}Tall\`] || photo;
}
`;
fs.writeFileSync(p, s);
console.log("ok");
