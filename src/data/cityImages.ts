export interface CityPhotoMeta {
  url: string;
  thumbUrl: string;
  creditUrl: string;
}

/**
 * Self-hosted city photography (760px hero + 220px thumbnail) sourced from Wikimedia Commons.
 * Eliminates external Wikimedia 429 rate-limits and broken thumbnails.
 */
export const CITY_PHOTOS: Record<string, CityPhotoMeta> = {
  'rome': {
    url: '/cities/rome.jpg',
    thumbUrl: '/cities/thumb/rome.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Rome',
  },
  'paris': {
    url: '/cities/paris.jpg',
    thumbUrl: '/cities/thumb/paris.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Paris',
  },
  'london': {
    url: '/cities/london.jpg',
    thumbUrl: '/cities/thumb/london.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/London',
  },
  'lisbon': {
    url: '/cities/lisbon.jpg',
    thumbUrl: '/cities/thumb/lisbon.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Lisbon',
  },
  'barcelona': {
    url: '/cities/barcelona.jpg',
    thumbUrl: '/cities/thumb/barcelona.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Barcelona',
  },
  'amsterdam': {
    url: '/cities/amsterdam.jpg',
    thumbUrl: '/cities/thumb/amsterdam.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Amsterdam',
  },
  'reykjavik': {
    url: '/cities/reykjavik.jpg',
    thumbUrl: '/cities/thumb/reykjavik.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Reykjav%C3%ADk',
  },
  'prague': {
    url: '/cities/prague.jpg',
    thumbUrl: '/cities/thumb/prague.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Prague',
  },
  'athens': {
    url: '/cities/athens.jpg',
    thumbUrl: '/cities/thumb/athens.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Athens',
  },
  'istanbul': {
    url: '/cities/istanbul.jpg',
    thumbUrl: '/cities/thumb/istanbul.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Istanbul',
  },
  'florence': {
    url: '/cities/florence.jpg',
    thumbUrl: '/cities/thumb/florence.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Florence_Cathedral',
  },
  'venice': {
    url: '/cities/venice.jpg',
    thumbUrl: '/cities/thumb/venice.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Venice',
  },
  'vienna': {
    url: '/cities/vienna.jpg',
    thumbUrl: '/cities/thumb/vienna.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Vienna',
  },
  'porto': {
    url: '/cities/porto.jpg',
    thumbUrl: '/cities/thumb/porto.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Porto',
  },
  'seville': {
    url: '/cities/seville.jpg',
    thumbUrl: '/cities/thumb/seville.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Seville',
  },
  'edinburgh': {
    url: '/cities/edinburgh.jpg',
    thumbUrl: '/cities/thumb/edinburgh.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Edinburgh',
  },
  'copenhagen': {
    url: '/cities/copenhagen.jpg',
    thumbUrl: '/cities/thumb/copenhagen.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Copenhagen',
  },
  'budapest': {
    url: '/cities/budapest.jpg',
    thumbUrl: '/cities/thumb/budapest.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Budapest',
  },
  'dubrovnik': {
    url: '/cities/dubrovnik.jpg',
    thumbUrl: '/cities/thumb/dubrovnik.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Dubrovnik',
  },
  'krakow': {
    url: '/cities/krakow.jpg',
    thumbUrl: '/cities/thumb/krakow.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Krak%C3%B3w',
  },
  'tokyo': {
    url: '/cities/tokyo.jpg',
    thumbUrl: '/cities/thumb/tokyo.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Tokyo',
  },
  'kyoto': {
    url: '/cities/kyoto.jpg',
    thumbUrl: '/cities/thumb/kyoto.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Kyoto',
  },
  'seoul': {
    url: '/cities/seoul.jpg',
    thumbUrl: '/cities/thumb/seoul.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Seoul',
  },
  'taipei': {
    url: '/cities/taipei.jpg',
    thumbUrl: '/cities/thumb/taipei.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Taipei',
  },
  'bangkok': {
    url: '/cities/bangkok.jpg',
    thumbUrl: '/cities/thumb/bangkok.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Bangkok',
  },
  'hanoi': {
    url: '/cities/hanoi.jpg',
    thumbUrl: '/cities/thumb/hanoi.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Hanoi',
  },
  'bali': {
    url: '/cities/bali.jpg',
    thumbUrl: '/cities/thumb/bali.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Ubud',
  },
  'singapore': {
    url: '/cities/singapore.jpg',
    thumbUrl: '/cities/thumb/singapore.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Marina_Bay_Sands',
  },
  'siem-reap': {
    url: '/cities/siem-reap.jpg',
    thumbUrl: '/cities/thumb/siem-reap.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Angkor_Wat',
  },
  'osaka': {
    url: '/cities/osaka.jpg',
    thumbUrl: '/cities/thumb/osaka.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Osaka',
  },
  'hong-kong': {
    url: '/cities/hong-kong.jpg',
    thumbUrl: '/cities/thumb/hong-kong.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Hong_Kong',
  },
  'chiang-mai': {
    url: '/cities/chiang-mai.jpg',
    thumbUrl: '/cities/thumb/chiang-mai.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Chiang_Mai',
  },
  'hoi-an': {
    url: '/cities/hoi-an.jpg',
    thumbUrl: '/cities/thumb/hoi-an.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Japanese_Bridge',
  },
  'kuala-lumpur': {
    url: '/cities/kuala-lumpur.jpg',
    thumbUrl: '/cities/thumb/kuala-lumpur.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Kuala_Lumpur',
  },
  'luang-prabang': {
    url: '/cities/luang-prabang.jpg',
    thumbUrl: '/cities/thumb/luang-prabang.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Luang_Prabang',
  },
  'new-york': {
    url: '/cities/new-york.jpg',
    thumbUrl: '/cities/thumb/new-york.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/New_York_City',
  },
  'toronto': {
    url: '/cities/toronto.jpg',
    thumbUrl: '/cities/thumb/toronto.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Toronto',
  },
  'mexico-city': {
    url: '/cities/mexico-city.jpg',
    thumbUrl: '/cities/thumb/mexico-city.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Mexico_City',
  },
  'rio-de-janeiro': {
    url: '/cities/rio-de-janeiro.jpg',
    thumbUrl: '/cities/thumb/rio-de-janeiro.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Rio_de_Janeiro',
  },
  'buenos-aires': {
    url: '/cities/buenos-aires.jpg',
    thumbUrl: '/cities/thumb/buenos-aires.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Buenos_Aires',
  },
  'cusco': {
    url: '/cities/cusco.jpg',
    thumbUrl: '/cities/thumb/cusco.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Machu_Picchu',
  },
  'cartagena': {
    url: '/cities/cartagena.jpg',
    thumbUrl: '/cities/thumb/cartagena.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Cartagena%2C_Colombia',
  },
  'san-francisco': {
    url: '/cities/san-francisco.jpg',
    thumbUrl: '/cities/thumb/san-francisco.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/San_Francisco',
  },
  'montreal': {
    url: '/cities/montreal.jpg',
    thumbUrl: '/cities/thumb/montreal.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Montreal',
  },
  'oaxaca': {
    url: '/cities/oaxaca.jpg',
    thumbUrl: '/cities/thumb/oaxaca.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Oaxaca_City',
  },
  'medellin': {
    url: '/cities/medellin.jpg',
    thumbUrl: '/cities/thumb/medellin.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Medell%C3%ADn',
  },
  'santiago': {
    url: '/cities/santiago.jpg',
    thumbUrl: '/cities/thumb/santiago.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Santiago',
  },
  'marrakech': {
    url: '/cities/marrakech.jpg',
    thumbUrl: '/cities/thumb/marrakech.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Marrakesh',
  },
  'cairo': {
    url: '/cities/cairo.jpg',
    thumbUrl: '/cities/thumb/cairo.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza',
  },
  'cape-town': {
    url: '/cities/cape-town.jpg',
    thumbUrl: '/cities/thumb/cape-town.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Cape_Town',
  },
  'petra': {
    url: '/cities/petra.jpg',
    thumbUrl: '/cities/thumb/petra.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Petra',
  },
  'dubai': {
    url: '/cities/dubai.jpg',
    thumbUrl: '/cities/thumb/dubai.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Dubai',
  },
  'zanzibar': {
    url: '/cities/zanzibar.jpg',
    thumbUrl: '/cities/thumb/zanzibar.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Stone_Town',
  },
  'muscat': {
    url: '/cities/muscat.jpg',
    thumbUrl: '/cities/thumb/muscat.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Muscat',
  },
  'nairobi': {
    url: '/cities/nairobi.jpg',
    thumbUrl: '/cities/thumb/nairobi.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Nairobi',
  },
  'sydney': {
    url: '/cities/sydney.jpg',
    thumbUrl: '/cities/thumb/sydney.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Sydney_Opera_House',
  },
  'melbourne': {
    url: '/cities/melbourne.jpg',
    thumbUrl: '/cities/thumb/melbourne.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Melbourne',
  },
  'queenstown': {
    url: '/cities/queenstown.jpg',
    thumbUrl: '/cities/thumb/queenstown.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Queenstown%2C_New_Zealand',
  },
  'auckland': {
    url: '/cities/auckland.jpg',
    thumbUrl: '/cities/thumb/auckland.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Auckland',
  },
  'cairns': {
    url: '/cities/cairns.jpg',
    thumbUrl: '/cities/thumb/cairns.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Cairns',
  },
};
