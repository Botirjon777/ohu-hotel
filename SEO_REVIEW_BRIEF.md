# SEO Review Brief — safirhotel.uz (Next.js)

## Context for you (Claude)

You are reviewing the codebase of **safirhotel.uz**, the website of **Safir Hotel**, a hotel located in **Fergana, Uzbekistan**. This is a Next.js project.

**Current SEO situation (from Google Search Console, 3-month data):**
- Ranks **#1.2** for brand searches like "safir hotel fergana" — good.
- Ranks **#25** for generic local searches like "hotels in fergana", "hotel fergana" — bad. These are the high-value searches that bring NEW customers, and the site is invisible (page 3, 0 clicks).
- Mid-tier terms close to page 1: "сапфир гостиница" (~8.3), "safirhotel" (~6.7).
- Audience is multilingual: queries come in **English, Russian (Cyrillic), and likely Uzbek**. Examples seen: "safir hotel fergana", "сапфир гостиница", "сафир гостиница фергана", "vip lounge fergana booking".

**The goal of this review:** improve rankings for generic/local search terms and capture multilingual traffic, without breaking the strong brand ranking. The realistic target is the local map pack + long-tail local queries, not outranking Booking.com on head terms.

---

## What I want you to do

Go through the codebase and produce a **prioritized, actionable report**. For each issue, give: the file/location, what's wrong, the concrete fix (with code where useful), and a priority (High / Medium / Low). Group quick wins separately. Don't just describe best practices in the abstract — point to actual code.

Check the areas below.

---

## 1. Rendering strategy (critical for SEO)

- Identify whether the project uses the **App Router** (`app/`) or **Pages Router** (`pages/`).
- Determine how each important page is rendered: Server Components / SSG / SSR / fully client-side (`"use client"`).
- **Flag any page where the main content (hotel name, location, room info, descriptions) is rendered only on the client** (e.g. fetched in `useEffect`, hidden behind client-side state, or rendered after hydration). Search engines may not see client-only content reliably. Recommend converting to server-rendered or statically generated.
- Check for content gated behind loading spinners, modals, or interactions that crawlers won't trigger.

## 2. Metadata & titles

- Verify every important page exports proper metadata.
  - App Router: `metadata` export or `generateMetadata`.
  - Pages Router: `next/head` with `<title>` and `<meta name="description">`.
- Check that **title tags include the key terms**: the word "Fergana"/"Фергана", "hotel"/"гостиница", and the brand. Homepage title should target the generic term, e.g. *"Safir Hotel — Hotel in Fergana, Uzbekistan | Гостиница в Фергане"*, not just *"Safir Hotel"*.
- Check meta descriptions exist, are unique per page, ~150–160 chars, and include location + a call to action.
- Flag duplicate titles/descriptions across pages.

## 3. Multilingual / i18n (high value here)

- Check whether the site serves content in **English, Russian, and Uzbek**. The search data shows demand in all three.
- If multilingual: verify proper i18n setup (Next.js `i18n` config or App Router locale segments) and that **`hreflang` tags** are present linking language versions.
- If single-language: recommend at minimum adding Russian content/landing pages, since a large share of local searches are in Cyrillic ("гостиница Фергана", "сапфир гостиница").
- Ensure each language version is independently crawlable with its own URL (not just a client-side language toggle that swaps text without changing the URL — that's invisible to Google).

## 4. Structured data (JSON-LD) — important for hotels

- Check for **`Hotel` / `LodgingBusiness` schema** (schema.org) as JSON-LD. This is one of the highest-leverage fixes for a hotel.
- It should include: name, address (`PostalAddress` with Fergana, Uzbekistan), geo coordinates, telephone, price range, star rating, amenities, and images.
- Check for `BreadcrumbList` schema and `Organization` schema.
- If aggregate reviews exist on-site, consider `AggregateRating`.
- Recommend exact JSON-LD blocks to add, with the real fields filled in as placeholders for me to complete.

## 5. Headings & on-page content

- Verify there is exactly **one `<h1>` per page**, and that the homepage `<h1>` includes location + category (e.g. "Hotel in Fergana"), not just the brand name styled as a logo.
- Check heading hierarchy (h1 → h2 → h3) is logical.
- Flag pages that are **thin on text content** — the homepage likely needs real, crawlable copy: rooms, prices, location, amenities, nearby attractions, written naturally with terms people search ("where to stay in Fergana", "hotel near Fergana airport", "гостиница в Фергане").
- Check that important text is real HTML text, not baked into images.

## 6. Images

- Verify use of `next/image` for optimization.
- Check **every meaningful image has a descriptive `alt`** including location/context (e.g. `alt="Deluxe room at Safir Hotel, Fergana"`), not empty or generic alts.
- Check image file sizes / formats (WebP/AVIF), lazy loading for below-the-fold images, and that the hero/LCP image is prioritized (`priority` prop).

## 7. URLs & internal linking

- Check URL structure is clean, lowercase, descriptive (e.g. `/rooms/deluxe`, `/ru/...`) — not query-string or ID-based.
- Verify internal links use `next/link` and that key pages (rooms, contact, location, booking) are linked from the homepage so they get crawled.
- Flag orphan pages (no internal links pointing to them).

## 8. Technical SEO files

- Check for a **`sitemap.xml`** (App Router `sitemap.ts` / `sitemap.js`, or a generated file) that includes all important URLs and language variants. Recommend creating one if missing.
- Check for **`robots.txt`** (App Router `robots.ts` or `public/robots.txt`) and that it doesn't accidentally block important pages; confirm it references the sitemap.
- Verify there are **canonical tags** on each page to avoid duplicate-content issues (especially across language/trailing-slash variants).
- Check for accidental `noindex` tags or `Disallow` rules on important routes.

## 9. Performance / Core Web Vitals

- Flag obvious performance issues affecting LCP/CLS/INP: huge unoptimized images, large client bundles, render-blocking resources, layout shift from images without dimensions, heavy third-party scripts.
- Check fonts are optimized (`next/font`) rather than render-blocking external font loads.
- Note anything that would hurt mobile performance specifically (most hotel searches are mobile).

## 10. Mobile & accessibility basics

- Confirm `viewport` meta is set and the layout is responsive.
- Basic accessibility wins that also help SEO: semantic HTML (`<main>`, `<nav>`, `<header>`, `<footer>`), descriptive link text (no "click here").

---

## Output format I want

1. **Executive summary** — top 5 highest-impact changes for this specific goal (ranking for generic + multilingual local searches).
2. **Quick wins** — changes doable in under an hour each.
3. **Detailed findings** — grouped by the sections above, each with file path, problem, fix (code where helpful), and priority.
4. **Suggested new files** — e.g. ready-to-paste `sitemap.ts`, `robots.ts`, JSON-LD `Hotel` schema component, with placeholders for real data.
5. **What NOT to touch** — anything currently working for the brand ranking that a change might jeopardize.

Be concrete and reference the actual code. Assume I can implement the fixes myself; give me what to change and where.
