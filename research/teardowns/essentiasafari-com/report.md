# Teardown — Essentia | Tanzania Safari

https://www.essentiasafari.com/ · captured 2026-12-01 · chrome · 203s

> **View these first (images):**
> - `sheets/desktop-1.jpg`
> - `sheets/desktop-2.jpg`
> - `sheets/intro.jpg`
> - `sheets/hover.jpg`
> - `sheets/mobile-1.jpg`
> - `sheets/mobile-2.jpg`
> Raw frames: `desktop/`, `mobile/`, `intro/`, `hover/`, `components/`, `transition/`, `pages/`. Session video: `video/session.webm`. All data: `teardown.json`.

## Snapshot

| | |
|---|---|
| Stack (runtime) | GSAP, Lenis, Flickity, React |
| Stack (bundle signatures) | GSAP ScrollTrigger, GSAP SplitText |
| Fonts (share of text) | Inter · Archivo Black · Arial |
| Rendered palette | #e5ddcb 54% · #937e69 10% · #785d44 9% · #d2b28c 8% · #593c26 7% · #2f2018 4% · #7da1ce 3% · #adc3db 3% |
| Color rhythm (per screen) | dark → light → light → light → light → light → mid → mid → light → light → light → color → light → light → light |
| Hero | giant-type (media 0%, largest type 249px = 17.3vw) |
| Page length | 12.3 viewports, 5 top-level sections |
| Smooth scroll | Lenis |
| Custom cursor | no |
| Intro / preloader | intro sequence detected; settles after the burst (>7s) — long intro or continuous motion (similarity to settled: 0.5 0.55 0.53 0.53 0.53 0.61) — sheets/intro.jpg |
| Page transition | not captured |
| Auto-motion at rest | 2 moving nodes; roots: div.slider-item.slider-item-3, div.slider-item.slider-item-4 |
| Weight | 22.0 MB over 92 requests (JS 173 KB, img 5.4 MB, media 18.9 MB, font 189 KB) |
| Reduced motion | CSS has prefers-reduced-motion; running animations under reduce: 0; screenshot desktop/reduced-motion.jpg |

## Typography

| family | size | weight | line-height | tracking | case | chars | tags | sample |
|---|---|---|---|---|---|---|---|---|
| Inter | 13px | 300 | 16.2px | normal | none | 2886 | p,h1 | Leave a lasting imprint on your journey as you immerse yours |
| Inter | 18px | 300 | 18px | normal | none | 1121 | h1 | We went on 5 days of safari, visited the Serengeti and the c |
| Inter | 18px | 500 | 22.5px | normal | none | 332 | h1,a | Cultural Heritage |
| Inter | 18px | 300 | normal | normal | none | 131 | p,h1 | Satisfied Clients |
| Arial | 18px | 300 | normal | normal | none | 100 | h1 | Learn More |
| Archivo Black | 101px | 600 | 90.72px | normal | uppercase | 60 | span | EXPLORE |
| Archivo Black | 58px | 600 | 43.2px | normal | uppercase | 19 | h1 | Classic |
| Archivo Black | 58px | 600 | 51.84px | normal | uppercase | 15 | h1 | ESSENTIA SAFARI |
| Archivo Black | 115px | 600 | 86.4px | normal | uppercase | 11 | h1 | 2k+ |
| Archivo Black | 249px | 600 | 179.366px | normal | uppercase | 8 | div | ESSENTIA |
| Inter | 14px | 400 | 14.4px | normal | uppercase | 7 | h1 | Enquire |

Type scale (desktop px): 13 · 14 · 18 · 58 · 101 · 115  
Type scale (mobile px): 12 · 13 · 16 · 31 · 41 · 62 · 82
Fluid type: 0 clamp() · 82 vw font-size declarations
@font-face: TanPearl, new, Font Awesome 6 Brands, Font Awesome 6 Free, Font Awesome 5 Brands, Font Awesome 5 Free, FontAwesome, Inter, Poppins
Loaded faces: Font Awesome 6 Free 900 normal, Inter 100 900 normal, Archivo Black 400 normal

Headings:
- h1 58px Archivo Black 600 uppercase — "ESSENTIA SAFARI"
- h1 14px Inter 400 uppercase — "Enquire"
- h1 249px Archivo Black 600 uppercase — "ESSENTIA"
- h1 18px Inter 300  — "Tanzania's leading tailor made safari company"
- h1 58px Archivo Black 600 uppercase — "ESSENTIA SAFARI"
- h1 18px Inter 500  — "Cultural Heritage"
- h1 18px Inter 500  — "Sustainable Travel"
- h1 18px Inter 500  — "Welcome to Essentia Safari Company, where we curate life-changing journeys through Tanzani"
- h1 18px Inter 500  — "Community Impact"
- h1 115px Archivo Black 600 uppercase — "3+"
- h1 115px Archivo Black 600 uppercase — "2k+"
- h1 115px Archivo Black 600 uppercase — "20+"

## Color

- Text colors (by chars): #4b3621 (2512), #ece5d5 (2159), #ebe5d6 (19)
- Declared backgrounds (by area): #ece5d5, #4b3621, #181919, #a76449, #503020, #efdfcf
- Design tokens in CSS vars: `--fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands"`, `--fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free"`, `--fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free"`

