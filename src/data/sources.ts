import type { LocalizedText } from '../types/atlas';

export interface PrimarySourceMeta {
  id: string;
  name: string;
  url: string;
  category: LocalizedText;
  description: LocalizedText;
}

export const PRIMARY_SOURCES: PrimarySourceMeta[] = [
  {
    id: 'budgetyourtrip',
    name: 'Budget Your Trip',
    url: 'https://www.budgetyourtrip.com/',
    category: { it: 'Costi medi giornalieri', en: 'Daily Travel Cost Benchmarks' },
    description: {
      it: 'Database di spese reali segnalate dai viaggiatori per fascia Budget, Comfort (Mid-Range) e Lusso, suddivise tra alloggio (camera condivisa/media), pasti, trasporti locali e attrazioni.',
      en: 'Traveler-reported real daily trip spending across Budget, Comfort (Mid-Range), and Luxury tiers covering lodging, meals, local transit, and sightseeing.',
    },
  },
  {
    id: 'numbeo',
    name: 'Numbeo — Cost of Living',
    url: 'https://www.numbeo.com/cost-of-living/',
    category: { it: 'Ristorazione & Trasporti', en: 'Dining & Local Transit' },
    description: {
      it: 'Indice crowdsourced utilizzato come riscontro incrociato per prezzi medi di ristoranti economici/medi, street food e biglietti del trasporto pubblico urbano.',
      en: 'Crowdsourced cost-of-living index used to cross-check inexpensive/mid-range restaurant meal prices and local public transit fares.',
    },
  },
  {
    id: 'official-tourism',
    name: 'Official Tourism & Museum Portals',
    url: 'https://www.unwto.org/',
    category: { it: 'Biglietti & Attrazioni', en: 'Attractions & Tickets' },
    description: {
      it: 'Tariffe ufficiali di ingresso per monumenti e siti iconici (es. Parco del Colosseo, Louvre, Sagrada Família, Machu Picchu, Petra, Angkor Wat) consultate sui portali istituzionali.',
      en: 'Official admission tariffs for major landmarks and heritage sites (e.g. Colosseum, Louvre, Sagrada Família, Machu Picchu, Petra, Angkor Wat) from official portals.',
    },
  },
  {
    id: 'natural-earth-nasa',
    name: 'Natural Earth, NASA Blue Marble & Wikimedia',
    url: 'https://visibleearth.nasa.gov/collection/1484/blue-marble',
    category: { it: 'Cartografia 3D & Foto', en: '3D Cartography & Photos' },
    description: {
      it: 'Confini vettoriali Natural Earth 110m (world-atlas, ottimizzati per fluidità 3D su PC e mobile), texture fisica NASA Blue Marble con batimetria, rilievo topografico 3D, maschera speculare degli oceani e foto città da Wikimedia Commons.',
      en: 'Natural Earth 110m country polygons (world-atlas, optimized for smooth 3D rendering on desktop and mobile), NASA Blue Marble physical terrain & bathymetry, 3D elevation relief, specular ocean water mask, and Wikimedia Commons city photos.',
    },
  },
];

export const METHODOLOGY_NOTES: Record<'it' | 'en', string[]> = {
  it: [
    'I costi giornalieri di riferimento provengono dai benchmark in USD di Budget Your Trip (convertiti in EUR al tasso di riferimento 1 EUR ≈ 1,09 USD) e incrociati con Numbeo per pasti e mezzi pubblici.',
    'La stima comprende alloggio (quota per persona in camera doppia o ostello per Budget), pasti, trasporti urbani, ingressi ad attrazioni ed extra quotidiani. I voli intercontinentali o a lungo raggio sono esclusi.',
    'Il totale mostrato su ciascuna città è proporzionato ai giorni ideali consigliati per visitare tutte le attrazioni principali con un ritmo sostenibile, ed è liberamente modulabile tramite lo slider.',
    'I prezzi possono variare sensibilmente in base alla stagionalità (alta stagione, festività), alla prenotazione anticipata e alle oscillazioni valutarie (in particolare per mercati ad alta inflazione come Argentina e Turchia).',
  ],
  en: [
    'Baseline daily budgets are grounded in Budget Your Trip USD traveler benchmarks (normalized to EUR at 1 EUR ≈ 1.09 USD) and cross-checked with Numbeo for restaurant meals and public transit fares.',
    'Estimates cover on-ground spending per person: lodging (shared double room or hostel for Budget), meals, local transit, sightseeing admissions, and daily incidentals. Long-haul flights are excluded.',
    'Each destination total scales proportionally to its recommended ideal days needed to visit core highlights comfortably, and can be adjusted dynamically via the stay-length slider.',
    'Actual trip costs fluctuate with seasonality, advance booking, and currency volatility (especially in higher-inflation economies such as Argentina and Turkey).',
  ],
};
