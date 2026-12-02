# Teardown — Casa Momo • Boutique Apartments in Graz

https://www.casamomo.at/ · captured 2026-12-01 · chrome · 306s

> **View these first (images):**
> - `sheets/desktop-1.jpg`
> - `sheets/desktop-2.jpg`
> - `sheets/desktop-3.jpg`
> - `sheets/intro.jpg`
> - `sheets/hover.jpg`
> - `sheets/components.jpg`
> - `sheets/transition.jpg`
> - `sheets/mobile-1.jpg`
> - `sheets/mobile-2.jpg`
> - `sheets/mobile-3.jpg`
> - `sheets/page-apartments.jpg`
> - `sheets/page-about.jpg`
> - `sheets/page-contact.jpg`
> Raw frames: `desktop/`, `mobile/`, `intro/`, `hover/`, `components/`, `transition/`, `pages/`. Session video: `video/session.webm`. All data: `teardown.json`.

## Snapshot

| | |
|---|---|
| Stack (runtime) | Lenis, Framer (site builder), React, Framer CDN |
| Stack (bundle signatures) | — |
| Fonts (share of text) | Lay Grotesk Regular · Inter · EL PACRE Regular |
| Rendered palette | #0d1000 39% · #fdefc9 18% · #bb6d44 7% · #d0b99e 7% · #e5d3bb 6% · #4e3e29 5% · #b99a7a 5% · #7b5d42 5% |
| Color rhythm (per screen) | light → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → dark → light → light → light → light → light → light → light → color → color |
| Hero | video (media 100%, largest type 180px = 12.5vw) |
| Page length | 21.5 viewports, 14 top-level sections |
| Smooth scroll | Lenis |
| Custom cursor | yes — 12x12 div, blend normal, radius 6px |
| Intro / preloader | intro sequence detected; settles after the burst (>7s) — long intro or continuous motion (similarity to settled: 0.39 0.39 0.39 0.39 0.41 0.56) — sheets/intro.jpg |
| Page transition | client-side (SPA router) → /apartments |
| Auto-motion at rest | 0 moving nodes; roots:  |
| Weight | 10.2 MB over 151 requests (JS 409 KB, img 3.7 MB, media 6.0 MB, font 106 KB) |
| Reduced motion | CSS has prefers-reduced-motion; running animations under reduce: 10; screenshot desktop/reduced-motion.jpg |

## Typography

| family | size | weight | line-height | tracking | case | chars | tags | sample |
|---|---|---|---|---|---|---|---|---|
| Lay Grotesk Regular | 22px | 400 | 25.92px | -0.18px | none | 1693 | span | “Moritz is such a gentle and wonderful host! The apartment i |
| Lay Grotesk Regular | 29px | 400 | 34.56px | -0.2px | none | 893 | span | Boutique Apartments in the Historic Center of Graz |
| Lay Grotesk Regular | 18px | 400 | 21.6px | normal | none | 335 | span | Old-building |
| Lay Grotesk Regular | 15px | 400 | 15px | normal | none | 282 | p,span | ©2026 Casa Momo |
| Lay Grotesk Regular | 17px | 400 | 20.4px | normal | none | 186 | span | ApartmentsAAApppaaarrrtttmmmeeennntttsss |
| Lay Grotesk Regular | 113px | 400 | 106.875px | -2.7px | none | 142 | span | minimalism |
| Lay Grotesk Regular | 72px | 400 | 72px | -1.8px | none | 103 | span | Recent Reviews |
| Lay Grotesk Regular | 22px | 400 | 21.6px | normal | none | 82 | span | Boutique N°1 |
| Lay Grotesk Regular | 18px | 400 | 23.4px | normal | none | 65 | p,span | Verified reviews |
| Inter | 16px | 400 | 19.2px | normal | none | 39 | h1 | Casa Momo – Designer Apartments in Graz |
| Lay Grotesk Regular | 14px | 400 | 13.5px | normal | none | 35 | p | 5.00 |
| Lay Grotesk Regular | 135px | 400 | 135px | -2.7px | none | 21 | span | Hi, I'm Moritz |
| Lay Grotesk Regular | 43px | 400 | 43.2px | -1px | none | 17 | span,p | 9.8 / 10 |
| Lay Grotesk Regular | 16px | 400 | 19.2px | normal | none | 15 | a | Skip to content |
| EL PACRE Regular | 180px | 400 | 216px | normal | none | 8 | span | CASA |
| Lay Grotesk Regular | 72px | 400 | 72px | -0.9px | none | 10 | span | Apartments |

