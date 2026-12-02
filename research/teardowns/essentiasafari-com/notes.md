# Teardown notes — Essentia Safari (Dialedweb, HM Dec 2024) — replacement for dead Travel Next Level

> Source: research/teardowns/essentiasafari-com/report.md + sheets/desktop-1.

**Essence (why it wins):** a Tanzania safari operator with a warm paper-and-earth identity and one unforgettable
scroll moment: a paw-shaped mask that grows until a walking lion fills the screen.

## Composition & typography
- Beige paper ground `#e5ddcb` (54%) with grain; browns `#785d44`/`#593c26`; centred compositions.
- Archivo Black (heavy grotesk caps) for display: "ESSENTIA" at 249px = 17.3vw over a sunset-acacia hero; Inter text.

## Motion signature
- Lenis + GSAP ScrollTrigger + SplitText; `0.75s cubic-bezier(.19,1,.22,1)` transforms; sticky mask section
  (`div.stickyMask`) scrubbed by scroll; Flickity sliders with auto-motion.
- Supports `prefers-reduced-motion` (the only reference that does).

## Components (quality 1–5)
| Slot | What / how | Q |
|---|---|---|
| hero | giant heavy-caps wordmark over sunset photo | 4 |
| signature | sticky paw mask scales from a small shape to full-bleed lion photo, then copy overlays | 5 |
| stats | 3+ / 2K+ / 20+ big numerals | 3 |
| inspiration cards | tall rounded photo cards in a slider | 3 |
| reviews | 5.0 average + rating bars + review list | 4 |

## Craft & cost
- 22MB / 92 requests (18.9MB video!). Reduced-motion supported.

## Steal list — technique · why · our transformation
1. **Shape mask that grows to full-bleed on scroll** · one cinematic beat in an otherwise calm page · ours: a
   **rising sun** — a semicircle climbs from the horizon line and widens until the field photo fills the frame
   (sun = logo's sun + sunrise/sunset palette). CSS `clip-path: circle()` driven by a scroll variable; static under
   reduced motion; no pinning on mobile.
2. **Paper ground** · tactile, warm · ours: cream `#FDF6E3` with a faint topographic-contour mask (field map) on
   journal sections — not a photographic paper texture.
3. **Ratings as data** · ours: TripAdvisor link card already exists — keep honest (no invented averages).

## Avoid
- 22MB of video; Flickity auto-sliders; heavy caps display (our display is Cinzel).
