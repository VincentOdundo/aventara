import fs from "node:fs";
const p = "src/data/photos.js";
let s = fs.readFileSync(p, "utf8");
const cut = s.indexOf("\n/**\n * Our own game-drive photos (wide crops)");
if (cut < 0) throw new Error("FIELD_SET block not found");
s = s.slice(0, cut) + "\n";
const rep = (from, to) => { if (!s.includes(from)) throw new Error("missing " + from); s = s.replace(from, to); };
rep("  mara: [P.lionPack, P.cheetahCubs,", "  mara: [P.lionPack, P.lionMound, P.cheetahCubs,");
rep("P.cheetahProfile, P.cheetahMound, P.lionVehicle, P.lionessResting],", "P.cheetahProfile, P.cheetahApproach, P.cheetahMound, P.lionVehicle, P.lionessResting],");
rep("  manyara: [P.flamingoPair, P.giraffeHillside,", "  manyara: [P.flamingoPair, P.giraffeHillside, P.giraffePortrait,");
// Transit days (to/from Nairobi or Arusha) are spent on the road: the window-seat frame fits.
rep("  arusha: [P.kilimanjaro, P.sunsetAcacia],", "  arusha: [P.kilimanjaro, P.guestWindow, P.sunsetAcacia],");
rep("  nairobi: [P.nairobiGiraffes, P.rhinosSanctuary],", "  nairobi: [P.nairobiGiraffes, P.rhinosSanctuary, P.guestWindow],");
fs.writeFileSync(p, s);
console.log("ok");