Type scale (desktop px): 14 · 15 · 16 · 17 · 18 · 22 · 29 · 43 · 72 · 113 · 135  
Type scale (mobile px): 13 · 15 · 16 · 18 · 22 · 24 · 28 · 36 · 44 · 56
Fluid type: 0 clamp() · 0 vw font-size declarations
@font-face: Lay Grotesk Regular, Inter, EL PACRE Regular, Lay Grotesk Regular Placeholder, Inter Placeholder, EL PACRE Regular Placeholder
Loaded faces: Lay Grotesk Regular 400 normal, EL PACRE Regular 400 normal, Inter 400 normal, Inter Placeholder normal normal

Headings:
- h1 16px Inter 400  — "Casa Momo – Designer Apartments in Graz"
- h2 72px Lay Grotesk Regular 400  — "Apartments"
- h2 22px Lay Grotesk Regular 400  — "Boutique N°1"
- h2 22px Lay Grotesk Regular 400  — "Boutique N°2"
- h2 22px Lay Grotesk Regular 400  — "Boutique N°3"
- h2 22px Lay Grotesk Regular 400  — "Boutique N°4"
- h2 22px Lay Grotesk Regular 400  — "Loft N°1"
- h2 22px Lay Grotesk Regular 400  — "Loft N°2"
- h2 22px Lay Grotesk Regular 400  — "Loft N°3"
- h2 22px Lay Grotesk Regular 400  — "Garden N°1"
- h2 22px Lay Grotesk Regular 400  — "Urban N°1"
- h2 135px Lay Grotesk Regular 400  — "Hi, I'm Moritz"

## Color

- Text colors (by chars): #0e1201 (2339), #fff0ca (1379), #bc6f45 (136), #0d1202 (52), #000000 (39)
- Declared backgrounds (by area): #0e1201, #fff0ca, #bc6f45, #ba8045, #964317, #fff1c6, #ffebce, #bc8643, #fff2c9, #0e0e00
- Design tokens in CSS vars: `--token-8ecd7124-9686-4bd8-bf72-4f81314652d2: #fff0ca`, `--token-a0f3f7f0-2bee-4607-a7b2-647fda358cb3: #0e1201`, `--token-11878163-64ae-441d-8311-9e9d670023d9: #ffe3d4`, `--token-419394a1-565d-4952-8ba3-b4f1eb92339c: #050505`, `--token-bf966309-2582-4df8-98f4-f091ce81e703: #131415`, `--token-86299043-b8f8-4618-9585-4835ac76e9b7: #bc6f45`, `--token-0da0c5a6-8028-40b0-8315-7bce946c6731: #131415`, `--token-20608b9f-0145-4a1e-b971-ee948ebbb015: #fff`, `--token-e00ea664-9c78-44de-bf9c-6839d671d9c2: #050505`, `--token-31f69385-9489-4b68-a801-60367d4b1ac3: #0e1201`, `--text-decoration-skip-ink: var(--framer-text-decoration-skip-ink)`, `--font-family: var(--framer-font-family)`, `--font-style: var(--framer-font-style)`, `--font-weight: var(--framer-font-weight)`, `--text-color: var(--framer-text-color)`, `--font-size: var(--framer-font-size)`, `--framer-font-family: Inter, Inter Placeholder, sans-serif`, `--framer-font-style: normal`, `--framer-font-weight: 500`, `--framer-text-color: #000`, `--framer-font-size: 16px`, `--framer-text-decoration-color: none`, `--framer-text-decoration-skip-ink: none`, `--framer-font-open-type-features: normal`, `--framer-text-background-color: initial`, `--framer-text-background-radius: initial`, `--font-variation-settings: normal`, `--framer-link-text-color: #09f`, `--framer-link-text-decoration: underline`, `--framer-font-variation-axes: normal`

## Layout & spacing

- Section paddings (px, count): 256×11, 64×5, 20×1, 24×1, 32×1, 48×1
- Horizontal paddings: 48×12; gaps: 10×56, 6×53, 12×26, 2×15, 3×14, 24×11, 20×10, 1×9
- Max-widths: 100%; grids: 2 cols, gap 12px; text left edges: 48px, 60px, 92px, 76px, 116px
- Breakpoints: 809.98px(31), 809px(8), 810px(4)
- Radii: 2px×31, 64px×20, 4px×5, 6px×1; shadows: 0

