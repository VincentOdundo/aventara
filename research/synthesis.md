# Synthesis — five safari/travel references vs. Cima Brava

References (research/shortlist.md): White Desert (SOTD), Tengile MalaMala (SOTD), Essentia Safari (HM, replaced
dead Travel Next Level), Reverie Safaris (HM), Casa Momo (HM + DEV). Own site recorded alongside
(`research/teardowns/cimabravasafaris-co-ke`).

## Table stakes (most or all five do it — we must meet these)
| Pattern | Who | Cima Brava today |
|---|---|---|
| Full-bleed landscape media hero with a confident display word | all 5 | bento hero with rotating stills ✔ (no giant word) |
| Smooth scroll (Lenis) | 4/5 | native ✗ — **deliberately not adopted** (see Gaps: weight/a11y) |
| Header retracts on scroll down, returns on scroll up | Tengile, White Desert | ✔ built (this pass) |
| Editorial pairing: tiny caps label + large serif statement | all 5 | partly (eyebrows exist) |
| Reveal-on-scroll, slow expo-out media (0.75–1.6s) | all 5 | CSS reveals ✔ (0.65s) |
| Tall photo cards / trips as a visual index | 4/5 | ✔ field strip + expanding panels (this pass) |
| A pull-quote / human voice (founder, host, press) | Reverie, Casa Momo, Tengile, White Desert | TripAdvisor card; no human voice ✗ |
| Closing full-bleed photo with the planning CTA | Tengile, Reverie | partly (home split CTA) |

## Differentiators (one site each — candidates for signatures)
- **Expanding tall trip panels with the price visible** — White Desert.
- **Shape mask that grows to full-bleed on scroll** — Essentia (paw).
- **Scrub-lit statement, staircase indent** — Casa Momo.
- **Founder selfie "who you'll work with"** — Reverie.
- **Off-grid scattered photo constellation** — Tengile.
- **Sticky chapter bar on a trip page; coordinates as data** — White Desert.

## Category norms
- Type: light or ultralight serif display + small grotesk (Tengile, Reverie, White Desert); heavy caps (Essentia).
  Ours: Cinzel caps display + Inter + Caveat script — keep (brand-locked in DESIGN.md).
- Colour: cream/paper ground + one deep earth colour flood (olive, forest, navy, olive-black). Ours: Sand Cream +
  Midnight/Safari Brown floods + sunrise/sunset accents — on-norm, warmer.
- Motion tempo: slow media (1.2–1.6s expo-out), fast UI (0.25–0.4s). Ours: 0.65s reveals → raise media to 0.9–1.2s.
- Density: airy, 12–23 viewports per home page.

## Gaps (what none of them do well — our easy wins)
1. **Weight.** 9.0 / 9.5 / 10.2 / 22.0 / **56.6 MB**. All five autoplay hero video. Our visitors browse on
   Kenyan/Tanzanian mobile data. → Stills-first, no autoplay video, home under ~2.5MB.
2. **Reduced motion.** Only Essentia and Casa Momo honour it. → Every effect we add has a static path.
3. **Price.** Four of five hide prices behind "Enquire". → Prices stay on every panel and card (our core promise).
4. **Mobile.** Pinned/horizontal tricks degrade on phones. → No scroll-jacking; panels become swipe rows.
5. **Conversion channel.** Email forms. → WhatsApp-first (already in place).

## Beat-all-five (tied to the spine: "a field journal from the Nairobi desk")
1. **Real frames, numbered like a contact sheet** — the 20-photo field set as filmstrip, panels and gallery,
   captioned only with what is in the frame (honesty is the brand).
2. **Prices written plainly in the margin** — every signature moment (panels, cards) shows the per-person price.
3. **One signature per page, none pinned for long, all with a reduced-motion path**: expanding panels (home),
   rising sun (Kenya), scrub-lit journal statement (About), contact-sheet gallery, day rail (safari detail).
4. **Fastest site in the category** — no hero video, no smooth-scroll library, < 60KB of new JS for all effects.
5. **A human voice without inventing one** — the Nairobi desk speaks in "we", with the real address and reply time.
