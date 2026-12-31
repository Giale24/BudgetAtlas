import type { City } from '../../types/atlas';

export const AFRICA_MIDDLE_EAST_CITIES: City[] = [
  {
    id: 'marrakech',
    name: { it: 'Marrakech', en: 'Marrakech' },
    country: { it: 'Marocco', en: 'Morocco' },
    countryIsoA3: 'MAR',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: 31.6295, lng: -7.9811 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'Primavera e autunno offrono giornate soleggiate sui 24–28 °C; d’estate le temperature superano spesso i 40 °C.',
      en: 'Spring and autumn bring ideal 24–28 °C sunshine; summer afternoons regularly soar past 40 °C.',
    },
    vibes: ['culture', 'food', 'history', 'architecture'],
    tagline: {
      it: 'La Città Ocra: souk labirintici, riad fioriti di aranci, spezie intense e l’Atlante innevato sullo sfondo.',
      en: 'The Ochre City of labyrinthine souks, orange-blossom riads, vibrant spices, and snow-dusted Atlas views.',
    },
    overview: {
      it: 'Un’esperienza sensoriale totale: tra il richiamo del muezzin, le lanterne di Jemaa el-Fnaa al crepuscolo, i mosaici zellige di palazzi storici e la quiete assoluta nascosta dietro le porte intagliate dei riad della Medina.',
      en: 'A full sensory immersion—from the glow of Jemaa el-Fnaa lanterns at dusk and intricate zellige palace tilework to serene courtyard sanctuaries hidden behind carved wooden riad doors.',
    },
    accentColor: '#ea580c',
    dailyCostsEur: {
      budget: { accommodation: 13, food: 9, transport: 3, activities: 5, extras: 3 },
      comfort: { accommodation: 44, food: 20, transport: 6, activities: 10, extras: 6 },
      luxury: { accommodation: 145, food: 46, transport: 14, activities: 20, extras: 11 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Marrakech',
        url: 'https://www.budgetyourtrip.com/morocco/marrakech',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $36 budget / $94 comfort / $257 lusso.',
          en: 'Real daily traveler averages: $36 budget / $94 mid-range / $257 luxury.',
        },
      },
      {
        name: 'Numbeo — Marrakech',
        url: 'https://www.numbeo.com/cost-of-living/in/Marrakech',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, caffè e trasporti in MAD.',
          en: 'Local price benchmark for dining, cafés, and transport in MAD.',
        },
      },
      {
        name: 'Visit Morocco',
        url: 'https://www.visitmorocco.com/en',
        type: 'official',
        note: {
          it: 'Portale ufficiale dell’Ente Nazionale del Turismo del Marocco.',
          en: 'Official portal of the Moroccan National Tourist Office.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Medina, Souk & Piazza Jemaa el-Fnaa', en: 'Medina, Souks & Jemaa el-Fnaa Square' },
        description: {
          it: 'Cuore pulsante Patrimonio UNESCO tra vicoli di artigiani di cuoio, ottone e tappeti che sfociano nel grande teatro serale della piazza.',
          en: 'UNESCO-listed maze of leather, brass, and textile guilds opening onto the electric dusk spectacle of Jemaa el-Fnaa.',
        },
        durationHours: 4,
        estimatedCostEur: 0,
        category: { it: 'Cultura & Mercati', en: 'Culture & Markets' },
      },
      {
        name: { it: 'Madrasa Ben Youssef & Museo di Marrakech', en: 'Ben Youssef Madrasa & Historic Courtyards' },
        description: {
          it: 'Capolavoro di architettura islamica del XVI secolo con cortile in marmo, legno di cedro intagliato e stucchi finissimi.',
          en: '16th-century Islamic college masterpiece famed for carved cedarwood, delicate stucco, and serene marble reflecting pools.',
        },
        durationHours: 2,
        estimatedCostEur: 5,
        category: { it: 'Architettura & Storia', en: 'Architecture & History' },
      },
      {
        name: { it: 'Palazzo Bahia & Tombe Saadiane', en: 'Bahia Palace & Saadian Tombs' },
        description: {
          it: 'Sale riccamente dipinte, giardini di agrumi e mausolei reali del XVI secolo nel quartiere storico della Kasbah.',
          en: 'Sun-dappled orange-tree courtyards, painted cedar ceilings, and ornate 16th-century royal tombs in the Kasbah quarter.',
        },
        durationHours: 2.5,
        estimatedCostEur: 14,
        category: { it: 'Storia & Palazzi', en: 'History & Palaces' },
      },
      {
        name: { it: 'Jardin Majorelle & Museo Yves Saint Laurent', en: 'Jardin Majorelle & Yves Saint Laurent Museum' },
        description: {
          it: 'Oasi botanica di cactus, bambù e villa blu cobalto, affiancata dal raffinato museo dedicato allo stilista francese.',
          en: 'Cobalt-blue botanical sanctuary of cacti and bamboo paired with the sleek museum celebrating Yves Saint Laurent.',
        },
        durationHours: 2.5,
        estimatedCostEur: 22,
        category: { it: 'Arte & Giardini', en: 'Art & Gardens' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Tagine di Agnello con Prugne o Pollo al Limone', en: 'Lamb & Prune or Preserved-Lemon Chicken Tagine' },
        description: {
          it: 'Cottura lenta nella tipica pentola conica in terracotta che fonde spezie calde, frutta secca, olive e carne tenerissima.',
          en: 'Slow-braised in an earthen conical pot, melding saffron, cinnamon, olives, and fall-apart tender meat.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Nomad o Café des Épices affacciati su Rahba Kedima, o i locali familiari intorno a Bab Doukkala.',
          en: 'Nomad or Café des Épices overlooking Rahba Kedima spice square, or family eateries near Bab Doukkala.',
        },
      },
      {
        dish: { it: 'Tanjia Marrakchia', en: 'Tanjia Marrakchia' },
        description: {
          it: 'Specialità unica di Marrakech: carne di manzo cotta per ore nelle braci dei forni degli hammam con cumino, zafferano e limone confit.',
          en: 'Marrakech’s signature dish: spiced beef slow-cooked for hours in hammam embers with cumin, saffron, and preserved lemon.',
        },
        avgPriceEur: 11,
        whereToTry: {
          it: 'Chez Lamine Hadj Mustapha nei pressi di Jemaa el-Fnaa o Amal Center.',
          en: 'Chez Lamine Hadj Mustapha near Jemaa el-Fnaa or women-run Amal Center.',
        },
      },
      {
        dish: { it: 'Msemen, Zuppa Harira & Tè alla Menta', en: 'Msemen Flatbread, Harira Soup & Mint Tea' },
        description: {
          it: 'Sfoglie calde con miele, zuppa profumata di lenticchie e ceci e il rituale tè verde alla menta versato dall’alto.',
          en: 'Flaky griddled flatbreads, hearty spiced chickpea-lentil soup, and ceremonial sweet mint tea poured from high.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Chioschi di piazza Jemaa el-Fnaa la sera o le terrazze dei riad a colazione.',
          en: 'Evening stalls in Jemaa el-Fnaa or sunny Medina rooftop cafés.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Ospitalità generosa fondata sul rituale del tè alla menta e su una tradizione artigianale millenaria che fonde influenze arabe, amazigh (berbere) e andaluse.',
        en: 'Generous hospitality anchored in mint-tea rituals and centuries-old Amazigh (Berber), Arab, and Andalusian craft traditions.',
      },
      customs: [
        {
          it: 'Nei souk la contrattazione è un rituale sociale: sorridi, proponi circa il 40–50% del primo prezzo e tratta sempre con leggerezza.',
          en: 'Haggling in the souks is a friendly ritual: smile, counter around 40–50% of the opening quote, and keep it lighthearted.',
        },
        {
          it: 'Indossa abiti traspiranti che coprano spalle e ginocchia nella Medina in segno di rispetto e per proteggerti dal sole.',
          en: 'Wear breathable clothing covering shoulders and knees in the Medina—both respectful and cooler under strong sun.',
        },
        {
          it: 'Per i petit taxi chiedi sempre l’attivazione del tassametro (compteur) o concorda la tariffa prima di partire.',
          en: 'In petit taxis, ask the driver to switch on the meter (compteur) or settle on a clear fare before getting in.',
        },
      ],
      phrase: {
        local: 'Shukran bzaf',
        pronunciation: 'shu-kran b-zaf',
        meaning: {
          it: '“Grazie mille” in arabo marocchino (Darija).',
          en: '“Thank you very much” in Moroccan Arabic (Darija).',
        },
      },
      localCurrency: 'MAD (DH)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Le Jardin Secret: palazzo ottocentesco restaurato nel cuore della Medina con giardini islamici e torre panoramica silenziosa.',
          en: 'Le Jardin Secret: a restored 19th-century Medina palace offering tranquil Islamic gardens and a quiet viewpoint tower.',
        },
        {
          it: 'Maison de la Photographie: intimo riad-museo con fotografie storiche del Marocco dal 1870 al 1960 e splendida terrazza panoramica.',
          en: 'Maison de la Photographie: intimate riad museum showcasing archival 1870–1960 Moroccan photography and a serene rooftop.',
        },
        {
          it: 'Hammam tradizionale di quartiere o Heritage Spa: rituale purificante di vapore, sapone nero all’eucalipto e guanto kessa.',
          en: 'Traditional hammam ritual: steam, eucalyptus black soap, and kessa exfoliation for complete post-souk renewal.',
        },
      ],
      dayTrips: [
        {
          it: 'Monti dell’Atlante & Valle di Imlil (1h30): villaggi berberi, cascate e pranzi panoramici ai piedi del Monte Toubkal.',
          en: 'High Atlas Mountains & Imlil Valley (1.5 hrs): Amazigh stone villages, mountain trails, and rooftop lunches below Mount Toubkal.',
        },
        {
          it: 'Deserto roccioso di Agafay (45 min) o Essaouira sull’Oceano (2h30): tramonto tra dune pietrose o medina blu battuta dal vento atlantico.',
          en: 'Agafay Stone Desert (45 min) or Essaouira (2.5 hrs): sunset camp dining on lunar hills or breezy Atlantic port vibes.',
        },
      ],
      savingTips: [
        {
          it: 'Scegli un riad autentico nella Medina anziché i grandi resort di Gueliz: colazione inclusa, architettura da sogno e ottimo rapporto qualità-prezzo.',
          en: 'Book an authentic Medina riad rather than a modern resort—gorgeous courtyards and homemade breakfast come at much better value.',
        },
        {
          it: 'Acquista i biglietti per Jardin Majorelle esclusivamente sul sito ufficiale con giorni di anticipo per evitare code e sovrapprezzi.',
          en: 'Buy Jardin Majorelle tickets online in advance on the official website to skip queues and reseller markups.',
        },
        {
          it: 'Dall’aeroporto Menara il bus navetta L19 raggiunge Jemaa el-Fnaa ogni 20–30 minuti per circa 3 €.',
          en: 'The L19 airport shuttle bus connects Menara Airport directly to Jemaa el-Fnaa every 20–30 minutes for roughly €3.',
        },
      ],
      idealPaceNote: {
        it: 'Alterna la frenesia dei souk a pause in terrazza, giardini e hammam; 4 giorni consentono di godersi la città e una gita sull’Atlante o ad Agafay.',
        en: 'Balance high-energy souk mornings with quiet rooftops, gardens, and a hammam; 4 days easily fits an Atlas or Agafay day trip.',
      },
    },
  },
  {
    id: 'cairo',
    name: { it: 'Il Cairo', en: 'Cairo' },
    country: { it: 'Egitto', en: 'Egypt' },
    countryIsoA3: 'EGY',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: 30.0444, lng: 31.2357 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [10, 11, 12, 2, 3, 4],
    bestSeasonNote: {
      it: 'Da ottobre ad aprile il clima è mite e soleggiato, ideale per le Piramidi e il Cairo Islamico; l’estate è torrida.',
      en: 'October through April brings mild, sunny skies ideal for exploring Giza and Islamic Cairo; summers are intensely hot.',
    },
    vibes: ['history', 'culture', 'architecture', 'food'],
    tagline: {
      it: 'Cinque millenni di storia viva lungo il Nilo: le Piramidi di Giza, i tesori dei faraoni e mille minareti.',
      en: 'Five millennia of living history on the Nile—Giza’s Great Pyramids, pharaonic treasures, and a skyline of minarets.',
    },
    overview: {
      it: 'Caotica, magnetica e senza eguali al mondo, la capitale egiziana custodisce l’unica meraviglia superstite del mondo antico accanto al monumentale Grand Egyptian Museum, alle chiese del Cairo Copto e ai vicoli mamelucchi di Khan el-Khalili.',
      en: 'Exuberant, layered, and utterly singular, Egypt’s capital pairs the last standing Wonder of the Ancient World with the monumental Grand Egyptian Museum, Coptic lanes, and Mamluk domes.',
    },
    accentColor: '#d97706',
    dailyCostsEur: {
      budget: { accommodation: 7, food: 4, transport: 2, activities: 5, extras: 2 },
      comfort: { accommodation: 18, food: 9, transport: 4, activities: 8, extras: 3 },
      luxury: { accommodation: 45, food: 18, transport: 7, activities: 10, extras: 5 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Cairo',
        url: 'https://www.budgetyourtrip.com/egypt/cairo',
        type: 'budget',
        note: {
          it: 'Base $13 / $29 / $57 integrata con i biglietti ufficiali di Giza e del Grand Egyptian Museum (GEM).',
          en: 'Base $13 / $29 / $57 supplemented with official Giza Plateau and Grand Egyptian Museum (GEM) entry fees.',
        },
      },
      {
        name: 'Numbeo — Cairo',
        url: 'https://www.numbeo.com/cost-of-living/in/Cairo',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, street food e ride-hailing in EGP.',
          en: 'Local price benchmark for dining, street food, and ride-hailing in EGP.',
        },
      },
      {
        name: 'Ministry of Tourism & Antiquities',
        url: 'https://egymonuments.gov.eg/en',
        type: 'official',
        note: {
          it: 'Portale ufficiale egiziano per tariffe e orari di Giza, GEM e monumenti.',
          en: 'Official Egyptian Ministry portal for Giza, GEM, and monument entry fees.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Necropoli di Giza & Grande Sfinge', en: 'Giza Plateau & Great Sphinx' },
        description: {
          it: 'Le piramidi di Cheope, Chefren e Micerino ai margini del deserto: uno degli spettacoli archeologici più emozionanti del pianeta.',
          en: 'The Great Pyramids of Khufu, Khafre, and Menkaure alongside the Sphinx—one of humanity’s most breathtaking sights.',
        },
        durationHours: 4,
        estimatedCostEur: 14,
        category: { it: 'Meraviglia Antica', en: 'Ancient Wonder' },
      },
      {
        name: { it: 'Grand Egyptian Museum (GEM) & Museo Egizio', en: 'Grand Egyptian Museum (GEM) & Egyptian Museum' },
        description: {
          it: 'Collezioni monumentali di statue colossali, sarcofagi e i tesori d’oro dei faraoni esposti in spazi spettacolari.',
          en: 'Monumental galleries displaying colossal pharaonic statues, gilded funerary artifacts, and millennia of Egyptian heritage.',
        },
        durationHours: 3.5,
        estimatedCostEur: 24,
        category: { it: 'Musei & Storia', en: 'Museums & History' },
      },
      {
        name: { it: 'Cairo Islamico, Via Al-Muizz & Khan el-Khalili', en: 'Islamic Cairo, Al-Muizz Street & Khan el-Khalili' },
        description: {
          it: 'La più alta concentrazione di architettura islamica medievale al mondo, tra moschee scolpite, caffè storici e bazar di lanterne.',
          en: 'The world’s richest corridor of medieval Islamic mosques and madrasas leading into lantern-lit Khan el-Khalili bazaar.',
        },
        durationHours: 4,
        estimatedCostEur: 5,
        category: { it: 'Architettura & Bazar', en: 'Architecture & Bazaar' },
      },
      {
        name: { it: 'Cittadella del Saladino & Cairo Copto', en: 'Citadel of Saladin & Coptic Cairo' },
        description: {
          it: 'La Moschea di Alabastro di Muhammad Ali con vista sulla metropoli e il quartiere silenzioso della Chiesa Sospesa.',
          en: 'The alabaster Mosque of Muhammad Ali overlooking the city paired with the peaceful lanes of the Hanging Church.',
        },
        durationHours: 3.5,
        estimatedCostEur: 11,
        category: { it: 'Storia & Fede', en: 'History & Heritage' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Koshary', en: 'Koshary' },
        description: {
          it: 'Piatto nazionale confortevole e vegano a base di riso, lenticchie, pasta corta, ceci, salsa di pomodoro speziata e cipolle fritte croccanti.',
          en: 'Beloved vegan national comfort bowl layering rice, lentils, macaroni, chickpeas, spiced tomato sauce, and crispy onions.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Koshary Abou Tarek nel centro del Cairo, istituzione cittadina da decenni.',
          en: 'Koshary Abou Tarek in downtown Cairo, a bustling local institution.',
        },
      },
      {
        dish: { it: 'Ful Medames & Ta’ameya (Falafel Egiziani)', en: 'Ful Medames & Ta’ameya (Fava Falafel)' },
        description: {
          it: 'Fave stufate con cumino e olio accanto a crocchette verdi di fave fresche ed erbe, servite in pane baladi caldo.',
          en: 'Slow-simmered cumin fava beans alongside bright-green herb-packed fava falafel stuffed into warm baladi bread.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Felfela in centro o Zooba nel quartiere verde di Zamalek.',
          en: 'Classic Felfela downtown or contemporary Zooba in leafy Zamalek.',
        },
      },
      {
        dish: { it: 'Kofta alla Griglia, Molokhia & Om Ali', en: 'Chargrilled Kofta, Molokhia & Om Ali' },
        description: {
          it: 'Spiedini speziati alla brace e stufato tradizionale di foglie verdi, chiusi dal celebre pudding caldo di pasta sfoglia, latte e pistacchi.',
          en: 'Smoky grilled spiced kebabs paired with traditional garlic-herbed greens and warm pistachio bread pudding.',
        },
        avgPriceEur: 10,
        whereToTry: {
          it: 'Abou El Sid a Zamalek o El Prince per un’esperienza popolare autentica.',
          en: 'Abou El Sid in Zamalek or lively local favorite Sobhy Kaber.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Sotto il traffico travolgente batte un cuore calorosissimo, ironico e profondamente ospitale: i cairoti amano conversare davanti a un tè alla menta o a un caffè turco nei caffè (ahwa).',
        en: 'Beneath the lively traffic beats a witty, deeply hospitable soul—locals gather for hours over mint tea and Turkish coffee at neighborhood ahwas.',
      },
      customs: [
        {
          it: 'Il baksheesh (piccola mancia di 10–50 lire egiziane) è parte del tessuto sociale per piccoli aiuti e servizi; tieni banconote piccole.',
          en: 'Baksheesh (small tips of 10–50 EGP) is woven into daily service culture—keep small bills handy.',
        },
        {
          it: 'Usa Uber o Careem per spostarti: tariffe chiare, aria condizionata e nessuna necessità di negoziare nel traffico.',
          en: 'Rely on Uber or Careem for rides: transparent fares, air conditioning, and zero street haggling.',
        },
        {
          it: 'Nei siti religiosi copri spalle e gambe; nelle moschee si entra scalzi e le donne coprono il capo con un foulard leggero.',
          en: 'Dress modestly when visiting mosques and churches—remove shoes at mosque entrances and bring a light scarf.',
        },
      ],
      phrase: {
        local: 'Ahlan wa sahlan',
        pronunciation: 'ah-lan wa sah-lan',
        meaning: {
          it: '“Benvenuto di cuore” — espressione calorosa che udirai ovunque in Egitto.',
          en: '“Warmly welcome” — a heartfelt greeting heard across Egypt.',
        },
      },
      localCurrency: 'EGP (£E)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Al-Azhar Park al tramonto: oasi verde sopraelevata con vista spettacolare sui minareti medievali e sulla Cittadella illuminata.',
          en: 'Al-Azhar Park at sunset: lush hilltop gardens with sweeping views over illuminated medieval minarets and the Citadel.',
        },
        {
          it: 'Isola di Zamalek: quartiere alberato sul Nilo ricco di gallerie d’arte contemporanea, caffè indipendenti e palazzi storici.',
          en: 'Zamalek Island: leafy Nile-side enclave of contemporary art galleries, bookshops, and relaxed cafés.',
        },
        {
          it: 'El Fishawy Café nel cuore di Khan el-Khalili: storico caffè con specchi antichi aperto dal XVIII secolo per un tè alla menta.',
          en: 'El Fishawy Café deep in Khan el-Khalili: mirror-lined heritage coffeehouse serving mint tea since the 1700s.',
        },
      ],
      dayTrips: [
        {
          it: 'Saqqara, Dahshur & Menfi (mezza giornata/intera giornata): la Piramide a Gradoni di Djoser e la Piramide Rossa, quasi senza folla.',
          en: 'Saqqara, Dahshur & Memphis (half/full day): Djoser’s Step Pyramid and the Red Pyramid—monumental and blissfully uncrowded.',
        },
        {
          it: 'Alessandria d’Egitto (2h30 di treno): affaccio mediterraneo tra la moderna Bibliotheca Alexandrina e la Cittadella di Qaitbay.',
          en: 'Alexandria (2.5 hrs by train): Mediterranean breeze, the striking Bibliotheca Alexandrina, and Qaitbay Citadel.',
        },
      ],
      savingTips: [
        {
          it: 'Paga i biglietti dei siti archeologici egiziani con carta (molte biglietterie ufficiali come Giza e musei sono cashless).',
          en: 'Bring a bank card for monuments—major archaeological ticket offices like Giza and the museums are card-only.',
        },
        {
          it: 'Arriva a Giza all’apertura (ore 8:00) in autonomia con Uber: eviti il caldo, i pullman turistici e i prezzi gonfiati dei tour.',
          en: 'Arrive at Giza right at 8 AM via Uber to beat heat, tour buses, and pricey agency markups.',
        },
        {
          it: 'Goditi una gita in feluca a vela sul Nilo al tramonto contrattando direttamente al molo di Garden City o Zamalek.',
          en: 'Arrange a sunset Nile felucca sail directly with captains along Garden City or Zamalek corniche for great value.',
        },
      ],
      idealPaceNote: {
        it: 'Dedica una giornata a Giza + GEM, una a Saqqara + Dahshur e due tra Cairo Islamico, Copto e Zamalek; prenota una guida egittologa almeno per i siti faraonici.',
        en: 'Give one day to Giza + GEM, one to Saqqara + Dahshur, and two to Islamic Cairo, Coptic Cairo, and Zamalek.',
      },
    },
  },
  {
    id: 'cape-town',
    name: { it: 'Città del Capo', en: 'Cape Town' },
    country: { it: 'Sudafrica', en: 'South Africa' },
    countryIsoA3: 'ZAF',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: -33.9249, lng: 18.4241 },
    idealDays: 5,
    minDays: 4,
    maxDays: 9,
    bestMonths: [11, 12, 1, 2, 3, 4],
    bestSeasonNote: {
      it: 'L’estate australe (novembre-aprile) regala giornate lunghe, secche e ideali per spiagge, trekking e vigneti; settembre-ottobre è stagione di balene.',
      en: 'Austral summer (Nov–Apr) brings long, dry days ideal for hikes, beaches, and vineyards; Sept–Oct is peak whale season.',
    },
    vibes: ['nature', 'beach', 'adventure', 'food'],
    tagline: {
      it: 'Dove l’oceano incontra la montagna: Table Mountain, pinguini sulla sabbia, vigneti secolari e design africano contemporaneo.',
      en: 'Where dramatic peaks meet two oceans—Table Mountain trails, beach penguins, historic vineyards, and vibrant contemporary design.',
    },
    overview: {
      it: 'Considerata una delle città più scenografiche della Terra, Città del Capo unisce l’altopiano imponente di Table Mountain, le case multicolori di Bo-Kaap, spiagge atlantiche scolpite nel granito e la Penisola del Capo fino al Capo di Buona Speranza.',
      en: 'Widely hailed as one of Earth’s most dramatic cities, Cape Town pairs towering Table Mountain with pastel Bo-Kaap lanes, granite-boulder Atlantic beaches, and the wild Cape Peninsula.',
    },
    accentColor: '#14b8a6',
    dailyCostsEur: {
      budget: { accommodation: 40, food: 20, transport: 8, activities: 12, extras: 6 },
      comfort: { accommodation: 86, food: 36, transport: 14, activities: 18, extras: 9 },
      luxury: { accommodation: 255, food: 82, transport: 26, activities: 34, extras: 19 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Cape Town',
        url: 'https://www.budgetyourtrip.com/south-africa/cape-town',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $94 budget / $178 comfort / $453 lusso.',
          en: 'Real daily traveler averages: $94 budget / $178 mid-range / $453 luxury.',
        },
      },
      {
        name: 'Numbeo — Cape Town',
        url: 'https://www.numbeo.com/cost-of-living/in/Cape-Town',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per ristoranti, vini e trasporti in ZAR.',
          en: 'Local price reference for dining, wine, and transit in ZAR.',
        },
      },
      {
        name: 'Cape Town Tourism',
        url: 'https://www.capetown.travel/',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di Città del Capo per attrazioni e consigli di viaggio.',
          en: 'Official Cape Town tourism board for attractions and visitor info.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Table Mountain & Lion’s Head', en: 'Table Mountain & Lion’s Head' },
        description: {
          it: 'Salita in funivia rotante o a piedi sull’iconica montagna piatta alta 1.085 m, con viste irreali sull’oceano e sulla città.',
          en: 'Rotating cableway or scenic hike up the iconic 1,085 m flat-topped massif for jaw-dropping city and ocean vistas.',
        },
        durationHours: 3.5,
        estimatedCostEur: 22,
        category: { it: 'Natura & Avventura', en: 'Nature & Adventure' },
      },
      {
        name: { it: 'Penisola del Capo, Capo di Buona Speranza & Boulders Beach', en: 'Cape Peninsula, Cape of Good Hope & Boulders Beach' },
        description: {
          it: 'Strada panoramica di Chapman’s Peak verso le scogliere selvagge del Capo e la colonia di pinguini africani di Simon’s Town.',
          en: 'Cliffside Chapman’s Peak Drive to wild Cape Point headlands and the African penguin colony on Boulders Beach.',
        },
        durationHours: 7,
        estimatedCostEur: 32,
        category: { it: 'Natura & Fauna', en: 'Nature & Wildlife' },
      },
      {
        name: { it: 'Bo-Kaap & V&A Waterfront / Zeitz MOCAA', en: 'Bo-Kaap & V&A Waterfront / Zeitz MOCAA' },
        description: {
          it: 'Storico quartiere Cape Malay dalle facciate vivaci affiancato dal porto animato e dal grande museo d’arte contemporanea africana.',
          en: 'Historic candy-colored Cape Malay quarter paired with the lively harbor and Africa’s premier contemporary art museum.',
        },
        durationHours: 3.5,
        estimatedCostEur: 14,
        category: { it: 'Cultura & Arte', en: 'Culture & Art' },
      },
      {
        name: { it: 'Giardini Botanici di Kirstenbosch', en: 'Kirstenbosch National Botanical Garden' },
        description: {
          it: 'Uno dei giardini botanici più belli del mondo, adagiato sul versante orientale di Table Mountain con passerella sospesa tra le chiome.',
          en: 'World-renowned botanical sanctuary nestled against Table Mountain’s eastern slopes, featuring a tree-canopy walkway.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Natura & Paesaggio', en: 'Nature & Gardens' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Bobotie & Cape Malay Curry', en: 'Bobotie & Cape Malay Curry' },
        description: {
          it: 'Sformato speziato di carne trita con albicocche, curry dolce e crosta dorata all’uovo, simbolo della cucina Cape Malay.',
          en: 'Fragrant spiced minced-meat bake topped with savory golden custard and yellow rice, heritage of Cape Malay kitchens.',
        },
        avgPriceEur: 11,
        whereToTry: {
          it: 'Biesmiellah o Bo-Kaap Kombuis nel cuore di Bo-Kaap.',
          en: 'Biesmiellah or Bo-Kaap Kombuis in the heart of Bo-Kaap.',
        },
      },
      {
        dish: { it: 'Braai Sudafricano & Biltong', en: 'South African Braai & Biltong' },
        description: {
          it: 'Carne alla brace su legna profumata (con salsiccia boerewors) e il celebre biltong di manzo essiccato e speziato.',
          en: 'Wood-fired social barbecue featuring spiced boerewors sausage alongside artisanal air-cured spiced biltong.',
        },
        avgPriceEur: 15,
        whereToTry: {
          it: 'Mzoli’s / Rands o The Pot Luck Club per una rivisitazione gastronomica moderna.',
          en: 'Local weekend braai spots or gourmet tastings at Oranjezicht City Farm Market.',
        },
      },
      {
        dish: { it: 'Pesce dell’Atlantico & Vini delle Winelands', en: 'Atlantic Seafood & Cape Winelands Pairings' },
        description: {
          it: 'Tonno, kingklip e ostriche locali accompagnati da Pinotage e Chenin Blanc tra i migliori al mondo a prezzi sorprendentemente onesti.',
          en: 'Fresh kingklip, tuna, and West Coast oysters paired with world-class Chenin Blanc and Pinotage at standout value.',
        },
        avgPriceEur: 18,
        whereToTry: {
          it: 'Codfather a Camps Bay o Harbour House a Kalk Bay.',
          en: 'The Codfather in Camps Bay or oceanfront Harbour House in Kalk Bay.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città creativa, multiculturale e profondamente legata alla natura e allo sport: convivono eredità xhosa, Cape Malay, afrikaans e una scena artistica e culinaria di livello globale.',
        en: 'Creative, outdoorsy, and deeply multicultural—blending Xhosa, Cape Malay, and Afrikaner heritage with a globally acclaimed art and dining scene.',
      },
      customs: [
        {
          it: 'La mancia standard nei ristoranti è del 10–15%; si lascia anche una piccola mancia ai parcheggiatori autorizzati (car guards).',
          en: 'Restaurant tipping is 10–15%, and a small tip (R5–10) is customary for uniformed street car guards.',
        },
        {
          it: 'Muoviti in Uber dopo il tramonto evitando di camminare da solo in zone poco illuminate del centro (CBD).',
          en: 'Use affordable Uber rides after dusk rather than walking solo through quiet stretches of the city center.',
        },
        {
          it: 'Il meteo cambia rapidamente per il vento del Capo: sali su Table Mountain il primo giorno di cielo terso disponibile.',
          en: 'Cape winds shift clouds rapidly (“the tablecloth”)—head up Table Mountain on the very first clear morning.',
        },
      ],
      phrase: {
        local: 'Howzit!',
        pronunciation: 'hau-zit',
        meaning: {
          it: 'Saluto sudafricano amichevole e universale (“Ciao, come va?”).',
          en: 'Quintessential friendly South African greeting (“Hey, how’s it going?”).',
        },
      },
      localCurrency: 'ZAR (R)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Kalk Bay: borgo marinaro bohémien su False Bay tra pescherecci colorati, foche sul molo, librerie usate e piscine oceaniche naturali.',
          en: 'Kalk Bay: bohemian fishing village on False Bay with harbor seals, vintage bookshops, and ocean tidal pools.',
        },
        {
          it: 'Oranjezicht City Farm Market (sabato e domenica): mercato sul mare di produttori locali, colazioni artigianali e fiori protea.',
          en: 'Oranjezicht City Farm Market (weekends): breezy waterfront market brimming with local harvests, pastries, and proteas.',
        },
        {
          it: 'Robben Island: visita guidata spesso condotta da ex prigionieri politici nella cella dove fu detenuto Nelson Mandela.',
          en: 'Robben Island: deeply moving ferry excursion led by former political prisoners to Nelson Mandela’s historic cell.',
        },
      ],
      dayTrips: [
        {
          it: 'Cape Winelands — Stellenbosch & Franschhoek (50 min): tenute storiche in stile Cape Dutch e il celebre Franschhoek Wine Tram.',
          en: 'Cape Winelands — Stellenbosch & Franschhoek (50 min): historic Cape Dutch estates and the hop-on Franschhoek Wine Tram.',
        },
        {
          it: 'Hermanus (1h45): uno dei migliori punti al mondo per avvistare le balene australi direttamente dalla scogliera (agosto-novembre).',
          en: 'Hermanus (1 hr 45 min): one of Earth’s best land-based southern right whale-watching coastlines (Aug–Nov).',
        },
      ],
      savingTips: [
        {
          it: 'Sali a piedi su Table Mountain (sentiero Platteklip Gorge) o Lion’s Head gratis e risparmia il biglietto della funivia.',
          en: 'Hike Table Mountain (Platteklip Gorge) or Lion’s Head for free instead of paying for a round-trip cableway ticket.',
        },
        {
          it: 'Approfitta dei menu degustazione di alto livello a pranzo: grazie al cambio favorevole la ristorazione fine dining costa metà rispetto all’Europa.',
          en: 'Take advantage of weekday lunch specials—world-class Cape dining and winery tastings cost a fraction of European prices.',
        },
        {
          it: 'I bus MyCiTi coprono in modo sicuro ed economico l’aeroporto, Waterfront, Sea Point e Camps Bay.',
          en: 'MyCiTi rapid buses safely and cheaply connect the airport, V&A Waterfront, Sea Point, and Camps Bay.',
        },
      ],
      idealPaceNote: {
        it: 'Tieni flessibile l’ordine dei giorni in base al vento per Table Mountain; 5 giorni bilanciano perfettamente città, Penisola del Capo e Winelands.',
        en: 'Stay flexible around wind conditions for Table Mountain; 5 days strikes an ideal balance of city, Cape Peninsula, and Winelands.',
      },
    },
  },
  {
    id: 'petra',
    name: { it: 'Amman & Petra', en: 'Amman & Petra' },
    country: { it: 'Giordania', en: 'Jordan' },
    countryIsoA3: 'JOR',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 31.9454, lng: 35.9284 },
    idealDays: 4,
    minDays: 3,
    maxDays: 7,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'Marzo-maggio e ottobre-novembre offrono temperature perfette per camminare nel Siq di Petra e nel deserto; l’inverno può essere freddo in quota.',
      en: 'March–May and October–November bring prime hiking weather for Petra and desert canyons; winters get brisk in the highlands.',
    },
    vibes: ['history', 'adventure', 'culture', 'nature'],
    tagline: {
      it: 'Dalle sette colline bianche di Amman alla città rosa scavata nella roccia dai Nabatei, cuore senza tempo del Levante.',
      en: 'From Amman’s white-stone hills to the rose-red Nabataean city carved into desert cliffs—timeless Levantine magic.',
    },
    overview: {
      it: 'Questo itinerario giordano unisce la vivace ospitalità di Amman — tra rovine romane, caffè di Rainbow Street e mercati profumati di cardamomo — con l’emozione irripetibile di Petra, meraviglia archeologica scolpita nell’arenaria rosa.',
      en: 'This Jordanian journey bridges Amman’s vibrant hospitality—Roman amphitheaters, Rainbow Street cafés, and cardamom-scented souks—with the awe-inspiring rose-sandstone canyons of ancient Petra.',
    },
    accentColor: '#e11d48',
    dailyCostsEur: {
      budget: { accommodation: 18, food: 11, transport: 8, activities: 14, extras: 4 },
      comfort: { accommodation: 68, food: 26, transport: 16, activities: 23, extras: 7 },
      luxury: { accommodation: 180, food: 58, transport: 26, activities: 29, extras: 12 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Petra',
        url: 'https://www.budgetyourtrip.com/jordan/petra',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio a Petra: ~$60 budget / $153 comfort / $330 lusso.',
          en: 'Real daily traveler averages for Petra: ~$60 budget / $153 mid-range / $330 luxury.',
        },
      },
      {
        name: 'Budget Your Trip — Amman',
        url: 'https://www.budgetyourtrip.com/jordan/amman',
        type: 'budget',
        note: {
          it: 'Riferimento giornaliero per Amman: $55 budget / $135 comfort / $310 lusso.',
          en: 'Daily travel benchmark for Amman: $55 budget / $135 mid-range / $310 luxury.',
        },
      },
      {
        name: 'Visit Petra Official',
        url: 'https://www.visitpetra.jo/',
        type: 'official',
        note: {
          it: 'Portale ufficiale del Petra Development & Tourism Region Authority per biglietti e sentieri.',
          en: 'Official Petra Development & Tourism Region Authority portal for tickets and trails.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Petra: Il Siq, il Tesoro (Al-Khazneh) & il Monastero', en: 'Petra: The Siq, The Treasury & The Monastery' },
        description: {
          it: 'Gola spettacolare lunga 1,2 km che si apre all’improvviso sulla facciata scolpita del Tesoro, fino agli 800 gradini del maestoso Monastero.',
          en: 'A dramatic 1.2 km sandstone canyon opening suddenly onto the carved Treasury, climbing onward to the towering Monastery.',
        },
        durationHours: 8,
        estimatedCostEur: 65,
        category: { it: 'Meraviglia UNESCO', en: 'UNESCO Wonder' },
      },
      {
        name: { it: 'Cittadella di Amman & Teatro Romano', en: 'Amman Citadel & Roman Theater' },
        description: {
          it: 'Tempio di Ercole e palazzo omayyade sulla collina più alta di Amman, con vista panoramica sul monumentale teatro da 6.000 posti.',
          en: 'Hilltop Temple of Hercules and Umayyad Palace overlooking Amman’s sprawling white neighborhoods and 6,000-seat Roman theater.',
        },
        durationHours: 3,
        estimatedCostEur: 6,
        category: { it: 'Storia & Panorama', en: 'History & Views' },
      },
      {
        name: { it: 'Piccola Petra (Siq al-Barid) & Sentiero Posteriore', en: 'Little Petra (Siq al-Barid) & Back Trail' },
        description: {
          it: 'Avamposto nabateo intimo e gratuito con affreschi antichi, punto di partenza del sentiero panoramico meno battuto verso il Monastero.',
          en: 'Intimate, free Nabataean canyon suburb featuring rare frescoes and the scenic back-trail hike directly to the Monastery.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Trekking & Storia', en: 'Hiking & History' },
      },
      {
        name: { it: 'Downtown Amman (Al-Balad) & Rainbow Street', en: 'Downtown Amman (Al-Balad) & Rainbow Street' },
        description: {
          it: 'Mercati di spezie e pasticcerie storiche nel fondovalle seguiti dai caffè artistici e terrazze serali di Jabal Amman.',
          en: 'Bustling spice souks and legendary sweet shops downtown rising into the lantern-lit cafés of Jabal Amman.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Cultura & Lifestyle', en: 'Culture & Lifestyle' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Mansaf Giordano', en: 'Jordanian Mansaf' },
        description: {
          it: 'Piatto nazionale della convivialità: agnello tenerissimo cotto nello jameed (yogurt fermentato essiccato) su riso allo zafferano e mandorle tostate.',
          en: 'Jordan’s celebratory national dish of tender lamb simmered in tangy jameed yogurt sauce over spiced rice and toasted nuts.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'Al-Quds Restaurant nel centro di Amman o Sufra su Rainbow Street.',
          en: 'Al-Quds Restaurant in downtown Amman or atmospheric Sufra on Rainbow Street.',
        },
      },
      {
        dish: { it: 'Knafeh Caldo al Formaggio', en: 'Warm Cheese Knafeh' },
        description: {
          it: 'Dolce levantino irresistibile di formaggio filante fuso sotto una crosta croccante di semola o pasta kataifi imbevuta di sciroppo ai fiori d’arancio.',
          en: 'Irresistible Levantine pastry of melted sweet cheese under crisp orange-blossom syrup crust and crushed pistachios.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Habibah Sweets nel vicolo di Al-Balad ad Amman (coda rapida e costante).',
          en: 'Habibah Sweets in a lively Downtown Amman alley (always piping hot).',
        },
      },
      {
        dish: { it: 'Mezze di Hummus, Mutabbal & Falafel', en: 'Levantine Mezze: Hummus, Mutabbal & Falafel' },
        description: {
          it: 'Creme vellutate di ceci e melanzane affumicate, falafel croccanti e pane caldo appena sfornato, accompagnati da tè alla salvia.',
          en: 'Silky chickpea hummus, smoky eggplant mutabbal, and crisp herb falafel served with blistered pita and sage tea.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Hashem Restaurant nel centro di Amman (istituzione storica aperta 24 ore su 24).',
          en: 'Hashem Restaurant in Downtown Amman—a legendary 24-hour courtyard staple.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'La Giordania è celebre per una delle ospitalità più autentiche al mondo: l’accoglienza verso il viaggiatore è un valore sacro che affonda nelle tradizioni beduine.',
        en: 'Jordan is renowned for some of the warmest hospitality on Earth—welcoming guests is a cherished cultural pillar rooted in Bedouin tradition.',
      },
      customs: [
        {
          it: 'Accetta con gioia il tè alla menta o il caffè al cardamomo offerto da negozianti e beduini: è un gesto sincero di benvenuto.',
          en: 'Graciously accept offers of sage tea or cardamom coffee—hospitality is genuine rather than purely transactional.',
        },
        {
          it: 'A Petra rispetta il benessere degli animali: esplora il sito a piedi (anche le salite panoramiche) evitando asini o cammelli sovraccarichi.',
          en: 'At Petra, protect animal welfare by hiking the Siq and Monastery steps on foot rather than riding overworked donkeys.',
        },
        {
          it: 'Un abbigliamento sobrio che copra spalle e ginocchia è apprezzato nelle aree tradizionali di Amman e nei villaggi intorno a Petra.',
          en: 'Modest clothing covering shoulders and knees is appreciated across Downtown Amman and local villages.',
        },
      ],
      phrase: {
        local: 'Ahlan wa sahlan / Yalla',
        pronunciation: 'ah-lan wa sah-lan / yal-la',
        meaning: {
          it: '“Benvenuto!” e “Andiamo / Dai!”, le due parole più amichevoli che sentirai ogni giorno.',
          en: '“Welcome!” and “Let’s go!” — the two warmest everyday expressions in Jordan.',
        },
      },
      localCurrency: 'JOD (JD)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'High Place of Sacrifice a Petra: sentiero panoramico spettacolare tra altari nabatei e gole silenziose lontano dal percorso principale.',
          en: 'High Place of Sacrifice in Petra: a sweeping ridge hike past ancient altars and dramatic colored-sandstone canyons.',
        },
        {
          it: 'Jabal Al-Weibdeh ad Amman: quartiere creativo ricco di gallerie d’arte (Darat al Funun), librerie e caffetterie di quartiere.',
          en: 'Jabal Al-Weibdeh in Amman: hilltop creative enclave of indie galleries (Darat al Funun), bookshops, and leafy cafés.',
        },
        {
          it: 'Petra Kitchen a Wadi Musa: lezione serale di cucina giordana guidata da chef locali per preparare un intero banchetto tradizionale.',
          en: 'Petra Kitchen in Wadi Musa: hands-on evening cooking class crafting a multi-course Jordanian feast with local chefs.',
        },
      ],
      dayTrips: [
        {
          it: 'Deserto del Wadi Rum (1h45 da Petra): paesaggio marziano di dune rosse, archi naturali e notte sotto le stelle in campo beduino.',
          en: 'Wadi Rum Desert (1 hr 45 min from Petra): Mars-like red sandstone valleys, jeep safaris, and stargazing in a Bedouin camp.',
        },
        {
          it: 'Jerash & Mar Morto (1h da Amman): una delle città romane meglio conservate al mondo oppure bagno galleggiante nel punto più basso della Terra.',
          en: 'Jerash & Dead Sea (1 hr from Amman): grand colonnaded Roman ruins or effortless floating at Earth’s lowest point.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista il Jordan Pass online prima di partire: se resti almeno 3 notti include il visto d’ingresso (40 JOD), Petra e oltre 40 siti risparmiando nettamente.',
          en: 'Buy the Jordan Pass online before arrival: for stays of 3+ nights it bundles your visa fee, Petra entry, and 40+ sites for huge savings.',
        },
        {
          it: 'Raggiungi Petra da Amman con il bus turistico JETT (partenza mattutina a circa 13 €) invece di pagare transfer privati da 100+ €.',
          en: 'Take the comfortable JETT coach between Amman and Petra (~€13) instead of paying €100+ for private transfers.',
        },
        {
          it: 'Porta acqua e snack comprati a Wadi Musa prima di entrare nel parco archeologico di Petra, dove i prezzi interni sono molto più alti.',
          en: 'Stock up on water and snacks in Wadi Musa town before entering Petra to avoid steep inside-site markups.',
        },
      ],
      idealPaceNote: {
        it: 'Dedica almeno 1,5–2 giorni interi a Petra entrando alle 6:00 del mattino per ammirare il Tesoro nella luce calma, più 1–2 giorni ad Amman e dintorni.',
        en: 'Give Petra 1.5–2 full days—entering right at 6 AM for crowd-free Treasury magic—paired with 1–2 days in Amman and Jerash.',
      },
    },
  },
  {
    id: 'dubai',
    name: { it: 'Dubai', en: 'Dubai' },
    country: { it: 'Emirati Arabi Uniti', en: 'United Arab Emirates' },
    countryIsoA3: 'ARE',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    idealDays: 4,
    minDays: 3,
    maxDays: 7,
    bestMonths: [11, 12, 1, 2, 3],
    bestSeasonNote: {
      it: 'Da novembre a marzo il clima è caldo e secco sui 24–28 °C, ideale per spiagge e deserto; da giugno a settembre il caldo è estremo.',
      en: 'November–March delivers breezy 24–28 °C sunshine ideal for beaches and desert nights; June–September brings extreme heat.',
    },
    vibes: ['architecture', 'beach', 'food', 'nightlife'],
    tagline: {
      it: 'Metropoli futuristica sorta tra deserto e Golfo Persico, dove record architettonici convivono con souk storici sul Creek.',
      en: 'Futuristic desert metropolis where record-breaking skyscrapers meet historic wind-tower lanes and spice souks on the Creek.',
    },
    overview: {
      it: 'Dubai stupisce per i suoi contrasti audaci: dall’eleganza verticale del Burj Khalifa e del Museum of the Future fino alle barche abra in legno di Old Dubai, alle spiagge dorate di JBR e alle dune rosse a mezz’ora dal centro.',
      en: 'Dubai thrives on bold contrasts: soaring from the Burj Khalifa and Museum of the Future to wooden abra ferries across Dubai Creek, sunlit JBR beaches, and red desert dunes just 40 minutes away.',
    },
    accentColor: '#f59e0b',
    dailyCostsEur: {
      budget: { accommodation: 54, food: 22, transport: 8, activities: 15, extras: 7 },
      comfort: { accommodation: 150, food: 54, transport: 16, activities: 32, extras: 13 },
      luxury: { accommodation: 440, food: 130, transport: 36, activities: 56, extras: 27 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Dubai',
        url: 'https://www.budgetyourtrip.com/united-arab-emirates/dubai',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $115 budget / $289 comfort / $751 lusso.',
          en: 'Real daily traveler averages: $115 budget / $289 mid-range / $751 luxury.',
        },
      },
      {
        name: 'Numbeo — Dubai',
        url: 'https://www.numbeo.com/cost-of-living/in/Dubai',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, metro Nol e taxi in AED.',
          en: 'Local price benchmark for dining, Nol metro fares, and taxis in AED.',
        },
      },
      {
        name: 'Visit Dubai',
        url: 'https://www.visitdubai.com/en',
        type: 'official',
        note: {
          it: 'Portale ufficiale del Dipartimento dell’Economia e del Turismo di Dubai.',
          en: 'Official portal of Dubai Department of Economy and Tourism.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Burj Khalifa, Dubai Mall & Fontane Danzanti', en: 'Burj Khalifa, Dubai Mall & Dubai Fountain' },
        description: {
          it: 'L’edificio più alto del mondo (828 m) con osservatorio panoramico e gli spettacolari giochi d’acqua serali gratuiti alla sua base.',
          en: 'The world’s tallest tower (828 m) with sky-high observation decks and free choreographed evening fountain shows below.',
        },
        durationHours: 3.5,
        estimatedCostEur: 45,
        category: { it: 'Architettura & Icone', en: 'Architecture & Landmarks' },
      },
      {
        name: { it: 'Old Dubai: Al Fahidi, Dubai Creek & Souk dell’Oro e Spezie', en: 'Old Dubai: Al Fahidi, Creek & Gold/Spice Souks' },
        description: {
          it: 'Torri del vento color sabbia, traversata in barca abra da 1 dirham e vicoli scintillanti di zafferano, incenso e oro.',
          en: 'Sand-colored wind-tower courtyard lanes, 1-dirham wooden abra crossings, and aromatic spice and glittering gold souks.',
        },
        durationHours: 3.5,
        estimatedCostEur: 2,
        category: { it: 'Storia & Mercati', en: 'History & Markets' },
      },
      {
        name: { it: 'Museum of the Future', en: 'Museum of the Future' },
        description: {
          it: 'Capolavoro architettonico toroidale rivestito di calligrafia araba in acciaio, con esperienze immersive sul mondo del 2071.',
          en: 'Torus-shaped architectural marvel inscribed with Arabic calligraphy housing immersive exhibits on life in 2071.',
        },
        durationHours: 2.5,
        estimatedCostEur: 38,
        category: { it: 'Design & Futuro', en: 'Design & Innovation' },
      },
      {
        name: { it: 'Dubai Marina, The Walk JBR & Palm Jumeirah', en: 'Dubai Marina, JBR Beach & Palm Jumeirah' },
        description: {
          it: 'Passeggiata serale tra grattacieli sull’acqua, spiaggia attrezzata e vista sull’arcipelago artificiale da The View at The Palm.',
          en: 'Waterfront skyscraper promenade, golden public beach, and panoramic views over Palm Jumeirah’s iconic fronds.',
        },
        durationHours: 4,
        estimatedCostEur: 25,
        category: { it: 'Mare & Skyline', en: 'Beach & Skyline' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Machboos Emiratino & Luqaimat', en: 'Emirati Machboos & Luqaimat' },
        description: {
          it: 'Riso basmati aromatico con lime nero essiccato (loomi), spezie calde e agnello o pesce, chiuso da frittelle dorate allo sciroppo di datteri.',
          en: 'Fragrant spiced rice cooked with dried black lime and tender lamb or fish, finished with date-syrup sweet dumplings.',
        },
        avgPriceEur: 14,
        whereToTry: {
          it: 'Arabian Tea House ad Al Fahidi o Al Khayma Heritage Restaurant.',
          en: 'Arabian Tea House in Al Fahidi or Al Khayma Heritage Restaurant.',
        },
      },
      {
        dish: { it: 'Shawarma & Manakish Levantine', en: 'Classic Shawarma & Manakish' },
        description: {
          it: 'Spiedo speziato di pollo o manzo avvolto in pane sottile con salsa all’aglio, o focaccia sottile calda allo za’atar e formaggio.',
          en: 'Spit-roasted spiced chicken wrapped with garlicky toum, or hearth-baked flatbread topped with za’atar and melted cheese.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Al Mallah su Al Dhiyafah Street (Satwa) o Automatic Restaurant.',
          en: 'Al Mallah in Satwa or neighborhood bakeries across Deira and Bur Dubai.',
        },
      },
      {
        dish: { it: 'Cucina Indiana, Pakistana e Persiana di Bur Dubai', en: 'Bur Dubai & Deira South Asian & Persian Classics' },
        description: {
          it: 'Riflesso autentico dell’anima cosmopolita di Dubai: dal biryani fragrante ai kebab persiani alla brace a prezzi popolari.',
          en: 'A true taste of Dubai’s multicultural fabric—from aromatic biryani to charcoal-grilled Persian chelo kebabs at local prices.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Ravi Restaurant a Satwa o Al Ustad Special Kabab a Bur Dubai.',
          en: 'Ravi Restaurant in Satwa or historic Al Ustad Special Kabab in Bur Dubai.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Città sicurissima e ultramoderna dove oltre l’85% della popolazione proviene da 200 paesi, innestata su tradizioni emiratine ospitali, ordinate e rispettose.',
        en: 'Remarkably safe and hyper-modern, with over 85% of residents hailing from 200 nations rooted in courteous Emirati hospitality.',
      },
      customs: [
        {
          it: 'In spiaggia e in piscina i costumi occidentali sono normalissimi, ma nei mall, in metro e a Old Dubai è richiesto un abbigliamento sobrio.',
          en: 'Swimwear is standard at beaches and pools, while respectful casual attire covering shoulders and knees is expected in malls and Old Dubai.',
        },
        {
          it: 'Gli alcolici si consumano solo nei locali e hotel autorizzati; evita manifestazioni pubbliche eccessive e non fotografare persone senza consenso.',
          en: 'Alcohol is limited to licensed hotels and venues; avoid public intoxication and always ask before photographing locals.',
        },
        {
          it: 'La metropolitana ha vagoni dedicati esclusivamente a donne e bambini (segnalati in rosa) e una Gold Class panoramica a tariffa doppia.',
          en: 'Dubai Metro features pink-marked Women & Children cabins as well as a panoramic front-view Gold Class car.',
        },
      ],
      phrase: {
        local: 'Marhaba / Shukran',
        pronunciation: 'mar-ha-ba / shu-kran',
        meaning: {
          it: '“Ciao / Benvenuto” e “Grazie” in arabo, usati quotidianamente in tutta la città.',
          en: '“Hello / Welcome” and “Thank you” in Arabic, appreciated everywhere.',
        },
      },
      localCurrency: 'AED (د.إ)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Alserkal Avenue: distretto industriale convertito in polo d’arte contemporanea con gallerie, cinema indipendente e torrefazioni.',
          en: 'Alserkal Avenue: warehouse complex turned contemporary arts hub with indie galleries, cinema, and specialty coffee.',
        },
        {
          it: 'Al Qudra Lakes & Love Lake: oasi nel deserto a 45 minuti dalla città con piste ciclabili tra dune e fenicotteri al tramonto.',
          en: 'Al Qudra Lakes: serene desert oasis 45 minutes out featuring sunset wildlife spotting and desert cycling tracks.',
        },
        {
          it: 'Jameel Arts Centre: elegante museo d’arte contemporanea gratuito affacciato sul canale di Jaddaf Waterfront con giardini desertici.',
          en: 'Jameel Arts Centre: sleek, free contemporary art museum along Jaddaf Waterfront with curated desert courtyard gardens.',
        },
      ],
      dayTrips: [
        {
          it: 'Abu Dhabi — Grande Moschea dello Sceicco Zayed & Louvre Abu Dhabi (1h30): capolavoro in marmo bianco e museo spettacolare sull’acqua.',
          en: 'Abu Dhabi — Sheikh Zayed Grand Mosque & Louvre Abu Dhabi (1.5 hrs): dazzling white-marble mosque and Jean Nouvel’s domed museum.',
        },
        {
          it: 'Safari nel Deserto della Dubai Desert Conservation Reserve (pomeriggio/sera): dune rosse, orici arabi e cena sotto le stelle.',
          en: 'Dubai Desert Conservation Reserve Safari (afternoon/evening): sweeping red dunes, Arabian oryx, and starlit camp dining.',
        },
      ],
      savingTips: [
        {
          it: 'Usa la tessera ricaricabile Nol per la Metro (che serve aeroporto, Downtown, Marina e Old Dubai) spendendo 1–2 € a tratta.',
          en: 'Pick up a rechargeable Nol Card for the spotless Dubai Metro linking the airport, Downtown, Marina, and Old Dubai for €1–2.',
        },
        {
          it: 'Prenota Museum of the Future e Burj Khalifa online con 2–3 settimane di anticipo per bloccare gli slot non-peak più convenienti.',
          en: 'Book Museum of the Future and Burj Khalifa slots 2–3 weeks online for lower non-peak pricing and guaranteed entry.',
        },
        {
          it: 'Cena a Bur Dubai, Karama o Satwa almeno un paio di sere: cibo straordinario e autentico a un quarto dei prezzi di Downtown e Marina.',
          en: 'Dine in Bur Dubai, Karama, or Satwa for authentic global feasts at a quarter of Downtown or Marina restaurant prices.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni sono ideali per bilanciare Old Dubai, grattacieli iconici, mare/deserto e un’eventuale gita ad Abu Dhabi.',
        en: 'Four days smoothly covers Old Dubai, futuristic icons, beach and desert time, plus an optional Abu Dhabi day trip.',
      },
    },
  },
  {
    id: 'zanzibar',
    name: { it: 'Zanzibar', en: 'Zanzibar' },
    country: { it: 'Tanzania', en: 'Tanzania' },
    countryIsoA3: 'TZA',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: -6.1659, lng: 39.2026 },
    idealDays: 5,
    minDays: 4,
    maxDays: 8,
    bestMonths: [6, 7, 8, 9, 10, 1, 2],
    bestSeasonNote: {
      it: 'Giugno-ottobre (secco e ventilato) e gennaio-febbraio (caldo e limpido) sono i mesi d’oro; evita aprile-maggio per le grandi piogge.',
      en: 'June–October (dry and breezy) and January–February (warm and clear) are prime; avoid April–May during the long rains.',
    },
    vibes: ['beach', 'culture', 'history', 'nature'],
    tagline: {
      it: 'L’Isola delle Spezie nell’Oceano Indiano: vicoli swahili di Stone Town, barriere coralline turchesi e ritmi “pole pole”.',
      en: 'The Indian Ocean Spice Island—carved Swahili alleys in Stone Town, powdery turquoise lagoons, and unhurried “pole pole” rhythm.',
    },
    overview: {
      it: 'Zanzibar fonde storia marittima e paradiso tropicale: dai portoni intagliati e mercati profumati di chiodi di garofano di Stone Town alle lagune di Paje, Jambiani e Nungwi dove le maree disegnano banchi di sabbia bianchissima.',
      en: 'Zanzibar unites centuries of Indian Ocean trade with tropical bliss—from Stone Town’s carved wooden doors and clove-scented bazaars to the luminous tidal lagoons of Paje, Jambiani, and Nungwi.',
    },
    accentColor: '#06b6d4',
    dailyCostsEur: {
      budget: { accommodation: 10, food: 6, transport: 3, activities: 3, extras: 2 },
      comfort: { accommodation: 28, food: 13, transport: 5, activities: 7, extras: 4 },
      luxury: { accommodation: 72, food: 24, transport: 9, activities: 12, extras: 7 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Zanzibar',
        url: 'https://www.budgetyourtrip.com/tanzania/zanzibar',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $26 budget / $62 comfort / $135 lusso.',
          en: 'Real daily traveler averages: $26 budget / $62 mid-range / $135 luxury.',
        },
      },
      {
        name: 'Numbeo — Dar Es Salaam',
        url: 'https://www.numbeo.com/cost-of-living/in/Dar-Es-Salaam',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi tanzaniani (Dar es Salaam / costa) per pasti e trasporti in TZS.',
          en: 'Tanzanian cost benchmark (Dar es Salaam / coast) for meals and transit in TZS.',
        },
      },
      {
        name: 'Zanzibar Tourism',
        url: 'https://www.zanzibartourism.go.tz/',
        type: 'official',
        note: {
          it: 'Portale ufficiale della Commissione per il Turismo di Zanzibar.',
          en: 'Official portal of the Zanzibar Commission for Tourism.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Stone Town & Mercato Serale di Forodhani', en: 'Stone Town & Forodhani Night Food Market' },
        description: {
          it: 'Labirinto Patrimonio UNESCO di architetture swahili, arabe e indiane, porte intagliate in teak e grigliate sul mare al tramonto.',
          en: 'UNESCO maze of Swahili, Omani, and Indian coral-stone alleys, intricately carved doors, and lantern-lit waterfront street food.',
        },
        durationHours: 4,
        estimatedCostEur: 5,
        category: { it: 'Storia & Cultura', en: 'History & Culture' },
      },
      {
        name: { it: 'Spiagge di Nungwi, Kendwa o Laguna di Paje', en: 'Nungwi, Kendwa & Paje Lagoon Beaches' },
        description: {
          it: 'Sabbia corallina impalpabile, acque smeraldo perfette per nuoto, vela su dhow tradizionali e kitesurf sulla costa sud-est.',
          en: 'Talcum-soft coral sands and glowing turquoise shallows ideal for swimming, traditional dhow sailing, and kitesurfing.',
        },
        durationHours: 5,
        estimatedCostEur: 0,
        category: { it: 'Mare & Relax', en: 'Beach & Relaxation' },
      },
      {
        name: { it: 'Piantagione delle Spezie (Spice Tour)', en: 'Zanzibar Spice Farm Tour' },
        description: {
          it: 'Passeggiata guidata tra alberi di chiodi di garofano, vaniglia, cardamomo, noce moscata e frutta tropicale appena raccolta.',
          en: 'Guided sensory walk tasting fresh vanilla, cloves, cardamom, cinnamon, and tropical fruits straight from island farms.',
        },
        durationHours: 3,
        estimatedCostEur: 20,
        category: { it: 'Natura & Gastronomia', en: 'Nature & Gastronomy' },
      },
      {
        name: { it: 'Foresta di Jozani & Atollo di Mnemba', en: 'Jozani Forest & Mnemba Atoll Snorkeling' },
        description: {
          it: 'Unico parco nazionale dell’isola, casa del raro colobo rosso di Zanzibar, abbinato a snorkeling tra coralli e pesci tropicali.',
          en: 'The island’s lush national park home to endangered Zanzibar red colobus monkeys, paired with vibrant coral-reef snorkeling.',
        },
        durationHours: 5,
        estimatedCostEur: 35,
        category: { it: 'Fauna & Mare', en: 'Wildlife & Marine' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Polpo al Curry di Cocco & Pesce alla Griglia', en: 'Coconut Octopus Curry & Grilled Catch of the Day' },
        description: {
          it: 'Polpo locale tenerissimo stufato in latte di cocco fresco, curcuma e coriandolo, o tonno e red snapper pescati in giornata.',
          en: 'Tender local octopus simmered in fresh coconut milk, turmeric, and lime, or charcoal-grilled red snapper.',
        },
        avgPriceEur: 10,
        whereToTry: {
          it: 'Lukmaan Restaurant a Stone Town o i ristorantini sulla sabbia di Jambiani e Paje.',
          en: 'Lukmaan Restaurant in Stone Town or barefoot beachfront grills in Jambiani and Paje.',
        },
      },
      {
        dish: { it: 'Zanzibar Pizza & Urojo Soup', en: 'Zanzibar Pizza & Urojo Soup' },
        description: {
          it: 'Sottile sfoglia ripiegata e cotta su piastra con verdure, spezie e uovo (o versione dolce alla banana), accanto alla zuppa speziata al mango.',
          en: 'Crisp griddled stuffed flatbread folded with savory fillings or banana-chocolate, alongside tangy spiced mango Urojo soup.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Forodhani Gardens Night Market al tramonto sul lungomare di Stone Town.',
          en: 'Forodhani Gardens Night Market along Stone Town’s seafront at dusk.',
        },
      },
      {
        dish: { it: 'Pilau Speziato & Succo di Canna da Zucchero allo Zenzero', en: 'Spiced Swahili Pilau & Ginger Sugarcane Juice' },
        description: {
          it: 'Riso profumato di cannella, chiodi di garofano e cardamomo accompagnato da succo di canna spremuto al momento con lime e zenzero.',
          en: 'Fragrant clove-and-cardamom rice paired with freshly pressed sugarcane juice brightened with lime and ginger.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Stone Town Café o banchi locali attorno al mercato di Darajani.',
          en: 'Stone Town Café or lively local spots near Darajani Market.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Cuore della cultura swahili, nata dall’incontro secolare tra Africa orientale, Oman, India ed Europa; il motto dell’isola è “pole pole” (piano piano), invito a rallentare.',
        en: 'Heartland of Swahili culture forged by centuries of East African, Omani, and Indian ties—guided by the serene island motto “pole pole” (slowly, slowly).',
      },
      customs: [
        {
          it: 'Zanzibar è a maggioranza musulmana: i costumi vanno indossati solo in spiaggia, mentre a Stone Town e nei villaggi copri spalle e ginocchia.',
          en: 'Zanzibar is predominantly Muslim: keep swimwear to beaches and resorts, and dress modestly in Stone Town and local villages.',
        },
        {
          it: 'Le maree sulla costa est (Paje, Jambiani) sono molto pronunciate: controlla gli orari dell’alta marea per nuotare e goditi le passeggiate sul reef con la bassa.',
          en: 'East-coast tides (Paje, Jambiani) shift dramatically—check tide tables for swimming and reef-walk at low water.',
        },
        {
          it: 'La pazienza è fondamentale: i servizi seguono ritmi rilassati (“pole pole”) e un sorriso cordiale apre ogni porta.',
          en: 'Embrace “pole pole” island time—service is unhurried, and a warm smile with a Swahili greeting goes a long way.',
        },
      ],
      phrase: {
        local: 'Jambo / Asante sana',
        pronunciation: 'jam-bo / a-san-te sa-na',
        meaning: {
          it: '“Ciao!” e “Grazie mille” in lingua swahili (per un saluto ancora più locale usa “Mambo!”).',
          en: '“Hello!” and “Thank you very much” in Swahili (try “Mambo!” for an even warmer local greeting).',
        },
      },
      localCurrency: 'TZS (TSh) / USD ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Nakupenda Sandbank & Prison Island: lingua di sabbia bianchissima che emerge dall’oceano turchese vicino alle tartarughe giganti di Aldabra.',
          en: 'Nakupenda Sandbank & Prison Island: disappearing ivory sandbar in turquoise water near historic Aldabra giant tortoises.',
        },
        {
          it: 'Villaggio di Jambiani & Cooperative di Alghe: costa autentica e tranquilla dove le donne locali coltivano alghe biologiche nella laguna.',
          en: 'Jambiani Village & Seaweed Cooperatives: tranquil east-coast village where local women harvest organic lagoon seaweed.',
        },
        {
          it: 'Tramonto in Dhow tradizionale a vela: navigazione silenziosa lungo la costa con frutta fresca e canti locali al calare del sole.',
          en: 'Sunset Traditional Dhow Sail: peaceful wind-powered cruise along the coral coast with fresh tropical fruit at dusk.',
        },
      ],
      dayTrips: [
        {
          it: 'Safari Blue nella Baia di Menai (intera giornata): navigazione in dhow tra mangrovie, banchi di sabbia, snorkeling e grigliata di mare.',
          en: 'Safari Blue in Menai Bay (full day): traditional dhow sailing to mangrove lagoons, sandbanks, reefs, and a seafood barbecue.',
        },
        {
          it: 'The Rock Restaurant & Michamvi Kae (mezza giornata): iconico ristorante su uno scoglio in mezzo al mare seguito dal miglior tramonto della costa est.',
          en: 'The Rock Restaurant & Michamvi Kae (half day): iconic outcrop restaurant in the sea paired with east-coast sunset views.',
        },
      ],
      savingTips: [
        {
          it: 'Dividi il soggiorno: 1–2 notti a Stone Town e 3–4 notti sulla costa (Paje/Jambiani o Nungwi) per risparmiare sui lunghi taxi giornalieri.',
          en: 'Split your stay—1–2 nights in Stone Town and 3–4 nights on the coast—to avoid pricey daily cross-island taxis.',
        },
        {
          it: 'Porta contanti in scellini tanzaniani (TZS) per mercati e piccoli ristoranti, evitando commissioni elevate delle carte e cambi sfavorevoli in dollari.',
          en: 'Carry Tanzanian Shillings (TZS) for markets and local eateries to avoid card surcharges and poor USD rounding.',
        },
        {
          it: 'Prenota escursioni come Spice Tour o Safari Blue direttamente con guide autorizzate in loco o tramite la tua guesthouse per tariffe eque.',
          en: 'Book spice tours and dhow trips through licensed local guides or your guesthouse for fair prices that directly support islanders.',
        },
      ],
      idealPaceNote: {
        it: 'Inizia con 1–2 giorni tra Stone Town e le spezie, poi rallenta sulla costa per 3–4 giorni tra maree, barriera corallina e tramonti in dhow.',
        en: 'Start with 1–2 days exploring Stone Town and spice farms, then unwind on the coast for 3–4 days of reefs, tides, and dhow sunsets.',
      },
    },
  },
  {
    id: 'muscat',
    name: { it: 'Mascate', en: 'Muscat' },
    country: { it: 'Oman', en: 'Oman' },
    countryIsoA3: 'OMN',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 23.5880, lng: 58.3829 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [10, 11, 12, 1, 2, 3],
    bestSeasonNote: {
      it: 'Da ottobre a marzo il clima è soleggiato e piacevole sui 24–29 °C, perfetto per mare, fortezze e wadi; d’estate caldo e umidità sono intensi.',
      en: 'October–March offers breezy 24–29 °C sunshine ideal for coastal forts and wadi swims; summers are intensely hot and humid.',
    },
    vibes: ['culture', 'nature', 'architecture', 'beach'],
    tagline: {
      it: 'Eleganza bianca tra montagne ocra e Mar d’Oman: incenso, moschee in marmo, fortezze portoghesi e wadi turchesi.',
      en: 'Whitewashed grace between rugged ochre peaks and the Arabian Sea—frankincense souks, marble mosques, coastal forts, and emerald wadis.',
    },
    overview: {
      it: 'A differenza delle vicine metropoli di grattacieli, Mascate custodisce un profilo basso e armonioso incastonato tra rocce vulcaniche e baie tranquille: dal profumo d’incenso di Muttrah Souq alla solennità della Grande Moschea del Sultano Qaboos e della Royal Opera House.',
      en: 'Unlike its skyscraper-studded Gulf neighbors, Muscat preserves a serene low-rise skyline nestled between dark volcanic ridges and calm bays—uniting frankincense-scented Muttrah Souq with the marble grandeur of Sultan Qaboos Grand Mosque.',
    },
    accentColor: '#0ea5e9',
    dailyCostsEur: {
      budget: { accommodation: 62, food: 28, transport: 16, activities: 15, extras: 8 },
      comfort: { accommodation: 152, food: 56, transport: 26, activities: 28, extras: 14 },
      luxury: { accommodation: 315, food: 98, transport: 38, activities: 44, extras: 22 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Muscat',
        url: 'https://www.budgetyourtrip.com/oman/muscat',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $141 budget / $301 comfort / $563 lusso.',
          en: 'Real daily traveler averages: $141 budget / $301 mid-range / $563 luxury.',
        },
      },
      {
        name: 'Numbeo — Muscat',
        url: 'https://www.numbeo.com/cost-of-living/in/Muscat',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, taxi e noleggio auto in OMR.',
          en: 'Local price reference for dining, taxis, and car rentals in OMR.',
        },
      },
      {
        name: 'Experience Oman',
        url: 'https://experienceoman.om/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Ministero del Patrimonio e del Turismo dell’Oman.',
          en: 'Official portal of Oman’s Ministry of Heritage and Tourism.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Grande Moschea del Sultano Qaboos', en: 'Sultan Qaboos Grand Mosque' },
        description: {
          it: 'Capolavoro contemporaneo in arenaria e marmo bianco con un lampadario Swarovski da 14 metri e uno dei tappeti persiani più grandi al mondo.',
          en: 'Contemporary sandstone-and-marble masterpiece housing a 14-meter crystal chandelier and a vast hand-woven Persian carpet.',
        },
        durationHours: 2,
        estimatedCostEur: 0,
        category: { it: 'Architettura & Cultura', en: 'Architecture & Culture' },
      },
      {
        name: { it: 'Muttrah Corniche, Souq & Forte di Muttrah', en: 'Muttrah Corniche, Souq & Muttrah Fort' },
        description: {
          it: 'Lungomare scenografico tra dhow storici, uno dei mercati coperti più antichi della penisola arabica e il forte panoramico al tramonto.',
          en: 'Picturesque crescent waterfront linking historic dhow harbors, Arabia’s classic covered frankincense souq, and a hilltop fort.',
        },
        durationHours: 3.5,
        estimatedCostEur: 7,
        category: { it: 'Storia & Mercati', en: 'History & Markets' },
      },
      {
        name: { it: 'Old Muscat: Palazzo Al Alam, Forti Al Jalali & Al Mirani', en: 'Old Muscat: Al Alam Palace & Twin Forts' },
        description: {
          it: 'Il palazzo cerimoniale blu e oro del Sultano incastonato tra due fortezze cinquecentesche affacciate sul mare e il vicino Museo Nazionale.',
          en: 'The Sultan’s turquoise-and-gold ceremonial palace framed by 16th-century clifftop forts and the acclaimed National Museum.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Storia & Musei', en: 'History & Museums' },
      },
      {
        name: { it: 'Royal Opera House Muscat & Spiaggia di Qurum', en: 'Royal Opera House Muscat & Qurum Beach' },
        description: {
          it: 'Splendido teatro in marmo rosato e legno intagliato che ospita orchestre internazionali, vicino alla lunga passeggiata marina di Qurum.',
          en: 'Exquisite carved-wood and rose-marble opera house hosting global performances, minutes from breezy Qurum Beach.',
        },
        durationHours: 2.5,
        estimatedCostEur: 8,
        category: { it: 'Arte & Relax', en: 'Arts & Coast' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Shuwa Omanita & Majboos', en: 'Omani Shuwa & Spiced Majboos' },
        description: {
          it: 'Agnello o capretto marinato con spezie e foglie di banano, cotto lentamente per 24 ore in forni sotterranei e servito su riso profumato.',
          en: 'Festive spiced lamb wrapped in banana leaves and slow-roasted underground for 24 hours, served over saffron rice.',
        },
        avgPriceEur: 15,
        whereToTry: {
          it: 'Bait Al Luban sulla Corniche di Muttrah o Ubhar vicino alla Royal Opera House.',
          en: 'Bait Al Luban overlooking Muttrah Corniche or refined Ubhar near the Royal Opera House.',
        },
      },
      {
        dish: { it: 'Mishkak alla Brace & Pesce Kingfish', en: 'Chargrilled Mishkak Skewers & Kingfish' },
        description: {
          it: 'Spiedini di carne marinati al tamarindo e spezie cotti sulle braci sul lungomare, accanto al pescato freschissimo del Mar d’Oman.',
          en: 'Tamarind-and-spice beef or squid skewers flame-grilled by the sea, alongside fresh Arabian Sea kingfish.',
        },
        avgPriceEur: 7,
        whereToTry: {
          it: 'Chioschi serali lungo Qurum Beach o Al Angham / Kargeen per un giardino tradizionale.',
          en: 'Evening beachfront grills at Qurum Beach or atmospheric courtyard dining at Bait Al Luban.',
        },
      },
      {
        dish: { it: 'Kahwa Omanita, Datteri & Halwa', en: 'Omani Kahwa Coffee, Dates & Halwa' },
        description: {
          it: 'Caffè leggero al cardamomo versato da caffettiere dallah, servito con datteri freschi e halwa gelatinosa allo zafferano e acqua di rose.',
          en: 'Cardamom-infused coffee poured from brass dallah pots alongside fresh dates and warm saffron-rosewater halwa.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Botteghe storiche di halwa nel Muttrah Souq o caffetterie tradizionali lungo la Corniche.',
          en: 'Traditional halwa shops inside Muttrah Souq or waterfront cafés along Muttrah Corniche.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'L’Oman è uno dei paesi più pacifici, gentili e autentici del Medio Oriente: l’ospitalità è silenziosa, sincera e priva di insistenza commerciale.',
        en: 'Oman is among the Middle East’s most peaceful, gracious, and authentic destinations—warm hospitality shines without aggressive sales pressure.',
      },
      customs: [
        {
          it: 'La Grande Moschea apre ai visitatori non musulmani solo al mattino (sabato-giovedì 8:00–11:00): servono abiti lunghi che coprano braccia e gambe, più velo per le donne.',
          en: 'The Grand Mosque welcomes non-Muslim visitors mornings only (Sat–Thu 8–11 AM) with modest long-sleeved attire and headscarves for women.',
        },
        {
          it: 'Mascate si estende per oltre 35 km lungo la costa: noleggiare un’auto o usare l’app locale Otaxi è il modo più pratico per collegare i quartieri.',
          en: 'Muscat stretches 35+ km along coastal coves: renting a car or using the metered Otaxi app makes moving between districts effortless.',
        },
        {
          it: 'Accetta con la mano destra caffè e datteri offerti come gesto di benvenuto; evita fotografie ravvicinate ai residenti senza chiedere permesso.',
          en: 'Receive offered kahwa and dates with your right hand, and always ask politely before photographing local people.',
        },
      ],
      phrase: {
        local: 'Marhaba / Shukran jazilan',
        pronunciation: 'mar-ha-ba / shu-kran ja-zi-lan',
        meaning: {
          it: '“Benvenuto / Ciao” e “Grazie moltissime” in arabo, ricambiati sempre con grande cortesia.',
          en: '“Hello / Welcome” and “Thank you very much” in Arabic, always met with genuine warmth.',
        },
      },
      localCurrency: 'OMR (ر.ع.)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Riserva Marina delle Isole Daymaniyat: arcipelago protetto a 45 minuti di barca con tartarughe marine, coralli intatti e acqua cristallina.',
          en: 'Daymaniyat Islands Marine Reserve: protected offshore archipelago 45 minutes by boat teeming with sea turtles and pristine coral.',
        },
        {
          it: 'Museo Bait Al Zubair & Quartiere Riyam: raffinata collezione etnografica su pugnali khanjar, gioielli d’argento e storia marinara omanita.',
          en: 'Bait Al Zubair Museum: intimate heritage collection showcasing silver khanjar daggers, traditional textiles, and Omani seafaring.',
        },
        {
          it: 'Sentiero C38 (Riyam – Muttrah): breve trekking panoramico su antiche mulattiere di montagna con vista mozzafiato sul porto e sulle fortezze.',
          en: 'Muttrah Geotrek (C38 Trail): scenic historic ridge path linking Riyam and Muttrah with commanding views over harbor and forts.',
        },
      ],
      dayTrips: [
        {
          it: 'Wadi Shab & Bimmah Sinkhole (1h30 verso sud): canyon spettacolare con piscine naturali color smeraldo e una grotta nascosta raggiungibile a nuoto.',
          en: 'Wadi Shab & Bimmah Sinkhole (1.5 hrs south): dramatic palm-lined gorge of turquoise swimming pools leading to a hidden waterfall cave.',
        },
        {
          it: 'Nizwa, Forte Storico & Jebel Akhdar (1h45 nell’entroterra): antica capitale dell’Oman celebre per il mercato del bestiame del venerdì e i canyon montani.',
          en: 'Nizwa Fort & Jebel Akhdar (1 hr 45 min inland): historic oasis capital famed for its Friday souq and terraced mountain villages.',
        },
      ],
      savingTips: [
        {
          it: 'Usa Otaxi (tassametro trasparente via app) invece dei taxi non ufficiali o noleggia un’auto compatta: la benzina in Oman costa pochissimo.',
          en: 'Use the Otaxi app for transparent metered fares, or rent a compact car—fuel in Oman is remarkably affordable.',
        },
        {
          it: 'Alterna la cucina omanita nei ristoranti tradizionali ai tantissimi locali indiani, pakistani e turchi di Ruwi e Al Khuwair per pasti squisiti a 5–8 €.',
          en: 'Mix traditional Omani eateries with vibrant South Asian and Turkish kitchens in Ruwi or Al Khuwair for delicious €5–8 meals.',
        },
        {
          it: 'La Grande Moschea, le spiagge pubbliche di Qurum e Qantab, il Muttrah Souq e la Corniche sono tutti completamente gratuiti.',
          en: 'Top experiences—Grand Mosque, Muttrah Souq, Corniche walks, and public beaches like Qurum—are completely free.',
        },
      ],
      idealPaceNote: {
        it: 'Dedica 2 giorni a Mascate (Grande Moschea, Muttrah, Old Muscat, Opera), 1 giorno a Wadi Shab e 1 giorno alle Isole Daymaniyat o a Nizwa.',
        en: 'Give 2 days to Muscat’s mosques, forts, and souq, 1 day to Wadi Shab, and 1 day to Daymaniyat snorkeling or historic Nizwa.',
      },
    },
  },
  {
    id: 'nairobi',
    name: { it: 'Nairobi', en: 'Nairobi' },
    country: { it: 'Kenya', en: 'Kenya' },
    countryIsoA3: 'KEN',
    continent: 'africa-middle-east',
    zoneId: 'middle-east-africa',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: -1.2921, lng: 36.8219 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [7, 8, 9, 10, 1, 2],
    bestSeasonNote: {
      it: 'Luglio-ottobre (secco e fresco, stagione della Grande Migrazione) e gennaio-febbraio sono ideali; evita aprile-maggio per le grandi piogge.',
      en: 'July–October (crisp, dry Great Migration season) and January–February are prime; avoid heavy rains in April–May.',
    },
    vibes: ['nature', 'adventure', 'culture', 'food'],
    tagline: {
      it: 'L’unica capitale al mondo con un parco nazionale di leoni e rinoceronti sullo sfondo dei grattacieli, cuore creativo dell’Africa orientale.',
      en: 'The only capital on Earth with wild lions and rhinos framing its skyline—East Africa’s bold creative and conservation hub.',
    },
    overview: {
      it: 'Posta a 1.795 metri su un altopiano fresco e verdeggiante, Nairobi sorprende oltre il suo ruolo di porta dei safari: unisce riserve faunistiche uniche come il Nairobi National Park e lo Sheldrick Wildlife Trust a una scena contemporanea vibrante di arte, caffè keniota, design e musica.',
      en: 'Elevated at 1,795 meters with crisp highland air, Nairobi is far more than a safari gateway—uniting Nairobi National Park and the Sheldrick elephant sanctuary with a dynamic scene of Kenyan specialty coffee, contemporary art, and design.',
    },
    accentColor: '#16a34a',
    dailyCostsEur: {
      budget: { accommodation: 20, food: 12, transport: 7, activities: 11, extras: 4 },
      comfort: { accommodation: 60, food: 26, transport: 13, activities: 21, extras: 8 },
      luxury: { accommodation: 145, food: 54, transport: 24, activities: 36, extras: 14 },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Nairobi',
        url: 'https://www.budgetyourtrip.com/kenya/nairobi',
        type: 'budget',
        note: {
          it: 'Medie giornaliere reali di viaggio: $59 budget / $139 comfort / $298 lusso.',
          en: 'Real daily traveler averages: $59 budget / $139 mid-range / $298 luxury.',
        },
      },
      {
        name: 'Numbeo — Nairobi',
        url: 'https://www.numbeo.com/cost-of-living/in/Nairobi',
        type: 'cost-of-living',
        note: {
          it: 'Riferimento prezzi locali per pasti, caffè e ride-hailing in KES.',
          en: 'Local cost reference for dining, cafés, and ride-hailing in KES.',
        },
      },
      {
        name: 'Magical Kenya',
        url: 'https://magicalkenya.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Kenya Tourism Board.',
          en: 'Official portal of the Kenya Tourism Board.',
        },
      },
    ],
    mustVisit: [
      {
        name: { it: 'Nairobi National Park (Safari all’Alba)', en: 'Nairobi National Park Sunrise Safari' },
        description: {
          it: 'A 20 minuti dal centro, una vera savana popolata da rinoceronti neri, leoni, giraffe e bufali con i grattacieli all’orizzonte.',
          en: 'Just 20 minutes from downtown, spot endangered black rhinos, lions, giraffes, and buffalo silhouetted against the city skyline.',
        },
        durationHours: 4.5,
        estimatedCostEur: 45,
        category: { it: 'Fauna & Safari', en: 'Wildlife & Safari' },
      },
      {
        name: { it: 'Sheldrick Wildlife Trust & Giraffe Centre (Karen)', en: 'Sheldrick Wildlife Trust & Giraffe Centre' },
        description: {
          it: 'Celebre orfanotrofio per piccoli elefanti salvati e centro di conservazione delle rare giraffe di Rothschild nel quartiere verde di Karen.',
          en: 'Renowned sanctuary rehabilitating orphaned baby elephants paired with a conservation center for endangered Rothschild giraffes.',
        },
        durationHours: 3.5,
        estimatedCostEur: 32,
        category: { it: 'Conservazione & Natura', en: 'Conservation & Nature' },
      },
      {
        name: { it: 'Museo Karen Blixen & Kazuri Beads', en: 'Karen Blixen Museum & Kazuri Beads' },
        description: {
          it: 'La storica fattoria ai piedi delle Ngong Hills raccontata in “La mia Africa”, vicina alla cooperativa femminile di ceramiche dipinte a mano.',
          en: 'The storied farmhouse beneath the Ngong Hills immortalized in “Out of Africa,” beside a women-run handmade ceramic bead workshop.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Storia & Artigianato', en: 'History & Crafts' },
      },
      {
        name: { it: 'Foresta di Karura & National Museum of Kenya', en: 'Karura Forest & National Museum of Kenya' },
        description: {
          it: 'Oltre 1.000 ettari di foresta urbana con cascate, grotte e scimmie colobo, abbinati alle sale sui fossili della Rift Valley e sull’arte africana.',
          en: 'Over 1,000 hectares of tranquil urban forest trails, waterfalls, and colobus monkeys paired with Rift Valley paleontology galleries.',
        },
        durationHours: 3.5,
        estimatedCostEur: 15,
        category: { it: 'Natura & Cultura', en: 'Nature & Culture' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Nyama Choma con Ugali & Kachumbari', en: 'Nyama Choma with Ugali & Kachumbari' },
        description: {
          it: 'Carne di capra o manzo arrostita lentamente sulla brace con sale, accompagnata da polenta bianca di mais (ugali) e insalata fresca di pomodoro e cipolla.',
          en: 'Slow-chargrilled Kenyan goat or beef served communal-style with hearty maize ugali, sukuma wiki greens, and bright kachumbari salsa.',
        },
        avgPriceEur: 10,
        whereToTry: {
          it: 'Njuguna’s Place su Waiyaki Way per un’atmosfera locale autentica o Carnivore per la grigliata storica.',
          en: 'Njuguna’s Place on Waiyaki Way for authentic local flair or K’Osewe (Ranalo Foods) downtown.',
        },
      },
      {
        dish: { it: 'Chapati, Pilau Swahili & Samosa Speziati', en: 'Flaky Chapati, Swahili Pilau & Spiced Samosas' },
        description: {
          it: 'Sfoglie calde di chapati arrotolate, riso aromatico alle spezie della costa e samosa croccanti ripieni di carne o lenticchie.',
          en: 'Soft layered flatbreads, fragrant spiced coastal rice, and crisp hand-folded samosas reflecting East African and Indian ties.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Mama Oliech Restaurant a Kilimani o i locali swahili e indiani del quartiere Westlands.',
          en: 'Mama Oliech in Kilimani or bustling Swahili and Kenyan-Indian kitchens across Westlands.',
        },
      },
      {
        dish: { it: 'Caffè Keniota AA & Tè Chai Speziato', en: 'Single-Origin Kenyan AA Coffee & Masala Chai' },
        description: {
          it: 'Tra i migliori caffè arabica d’altura al mondo, celebre per le note fruttate e agrumate, accanto al tè nero keniota bollito con latte e spezie.',
          en: 'World-prized high-altitude Kenyan AA arabica brimming with berry-citrus notes, alongside fragrant milk-simmered Kenyan chai.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Spring Valley Coffee, Connect Coffee Roasters a Westlands o Tin Roof Café a Karen.',
          en: 'Spring Valley Coffee, Connect Coffee Roasters in Westlands, or leafy Tin Roof Café in Karen.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Giovane, energica e profondamente intraprendente (“Silicon Savannah”), Nairobi fonde oltre 40 identità etniche keniote con ospitalità sincera, musica afrobeat e orgoglio ambientale.',
        en: 'Youthful, creative, and entrepreneurial (“Silicon Savannah”), Nairobi weaves 40+ Kenyan communities into a warm city proud of its wildlife and music.',
      },
      customs: [
        {
          it: 'Il saluto viene prima di tutto: inizia ogni conversazione con “Habari?” o “Jambo!” e una stretta di mano cordiale prima di fare domande.',
          en: 'Greetings come first: open interactions with a warm “Habari?” or “Hello, how are you?” before jumping straight into requests.',
        },
        {
          it: 'In Kenya i sacchetti di plastica monouso sono severamente vietati per legge (anche nel bagaglio in arrivo): porta borse riutilizzabili in tela.',
          en: 'Single-use plastic carrier bags are strictly banned nationwide—even in incoming luggage—so pack reusable cloth totes.',
        },
        {
          it: 'Per spostarti tra i quartieri (Westlands, Kilimani, Karen) usa Uber o Bolt: sono economici, diffusi e sicuri soprattutto dopo il tramonto.',
          en: 'Use Uber or Bolt to hop between Westlands, Kilimani, and Karen—they are affordable, reliable, and best after dark.',
        },
      ],
      phrase: {
        local: 'Habari yako? / Asante sana',
        pronunciation: 'ha-ba-ri ya-ko / a-san-te sa-na',
        meaning: {
          it: '“Come stai?” e “Grazie mille” in swahili (la risposta classica a “Habari?” è “Nzuri!”, cioè “Bene!”).',
          en: '“How are you?” and “Thank you very much” in Swahili (reply “Nzuri!” meaning “Good!”).',
        },
      },
      localCurrency: 'KES (KSh)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Nairobi Contemporary Art Institute (NCAI) & Kuona Artists Collective: spazi indipendenti dove scoprire i talenti emergenti dell’arte est-africana.',
          en: 'Nairobi Contemporary Art Institute & Kuona Artists Collective: dynamic indie spaces showcasing East African contemporary artists.',
        },
        {
          it: 'Maasai Market (itinerante nei vari giorni della settimana): esplosione di tessuti shuka, perline maasai, legno intagliato e cesti sisal.',
          en: 'Rotating Maasai Market: colorful open-air craft bazaar overflowing with beaded jewelry, woven sisal baskets, and shuka textiles.',
        },
        {
          it: 'KICC Helipad (Kenyatta International Convention Centre): terrazza panoramica sul tetto dell’edificio più iconico del centro a 360°.',
          en: 'KICC Helipad Rooftop: iconic downtown landmark tower offering sweeping 360-degree views across Nairobi and the distant park.',
        },
      ],
      dayTrips: [
        {
          it: 'Lago Naivasha & Hell’s Gate National Park (1h45 nella Rift Valley): safari in bicicletta tra zebre e gazzelle, canyon geotermici e ippopotami sul lago.',
          en: 'Lake Naivasha & Hell’s Gate National Park (1 hr 45 min): cycle past zebras and dramatic Rift Valley gorges plus boat rides near hippos.',
        },
        {
          it: 'Kiambethu Tea Farm a Limuru (45 min sugli altopiani): storica piantagione di tè keniota circondata da foresta indigena con pranzo in veranda.',
          en: 'Kiambethu Tea Farm in Limuru (45 min uphill): historic highland tea estate surrounded by indigenous forest and veranda lunches.',
        },
      ],
      savingTips: [
        {
          it: 'Prenota la visita delle 11:00 allo Sheldrick Wildlife Trust sul sito ufficiale con settimane di anticipo (l’adozione simbolica o il biglietto diretto costa molto meno dei pacchetti agenzia).',
          en: 'Reserve the 11 AM Sheldrick Wildlife Trust visit weeks ahead directly on their official site rather than paying steep agency packages.',
        },
        {
          it: 'Raggruppa tutte le tappe della zona di Karen (Nairobi National Park all’alba, Sheldrick alle 11, Giraffe Centre e Karen Blixen) nella stessa giornata per risparmiare tempo e trasferimenti nel traffico.',
          en: 'Cluster Nairobi National Park at dawn, Sheldrick at 11 AM, Giraffe Centre, and Karen Blixen in one Karen-side day to beat traffic and fare costs.',
        },
        {
          it: 'I biglietti dei parchi gestiti dal KWS (come Nairobi National Park) si pagano esclusivamente in modalità digitale/carta tramite piattaforma eCitizen — prepara il pagamento prima dell’ingresso.',
          en: 'Kenya Wildlife Service park fees are strictly cashless via eCitizen/card—set up payment in advance to breeze through the gate.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono di vivere safari urbano e santuari a Karen, la Foresta di Karura, arte e caffè a Westlands e un’escursione nella Rift Valley al Lago Naivasha.',
        en: 'Four days smoothly covers Nairobi National Park and Karen sanctuaries, Karura Forest, Westlands cafés and art, plus a Rift Valley day trip.',
      },
    },
  },
];
