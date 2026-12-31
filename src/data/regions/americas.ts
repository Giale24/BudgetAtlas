import type { City } from '../../types/atlas';

export const AMERICAS_CITIES: City[] = [
  {
    id: 'new-york',
    name: { it: 'New York', en: 'New York' },
    country: { it: 'Stati Uniti', en: 'United States' },
    countryIsoA3: 'USA',
    continent: 'americas',
    zoneId: 'north-america',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: 40.7128, lng: -74.0060 },
    idealDays: 6,
    minDays: 4,
    maxDays: 10,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno offrono clima mite e parchi splendidi; dicembre è magico ma caro e freddo.',
      en: 'Spring and early autumn bring mild weather and glowing parks; December is magical yet pricey and chilly.',
    },
    vibes: ['culture', 'architecture', 'food', 'nightlife'],
    tagline: {
      it: 'La metropoli che non dorme mai, tra skyline iconici, musei monumentali e cucine da tutto il mondo.',
      en: 'The city that never sleeps, uniting iconic skylines, world-class museums, and every global cuisine.',
    },
    overview: {
      it: 'Cinque distretti e centinaia di micro-mondi in una sola città: dai grattacieli di Midtown ai vicoli alberati del West Village, fino all’energia creativa di Brooklyn e ai mercati multietnici del Queens.',
      en: 'Five boroughs and hundreds of distinct micro-worlds in one metropolis—from Midtown skyscrapers and leafy West Village blocks to Brooklyn’s creative energy and Queens’ global food corridors.',
    },
    accentColor: '#fb923c',
    dailyCostsEur: {
      budget: { accommodation: 58, food: 32, transport: 9, activities: 13, extras: 8 },
      comfort: { accommodation: 195, food: 74, transport: 16, activities: 32, extras: 16 },
      luxury: { accommodation: 650, food: 205, transport: 45, activities: 70, extras: 40 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — New York City',
        url: 'https://www.budgetyourtrip.com/united-states-of-america/new-york-city',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $131 budget / $363 comfort / $1.101 lusso (1 € ≈ 1,09 $).',
          en: 'Real daily traveler averages: $131 budget / $363 mid-range / $1,101 luxury (1 EUR ≈ 1.09 USD).',
        },
      },
      {
        name: 'Numbeo — New York',
        url: 'https://www.numbeo.com/cost-of-living/in/New-York',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali: pasto economico ~$26,50, biglietto metro $2,90.',
          en: 'Local price benchmark: inexpensive meal ~$26.50, subway fare $2.90.',
        },
      },
      {
        name: 'NYC Tourism',
        url: 'https://www.nyctourism.com/',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di New York City per musei, eventi e quartieri.',
          en: 'Official New York City tourism board for museums, events, and boroughs.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Central Park & Metropolitan Museum of Art', en: 'Central Park & Metropolitan Museum of Art' },
        description: {
          it: 'Il polmone verde di Manhattan affiancato da una delle collezioni d’arte enciclopediche più vaste al mondo.',
          en: 'Manhattan’s iconic green lung paired with one of the world’s largest encyclopedic art collections.',
        },
        durationHours: 4.5,
        estimatedCostEur: 28,
        category: { it: 'Cultura & Natura', en: 'Culture & Nature' },
      },
      {
        name: { it: 'Ponte di Brooklyn & DUMBO', en: 'Brooklyn Bridge & DUMBO' },
        description: {
          it: 'Traversata pedonale storica sull’East River con vista impareggiabile su Lower Manhattan e i magazzini in mattoni di DUMBO.',
          en: 'Historic pedestrian crossing over the East River with sweeping Lower Manhattan views and DUMBO’s cobbled waterfront.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Summit One Vanderbilt o Top of the Rock', en: 'Summit One Vanderbilt or Top of the Rock' },
        description: {
          it: 'Osservatori panoramici spettacolari da cui ammirare l’Empire State Building e la griglia di Manhattan al tramonto.',
          en: 'Dramatic observation decks framing the Empire State Building and Manhattan’s skyline grid at sunset.',
        },
        durationHours: 2,
        estimatedCostEur: 42,
        category: { it: 'Panorama', en: 'Viewpoint' },
      },
      {
        name: { it: 'High Line, Chelsea Market & Greenwich Village', en: 'High Line, Chelsea Market & Greenwich Village' },
        description: {
          it: 'Parco sopraelevato su un’ex ferrovia urbana che conduce tra gallerie d’arte, food hall e brownstone storiche.',
          en: 'Elevated park atop a former rail viaduct leading into food halls, art galleries, and tree-lined brownstone streets.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Quartieri', en: 'Neighborhoods' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'New York Style Pizza Slice', en: 'New York Style Pizza Slice' },
        description: {
          it: 'Fetta grande, sottile e croccante con pomodoro vivace e mozzarella filante, da piegare a metà camminando.',
          en: 'Oversized, crisp-yet-foldable thin slice topped with tangy tomato sauce and low-moisture mozzarella.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Joe’s Pizza nel Greenwich Village o Scarr’s Pizza nel Lower East Side.',
          en: 'Joe’s Pizza in Greenwich Village or Scarr’s Pizza on the Lower East Side.',
        },
      },
      {
        dish: { it: 'Bagel con Lox e Cream Cheese', en: 'Bagel with Lox & Cream Cheese' },
        description: {
          it: 'Bagel bollito e cotto al forno farcito con formaggio cremoso, salmone affumicato, capperi e cipolla rossa.',
          en: 'Kettle-boiled, chewy bagel layered with schmear, silky smoked salmon, capers, and red onion.',
        },
        avgPriceEur: 14,
        whereToTry: {
          it: 'Russ & Daughters nel Lower East Side o Ess-a-Bagel a Midtown.',
          en: 'Russ & Daughters on the Lower East Side or Ess-a-Bagel in Midtown.',
        },
      },
      {
        dish: { it: 'Pastrami on Rye', en: 'Pastrami on Rye' },
        description: {
          it: 'Montagna di punta di petto bovino speziata e affumicata, servita calda su pane di segale con senape bruna.',
          en: 'Towering stack of peppery, hand-carved smoked brisket served warm on rye bread with deli mustard.',
        },
        avgPriceEur: 26,
        whereToTry: {
          it: 'Katz’s Delicatessen su Houston Street (porzione facilmente divisibile in due).',
          en: 'Katz’s Delicatessen on Houston Street (easily generous enough to split).',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città diretta, velocissima e profondamente cosmopolita, dove oltre 800 lingue convivono e ogni quartiere conserva identità, ritmi e tradizioni gastronomiche ben distinte.',
        en: 'Fast-paced, direct, and fiercely cosmopolitan—over 800 languages are spoken across neighborhoods that each guard their own rhythm and culinary heritage.',
      },
      customs: [
        {
          it: 'La mancia al ristorante è parte integrante dello stipendio: calcola il 18–22% sul conto prima delle tasse.',
          en: 'Tipping is built into service wages: budget 18–22% pre-tax at sit-down restaurants and $1–2 per drink at bars.',
        },
        {
          it: 'Sui marciapiedi e sulle scale mobili della metro tieni la destra se procedi piano e non fermarti mai bruscamente in mezzo.',
          en: 'Keep right on escalators and sidewalks, and step aside to the curb before checking your phone or map.',
        },
        {
          it: 'I prezzi esposti nei negozi e nei menu non includono la sales tax (circa 8,875%), aggiunta al momento del pagamento.',
          en: 'Menu and shelf prices exclude New York sales tax (roughly 8.875%), which is added at checkout.',
        },
      ],
      phrase: {
        local: 'How you doin’?',
        pronunciation: 'hau yu du-in',
        meaning: {
          it: 'Saluto informale tipicamente newyorkese ("Come va?"), spesso retorico e cordiale.',
          en: 'Classic casual New York greeting ("How are you doing?"), warm and often rhetorical.',
        },
      },
      localCurrency: 'USD ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Roosevelt Island Tramway: cabinovia panoramica compresa nel biglietto metro con vista spettacolare sull’East River.',
          en: 'Roosevelt Island Tramway: an aerial cable car included in a standard subway fare with dramatic East River views.',
        },
        {
          it: 'The Cloisters a Fort Tryon Park: sezione medievale del Met costruita con chiostri europei originali sopra l’Hudson.',
          en: 'The Met Cloisters in Fort Tryon Park: authentic European medieval cloisters overlooking the Hudson River.',
        },
        {
          it: 'Flushing (Queens): una delle Chinatown più autentiche e vivaci d’America, con food court sotterranee incredibili.',
          en: 'Flushing, Queens: one of North America’s most authentic Chinatowns, famed for underground regional food courts.',
        },
      ],
      dayTrips: [
        {
          it: 'Hudson Valley & Beacon (1h30 di treno Metro-North): natura lungo il fiume e il celebre museo d’arte contemporanea Dia Beacon.',
          en: 'Hudson Valley & Beacon (90 min via Metro-North): river scenery paired with the vast Dia Beacon contemporary art museum.',
        },
        {
          it: 'Coney Island & Brighton Beach (1h di metro): lungomare vintage, luna park storico e cucina est-europea sul mare.',
          en: 'Coney Island & Brighton Beach (1 hr by subway): retro boardwalk rides alongside vibrant Eastern European eateries.',
        },
      ],
      savingTips: [
        {
          it: 'Prendi lo Staten Island Ferry gratuito per ammirare da vicino la Statua della Libertà e lo skyline di Lower Manhattan.',
          en: 'Ride the free Staten Island Ferry for close-up views of the Statue of Liberty and Lower Manhattan’s skyline.',
        },
        {
          it: 'Paga la metro con carta contactless (OMNY): raggiunti 12 viaggi in 7 giorni le corse successive nella settimana sono gratuite.',
          en: 'Tap a single contactless card via OMNY: after 12 subway/bus rides in 7 days, additional rides that week are capped free.',
        },
        {
          it: 'Per Broadway usa il chiosco TKTS a Times Square o le lotterie digitali del giorno stesso per biglietti scontati fino al 50%.',
          en: 'Use the TKTS booth or same-day digital rush lotteries for Broadway seats at up to 50% off face value.',
        },
      ],
      idealPaceNote: {
        it: 'Raggruppa sempre le visite per quartiere (Midtown, Downtown, Brooklyn) per evitare lunghi spostamenti e dedica 6 giorni per vivere la città senza affanno.',
        en: 'Cluster sightseeing by borough and neighborhood (Midtown, Downtown, Brooklyn) to minimize transit; 6 days gives a balanced first visit.',
      },
    },
  },
  {
    id: 'toronto',
    name: { it: 'Toronto', en: 'Toronto' },
    country: { it: 'Canada', en: 'Canada' },
    countryIsoA3: 'CAN',
    continent: 'americas',
    zoneId: 'north-america',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 43.6532, lng: -79.3832 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [5, 6, 7, 8, 9, 10],
    bestSeasonNote: {
      it: 'Da maggio a ottobre il clima è perfetto per il lungolago, i festival e le isole; l’inverno è rigido ma vivibile grazie alla rete sotterranea PATH.',
      en: 'May through October is ideal for lakefront patios, festivals, and island ferries; winters are freezing but eased by the underground PATH.',
    },
    vibes: ['culture', 'food', 'architecture', 'nature'],
    tagline: {
      it: 'Capitale multiculturale affacciata sul Lago Ontario, dove oltre 140 comunità plasmano cibo, arte e quartieri.',
      en: 'A fiercely multicultural lakeside metropolis where 140+ communities shape every neighborhood, market, and plate.',
    },
    overview: {
      it: 'Toronto unisce grattacieli scintillanti e quartieri a misura d’uomo dal carattere fortissimo: dal fascino industriale del Distillery District ai murales bohemien di Kensington Market, fino alle spiagge tranquille delle Toronto Islands.',
      en: 'Toronto pairs a gleaming skyline with deeply human-scale neighborhoods—from brick Victorian warehouses in the Distillery District to bohemian Kensington Market and the car-free parkland of the Toronto Islands.',
    },
    accentColor: '#f97316',
    dailyCostsEur: {
      budget: { accommodation: 36, food: 19, transport: 6, activities: 7, extras: 5 },
      comfort: { accommodation: 128, food: 50, transport: 12, activities: 20, extras: 11 },
      luxury: { accommodation: 495, food: 155, transport: 36, activities: 46, extras: 28 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Toronto',
        url: 'https://www.budgetyourtrip.com/canada/toronto',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $80 budget / $241 comfort / $828 lusso.',
          en: 'Real daily traveler averages: $80 budget / $241 mid-range / $828 luxury.',
        },
      },
      {
        name: 'Numbeo — Toronto',
        url: 'https://www.numbeo.com/cost-of-living/in/Toronto',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per ristorazione, caffè e trasporti TTC.',
          en: 'Local cost reference for dining, coffee, and TTC transit.',
        },
      },
      {
        name: 'Destination Toronto',
        url: 'https://www.destinationtoronto.com/',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di Toronto per attrazioni ed eventi.',
          en: 'Official Toronto tourism board for attractions and events.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'CN Tower & Harbourfront', en: 'CN Tower & Harbourfront' },
        description: {
          it: 'Icona di 553 metri con pavimento in vetro e vista sull’intero Lago Ontario, seguita da una passeggiata lungo il porto.',
          en: '553-meter landmark featuring a glass floor and sweeping Lake Ontario views, anchored by a lively waterfront promenade.',
        },
        durationHours: 2.5,
        estimatedCostEur: 31,
        category: { it: 'Architettura & Panorama', en: 'Architecture & Views' },
      },
      {
        name: { it: 'Kensington Market & Chinatown', en: 'Kensington Market & Chinatown' },
        description: {
          it: 'Quartiere bohémien pieno di case vittoriane colorate, negozi vintage, caffè indipendenti e street food da tutto il mondo.',
          en: 'Eclectic enclave of colorful Victorian houses, vintage boutiques, indie roasters, and global street food.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Quartieri & Food', en: 'Neighborhoods & Food' },
      },
      {
        name: { it: 'Distillery Historic District', en: 'Distillery Historic District' },
        description: {
          it: 'Complesso pedonale ottocentesco in mattoni rossi restaurato, oggi sede di gallerie, birrifici artigianali e botteghe.',
          en: 'Pedestrian-only 19th-century Victorian industrial brick complex now filled with galleries, craft breweries, and ateliers.',
        },
        durationHours: 2,
        estimatedCostEur: 0,
        category: { it: 'Storia & Design', en: 'History & Design' },
      },
      {
        name: { it: 'Toronto Islands', en: 'Toronto Islands' },
        description: {
          it: 'Arcipelago senza auto a 15 minuti di traghetto dal centro, con piste ciclabili, spiagge e la miglior vista sullo skyline.',
          en: 'Car-free archipelago 15 minutes by ferry from downtown, offering bike paths, beaches, and the city’s best skyline vista.',
        },
        durationHours: 3.5,
        estimatedCostEur: 7,
        category: { it: 'Natura & Panorama', en: 'Nature & Views' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Peameal Bacon Sandwich', en: 'Peameal Bacon Sandwich' },
        description: {
          it: 'Classico panino di Toronto con lonza di maiale in salamoia passata nella farina di mais e grigliata su bun soffice.',
          en: 'Toronto’s signature sandwich of cornmeal-crusted cured pork loin griddled crisp on a soft Kaiser roll.',
        },
        avgPriceEur: 8,
        whereToTry: {
          it: 'Carousel Bakery all’interno dello storico St. Lawrence Market.',
          en: 'Carousel Bakery inside the historic St. Lawrence Market.',
        },
      },
      {
        dish: { it: 'Poutine Canadese', en: 'Classic Canadian Poutine' },
        description: {
          it: 'Patatine fritte dorate ricoperte di cagliata di formaggio fresca e salsa gravy calda e saporita.',
          en: 'Crisp hand-cut fries layered with squeaky fresh cheese curds and rich hot gravy.',
        },
        avgPriceEur: 10,
        whereToTry: {
          it: 'NomNomNom Poutine a Dundas West o Smoke’s Poutinerie.',
          en: 'NomNomNom Poutine on Dundas West or Smoke’s Poutinerie.',
        },
      },
      {
        dish: { it: 'Dim Sum & Cucina Hakka/Caraibica', en: 'Dim Sum & Caribbean/Hakka Specialties' },
        description: {
          it: 'Riflesso dell’anima multiculturale di Toronto: dai ravioli al vapore di Chinatown ai roti caraibici speziati.',
          en: 'A true mirror of Toronto’s diversity—from Chinatown bamboo-steamer dim sum to flaky spiced Caribbean roti.',
        },
        avgPriceEur: 15,
        whereToTry: {
          it: 'Rol San su Spadina Avenue per dim sum o Roti Cuisine of India / Mona’s Roti.',
          en: 'Rol San on Spadina Avenue for dim sum, or neighborhood spots on Queen West and Little Jamaica.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Oltre metà dei residenti è nata fuori dal Canada: il risultato è una società cortese, inclusiva e orgogliosa dei propri quartieri etnici, dall’enclave portoghese a Little India.',
        en: 'More than half of residents were born outside Canada, shaping an inclusive, polite city fiercely proud of its distinct cultural pockets from Little Portugal to Little India.',
      },
      customs: [
        {
          it: 'La mancia standard nei ristoranti è del 15–20% e i prezzi esposti non includono l’imposta HST del 13%.',
          en: 'Standard restaurant tipping is 15–20%, and displayed prices exclude Ontario’s 13% HST sales tax.',
        },
        {
          it: 'I canadesi tengono molto alla cortesia negli spazi pubblici: fila ordinata ai mezzi e un “sorry” spontaneo al minimo urto.',
          en: 'Public courtesy matters—queue neatly for streetcars and subways, and expect a friendly “sorry” at the slightest bump.',
        },
        {
          it: 'La città si pronuncia localmente quasi “Toronno”, con la seconda “t” appena accennata.',
          en: 'Locals almost always drop the second “t,” pronouncing the city closer to “Toronno.”',
        },
      ],
      phrase: {
        local: 'Grab a double-double',
        pronunciation: 'grab a da-bol da-bol',
        meaning: {
          it: 'Modo canadese di ordinare un caffè con doppia panna e doppio zucchero.',
          en: 'Quintessential Canadian order for a coffee with two creams and two sugars.',
        },
      },
      localCurrency: 'CAD ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Graffiti Alley: vicolo spettacolare a sud di Queen Street West interamente ricoperto da street art in continua evoluzione.',
          en: 'Graffiti Alley: a sprawling open-air mural corridor just south of Queen Street West.',
        },
        {
          it: 'Evergreen Brick Works: ex fabbrica di mattoni trasformata in oasi ecologica con sentieri nella Don Valley e mercato del sabato.',
          en: 'Evergreen Brick Works: a restored heritage brick factory turned eco-hub with Don Valley trails and a Saturday farmers’ market.',
        },
        {
          it: 'Aga Khan Museum: capolavoro architettonico minimalista dedicato all’arte e alla storia delle civiltà islamiche.',
          en: 'Aga Khan Museum: a serene architectural gem housing masterpieces of Islamic art and calligraphy.',
        },
      ],
      dayTrips: [
        {
          it: 'Cascate del Niagara & Niagara-on-the-Lake (1h45 in treno GO o bus): salto d’acqua monumentale abbinato a borgo vinicolo ottocentesco.',
          en: 'Niagara Falls & Niagara-on-the-Lake (1 hr 45 min via GO train/bus): thundering falls paired with historic Ontario wine country.',
        },
        {
          it: 'Prince Edward County (2h30 in auto): penisola di cantine boutique, fattorie biologiche e dune di sabbia sul Lago Ontario.',
          en: 'Prince Edward County (2.5 hrs by car): boutique wineries, farm-to-table kitchens, and Sandbanks lake dunes.',
        },
      ],
      savingTips: [
        {
          it: 'Usa il treno UP Express dall’aeroporto Pearson a Union Station (25 minuti a tariffa fissa), molto più economico e rapido del taxi.',
          en: 'Take the UP Express train from Pearson Airport to Union Station (25 min flat fare)—far cheaper and faster than taxis.',
        },
        {
          it: 'L’Art Gallery of Ontario (AGO) offre ingresso gratuito il primo mercoledì sera del mese prenotando online.',
          en: 'The Art Gallery of Ontario (AGO) offers free admission on the first Wednesday evening of each month with advance booking.',
        },
        {
          it: 'Il biglietto TTC include trasferimenti illimitati per 2 ore su metro, tram e bus pagando direttamente con carta contactless.',
          en: 'A single contactless TTC tap includes two hours of unlimited transfers across subway, streetcars, and buses.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono di scoprire con calma il centro, i quartieri etnici, le Toronto Islands e includere un’escursione giornaliera alle Cascate del Niagara.',
        en: 'Four days comfortably covers downtown landmarks, diverse neighborhoods, the Toronto Islands, plus a full-day Niagara Falls trip.',
      },
    },
  },
  {
    id: 'mexico-city',
    name: { it: 'Città del Messico', en: 'Mexico City' },
    country: { it: 'Messico', en: 'Mexico' },
    countryIsoA3: 'MEX',
    continent: 'americas',
    zoneId: 'north-america',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: 19.4326, lng: -99.1332 },
    idealDays: 5,
    minDays: 3,
    maxDays: 8,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'Marzo-maggio regala jacarande in fiore e giornate asciutte; fine ottobre-novembre è magico per il Día de los Muertos.',
      en: 'March–May brings blooming jacarandas and dry skies; late October and November shine with Día de los Muertos festivities.',
    },
    vibes: ['culture', 'food', 'history', 'architecture'],
    tagline: {
      it: 'Metropoli d’alta quota tra piramidi azteche, viali alberati in stile art déco e una delle capitali gastronomiche del pianeta.',
      en: 'High-altitude powerhouse blending Aztec ruins, leafy art-deco avenues, and one of Earth’s greatest food scenes.',
    },
    overview: {
      it: 'Costruita sull’antica Tenochtitlán a 2.240 metri di altitudine, CDMX incanta con i suoi contrasti: musei monumentali, mercati coloratissimi, le strade bohemien di Roma e Condesa e la casa blu di Frida Kahlo a Coyoacán.',
      en: 'Rising 2,240 meters above sea level over ancient Tenochtitlán, CDMX dazzles with monumental museums, vibrant markets, leafy Roma and Condesa boulevards, and Frida Kahlo’s cobalt-blue retreat in Coyoacán.',
    },
    accentColor: '#ec4899',
    dailyCostsEur: {
      budget: { accommodation: 32, food: 18, transport: 4, activities: 9, extras: 5 },
      comfort: { accommodation: 108, food: 46, transport: 11, activities: 19, extras: 10 },
      luxury: { accommodation: 405, food: 132, transport: 28, activities: 42, extras: 25 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Mexico City',
        url: 'https://www.budgetyourtrip.com/mexico/mexico-city',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $74 budget / $211 comfort / $689 lusso.',
          en: 'Real daily traveler averages: $74 budget / $211 mid-range / $689 luxury.',
        },
      },
      {
        name: 'Numbeo — Mexico City',
        url: 'https://www.numbeo.com/cost-of-living/in/Mexico-City',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, mercati e trasporti urbani in MXN.',
          en: 'Local price benchmark for dining, markets, and city transit in MXN.',
        },
      },
      {
        name: 'CDMX Turismo',
        url: 'https://mexicocity.cdmx.gob.mx/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Governo di Città del Messico.',
          en: 'Official tourism portal of the Mexico City Government.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Museo Nacional de Antropología & Bosco di Chapultepec', en: 'National Museum of Anthropology & Chapultepec Park' },
        description: {
          it: 'Capolavoro museale con la Pietra del Sole azteca e reperti maya, immerso nel grande parco storico con il Castello di Chapultepec.',
          en: 'World-class museum housing the Aztec Sun Stone and Maya treasures inside sprawling Chapultepec Park.',
        },
        durationHours: 4,
        estimatedCostEur: 5,
        category: { it: 'Storia & Cultura', en: 'History & Culture' },
      },
      {
        name: { it: 'Centro Histórico, Zócalo & Templo Mayor', en: 'Historic Center, Zócalo & Templo Mayor' },
        description: {
          it: 'Il cuore monumentale dove la Cattedrale Metropolitana e il Palacio de Bellas Artes convivono con le rovine sacre azteche.',
          en: 'Monumental heart where the Metropolitan Cathedral and Palacio de Bellas Artes stand beside excavated Aztec temples.',
        },
        durationHours: 3.5,
        estimatedCostEur: 5,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Coyoacán & Museo Frida Kahlo (Casa Azul)', en: 'Coyoacán & Frida Kahlo Museum (Casa Azul)' },
        description: {
          it: 'Quartiere coloniale acciottolato che ospita la casa natale di Frida Kahlo, piazze alberate e caffè storici.',
          en: 'Cobblestone colonial enclave home to Frida Kahlo’s vivid blue house, lively plazas, and historic churrerías.',
        },
        durationHours: 3.5,
        estimatedCostEur: 16,
        category: { it: 'Arte & Quartieri', en: 'Art & Neighborhoods' },
      },
      {
        name: { it: 'Roma Norte & La Condesa', en: 'Roma Norte & La Condesa' },
        description: {
          it: 'Due quartieri verdi di architettura art déco, librerie indipendenti, gallerie d’arte e ristoranti creativi.',
          en: 'Twin tree-canopied neighborhoods rich in art-deco facades, independent bookstores, mezcalerías, and bistro tables.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Design & Lifestyle', en: 'Design & Lifestyle' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Tacos al Pastor', en: 'Tacos al Pastor' },
        description: {
          it: 'Maiale marinato in achiote e spezie cotto su spiedo verticale, tagliato al volo su tortilla di mais con ananas, coriandolo e cipolla.',
          en: 'Spit-roasted achiote-marinated pork shaved onto warm corn tortillas with charred pineapple, cilantro, and onion.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Taquería Orinoco o El Vilsito (autofficina di giorno, leggendaria taquería la sera).',
          en: 'Taquería Orinoco or El Vilsito (an auto-body shop by day, legendary taquería by night).',
        },
      },
      {
        dish: { it: 'Chilaquiles Verdes o Rojos', en: 'Chilaquiles Verdes or Rojos' },
        description: {
          it: 'Colazione messicana iconica con triangoli di tortilla croccanti immersi in salsa calda, panna acida, queso fresco e uovo o pollo.',
          en: 'Beloved Mexican breakfast of crisp tortilla quarters simmered in salsa verde or roja with crema, queso fresco, and egg.',
        },
        avgPriceEur: 7,
        whereToTry: {
          it: 'El Cardenal nel Centro Histórico o Lalo! a Roma Norte.',
          en: 'El Cardenal in Centro Histórico or Lalo! in Roma Norte.',
        },
      },
      {
        dish: { it: 'Tamales & Atole / Churros con Cioccolato', en: 'Tamales & Atole / Churros & Hot Chocolate' },
        description: {
          it: 'Impasto soffice di mais ripieno e cotto al vapore in foglie di mais, oppure churros fragranti intinti nella cioccolata densa.',
          en: 'Steamed corn-masa pockets filled with mole or salsa, or crisp churros dipped in spiced Mexican hot chocolate.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Churrería El Moro (aperta dal 1935) e i banchi mattutini del Mercado de Coyoacán.',
          en: 'Churrería El Moro (since 1935) and morning stalls around Mercado de Coyoacán.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Cultura calorosa, cerimoniosa e profondamente orgogliosa delle radici preispaniche e artistiche; la vita sociale ruota attorno alla tavola, ai mercati e alle piazze.',
        en: 'Warm, courteous, and deeply proud of its pre-Hispanic and artistic roots—daily life revolves around markets, plazas, and unhurried meals.',
      },
      customs: [
        {
          it: 'Il saluto cortese è fondamentale: inizia sempre con “Buenos días / Buenas tardes” entrando in negozi, taxi o ristoranti.',
          en: 'Polite greetings matter: always open with “Buenos días” or “Buenas tardes” when entering shops, cafés, or Ubers.',
        },
        {
          it: 'Il pranzo principale (comida) si consuma tardi, tra le 14:00 e le 16:00, spesso con menu del giorno (comida corrida) vantaggiosissimi.',
          en: 'The main meal (comida) is eaten late—typically 2–4 PM—when local fondas serve great-value set lunches.',
        },
        {
          it: 'La mancia consueta al ristorante è del 10–15% (propina); porta sempre contanti in tagli piccoli per mercati e street food.',
          en: 'Restaurant tipping is typically 10–15% (propina); carry small peso bills for street stands and markets.',
        },
      ],
      phrase: {
        local: '¡Qué padre!',
        pronunciation: 'ke pa-dre',
        meaning: {
          it: 'Espressione messicana entusiasta usata quotidianamente per dire “Che bello / Fantastico!”.',
          en: 'Everyday Mexican expression meaning “How cool!” or “Awesome!”',
        },
      },
      localCurrency: 'MXN ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Biblioteca Vasconcelos: spettacolare “megabiblioteca” futuristica con scaffali sospesi nel vuoto e uno scheletro di balena al centro.',
          en: 'Biblioteca Vasconcelos: a jaw-dropping futuristic library with suspended bookshelves and a whale skeleton overhead.',
        },
        {
          it: 'Casa Estudio Diego Rivera y Frida Kahlo a San Ángel: due edifici funzionalisti collegati da un ponte sospeso tra cactus.',
          en: 'Diego Rivera & Frida Kahlo Studio Museum in San Ángel: twin modernist studios linked by a rooftop bridge.',
        },
        {
          it: 'Lucha Libre all’Arena México: serata di wrestling acrobatico con maschere colorate e tifo teatrale indimenticabile.',
          en: 'Lucha Libre at Arena México: high-flying masked wrestling with electric, family-friendly crowd theatrics.',
        },
      ],
      dayTrips: [
        {
          it: 'Piramidi di Teotihuacán (1h a nord): monumentale città preispanica con le Piramidi del Sole e della Luna (ideale all’alba).',
          en: 'Teotihuacán Pyramids (1 hr north): awe-inspiring ancient metropolis of the Sun and Moon pyramids, best visited early.',
        },
        {
          it: 'Xochimilco (1h a sud): navigazione sui canali aztechi a bordo delle colorate trajineras tra giardini galleggianti e mariachi.',
          en: 'Xochimilco (1 hr south): drift down ancient Aztec chinampa canals aboard brightly painted trajinera boats.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista la tarjeta Movilidad Integrada per usare Metro e Metrobús a circa 0,30 € a corsa (evitando il traffico di superficie).',
          en: 'Pick up a Movilidad Integrada card for ~€0.30 rides on the Metro and Metrobús, bypassing surface traffic.',
        },
        {
          it: 'Prenota i biglietti per la Casa Azul di Frida Kahlo con settimane di anticipo online per evitare bagarini e tour costosi.',
          en: 'Book Frida Kahlo Museum tickets online weeks ahead at official prices instead of paying steep tour markups.',
        },
        {
          it: 'A pranzo cerca le fondas di quartiere con menú del día (zuppa, piatto principale e agua fresca a meno di 6 €).',
          en: 'Eat lunch at neighborhood fondas offering a 3-course comida corrida with fresh fruit water for under €6.',
        },
      ],
      idealPaceNote: {
        it: 'Prendi il primo giorno con calma per abituarti ai 2.240 metri di quota; 5 giorni sono ideali includendo Teotihuacán e Coyoacán.',
        en: 'Pace yourself on day one to adjust to the 2,240 m elevation; 5 days comfortably covers the core barrios plus Teotihuacán.',
      },
    },
  },
  {
    id: 'rio-de-janeiro',
    name: { it: 'Rio de Janeiro', en: 'Rio de Janeiro' },
    country: { it: 'Brasile', en: 'Brazil' },
    countryIsoA3: 'BRA',
    continent: 'americas',
    zoneId: 'latin-america',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: -22.9068, lng: -43.1729 },
    idealDays: 5,
    minDays: 4,
    maxDays: 8,
    bestMonths: [4, 5, 6, 8, 9, 10],
    bestSeasonNote: {
      it: 'Aprile-giugno e agosto-ottobre garantiscono sole, temperature piacevoli e meno umidità; febbraio-marzo esplode il Carnevale.',
      en: 'April–June and August–October deliver sunny skies and lower humidity; February–March brings the electric Carnival season.',
    },
    vibes: ['beach', 'nature', 'nightlife', 'culture'],
    tagline: {
      it: 'La Cidade Maravilhosa: picchi di granito nella foresta atlantica, spiagge leggendarie e ritmo di samba.',
      en: 'The Marvelous City—granite peaks plunging into Atlantic surf, rainforest trails, and infectious samba energy.',
    },
    overview: {
      it: 'Nessun’altra grande città al mondo fonde metropoli e natura drammatica come Rio: dalle curve di Copacabana e Ipanema ai sentieri nella Foresta di Tijuca, fino alle serate di samba nei vicoli bohémien di Santa Teresa e Lapa.',
      en: 'Few cities rival Rio’s sheer geography: golden arcs of Copacabana and Ipanema backed by emerald Tijuca rainforest peaks, colonial hillside lanes in Santa Teresa, and open-air samba circles in Lapa.',
    },
    accentColor: '#eab308',
    dailyCostsEur: {
      budget: { accommodation: 16, food: 10, transport: 3, activities: 6, extras: 3 },
      comfort: { accommodation: 50, food: 24, transport: 7, activities: 12, extras: 6 },
      luxury: { accommodation: 158, food: 56, transport: 16, activities: 23, extras: 12 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Rio de Janeiro',
        url: 'https://www.budgetyourtrip.com/brazil/rio-de-janeiro',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $41 budget / $108 comfort / $289 lusso.',
          en: 'Real daily traveler averages: $41 budget / $108 mid-range / $289 luxury.',
        },
      },
      {
        name: 'Numbeo — Rio de Janeiro',
        url: 'https://www.numbeo.com/cost-of-living/in/Rio-De-Janeiro',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, metro e ride-hailing in BRL.',
          en: 'Local price reference for meals, metro, and ride-hailing in BRL.',
        },
      },
      {
        name: 'Visit Brasil',
        url: 'https://visitbrasil.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Brasile (Embratur).',
          en: 'Official tourism portal of Brazil (Embratur).',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Cristo Redentore sul Corcovado', en: 'Christ the Redeemer on Corcovado' },
        description: {
          it: 'Statua art déco simbolo del Brasile, raggiungibile col trenino storico attraverso la foresta di Tijuca con vista a 360° sulla baia.',
          en: 'Iconic Art Deco statue reached by cog train through Tijuca rainforest, commanding 360-degree views over Guanabara Bay.',
        },
        durationHours: 3,
        estimatedCostEur: 20,
        category: { it: 'Icona & Panorama', en: 'Landmark & Views' },
      },
      {
        name: { it: 'Pan di Zucchero (Pão de Açúcar)', en: 'Sugarloaf Mountain (Pão de Açúcar)' },
        description: {
          it: 'Doppio salto in funivia fino alla vetta granitica sul mare, spettacolare soprattutto al tramonto quando si accendono le luci di Rio.',
          en: 'Twin cable-car ascent to a dramatic granite dome rising straight from the bay—unforgettable at golden hour.',
        },
        durationHours: 2.5,
        estimatedCostEur: 30,
        category: { it: 'Natura & Panorama', en: 'Nature & Views' },
      },
      {
        name: { it: 'Spiagge di Ipanema, Arpoador & Copacabana', en: 'Ipanema, Arpoador & Copacabana Beaches' },
        description: {
          it: 'Il grande salotto all’aperto dei carioca tra pallavolo, acqua di cocco ghiacciata e l’applauso collettivo al tramonto da Arpoador.',
          en: 'Rio’s open-air living room of beach sports, chilled coconuts, and the nightly crowd applause at Arpoador sunset.',
        },
        durationHours: 4,
        estimatedCostEur: 0,
        category: { it: 'Mare & Lifestyle', en: 'Beach & Lifestyle' },
      },
      {
        name: { it: 'Santa Teresa & Scalinata Selarón', en: 'Santa Teresa & Escadaria Selarón' },
        description: {
          it: 'Quartiere collinare di atelier e tram gialli collegato a Lapa dai 215 gradini rivestiti di maioliche colorate da tutto il mondo.',
          en: 'Hilltop artists’ quarter of vintage trams linked to Lapa by 215 vibrant steps mosaic-tiled from across the globe.',
        },
        durationHours: 3,
        estimatedCostEur: 4,
        category: { it: 'Arte & Quartieri', en: 'Art & Neighborhoods' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Feijoada Carioca', en: 'Carioca Feijoada' },
        description: {
          it: 'Ricco stufato di fagioli neri e tagli di maiale servito con riso, farofa tostata, cavolo saltato e fette d’arancia.',
          en: 'Slow-simmered black bean and pork stew accompanied by rice, toasted farofa, sautéed greens, and fresh orange slices.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'Casa da Feijoada a Ipanema o Bar do Mineiro a Santa Teresa (tradizionalmente il venerdì o sabato).',
          en: 'Casa da Feijoada in Ipanema or Bar do Mineiro in Santa Teresa (traditionally enjoyed Fridays and Saturdays).',
        },
      },
      {
        dish: { it: 'Açaí na Tigela & Pão de Queijo', en: 'Açaí Bowl & Pão de Queijo' },
        description: {
          it: 'Crema gelata di bacche amazzoniche di açaí con banana e granola, spesso accompagnata da morbidi panini al formaggio.',
          en: 'Velvety frozen Amazonian açaí berry bowl topped with banana and granola, paired with warm cheese bread puffs.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Bibi Sucos o Polis Sucos nella Zona Sul dopo la spiaggia.',
          en: 'Bibi Sucos or Polis Sucos in Zona Sul right after a swim.',
        },
      },
      {
        dish: { it: 'Churrasco & Picanha alla Brace', en: 'Brazilian Churrasco & Picanha' },
        description: {
          it: 'Taglio pregiato di picanha arrostito su spiedo al sale grosso, morbido e succoso, tipico delle churrascarias di Rio.',
          en: 'Prime top-sirloin cap skewered with coarse sea salt and flame-grilled to tender perfection.',
        },
        avgPriceEur: 22,
        whereToTry: {
          it: 'Churrascaria Palace a Copacabana o Braseiro da Gávea per un’atmosfera più locale.',
          en: 'Churrascaria Palace in Copacabana or lively Braseiro da Gávea for a local vibe.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Lo spirito carioca è solare, informale e legato alla vita all’aria aperta: la spiaggia è uno spazio democratico dove si socializza, si fa sport e si ascolta musica dal vivo.',
        en: 'Carioca culture is sunny, laid-back, and lived outdoors—the beach is an egalitarian social arena for sport, conversation, and spontaneous music.',
      },
      customs: [
        {
          it: 'In spiaggia lascia in hotel gioielli, orologi costosi e borse ingombranti; porta solo pareo (canga), poca valuta e smartphone custodito con discrezione.',
          en: 'Keep beach trips minimal: skip flashy jewelry and large bags, bringing just a canga sarong, modest cash, and discreet phone habits.',
        },
        {
          it: 'Nei ristoranti il servizio del 10% è quasi sempre già indicato in fondo allo scontrino (taxa de serviço, facoltativa ma consueta).',
          en: 'Restaurants almost always add an optional 10% service charge (taxa de serviço) to the bill, so extra tipping is unnecessary.',
        },
        {
          it: 'I carioca usano il termine “posto” per indicare i tratti di spiaggia: Posto 9 a Ipanema è il punto più iconico e vivace.',
          en: 'Locals navigate beaches by numbered lifeguard towers (“postos”); Ipanema’s Posto 9 is the liveliest gathering spot.',
        },
      ],
      phrase: {
        local: 'Tudo beleza?',
        pronunciation: 'tu-du be-le-za',
        meaning: {
          it: 'Saluto amichevole e disinvolto tipicamente brasiliano (“Tutto bene? / Tutto a posto?”).',
          en: 'Friendly Brazilian greeting meaning “Everything good?” or “All cool?”',
        },
      },
      localCurrency: 'BRL (R$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Pedra do Sal (lunedì e venerdì sera): storica roda de samba all’aperto su una scalinata scolpita nella roccia, culla della samba carioca.',
          en: 'Pedra do Sal (Monday & Friday nights): open-air samba circle on rock-carved steps in the historic cradle of samba.',
        },
        {
          it: 'Parque Lage: villa storica ai piedi del Corcovado con cortile e piscina circondati dalla giungla, perfetta per una colazione scenografica.',
          en: 'Parque Lage: a romantic mansion courtyard framed by jungle beneath Corcovado, ideal for a scenic morning coffee.',
        },
        {
          it: 'Sentiero del Morro Dois Irmãos: trekking panoramico di 45 minuti che regala una delle vedute più spettacolari su Ipanema e Rocinha.',
          en: 'Morro Dois Irmãos hike: a 45-minute trail delivering one of Rio’s most breathtaking panoramas over Ipanema and Lagoa.',
        },
      ],
      dayTrips: [
        {
          it: 'Ilha Grande (2h30 tra transfer e traghetto): isola senza auto con spiagge incontaminate come Lopes Mendes e acque cristalline.',
          en: 'Ilha Grande (2.5 hrs via bus + ferry): car-free emerald island famed for pristine Lopes Mendes beach and calm coves.',
        },
        {
          it: 'Petrópolis (1h30 verso le montagne): ex residenza estiva imperiale tra palazzi ottocenteschi, clima fresco e birrifici storici.',
          en: 'Petrópolis (1.5 hrs uphill): cool mountain imperial city featuring 19th-century palaces and Brazil’s oldest brewery.',
        },
      ],
      savingTips: [
        {
          it: 'Sali a piedi il primo tratto del Pan di Zucchero (trilha gratuita del Morro da Urca, 35 min) e paga solo la funivia per la seconda vetta o la discesa.',
          en: 'Hike the free 35-minute Morro da Urca trail to the first Sugarloaf tier, paying only if you take the upper cable car.',
        },
        {
          it: 'A pranzo prova i ristoranti “por quilo”: buffet freschissimi dove paghi esattamente a peso ciò che metti nel piatto.',
          en: 'Eat lunch at “comida por quilo” buffets—abundant, fresh Brazilian dishes priced strictly by plate weight.',
        },
        {
          it: 'Usa la metro nella Zona Sul e app di ride-hailing (Uber) la sera per tariffe trasparenti ed economiche.',
          en: 'Pair the clean Zona Sul metro during the day with affordable, fixed-fare Uber rides after dark.',
        },
      ],
      idealPaceNote: {
        it: 'Alterna sempre una visita panoramica al mattino (quando il cielo è più limpido) con il relax in spiaggia nel pomeriggio; 5 giorni sono il ritmo perfetto.',
        en: 'Tackle viewpoints early when skies are clearest and save afternoons for beaches and sunset samba; 5 days hits the sweet spot.',
      },
    },
  },
  {
    id: 'buenos-aires',
    name: { it: 'Buenos Aires', en: 'Buenos Aires' },
    country: { it: 'Argentina', en: 'Argentina' },
    countryIsoA3: 'ARG',
    continent: 'americas',
    zoneId: 'latin-america',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: -34.6037, lng: -58.3816 },
    idealDays: 5,
    minDays: 3,
    maxDays: 8,
    bestMonths: [3, 4, 5, 9, 10, 11],
    bestSeasonNote: {
      it: 'Primavera australe (settembre-novembre, con le jacarande viola) e autunno (marzo-maggio) offrono clima ideale e vita culturale vivissima.',
      en: 'Austral spring (Sept–Nov, with purple jacarandas) and autumn (Mar–May) bring ideal weather and buzzing cultural calendars.',
    },
    vibes: ['culture', 'food', 'nightlife', 'architecture'],
    tagline: {
      it: 'Eleganza europea e passione sudamericana: tango, librerie storiche, parrillas fumanti e quartieri pieni di anima.',
      en: 'European grandeur infused with Latin passion—tango halls, grand bookshops, sizzling parrillas, and soulful barrios.',
    },
    overview: {
      it: 'Dai viali haussmanniani di Recoleta ai vicoli acciottolati di San Telmo, dalle case variopinte di La Boca ai caffè creativi di Palermo, Buenos Aires seduce con la sua energia intellettuale, notturna e profondamente accogliente.',
      en: 'From Parisian-style boulevards in Recoleta and antique-lined San Telmo to colorful La Boca and leafy Palermo cafés, Buenos Aires captivates with literary soul, late-night energy, and warm hospitality.',
    },
    accentColor: '#38bdf8',
    dailyCostsEur: {
      budget: { accommodation: 10, food: 7, transport: 2, activities: 3, extras: 2 },
      comfort: { accommodation: 26, food: 15, transport: 4, activities: 6, extras: 4 },
      luxury: { accommodation: 58, food: 28, transport: 8, activities: 10, extras: 6 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Buenos Aires',
        url: 'https://www.budgetyourtrip.com/argentina/buenos-aires',
        type: 'budget',
        note: {
          it: 'Base $22 / $51 / $98 corretta per inflazione argentina e andamento del cambio ARS.',
          en: 'Base $22 / $51 / $98 adjusted for Argentine inflation and shifting ARS FX rates.',
        },
      },
      {
        name: 'Numbeo — Buenos Aires',
        url: 'https://www.numbeo.com/cost-of-living/in/Buenos-Aires',
        type: 'cost-of-living',
        note: {
          it: 'Monitoraggio prezzi locali per ristoranti, Subte e costi quotidiani.',
          en: 'Local cost tracking for dining, Subte transit, and daily expenses.',
        },
      },
      {
        name: 'Turismo Buenos Aires',
        url: 'https://turismo.buenosaires.gob.ar/en',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale della Città di Buenos Aires.',
          en: 'Official tourism board of the City of Buenos Aires.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'San Telmo & Mercato Domenicale', en: 'San Telmo & Sunday Antiques Fair' },
        description: {
          it: 'Il quartiere più antico della città, animato da antiquari, ballerini di tango su Plaza Dorrego e uno splendido mercato coperto.',
          en: 'The city’s oldest barrio, alive with antique stalls, street tango around Plaza Dorrego, and a lively iron-roofed market.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Storia & Quartieri', en: 'History & Neighborhoods' },
      },
      {
        name: { it: 'Cimitero della Recoleta & El Ateneo Grand Splendid', en: 'Recoleta Cemetery & El Ateneo Grand Splendid' },
        description: {
          it: 'Mausolei monumentali dove riposa Evita Perón, abbinati a una delle librerie più belle al mondo ricavata in un teatro del 1919.',
          en: 'Labyrinthine marble mausoleums including Evita’s tomb, paired with a dazzling 1919 theater converted into a bookshop.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Architettura & Cultura', en: 'Architecture & Culture' },
      },
      {
        name: { it: 'La Boca & Caminito', en: 'La Boca & Caminito' },
        description: {
          it: 'Iconico museo a cielo aperto di case in lamiera multicolore, murales, botteghe d’arte e lo stadio leggendario La Bombonera.',
          en: 'Vibrant open-air alley of painted corrugated-iron tenements, tango artists, and legendary La Bombonera stadium nearby.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Cultura & Icone', en: 'Culture & Landmarks' },
      },
      {
        name: { it: 'Palermo Soho & Bosques de Palermo', en: 'Palermo Soho & Bosques de Palermo' },
        description: {
          it: 'Boutique di design indipendente, street art e bar nascosti accanto al grande parco del Rosedal e ai giardini botanici.',
          en: 'Design boutiques, leafy cafés, and speakeasies bordering the rose gardens and lakes of Bosques de Palermo.',
        },
        durationHours: 4,
        estimatedCostEur: 0,
        category: { it: 'Lifestyle & Natura', en: 'Lifestyle & Nature' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Asado & Bife de Chorizo', en: 'Argentine Asado & Bife de Chorizo' },
        description: {
          it: 'Controfiletto argentino cotto lentamente alla brace con chimichurri alle erbe, accompagnato da un calice di Malbec di Mendoza.',
          en: 'Thick-cut Argentine sirloin grilled over wood embers with herby chimichurri and a bold glass of Mendoza Malbec.',
        },
        avgPriceEur: 20,
        whereToTry: {
          it: 'Don Julio a Palermo (prenota con anticipo) o la storica parrilla di quartiere El Preferido / El Desnivel.',
          en: 'Don Julio in Palermo (book ahead) or neighborhood classics like El Desnivel in San Telmo.',
        },
      },
      {
        dish: { it: 'Empanadas Porteñas & Fugazzeta', en: 'Empanadas & Fugazzeta Pizza' },
        description: {
          it: 'Fagottini ripieni di carne tagliata al coltello o prosciutto e formaggio, accanto alla celebre pizza alta ripiena di mozzarella e cipolla.',
          en: 'Savory hand-cut beef pastries alongside Buenos Aires’ iconic cheese-stuffed, onion-crowned fugazzeta pizza.',
        },
        avgPriceEur: 6,
        whereToTry: {
          it: 'Pizzería Güerrín su Avenida Corrientes o El Sanjuanino a Recoleta.',
          en: 'Pizzería Güerrín on Avenida Corrientes or El Sanjuanino in Recoleta.',
        },
      },
      {
        dish: { it: 'Medialunas, Alfajores & Helado al Dulce de Leche', en: 'Medialunas, Alfajores & Dulce de Leche Gelato' },
        description: {
          it: 'Dolci soffici e gelati artigianali d’ispirazione italiana resi unici dal cremoso dulce de leche argentino.',
          en: 'Glazed mini-croissants, dulce de leche sandwich cookies, and Italian-rooted artisanal gelato.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Café Tortoni per l’atmosfera storica e Cadore o Rapa Nui per il gelato.',
          en: 'Historic Café Tortoni for morning coffee and Cadore or Rapa Nui for artisanal helado.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città colta, appassionata di calcio, letteratura e psicoanalisi, dove gli orari scorrono molto tardi e le amicizie si celebrano condividendo il mate nei parchi.',
        en: 'Deeply literary, football-obsessed, and nocturnal—friends gather in parks passing gourds of yerba mate and linger over dinners well past midnight.',
      },
      customs: [
        {
          it: 'Si cena tardi: i ristoranti iniziano a riempirsi dalle 21:00 in poi e le milongas di tango decollano dopo le 23:00.',
          en: 'Dinner runs late: locals rarely sit down before 9 PM, and authentic tango milongas peak after 11 PM.',
        },
        {
          it: 'Se qualcuno ti offre il mate, non ringraziare (“gracias”) finché non vuoi smettere di berlo: dire grazie significa “basta così”.',
          en: 'When sharing mate, only say “gracias” to the server once you’re finished—saying thanks signals you want no more turns.',
        },
        {
          it: 'La mancia standard è il 10% in contanti al tavolo; molti locali offrono sconti del 10–15% per pagamenti in contanti (efectivo).',
          en: 'Standard tipping is 10% in cash; many cafés and shops offer 10–15% discounts when paying cash (efectivo).',
        },
      ],
      phrase: {
        local: '¿Todo bien, che?',
        pronunciation: 'to-do byen che',
        meaning: {
          it: '“Tutto bene, amico?” — “che” è l’intercalare simbolo dello spagnolo rioplatense.',
          en: '“All good, pal?” — “che” is the unmistakable hallmark of Argentine Spanish.',
        },
      },
      localCurrency: 'ARS ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'La Viruta o La Catedral Club: autentiche milongas frequentate da porteños con lezioni introduttive di tango prima del ballo sociale.',
          en: 'La Viruta or La Catedral Club: atmospheric local milongas offering beginner tango classes before late-night social dancing.',
        },
        {
          it: 'Reserva Ecológica Costanera Sur: oasi naturale di 350 ettari sul Río de la Plata a due passi dai grattacieli di Puerto Madero.',
          en: 'Costanera Sur Ecological Reserve: 350 hectares of tranquil wetlands along the Río de la Plata steps from downtown.',
        },
        {
          it: 'Palacio Barolo: edificio eclettico ispirato alla Divina Commedia di Dante, con vista incredibile dal faro in cima.',
          en: 'Palacio Barolo: an eccentric 1923 skyscraper designed around Dante’s Divine Comedy, crowned by a panoramic lighthouse.',
        },
      ],
      dayTrips: [
        {
          it: 'Delta del Tigre (1h di treno Mitre): labirinto verde di isole, palafitte e mercati artigianali navigabili in battello.',
          en: 'Tigre Delta (1 hr via Mitre train): lush river-island maze explored by wooden commuter boats and riverside boardwalks.',
        },
        {
          it: 'Colonia del Sacramento, Uruguay (1h15 di traghetto): incantevole cittadina coloniale portoghese Patrimonio UNESCO sull’altra sponda del fiume.',
          en: 'Colonia del Sacramento, Uruguay (75 min ferry): cobbled UNESCO colonial town just across the Río de la Plata.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista la tessera SUBE nei kioscos per viaggiare su metro (Subte) e bus a tariffe bassissime in tutta la città.',
          en: 'Grab a SUBE transit card at any kiosk for ultra-cheap rides across the Subte subway and city bus network.',
        },
        {
          it: 'Visita il Teatro Colón con tour guidato o biglietti “de pie” (in piedi) per vivere uno dei teatri lirici dall’acustica migliore al mondo spendendo poco.',
          en: 'Experience world-renowned Teatro Colón on a guided tour or budget standing-room opera tickets.',
        },
        {
          it: 'Esplora i centri culturali gratuiti come il Centro Cultural Recoleta e il Palacio Libertad (ex CCK), ricchi di mostre e concerti.',
          en: 'Take advantage of free exhibitions and concerts at Centro Cultural Recoleta and Palacio Libertad (former CCK).',
        },
      ],
      idealPaceNote: {
        it: 'Dedica 5 giorni per assaporare i diversi barrios con lentezza, inserire una serata di tango autentico e una fuga al Tigre o a Colonia.',
        en: 'Five days lets you explore distinct barrios unhurriedly, experience a real milonga, and slip in Tigre or Colonia.',
      },
    },
  },
  {
    id: 'cusco',
    name: { it: 'Cusco & Machu Picchu', en: 'Cusco & Machu Picchu' },
    country: { it: 'Perù', en: 'Peru' },
    countryIsoA3: 'PER',
    continent: 'americas',
    zoneId: 'latin-america',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: -13.5319, lng: -71.9675 },
    idealDays: 4,
    minDays: 3,
    maxDays: 7,
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    bestSeasonNote: {
      it: 'Da aprile a ottobre è la stagione secca con cieli tersi sulle Ande; maggio e settembre uniscono paesaggi verdi e meno folla.',
      en: 'April–October is the dry Andean season with crisp blue skies; May and September balance lush hills with lighter crowds.',
    },
    vibes: ['history', 'adventure', 'nature', 'culture'],
    tagline: {
      it: 'L’antica capitale dell’Impero Inca tra mura megalitiche, la Valle Sacra e la cittadella sospesa di Machu Picchu.',
      en: 'Ancient Inca capital of precision stonework, Sacred Valley terraces, and the cloud-forest citadel of Machu Picchu.',
    },
    overview: {
      it: 'Adagiata a 3.399 metri nelle Ande peruviane, Cusco intreccia palazzi coloniali spagnoli su fondamenta inca perfette ed è la porta d’accesso alla Valle Sacra e alla meraviglia archeologica di Machu Picchu.',
      en: 'Set at 3,399 meters in the Peruvian Andes, Cusco layers Spanish colonial architecture directly atop mortarless Inca stone foundations and serves as the gateway to the Sacred Valley and Machu Picchu.',
    },
    accentColor: '#10b981',
    dailyCostsEur: {
      budget: { accommodation: 12, food: 9, transport: 6, activities: 9, extras: 3 },
      comfort: { accommodation: 28, food: 15, transport: 9, activities: 12, extras: 4 },
      luxury: { accommodation: 98, food: 38, transport: 18, activities: 22, extras: 9 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Cusco',
        url: 'https://www.budgetyourtrip.com/peru/cusco',
        type: 'budget',
        note: {
          it: 'Base $42 / $65 / $200 integrata con la quota di ingresso a Machu Picchu e Valle Sacra.',
          en: 'Base $42 / $65 / $200 incorporating Machu Picchu and Sacred Valley entry fees.',
        },
      },
      {
        name: 'Numbeo — Cusco',
        url: 'https://www.numbeo.com/cost-of-living/in/Cusco',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, mercati e trasporti a Cusco.',
          en: 'Local price benchmark for meals, markets, and transit in Cusco.',
        },
      },
      {
        name: 'TuBoleto Cultura Peru',
        url: 'https://tuboleto.cultura.pe/',
        type: 'official',
        note: {
          it: 'Portale ufficiale del Ministero della Cultura del Perù per i biglietti di Machu Picchu.',
          en: 'Official Peruvian Ministry of Culture ticketing portal for Machu Picchu.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Cittadella di Machu Picchu', en: 'Machu Picchu Citadel' },
        description: {
          it: 'Santuario inca del XV secolo arroccato tra picchi avvolti dalla nebbia, raggiungibile in treno via Aguas Calientes o lungo l’Inca Trail.',
          en: '15th-century Inca citadel perched among misty green peaks, reached by scenic rail via Aguas Calientes or along the Inca Trail.',
        },
        durationHours: 6,
        estimatedCostEur: 45,
        category: { it: 'Meraviglia UNESCO', en: 'UNESCO Wonder' },
      },
      {
        name: { it: 'Plaza de Armas, Qorikancha & Pietra dei 12 Angoli', en: 'Plaza de Armas, Qorikancha & 12-Angled Stone' },
        description: {
          it: 'Il cuore monumentale di Cusco dove il Tempio del Sole inca convive con il Convento di Santo Domingo e vicoli megalitici.',
          en: 'Cusco’s historic core pairing the Inca Temple of the Sun beneath Santo Domingo convent with precision stone alleys.',
        },
        durationHours: 3,
        estimatedCostEur: 8,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Fortezza di Sacsayhuamán & Quartiere San Blas', en: 'Sacsayhuamán Fortress & San Blas' },
        description: {
          it: 'Colossali mura a zig-zag sopra la città seguite da una discesa tra botteghe artigiane e caffè panoramici di San Blas.',
          en: 'Colossal zigzagging megalithic ramparts overlooking Cusco, paired with artisan workshops and hillside cafés in San Blas.',
        },
        durationHours: 3,
        estimatedCostEur: 18,
        category: { it: 'Archeologia & Quartieri', en: 'Archaeology & Neighborhoods' },
      },
      {
        name: { it: 'Valle Sacra: Pisac, Maras, Moray & Ollantaytambo', en: 'Sacred Valley: Pisac, Maras, Moray & Ollantaytambo' },
        description: {
          it: 'Terrazzamenti agricoli circolari, oltre 3.000 saline millenarie scolpite nella montagna e una fortezza inca ancora abitata.',
          en: 'Concentric Inca agricultural terraces, 3,000 ancient mountainside salt pans, and a living Inca fortress town.',
        },
        durationHours: 8,
        estimatedCostEur: 35,
        category: { it: 'Natura & Storia', en: 'Nature & History' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Lomo Saltado & Alpaca alla Griglia', en: 'Lomo Saltado & Grilled Alpaca' },
        description: {
          it: 'Straccetti di manzo saltati nel wok con cipolla rossa, pomodoro, salsa di soia e patatine, o tenera carne magra di alpaca andina.',
          en: 'Peruvian-Chinese wok-seared beef with red onion, tomato, and fries, or lean, tender Andean alpaca steak.',
        },
        avgPriceEur: 11,
        whereToTry: {
          it: 'Morena Peruvian Kitchen vicino a Plaza de Armas o Pachapapa nel patio di San Blas.',
          en: 'Morena Peruvian Kitchen near Plaza de Armas or Pachapapa’s courtyard in San Blas.',
        },
      },
      {
        dish: { it: 'Ceviche di Trota Andina & Choclo con Queso', en: 'Andean Trout Ceviche & Choclo con Queso' },
        description: {
          it: 'Trota freschissima di lago marinata in lime e peperoncino ají limo, accompagnata da chicchi giganti di mais andino.',
          en: 'Fresh highland trout cured in bright lime juice and ají limo chili, served with giant sweet Andean corn kernels.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Cevicherías locali attorno al Mercado Central de San Pedro o Cicciolina.',
          en: 'Local stalls inside Mercado Central de San Pedro or upscale tapas bar Cicciolina.',
        },
      },
      {
        dish: { it: 'Mate de Coca & Cioccolato Artigianale Peruviano', en: 'Coca Tea & Single-Origin Peruvian Chocolate' },
        description: {
          it: 'Infuso tradizionale di foglie di coca alleato contro l’altitudine, da affiancare a tavolette di cacao criollo di Quillabamba.',
          en: 'Traditional coca-leaf infusion to ease high-altitude acclimatization, alongside rich local Quillabamba cacao.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'ChocoMuseo o caffetterie artigianali di San Blas come L’Atelier Café Concept.',
          en: 'ChocoMuseo or San Blas specialty roasters like L’Atelier Café Concept.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Cultura andina viva e profonda, dove la lingua quechua, la tessitura naturale con lana di alpaca e il rispetto sacro per la Pachamama (Madre Terra) si intrecciano alla vita quotidiana.',
        en: 'Living Andean heritage where Quechua language, natural-dyed alpaca weaving, and reverence for Pachamama (Mother Earth) remain woven into daily life.',
      },
      customs: [
        {
          it: 'L’altitudine di Cusco (3.400 m) va rispettata: il primo giorno evita sforzi intensi, alcol e pasti pesanti e idratati molto.',
          en: 'Respect Cusco’s 3,400 m altitude: take day one slowly, hydrate well, and avoid heavy meals or alcohol at first.',
        },
        {
          it: 'Chiedi sempre il permesso prima di fotografare persone in abiti tradizionali andini e lascia una piccola mancia concordata se posano con gli alpaca.',
          en: 'Always ask permission before photographing locals in traditional Andean dress, and offer a small agreed tip if they pose.',
        },
        {
          it: 'Nei mercati artigianali la contrattazione gentile è ammessa, ma evita di forzare troppo i prezzi con gli artigiani indipendenti.',
          en: 'Gentle bargaining is common in craft markets, though keep negotiations respectful with independent weavers.',
        },
      ],
      phrase: {
        local: 'Sulpayki',
        pronunciation: 'sul-pai-ki',
        meaning: {
          it: '“Grazie” in lingua quechua, accolto sempre con un grande sorriso dalla popolazione locale.',
          en: '“Thank you” in Quechua—always rewarded with a warm smile from locals.',
        },
      },
      localCurrency: 'PEN (S/)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Mercado Central de San Pedro: esplosione autentica di succhi freschi, formaggi andini, decine di varietà di patate e menu tipici a 3 €.',
          en: 'Mercado Central de San Pedro: vibrant local hall of fresh-pressed juices, dozens of native potato varieties, and €3 lunches.',
        },
        {
          it: 'Acquedotto coloniale di Sapantiana & Tempio della Luna: angoli silenziosi a pochi minuti a piedi dal centro, immersi nella natura.',
          en: 'Sapantiana colonial aqueduct & Temple of the Moon: peaceful stone landmarks just a short walk above San Blas.',
        },
        {
          it: 'Chinchero: villaggio d’alta quota famoso per le cooperative femminili che tingono la lana con cocciniglia, fiori ed erbe andine.',
          en: 'Chinchero: highland village famed for women’s weaving cooperatives using natural botanical and cochineal dyes.',
        },
      ],
      dayTrips: [
        {
          it: 'Vinicunca (Montagna Arcobaleno) o Palccoyo (intera giornata): spettacolari striature minerali oltre i 4.900 m (solo dopo acclimatamento).',
          en: 'Vinicunca (Rainbow Mountain) or Palccoyo (full day): surreal mineral-striped peaks above 4,900 m after acclimatizing.',
        },
        {
          it: 'Laguna Humantay (intera giornata): lago glaciale turchese ai piedi del nevado Salkantay raggiungibile con un trekking panoramico.',
          en: 'Humantay Lake (full day): glowing turquoise glacial lagoon beneath snow-capped Mount Salkantay.',
        },
      ],
      savingTips: [
        {
          it: 'Prenota i biglietti ufficiali di Machu Picchu (Circuito 2 è il più completo) con 2–3 mesi di anticipo sul portale governativo per evitare pacchetti cari.',
          en: 'Reserve official Machu Picchu tickets (Circuit 2 is the most complete) 2–3 months ahead on the government portal to avoid pricy resellers.',
        },
        {
          it: 'Raggiungi i villaggi della Valle Sacra usando i colectivos locali (minivan condivisi da Calle Pavitos) spendendo pochi euro invece di tour privati.',
          en: 'Ride local colectivos (shared vans from Calle Pavitos) to explore Sacred Valley towns for a fraction of tour prices.',
        },
        {
          it: 'Scegli il Boleto Turístico Parcial se hai solo 3–4 giorni, invece del pass completo valido 10 giorni.',
          en: 'Buy the partial Boleto Turístico if staying 3–4 days instead of overpaying for the 10-day full circuit pass.',
        },
      ],
      idealPaceNote: {
        it: 'Dormi prima nella Valle Sacra (più bassa di 600 m rispetto a Cusco) per acclimatarti meglio, poi visita Machu Picchu e chiudi a Cusco.',
        en: 'Sleep in the lower-elevation Sacred Valley first to acclimatize smoothly, visit Machu Picchu next, and finish exploring Cusco.',
      },
    },
  },
  {
    id: 'cartagena',
    name: { it: 'Cartagena', en: 'Cartagena' },
    country: { it: 'Colombia', en: 'Colombia' },
    countryIsoA3: 'COL',
    continent: 'americas',
    zoneId: 'latin-america',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 10.3910, lng: -75.4794 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [12, 1, 2, 3, 4],
    bestSeasonNote: {
      it: 'Da dicembre ad aprile soffia la brezza caraibica e le piogge sono rare; maggio-novembre è più umido ma più tranquillo e conveniente.',
      en: 'December–April brings refreshing trade winds and dry skies; May–November is more humid yet calmer and better value.',
    },
    vibes: ['history', 'beach', 'food', 'nightlife'],
    tagline: {
      it: 'Gioiello coloniale fortificato sul Mar dei Caraibi tra balconi di bouganville, musica salsa e isole coralline.',
      en: 'Walled Caribbean jewel of bougainvillea-draped balconies, sizzling salsa nights, and coral-island escapes.',
    },
    overview: {
      it: 'Patrimonio UNESCO affacciato sulle acque turchesi dei Caraibi colombiani, Cartagena incanta con la sua Città Murata dai colori pastello, la vivace street art di Getsemaní e i tramonti dorati sulle mura seicentesche.',
      en: 'A UNESCO-listed fortress city on Colombia’s Caribbean coast, Cartagena enchants with pastel colonial alleys inside the Walled City, vibrant murals in Getsemaní, and glowing sunsets atop 17th-century ramparts.',
    },
    accentColor: '#f59e0b',
    dailyCostsEur: {
      budget: { accommodation: 8, food: 6, transport: 2, activities: 3, extras: 1 },
      comfort: { accommodation: 27, food: 14, transport: 4, activities: 7, extras: 4 },
      luxury: { accommodation: 105, food: 38, transport: 10, activities: 16, extras: 9 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Cartagena',
        url: 'https://www.budgetyourtrip.com/colombia/cartagena',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $22 budget / $61 comfort / $194 lusso.',
          en: 'Real daily traveler averages: $22 budget / $61 mid-range / $194 luxury.',
        },
      },
      {
        name: 'Numbeo — Cartagena',
        url: 'https://www.numbeo.com/cost-of-living/in/Cartagena',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per ristoranti, taxi e servizi in COP.',
          en: 'Local price reference for restaurants, taxis, and services in COP.',
        },
      },
      {
        name: 'Colombia Travel',
        url: 'https://colombia.travel/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale della Colombia (ProColombia).',
          en: 'Official tourism portal of Colombia (ProColombia).',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Ciudad Amurallada & Las Murallas', en: 'Walled City & Historic Ramparts' },
        description: {
          it: 'Labirinto di vicoli coloniali, piazze alberate, la Torre del Reloj e 11 km di mura storiche ideali per passeggiare al tramonto.',
          en: 'Labyrinth of colonial plazas, the yellow Clock Tower, and 11 km of stone fortifications built for golden-hour strolls.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Quartiere Getsemaní & Plaza de la Trinidad', en: 'Getsemaní & Plaza de la Trinidad' },
        description: {
          it: 'Ex quartiere popolare oggi cuore artistico della città, celebre per vicoli con ombrelli colorati, murales e vita serale in piazza.',
          en: 'Once working-class barrio turned creative soul of Cartagena, filled with murals, umbrella-canopied lanes, and nightly plaza life.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Arte & Nightlife', en: 'Art & Nightlife' },
      },
      {
        name: { it: 'Castillo San Felipe de Barajas', en: 'Castillo San Felipe de Barajas' },
        description: {
          it: 'La più imponente fortezza spagnola delle Americhe, con gallerie sotterranee e panorama completo su centro storico e baia.',
          en: 'The grandest Spanish colonial fortress in the Americas, featuring winding tunnels and sweeping views across bay and old town.',
        },
        durationHours: 2,
        estimatedCostEur: 8,
        category: { it: 'Storia & Panorama', en: 'History & Views' },
      },
      {
        name: { it: 'Isole del Rosario (escursione in barca)', en: 'Rosario Islands Boat Excursion' },
        description: {
          it: 'Arcipelago corallino a 45 minuti di motoscafo con acque cristalline perfette per snorkeling e relax lontano dal caldo cittadino.',
          en: 'Coral archipelago 45 minutes by speedboat offering crystal-clear snorkeling reefs and tranquil white-sand coves.',
        },
        durationHours: 7,
        estimatedCostEur: 40,
        category: { it: 'Mare & Natura', en: 'Beach & Nature' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Ceviche Caraibico & Cazuela de Mariscos', en: 'Caribbean Ceviche & Cazuela de Mariscos' },
        description: {
          it: 'Gamberi o pesce bianco marinati in lime, cipolla rossa e coriandolo, oppure zuppa cremosa di frutti di mare al latte di cocco.',
          en: 'Zesty lime-cured shrimp ceviche or velvety coconut-milk seafood stew served with crispy plantain patacones.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'La Cevichería nella Città Murata o Cande per la cucina cartagenera tradizionale.',
          en: 'La Cevichería inside the Walled City or Cande for traditional coastal Cartagena cuisine.',
        },
      },
      {
        dish: { it: 'Arepa de Huevo & Carimañolas', en: 'Arepa de Huevo & Carimañolas' },
        description: {
          it: 'Street food tipico della costa: arepa di mais dorata e croccante con un uovo cotto all’interno e salsa piccante suero.',
          en: 'Iconic coastal street snack: crisp fried corn arepa concealing a cooked egg inside, served with tangy coastal sauce.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Banchi serali attorno a Plaza de la Trinidad a Getsemaní o Portal de los Dulces.',
          en: 'Evening street carts around Getsemaní’s Plaza de la Trinidad or Portal de los Dulces.',
        },
      },
      {
        dish: { it: 'Pesce Fritto Intero con Arroz con Coco', en: 'Whole Fried Red Snapper & Coconut Rice' },
        description: {
          it: 'Pargo rosso croccante servito con il celebre riso caramellato al cocco, insalata fresca e patacones di platano verde.',
          en: 'Crispy whole red snapper paired with signature sweet-savory coconut rice, salad, and fried green plantains.',
        },
        avgPriceEur: 13,
        whereToTry: {
          it: 'La Mulata nel centro storico o i chioschi sulla spiaggia delle Isole del Rosario.',
          en: 'La Mulata in the old town or beachfront kitchens on the Rosario Islands.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Incrocio vibrante di radici afro-caraibiche, indigene e spagnole: la musica champeta e salsa risuona dalle porte aperte e l’accoglienza è calorosa e musicale.',
        en: 'A vibrant crossroads of Afro-Caribbean, indigenous, and Spanish roots where champeta and salsa pour from open doorways.',
      },
      customs: [
        {
          it: 'Nelle piazze le celebri palenqueras in abiti variopinti offrono frutta e foto: concorda sempre una piccola mancia prima di scattare.',
          en: 'Colorful fruit vendors (palenqueras) are icons of Cartagena—always agree on a modest tip before taking photos with them.',
        },
        {
          it: 'I taxi non hanno tassametro: chiedi e conferma sempre il prezzo della corsa prima di salire a bordo.',
          en: 'Taxis do not run meters—always ask and agree on the fare upfront before hopping in.',
        },
        {
          it: 'Nei ristoranti viene spesso chiesto “¿Desea incluir el servicio?” (10% di mancia volontaria), che puoi confermare o modulare.',
          en: 'Servers will ask “¿Desea incluir el servicio?” (an optional 10% tip); it’s customary to accept for good service.',
        },
      ],
      phrase: {
        local: '¡Con mucho gusto!',
        pronunciation: 'kon mu-cho gu-sto',
        meaning: {
          it: '“Con molto piacere!” — risposta caldissima che sentirai ovunque in Colombia dopo ogni “grazie”.',
          en: '“With great pleasure!” — the warm Colombian reply you’ll hear everywhere after saying thank you.',
        },
      },
      localCurrency: 'COP ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Café Havana a Getsemaní: locale leggendario con musica salsa dal vivo eseguita da band eccezionali fino a tarda notte.',
          en: 'Café Havana in Getsemaní: legendary live-music hall where top salsa bands play into the early hours.',
        },
        {
          it: 'Convento de la Popa: monastero seicentesco sul punto più alto della città con chiostro fiorito e vista panoramica totale.',
          en: 'Convento de la Popa: hilltop 17th-century monastery featuring a flower-filled cloister and sweeping city views.',
        },
        {
          it: 'Mercado de Bazurto (con guida locale): il vero ventre popolare di Cartagena tra spezie, frutti tropicali e pescherie rumorose.',
          en: 'Mercado de Bazurto (best with a local guide): Cartagena’s raw, energetic local market of tropical produce and seafood.',
        },
      ],
      dayTrips: [
        {
          it: 'San Basilio de Palenque (1h15 in auto): prima comunità libera di schiavi africani nelle Americhe, patrimonio culturale UNESCO vivo.',
          en: 'San Basilio de Palenque (75 min by car): the first free African town in the Americas, renowned for UNESCO-recognized heritage.',
        },
        {
          it: 'Playa Blanca su Isla Barú (1h in barca o auto): lunga striscia di sabbia bianca caraibica (meglio al mattino presto o pernottando).',
          en: 'Playa Blanca on Isla Barú (1 hr by boat or car): powdery turquoise-water beach best enjoyed early morning or overnight.',
        },
      ],
      savingTips: [
        {
          it: 'Alloggia a Getsemaní anziché dentro la Ciudad Amurallada: sei a 5 minuti a piedi dal centro con prezzi più accessibili e atmosfera più autentica.',
          en: 'Stay in Getsemaní instead of inside the Walled City—you’re a 5-minute walk from everything at friendlier prices.',
        },
        {
          it: 'Goditi il tramonto sulle mura di fronte a Café del Mar portando una bevanda fresca dal negozio invece di pagare i prezzi da cocktail bar.',
          en: 'Watch sunset right along the stone ramparts beside Café del Mar with a cold drink from a local shop rather than pricey bar markups.',
        },
        {
          it: 'A pranzo scegli il “menú ejecutivo” nei ristoranti locali di Getsemaní (zuppa, piatto principale e succo fresco a 4–6 €).',
          en: 'Order the weekday “menú ejecutivo” lunch in Getsemaní—soup, main, and fresh juice for €4–6.',
        },
      ],
      idealPaceNote: {
        it: 'Esplora vicoli e fortezze la mattina presto o dopo le 16:00 per evitare il caldo tropicale di mezzogiorno; 3 giorni coprono centro storico e una giornata alle isole.',
        en: 'Walk the old town early morning or after 4 PM to beat midday Caribbean heat; 3 days neatly pairs historic streets with an island day.',
      },
    },
  },
  {
    id: 'san-francisco',
    name: { it: 'San Francisco', en: 'San Francisco' },
    country: { it: 'Stati Uniti', en: 'United States' },
    countryIsoA3: 'USA',
    continent: 'americas',
    zoneId: 'north-america',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    idealDays: 4,
    minDays: 3,
    maxDays: 7,
    bestMonths: [9, 10, 4, 5, 6],
    bestSeasonNote: {
      it: 'Settembre e ottobre regalano il miglior sole e la minor nebbia (Indian Summer); l’estate è spesso ventosa e fresca, quindi vestiti sempre a strati.',
      en: 'September and October bring the clearest skies and warmest Indian Summer days; summer is notoriously foggy and breezy, so always pack layers.',
    },
    vibes: ['architecture', 'culture', 'food', 'nature'],
    tagline: {
      it: 'Colline vertiginose, tram storici, il Golden Gate avvolto dalla nebbia e una delle cucine più creative del Pacifico.',
      en: 'Steep hillside avenues, ringing cable cars, the fog-kissed Golden Gate, and one of the Pacific’s most inventive food scenes.',
    },
    overview: {
      it: 'Racchiusa su una penisola tra l’Oceano Pacifico e la sua baia leggendaria, San Francisco concentra in pochi chilometri le case vittoriane di Alamo Square, la storia di Chinatown e Mission, parchi costieri selvaggi e l’innovazione californiana.',
      en: 'Set on a dramatic peninsula between the Pacific and San Francisco Bay, the city packs Painted Lady Victorians, historic Chinatown and Mission murals, wild coastal headlands, and Californian culinary craft into one walkable grid.',
    },
    accentColor: '#e11d48',
    dailyCostsEur: {
      budget: { accommodation: 45, food: 24, transport: 8, activities: 10, extras: 5 },
      comfort: { accommodation: 132, food: 52, transport: 14, activities: 20, extras: 12 },
      luxury: { accommodation: 365, food: 122, transport: 30, activities: 40, extras: 22 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — San Francisco',
        url: 'https://www.budgetyourtrip.com/united-states-of-america/san-francisco',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $100 budget / $251 comfort / $631 lusso.',
          en: 'Real daily traveler averages: $100 budget / $251 mid-range / $631 luxury.',
        },
      },
      {
        name: 'Numbeo — San Francisco',
        url: 'https://www.numbeo.com/cost-of-living/in/San-Francisco',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, trasporti Muni/BART e servizi in USD.',
          en: 'Local cost reference for dining, Muni/BART fares, and daily services in USD.',
        },
      },
      {
        name: 'San Francisco Travel',
        url: 'https://www.sftravel.com/',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di San Francisco per quartieri, musei ed eventi.',
          en: 'Official San Francisco tourism association for neighborhoods, museums, and events.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Golden Gate Bridge, Crissy Field & Presidio', en: 'Golden Gate Bridge, Crissy Field & Presidio' },
        description: {
          it: 'Attraversamento a piedi o in bici del celebre ponte arancione-vermiglio partendo dalla passeggiata sulla baia fino a Sausalito.',
          en: 'Walk or cycle across the iconic International Orange suspension span from breezy Crissy Field toward Sausalito.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Icona & Panorama', en: 'Landmark & Views' },
      },
      {
        name: { it: 'Isola di Alcatraz', en: 'Alcatraz Island' },
        description: {
          it: 'Traversata in traghetto verso l’ex penitenziario di massima sicurezza con un’audioguida premiata narrata da ex guardie e detenuti.',
          en: 'Bay ferry to the legendary former maximum-security prison, brought vividly to life by an acclaimed audio tour.',
        },
        durationHours: 3.5,
        estimatedCostEur: 42,
        category: { it: 'Storia & Cultura', en: 'History & Culture' },
      },
      {
        name: { it: 'Chinatown, North Beach & Cable Cars', en: 'Chinatown, North Beach & Historic Cable Cars' },
        description: {
          it: 'La Chinatown più antica del Nord America affiancata allo storico quartiere italiano dei poeti Beat e ai celebri tram a cavo.',
          en: 'North America’s oldest Chinatown bordering Little Italy’s Beat Generation bookshops and clanging hillside cable cars.',
        },
        durationHours: 3.5,
        estimatedCostEur: 8,
        category: { it: 'Quartieri & Storia', en: 'Neighborhoods & History' },
      },
      {
        name: { it: 'Mission District, Dolores Park & Painted Ladies', en: 'Mission District, Dolores Park & Painted Ladies' },
        description: {
          it: 'Vicoli ricoperti di murales politici (Clarion e Balmy Alley), sole sul prato di Dolores Park e le celebri case vittoriane di Alamo Square.',
          en: 'Vibrant political murals along Clarion and Balmy alleys, sunny hilltop picnics at Dolores Park, and Alamo Square’s Victorians.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Arte & Architettura', en: 'Art & Architecture' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Mission-Style Burrito', en: 'Mission-Style Burrito' },
        description: {
          it: 'Grande tortilla di farina cotta al vapore e farcita al momento con carne asada o carnitas, riso, fagioli, guacamole e salsa piccante.',
          en: 'Oversized steamed flour tortilla tightly wrapped around grilled carne asada or carnitas, rice, beans, guacamole, and salsa.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'La Taquería o El Farolito su Mission Street nel cuore del Mission District.',
          en: 'La Taquería or El Farolito along Mission Street in the heart of the Mission District.',
        },
      },
      {
        dish: { it: 'Clam Chowder in Sourdough Bread Bowl & Dungeness Crab', en: 'Sourdough Clam Chowder & Dungeness Crab' },
        description: {
          it: 'Zuppa cremosa di vongole servita nel tipico pane a lievitazione naturale di San Francisco, accanto al granchio locale di stagione.',
          en: 'Velvety clam chowder ladled into tangy San Francisco sourdough bread, alongside sweet Pacific Dungeness crab.',
        },
        avgPriceEur: 16,
        whereToTry: {
          it: 'Ferry Building Marketplace (Hog Island Oyster Co.) o Boudin Bakery lungo l’Embarcadero.',
          en: 'Ferry Building Marketplace (Hog Island Oyster Co.) or Boudin Bakery along the waterfront.',
        },
      },
      {
        dish: { it: 'Dim Sum & Cioppino Italo-Californiano', en: 'Chinatown Dim Sum & San Francisco Cioppino' },
        description: {
          it: 'Ravioli al vapore e bao sfornati ogni minuto a Chinatown, oppure la storica zuppa di pesce nata dai pescatori liguri di North Beach.',
          en: 'Steaming dumplings and buns pulled fresh in Chinatown, or hearty tomato seafood cioppino born among North Beach fishermen.',
        },
        avgPriceEur: 18,
        whereToTry: {
          it: 'Good Mong Kok Bakery per dim sum d’asporto o Sotto Mare a North Beach per il cioppino.',
          en: 'Good Mong Kok Bakery for takeaway dim sum or Sotto Mare in North Beach for cioppino.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città progressista, anticonformista e fieramente legata alla natura e alla gastronomia locale: dai pionieri della Beat Generation e della controcultura anni ’60 fino alla rivoluzione digitale.',
        en: 'Progressive, fiercely independent, and deeply rooted in local produce and counterculture—bridging Beat poetry, 1960s activism, and modern tech.',
      },
      customs: [
        {
          it: 'I microclimi cambiano da un isolato all’altro: al Mission può esserci sole caldo mentre al Golden Gate tira aria gelida — porta sempre una felpa o giacca antivento.',
          en: 'Microclimates shift block by block—sunny in the Mission can mean chilly fog by the Golden Gate, so always carry a windbreaker.',
        },
        {
          it: 'La mancia al ristorante è del 18–20% e molti locali applicano una piccola voce “SF Mandate” (circa 4–6%) per l’assistenza sanitaria dei lavoratori.',
          en: 'Restaurant tipping is 18–20%, and many checks include a small “SF Mandate” surcharge supporting employee healthcare.',
        },
        {
          it: 'Se noleggi un’auto non lasciare mai borse o oggetti visibili all’interno: usa piuttosto Muni, BART e passeggiate nei quartieri.',
          en: 'Never leave bags or valuables visible inside a parked rental car; San Francisco is far easier explored by Muni, BART, and foot.',
        },
      ],
      phrase: {
        local: 'Karl the Fog',
        pronunciation: 'karl dhe fog',
        meaning: {
          it: 'Il soprannome affettuoso con cui i residenti chiamano la celebre nebbia estiva che avvolge la baia e il Golden Gate.',
          en: 'The affectionate local nickname for the iconic marine fog bank rolling over the Golden Gate.',
        },
      },
      localCurrency: 'USD ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Lands End Trail & Sutro Baths: sentiero costiero gratuito tra cipressi nodosi, rovine di bagni ottocenteschi e viste drammatiche sul Golden Gate.',
          en: 'Lands End Trail & Sutro Baths: dramatic free coastal hike weaving through twisted cypresses past 19th-century bathhouse ruins.',
        },
        {
          it: '16th Avenue Tiled Steps & Grandview Park: scalinata a mosaico spettacolare nel quartiere Sunset che conduce a un panorama a 360°.',
          en: '16th Avenue Tiled Steps & Grandview Park: dazzling mosaic stairway in the Sunset climbing to a sweeping 360-degree hilltop view.',
        },
        {
          it: 'Musée Mécanique al Pier 45: collezione gratuita di oltre 300 antichi giochi meccanici a gettoni funzionanti dall’inizio del ’900.',
          en: 'Musée Mécanique at Pier 45: free interactive hall of 300+ antique penny arcades and mechanical marvels.',
        },
      ],
      dayTrips: [
        {
          it: 'Muir Woods & Sausalito (45 min oltre il Golden Gate): sequoie costiere giganti e pranzo sul porticciolo con rientro in traghetto verso il Ferry Building.',
          en: 'Muir Woods & Sausalito (45 min across the bridge): ancient coastal redwoods paired with waterfront lunch and a bay ferry return.',
        },
        {
          it: 'Napa Valley o Sonoma (1h15 a nord): colline di vigneti californiani, degustazioni in cantina e cucina farm-to-table.',
          en: 'Napa Valley or Sonoma (1 hr 15 min north): rolling California wine country with boutique tastings and farm-to-table dining.',
        },
      ],
      savingTips: [
        {
          it: 'Prenota i biglietti di Alcatraz esclusivamente tramite Alcatraz City Cruises con 4–6 settimane di anticipo per pagare il prezzo ufficiale.',
          en: 'Book Alcatraz tickets exclusively through Alcatraz City Cruises 4–6 weeks ahead to pay official rates without tour markups.',
        },
        {
          it: 'Usa il Muni Visitor Passport giornaliero (tram storici F-Market, bus e metro) e aggiungi la carta Clipper direttamente su Apple/Google Wallet.',
          en: 'Load a Clipper Card onto your phone wallet or grab a Muni Day Pass for affordable rides across buses, streetcars, and metro.',
        },
        {
          it: 'Sfrutta il Golden Gate Park (Giardino del Tè Giapponese gratuito in fasce mattutine selezionate) e i numerosi panorami gratuiti come Twin Peaks e Coit Tower.',
          en: 'Enjoy free views from Twin Peaks and Battery Spencer, plus free early-morning slots at the Japanese Tea Garden.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono di alternare iconici quartieri collinari, Alcatraz, Golden Gate Park e una gita oltre il ponte verso Sausalito o Muir Woods.',
        en: 'Four days smoothly pairs hillside neighborhoods, Alcatraz, Golden Gate Park, and a Marin Headlands or Sausalito escape.',
      },
    },
  },
  {
    id: 'montreal',
    name: { it: 'Montréal', en: 'Montreal' },
    country: { it: 'Canada', en: 'Canada' },
    countryIsoA3: 'CAN',
    continent: 'americas',
    zoneId: 'north-america',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 45.5017, lng: -73.5673 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [5, 6, 7, 8, 9, 10],
    bestSeasonNote: {
      it: 'Da maggio a settembre la città esplode di festival (Jazz, Mural, Just for Laughs) e terrazze all’aperto; ottobre incanta col foliage del Mont-Royal.',
      en: 'May–September buzzes with open-air patios and iconic festivals (Jazz, Mural); October paints Mont-Royal in fiery autumn foliage.',
    },
    vibes: ['culture', 'food', 'architecture', 'nightlife'],
    tagline: {
      it: 'Anima francofona e creatività nordamericana: vicoli acciottolati, bagel cotti a legna, mercati vivaci e festival tutto l’anno.',
      en: 'Francophone joie de vivre meets North American edge—cobblestone lanes, wood-fired bagels, bustling markets, and non-stop festivals.',
    },
    overview: {
      it: 'Sorta su un’isola nel fiume San Lorenzo attorno alla collina verde del Mont-Royal, Montréal fonde il fascino europeo della Vieux-Montréal con l’energia bohémien del Plateau, le scale esterne in ferro battuto di Mile End e una scena gastronomica tra le migliori del continente.',
      en: 'Built on an island in the St. Lawrence River around leafy Mount Royal, Montreal blends Old Montreal’s European stone charm with the Plateau’s spiral staircases, Mile End’s artisan bakeries, and one of North America’s finest food scenes.',
    },
    accentColor: '#3b82f6',
    dailyCostsEur: {
      budget: { accommodation: 40, food: 22, transport: 7, activities: 9, extras: 5 },
      comfort: { accommodation: 120, food: 48, transport: 11, activities: 18, extras: 11 },
      luxury: { accommodation: 340, food: 112, transport: 26, activities: 34, extras: 20 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Montreal',
        url: 'https://www.budgetyourtrip.com/canada/montreal',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $90 budget / $227 comfort / $580 lusso.',
          en: 'Real daily traveler averages: $90 budget / $227 mid-range / $580 luxury.',
        },
      },
      {
        name: 'Numbeo — Montreal',
        url: 'https://www.numbeo.com/cost-of-living/in/Montreal',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per ristoranti, caffè e trasporti STM in CAD.',
          en: 'Local price benchmark for dining, cafés, and STM transit in CAD.',
        },
      },
      {
        name: 'Tourisme Montréal',
        url: 'https://www.mtl.org/en',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di Montréal per festival, quartieri e gastronomia.',
          en: 'Official Montreal tourism board for festivals, neighborhoods, and dining.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Vieux-Montréal & Basilica di Notre-Dame', en: 'Old Montreal & Notre-Dame Basilica' },
        description: {
          it: 'Strade acciottolate del XVII secolo affacciate sul Vecchio Porto e la straordinaria navata blu-oro della basilica neogotica.',
          en: '17th-century cobblestone streets along the Old Port anchored by the luminous cobalt-and-gold interior of Notre-Dame Basilica.',
        },
        durationHours: 3.5,
        estimatedCostEur: 11,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Parco del Mont-Royal & Belvedere Kondiaronk', en: 'Mount Royal Park & Kondiaronk Belvedere' },
        description: {
          it: 'Il grande parco progettato da Frederick Law Olmsted con sentieri boscosi che portano al miglior panorama sullo skyline e sul fiume.',
          en: 'Frederick Law Olmsted’s forested hilltop park culminating at the grand chalet terrace overlooking downtown and the St. Lawrence.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Natura & Panorama', en: 'Nature & Views' },
      },
      {
        name: { it: 'Plateau-Mont-Royal & Mile End', en: 'Plateau-Mont-Royal & Mile End' },
        description: {
          it: 'Case colorate con tipiche scale esterne a chiocciola, murales lungo Boulevard Saint-Laurent, librerie, torrefazioni e forni di bagel.',
          en: 'Tree-lined streets of wrought-iron spiral staircases, Saint-Laurent street art, indie roasters, and 24-hour wood-fired bagel shops.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Quartieri & Design', en: 'Neighborhoods & Design' },
      },
      {
        name: { it: 'Mercato Jean-Talon & Little Italy', en: 'Jean-Talon Market & Little Italy' },
        description: {
          it: 'Uno dei più grandi mercati all’aperto del Nord America, tripudio di formaggi del Québec, sciroppo d’acero, frutti di bosco e caffetterie.',
          en: 'One of North America’s largest open-air produce markets, bursting with Quebec cheeses, maple treats, berries, and espresso bars.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Food & Mercati', en: 'Food & Markets' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Smoked Meat Sandwich & Poutine del Québec', en: 'Montreal Smoked Meat & Authentic Poutine' },
        description: {
          it: 'Punta di petto speziata e affumicata tagliata a mano su pane di segale con senape, oppure patatine dorate con cagliata fresca e gravy.',
          en: 'Peppery, hand-sliced brisket stacked on rye with yellow mustard, or crisp fries buried in squeaky curds and hot gravy.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'Schwartz’s Deli su Saint-Laurent per lo smoked meat e La Banquise o Ma Poule Mouillée per la poutine.',
          en: 'Schwartz’s Deli on Saint-Laurent for smoked meat and La Banquise or Ma Poule Mouillée for poutine.',
        },
      },
      {
        dish: { it: 'Bagel di Montréal Cotti a Legna', en: 'Wood-Fired Montreal Bagels' },
        description: {
          it: 'Più sottili, croccanti e leggermente dolci dei bagel newyorkesi, bolliti in acqua al miele e cotti al forno a legna con semi di sesamo.',
          en: 'Thinner, chewier, and subtly sweet—boiled in honeyed water and baked in wood-fired ovens coated with sesame or poppy seeds.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'St-Viateur Bagel o Fairmount Bagel nel quartiere Mile End (sfornati caldi a tutte le ore).',
          en: 'St-Viateur Bagel or Fairmount Bagel in Mile End (pulled piping hot straight from the oven).',
        },
      },
      {
        dish: { it: 'Bistrot Québécois “Apportez Votre Vin”', en: 'Quebec Bistro & “Bring Your Own Wine” Dining' },
        description: {
          it: 'Cucina stagionale creativa con prodotti locali (anatra, formaggi artigianali, frutti di mare del San Lorenzo) in locali informali e curati.',
          en: 'Inventive seasonal Quebecois cooking featuring duck, local cheeses, and St. Lawrence seafood in lively neighborhood bistros.',
        },
        avgPriceEur: 24,
        whereToTry: {
          it: 'I bistrot di Rue Duluth e Rue Prince-Arthur o L’Express su Rue Saint-Denis.',
          en: 'BYOW bistros along Rue Duluth and Rue Prince-Arthur, or classic French brasserie L’Express on Saint-Denis.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città bilingue e profondamente conviviale dove il francese quebecchese convive con una scena artistica, musicale e culinaria cosmopolita e rilassata.',
        en: 'Bilingual and warmly convivial—Quebecois French meets a laid-back, deeply creative music, design, and culinary community.',
      },
      customs: [
        {
          it: 'Inizia sempre con un cordiale “Bonjour!” entrando nei negozi o nei caffè: la maggior parte dei locali passa poi subito all’inglese se serve.',
          en: 'Always open with a friendly “Bonjour!” in shops and cafés—locals happily switch to English if needed, and appreciate the courtesy.',
        },
        {
          it: 'Le tasse in Québec (TPS + TVQ, circa 14,975%) si aggiungono al prezzo esposto; al ristorante si lascia il 15–18% di mancia sul totale pre-tasse.',
          en: 'Quebec sales taxes (~14.975%) are added at checkout; tip 15–18% on the pre-tax subtotal at sit-down restaurants.',
        },
        {
          it: 'D’estate molte strade principali (Mont-Royal, Wellington, Saint-Denis) diventano isole pedonali piene di installazioni e tavolini all’aperto.',
          en: 'In summer, major arteries like Avenue du Mont-Royal and Rue Wellington become car-free pedestrian plazas lined with patios.',
        },
      ],
      phrase: {
        local: 'Bonjour-Hi! / Bienvenue',
        pronunciation: 'bon-zhur hai / byen-ve-nu',
        meaning: {
          it: 'Il saluto bilingue tipico di Montréal e “Prego / Benvenuto” (usato in Québec come risposta a “Merci”).',
          en: 'Montreal’s signature bilingual greeting and “You’re welcome” (Quebec French response to “Merci”).',
        },
      },
      localCurrency: 'CAD ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Tam-Tams del Mont-Royal (domenica pomeriggio d’estate): raduno gratuito di percussionisti, ballerini e picnic ai piedi della statua di Sir George-Étienne Cartier.',
          en: 'Sunday Tam-Tams on Mount Royal (summer): joyful, free open-air drum circle, picnics, and dancing beneath the trees.',
        },
        {
          it: 'Habitat 67 & Canal de Lachine: celebre complesso architettonico modulare affacciato sul fiume e pista ciclabile fino al Mercato Atwater.',
          en: 'Habitat 67 & Lachine Canal: iconic Brutalist stacked-cube housing paired with a breezy bike path to Atwater Market.',
        },
        {
          it: 'Bota Bota Spa-sur-l’Eau: circuito termale nordico ricavato in un ex traghetto ancorato nel Vecchio Porto con vista sullo skyline.',
          en: 'Bota Bota Spa-sur-l’Eau: Nordic thermal spa aboard a moored ferry in the Old Port overlooking the skyline.',
        },
      ],
      dayTrips: [
        {
          it: 'Città di Québec (3h di treno VIA Rail o auto): l’unica città fortificata a nord del Messico, con il maestoso Château Frontenac.',
          en: 'Québec City (3 hrs by VIA Rail or car): North America’s only walled city north of Mexico, crowned by Château Frontenac.',
        },
        {
          it: 'Mont-Tremblant & Monti Laurenziani (1h45 a nord): laghi cristallini, sentieri nei boschi d’aceri e villaggio alpino.',
          en: 'Mont-Tremblant & Laurentian Mountains (1 hr 45 min north): pristine lakes, maple-forest trails, and an alpine village.',
        },
      ],
      savingTips: [
        {
          it: 'Usa il bus 747 dall’aeroporto Trudeau (circa 8 €, valido 24 ore su tutta la metro e bus STM) invece dei taxi a tariffa fissa da 35+ €.',
          en: 'Ride the 747 Express bus from Trudeau Airport (~€8, including a full 24-hour STM metro/bus pass) instead of pricey flat-rate taxis.',
        },
        {
          it: 'Cena nei ristoranti “Apportez Votre Vin” portando una bottiglia presa alla SAQ per risparmiare notevolmente sul conto della serata.',
          en: 'Dine at “Apportez Votre Vin” (BYOW) bistros with a bottle from the SAQ liquor store to cut dinner costs substantially.',
        },
        {
          it: 'Noleggia una bicicletta BIXI per collegare Vecchio Porto, Canal de Lachine, Plateau e Parco Jean-Drapeau spendendo pochissimo.',
          en: 'Use BIXI city bikes to glide along Montreal’s world-class separated bike lanes between Old Port, Plateau, and Lachine Canal.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni danno il ritmo perfetto per vivere Vieux-Montréal, Plateau, Mile End, il Mont-Royal e una giornata di mercati e bici lungo il canale.',
        en: 'Four days hits the sweet spot for Old Montreal, Plateau, Mile End, Mount Royal, and leisurely canal cycling and market tastings.',
      },
    },
  },
  {
    id: 'oaxaca',
    name: { it: 'Oaxaca', en: 'Oaxaca' },
    country: { it: 'Messico', en: 'Mexico' },
    countryIsoA3: 'MEX',
    continent: 'americas',
    zoneId: 'north-america',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 17.0732, lng: -96.7266 },
    idealDays: 4,
    minDays: 3,
    maxDays: 7,
    bestMonths: [10, 11, 2, 3, 4, 7],
    bestSeasonNote: {
      it: 'Ottobre-novembre regala il Día de los Muertos più autentico del Messico e clima asciutto; febbraio-aprile è luminoso e luglio ospita la Guelaguetza.',
      en: 'October–November hosts Mexico’s most soulful Día de los Muertos under dry skies; Feb–Apr is crisp and July shines with Guelaguetza.',
    },
    vibes: ['food', 'culture', 'history', 'nature'],
    tagline: {
      it: 'Capitale gastronomica e artigianale del Messico: i sette mole, mezcal affumicato, rovine zapoteche e cortili in pietra verde.',
      en: 'Mexico’s culinary and artisan soul—seven complex moles, smoky mezcal, Zapotec hilltop ruins, and carved green-stone courtyards.',
    },
    overview: {
      it: 'Incastonata in una valle montana a 1.550 metri, Oaxaca de Juárez incanta con facciate color terracotta e indaco, mercati profumati di cacao e peperoncini, tessitori zapotechi e la culla mondiale del mezcal artigianale.',
      en: 'Cradled in a highland valley at 1,550 meters, Oaxaca de Juárez enchants with terracotta and indigo facades, cacao-scented markets, Zapotec weaving villages, and the global homeland of artisanal mezcal.',
    },
    accentColor: '#d97706',
    dailyCostsEur: {
      budget: { accommodation: 7, food: 6, transport: 2, activities: 2, extras: 1 },
      comfort: { accommodation: 22, food: 13, transport: 4, activities: 5, extras: 3 },
      luxury: { accommodation: 64, food: 28, transport: 8, activities: 12, extras: 6 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Oaxaca',
        url: 'https://www.budgetyourtrip.com/mexico/oaxaca',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $20 budget / $51 comfort / $129 lusso.',
          en: 'Real daily traveler averages: $20 budget / $51 mid-range / $129 luxury.',
        },
      },
      {
        name: 'Numbeo — Oaxaca',
        url: 'https://www.numbeo.com/cost-of-living/in/Oaxaca',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per mercati, pasti e trasporti in MXN.',
          en: 'Local price reference for markets, dining, and transit in MXN.',
        },
      },
      {
        name: 'Visit México — Oaxaca',
        url: 'https://www.visitmexico.com/en/oaxaca',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Messico dedicato allo stato e alla città di Oaxaca.',
          en: 'Official Mexico tourism portal for Oaxaca city and state.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Templo de Santo Domingo & Giardino Etnobotanico', en: 'Templo de Santo Domingo & Ethnobotanical Garden' },
        description: {
          it: 'Capolavoro barocco rivestito d’oro affiancato da un magnifico giardino di cactus monumentali e piante sacre di Oaxaca.',
          en: 'Gilded Baroque church masterpiece paired with a stunning living garden of towering cacti and native Oaxacan flora.',
        },
        durationHours: 3,
        estimatedCostEur: 8,
        category: { it: 'Architettura & Natura', en: 'Architecture & Nature' },
      },
      {
        name: { it: 'Sito Archeologico di Monte Albán', en: 'Monte Albán Archaeological Site' },
        description: {
          it: 'Antica capitale zapoteca spianata sulla cima di una montagna oltre 2.500 anni fa, con piazze monumentali e vista a 360° sulla valle.',
          en: 'Ancient Zapotec hilltop capital leveled over 2,500 years ago, boasting grand pyramids and sweeping 360-degree valley views.',
        },
        durationHours: 3.5,
        estimatedCostEur: 5,
        category: { it: 'Storia & Archeologia', en: 'History & Archaeology' },
      },
      {
        name: { it: 'Mercati Benito Juárez & 20 de Noviembre', en: 'Benito Juárez & 20 de Noviembre Markets' },
        description: {
          it: 'Cuore gastronomico della città tra bancarelle di mole, formaggio quesillo, cioccolato macinato a pietra e il fumante Pasillo de Humo.',
          en: 'Oaxaca’s culinary pulse—mounds of mole pastes, braided quesillo cheese, stone-ground cacao, and the smoky grilled-meat corridor.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Food & Mercati', en: 'Food & Markets' },
      },
      {
        name: { it: 'Quartieri di Jalatlaco & Xochimilco', en: 'Jalatlaco & Xochimilco Neighborhoods' },
        description: {
          it: 'Vicoli acciottolati fuori dal traffico con bandierine papel picado, murales, botteghe di tessitura e caffè artigianali.',
          en: 'Peaceful cobblestone barrios draped in papel picado banners, street murals, weaving ateliers, and leafy coffee patios.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Quartieri & Arte', en: 'Neighborhoods & Art' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Mole Negro & Mole Coloradito', en: 'Mole Negro & Mole Coloradito' },
        description: {
          it: 'Salse complesse e vellutate preparate con oltre 25 ingredienti tra peperoncini affumicati, cacao, spezie e semi tostati.',
          en: 'Velvety heirloom sauces uniting 25+ ingredients—charred chilies, Oaxacan chocolate, spices, and toasted seeds—over tender poultry.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Casa Oaxaca, Las Quince Letras o i banchi storici del Mercado 20 de Noviembre.',
          en: 'Casa Oaxaca, Las Quince Letras, or beloved kitchen stalls inside Mercado 20 de Noviembre.',
        },
      },
      {
        dish: { it: 'Tlayudas & Memelas alla Brace', en: 'Chargrilled Tlayudas & Memelas' },
        description: {
          it: 'Grande tortilla croccante di mais cotta su carbone con crema di fagioli neri, quesillo filante, cavolo, avocado e carne tasajo.',
          en: 'Giant crisp toasted corn tortilla layered with black bean paste, stringy quesillo cheese, cabbage, avocado, and smoky tasajo.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Tlayudas El Negro, Libres o Memelas Doña Vale nel Mercado Central de Abastos.',
          en: 'Tlayudas El Negro, Tlayudas Libres, or Doña Vale’s legendary memela stand.',
        },
      },
      {
        dish: { it: 'Cioccolato Caldo di Oaxaca, Tejate & Mezcal Artigianale', en: 'Oaxacan Hot Chocolate, Tejate & Artisanal Mezcal' },
        description: {
          it: 'Cioccolato speziato alla cannella montato con molinillo, antica bevanda fredda di mais e cacao (tejate) e mezcal distillato in piccoli lotti.',
          en: 'Cinnamon-scented whisked hot chocolate, pre-Hispanic icy cacao-maize tejate, and small-batch wild-agave mezcal.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Mayordomo o Chocolate Soledad per il cacao e In Situ Mezcalería per una degustazione guidata.',
          en: 'Chocolate Soledad for cacao, market stalls for tejate, and In Situ Mezcalería for guided agave flights.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Uno degli stati con la più ricca eredità indigena del Messico (zapotechi, mixtechi e altre 14 comunità): l’arte popolare, la musica di banda e le feste patronali animano le strade ogni settimana.',
        en: 'Home to Mexico’s richest living indigenous heritage (Zapotec, Mixtec, and 14 other groups), where brass bands, craft guilds, and fiestas fill the streets.',
      },
      customs: [
        {
          it: 'Il mezcal si sorseggia lentamente (“a besitos”, a piccoli baci), mai tutto d’un fiato, accompagnato da fette d’arancia e sale di gusano.',
          en: 'Sip artisanal mezcal slowly (“a besitos”—little kisses), never as a shot, alongside orange slices and chili-salt.',
        },
        {
          it: 'Acquista tappeti, alebrijes e ceramica nera direttamente nei laboratori dei villaggi artigiani pagando prezzi equi al valore del lavoro manuale.',
          en: 'Buy rugs, carved alebrijes, and black pottery directly from village workshops and respect the fair value of handcraftsmanship.',
        },
        {
          it: 'Porta sempre contanti in pesos (MXN): mercati, colectivos, palenques di mezcal e botteghe familiari accettano quasi solo contanti.',
          en: 'Carry Mexican pesos in cash: markets, colectivos, rural mezcal palenques, and artisan studios rarely take cards.',
        },
      ],
      phrase: {
        local: 'Para todo mal, mezcal; y para todo bien, también',
        pronunciation: 'pa-ra to-do mal mez-kal, i pa-ra to-do byen tam-byen',
        meaning: {
          it: 'Proverbio oaxaqueño celebre: “Per ogni male, mezcal; e per ogni bene, anche”.',
          en: 'Beloved Oaxacan saying: “For everything bad, mezcal; and for everything good, too.”',
        },
      },
      localCurrency: 'MXN ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Talleres de Grabado (stamperie d’incisione): decine di collettivi grafici indipendenti sparsi nel centro con xilografie e poster straordinari.',
          en: 'Independent Printmaking Studios: dozens of artist collectives crafting bold woodcuts and political posters across downtown.',
        },
        {
          it: 'Museo Textil de Oaxaca: elegante spazio gratuito in una casa coloniale dedicato alle tecniche di tessitura indigene del Messico.',
          en: 'Oaxaca Textile Museum: serene, free museum celebrating traditional Mexican weaving and natural botanical dyes.',
        },
        {
          it: 'Mercato Domenicale di Tlacolula: uno dei mercati settimanali più antichi della Mesoamerica, dove convergono i villaggi della valle.',
          en: 'Tlacolula Sunday Market: one of Mesoamerica’s oldest living markets, drawing Zapotec villagers from across the valley.',
        },
      ],
      dayTrips: [
        {
          it: 'Hierve el Agua, Mitla & Santiago Matatlán (intera giornata): cascate pietrificate panoramiche, mosaici geometrici zapotechi e palenques di mezcal.',
          en: 'Hierve el Agua, Mitla & Mezcal Palenques (full day): cliffside petrified waterfalls, geometric Zapotec stonework, and agave distilleries.',
        },
        {
          it: 'Teotitlán del Valle & San Bartolo Coyotepec (mezza giornata): villaggi celebri per i tappeti tinti con cocciniglia e la ceramica barro negro.',
          en: 'Teotitlán del Valle & San Bartolo Coyotepec (half day): ancestral cochineal-dyed wool weavers and burnished black-clay potters.',
        },
      ],
      savingTips: [
        {
          it: 'Raggiungi Monte Albán con le navette condivise da Calle Mina (pochi euro A/R) e i villaggi della valle con i taxi colectivos bianchi e rossi.',
          en: 'Take shared vans from Calle Mina to Monte Albán for a couple of euros and ride red-and-white colectivos to valley craft villages.',
        },
        {
          it: 'Mangia nei mercati cittadini (20 de Noviembre, Sánchez Pascuas, La Merced): colazioni e pranzi oaxaqueñi indimenticabili a 3–5 €.',
          en: 'Eat at city markets like 20 de Noviembre and La Merced for unforgettable Oaxacan breakfasts and lunches at €3–5.',
        },
        {
          it: 'Partecipa a un tour gratuito a piedi nel centro e visita i musei statali gratuiti la domenica (per residenti) o i tanti spazi culturali sempre a ingresso libero.',
          en: 'Explore Oaxaca’s rich roster of always-free cultural centers, galleries, and textile museums right in the walkable historic core.',
        },
      ],
      idealPaceNote: {
        it: 'Dedica 2 giorni ai mercati, musei e quartieri di Oaxaca città e 2 giorni tra Monte Albán, Hierve el Agua e i villaggi artigiani della valle.',
        en: 'Split 4 days evenly between downtown markets, galleries, and neighborhoods, plus two valley outings to Monte Albán and craft villages.',
      },
    },
  },
  {
    id: 'medellin',
    name: { it: 'Medellín', en: 'Medellin' },
    country: { it: 'Colombia', en: 'Colombia' },
    countryIsoA3: 'COL',
    continent: 'americas',
    zoneId: 'latin-america',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 6.2442, lng: -75.5812 },
    idealDays: 4,
    minDays: 3,
    maxDays: 7,
    bestMonths: [12, 1, 2, 3, 7, 8],
    bestSeasonNote: {
      it: 'Nota come la “Città dell’Eterna Primavera” (22–26 °C tutto l’anno); dicembre-marzo e luglio-agosto sono più secchi e agosto ospita la Feria de las Flores.',
      en: 'Known as the City of Eternal Spring (22–26 °C year-round); Dec–Mar and Jul–Aug are driest, with August’s famed Flower Festival.',
    },
    vibes: ['culture', 'nature', 'nightlife', 'food'],
    tagline: {
      it: 'La Città dell’Eterna Primavera nelle Ande colombiane: funivie panoramiche, street art, caffè d’altura e innovazione urbana.',
      en: 'The City of Eternal Spring in an emerald Andean valley—hillside cable cars, bold murals, specialty coffee, and urban renewal.',
    },
    overview: {
      it: 'Adagiata nella verde Valle de Aburrá a 1.500 metri di quota, Medellín ha compiuto una delle trasformazioni urbane più straordinarie al mondo, unendo l’ospitalità calorosa dei paisas a quartieri rigogliosi come Laureles ed El Poblado.',
      en: 'Cradled in the lush Aburrá Valley at 1,500 meters, Medellin showcases one of the world’s boldest urban transformations, pairing famously warm paisa hospitality with leafy barrios like Laureles and El Poblado.',
    },
    accentColor: '#22c55e',
    dailyCostsEur: {
      budget: { accommodation: 8, food: 6, transport: 2, activities: 3, extras: 2 },
      comfort: { accommodation: 28, food: 16, transport: 5, activities: 7, extras: 4 },
      luxury: { accommodation: 110, food: 42, transport: 11, activities: 16, extras: 9 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Medellin',
        url: 'https://www.budgetyourtrip.com/colombia/medellin',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $23 budget / $65 comfort / $205 lusso.',
          en: 'Real daily traveler averages: $23 budget / $65 mid-range / $205 luxury.',
        },
      },
      {
        name: 'Numbeo — Medellin',
        url: 'https://www.numbeo.com/cost-of-living/in/Medellin',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, metro e servizi in COP.',
          en: 'Local cost benchmark for meals, Metro transit, and services in COP.',
        },
      },
      {
        name: 'Visit Medellín',
        url: 'https://medellin.travel/en/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Medellín per attrazioni, quartieri ed eventi.',
          en: 'Official Medellin tourism bureau portal for attractions, barrios, and events.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Comuna 13 & Scale Mobili Urbane', en: 'Comuna 13 & Outdoor Escalators' },
        description: {
          it: 'Simbolo mondiale di rinascita sociale: un quartiere collinare vibrante di murales, hip-hop, gallerie d’arte e viste spettacolari.',
          en: 'Global icon of social renewal—a hillside neighborhood alive with colorful murals, street dancers, indie galleries, and valley views.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Cultura & Street Art', en: 'Culture & Street Art' },
      },
      {
        name: { it: 'Metrocable verso Parque Arví', en: 'Metrocable Ride to Parque Arví' },
        description: {
          it: 'Volo silenzioso in cabinovia sopra i tetti in mattoni rossi fino alla foresta nebulosa protetta dell’altopiano di Santa Elena.',
          en: 'Soar silently by urban cable car over terracotta rooftops straight into the cool cloud-forest trails of Parque Arví.',
        },
        durationHours: 4,
        estimatedCostEur: 6,
        category: { it: 'Natura & Panorama', en: 'Nature & Views' },
      },
      {
        name: { it: 'Plaza Botero & Museo de Antioquia', en: 'Plaza Botero & Museum of Antioquia' },
        description: {
          it: 'Ventitré monumentali sculture in bronzo donate da Fernando Botero nel cuore storico, accanto al principale museo d’arte cittadino.',
          en: 'Twenty-three plump bronze sculptures gifted by native son Fernando Botero framing the city’s premier art museum.',
        },
        durationHours: 2.5,
        estimatedCostEur: 6,
        category: { it: 'Arte & Storia', en: 'Art & History' },
      },
      {
        name: { it: 'Jardín Botánico, El Poblado & Laureles', en: 'Botanical Garden, El Poblado & Laureles' },
        description: {
          it: 'Oasi gratuita di orchidee e iguane libere affiancata dai viali alberati di Laureles e dalle torrefazioni di caffè di Manila ed El Poblado.',
          en: 'Free oasis of native orchids and roaming iguanas paired with Laureles’ circular tree-lined parks and Manila’s specialty cafés.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Natura & Quartieri', en: 'Nature & Neighborhoods' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Bandeja Paisa', en: 'Traditional Bandeja Paisa' },
        description: {
          it: 'Piatto simbolo di Antioquia: fagioli rossi stufati, riso, chicharrón croccante, chorizo, platano dolce, avocado, uovo e arepa.',
          en: 'Antioquia’s legendary hearty platter combining red beans, rice, crispy pork chicharrón, chorizo, sweet plantain, avocado, and arepa.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Mondongo’s o Hacienda Junín per una versione classica e generosa.',
          en: 'Mondongo’s or classic Hacienda for a generous, authentic rendition.',
        },
      },
      {
        dish: { it: 'Buñuelos, Pandebono & Arepa de Choclo', en: 'Warm Buñuelos, Pandebono & Sweet Corn Arepa' },
        description: {
          it: 'Palline dorate al formaggio fritte al momento, pani soffici alla manioca e arepas di mais dolce con formaggio fresco fuso.',
          en: 'Warm fried cheese fritters, chewy yuca-cheese rolls, and griddled sweet-corn arepas layered with melting campesino cheese.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Panetterie di quartiere a Laureles ed Envigado o il mercato Plaza Minorista.',
          en: 'Neighborhood bakeries in Laureles and Envigado or stalls inside Plaza Minorista.',
        },
      },
      {
        dish: { it: 'Caffè Specialty Colombiano & Cucina Creativa Paisa', en: 'Colombian Specialty Coffee & Modern Paisa Dining' },
        description: {
          it: 'Monorigini d’altura di Antioquia preparati in pour-over accanto a una scena gastronomica moderna tra le più brillanti del Sud America.',
          en: 'High-elevation Antioquia single-origin pour-overs alongside one of South America’s most inventive contemporary dining scenes.',
        },
        avgPriceEur: 14,
        whereToTry: {
          it: 'Pergamino Café o Rituales Café per il caffè; Carmen o Alambique per una cena creativa.',
          en: 'Pergamino or Rituales Café for coffee; atmospheric Alambique or Carmen for modern Colombian cuisine.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'La cultura paisa è celebre in tutta la Colombia per cortesia, orgoglio civico (“Cultura Metro”), spirito imprenditoriale e una passione travolgente per la musica salsa e i fiori.',
        en: 'Paisa culture is renowned across Colombia for warm manners, fierce civic pride (“Cultura Metro”), entrepreneurship, and vibrant salsa nights.',
      },
      customs: [
        {
          it: 'I residenti sono molto fieri della pulizia impeccabile della Metropolitana: non si mangia né si beve a bordo e si cede sempre il posto.',
          en: 'Locals cherish their spotless Metro system (“Cultura Metro”)—eating or drinking onboard is strictly frowned upon.',
        },
        {
          it: 'Evita di esibire smartphone o oggetti costosi distrattamente in strada (“no dar papaya”) e usa Uber o taxi prenotati via app di sera.',
          en: 'Follow the local motto “no dar papaya” (keep phones discreet on busy streets) and use ride-hailing apps after dark.',
        },
        {
          it: 'Per visitare Comuna 13 scegli una guida residente del quartiere: sostieni l’economia locale e comprendi davvero la storia dietro i murales.',
          en: 'Explore Comuna 13 with a local neighborhood guide to understand the true stories behind the art and directly support residents.',
        },
      ],
      phrase: {
        local: '¡Qué más, pues!',
        pronunciation: 'ke mas pwes',
        meaning: {
          it: 'Saluto tipicamente paisa (“Ciao, che si dice di bello?”), caloroso e informale.',
          en: 'Classic Medellin paisa greeting meaning “Hey, what’s new?”',
        },
      },
      localCurrency: 'COP ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Museo Casa de la Memoria: spazio commovente, gratuito e curatissimo per comprendere la storia recente e la resilienza della Colombia.',
          en: 'House of Memory Museum: deeply moving, free museum honoring Colombia’s recent history and community resilience.',
        },
        {
          it: 'Envigado & Sabaneta: quartieri-comuni a sud di Medellín con piazze alberate tradizionali, tinto (caffè nero) a 0,50 € e atmosfera locale.',
          en: 'Envigado & Sabaneta: traditional southern plazas where locals linger over €0.50 tinto coffee and unhurried village charm.',
        },
        {
          it: 'Pueblito Paisa sul Cerro Nutibara: collina verde al centro della valle con vista completa su Medellín al tramonto.',
          en: 'Cerro Nutibara & Pueblito Paisa: central forested hilltop offering sweeping sunset panoramas across the entire valley.',
        },
      ],
      dayTrips: [
        {
          it: 'Guatapé & Piedra del Peñol (2h in bus dal Terminal Norte): 740 gradini sul monolite granitico affacciato sui laghi e case decorate con zócalos colorati.',
          en: 'Guatapé & El Peñol Rock (2 hrs by bus): climb 740 stairs up a towering granite monolith overlooking emerald lakes and painted zócalo lanes.',
        },
        {
          it: 'Santa Fe de Antioquia o Jardín (1h30–3h): borghi coloniali imbiancati a calce tra piantagioni di caffè e ponti sospesi storici.',
          en: 'Santa Fe de Antioquia or Jardín (1.5–3 hrs): whitewashed colonial heritage towns tucked among Andean coffee slopes.',
        },
      ],
      savingTips: [
        {
          it: 'Prendi la carta ricaricabile Cívica per viaggiare su Metro, tram e Metrocable urbani a meno di 0,80 € a corsa.',
          en: 'Get a rechargeable Cívica card to ride the Metro, tram, and urban Metrocable lines for under €0.80 per trip.',
        },
        {
          it: 'Per Guatapé usa i comodi bus pubblici dal Terminal del Norte (circa 5 € a tratta) invece di pagare tour giornalieri a prezzi tripli.',
          en: 'Take direct public buses from Terminal del Norte to Guatapé (~€5 each way) instead of paying triple for packaged tours.',
        },
        {
          it: 'Soggiorna a Laureles o Manila: atmosfera verde e autentica, locali eccellenti e tariffe più equilibrate rispetto al cuore festaiolo di Provenza.',
          en: 'Base yourself in leafy Laureles or Manila for great cafés, walkability, and friendlier rates than tourist-heavy Provenza.',
        },
      ],
      idealPaceNote: {
        it: 'Dedica 3 giorni ai quartieri, Comuna 13, Metrocable e piantagioni di caffè vicine, più 1 giornata intera per Guatapé e la Piedra del Peñol.',
        en: 'Give 3 days to barrios, Comuna 13, Metrocable, and a nearby coffee finca, plus 1 full day for Guatapé and El Peñol.',
      },
    },
  },
  {
    id: 'santiago',
    name: { it: 'Santiago del Cile', en: 'Santiago' },
    country: { it: 'Cile', en: 'Chile' },
    countryIsoA3: 'CHL',
    continent: 'americas',
    zoneId: 'latin-america',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: -33.4489, lng: -70.6693 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [10, 11, 12, 3, 4],
    bestSeasonNote: {
      it: 'Primavera australe (ottobre-dicembre) e autunno (marzo-aprile, stagione di vendemmia) offrono giornate luminose e cieli tersi sulle Ande innevate.',
      en: 'Austral spring (Oct–Dec) and autumn harvest (Mar–Apr) bring crisp sunshine and razor-sharp views of the snow-dusted Andes.',
    },
    vibes: ['culture', 'food', 'nature', 'architecture'],
    tagline: {
      it: 'Metropoli andina incorniciata da vette di 5.000 metri: quartieri bohémien, musei memorabili e valli vinicole a mezz’ora dal centro.',
      en: 'Andean capital framed by 5,000-meter peaks—bohemian barrios, compelling museums, and world-class wine valleys 30 minutes away.',
    },
    overview: {
      it: 'Poche capitali al mondo vantano una cornice naturale potente come Santiago: dalle terrazze del Cerro San Cristóbal ai vicoli culturali di Lastarria e Bellavista, fino ai vigneti di Maipo e alla costa colorata di Valparaíso.',
      en: 'Few capitals boast a backdrop as commanding as Santiago’s Andean wall—spanning Cerro San Cristóbal viewpoints, artsy Lastarria and Bellavista lanes, Maipo Valley vineyards, and coastal Valparaíso nearby.',
    },
    accentColor: '#ef4444',
    dailyCostsEur: {
      budget: { accommodation: 20, food: 13, transport: 4, activities: 7, extras: 3 },
      comfort: { accommodation: 68, food: 30, transport: 8, activities: 14, extras: 8 },
      luxury: { accommodation: 235, food: 78, transport: 20, activities: 29, extras: 16 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Santiago',
        url: 'https://www.budgetyourtrip.com/chile/santiago',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $51 budget / $139 comfort / $412 lusso.',
          en: 'Real daily traveler averages: $51 budget / $139 mid-range / $412 luxury.',
        },
      },
      {
        name: 'Numbeo — Santiago',
        url: 'https://www.numbeo.com/cost-of-living/in/Santiago',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, metro Bip! e servizi in CLP.',
          en: 'Local price reference for dining, Bip! metro fares, and services in CLP.',
        },
      },
      {
        name: 'Chile Travel',
        url: 'https://www.chile.travel/en/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Cile (Sernatur).',
          en: 'Official tourism portal of Chile (Sernatur).',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Cerro San Cristóbal & Funicolare del Parque Metropolitano', en: 'Cerro San Cristóbal & Parque Metropolitano' },
        description: {
          it: 'Salita panoramica in funicolare storica o teleferica sopra il grande parco urbano per ammirare lo skyline contro la Cordigliera delle Ande.',
          en: 'Ride the vintage funicular or gondola across Santiago’s vast hillside park for breathtaking skyline and Andes panoramas.',
        },
        durationHours: 3,
        estimatedCostEur: 6,
        category: { it: 'Natura & Panorama', en: 'Nature & Views' },
      },
      {
        name: { it: 'Centro Histórico, Palacio de La Moneda & Cerro Santa Lucía', en: 'Historic Center, La Moneda Palace & Cerro Santa Lucía' },
        description: {
          it: 'Dalla Plaza de Armas al palazzo presidenziale e ai giardini terrazzati neoclassici sulla collina dove fu fondata Santiago nel 1541.',
          en: 'From Plaza de Armas and La Moneda Palace to the ornate hilltop gardens where Santiago was founded in 1541.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Barrio Lastarria, Bellavista & La Chascona', en: 'Barrio Lastarria, Bellavista & La Chascona' },
        description: {
          it: 'Quartieri creativi di librerie, cinema d’essai, murales e l’eccentrica casa-museo costruita dal premio Nobel Pablo Neruda.',
          en: 'Leafy creative barrios packed with indie bookshops, street murals, wine bars, and Nobel poet Pablo Neruda’s eccentric home.',
        },
        durationHours: 3.5,
        estimatedCostEur: 11,
        category: { it: 'Cultura & Letteratura', en: 'Culture & Literature' },
      },
      {
        name: { it: 'Museo de la Memoria y los Derechos Humanos & Museo Precolombino', en: 'Museum of Memory & Pre-Columbian Art Museum' },
        description: {
          it: 'Due tra i migliori musei del Sud America: la storia contemporanea cilena e capolavori tessili e ceramici delle civiltà andine.',
          en: 'Two of South America’s finest museums: Chile’s poignant modern history paired with ancient Andean textile and gold artistry.',
        },
        durationHours: 3.5,
        estimatedCostEur: 12,
        category: { it: 'Musei & Storia', en: 'Museums & History' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Empanada de Pino & Pastel de Choclo', en: 'Empanada de Pino & Pastel de Choclo' },
        description: {
          it: 'Empanada al forno ripiena di manzo speziato, cipolla, uovo e oliva, o sformato estivo di crema di mais dolce con ripieno saporito.',
          en: 'Baked savory pastry filled with cumin beef, onion, olive, and egg, or golden sweet-corn casserole baked in clay dishes.',
        },
        avgPriceEur: 6,
        whereToTry: {
          it: 'Emporio Zunino vicino al Mercado Central o Galindo nel quartiere Bellavista.',
          en: 'Emporio Zunino near Mercado Central or classic Galindo in Bellavista.',
        },
      },
      {
        dish: { it: 'Frutti di Mare del Pacifico & Paila Marina', en: 'Pacific Seafood & Paila Marina' },
        description: {
          it: 'Zuppa fumante di molluschi, gamberi e pesce del freddo Oceano Pacifico, affiancata da ceviche cileno e ricci di mare.',
          en: 'Steaming clay-pot broth of cold-water Pacific shellfish and fish, alongside bright Chilean ceviche and sea urchin.',
        },
        avgPriceEur: 15,
        whereToTry: {
          it: 'La Calma a Vitacura o i banchi meno turistici del Mercado Tirso de Molina e La Vega.',
          en: 'La Calma in Vitacura or lively local stalls at Mercado Tirso de Molina and La Vega.',
        },
      },
      {
        dish: { it: 'Completo Italiano, Mote con Huesillo & Vini Carmenère', en: 'Completo Italiano, Mote con Huesillo & Carmenère Wine' },
        description: {
          it: 'Street food nazionale con abbondante avocado cremoso (palta), bevanda dolce di pesche secche e grano, e grandi rossi della Valle del Maipo.',
          en: 'Chile’s beloved avocado-loaded hot dog, chilled peach-and-wheat mote con huesillo, and velvety Maipo Valley Carmenère.',
        },
        avgPriceEur: 7,
        whereToTry: {
          it: 'Fuente Alemana o Dominó per i panini, e Bocanáriz a Lastarria per una degustazione di vini cileni.',
          en: 'Fuente Alemana for classic sandwiches and Bocanáriz wine bar in Lastarria for curated Chilean flights.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città ordinata, letteraria e orgogliosa del proprio paesaggio estremo tra Ande e Pacifico: i santiaguini amano il rito pomeridiano della “once” (merenda-cena con tè, pane e avocado).',
        en: 'Orderly, literary, and deeply shaped by the Andes and Pacific—locals cherish “la once,” an unhurried late-afternoon tea with warm bread and avocado.',
      },
      customs: [
        {
          it: 'Nei ristoranti viene aggiunta in automatico una mancia suggerita del 10% (“propina sugerida”) che puoi confermare al pagamento.',
          en: 'Sit-down restaurants typically add a suggested 10% tip (“propina sugerida”) to the check, which is customary to accept.',
        },
        {
          it: 'Lo spagnolo cileno è veloce e ricco di espressioni uniche (“po” a fine frase, “cachai” per “capisci?”): chiedere di parlare con calma è accolto con simpatia.',
          en: 'Chilean Spanish is rapid and full of playful slang (“po,” “cachai”); locals happily slow down when asked.',
        },
        {
          it: 'Usa sempre la carta ricaricabile Bip! per metro e bus urbani: i bus non accettano contanti a bordo.',
          en: 'Always carry a loaded Bip! card for Santiago’s spotless Metro and Red buses, as city buses do not accept cash.',
        },
      ],
      phrase: {
        local: '¡Bacán, po!',
        pronunciation: 'ba-kan po',
        meaning: {
          it: 'Espressione cilena quotidianissima che significa “Fantastico / Grandioso!”.',
          en: 'Quintessential Chilean slang meaning “Awesome / Cool!”',
        },
      },
      localCurrency: 'CLP ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Barrio Italia: isolati di antiche botteghe restaurate oggi piene di atelier di design, antiquariato, gallerie e cortili gastronomici.',
          en: 'Barrio Italia: restored heritage blocks brimming with independent Chilean designers, antique dealers, and hidden courtyard cafés.',
        },
        {
          it: 'La Vega Central: immenso mercato ortofrutticolo popolare a nord del fiume Mapocho, autentico e traboccante di frutta cilena e cucine locali.',
          en: 'La Vega Central: sprawling, deeply authentic produce market north of the Mapocho River packed with local lunch counters.',
        },
        {
          it: 'Templo Bahá’í de Sudamérica: straordinario tempio traslucido a forma di fiore di loto ai piedi delle Ande, spettacolare al tramonto.',
          en: 'Bahá’í Temple of South America: luminous lotus-shaped marble and glass temple in the Andean foothills, magical at sunset.',
        },
      ],
      dayTrips: [
        {
          it: 'Valparaíso & Viña del Mar (1h45 in bus): città portuale Patrimonio UNESCO di funicolari ottocentesche, colline variopinte e street art sul Pacifico.',
          en: 'Valparaíso & Viña del Mar (1 hr 45 min by bus): UNESCO hillside port city of vintage funiculars, vibrant murals, and Pacific air.',
        },
        {
          it: 'Valle del Maipo o Cajón del Maipo (45 min–1h30): storiche cantine di Cabernet e Carmenère (raggiungibili anche in metro+bus) o laghi glaciali andini.',
          en: 'Maipo Valley Wineries or Cajón del Maipo (45–90 min): historic Cabernet estates reachable via metro or dramatic Andean canyon hikes.',
        },
      ],
      savingTips: [
        {
          it: 'Usa il bus Centropuerto o Turbus dall’aeroporto fino alla metro Los Héroes/Pajaritos (circa 2 €) invece di transfer privati da 30+ €.',
          en: 'Take the Centropuerto or Turbus airport express to the Metro (~€2) instead of paying €30+ for private airport transfers.',
        },
        {
          it: 'Il Museo de la Memoria, il Museo Nacional de Bellas Artes e il Cerro Santa Lucía sono completamente gratuiti tutto l’anno.',
          en: 'Top highlights including the Museum of Memory, National Fine Arts Museum, and Cerro Santa Lucía offer free admission year-round.',
        },
        {
          it: 'Visita le storiche cantine della Valle del Maipo (come Concha y Toro o Cousiño Macul) in autonomia con la Metro Linea 4 risparmiando sui tour organizzati.',
          en: 'Reach historic Maipo Valley wineries like Concha y Toro or Cousiño Macul directly by Metro Line 4 instead of booking costly group tours.',
        },
      ],
      idealPaceNote: {
        it: 'Dedica 2 giorni a Santiago (centro, Lastarria, Cerro San Cristóbal, Barrio Italia), 1 giorno a Valparaíso e 1 giorno alle valli vinicole o al Cajón del Maipo.',
        en: 'Give 2 days to Santiago’s neighborhoods and museums, 1 day to coastal Valparaíso, and 1 day to Maipo wineries or the Andes.',
      },
    },
  },
];
