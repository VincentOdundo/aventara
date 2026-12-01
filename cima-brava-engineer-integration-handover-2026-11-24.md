# CIMA BRAVA ADVENTURES SAFARIS — Engineer Handover
## Full TripAdvisor integration + site SEO updates
### Prepared 24 Nov 2026 for Vincent Odundo (owner) — give this whole file to the engineer

---

## PART A — WHERE THINGS STAND (24 Nov 2026)

**Business:** Cima Brava Adventures Safaris — Nairobi-based safari tour operator, City Market, Nairobi, Kenya.
Phone +254 112 346 049 · Email cimabravaadventures@gmail.com · Website https://cimabravasafaris.co.ke
Tagline: "Wild by Nature. Guided by Heart." 17 itineraries, 10 parks/reserves, max 7 guests per vehicle, free quotes within 24 hours.

**Google indexing — FIXED.** All 17 pages confirmed indexed live on 24 Nov (live URL Inspection). The earlier "16 not indexed" console summary was stale Pages-report data (last update 16 Nov). All 16 reindex requests submitted. **Indexed is not ranked** — money queries still sit on pages 6–8 ("lake nakuru safari packages" ~#74, "tsavo safari kenya" ~#77). The work below is about ranking, not indexing.

**TripAdvisor — LIVE, claimed, verified.** Listing https://www.tripadvisor.com/34838188 (locationId `34838188`), claimed as Owner, identity-verified 24 Nov. Management Center filled: About/description (730 chars), email, website, attraction type Safaris, visit length "More than 3 hours", City Market + Nairobi map pin, Open for business. 6 real photos LIVE on the public page (tusker + Kilimanjaro cover, lion, leopard, rhinos, giraffes, branded hero graphic). Description/phone still in moderation — TripAdvisor says up to 2 business days from 24 Nov. **0 reviews so far.** Phone saved as bare digits `112346049` (TripAdvisor's validator rejected every format with +254) — check how it displays once published; if it shows without a country code, raise it with TripAdvisor support.

**Other listings:** Google Business Profile optimised (22 Nov). Bing Places submitted, pending publish (ETA 7–12 days) WITH website backlink. SafariBookings submitted, parked on the owner confirming documents. Apple Business Connect deferred. Yelp impossible (Kenya not supported).

**Site stack:** Next.js (observed `_next/static` assets). Sitemap https://cimabravasafaris.co.ke/sitemap.xml lists 42 URLs, but Search Console only knows ~18 pages.

**Hard rules for everything below:** no fake reviews, testimonials, ratings or scarcity claims anywhere. No invented addresses, postcodes, hours or prices. Real information only. Do not buy links or use link schemes.

---

## PART B — TRIPADVISOR INTEGRATION (the code)

### B1. Review widget on the website (the main embed)

TripAdvisor generates the exact widget code per property. Generate it here: **TripAdvisor Management Center → Promo tools & awards → Website widgets**, or **https://www.tripadvisor.com/Widgets** — select the listing (locationId `34838188`), choose the **Review widget** (shows rating, latest reviews and a "Write a review" link), language `en_US`, 5 reviews.

The generated code follows this exact pattern — use the generated `uniq` value, do not invent one:

```html
<div id="TA_selfservepropXXX" class="TA_selfserveprop">
  <ul id="TA_links" class="TA_links">
    <li>
      <a target="_blank" rel="noopener" href="https://www.tripadvisor.com/">
        <img src="https://www.tripadvisor.com/img/cdsi/img2/branding/150_logo-11900-2.png" alt="TripAdvisor" />
      </a>
    </li>
  </ul>
</div>
<script async src="https://www.jscache.com/wejs?wtype=selfserveprop&uniq=XXX&locationId=34838188&lang=en_US&rating=true&nreviews=5&writereviewlink=true&popIdx=true&iswide=false&border=true&display_version=2" data-loadtrk onload="this.loadtrk=true"></script>
```

Replace `XXX` with the `uniq` from the generated code. **Do not put two of the same widget on one page.**

**Where to place it:**
- Homepage — below the hero / beside the testimonials section.
- Every itinerary page — below the itinerary, above the footer.
- Contact page — near the contact details.

**Next.js notes (this site is Next.js):** the widget script must load client-side. Use `next/script` with `strategy="lazyOnload"`, or a client component that injects the script on mount. Do not render it with `dangerouslySetInnerHTML` and expect the script to execute — it will not. Verify the widget renders on the live page (it shows the TripAdvisor logo + a link while there are 0 reviews; once reviews exist it shows the rating and review snippets). **Never hardcode a star rating or review count in HTML/CSS** — only what the widget itself returns.

### B2. Footer + contact links (plain HTML, no script needed)

Add TripAdvisor to the footer social row and the contact page, alongside the existing links:

```html
<a href="https://www.tripadvisor.com/34838188" target="_blank" rel="noopener">Find us on TripAdvisor</a>
<a href="https://www.instagram.com/cima_brava_adventures" target="_blank" rel="noopener">Instagram</a>
<a href="https://www.tiktok.com/@cima_brava_adventures" target="_blank" rel="noopener">TikTok</a>
<a href="https://wa.me/254112346049" target="_blank" rel="noopener">WhatsApp</a>
```

### B3. Review funnel (collect the reviews that make TripAdvisor rank the listing)

- Add a **"Review us on TripAdvisor"** link on the booking-confirmation / thank-you flow and in the post-trip follow-up message, pointing at the write-a-review page:
  `https://www.tripadvisor.com/UserReviewEdit-d34838188`
  (Engineer: verify this URL resolves to the review form for listing 34838188; if TripAdvisor has changed the pattern, use the "Write a review" link from the listing page itself.)
- Do not pre-fill, incentivise or fake any review. The ask goes only to real past guests.

### B4. What TripAdvisor does NOT do (so nobody wastes time on it)

- TripAdvisor sets its outbound website links to **nofollow** — the listing link does not pass ranking power directly. Its SEO value is referral traffic, brand/entity signals, consistent business details across a high-authority directory, and reviews that convert into real links later.
- The listing has **no price field and no social-media field** — itinerary prices ($180–$2,950) and Instagram/TikTok/WhatsApp live on the website only, which the listing links to.
- Bookable tours need a **separate Viator supplier account** (supplier.viator.com, property 34838188). That is a business decision for the owner, not part of this handover.

---

## PART C — SCHEMA.ORG JSON-LD (exact code — paste and fill the placeholders)

### C1. Homepage — Organization / TravelAgency (one block, in `<head>` or before `</body>`)

```json
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Cima Brava Adventures Safaris",
  "slogan": "Wild by Nature. Guided by Heart.",
  "url": "https://cimabravasafaris.co.ke",
  "telephone": "+254112346049",
  "email": "cimabravaadventures@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "City Market",
    "addressLocality": "Nairobi",
    "addressCountry": "KE"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": -1.28333, "longitude": 36.81667 },
  "sameAs": [
    "https://www.instagram.com/cima_brava_adventures",
    "https://www.tiktok.com/@cima_brava_adventures",
    "https://www.tripadvisor.com/34838188",
    "https://wa.me/254112346049",
    "INSERT_GOOGLE_BUSINESS_PROFILE_URL_HERE",
    "INSERT_BING_PLACES_URL_HERE"
  ]
}
```

Notes: `INSERT_GOOGLE_BUSINESS_PROFILE_URL_HERE` = the public Google Maps/Business Profile link (owner to supply; do not guess it). Same for Bing Places. Do not add a postcode — there is none verified. `telephone` uses the real number in E.164 form; the TripAdvisor display quirk (bare digits) does not apply here.

### C2. Every itinerary page — TouristTrip (adapt per page; example values shown)

```json
{
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "name": "3-Day Amboseli Budget Safari",
  "description": "USE THE PAGE'S OWN UNIQUE OPENING TEXT — do not copy this placeholder.",
  "url": "https://cimabravasafaris.co.ke/safari/3-day-amboseli-budget",
  "itinerary": {
    "@type": "ItemList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Day 1 — Nairobi to Amboseli" },
      { "@type": "ListItem", "position": 2, "name": "Day 2 — Full day in Amboseli National Park" },
      { "@type": "ListItem", "position": 3, "name": "Day 3 — Amboseli to Nairobi" }
    ]
  },
  "offers": {
    "@type": "Offer",
    "price": "382",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://cimabravasafaris.co.ke/safari/3-day-amboseli-budget"
  }
}
```

Use the real price per page from the rate card: 2-Day Mara $603 · 3-Day Mara $870 · 3-Day Amboseli $382 · 4-Day Mara & Nakuru $931 · 5-Day $1,116 · 6-Day $1,188 · 10-Day Kenya & Tanzania $1,947 · 12-Day up to $2,950 · Nairobi Half-Day $180. Write the day-by-day itinerary items from the page's real content.

### C3. FAQ sections — FAQPage (wherever the new FAQs appear)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is included in the safari price?",
      "acceptedAnswer": { "@type": "Answer", "text": "USE THE PAGE'S REAL INCLUSIONS — park fees, meals, transfers, vehicle type, max 7 guests." }
    }
  ]
}
```

Keep the existing valid BreadcrumbList. **Validate all schema in Google's Rich Results Test before deploying.**

---

## PART D — SITEMAP + INTERNAL LINKING

1. **Add `/safaris/nairobi` to sitemap.xml** — it is indexed by Google but missing from the sitemap. Then audit the sitemap against every live URL: the sitemap lists 42 URLs but Search Console only knows ~18 pages. Every live, canonical, 200-status, indexable URL belongs in the sitemap; remove any URL that 301s, 404s or is non-canonical.
2. **Every sitemap URL reachable from the homepage within 3 clicks** through normal HTML links (not only via the sitemap): homepage → /safaris and /destinations hubs → every itinerary and destination page.
3. **No orphan pages:** every page needs 2–3 inbound internal links with descriptive anchor text (not "click here").
4. **`/safari/` vs `/safaris/`:** both path structures exist (e.g. `/safari/3-day-amboseli-budget` and `/safaris/nairobi`). If any two URLs serve substantially the same content, consolidate: pick one canonical URL, 301 the other, update internal links and the sitemap. Report the decision explicitly.
5. **`lastmod` dates must reflect real last changes** — do not bulk-update lastmod without changing content.
6. After deploying, re-submit the sitemap in Search Console.

---

## PART E — CONTENT + RANKING WORK (the site updates that move positions 54–77)

### E1. Itinerary pages (target 900–1,300 words of unique content per page)
- Unique opening (150+ words) written for THIS itinerary: who it suits, what makes this route/season special. No shared boilerplate intros.
- Real day-by-day breakdown: each day its own heading, route, park, activities, accommodation level, meals.
- Exact inclusions/exclusions (park fees, meals, transfers, vehicle type — shared/private 4x4, max 7 guests), departure point (Nairobi), logistics.
- Pricing for both seasons, clearly presented per person (high/low season USD).
- 4–6 FAQs unique to that itinerary (pickup times, luggage, park fee changes, best months for that route) with answers.
- Real photography from that route/park, descriptive file names and alt text (e.g. `masai-mara-game-drive-lions.jpg`) — no repeated hero image across pages.
- Contextual internal links in the body copy: to each destination the itinerary visits, and to 2–3 related itineraries.

### E2. Destination pages (target 600–900 unique words per page)
- What the park/reserve is known for, wildlife highlights, best time to visit and why, how it fits a route (distances from Nairobi / between parks), what a day there looks like.
- Link to every itinerary that visits it.

### E3. Site-wide rules
- Measure text similarity between pages before and after. Pages must be substantially unique — if two pages read as the same page with names swapped, rewrite until they don't.
- `/contact` and `/kenya` must carry real, unique substance (full contact block, service areas, why-book content) — thin utility pages get declined too.
- Unique title tag, meta description and H1 per page — export the full list and check for duplicates.
- Verify per URL (all 42): HTTP 200, self-referencing canonical matching the sitemap URL exactly, no `noindex`, and the **rendered** HTML contains the full main content — the page must not depend on client-side JavaScript to reveal its primary text, prices or itinerary. If content is missing from rendered HTML, fix rendering (SSR/pre-render).
- No keyword stuffing, no AI-spun filler, no fake scarcity, no invented reviews/testimonials.
- Keep pages light (Core Web Vitals): compress images, no render-blocking bloat.

---

## PART F — VERIFICATION CHECKLIST (report back with proof)

1. TripAdvisor widget renders on homepage + itinerary + contact pages (screenshot or live URLs).
2. Footer/contact TripAdvisor link live.
3. All schema validates in Google's Rich Results Test (attach results).
4. Sitemap audit table: every live URL vs sitemap membership; `/safaris/nairobi` added.
5. Step A audit table for all 42 URLs (status, canonical, rendered-content check, title/meta/H1 uniqueness).
6. Per-page summary of content added/changed, with before/after word counts and similarity results.
7. The `/safari/` vs `/safaris/` consolidation decision, with any redirects listed.
8. Sitemap re-submitted in Search Console; date recorded.
9. Public TripAdvisor page re-checked after moderation (description + phone display).

**Do not:** buy backlinks, submit to link farms, mass-generate near-duplicate location pages, fake `lastmod` dates, or request indexing repeatedly before the content fix is live.

---

*Prepared from the live Google Search Console audit (22 Nov 2026), the verified 24 Nov indexing check (all 17 pages indexed), and the completed TripAdvisor listing work (24 Nov 2026). Companion workstream (Google Business Profile, Bing Places, SafariBookings, reviews) is handled separately by the business.*
