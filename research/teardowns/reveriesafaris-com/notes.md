# Teardown notes — Reverie Safaris (hansarnesen, HM May 2026)

> Source: research/teardowns/reveriesafaris-com/report.md + sheets/desktop-1.

**Essence (why it wins):** an East/Southern Africa safari planner that sells *the person*: quiet editorial type,
golden photography, and a founder selfie in a game-drive vehicle with a first-person note.

## Composition & typography
- Cream `#f9f9f4` + forest green `#233728` colour-flood bands; centred editorial blocks; tall photo cards in
  sliders. PP Editorial New Ultralight (serif display) + GT Ultra + Inter. Tiny letter-spaced caps labels
  ("A CLASSIC EAST AFRICAN ROMANCE") above serif titles.

## Motion signature
- Native scroll (no Lenis), opacity fades `0.4s cubic-bezier(.4,1,.75,.9)`; full-bleed photos **blurred behind
  centred copy** that sharpen as you arrive (focus pull). Full page reloads between pages.

## Components (quality 1–5)
| Slot | What / how | Q |
|---|---|---|
| hero | silent landscape video, tiny type, cookie card bottom-right | 3 |
| founder | "Who You'll Work With": selfie in vehicle + first-person paragraph + WhatsApp promise | 5 |
| press | National Geographic mention on green band | 4 |
| sample journeys | slider of tall photo cards: caps label, serif title, 2-line pitch, "View itinerary" | 4 |
| focus-pull band | blurred full-bleed photo, centred serif question ("Traveling as a Family?") | 4 |
| destinations | tall photo cards per country with paragraph | 3 |

## Craft & cost
- **56.6MB / 638 requests** (33.8MB images, 20.3MB video). No reduced motion. Full reloads.

## Steal list — technique · why · our transformation
1. **Founder / "who you'll work with" block** · trust is the product · ours: "Your Nairobi desk" — City Market
   address, hours, WhatsApp reply promise, real team photo *only when the client supplies one*; until then the
   block uses the window-seat field photo and is written in first-person plural ("we"), no invented names.
2. **Focus pull on full-bleed photo** · cinematic, cheap (CSS filter) · ours: used for the FAQ/planning band —
   blur(12px)→0 driven by scroll variable, skipped under reduced motion.
3. **Caps label over serif title on journey cards** · ours: journal stamp label `No. 02 · 3 DAYS · MASAI MARA`
   above the Cinzel title.

## Avoid
- 56MB weight (worst in the set); cookie card covering content; full reloads.
