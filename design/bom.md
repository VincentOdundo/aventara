# Component bill of materials — Cima Brava (Upgrade)

Spine: *a field journal from the Nairobi desk*. Motion signature (one tempo site-wide):
media `0.9–1.2s cubic-bezier(.16,1,.3,1)` · UI `0.3s` same curve · no smooth-scroll library, no pinning longer
than 1.7 viewports, every effect has a reduced-motion + no-JS path. New JS budget for all effects < 15KB.

Scores: Impact .25 · Fit .25 · Usability/a11y .20 · Originality .15 · Feasibility .10 · Perf .05.

| Slot | `data-component` | Chosen pattern | Source(s) | Transformation (≥2 levers) + spine sentence | Pages | Build | Score |
|---|---|---|---|---|---|---|---|
| preloader | — | **none** | Tengile, Casa Momo (>7s intros) | n/a — audience on mobile data; LCP is the brand promise ("fast, honest") | — | — | — |
| header | `site-header` | retracting header, returns on scroll-up/focus; sticky bars follow via `--hdr` | Tengile, White Desert | trigger: scroll direction + **keyboard focus**; geometry: sticky children re-dock under it — "the notebook's ribbon stays at hand" | all | Navbar.jsx + CSS var | 4.3 |
| logo motion | `brand-logo` | static mark (raster PNG); no draw/3D | logo-motion.md | raster crane+sun emblem can't be path-drawn; sacred-mark rule → keep still, crisp | all | — | — |
| home hero | `home-hero` | bento: rotating field stills + facts tiles | existing | kept (works; LCP 0.4–1.1s) | / | existing | — |
| home signature | `safari-panels` | **expanding tall field-photo panels** with price | White Desert trips strip | trigger: hover **and focus**, no pinning; material: our tall phone frames; content: price + days + parks — "each trip is a page in the journal you open" | / | SafariPanels.jsx | 4.4 |
| field filmstrip | `field-strip` | numbered contact-sheet filmstrip, drag/keys/buttons | Tengile marquee, Essentia slider | timing: user-driven not auto; content: numbered captions — "frames from the roll" | / | FieldStrip.jsx | 4.2 |
| about signature | `journal-statement` | **scrub-lit statement**, words go faint→ink, key phrases sunset-orange, stepped indent | Casa Momo | material: Cinzel caps + orange highlights; axis: stepped like handwriting lines — "the desk reads you its notes" | /about | JournalStatement.jsx | 4.3 |
| kenya signature | `sunrise-reveal` | **rising-sun mask** grows to full-bleed | Essentia paw mask | shape: sun disc from the logo's sun; trigger axis: rises from horizon line — "dusk on the drive back" | /kenya | SunriseReveal.jsx | 4.5 |
| destinations index hero | `park-index` | **index-as-hero**: park rows with drive time; photo preview follows hover/focus | catalog §7 index rows + Reverie destinations | content: drive hours from Nairobi as the data; material: field photos — "the journal's table of contents" | /destinations | ParkIndex.jsx | 4.1 |
| safari detail signature | `day-rail` | **day rail**: sticky progress list highlighting the day in view | White Desert chapter bar | axis: vertical rail beside itinerary instead of bottom bar; content: day + place — "a route traced in the margin" | /safari/[slug] | DayRail.jsx | 4.2 |
| destination signature | `park-prints` | **scattered prints** — off-grid field frames with depth drift | Tengile constellation | material: our photos, slight rotation like prints; trigger: scroll depth (CSS var) — "prints tucked in the journal" | /destinations/[slug] | ParkPrints.jsx | 4.0 |
| gallery | `gallery-grid` | contact-sheet hero + balanced uncropped masonry + lightbox | White Desert trip gallery, Tengile gallery | content: whole frames, numbered; filters — "the full roll, uncropped" | /gallery | GalleryGrid.jsx | 4.4 |
| contact hero | `desk-card` | **split desk card**: dark panel with WhatsApp first + reply time + address; portrait frame | Reverie founder block | content: real address/hours, no invented person — "the desk's front page" | /contact | page.jsx | 4.0 |
| 404 | `lost-trail` | split: leopard looking away + link list | catalog §13 | content: our photo, honest caption | /404 | not-found.jsx | 3.8 |
| cards | `safari-card` | photo card + price + 3 fact chips | Casa Momo chips | chips from real data (days · parks · price) | /safaris | SafarisFilterGrid | 3.8 |
| CTAs | — | existing pill system (gold / dark / outline) | DESIGN.md | kept — brand-locked | all | — | — |
| texture | — | topographic contour mask, very faint, on journal sections only | textures.mjs (procedural) | free, 24KB SVG — "field map" | /about, /destinations | textures.css | 3.6 |
| page transitions | — | none (Next client nav is instant) | — | a curtain would delay every navigation on slow phones | — | — | — |
| cursor | — | default | — | touch-first audience | — | — | — |
| sound | — | none | — | — | — | — | — |
| generated media | — | 2 atmosphere-only sunset loops (planned, **not run**: 138 credits needed, 10 available) | Higgsfield | animals never animated | /, /kenya | design/asset-plan.json | — |

Coherence pass: one tempo (`.16,1,.3,1`), one shape language (rounded-2xl frames, pill CTAs), one signature per
page, zero long pins, all effects CSS-variable driven with static fallbacks.
