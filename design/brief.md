# Brief — Cima Brava Adventures Safaris

Mode: **Upgrade** (live Next.js 16 site at https://cimabravasafaris.co.ke). Keep what works: brand
palette (DESIGN.md / theme.png), type families, SEO architecture, package data model, photo registry.

## The site
- **What it offers:** shared and private 4x4 safaris from Nairobi across Kenya and Tanzania, half-day to 12 days,
  with published per-person USD prices (low/high season), park fees, stays and meals included.
- **For whom:** first-time East Africa travellers on a budget-to-mid budget (backpackers, couples, families,
  layover travellers) comparing Nairobi operators online. They expect: big-cat photos, a price, proof the
  operator is real (TripAdvisor, office address), and a fast WhatsApp reply. They distrust "inquire for price".
- **The one action:** start a quote conversation (WhatsApp / contact form) for a specific package.
- **Register (3 adjectives):** warm, honest, alive.
- **Concept spine:** *"A field journal from the Nairobi desk"* — every page reads like a page torn from a guide's
  notebook: real frames from our own drives, numbered and captioned, prices written plainly in the margin.

## Classification (references/site-taxonomy.md)
- Archetype: Hospitality / travel operator (tour catalog + storytelling).
- Primary Awwwards category: `/websites/travel/`
- Secondary categories: `/websites/hotel-restaurant/` (safari lodges), `luxury` (category norms only — we are not luxury).
- Tags / technologies to scan: photography, storytelling, big background images, gallery, GSAP, Next.js.
- Elements types to mine (per slot): hero image, gallery, menu, preloader/loading, products (trip cards/index),
  scroll/page layout, timeline (itinerary), footer, 404.

## Pages (types)
| Page | Job (why it exists) | Must-have content |
|---|---|---|
| `/` home | prove it's real + route to a package in 2 clicks | hero, field photos, featured trips, price table, TripAdvisor, FAQ |
| `/safaris` (+ `/safaris/[country]`) index | compare packages and prices | filters/search, cards with price + days, hub guide copy, FAQ |
| `/safari/[slug]` detail | sell one itinerary | day-by-day timeline, seasonal price, inclusions, booking card, WhatsApp |
| `/destinations` + `/destinations/[slug]` | answer "what will I see there" | park facts, best time, scenes gallery, linked packages |
| `/kenya`, `/tanzania` guides | long-form SEO planning guides | parks, seasons, logistics, packages |
| `/about` | trust: who, where, how | City Market office, principles, on-the-road photos |
| `/gallery` | proof through photography | every frame uncropped, filters, lightbox |
| `/contact` | conversion | form, WhatsApp, phone, email, map/address |
| `/company-profile` | printable profile / rate card | (print layout — out of scope for motion work) |
| 404 | recover lost visitors | links back to trips |

## Assets supplied by the user
| File | What | Quality / size | Palette fit | Rights | Plan |
|---|---|---|---|---|---|
| `public/cima_logo.svg`, `logo.png`, `src/assets/cima_logo.png` | crowned-crane + sun emblem with wordmark | raster inside SVG mask | gold/orange = palette source | owned | **sacred** — animate as-is (opacity/clip/scale only) |
| `theme.png` / DESIGN.md | official 7-colour palette + type | — | is the palette | owned | keep; do not re-derive |
| `src/assets/field/*` (20) | own game-drive phone photos, Dec 2026 | 720–1448px wide, phone JPEG | warm/green, strong | owned (client) | as-is + 3:2 crops (done); candidates to animate into short loops |
| `src/assets/*.jpeg` older set | mixed wildlife; some stock (watermark) | varies | ok | mixed — treat older set as archive | as-is |

## Constraints
- Stack / hosting / CMS: Next.js 16 App Router + Tailwind 4 on Vercel; data in `src/data` (no CMS).
- Languages: English.
- Performance: budget/mobile audience on African mobile networks → LCP < 2.5s on 4G, no heavy WebGL on mobile.
- Higgsfield budget (credits) — approved by user: **none yet** (ask before spending).
- Accessibility: WCAG 2.1 AA; reduced-motion respected everywhere.
- SEO: must not regress (canonicals, JSON-LD, Markdown alternates, OG cards).

## Open questions (ask only what blocks progress)
- Higgsfield credit budget for hero loops (blocks Phase 7 generation only).
