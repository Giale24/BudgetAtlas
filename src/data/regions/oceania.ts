import type { City } from '../../types/atlas';

export const OCEANIA_CITIES: City[] = [
  {
    id: 'sydney',
    name: { it: 'Sydney', en: 'Sydney' },
    country: { it: 'Australia', en: 'Australia' },
    countryIsoA3: 'AUS',
    continent: 'oceania',
    zoneId: 'oceania',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: -33.8688, lng: 151.2093 },
    idealDays: 5,
    minDays: 3,
    maxDays: 7,
    bestMonths: [2, 3, 4, 10, 11],
    bestSeasonNote: {
      it: 'Primavera australe (ottobre-novembre) e inizio autunno (febbraio-aprile) offrono giornate soleggiate, mare balneabile e meno folla estiva.',
      en: 'Southern spring (October–November) and early autumn (February–April) offer warm beach days, sunny skies, and lighter crowds.',
    },
    vibes: ['beach', 'architecture', 'nature', 'food'],
    tagline: {
      it: 'Una delle baie più spettacolari del pianeta, spiagge oceaniche e architettura iconica.',
      en: 'One of Earth’s most dazzling natural harbors, golden surf beaches, and sculptural icons.',
    },
    overview: {
      it: 'Abbracciata da un porto naturale frastagliato di insenature turchesi, Sydney fonde la vitalità cosmopolita di una grande metropoli con uno stile di vita luminoso all’aria aperta. Tra traghetti che solcano la baia davanti all’Opera House, sentieri sulle scogliere da Bondi a Coogee e caffè specialty nei quartieri vittoriani, ogni giornata profuma d’oceano.',
      en: 'Curving around a glittering harbor of turquoise coves, Sydney marries cosmopolitan sophistication with a sunlit outdoor lifestyle. From ferry rides past the Opera House and clifftop walks between Bondi and Coogee to leafy Victorian neighborhoods, every day feels kissed by the Pacific.',
    },
    accentColor: '#2dd4bf',
    dailyCostsEur: {
      budget: {
        accommodation: 30,
        food: 19,
        transport: 8,
        activities: 9,
        extras: 5,
      },
      comfort: {
        accommodation: 102,
        food: 44,
        transport: 14,
        activities: 22,
        extras: 12,
      },
      luxury: {
        accommodation: 345,
        food: 115,
        transport: 38,
        activities: 48,
        extras: 34,
      },
    },
    mustVisit: [
      {
        name: { it: 'Sydney Opera House e Circular Quay', en: 'Sydney Opera House & Circular Quay' },
        description: {
          it: 'Le celebri vele bianche di Jørn Utzon affacciate sul porto, i vicoli storici di The Rocks e i giardini botanici reali.',
          en: 'Jørn Utzon’s sculptural sails overlooking the harbor, flanked by historic The Rocks and the Royal Botanic Garden.',
        },
        durationHours: 3,
        estimatedCostEur: 26,
        category: { it: 'Architettura & Icona', en: 'Architecture & Icon' },
      },
      {
        name: { it: 'Sentiero Costiero Bondi to Coogee', en: 'Bondi to Coogee Coastal Walk' },
        description: {
          it: 'Sei chilometri panoramici a picco sulle scogliere tra spiagge da surf, piscine naturali oceaniche e punti d’avvistamento balene.',
          en: 'A breathtaking 6 km clifftop trail linking iconic surf beaches, ocean rock pools, and Pacific lookouts.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Natura & Mare', en: 'Coastal Hike & Beach' },
      },
      {
        name: { it: 'Traghetto per Manly Beach', en: 'Manly Ferry & Beachfront' },
        description: {
          it: 'Trenta minuti di navigazione spettacolare attraverso Sydney Harbour fino alla penisola rilassata di Manly e Shelly Beach.',
          en: 'A classic 30-minute harbor ferry ride leading to laid-back Manly Beach and snorkel-friendly Shelly Beach.',
        },
        durationHours: 4,
        estimatedCostEur: 11,
        category: { it: 'Esperienza & Spiaggia', en: 'Harbor & Beach' },
      },
      {
        name: { it: 'Art Gallery of NSW & Sydney Modern', en: 'Art Gallery of NSW & Sydney Modern' },
        description: {
          it: 'Straordinario museo d’arte aborigena, australiana e contemporanea arricchito dal luminoso padiglione progettato da SANAA.',
          en: 'World-class Indigenous, Australian, and contemporary art housed in both a neoclassical hall and SANAA’s luminous pavilion.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Arte & Cultura', en: 'Art & Culture' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Frutti di mare freschi e Sydney Rock Oysters', en: 'Fresh Seafood & Sydney Rock Oysters' },
        description: {
          it: 'Ostriche minerali della costa del New South Wales, gamberoni locali e barramundi alla griglia gustati affacciati sull’acqua.',
          en: 'Briny local rock oysters, tiger prawns, and grilled barramundi enjoyed right by the harbor.',
        },
        avgPriceEur: 22,
        whereToTry: {
          it: 'Sydney Fish Market o bistrot sul mare a Watson’s Bay e Barangaroo',
          en: 'Sydney Fish Market or waterfront spots in Watsons Bay and Barangaroo',
        },
      },
      {
        dish: { it: 'Brunch Australiano e Flat White', en: 'Aussie Brunch & Flat White' },
        description: {
          it: 'Pane a lievitazione naturale con avocado, uova in camicia, ricotta montata e caffè specialty tostato in città.',
          en: 'Artisan sourdough stacked with smashed avocado, poached eggs, seasonal herbs, and velvety specialty flat white.',
        },
        avgPriceEur: 16,
        whereToTry: {
          it: 'Caffetterie di Surry Hills, Paddington o Bondi',
          en: 'Independent cafés in Surry Hills, Paddington, or Bondi',
        },
      },
      {
        dish: { it: 'Cucina Asian-Fusion e Meat Pie Artigianale', en: 'Asian-Fusion Dining & Artisan Meat Pie' },
        description: {
          it: 'Riflesso del multiculturalismo di Sydney: dai ravioli e noodle di Haymarket fino alla storica pie calda servita con purè di piselli.',
          en: 'Reflecting Sydney’s vibrant Pacific identity—from Haymarket dumplings to a classic flaky gourmet meat pie.',
        },
        avgPriceEur: 14,
        whereToTry: {
          it: 'Chinatown / Spice Alley o Harry’s Cafe de Wheels a Woolloomooloo',
          en: 'Spice Alley in Chippendale or iconic Harry’s Cafe de Wheels',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Sydney combina rilassatezza balneare, passione per lo sport all’alba e un vivace tessuto multiculturale profondamente legato sia alla storia aborigena Gadigal sia al Pacifico.',
        en: 'Sydney blends breezy beach culture, early-morning outdoor rituals, and a vibrant multicultural society grounded in Gadigal Aboriginal heritage and Pacific openness.',
      },
      customs: [
        {
          it: 'In spiaggia nuota sempre tra le bandiere rosse e gialle sorvegliate dai bagnini: le correnti oceaniche (rip currents) possono essere forti.',
          en: 'Always swim between the red-and-yellow lifeguarded flags—Australian surf beaches have strong rip currents.',
        },
        {
          it: 'La mancia non è obbligatoria in Australia grazie agli stipendi minimi regolati, ma un 10% è apprezzato nei ristoranti di fascia alta.',
          en: 'Tipping is not expected in Australia, though leaving around 10% is appreciated for standout full-service dining.',
        },
        {
          it: 'Il sole australiano ha un indice UV altissimo anche con cielo velato: usa sempre crema SPF 50+ e cappello.',
          en: 'Australia’s UV index is intense even on overcast days—wear SPF 50+ sunscreen and sunglasses year-round.',
        },
      ],
      phrase: {
        local: 'G’day mate / No worries',
        pronunciation: 'Ghe-dèi mèit / No uòrris',
        meaning: { it: 'Ciao amico / Nessun problema, figurati', en: 'Hello friend / You’re welcome, no problem' },
      },
      localCurrency: 'AUD (A$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Wendy Whiteley’s Secret Garden: incantevole giardino terrazzato affacciato sull’Harbour Bridge a Lavender Bay.',
          en: 'Wendy Whiteley’s Secret Garden: a whimsical terraced botanical sanctuary overlooking the Harbour Bridge in Lavender Bay.',
        },
        {
          it: 'Paddington & Five Ways: case a schiera vittoriane con verande in ferro battuto, gallerie d’arte e mercatini del sabato.',
          en: 'Paddington & Five Ways: ornate iron-lace Victorian terraces lined with galleries, boutiques, and Saturday markets.',
        },
        {
          it: 'Barangaroo Reserve e Piscina Marrinawi Cove: parco costiero progettato con piante autoctone e bagno gratuito nella baia.',
          en: 'Barangaroo Reserve & Marrinawi Cove: a sculpted native sandstone headland with a netted harbor swimming cove.',
        },
      ],
      dayTrips: [
        {
          it: 'Blue Mountains (2h di treno diretto): canyon bluastri di eucalipti, formazioni rocciose delle Three Sisters e cascate.',
          en: 'Blue Mountains (2h direct train): misty eucalyptus gorges, the Three Sisters rock formation, and rainforest trails.',
        },
        {
          it: 'Royal National Park (1h): scogliere bianche di Wedding Cake Rock, lagune turchesi e sentieri costieri selvaggi.',
          en: 'Royal National Park (1h): dramatic coastal cliffs, Figure Eight Pools, and unspoiled bushland beaches.',
        },
      ],
      savingTips: [
        {
          it: 'Paga treni, bus e traghetti con carta contactless Opal: c’è un tetto massimo giornaliero e la domenica/venerdì tariffe scontate.',
          en: 'Tap your contactless card on all trains, buses, and ferries to automatically trigger Opal daily and weekend fare caps.',
        },
        {
          it: 'Le spiagge, le piscine oceaniche naturali (come Bronte Baths), i parchi e le collezioni permanenti dei musei sono gratuiti.',
          en: 'Sydney’s greatest experiences—beaches, ocean rock pools like Bronte Baths, coastal walks, and major galleries—are free.',
        },
        {
          it: 'Scegli l’attraversamento pedonale gratuito del Sydney Harbour Bridge (o il Pylon Lookout) invece del costoso BridgeClimb.',
          en: 'Walk across the Sydney Harbour Bridge footpath for free (or climb the affordable Pylon Lookout) instead of paying for BridgeClimb.',
        },
      ],
      idealPaceNote: {
        it: 'Cinque giorni permettono di vivere la baia, Bondi e Manly senza fretta, esplorare i quartieri creativi e dedicare un giorno alle Blue Mountains.',
        en: 'Five days let you savor harbor ferries, coastal walks, leafy neighborhoods, and a full day trip to the Blue Mountains.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Sydney',
        url: 'https://www.budgetyourtrip.com/australia/sydney',
        type: 'budget',
        note: {
          it: 'Media giornaliera $77 budget / $211 comfort / $632 lusso',
          en: 'Daily travel averages: $77 budget / $211 mid-range / $632 luxury',
        },
      },
      {
        name: 'Numbeo — Sydney',
        url: 'https://www.numbeo.com/cost-of-living/in/Sydney',
        type: 'cost-of-living',
        note: {
          it: 'Costo della vita, ristorazione e tariffe trasporti Opal',
          en: 'Local dining, grocery, and Opal transit cost benchmarks',
        },
      },
      {
        name: 'Sydney.com',
        url: 'https://www.sydney.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Sydney e New South Wales',
          en: 'Official Sydney & New South Wales tourism guide',
        },
      },
    ],
  },
  {
    id: 'melbourne',
    name: { it: 'Melbourne', en: 'Melbourne' },
    country: { it: 'Australia', en: 'Australia' },
    countryIsoA3: 'AUS',
    continent: 'oceania',
    zoneId: 'oceania',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: -37.8136, lng: 144.9631 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [2, 3, 4, 10, 11],
    bestSeasonNote: {
      it: 'Marzo-aprile e ottobre-novembre uniscono clima mite, festival culturali e colori spettacolari nei grandi giardini cittadini.',
      en: 'March–April and October–November bring mild weather, peak festival energy, and vibrant seasonal parks.',
    },
    vibes: ['food', 'culture', 'nightlife', 'architecture'],
    tagline: {
      it: 'La capitale culturale e del caffè d’Australia tra vicoli di street art, tram storici e Great Ocean Road.',
      en: 'Australia’s cultural and coffee capital of street-art laneways, heritage trams, and coastal road trips.',
    },
    overview: {
      it: 'Eclettica, creativa e irresistibilmente europea nello spirito ma fieramente australiana nel carattere, Melbourne si scopre perdendosi nei suoi vicoli (laneways) dipinti di murales, sorseggiando caffè d’eccellenza a Fitzroy e ascoltando musica dal vivo ogni sera. È anche il punto di partenza per la mitica Great Ocean Road.',
      en: 'Eclectic, artistic, and effortlessly cool, Melbourne rewards curiosity: duck down mural-covered laneways, sip world-leading specialty coffee in Fitzroy, and catch live music almost any night of the week. It is also the gateway to the legendary Great Ocean Road.',
    },
    accentColor: '#6366f1',
    dailyCostsEur: {
      budget: {
        accommodation: 26,
        food: 17,
        transport: 7,
        activities: 8,
        extras: 4,
      },
      comfort: {
        accommodation: 94,
        food: 42,
        transport: 12,
        activities: 19,
        extras: 11,
      },
      luxury: {
        accommodation: 340,
        food: 112,
        transport: 36,
        activities: 48,
        extras: 34,
      },
    },
    mustVisit: [
      {
        name: { it: 'Laneways del Centro (Hosier Lane, Degraves & Block Arcade)', en: 'CBD Laneways (Hosier Lane, Degraves & Block Arcade)' },
        description: {
          it: 'Un labirinto pedonale di gallerie ottocentesche, caffè all’aperto e muri ricoperti di street art in continua trasformazione.',
          en: 'A walkable maze of 19th-century mosaic arcades, buzzing espresso lanes, and ever-evolving street-art murals.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Cultura Urbana', en: 'Urban Culture' },
      },
      {
        name: { it: 'National Gallery of Victoria (NGV) e Federation Square', en: 'National Gallery of Victoria & Federation Square' },
        description: {
          it: 'Il museo d’arte più antico e visitato d’Australia affiancato dal centro culturale e cinematografico ACMI.',
          en: 'Australia’s oldest and most visited art museum paired with Federation Square’s cultural spaces and ACMI.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Arte & Musei', en: 'Art & Museums' },
      },
      {
        name: { it: 'Queen Victoria Market e State Library Victoria', en: 'Queen Victoria Market & State Library Victoria' },
        description: {
          it: 'Lo storico mercato alimentare del 1878 e la magnifica sala di lettura ottagonale La Trobe della biblioteca statale.',
          en: 'Melbourne’s bustling 1878 fresh-food market paired with the breathtaking domed La Trobe Reading Room.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Storia & Mercato', en: 'Heritage & Market' },
      },
      {
        name: { it: 'Quartiere Fitzroy e St Kilda Pier al Tramonto', en: 'Fitzroy Creative District & St Kilda Sunset' },
        description: {
          it: 'Boutique indie, negozi di dischi e rooftop su Brunswick Street di giorno; lungomare e colonia di piccoli pinguini a St Kilda al crepuscolo.',
          en: 'Indie boutiques, vinyl shops, and rooftops along Brunswick Street by day; bay views and little penguins at St Kilda by dusk.',
        },
        durationHours: 4,
        estimatedCostEur: 0,
        category: { it: 'Quartieri & Natura', en: 'Neighborhoods & Bay' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Specialty Coffee ("Magic") e Croissant Artigianali', en: 'Melbourne “Magic” Coffee & Artisan Pastries' },
        description: {
          it: 'Doppio ristretto con latte micro-schiumato (invenzione locale) abbinato ai celebri croissant sfogliati a mano di Lune.',
          en: 'Melbourne’s signature double-ristretto milk coffee paired with world-famous hand-laminated pastries.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Patricia Coffee Brewers, Proud Mary (Collingwood) o Lune Croissanterie',
          en: 'Patricia Coffee Brewers, Proud Mary in Collingwood, or Lune Croissanterie',
        },
      },
      {
        dish: { it: 'Cucina Multiculturale (Greca, Vietnamita e Italiana)', en: 'Multicultural Eats (Greek, Vietnamese & Italian)' },
        description: {
          it: 'Dalle storiche taverne di Lonsdale Street ai profumati pho di Victoria Street fino ai grandi ristoranti italo-australiani di Carlton.',
          en: 'From Lonsdale Street souvlaki and Richmond’s Vietnamese pho to classic Italian pasta institutions on Lygon Street.',
        },
        avgPriceEur: 18,
        whereToTry: {
          it: 'Lygon Street (Carlton), Victoria Street (Richmond) o Hardware Lane',
          en: 'Lygon Street in Carlton, Victoria Street in Richmond, or CBD lanes',
        },
      },
      {
        dish: { it: 'Modern Australian Tasting Plates', en: 'Modern Australian Dining' },
        description: {
          it: 'Piatti stagionali creativi che valorizzano ingredienti autoctoni (finger lime, saltbush) e vini della vicina Yarra Valley.',
          en: 'Seasonal small plates spotlighting Victorian produce, native botanicals, and cool-climate Yarra Valley wines.',
        },
        avgPriceEur: 28,
        whereToTry: {
          it: 'Bistrot di Flinders Lane, Fitzroy o Collingwood',
          en: 'Bistros along Flinders Lane, Fitzroy, or Collingwood',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Melbourne è ossessionata da quattro cose: il caffè fatto a regola d’arte, la scena gastronomica indipendente, l’arte contemporanea e lo sport (dal calcio australiano AFL agli Australian Open).',
        en: 'Melbourne thrives on four passions: uncompromising specialty coffee, independent dining, contemporary arts, and major sporting events from AFL football to the Australian Open.',
      },
      customs: [
        {
          it: 'Vestiti sempre “a cipolla”: Melbourne è famosa per offrire “quattro stagioni in un solo giorno”.',
          en: 'Always dress in layers—Melbourne is famously known for delivering “four seasons in one day.”',
        },
        {
          it: 'Nel centro storico (CBD) esiste una Free Tram Zone: sali e scendi liberamente senza strisciare la carta Myki dentro il perimetro.',
          en: 'Within the central CBD Free Tram Zone, ride freely without tapping a Myki card—only tap when traveling beyond it.',
        },
        {
          it: 'Nei bar e caffetterie molti ordinano e pagano al bancone prima di sedersi; il servizio è amichevole e informale.',
          en: 'Many cafés and pubs use counter ordering; service is relaxed, friendly, and unpretentious.',
        },
      ],
      phrase: {
        local: 'How ya going? / Arvo',
        pronunciation: 'Hau ia gò-in? / Àr-vo',
        meaning: { it: 'Come va? / Pomeriggio (slang australiano)', en: 'How are you? / Afternoon (classic Aussie slang)' },
      },
      localCurrency: 'AUD (A$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Royal Botanic Gardens & Shrine of Remembrance: 38 ettari di flora mondiale e splendida terrazza panoramica sul centro.',
          en: 'Royal Botanic Gardens & Shrine of Remembrance: 38 hectares of lush gardens plus sweeping skyline views from the Shrine balcony.',
        },
        {
          it: 'Abbotsford Convent: ex convento gotico sul fiume Yarra trasformato in polo culturale con giardini, panetterie e mercati.',
          en: 'Abbotsford Convent: a peaceful heritage arts precinct by the Yarra River with sourdough bakeries and weekend markets.',
        },
        {
          it: 'South Melbourne Market: più raccolto del Queen Victoria, celebre per i suoi dim sum caldi, ostriche fresche e pasticcerie.',
          en: 'South Melbourne Market: a beloved neighborhood gem famous for hot dim sims, fresh oysters, and French pastries.',
        },
      ],
      dayTrips: [
        {
          it: 'Great Ocean Road e Dodici Apostoli (giornata intera): una delle strade costiere più spettacolari al mondo tra faraglioni e koala.',
          en: 'Great Ocean Road & Twelve Apostles (full day): iconic ocean highway of limestone sea stacks, rainforest, and wild koalas.',
        },
        {
          it: 'Yarra Valley o Phillip Island (1h-1h45): degustazioni di Pinot Noir tra colline verdi oppure la parata dei pinguini al tramonto.',
          en: 'Yarra Valley or Phillip Island (1h–1h45): world-class cool-climate wineries or the sunset Penguin Parade on the coast.',
        },
      ],
      savingTips: [
        {
          it: 'Sfrutta al massimo la Free Tram Zone del centro e il tram storico gratuito City Circle (linea 35) per orientarti.',
          en: 'Maximize the CBD Free Tram Zone and the heritage City Circle Tram (Route 35) to explore downtown for free.',
        },
        {
          it: 'Quasi tutti i grandi luoghi culturali — NGV, ACMI, State Library e giardini botanici — offrono accesso permanente gratuito.',
          en: 'Top cultural highlights including NGV International, ACMI, State Library, and Royal Botanic Gardens are free.',
        },
        {
          it: 'Per pranzo esplora le gastronomie del Queen Victoria Market o i locali vietnamiti di Richmond per pasti completi a 8-12 €.',
          en: 'Grab lunch at Queen Victoria Market deli stalls or Richmond’s Vietnamese eateries for filling €8–12 meals.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono 2,5-3 giorni rilassati tra centro, Fitzroy e St Kilda più una giornata memorabile sulla Great Ocean Road.',
        en: 'Four days cover downtown laneways, Fitzroy, and St Kilda smoothly while reserving a full day for the Great Ocean Road.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Melbourne',
        url: 'https://www.budgetyourtrip.com/australia/melbourne',
        type: 'budget',
        note: {
          it: 'Media giornaliera $68 budget / $194 comfort / $621 lusso',
          en: 'Daily travel averages: $68 budget / $194 mid-range / $621 luxury',
        },
      },
      {
        name: 'Numbeo — Melbourne',
        url: 'https://www.numbeo.com/cost-of-living/in/Melbourne',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione, caffè e trasporti pubblici',
          en: 'Local dining, café, and public transit price indices',
        },
      },
      {
        name: 'Visit Melbourne',
        url: 'https://www.visitmelbourne.com/',
        type: 'official',
        note: {
          it: 'Guida turistica ufficiale di Melbourne e Victoria',
          en: 'Official Melbourne & Victoria tourism portal',
        },
      },
    ],
  },
  {
    id: 'queenstown',
    name: { it: 'Queenstown', en: 'Queenstown' },
    country: { it: 'Nuova Zelanda', en: 'New Zealand' },
    countryIsoA3: 'NZL',
    continent: 'oceania',
    zoneId: 'oceania',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: -45.0312, lng: 168.6626 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [1, 2, 3, 4, 11, 12],
    bestSeasonNote: {
      it: 'Da novembre ad aprile per trekking alpini e laghi turchesi (autunno spettacolare a marzo-aprile); giugno-agosto per sci e neve.',
      en: 'November to April for alpine hikes and turquoise lakes (stunning autumn gold in April); June to August for skiing.',
    },
    vibes: ['nature', 'adventure', 'food', 'nightlife'],
    tagline: {
      it: 'La capitale mondiale dell’avventura incastonata tra il lago Wakatipu e le Alpi Meridionali.',
      en: 'The adventure capital of the world framed by glacial Lake Wakatipu and the Southern Alps.',
    },
    overview: {
      it: 'Affacciata sulle acque cristalline del lago glaciale Wakatipu e incoronata dalla spettacolare catena montuosa dei Remarkables, Queenstown è un concentrato di paesaggi cinematografici. Che tu scelga trekking alpini, crociere nei fiordi di Milford Sound, vigneti di Pinot Noir o sport adrenalinici, ogni scorcio lascia senza fiato.',
      en: 'Set along glacial Lake Wakatipu beneath the jagged Remarkables mountain range, Queenstown is pure cinematic grandeur. Whether you come for alpine treks, Milford Sound fjord cruises, Central Otago Pinot Noir, or adrenaline sports, every vista feels larger than life.',
    },
    accentColor: '#14b8a6',
    dailyCostsEur: {
      budget: {
        accommodation: 19,
        food: 13,
        transport: 5,
        activities: 9,
        extras: 3,
      },
      comfort: {
        accommodation: 52,
        food: 25,
        transport: 9,
        activities: 19,
        extras: 6,
      },
      luxury: {
        accommodation: 116,
        food: 48,
        transport: 18,
        activities: 36,
        extras: 14,
      },
    },
    mustVisit: [
      {
        name: { it: 'Skyline Gondola e Trekking su Ben Lomond', en: 'Skyline Gondola & Ben Lomond Track' },
        description: {
          it: 'Salita panoramica su Bob’s Peak con vista cartolina sul lago e sui Remarkables, discesa in luge o camminata alpina verso Ben Lomond.',
          en: 'Steep gondola ride to Bob’s Peak for postcard lake views, thrilling luge runs, or an epic ridge hike toward Ben Lomond.',
        },
        durationHours: 3.5,
        estimatedCostEur: 32,
        category: { it: 'Panorama & Trekking', en: 'Alpine Views & Hike' },
      },
      {
        name: { it: 'Crociera sullo Storico Piroscafo TSS Earnslaw', en: 'TSS Earnslaw Historic Steamship Cruise' },
        description: {
          it: 'Navigazione sul lago Wakatipu a bordo di una nave a vapore del 1912 fino alla fattoria panoramica di Walter Peak.',
          en: 'Glide across Lake Wakatipu aboard a 1912 coal-fired steamship to the lakeside gardens of Walter Peak.',
        },
        durationHours: 3,
        estimatedCostEur: 55,
        category: { it: 'Lago & Storia', en: 'Lake & Heritage' },
      },
      {
        name: { it: 'Queenstown Gardens e Sentiero Frankton Arm', en: 'Queenstown Gardens & Frankton Arm Walk' },
        description: {
          it: 'Penisola verde di sequoie e rose affacciata sulle montagne innevate, seguita da una passeggiata lacustre pianeggiante.',
          en: 'A peaceful lakeside peninsula of towering conifers and mountain reflections linking to the scenic Frankton trail.',
        },
        durationHours: 2,
        estimatedCostEur: 0,
        category: { it: 'Natura & Passeggiata', en: 'Nature & Walk' },
      },
      {
        name: { it: 'Kawarau Bridge (Bungy) e Vigneti di Gibbston Valley', en: 'Kawarau Gorge & Gibbston Valley Wineries' },
        description: {
          it: 'Il ponte storico dove nacque il bungy jumping commerciale nel 1988, circondato dalle cantine di Pinot Noir più a sud del mondo.',
          en: 'The dramatic gorge where commercial bungy jumping began in 1988, surrounded by world-famous Pinot Noir vineyards.',
        },
        durationHours: 3.5,
        estimatedCostEur: 20,
        category: { it: 'Avventura & Vino', en: 'Adventure & Wine' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Fergburger', en: 'Fergburger' },
        description: {
          it: 'Il celebre hamburger artigianale di manzo o cervo neozelandese cotto su ordinazione, diventato un rito imperdibile in città.',
          en: 'Queenstown’s legendary made-to-order New Zealand beef, lamb, or venison burgers—worth every minute in line.',
        },
        avgPriceEur: 11,
        whereToTry: {
          it: 'Fergburger su Shotover Street (ordina anche da Fergbaker accanto)',
          en: 'Fergburger on Shotover Street (and grab pastries next door at Fergbaker)',
        },
      },
      {
        dish: { it: 'Agnello Neozelandese e Cozze Verdi (Green-Lipped Mussels)', en: 'NZ Roast Lamb & Green-Lipped Mussels' },
        description: {
          it: 'Agnello d’alta quota tenerissimo e grandi cozze verdi al vapore con vino bianco Sauvignon Blanc di Marlborough.',
          en: 'Pasture-raised Southern Alps lamb and plump green-lipped mussels steamed in crisp New Zealand white wine.',
        },
        avgPriceEur: 26,
        whereToTry: {
          it: 'Ristoranti sul lungolago Steamer Wharf o Botswanabutchery',
          en: 'Lakefront restaurants around Steamer Wharf or Rata',
        },
      },
      {
        dish: { it: 'Meat Pie Neozelandese e Gelato Hokey Pokey', en: 'Kiwi Steak & Cheese Pie & Hokey Pokey Ice Cream' },
        description: {
          it: 'Torta salata calda di pasta sfoglia ripiena di carne stufata e formaggio, seguita dal tipico gelato alla vaniglia con caramello croccante.',
          en: 'Flaky golden pastry filled with rich slow-cooked beef and cheese, followed by vanilla ice cream studded with honeycomb.',
        },
        avgPriceEur: 7,
        whereToTry: {
          it: 'Fergbaker e Patagonia Chocolates sul lungolago',
          en: 'Fergbaker and lakeside Patagonia Chocolates',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Lo spirito neozelandese (Kiwi) unisce calorosa accoglienza (manaakitanga), rispetto sacro per l’ambiente (kaitiakitanga) e amore genuino per la vita all’aria aperta.',
        en: 'Kiwi culture blends heartfelt Māori-rooted hospitality (manaakitanga), fierce environmental stewardship (kaitiakitanga), and a deep love for outdoor adventure.',
      },
      customs: [
        {
          it: 'Rispetta rigorosamente il principio “Leave No Trace”: riporta sempre con te ogni rifiuto sui sentieri e rispetta la fauna autoctona.',
          en: 'Follow strict Leave No Trace ethics on every trail—protecting Aotearoa’s fragile native ecosystems is a shared duty.',
        },
        {
          it: 'In Nuova Zelanda si guida a sinistra: presta particolare attenzione sulle strade alpine panoramiche e ai ponti a corsia unica.',
          en: 'Drive on the left and allow generous extra time on winding alpine roads and one-lane bridges.',
        },
        {
          it: 'La mancia non è attesa né richiesta; l’atmosfera ovunque è informale, sportiva e accogliente.',
          en: 'Tipping is not expected in New Zealand, and the dress code almost everywhere is relaxed and outdoorsy.',
        },
      ],
      phrase: {
        local: 'Kia ora / Sweet as!',
        pronunciation: 'Ki-a ò-ra / Suit ès',
        meaning: { it: 'Salve, grazie (Māori) / Fantastico!', en: 'Hello, thank you (Māori) / Awesome, all good!' },
      },
      localCurrency: 'NZD (NZ$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Arrowtown (20 min): delizioso villaggio storico della corsa all’oro dell’800 con alberi fiammeggianti in autunno e ottimi caffè.',
          en: 'Arrowtown (20 min): a charming 1860s gold-rush village famous for blazing autumn foliage and historic cottages.',
        },
        {
          it: 'Moke Lake: specchio d’acqua glaciale silenzioso a 15 minuti dal centro, ideale per picnic e fotografia delle stelle.',
          en: 'Moke Lake: a tranquil mirror-like alpine lake 15 minutes from town, magical for quiet walks and stargazing.',
        },
        {
          it: 'Onsen Hot Pools: vasche private in legno di cedro affacciate sul canyon del fiume Shotover, imperdibili al tramonto.',
          en: 'Onsen Hot Pools: cedar-lined private soaking tubs overlooking the dramatic Shotover River canyon at twilight.',
        },
      ],
      dayTrips: [
        {
          it: 'Milford Sound (giornata intera o volo panoramico): fiordo maestoso Patrimonio UNESCO con cascate altissime e foche.',
          en: 'Milford Sound (full day or scenic flight): UNESCO-listed fjord of sheer granite peaks, thundering waterfalls, and fur seals.',
        },
        {
          it: 'Glenorchy & Paradise (45 min di guida spettacolare): la strada costiera più scenografica dell’Isola del Sud verso i set della Terra di Mezzo.',
          en: 'Glenorchy & Paradise (45 min scenic drive): one of the world’s finest lakeside drives into Middle-earth mountain valleys.',
        },
      ],
      savingTips: [
        {
          it: 'Sali a piedi lungo il Tiki Trail fino a Bob’s Peak (1 ora nel bosco) invece di pagare il biglietto della Skyline Gondola.',
          en: 'Hike up the shaded Tiki Trail to Bob’s Peak (about 1 hour) for the exact same panoramic views without paying for the gondola.',
        },
        {
          it: 'Cerca offerte last-minute e sconti sulle attività outdoor tramite Bookme.co.nz: risparmi spesso il 20-40%.',
          en: 'Check Bookme.co.nz for off-peak discounts of 20–40% on cruises, jet boats, and adventure activities.',
        },
        {
          it: 'Usa gli autobus locali Orbus (tariffa fissa bassissima con Bee Card) verso l’aeroporto, Frankton e Arrowtown.',
          en: 'Ride Orbus local buses with a Bee Card for cheap flat-rate trips to the airport, Frankton, and Arrowtown.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono un mix equilibrato: due giorni tra lago, trekking e Arrowtown, un giorno a Glenorchy e uno per l’epica Milford Sound.',
        en: 'Four days offer an ideal balance: two days around town, trails, and Arrowtown, one day to Glenorchy, and a full day at Milford Sound.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Queenstown',
        url: 'https://www.budgetyourtrip.com/new-zealand/queenstown',
        type: 'budget',
        note: {
          it: 'Media giornaliera $53 budget / $121 comfort / $253 lusso',
          en: 'Daily travel averages: $53 budget / $121 mid-range / $253 luxury',
        },
      },
      {
        name: 'Numbeo — Queenstown',
        url: 'https://www.numbeo.com/cost-of-living/in/Queenstown',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di ristoranti, supermercati e trasporti',
          en: 'Local restaurant, grocery, and transit cost benchmarks',
        },
      },
      {
        name: 'QueenstownNZ',
        url: 'https://www.queenstownnz.co.nz/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Queenstown',
          en: 'Official Destination Queenstown travel guide',
        },
      },
    ],
  },
  {
    id: 'auckland',
    name: { it: 'Auckland', en: 'Auckland' },
    country: { it: 'Nuova Zelanda', en: 'New Zealand' },
    countryIsoA3: 'NZL',
    continent: 'oceania',
    zoneId: 'oceania',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: -36.8485, lng: 174.7633 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [1, 2, 3, 4, 11, 12],
    bestSeasonNote: {
      it: 'Da novembre ad aprile il clima è soleggiato e mite, perfetto per traghetti verso le isole del Golfo di Hauraki e spiagge oceaniche.',
      en: 'November to April brings warm, sunlit days ideal for Hauraki Gulf island ferries, vineyards, and volcanic summit walks.',
    },
    vibes: ['nature', 'food', 'culture', 'beach'],
    tagline: {
      it: 'La “Città delle Vele” adagiata tra due porti, coni vulcanici erbosi e isole di vigneti.',
      en: 'The “City of Sails” bridging two harbors, emerald volcanic cones, and vineyard-draped islands.',
    },
    overview: {
      it: 'Costruita su un istmo costellato da oltre 50 antichi coni vulcanici tra il Mar di Tasman e il Pacifico, Auckland unisce spirito marinaro, cultura Māori e polinesiana e una vivace scena gastronomica. In soli 40 minuti di traghetto dal centro si approda tra i vigneti di Waiheke Island o sui sentieri lavici di Rangitoto.',
      en: 'Set across an isthmus dotted with over 50 dormant volcanic cones between two sparkling harbors, Auckland weaves sailing culture, Māori and Pasifika heritage, and standout Pacific-Rim dining. Within 40 minutes by ferry from downtown, you can sip Syrah on Waiheke Island or hike Rangitoto’s lava fields.',
    },
    accentColor: '#0284c7',
    dailyCostsEur: {
      budget: {
        accommodation: 21,
        food: 14,
        transport: 6,
        activities: 7,
        extras: 4,
      },
      comfort: {
        accommodation: 74,
        food: 34,
        transport: 12,
        activities: 17,
        extras: 9,
      },
      luxury: {
        accommodation: 265,
        food: 94,
        transport: 28,
        activities: 40,
        extras: 26,
      },
    },
    mustVisit: [
      {
        name: { it: 'Isola di Waiheke in Traghetto', en: 'Waiheke Island Ferry & Vineyards' },
        description: {
          it: 'Quaranta minuti di navigazione panoramica nel Golfo di Hauraki verso un’isola di baie sabbiose, uliveti e cantine affacciate sul mare.',
          en: 'A scenic 40-minute harbor ferry ride to sun-drenched beaches, coastal walks, and hilltop wineries overlooking the gulf.',
        },
        durationHours: 6,
        estimatedCostEur: 34,
        category: { it: 'Isola & Vino', en: 'Island & Wine' },
      },
      {
        name: { it: 'Mount Eden (Maungawhau) e Auckland Domain', en: 'Mount Eden (Maungawhau) & Auckland Domain' },
        description: {
          it: 'Il punto naturale più alto della città: un cratere vulcanico sacro Māori con vista a 360° sullo skyline, sui due porti e sul golfo.',
          en: 'Auckland’s highest natural point—a sacred Māori volcanic crater offering sweeping 360° skyline and dual-harbor panoramas.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Vulcano & Panorama', en: 'Volcano & Viewpoint' },
      },
      {
        name: { it: 'Auckland War Memorial Museum (Tāmaki Paenga Hira)', en: 'Auckland War Memorial Museum' },
        description: {
          it: 'Monumentale museo nel parco del Domain con una straordinaria collezione di arte, canoe da guerra waka e storia Māori e del Pacifico.',
          en: 'Grand hilltop museum showcasing world-renowned Māori taonga, carved war canoes, and Pacific Island cultural heritage.',
        },
        durationHours: 3,
        estimatedCostEur: 18,
        category: { it: 'Cultura & Storia', en: 'Culture & Heritage' },
      },
      {
        name: { it: 'Viaduct Harbour, Britomart e Sky Tower', en: 'Viaduct Harbour, Britomart & Sky Tower' },
        description: {
          it: 'Il vivace lungomare delle barche a vela, i vecchi magazzini ottocenteschi ristrutturati di Britomart e la torre simbolo alta 328 metri.',
          en: 'Sailing-lined waterfront promenades, restored brick eateries in Britomart, and the iconic 328-meter Sky Tower.',
        },
        durationHours: 3,
        estimatedCostEur: 22,
        category: { it: 'Porto & Architettura', en: 'Waterfront & Icon' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Frutti di Mare del Pacifico e Cozze Verdi', en: 'Pacific Seafood & Green-Lipped Mussels' },
        description: {
          it: 'Cozze verdi neozelandesi, ostriche di Bluff o del Golfo di Hauraki e snapper freschissimo pescato in giornata.',
          en: 'Plump New Zealand green-lipped mussels, local harbor oysters, and line-caught snapper served right by the marina.',
        },
        avgPriceEur: 24,
        whereToTry: {
          it: 'Auckland Fish Market a Wynyard Quarter o Depot Eatery',
          en: 'Auckland Fish Market in Wynyard Quarter or Depot Eatery',
        },
      },
      {
        dish: { it: 'Brunch Kiwi e Caffè Flat White', en: 'Kiwi Brunch & Specialty Flat White' },
        description: {
          it: 'Frittelle di mais dolce con pancetta e avocado, uova in camicia e caffè espresso vellutato in quartieri alberati pieni di luce.',
          en: 'Sweetcorn fritters, seasonal sourdough plates, and expertly pulled flat whites across Auckland’s sunlit café suburbs.',
        },
        avgPriceEur: 16,
        whereToTry: {
          it: 'Ponsonby Road, Parnell o Federal Delicatessen in centro',
          en: 'Ponsonby Road, leafy Parnell, or Federal Delicatessen downtown',
        },
      },
      {
        dish: { it: 'Cucina Pacifica e Street Food Multiculturale', en: 'Pasifika & Multicultural Street Eats' },
        description: {
          it: 'Dal pesce crudo marinato nel cocco (ika mata) fino ai ravioli, ramen e piatti malesi che animano il mosaico etnico della città.',
          en: 'From coconut-cured Pasifika ika mata to bustling handmade dumplings and Southeast Asian noodle bars.',
        },
        avgPriceEur: 14,
        whereToTry: {
          it: 'Dominion Road, Commercial Bay Harbour Eats o Mercato di Otara (sabato)',
          en: 'Dominion Road, Commercial Bay Harbour Eats, or Saturday Otara Market',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Tāmaki Makaurau (il nome Māori di Auckland) ospita la più grande comunità polinesiana al mondo: la vita quotidiana fonde orgoglio Māori, calore del Pacifico e passione universale per la vela e la natura.',
        en: 'Known in te reo Māori as Tāmaki Makaurau, Auckland is home to the world’s largest Polynesian population—blending Māori heritage, Pasifika warmth, and a deep passion for sailing and the outdoors.',
      },
      customs: [
        {
          it: 'Mount Eden e gli altri coni vulcanici (maunga) sono siti sacri Māori: non scendere mai dentro il cratere e resta sui sentieri tracciati.',
          en: 'Mount Eden and other volcanic cones (maunga) are sacred Māori sites—stay strictly on marked tracks and never enter craters.',
        },
        {
          it: 'La mancia non è richiesta in Nuova Zelanda; i prezzi esposti includono già le imposte locali (GST).',
          en: 'Tipping is not expected in New Zealand, and displayed prices already include the local GST tax.',
        },
        {
          it: 'Prima di salire sui traghetti verso isole protette come Rangitoto o Tiritiri Matangi controlla scarpe e zaini per la biosicurezza contro parassiti.',
          en: 'Clean shoes and check bags at ferry biosecurity stations before visiting pest-free sanctuary islands like Rangitoto.',
        },
      ],
      phrase: {
        local: 'Kia ora / Haere mai',
        pronunciation: 'Ki-a ò-ra / Hai-re mai',
        meaning: { it: 'Ciao, grazie / Benvenuto (in lingua Māori)', en: 'Hello, thank you / Welcome (in te reo Māori)' },
      },
      localCurrency: 'NZD (NZ$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Devonport (12 min di traghetto): incantevole borgo vittoriano sull’altra sponda del porto con vista impareggiabile sullo skyline dal vulcano North Head.',
          en: 'Devonport (12 min ferry): a charming Victorian seaside village across the harbor with tunnel-riddled North Head summit views.',
        },
        {
          it: 'Ponsonby & Karangahape Road (K’Road): boutique di design locale, librerie indipendenti, vinili e alcuni dei migliori bistrot della città.',
          en: 'Ponsonby & Karangahape Road (K’Road): indie fashion, vinyl shops, galleries, and Auckland’s liveliest neighborhood bistros.',
        },
        {
          it: 'Spiaggia nera di Piha e Waitākere Ranges (45 min): sabbia vulcanica scintillante, scogliere selvagge e foresta pluviale di alberi kauri.',
          en: 'Piha Black-Sand Beach & Waitākere Ranges (45 min): dramatic surf swells, iron-rich black sand, and lush coastal rainforest.',
        },
      ],
      dayTrips: [
        {
          it: 'Isola Vulcanica di Rangitoto (25 min di traghetto): trekking tra campi di lava nera e la più grande foresta di pohutukawa al mondo fino alla cima.',
          en: 'Rangitoto Volcanic Island (25 min ferry): hike across black lava fields and native pohutukawa forest to a dramatic crater rim.',
        },
        {
          it: 'Hobbiton o Grotte di Waitomo (2h–2h30): le colline verdi della Contea o le grotte sotterranee illuminate da migliaia di lucciole glowworm.',
          en: 'Hobbiton or Waitomo Caves (2h–2h30): the iconic Shire movie set or subterranean boat rides beneath glowing glowworm ceilings.',
        },
      ],
      savingTips: [
        {
          it: 'Usa una carta AT HOP o carta contactless sui trasporti pubblici di Auckland per beneficiare del tetto massimo settimanale sulle tariffe.',
          en: 'Tap a contactless card or AT HOP card on Auckland buses, trains, and inner ferries to benefit from automatic fare caps.',
        },
        {
          it: 'I coni vulcanici panoramici (Mount Eden, One Tree Hill, North Head), l’Auckland Art Gallery e le spiagge costiere sono completamente gratuiti.',
          en: 'Auckland’s top vistas—Mount Eden, One Tree Hill, North Head, and Auckland Art Gallery’s main collection—are completely free.',
        },
        {
          it: 'Scegli il traghetto per Devonport (~7 € a/r) per vivere la magia della navigazione nella baia spendendo una frazione delle crociere turistiche.',
          en: 'Ride the public commuter ferry to Devonport (~€7 round trip) for gorgeous harbor views at a fraction of tour-boat prices.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni bastano per assaporare il porto, Mount Eden, Ponsonby/Devonport e un’intera giornata rilassata sull’isola di Waiheke o Rangitoto.',
        en: 'Three days comfortably pair the waterfront, Mount Eden, Devonport, and a full island day on Waiheke or Rangitoto.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Auckland',
        url: 'https://www.budgetyourtrip.com/new-zealand/auckland',
        type: 'budget',
        note: {
          it: 'Media giornaliera $57 budget / $159 comfort / $494 lusso',
          en: 'Daily travel averages: $57 budget / $159 mid-range / $494 luxury',
        },
      },
      {
        name: 'Numbeo — Auckland',
        url: 'https://www.numbeo.com/cost-of-living/in/Auckland',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione, caffè e trasporti AT',
          en: 'Local dining, café, and Auckland Transport cost indices',
        },
      },
      {
        name: 'Visit Auckland',
        url: 'https://www.aucklandnz.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Auckland',
          en: 'Official Auckland Tourism portal',
        },
      },
    ],
  },
  {
    id: 'cairns',
    name: { it: 'Cairns & Grande Barriera', en: 'Cairns & Great Barrier Reef' },
    country: { it: 'Australia', en: 'Australia' },
    countryIsoA3: 'AUS',
    continent: 'oceania',
    zoneId: 'oceania',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: -16.9186, lng: 145.7781 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [5, 6, 7, 8, 9, 10],
    bestSeasonNote: {
      it: 'Da maggio a ottobre è stagione secca tropicale: mare calmo, visibilità eccellente sulla barriera corallina e assenza di meduse urticanti.',
      en: 'May to October is the dry tropical winter: calm seas, peak reef visibility, pleasant warmth, and outside stinger season.',
    },
    vibes: ['nature', 'beach', 'adventure', 'food'],
    tagline: {
      it: 'L’unico luogo al mondo dove due meraviglie UNESCO — Grande Barriera Corallina e foresta Daintree — si incontrano.',
      en: 'The only place on Earth where two UNESCO wonders—the Great Barrier Reef and Daintree Rainforest—meet.',
    },
    overview: {
      it: 'Porta solare del Tropical North Queensland, Cairns è una città costiera rilassata dove il lungomare con laguna balneabile fa da base per immersioni e snorkeling sulla Grande Barriera Corallina e spedizioni nella Daintree, la foresta pluviale tropicale più antica del pianeta. Ideale per chi cerca natura spettacolare e spirito d’avventura.',
      en: 'Sunny gateway to Tropical North Queensland, Cairns pairs a breezy palm-lined esplanade with front-row access to snorkeling on the Great Barrier Reef and exploring the Daintree—the world’s oldest tropical rainforest. It is Australia’s ultimate hub for marine life and wild nature.',
    },
    accentColor: '#06b6d4',
    dailyCostsEur: {
      budget: {
        accommodation: 18,
        food: 13,
        transport: 5,
        activities: 11,
        extras: 3,
      },
      comfort: {
        accommodation: 52,
        food: 26,
        transport: 9,
        activities: 22,
        extras: 7,
      },
      luxury: {
        accommodation: 136,
        food: 56,
        transport: 18,
        activities: 43,
        extras: 16,
      },
    },
    mustVisit: [
      {
        name: { it: 'Snorkeling o Immersioni sull’Outer Great Barrier Reef', en: 'Outer Great Barrier Reef Snorkel or Dive' },
        description: {
          it: 'Navigazione in catamarano verso i giardini di corallo esterno tra tartarughe verdi, pesci pagliaccio, mante e acque cristalline.',
          en: 'Catamaran voyage to vibrant outer coral gardens teeming with sea turtles, reef fish, giant clams, and translucent blues.',
        },
        durationHours: 8,
        estimatedCostEur: 135,
        category: { it: 'Meraviglia UNESCO', en: 'UNESCO Marine Wonder' },
      },
      {
        name: { it: 'Foresta Pluviale di Daintree e Cape Tribulation', en: 'Daintree Rainforest & Cape Tribulation' },
        description: {
          it: 'Passerelle sospese in una giungla di 180 milioni di anni, crociera sul fiume Daintree e la spiaggia dove la foresta tocca la barriera.',
          en: 'Boardwalks through a 180-million-year-old rainforest, Daintree River wildlife cruises, and wild Cape Tribulation beaches.',
        },
        durationHours: 8,
        estimatedCostEur: 65,
        category: { it: 'Foresta UNESCO', en: 'UNESCO Rainforest' },
      },
      {
        name: { it: 'Kuranda Scenic Railway e Funivia Skyrail', en: 'Kuranda Scenic Railway & Skyrail Cableway' },
        description: {
          it: 'Treno storico panoramico accanto alle gole di Barron Falls e ritorno sorvolando le chiome della foresta tropicale in funivia.',
          en: 'Historic mountain railway past dramatic Barron Gorge paired with a soaring gondola glide over emerald rainforest canopy.',
        },
        durationHours: 6,
        estimatedCostEur: 75,
        category: { it: 'Esperienza Panoramica', en: 'Scenic Rail & Canopy' },
      },
      {
        name: { it: 'Cairns Esplanade Lagoon e Fitzroy Island', en: 'Cairns Esplanade Lagoon & Fitzroy Island' },
        description: {
          it: 'La grande piscina pubblica gratuita sul mare in centro città e, a 45 minuti di barca, le acque turchesi di Nudey Beach su Fitzroy Island.',
          en: 'Downtown’s free waterfront saltwater lagoon paired with a 45-minute ferry to Fitzroy Island’s coral-fringed Nudey Beach.',
        },
        durationHours: 5,
        estimatedCostEur: 48,
        category: { it: 'Mare & Relax', en: 'Island & Lagoon' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Barramundi alla Griglia e Gamberoni del Queensland', en: 'Grilled Barramundi & Queensland Prawns' },
        description: {
          it: 'Il pregiato pesce simbolo del Nord Australia grigliato con burro al lime e servito con gamberoni freschi del Mar dei Coralli.',
          en: 'Northern Australia’s prized flaky white fish char-grilled with tropical lime alongside sweet Coral Sea tiger prawns.',
        },
        avgPriceEur: 22,
        whereToTry: {
          it: 'Prawn Star (peschereccio sul molo) o ristoranti su Cairns Esplanade',
          en: 'Prawn Star floating trawler at the marina or Esplanade bistros',
        },
      },
      {
        dish: { it: 'Frutta Tropicale e Mercato Rusty’s Markets', en: 'Tropical Fruit & Rusty’s Markets' },
        description: {
          it: 'Mango dolcissimi, papaya, passion fruit, sapote nero al cioccolato e caffè locale delle Atherton Tablelands raccolti a km zero.',
          en: 'Sun-ripened mangoes, black sapote, passion fruit, and Atherton Tablelands coffee straight from local tropical farms.',
        },
        avgPriceEur: 7,
        whereToTry: {
          it: 'Rusty’s Markets su Grafton Street (dal venerdì alla domenica)',
          en: 'Rusty’s Markets on Grafton Street (Friday to Sunday)',
        },
      },
      {
        dish: { it: 'Cucina Asiatica Informale e Gelato Artigianale Tropicale', en: 'Night Market Eats & Tropical Gelato' },
        description: {
          it: 'Piatti espressi di ispirazione asiatico-australiana al mercato serale seguiti da gelati freschi al mango, cocco e macadamia.',
          en: 'Fresh Asian-Australian plates at the bustling night market followed by small-batch mango, coconut, and macadamia gelato.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'Cairns Night Markets e Gelocchio o Daintree Ice Cream Company',
          en: 'Cairns Night Markets and local gelato parlors along the Esplanade',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Cairns custodisce un legame profondissimo con le culture aborigene Kuku Yalanji e degli Isolani dello Stretto di Torres, accanto allo stile di vita solare, sportivo e scalzo dei tropici australiani.',
        en: 'Cairns is deeply connected to Kuku Yalanji Aboriginal and Torres Strait Islander heritage, paired with the barefoot, sunlit outdoor rhythm of tropical northern Australia.',
      },
      customs: [
        {
          it: 'Da novembre a maggio è stagione delle meduse urticanti (stinger season): nuota solo negli spazi protetti con reti o indossa una muta lycra sulla barriera.',
          en: 'Between November and May (stinger season), swim only inside netted enclosures and wear a stinger suit on reef trips.',
        },
        {
          it: 'Usa sempre crema solare “reef-safe” e non toccare né calpestare mai i coralli durante lo snorkeling per proteggere l’ecosistema.',
          en: 'Use reef-safe sunscreen and never touch or stand on coral—preserving the reef’s delicate living colonies is vital.',
        },
        {
          it: 'Rispetta sempre i cartelli di sicurezza vicino a fiumi, mangrovie ed estuari tropicali, habitat naturali dei coccodrilli marini.',
          en: 'Strictly obey crocodile warning signs near tropical rivers, estuaries, and remote beaches—stick to designated swimming spots.',
        },
      ],
      phrase: {
        local: 'No worries, mate! / Ripper day',
        pronunciation: 'No uòrris, mèit! / Rìpper dèi',
        meaning: { it: 'Nessun problema! / Giornata splendida', en: 'No problem! / Fantastic day' },
      },
      localCurrency: 'AUD (A$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Atherton Tablelands e Circuito delle Cascate: altopiano fresco a 1h15 con le iconiche Millaa Millaa Falls, laghi vulcanici e avvistamento ornitorinchi.',
          en: 'Atherton Tablelands Waterfall Circuit (1h15): lush highland crater lakes, Millaa Millaa Falls, and wild platypus spotting.',
        },
        {
          it: 'Palm Cove (25 min a nord): elegante spiaggia orlata di palme da cocco e melaleuche centenarie, molto più tranquilla del centro.',
          en: 'Palm Cove (25 min north): a serene coconut-palm beach lined with centuries-old paperbark trees and breezy cafés.',
        },
        {
          it: 'Mossman Gorge (1h): acque cristalline smeraldo nella foresta Kuku Yalanji con passerelle e passeggiate culturali guidate dagli indigeni.',
          en: 'Mossman Gorge (1h): crystal-clear emerald river boulders in Kuku Yalanji country with Indigenous-led rainforest walks.',
        },
      ],
      dayTrips: [
        {
          it: 'Port Douglas (1h lungo la spettacolare Captain Cook Highway): elegante località costiera su Four Mile Beach, ottima base per il reef esterno.',
          en: 'Port Douglas (1h along scenic Captain Cook Highway): chic tropical resort town on Four Mile Beach with direct reef access.',
        },
        {
          it: 'Babinda Boulders & Josephine Falls (1h a sud): piscine naturali d’acqua dolce limpidissima nella giungla con scivoli di roccia naturali.',
          en: 'Babinda Boulders & Josephine Falls (1h south): crystal-clear rainforest swimming holes and smooth natural rock slides.',
        },
      ],
      savingTips: [
        {
          it: 'Sfrutta la Cairns Esplanade Lagoon, i giardini botanici di Cairns e le postazioni BBQ pubbliche sul lungomare: tutti 100% gratuiti.',
          en: 'Enjoy the Cairns Esplanade Lagoon, Cairns Botanic Gardens, and public waterfront electric BBQs completely free of charge.',
        },
        {
          it: 'Se viaggi in 2 o più persone, noleggiare un’auto per 1-2 giorni per Daintree e Atherton Tablelands costa spesso meno di due tour organizzati.',
          en: 'For two or more travelers, renting a car for Daintree and the Tablelands is often far cheaper and freer than group tours.',
        },
        {
          it: 'Confronta operatori ecologici locali di barche più piccole per il reef e prenota pacchetti combinati (es. Reef + Fitzroy/Kuranda) per risparmiare 15-20%.',
          en: 'Compare eco-certified smaller reef boats and bundle passes (such as Reef + Kuranda) to save 15–20% on headline excursions.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni sono ideali: un giorno sulla Grande Barriera, uno nella Daintree, uno tra Fitzroy Island o Kuranda e uno sulle Atherton Tablelands.',
        en: 'Four days hit every tropical highlight: one day on the Great Barrier Reef, one in the Daintree, one at Fitzroy or Kuranda, and one in the Tablelands.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Cairns',
        url: 'https://www.budgetyourtrip.com/australia/cairns',
        type: 'budget',
        note: {
          it: 'Media giornaliera $54 budget / $126 comfort / $293 lusso',
          en: 'Daily travel averages: $54 budget / $126 mid-range / $293 luxury',
        },
      },
      {
        name: 'Numbeo — Cairns',
        url: 'https://www.numbeo.com/cost-of-living/in/Cairns',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di ristorazione, mercati e trasporti',
          en: 'Local dining, market, and transport cost benchmarks',
        },
      },
      {
        name: 'Tropical North Queensland',
        url: 'https://www.tropicalnorthqueensland.org.au/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Cairns e Grande Barriera Corallina',
          en: 'Official Cairns & Great Barrier Reef tourism portal',
        },
      },
    ],
  },
];
