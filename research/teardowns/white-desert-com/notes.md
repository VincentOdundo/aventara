# Teardown notes — White Desert (Malvah, SOTD Sep 2026, Dev 7.61)

> Source: research/teardowns/white-desert-com/report.md + sheets (desktop-1, page-itineraries-…).

**Essence (why it wins):** expedition travel sold with the confidence of a film — one enormous word over the
landscape, then trips presented as tall cinematic panels you open one at a time, each with its price in plain sight.

## Composition & grid
- Full-bleed media sections alternate with near-empty white type sections; hairline vertical column guides visible
  on white sections (a subtle grid texture). 23 viewports long, 14 pinned screens.

## Typography
- Oswald (condensed caps, 256px = 17.8vw) for the one giant word; Cardinal Classic (serif, often italic) for
  titles and quotes; Inter Tight for UI. Italic serif + condensed caps + small grotesk is the trio.

## Color & texture
- Ice blues `#a5b9c6`, `#8ca8b8`, white `#fcfdfd`, near-black; one hot accent: a vertical orange "How it works" tab
  fixed on the right edge. Hero word dissolves into mist (blur + white fade) as you scroll.

## Motion signature
- UI: `0.3s cubic-bezier(.5,1,.89,1)`; wipes `0.45s cubic-bezier(.76,0,.24,1)`; reveals 1.4s keyframes.
- Pinned horizontal "trips" strip (horizontal-scroll wrapper, sticky): tall panels; the active one widens to show
  title, dates and **price (US $)**, the others compress to slivers with blurred previews.
- "Our camps": pinned full-bleed section, title over photo, then a horizontal slide-in of ice textures with a
  camp card (name + coordinates).
- View Transitions API used for page changes (SPA).

## Interaction inventory
- 4px dot cursor. Founder quote with handwritten signature SVG. Coordinates as data (`[ 79° 46′ S ]`).

## Components by slot (quality 1–5)
| Slot | What / how | Q |
|---|---|---|
| hero | video + 17.8vw condensed word that dissolves into fog on scroll | 5 |
| trips index | pinned strip of tall panels; active panel expands with price | 5 |
| trip detail | chapters of full-bleed photos with big centred titles + sticky chapter bar at bottom | 5 |
| quote | italic serif founder quote + signature drawing | 4 |
| side tab CTA | fixed vertical orange "How it works" tab | 4 |
| camps | coordinates + horizontal reveal | 4 |

## Craft & cost
- 9.0MB / 290 requests (4.2MB video). No reduced-motion handling. Next.js + GSAP + Lenis + View Transitions.

## Steal list — technique · why · our transformation
1. **Expanding tall panels for trips** · turns a catalogue into a moment, price stays visible · ours: featured safaris
   as tall *field-photo* panels (our photos are tall!) that expand on hover/focus (desktop) and become a swipe strip on
   mobile — no pinning (keeps it fast and accessible), keyboard focus expands too.
2. **Coordinates as data** · makes places feel real and exact · ours: each park label carries real coordinates and
   altitude in the journal stamp ("1°29′S 35°08′E · 1,650 m" for the Mara) — honest, verifiable facts.
3. **Sticky chapter bar on trip detail** · orientation in a long itinerary · ours: a day-by-day progress rail on
   `/safari/[slug]` ("Day 1 · Nairobi → Mara") that highlights the day in view.
4. **Signature on the founder quote** · human proof · ours: Caveat script sign-off "— the Nairobi desk" under the
   About statement (no fake signature of a real person).

## Avoid
- 14 pinned screens and heavy video (jank + weight on mid-range phones); ignoring reduced motion; 4px cursor dot
  (adds nothing).