| # | section | top | height | bg | cols | media | sticky | heading |
|---|---|---|---|---|---|---|---|---|
| 0 | section.framer-1xtxml1 | 0 | 1vh | — | 0 | 1img 1vid |  |  |
| 1 | div#bigtext.framer-1ao0xob | 901 | 0.95vh | — | 0 | — |  h-scroll |  |
| 2 | div.framer-1c97q5r.hidden-o5o8qi | 1755 | 1vh | — | 1 | 2img |  |  |
| 3 | section#apartments.framer-chahzh | 2655 | 0.36vh | — | 1 | — |  | Apartments |
| 4 | section#mefgjz.framer-mefgjz | 2983 | 4.82vh | — | 2 | 9img |  | Boutique N°1 |
| 5 | section#locations.framer-1cs5c92 | 7323 | 1.51vh | — | 2 | 1img |  | Hi, I'm Moritz |
| 6 | div#tunnetext.framer-14rt0li-container | 8682 | 5vh | — | 0 | 8img | yes | FeelatHome.Beautifully. |
| 7 | div.framer-1kqde9i | 13183 | 0.83vh | — | 0 | — |  h-scroll |  |
| 8 | div.framer-lanjrj | 13930 | 1vh | — | 1 | 1img |  |  |
| 9 | section#apartments-1.framer-wdibp9 | 14830 | 0.36vh | — | 1 | — |  | My Philosophy |
| 10 | section#philosophy.framer-12fvlh6 | 15158 | 0.81vh | — | 1 | — |  | Design |
| 11 | div.framer-c0inle | 15890 | 1.5vh | #fff0ca | 3 | 5img |  h-scroll | Recent Reviews |
| 12 | section#locations-1.framer-10bxu26 | 17244 | 1.28vh | — | 2 | 1img |  | Locations |
| 13 | footer.framer-18na9ah | 18397 | 1.03vh | #964317 | 0 | — |  |  |

## Motion

- CSS transitions: —
- Easing curves in CSS: `cubic-bezier(0.66,0,0,1)`×1, `cubic-bezier(0.45,0,0.55,1)`×1, `cubic-bezier(0.52,0,0,1)`×1
- @keyframes: casa-pulse, casa-scroll-hint, __framer-editorbar-spinner-spin
- Modern CSS: view-transitions no · scroll-driven animations no · container queries no
- Scroll reveals: 0/26 screens had elements at opacity 0 on arrival (reveal-on-scroll)
- Sticky elements: —; pinned screens: 0
- Header on scroll: stays

## Interaction

- [button] "Book Your StayBBBooooookkk YYYooouuurrr ": child[6] transform: none → matrix(1, 0, 0, 1, 0, -20.4062); child[7] transform: matrix(1, 0, 0, 1, 0, 20.4062) → none; child[10] transform: none → matrix(1, 0, 0, 1, 0, -20.4062); child[11] transform: matrix(1, 0, 0, 1, 0, 20.4062) → none · cursor 12x12 "AAApppaaarrrtttmmmeeennn" → 46x46 "AAApppaaarrrtttmmmeeennn" bg rgba(255, 240, 202, 0.22)
- [nav] "ApartmentsAAApppaaarrrtttmmmeeennntttsss": child[7] transform: none → matrix(1, 0, 0, 1, 0, -20.4062); child[8] transform: matrix(1, 0, 0, 1, 0, 20.4062) → none; child[11] transform: none → matrix(1, 0, 0, 1, 0, -20.4062) · cursor 12x12 "AAApppaaarrrtttmmmeeennn" → 46x46 "AAApppaaarrrtttmmmeeennn" bg rgba(255, 240, 202, 0.22)
- [nav] "AboutAAAbbbooouuuttt": child[7] transform: none → matrix(1, 0, 0, 1, 0, -20.4062); child[8] transform: matrix(1, 0, 0, 1, 0, 20.4062) → none; child[11] transform: none → matrix(1, 0, 0, 1, 0, -20.4062) · cursor 12x12 "AAApppaaarrrtttmmmeeennn" → 46x46 "AAApppaaarrrtttmmmeeennn" bg rgba(255, 240, 202, 0.22)
- [nav] "ContactCCCooonnntttaaacccttt": child[7] transform: none → matrix(1, 0, 0, 1, 0, -20.3924); child[8] transform: matrix(1, 0, 0, 1, 0, 20.4062) → matrix(1, 0, 0, 1, 0, 0.0138293); child[11] transform: none → matrix(1, 0, 0, 1, 0, -20.3818) · cursor 12x12 "AAApppaaarrrtttmmmeeennn" → 46x46 "AAApppaaarrrtttmmmeeennn" bg rgba(255, 240, 202, 0.22)
- [media-card] "Boutique N°1 60m23Free Parking" — skipped (not reachable in viewport)
- [media-card] "Boutique N°2 45m23Free Parking": no computed change (may be canvas/JS driven — check images) · MAGNETIC · cursor 12x12 "AAApppaaarrrtttmmmeeennn" → 168x34 "AAApppaaarrrtttmmmeeennn" bg rgb(14, 18, 1)

