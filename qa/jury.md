# Jury self-assessment — 2026-12-02 (Upgrade pass)

Scored harshly against the five references (research/shortlist.md). Self-assessed — not a real jury.

| Criterion | Weight | Score | Why |
|---|---|---|---|
| Design | 40% | 8.2 | Coherent journal spine; one signature per page; brand palette/type respected. Held back by heroes on detail templates still being full-bleed covers, and Cinzel caps everywhere (little typographic contrast). |
| Usability | 30% | 8.6 | Prices visible in every signature, WhatsApp-first contact, retracting header, no scroll-jacking, reduced-motion + no-JS paths, 0 a11y errors on 11 routes. |
| Creativity | 20% | 7.6 | Rising-sun mask, route trace and price ledger are fresh for the category; expanding panels and scrub-lit text are known patterns (transformed). No 3D/WebGL by choice. |
| Content | 10% | 8.4 | Real field photography with literal captions; real prices; honest copy (no invented host, no fabricated wildlife video). |
| **Weighted** | | **8.22** | ≥ 8.0 ship bar met |

Developer categories (qa/report.md): every route 8.9–9.3, CLS 0.000, LCP 0.24–1.2s on local production,
no console errors, no too-similar page pair.

Component verify (qa/components/report.md): 6/8 PASS. Remaining two are reviewed false positives:
- `safari-panels` "clipped children": intentional — each closed spine's open-state block is `opacity:0` inside
  `overflow:hidden`; no visible content is cut (see sheets/components-states-1.jpg).
- `route-trace` "icon-text offset 15px": the heuristic pairs the first `<svg>` (map pin) with the first `<span>`
  (route dot / day number), not the pin's own label, which is flex-centred.

Next with more time/budget:
1. Home sunset loop generated (10 credits, design/asset-ledger.md). Kenya loop still needs ~12.5 credits (balance 0).
2. A real team/guide photo (with consent) for a "who you'll speak to" block — the one human-voice gap vs. Reverie/Casa Momo.
3. Done: destination detail now has a journal-page split hero (name, best time, trip count, from-price, pinned frame).
