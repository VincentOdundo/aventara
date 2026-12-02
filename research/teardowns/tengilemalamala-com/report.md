# Teardown — Luxury Safari Experiences in Greater Kruger & Sabi Sand | Tengile MalaMala Collection

https://tengilemalamala.com/ · captured 2026-12-01 · chrome · 144s · gates dismissed: cookie-accept: "Accept All"

> **View these first (images):**
> - `sheets/desktop-1.jpg`
> - `sheets/desktop-2.jpg`
> - `sheets/intro.jpg`
> - `sheets/hover.jpg`
> - `sheets/components.jpg`
> - `sheets/transition.jpg`
> - `sheets/mobile-1.jpg`
> - `sheets/mobile-2.jpg`
> - `sheets/page-booking.jpg`
> - `sheets/page-about.jpg`
> - `sheets/page-accommodation.jpg`
> Raw frames: `desktop/`, `mobile/`, `intro/`, `hover/`, `components/`, `transition/`, `pages/`. Session video: `video/session.webm`. All data: `teardown.json`.

## Snapshot

| | |
|---|---|
| Stack (runtime) | GSAP, Lenis, Next.js, React |
| Stack (bundle signatures) | GSAP ScrollTrigger, GSAP SplitText, Lottie |
| Fonts (share of text) | Inter · PP Fragment |
| Rendered palette | #f6f2ea 41% · #d0d5d8 10% · #4b4a37 9% · #333327 9% · #685e50 6% · #847a64 6% · #616c29 6% · #9f957d 5% |
| Color rhythm (per screen) | mid → light → light → light → light → light → light → light → light → light → light → light → light → mid → mid |
| Hero | video (media 100%, largest type 120px = 8.3vw) |
| Page length | 12.8 viewports, 2 top-level sections |
| Smooth scroll | Lenis |
| Custom cursor | yes — 77x23 span.Hero-module-scss-module__4oXE-q__label, blend normal, radius 0px |
| Intro / preloader | intro sequence detected; settles after the burst (>7s) — long intro or continuous motion (similarity to settled: 0.61 0.63 0.66 0.7 0.66 0.7) — sheets/intro.jpg |
| Page transition | client-side (SPA router) → /booking |
| Auto-motion at rest | 0 moving nodes; roots:  |
| Weight | 9.5 MB over 287 requests (JS 1.8 MB, img 1.8 MB, media 4.7 MB, font 662 KB) |
| Reduced motion | no CSS handling found; running animations under reduce: 1; screenshot desktop/reduced-motion.jpg |

## Typography

| family | size | weight | line-height | tracking | case | chars | tags | sample |
|---|---|---|---|---|---|---|---|---|
| Inter | 16px | 400 | 20px | -0.16px | none | 1860 | a,span,p | Wildlife Journals |
| PP Fragment | 32px | 310 | 36.8px | normal | none | 1026 | p,h2 | Along one of the most wildlife-rich stretches of the Sand Ri |
| PP Fragment | 48px | 220 | 52.8px | normal | none | 599 | p | Our lodges and camps each offer a distinct expression of the |
| PP Fragment | 20px | 310 | 24px | normal | none | 261 | h3,p | Khensani River Lodge |
| Inter | 14px | 500 | 14px | -0.28px | none | 246 | a,span | Skip to main content |
| Inter | 14px | 500 | 14px | -0.14px | uppercase | 202 | button,a,h2 | A Thriving Wilderness |
| Inter | 14px | 400 | 17.5px | -0.14px | none | 127 | p,a,span | ©2026 Tengile MalaMala Collection. All rights reserved. |
| PP Fragment | 18px | 310 | 19.8px | normal | none | 101 | p | A rare opportunity to experience and protect an iconic Afric |
| PP Fragment | 40px | 220 | 40px | -0.16px | none | 52 | a | Accommodation |
| Inter | 14px | 500 | 14px | -0.14px | none | 23 | span | Play Video |
| PP Fragment | 120px | 220 | 108px | -2.4px | uppercase | 18 | div | UNMATCHEDABUNDANCE |

Type scale (desktop px): 14 · 16 · 18 · 20 · 32 · 40 · 48 · 120  
Type scale (mobile px): 14 · 16 · 18 · 24 · 28 · 32 · 40 · 52
Fluid type: 2 clamp() · 6 vw font-size declarations
@font-face: PP Fragment, Inter
Loaded faces: PP Fragment normal normal, Inter 400 normal, Inter 500 normal

Headings:
- h3 20px PP Fragment 310  — "Khensani River Lodge"
- h3 20px PP Fragment 310  — "Tengile River Lodge"
- h3 20px PP Fragment 310  — "Rattray's Lodge"
- h3 20px PP Fragment 310  — "MalaMala Camp"
- h3 20px PP Fragment 310  — "Sable Camp"
- h3 20px PP Fragment 310  — "Kirkman's Kamp"
- h1 120px PP Fragment 220 uppercase — "UNMATCHEDABUNDANCE"
- h2 14px Inter 500 uppercase — "A Thriving Wilderness"
- h2 14px Inter 500 uppercase — "Accommodation"
- h2 14px Inter 500 uppercase — "Lodges"
- h3 20px PP Fragment 310  — "Tengile River Lodge"
- h3 20px PP Fragment 310  — "Rattray's Lodge"