## Layout & spacing

- Section paddings (px, count): 90×10, 72×2, 45×1, 135×1, 315×1
- Horizontal paddings: 72×8, 14×1, 36×1, 144×1, 432×1; gaps: 18×16, 7×14, 9×11, 23×11, 45×6, 36×5, 14×4, 29×4
- Max-widths: —; grids: —; text left edges: 72px, 124px, 20px, 148px, 196px, 252px
- Breakpoints: 768px(4)
- Radii: 50px×10, 100px×8, 25px×7, 999px×5, 20px×5, 15px×5, 100%×4, 50%×1; shadows: 0

| # | section | top | height | bg | cols | media | sticky | heading |
|---|---|---|---|---|---|---|---|---|
| 0 | div.loading-linebox | 417 | 0.07vh | — | 0 | — |  | ESSENTIA SAFARI |
| 1 | div.navigation-bar | 0 | 0.06vh | — | 1 | 2img |  | Enquire |
| 2 | div.navigation-menu | 0 | 1vh | — | 1 | — |  |  |
| 3 | div.fixed-position | 0 | 1vh | — | 0 | — |  | ESSENTIA |
| 4 | div.relative-position | 900 | 11.31vh | #ece5d5 | 1 | 11img 1vid | yes | Tanzania's leading tailor made safari company |

## Motion

- CSS transitions: `0.25s ease`×41 (all,background-color); `0.5s ease`×21 (all); `0.75s cubic-bezier(0.19, 1, 0.22, 1)`×10 (transform)
- Easing curves in CSS: `cubic-bezier(.4,0,.6,1)`×8, `cubic-bezier(.19,1,.22,1)`×2
- @keyframes: fa-beat, fa-fade, fa-beat-fade, fa-flip, fa-spin
- Modern CSS: view-transitions no · scroll-driven animations no · container queries no
- Scroll reveals: 0/15 screens had elements at opacity 0 on arrival (reveal-on-scroll)
- Sticky elements: div.stickyMask, div.five-sticky; pinned screens: 0

## Interaction

- [button] "Next": no computed change (may be canvas/JS driven — check images) · MAGNETIC
- [button] "Learn More": backgroundColor: rgb(75, 54, 33) → rgb(24, 25, 25)
- [media-card] "button.navigation-logobox": backgroundColor: rgb(75, 54, 33) → rgb(24, 25, 25)
- [media-card] "Enquire": backgroundColor: rgb(75, 54, 33) → rgb(24, 25, 25)
- [link] "img.navigation-contact-button-image": no computed change (may be canvas/JS driven — check images)
- [link] "div.navigation-left-button": no computed change (may be canvas/JS driven — check images)

## Chrome: header, nav, footer, CTAs

- Header: div.navigation-bar, fixed, 58px, bg transparent; logo right; toggle: a.menu.example5
- Nav items: 
- CTA "Enquire": bg #4b3621 / #ece5d5, radius 999px, pad 0px 14.4px, 13.3333px 400 none Arial
- CTA "Learn More": bg #4b3621 / #ece5d5, radius 50px, pad 6.75px 14.4px, 13.3333px 400 none Arial

## Effects & media inventory

- backdrop-filter 13 · blend modes {} · filter 1 · clip-path 18 · masks 1 · text-stroke 0 · gradient text 0 · 3D transforms 0 · scroll-snap 0
- Images 13 (served as {"webp":56,"svg+xml":4}, lazy 0) · inline SVG 12 · iframes —
- Video 0x0 nulls autoplay loop muted — https://www.essentiasafari.com/video/safarivideo.mp4
- fixed: div.loading-linebox 576x65 pe:none z:4
- fixed: div.navigation-bar 1440x58 pe:auto z:100
- fixed: div.navigation-menu 1440x900 pe:none z:10
- fixed: div.fixed-position 1440x900 pe:auto z:1

## Mobile

- Horizontal overflow: none · menu toggle: found · 18 frames
- Headings: h1 31px, h1 12px, h1 66px, h1 13px, h1 31px, h1 16px, h1 16px, h1 16px

## Accessibility & quality signals

- lang=en · h1×88 · skip link no · imgs missing alt 0/13 · unnamed controls 0 · landmarks {"header":false,"nav":false,"main":false,"footer":false}
- :focus-visible styles no · prefers-color-scheme no · ::selection default
- Meta: title "Essentia | Tanzania Safari" · description yes · og:image no · theme-color — · generator —
- JS errors: Unexpected token '<' | setIsScrolling is not defined | setIsScrolling is not defined

<sub>timings (s): intro-shot 4.1000000000000005 · load 3.3 · intro-sheet 2.6 · intro-analysis 4.2 · auto-anim 2.1 · filmstrip 29.5 · desktop-sheet 5.1 · rendered-palette 3.8 · hovers 22.2 · hover-sheet 1.8 · components 1 · pages 3.4 · close-session 54.2 · mobile 44.5 · reduced-motion 9</sub>

---
Next: view the sheets, then write `notes.md` beside this report using references/teardown-protocol.md (steal-list, component inventory, motion signature).
