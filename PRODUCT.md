# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Selected viewers (friends, peers, reviewers, or prospective collaborators) who receive a private link to inspect and try BudgetAtlas as a personal portfolio project, exploring it on either desktop or smartphone.
- **Secondary user (owner/maintainer):** The project creator curating the destination catalog, maintaining verified cost benchmarks, and publishing updates from a local development environment.

## Product Purpose

BudgetAtlas helps a visitor see at a glance which world regions and destinations fit their travel budget and ideal trip duration before deciding where to go, while demonstrating interactive product craftsmanship as a personal portfolio piece.

Success in the first two minutes means a visitor can spin or filter the 3D globe, immediately see matching countries and zones light up according to their trip idea, open a city to inspect its proportional cost breakdown for the ideal stay length (plus sights, food, culture, ideas, and sources), or compare macro-zones side-by-side without confusion on either PC or mobile.

## Positioning

Unlike static cost-of-living tables or text-heavy travel blogs, BudgetAtlas ties proportional, ideal-stay-length trip budgets directly to an interactive 3D world atlas that dynamically highlights matching countries and macro-zones as you filter, backed by transparent per-city benchmark citations.

## Operating Context

- Distributed privately by link on static hosting (Netlify, `budgetatlas.netlify.app`, auto-deployed from private GitHub repo `Giale24/BudgetAtlas`) and intentionally excluded from search engine indexing (`noindex`).
- Viewed on both desktop browsers and mobile phones (including browsers on iOS/Android where host badges and safe-area insets occupy the bottom edge).
- Maintained locally via `npm run dev` (where private admin tools are unlocked) and shipped via versioned Git commits and tags (`CHANGELOG.md`).

## Capabilities and Constraints

- **Interactive 3D Atlas & LOD:** 60 capitals and iconic destinations across 8 macro-zones; secondary destinations stay hidden when zoomed out or when space is tight and reveal progressively on zoom-in, narrow filters, or search.
- **Dynamic Zone Highlighting:** Globe supports three coloring modes — Trip Match (highlights countries/zones matching active filters), Cost Heatmap, and Macro-Zones.
- **Proportional Cost Model:** Three travel tiers (`Budget`, `Comfort`, `Luxury`), `EUR` / `USD` / `GBP` currency conversion (`1 EUR ≈ 1.09 USD ≈ 0.85 GBP`), 5-category daily breakdown (accommodation, food, local transit, sights & culture, extras), and a stay-length slider defaulted to each city's recommended `idealDays`. On-ground expenses only; long-haul flights are excluded.
- **Destination Guide & Comparison:** Per-city sights, local dishes, cultural etiquette/phrase, hidden gems, day trips, money-saving tips, verified source links, a Zone & City Comparison Studio, and a Multi-Stop Trip Planner with 3D flight arcs.
- **Bilingual Support:** Instant Italian (`IT`) and English (`EN`) switching across UI and all 60 destination profiles.
- **Private-Only Editing & Scalability:** Modular per-continent TypeScript datasets (`src/data/regions/`). The Add City studio is strictly restricted to local development (`IS_ADMIN_ENABLED`) and never exposed in public production builds.
- **Non-Indexed Static Delivery:** Zero backend required; all 3D globe textures (`public/textures/`) and country polygons (`world-atlas`) are bundled locally; 3-layer `noindex` (`index.html`, `public/robots.txt`, `public/_headers`, `vercel.json`).
- **Open / Undecided:** Accessibility compliance target and any future backend/shared-itinerary or flight-price integrations are undecided.

## Brand Commitments

- **Name:** BudgetAtlas (bilingual subtitle: *Atlante 3D dei Costi di Viaggio* / *3D Travel Cost Atlas*).
- **Voice:** Clear, editorial, transparent about data sources and assumptions, equally natural in Italian and English.
- **Binding visual constraint (from prior user brief):** High-definition Physical 3D Atlas (NASA Blue Marble land/sea contrast, ocean bathymetry, specular water reflections, and sculpted 3D mountain relief); compact real city photography in destination cards.

## Evidence on Hand

- **Verified 2026 cost benchmarks (60/60 cities):** Grounded in Budget Your Trip daily traveler averages, cross-checked against Numbeo restaurant/transit prices, and linked to official tourism/museum portals (`src/data/regions/europe.ts`, `asia.ts`, `americas.ts`, `africaMiddleEast.ts`, `oceania.ts`; global methodology in `src/data/sources.ts`).
- **Verified city photography (60/60 cities):** HTTP-200 checked Wikimedia Commons thumbnails with attribution links (`src/data/cityImages.ts`).
- **Local 3D cartography assets:** `public/textures/earth-blue-marble.jpg`, `public/textures/earth-blue-marble-mobile.jpg`, `public/textures/earth-topology.jpg`, `public/textures/earth-water.jpg`, and `world-atlas/countries-110m.json`.
- **Absences not to fabricate:** No live flight fares, no real-time FX API, no user testimonials, no press quotes, and no multi-user backend persistence.

## Product Principles

1. **Instant spatial clarity over clutter:** At a glance, users should understand where their budget takes them; secondary detail reveals progressively on zoom, search, or drill-down.
2. **Proportional, source-backed honesty:** Every cost figure ties transparently to ideal stay length, real travel benchmarks, and clickable external sources—never opaque guesses.
3. **Desktop and mobile parity:** Every core task (filtering zones, exploring cities, comparing regions, checking sources) works effortlessly on both large screens and touch phones.
4. **Private by link, scalable by code:** Keep the public deployment zero-maintenance, non-indexed, and read-only while making catalog expansion effortless locally.