## Color

- Text colors (by chars): #373f1d (2887), #5c6e21 (599), #f5eee9 (463), #fbf8f6 (358), #e3e1d4 (167), #ffffff (22), #a5a593 (19)
- Declared backgrounds (by area): #e3e1d4, #38401e, #f5eee9, #5c6e21, #fbf8f6
- Borders: #a5a593
- Gradients: `linear-gradient(rgb(92, 110, 33) 0px, rgb(92, 110, 33) 33.33%, rgb(0, 68, 59) 33.33%, rgb(0, 68, 59) 66.66%, r`
- Design tokens in CSS vars: `--plyr-color-main: #fbf8f6`, `--plyr-video-control-color: #fbf8f6`, `--plyr-font-size-small: 14px`, `--plyr-video-progress-buffered-background: #fbf8f61a`, `--duration: before`, `--size: 1440`

## Layout & spacing

- Section paddings (px, count): 16×14, 80×9, 40×3, 32×2, 100×2, 25×1, 120×1, 160×1
- Horizontal paddings: ; gaps: 4×18, 16×18, 12×13, 32×9, 8×6, 20×4, 40×4, 22×1
- Max-widths: 83%; grids: 12 cols, gap 16px; text left edges: 16px, 136px
- Breakpoints: 1024px(965), 1920px(563), 1023px(299), 860px(34), 640px(8), 639px(4), 1680px(4), 480px(4), 390px(2), 500px(2), 768px(2), 767px(2)
- Radii: 2px×28, 24px×12, 4px×7, 12px×2, 50%×2; shadows: 0

| # | section | top | height | bg | cols | media | sticky | heading |
|---|---|---|---|---|---|---|---|---|
| 0 | div.Hero-module-scss-module__4oXE-q__hero.Hero-module-scss-module__4oXE-q__hasVideo.Hero-m | 0 | 1vh | — | 0 | 1vid | yes | UNMATCHEDABUNDANCE |
| 1 | div.SectionBuilder-module-scss-module__nwF4-G__builder | 900 | 11.27vh | — | 0 | 38img |  | A Thriving Wilderness |

## Motion

- CSS transitions: `0.3s ease`×85 (color,fill,all,border-color); `1.6s cubic-bezier(0.19, 1, 0.22, 1)`×36 (filter,transform); `0.4s cubic-bezier(0.19, 1, 0.22, 1)`×26 (transform); `0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)`×4 (opacity); `1s cubic-bezier(0.165, 0.84, 0.44, 1)`×2 (opacity,filter); `0.5s cubic-bezier(0.165, 0.84, 0.44, 1)`×2 (transform); `0.8s cubic-bezier(0.77, 0, 0.175, 1)`×2 (transform); `2s cubic-bezier(0.19, 1, 0.22, 1)`×1 (transform)
- Easing curves in CSS: `cubic-bezier(.25,.46,.45,.94)`×34, `cubic-bezier(.165,.84,.44,1)`×28, `cubic-bezier(.19,1,.22,1)`×26, `cubic-bezier(.215,.61,.355,1)`×4, `cubic-bezier(.4,0,.2,1)`×4, `cubic-bezier(.77,0,.175,1)`×2
- @keyframes: DrawerSkeleton-module-scss-module__Zmpd7q__skeleton-fade, SectionImagesMarquee-module-scss-module__eXBUiG__marquee, plyr-progress, plyr-popup, plyr-fade-in, PageTransitionOverlay-module-scss-module__gVBpAa__unveil-failsafe, SectionMap-module-scss-module__xgLpBa__pinPointIddler
- Modern CSS: view-transitions no · scroll-driven animations no · container queries no
- Web animations at load (1): CSSAnimation:SectionImagesMarquee-module-scss-module__eXBUiG__marquee 120000ms linear
- Scroll reveals: 15/15 screens had elements at opacity 0 on arrival (reveal-on-scroll)
- Sticky elements: div.SanityMedia-module-scss-module__LXM6oq__parallaxRoot; pinned screens: 0
- Header on scroll: hides/retracts, background changes (rgba(0, 0, 0, 0) → rgb(245, 238, 233))

## Interaction

