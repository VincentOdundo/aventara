# Teardown notes — Tengile MalaMala Collection (DashDigital, SOTD Oct 2026, Dev 7.48)

> Source: research/teardowns/tengilemalamala-com/report.md + sheets (desktop-1/2).

**Essence (why it wins):** a safari lodge site that behaves like a printed coffee-table book — thin serif
statements, tiny uppercase labels, and photographs placed off-grid at different sizes so the page breathes like a
layout, not a template.

## Composition & grid
- 12 cols, 16px gap, text left edges at 16px and 136px; max-width 83%. Section padding mostly 80–160px.
- Habit: **label left, statement right** — a 14px uppercase Inter label hangs at the left edge while a 32–48px
  light serif paragraph sits in the right half. Photos are scattered asymmetrically (big/small, offset vertically),
  sometimes overlapping section boundaries. One "constellation": 8 small frames floating around a centred title.

## Typography
- PP Fragment (light serif, weight 220–310) for display + statements; Inter 14/16 for UI and labels.
- Scale 14 · 16 · 18 · 20 · 32 · 40 · 48 · 120. h1 120px uppercase, tracking −2.4px, split over two lines with
  the second line indented (UNMATCHED / ABUNDANCE).
- The "wow" is restraint: very light weights at large sizes, generous leading, olive-green body text.

## Color & texture
- Cream `#f6f2ea` 41% + olive `#5c6e21` / bark `#373f1d`. Rhythm: mid (video) → light ×12 → mid (closing photo).
- No grain; photography carries all texture. Footer is a full olive colour flood.

## Motion signature
- `1.6s cubic-bezier(.19,1,.22,1)` (slow expo-out) on transform/filter ×36; `0.4s` same curve for UI; `0.3s ease` colors.
- All 15 screens reveal on scroll; parallax root on media; 120s linear image marquee.
- Header hides on scroll down, gains cream background on return. SPA page transition overlay ("unveil").

## Interaction inventory
- Cursor: text label follows pointer over the hero video ("Play Video").
- Hovers: nav colour shift only; cards mostly covered (couldn't test). Lottie used for small icons.

## Components by slot (quality 1–5)
| Slot | What / how | Anatomy | Q |
|---|---|---|---|
| preloader | long intro burst (>7s to settle) | — | 3 |
| header | 34px transparent, logo centred, "Menu" left / "Enquire" right, hides on scroll | 1440×34, 14px Inter | 4 |
| menu overlay | full-screen drawer, 40px serif links | 403×232 nav block | 4 |
| hero | 10s muted loop video, giant two-line light serif | 120px/108px | 4 |
| text reveals | slow fade/transform 1.6s | — | 4 |
| gallery | off-grid scattered frames + constellation | — | 5 |
| quote | big serif pull-quote with small attribution | 32px | 4 |
| footer | closing full-bleed photo with "Plan trip" copy, then olive flood with 5 link columns | 1440×502 | 4 |

## Craft & cost
- 9.5MB / 287 requests (4.7MB video). No reduced-motion handling. Skip link yes, alt 44/44, landmarks complete.

## Steal list — technique · why · our transformation
1. **Label-left / statement-right editorial rows** · makes plain copy feel authored · ours: the label is a
   *field-note stamp* ("No. 03 · Masai Mara") in Montserrat caps, the statement in Cinzel, plus a hand-written Caveat
   margin note — the journal spine.
2. **Off-grid scattered photo layout** · feels curated, not templated · ours: frames pinned like prints in a
   notebook (slight rotation ±1.5°, tape-less), drift on scroll at different speeds (parallax by depth), only on desktop.
3. **Closing full-bleed photo with the planning CTA on it** · last impression = the place · ours: van-at-sunset
   frame with "Start your safari" and WhatsApp, directly above the existing footer.
4. **Slow expo-out tempo (1.2–1.6s)** for media, fast (0.3–0.4s) for UI — calm luxury feel without blocking reading.

## Avoid
- 9.5MB weight and autoplay 1080p video (our audience is on mobile data). Ignoring reduced motion. Very light serif
  at small sizes (contrast).
