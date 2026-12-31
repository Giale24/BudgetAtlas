# BudgetAtlas — 3D Interactive Travel Cost Atlas

An interactive 3D travel-cost globe web app featuring **60 world capitals & iconic destinations** across 8 macro-zones, with verified 2026 travel benchmarks, zoom-aware pin decluttering, dynamic zone highlighting on the 3D globe, proportional stay-length budget calculators, and bilingual **IT / EN** support.

## Features

- **3D Interactive Globe (`globe.gl` + `Three.js`)**: NASA night-lights Earth texture, local Natural Earth 110m country polygons, animated camera flights, pulsing city beacons, and 3D multi-stop flight arcs.
- **Dynamic Zone & Country Coloring**:
  - **Trip Match**: lights up countries and macro-zones on the 3D globe that fit your active filters (budget, duration, zone, capitals/iconic, vibes).
  - **Cost Heatmap**: colors countries from emerald (budget-friendly) to coral (premium).
  - **Macro-Zones**: highlights the 8 world macro-regions.
- **Proportional Cost Calculator**: 3 travel tiers (`Budget` / `Comfort` / `Luxury`), `EUR` / `USD` / `GBP` switcher, and a stay-length slider initialized to each city's recommended ideal days.
- **Verified Benchmarks & Sources**: every built-in city includes clickable benchmark links (**Budget Your Trip**, **Numbeo**, and official tourism/museum portals) plus a full Sources & Methodology modal.
- **Zone & City Comparison Studio**: compare 2 macro-zones head-to-head or up to 3 destinations side-by-side.
- **Scalable Architecture & Private Admin Studio**: modular per-continent data files in `src/data/regions/` + private local-only **Add City** studio (enabled in `npm run dev` / `VITE_ENABLE_ADMIN=true` and completely hidden in production builds).

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy

Ready for zero-config static hosting on **Vercel**, **Cloudflare Pages**, or **Netlify**:
- **Build command:** `npm run build`
- **Output directory:** `dist`
