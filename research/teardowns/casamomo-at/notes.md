# Teardown notes — Casa Momo (Lucas Roßmann, HM + DEV Oct 2026)

> Source: research/teardowns/casamomo-at/report.md + sheets/desktop-1.

**Essence (why it wins):** boutique apartments told with warmth and almost no UI: a split wordmark over a home
video, one long statement that lights up word by word as you scroll, and a host who introduces himself.

## Composition & typography
- Dark olive `#0d1000` (39%) with cream `#fdefc9` type; units in an offset two-column grid (right column drops
  lower). Lay Grotesk (display, light) + EL PACRE serif (wordmark) + Inter.
- Hero: wordmark split — "CASA" top-left, "MOMO" bottom-right (12.5vw) — framing the video between them.
- Statement set in a **stepped staircase** (each line indented further right), 48px light grotesk.

## Motion signature
- Lenis; words of the statement go from 25% to 100% opacity as the paragraph scrolls (scrub text); slow custom eases
  `cubic-bezier(.66,0,0,1)`; 12px dot cursor. Header stays. Supports reduced motion.

## Components (quality 1–5)
| Slot | What / how | Q |
|---|---|---|
| hero | split wordmark corners over video | 4 |
| statement | scrub-lit words, staircase indent | 5 |
| units index | offset 2-col grid, each photo + name + tiny chips (m² · guests · parking) | 4 |
| host intro | "Hi, I'm Moritz" giant text + portrait + short first-person story | 5 |

## Craft & cost
- 10.2MB (6MB video); Framer site; reduced-motion handled.

## Steal list — technique · why · our transformation
1. **Scrub-lit statement** · makes the reader *do* the reading, one idea at a time · ours: the About statement
   ("A Nairobi desk, not a booking portal…") lights word-by-word from faint brown to ink, with the key phrases
   lighting in **sunset orange** — set in Cinzel, stepped indent like a journal entry. Static and fully readable
   under reduced motion / no JS.
2. **Fact chips on each unit** · scannable facts beat prose · ours: every package card carries 3 chips —
   `N days` · `max 7 per 4x4` · `park fees in` — from real package data.
3. **Host introduction** · trust through a face · ours: NOT invented — only if the client supplies a named guide/
   founder photo and consent. Placeholder: none (we don't fabricate a host).

## Avoid
- Dark-everywhere (our brand climate is cream); 6MB video; dot cursor.