- [button] "Skip to main content" — skipped (covered by another layer at its position)
- [button] "View lodge" — skipped (covered by another layer at its position)
- [button] "span.Pill-module-scss-module__ivIG4a__pill.Pill-module-scss-module__iv" — skipped (covered by another layer at its position)
- [nav] "Menu": color: rgb(245, 238, 233) → rgb(227, 225, 212); borderTopColor: rgb(245, 238, 233) → rgb(227, 225, 212); ::before color: rgb(245, 238, 233) → rgb(227, 225, 212); ::before borderTopColor: rgb(245, 238, 233) → rgb(227, 225, 212); ::after color: rgb(245, 238, 233) → rgb(227, 225, 212)
- [nav] "Enquire": color: rgb(245, 238, 233) → rgb(227, 225, 212); borderTopColor: rgb(245, 238, 233) → rgb(227, 225, 212); ::before color: rgb(245, 238, 233) → rgb(227, 225, 212); ::before borderTopColor: rgb(245, 238, 233) → rgb(227, 225, 212); ::after color: rgb(245, 238, 233) → rgb(227, 225, 212)
- [nav] "About" — skipped (covered by another layer at its position)
- [media-card] "Khensani River LodgeView lodgeKhensani R" — skipped (covered by another layer at its position)
- [media-card] "View lodge" — skipped (covered by another layer at its position)
- [media-card] "div.SanityMedia-module-scss-module__LXM6oq__media.ActionCard-module-sc" — skipped (covered by another layer at its position)
- [link] "Close" — skipped (covered by another layer at its position)

## Chrome: header, nav, footer, CTAs

- Header: header.site-header.Header-module-scss-module__pMvCuq__header.Header-module-scss-module__pM, absolute, 34px, bg transparent; logo center; toggle: Menu
- Nav items: Homepage · Enquire
- Footer: 0.56vh, bg #5c6e21, 23 links; socials: instagram.com, facebook.com, youtube.com, x.com, tiktok.com, linkedin.com
  - "EXPLORE About Accommodation Experiences Conservation Partner Hub COMPANY Stories Wildlife Journals Gallery FAQ Contact Plan Your Stay MALAMALA GAME RESERVE Greater Kruger 1260 South Africa Instagram F"

## Component Pixel Anatomy

| slot | size (px) | padding | gap | radius | type | crop |
|---|---|---|---|---|---|---|
| header | 1440×34 | 16px 0px 4px | normal | 0px | 14px/14px Inter | components/header.png |
| navigation | 403×232 | 0px | normal | 0px | 40px/40px PP Fragment | components/navigation.png |
| card | 339×24 | 0px 8px | 4px | 0px | 14px/14px Inter | — |
| footer | 1440×502 | 0px | normal | 0px | 16px/20px Inter | components/footer.png |

## Effects & media inventory

- backdrop-filter 0 · blend modes {} · filter 11 · clip-path 1 · masks 0 · text-stroke 0 · gradient text 0 · 3D transforms 0 · scroll-snap 0
- Images 44 (served as {"jpeg":70,"webp":52,"png":1}, lazy 44) · inline SVG 30 · iframes —
- Video 1920x1080 10s autoplay loop muted — https://d1z1bhj01il1nu.cloudfront.net/tmmc-home-hero-preview_1080p.mp4
- fixed: div#header-menu.Menu-module-scss-module__D6skca__menu 1440x900 pe:none z:15
- fixed: span.Hero-module-scss-module__4oXE-q__label 77x23 pe:none z:3
- fixed: div#drawer.Drawer-module-scss-module__HGViKG__drawer 1440x900 pe:none z:12
- fixed: div#drawer.Drawer-module-scss-module__HGViKG__drawer 1440x900 pe:none z:12

## Other pages

| path | hero | sections (size:media:cols:tone) | sheet |
|---|---|---|---|
| /booking | type-led | S:text:0c:light XL:gallery:0c:light M:text:1c:light M:text:1c:light | sheets/page-booking.jpg |
| /about | type-over-media | M:image:0c:light XL:gallery:0c:light | sheets/page-about.jpg |
| /accommodation | video | M:motion:0c:light XL:gallery:0c:light | sheets/page-accommodation.jpg |

## Mobile

- Horizontal overflow: none · menu toggle: Menu · 18 frames
- Headings: h3 16px, h3 16px, h3 16px, h3 16px, h3 16px, h3 16px, h1 52px, h2 14px

## Accessibility & quality signals

- lang=en · h1×1 · skip link yes · imgs missing alt 0/44 · unnamed controls 0 · landmarks {"header":true,"nav":true,"main":true,"footer":true}
- :focus-visible styles yes · prefers-color-scheme no · ::selection default
- Meta: title "Luxury Safari Experiences in Greater Kruger & Sabi Sand | Tengile MalaMala Collection" · description yes · og:image yes · theme-color #242d23 · generator —

<sub>timings (s): intro-shot 4 · gates 1.8 · intro-analysis 1.4 · cursor 1.9 · auto-anim 2.1 · filmstrip 17.3 · desktop-sheet 2.4 · rendered-palette 2.7 · hovers 5.8 · components 3.4 · transition 4.6 · pages 44.1 · close-session 9.4 · mobile 29.5 · reduced-motion 5.8</sub>

---
Next: view the sheets, then write `notes.md` beside this report using references/teardown-protocol.md (steal-list, component inventory, motion signature).
