import type { ZoneId, ZoneMeta } from '../types/atlas';

export const ZONES: ZoneMeta[] = [
  {
    id: 'western-europe',
    continent: 'europe',
    name: { it: 'Europa Occidentale & Nordica', en: 'Western & Northern Europe' },
    shortName: { it: 'Europa Ovest', en: 'West Europe' },
    description: {
      it: 'Capitali storiche, musei iconici, gastronomia d’eccellenza e paesaggi nordici mozzafiato.',
      en: 'Historic capitals, world-class museums, iconic gastronomy, and dramatic Nordic landscapes.',
    },
    color: '#38bdf8',
    camera: { lat: 48.5, lng: 6.0, altitude: 1.45 },
    countryIsoCodes: [
      'ITA', 'FRA', 'GBR', 'ESP', 'PRT', 'DEU', 'NLD', 'BEL', 'CHE', 'AUT',
      'IRL', 'ISL', 'NOR', 'SWE', 'FIN', 'DNK', 'LUX',
    ],
  },
  {
    id: 'eastern-med-europe',
    continent: 'europe',
    name: { it: 'Europa Centrale, Est & Mediterraneo', en: 'Central, Eastern & Med Europe' },
    shortName: { it: 'Europa Est & Med', en: 'East & Med Europe' },
    description: {
      it: 'Straordinario rapporto qualità-prezzo tra architettura imperiale, rovine classiche e ponti tra continenti.',
      en: 'Exceptional value blending imperial architecture, ancient ruins, and cross-continental culture.',
    },
    color: '#a78bfa',
    camera: { lat: 44.5, lng: 21.5, altitude: 1.5 },
    countryIsoCodes: [
      'CZE', 'GRC', 'TUR', 'HUN', 'POL', 'HRV', 'ROU', 'BGR', 'SRB', 'SVK',
      'SVN', 'ALB', 'BIH', 'MNE', 'MKD', 'EST', 'LVA', 'LTU', 'CYP', 'UKR', 'MDA',
    ],
  },
  {
    id: 'east-asia',
    continent: 'asia',
    name: { it: 'Asia Orientale', en: 'East Asia' },
    shortName: { it: 'Asia Est', en: 'East Asia' },
    description: {
      it: 'Metropoli futuristiche, templi millenari, treni proiettile e alcune delle cucine più raffinate del pianeta.',
      en: 'Futuristic megacities, ancient shrines, bullet trains, and some of the finest cuisine on Earth.',
    },
    color: '#f472b6',
    camera: { lat: 34.0, lng: 129.0, altitude: 1.6 },
    countryIsoCodes: ['JPN', 'KOR', 'TWN', 'CHN', 'MNG', 'PRK'],
  },
  {
    id: 'southeast-asia',
    continent: 'asia',
    name: { it: 'Sud-Est Asiatico', en: 'Southeast Asia' },
    shortName: { it: 'Sud-Est Asia', en: 'SE Asia' },
    description: {
      it: 'Paradiso per ogni budget: street food leggendario, templi dorati, isole tropicali e ospitalità calorosa.',
      en: 'High-value paradise of legendary street food, golden temples, tropical islands, and warm hospitality.',
    },
    color: '#34d399',
    camera: { lat: 8.5, lng: 108.0, altitude: 1.65 },
    countryIsoCodes: ['THA', 'VNM', 'IDN', 'SGP', 'MYS', 'PHL', 'KHM', 'LAO', 'MMR', 'BRN', 'TLS'],
  },
  {
    id: 'north-america',
    continent: 'americas',
    name: { it: 'Nord America', en: 'North America' },
    shortName: { it: 'Nord America', en: 'North America' },
    description: {
      it: 'Skyline iconici, capitali culturali multiculturali e grandi spazi naturali tra Stati Uniti, Canada e Messico.',
      en: 'Iconic skylines, vibrant multicultural hubs, and sweeping nature across the US, Canada, and Mexico.',
    },
    color: '#fb923c',
    camera: { lat: 37.0, lng: -95.0, altitude: 1.85 },
    countryIsoCodes: ['USA', 'CAN', 'MEX', 'GRL'],
  },
  {
    id: 'latin-america',
    continent: 'americas',
    name: { it: 'America Latina', en: 'Latin America' },
    shortName: { it: 'America Latina', en: 'Latin America' },
    description: {
      it: 'Energia travolgente tra Ande, spiagge oceaniche, città coloniali colorate e meraviglie precolombiane.',
      en: 'Electric energy spanning the Andes, golden beaches, colorful colonial gems, and ancient wonders.',
    },
    color: '#fbbf24',
    camera: { lat: -14.0, lng: -65.0, altitude: 1.85 },
    countryIsoCodes: [
      'BRA', 'ARG', 'PER', 'COL', 'CHL', 'ECU', 'BOL', 'URY', 'PRY', 'VEN',
      'CRI', 'PAN', 'GTM', 'CUB', 'DOM', 'JAM', 'HND', 'NIC', 'SLV', 'BLZ', 'GUY', 'SUR',
    ],
  },
  {
    id: 'middle-east-africa',
    continent: 'africa-middle-east',
    name: { it: 'Medio Oriente & Africa', en: 'Middle East & Africa' },
    shortName: { it: 'Medio Oriente & Africa', en: 'MENA & Africa' },
    description: {
      it: 'Contrasti spettacolari tra deserti millenari, medine profumate di spezie, grattacieli avveniristici e coste selvagge.',
      en: 'Dramatic contrasts of ancient deserts, spice-scented medinas, futuristic skylines, and wild coastlines.',
    },
    color: '#f59e0b',
    camera: { lat: 14.0, lng: 24.0, altitude: 2.0 },
    countryIsoCodes: [
      'MAR', 'EGY', 'ZAF', 'JOR', 'TZA', 'ARE', 'QAT', 'OMN', 'SAU', 'KEN',
      'NAM', 'BWA', 'TUN', 'DZA', 'ETH', 'SEN', 'GHA', 'NGA', 'MDG', 'UGA',
      'RWA', 'ZMB', 'ZWE', 'MOZ', 'ISR', 'LBN', 'KWT', 'BHR',
    ],
  },
  {
    id: 'oceania',
    continent: 'oceania',
    name: { it: 'Oceania', en: 'Oceania' },
    shortName: { it: 'Oceania', en: 'Oceania' },
    description: {
      it: 'Baie iconiche, cultura del caffè, fiordi alpini e avventure outdoor nell’emisfero australe.',
      en: 'Iconic harbours, vibrant café culture, alpine fjords, and pure outdoor adventure down under.',
    },
    color: '#2dd4bf',
    camera: { lat: -29.0, lng: 146.0, altitude: 1.85 },
    countryIsoCodes: ['AUS', 'NZL', 'FJI', 'PNG', 'NCL', 'VUT', 'SLB'],
  },
];

export const ZONE_MAP: Record<ZoneId, ZoneMeta> = ZONES.reduce(
  (acc, zone) => {
    acc[zone.id] = zone;
    return acc;
  },
  {} as Record<ZoneId, ZoneMeta>
);

export const COUNTRY_TO_ZONE: Record<string, ZoneId> = (() => {
  const map: Record<string, ZoneId> = {};
  for (const zone of ZONES) {
    for (const iso of zone.countryIsoCodes) {
      map[iso] = zone.id;
    }
  }
  return map;
})();
