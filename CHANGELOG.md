# Changelog

All notable changes to **BudgetAtlas** are documented in this file.

## [1.4.0] — 2027-01-01
### Changed
- **Performance & Thermal Overhaul:** Added demand-driven WebGL idle pause/resume, capped device pixel ratio (`1.15` mobile / `1.5` desktop), disabled mobile `backdrop-filter`, compressed Earth textures (`earth-blue-marble-mobile.jpg`, JPEG bump/water maps), switched country borders to `world-atlas/countries-110m.json`, and lazy-loaded secondary drawers/modals.
- **Self-Hosted City Photography (60/60):** Bundled optimized local hero & thumbnail images under `public/cities/` to eliminate external rate limits and broken thumbnails.
- **UX, Layout & Accessibility Polish:** Added LIFO `Escape` dialog stacking, keyboard-accessible Browse List drawer, shared `TierSwitcher`, accent-insensitive search, unified proportional comparison bars, Undo toasts for itinerary edits, `localStorage` sanitization, zero-overlap responsive HUD (`360px`–`1440px`), and Netlify badge clearance on both desktop camera controls and mobile dock.

## [1.3.0] — 2026-12-31
### Changed
- **Physical HD 3D Atlas:** Upgraded the 3D globe from dark night lights to high-definition **NASA Blue Marble** terrain & ocean bathymetry (`earth-blue-marble.jpg`), real specular ocean water reflection (`earth-water.png`), sculpted 3D mountain relief (`earth-topology.png`, `bumpScale: 16`), camera-tracking oblique directional sunlight, and sharper **Natural Earth 50m** country coastlines (`world-atlas/countries-50m.json`).
- **Translucent Filter & Heatmap Overlays:** Tuned country overlay opacities so mountain topography and coastlines stay visible under active Trip Match, Cost Heatmap, and Macro-Zone highlights.
- **Documentation:** Added `PRODUCT.md` and `.impeccable/config.json` via Impeccable project initialization.

## [1.2.0] — 2026-12-31
### Added
- **Verified City Photos (60/60):** Added real Wikimedia Commons photographs (`src/data/cityImages.ts`) and reusable `CityPhoto` component with smooth shimmer loading, gradient scrim, attribution link, and graceful fallback.
- **Visual UI Upgrade:**
  - Compact hero city photo header inside the City Detail Drawer with overlaid badges, title, and coordinates.
  - Mini city thumbnails inside Spotlight Search results, Compare Cities cards, and My Trip multi-stop itinerary cards.
  - Refined glassmorphism surfaces, hairline highlights, and budget pill polish.

## [1.1.0] — 2026-12-31
### Added
- **60 Verified Global Destinations:** Expanded from 35 to 60 destinations across all 8 macro-zones with 2026 Budget Your Trip, Numbeo, and official portal benchmarks.
- **Zoom-Aware & Collision-Aware Pin Visibility:** Secondary cities automatically hide on global view when screen space is tight and bloom smoothly when zooming in, filtering narrowly, or searching; added interactive *"Zoom in for +N more"* discovery pill.
- **Private Dev-Only Admin Mode:** Gated the Add City Studio behind `IS_ADMIN_ENABLED` (local dev only, hidden and lazy-excluded in public production builds).
- **Mobile Spacing & Anti-Indexing:** Raised mobile dock & sheet padding above host badges/iOS safe area; added 3-layer search engine `noindex` configuration (`robots.txt`, meta tags, `X-Robots-Tag`).

## [1.0.0] — 2026-12-31
### Added
- Initial release of **BudgetAtlas**: interactive 3D Dark Space & Night Lights globe, dynamic country/zone coloring (`Trip Match`, `Cost Heatmap`, `Macro-Zones`), proportional cost calculator (`Budget` / `Comfort` / `Luxury`, `EUR`/`USD`/`GBP`), bilingual `IT` / `EN` interface, Zone & City Comparison Studio, Multi-Stop Trip Planner with 3D flight arcs, and Data Sources & Methodology modal.