## Chrome: header, nav, footer, CTAs

- Header: header.framer-bg7hsc, fixed, 110px, bg transparent; logo left; toggle: none
- Nav items: Casa Momo – Home · ApartmentsAAApppaaarrrtttmmmeeennntttsss · AboutAAAbbbooouuuttt · ContactCCCooonnntttaaacccttt · Book NowBBBooooookkk NNNooowww
- Footer: 1.03vh, bg #964317, 11 links; socials: instagram.com, linkedin.com
  - "1 Menu Apartments A A p p a a r r t t m m e e n n t t s s About A A b b o o u u t t Contact C C o o n n t t a a c c t t 2 Socials Instagram I I n n s s t t a a g g r r a a m m LinkedIn L L i i n n k k"
- CTA "Skip to content": bg #fff0ca / #0e1201, radius 2px, pad 12px 16px, 16px 400 none Lay Grotesk Regular
- CTA "Book NowBBBooooookkk NNNooowww": bg #fff0ca / #0000ee, radius 2px, pad 7px 10px, 12px 400 none sans-serif
- CTA "Book NowBBBooooookkk NNNooowww": bg #0e1201 / #0000ee, radius 2px, pad 7px 10px, 12px 400 none sans-serif

## Component Pixel Anatomy

| slot | size (px) | padding | gap | radius | type | crop |
|---|---|---|---|---|---|---|
| header | 1440×110 | 0px | 12px | 0px | 12px/normal sans-serif | components/header.png |
| navigation | 714×110 | 0px 48px 0px 0px | 4px | 0px | 12px/normal sans-serif | components/navigation.png |
| hero | 1440×900 | 0px | normal | 0px | 180px/216px EL PACRE Regular | components/hero.png |
| footer | 1440×931 | 0px | 10px | 0px | 15px/15px Lay Grotesk Regular | components/footer.png |

## Effects & media inventory

- backdrop-filter 11 · blend modes {"soft-light":5} · filter 0 · clip-path 6 · masks 0 · text-stroke 0 · gradient text 0 · 3D transforms 0 · scroll-snap 0
- Images 28 (served as {"svg+xml":2,"avif":62,"webp":8}, lazy 26) · inline SVG 45 · iframes framer.com
- Video 1920x1080 38.7s loop muted — https://hn1voalbgqbviafn.public.blob.vercel-storage.com/Casa-Momo-Teaser-Compressed-4.mp4
- fixed: a.casa-skip 134x43 pe:auto z:2147483647
- fixed: header.framer-bg7hsc 1440x110 pe:auto z:10
- fixed: div.framer-1a8ghlr-container.hidden-o5o8qi 20x20 pe:auto z:100

## Other pages

| path | hero | sections (size:media:cols:tone) | sheet |
|---|---|---|---|
| /apartments | giant-type | M:text:2c:dark XL:gallery:2c:dark L:gallery:0c:dark L:image:2c:dark M:text:0c:brand | sheets/page-apartments.jpg |
| /about | giant-type | S:text:1c:dark L:image:1c:dark M:image:1c:dark L:image:2c:dark M:text:0c:brand | sheets/page-about.jpg |
| /contact | type-led | M:text:1c:dark M:image:1c:dark M:text:0c:brand | sheets/page-contact.jpg |

## Mobile

- Horizontal overflow: none · menu toggle: MenuMenuClose · 20 frames
- Headings: h1 16px, h2 36px, h2 22px, h2 22px, h2 22px, h2 22px, h2 22px, h2 22px

## Accessibility & quality signals

- lang=en · h1×1 · skip link yes · imgs missing alt 0/28 · unnamed controls 0 · landmarks {"header":true,"nav":true,"main":true,"footer":true}
- :focus-visible styles yes · prefers-color-scheme no · ::selection styled
- Meta: title "Casa Momo • Boutique Apartments in Graz" · description yes · og:image yes · theme-color — · generator Framer b71ee45

<sub>timings (s): intro-shot 1.6 · cursor 1.9 · auto-anim 2 · filmstrip 42.8 · desktop-sheet 14.5 · rendered-palette 9.9 · hovers 20 · hover-sheet 1 · components 11 · transition 11.6 · pages 101.8 · close-session 31.8 · mobile 33.6 · reduced-motion 7.5</sub>

---
Next: view the sheets, then write `notes.md` beside this report using references/teardown-protocol.md (steal-list, component inventory, motion signature).
