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
];
