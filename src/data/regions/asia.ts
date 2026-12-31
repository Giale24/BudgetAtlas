import type { City } from '../../types/atlas';

export const ASIA_CITIES: City[] = [
  {
    id: 'tokyo',
    name: { it: 'Tokyo', en: 'Tokyo' },
    country: { it: 'Giappone', en: 'Japan' },
    countryIsoA3: 'JPN',
    continent: 'asia',
    zoneId: 'east-asia',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    idealDays: 6,
    minDays: 4,
    maxDays: 9,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'Primavera per la fioritura dei ciliegi (sakura) e autunno per il foliage e il clima limpido e asciutto.',
      en: 'Spring for cherry blossoms (sakura) and autumn for crisp skies and vibrant foliage.',
    },
    vibes: ['culture', 'food', 'architecture', 'nightlife'],
    tagline: {
      it: 'Neon ipnotici, santuari silenziosi e la capitale gastronomica del mondo.',
      en: 'Hypnotic neon, serene shrines, and the culinary capital of the world.',
    },
    overview: {
      it: 'Tokyo è un mosaico perfetto di quartieri che sembrano mondi a sé: dai vicoli di legno di Asakusa e Yanaka ai grattacieli futuristici di Shinjuku e Shibuya. Tra treni puntualissimi, izakaya fumanti e musei d’arte digitale, ogni giornata alterna tradizione millenaria e avanguardia pura.',
      en: 'Tokyo is a seamless mosaic of distinct neighborhoods: from timber-lined lanes in Asakusa and Yanaka to the futuristic skylines of Shinjuku and Shibuya. With razor-sharp trains, steaming izakaya, and digital art museums, every day weaves ancient ritual into cutting-edge urban life.',
    },
    accentColor: '#f472b6',
    dailyCostsEur: {
      budget: {
        accommodation: 22,
        food: 16,
        transport: 7,
        activities: 6,
        extras: 4,
      },
      comfort: {
        accommodation: 74,
        food: 34,
        transport: 11,
        activities: 15,
        extras: 8,
      },
      luxury: {
        accommodation: 215,
        food: 85,
        transport: 28,
        activities: 35,
        extras: 22,
      },
    },
    mustVisit: [
      {
        name: { it: 'Tempio Senso-ji e Asakusa', en: 'Senso-ji Temple & Asakusa' },
        description: {
          it: 'Il tempio buddista più antico di Tokyo, raggiungibile attraversando la porta Kaminarimon e la vivace via commerciale Nakamise-dori.',
          en: 'Tokyo’s oldest Buddhist temple, approached through the iconic Kaminarimon gate and bustling Nakamise-dori market street.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Tempio & Tradizione', en: 'Temple & Heritage' },
      },
      {
        name: { it: 'Santuario Meiji Jingu e Harajuku', en: 'Meiji Jingu Shrine & Harajuku' },
        description: {
          it: 'Un’oasi forestale di 100.000 alberi dedicata all’imperatore Meiji, a pochi passi dalle boutique e dallo stile pop di Takeshita Street.',
          en: 'A forested sanctuary of 100,000 trees dedicated to Emperor Meiji, steps away from Harajuku’s fashion and youth culture.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Santuario & Quartiere', en: 'Shrine & District' },
      },
      {
        name: { it: 'Shibuya Crossing e Shibuya Sky', en: 'Shibuya Crossing & Shibuya Sky' },
        description: {
          it: 'L’incrocio pedonale più celebre del pianeta seguito dal panorama a 360° sulla metropoli (e sul Monte Fuji nelle giornate terse).',
          en: 'The world’s most famous scramble crossing paired with an open-air 360° rooftop deck overlooking the skyline and Mount Fuji.',
        },
        durationHours: 2,
        estimatedCostEur: 16,
        category: { it: 'Panorama & Icona Urbana', en: 'Viewpoint & Landmark' },
      },
      {
        name: { it: 'teamLab Planets / Borderless', en: 'teamLab Planets / Borderless' },
        description: {
          it: 'Installazioni d’arte digitale immersiva tra specchi, luce e acqua che fondono tecnologia, architettura e percezione sensoriale.',
          en: 'Immersive digital art installations blending light, mirrors, and water to dissolve the boundary between viewer and artwork.',
        },
        durationHours: 2.5,
        estimatedCostEur: 26,
        category: { it: 'Arte Digitale', en: 'Digital Art' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Tonkotsu o Shoyu Ramen', en: 'Tonkotsu or Shoyu Ramen' },
        description: {
          it: 'Brodo cotto per ore, tagliolini elastici, maiale chashu fondente e uovo marinato serviti al bancone in pochi minuti.',
          en: 'Slow-simmered broth, springy noodles, melt-in-the-mouth chashu pork, and marinated egg served piping hot at the counter.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Ramen Street sotto la stazione di Tokyo o piccoli locali a Shinjuku',
          en: 'Tokyo Station Ramen Street or neighborhood counters in Shinjuku',
        },
      },
      {
        dish: { it: 'Sushi Edomae e Chirashi', en: 'Edomae Sushi & Chirashi' },
        description: {
          it: 'Pesce freschissimo tagliato a regola d’arte su riso condito con aceto rosso, dai banconi informali fino ai templi omakase.',
          en: 'Pristine seasonal fish over seasoned rice, from lively standing bars to refined omakase counters.',
        },
        avgPriceEur: 24,
        whereToTry: {
          it: 'Mercato esterno di Tsukiji all’alba o banconi a Ginza',
          en: 'Tsukiji Outer Market at dawn or classic counters in Ginza',
        },
      },
      {
        dish: { it: 'Yakitori e Izakaya Tapas', en: 'Yakitori & Izakaya Plates' },
        description: {
          it: 'Spiedini di pollo grigliati su carbone binchotan da gustare con birra ghiacciata o highball nei vicoli di lanterne.',
          en: 'Charcoal-grilled chicken skewers paired with cold draft beer or highballs inside lantern-lit alleys.',
        },
        avgPriceEur: 18,
        whereToTry: {
          it: 'Omoide Yokocho a Shinjuku o Yurakucho sotto i binari',
          en: 'Omoide Yokocho in Shinjuku or under the tracks in Yurakucho',
        },
      },
    ],
    culture: {
      summary: {
        it: 'A Tokyo gentilezza, ordine e rispetto degli spazi condivisi sono profondamente radicati. Anche nelle ore di punta, la città scorre con una calma sorprendente grazie a codici sociali chiari e curati.',
        en: 'Politeness, order, and mindfulness of shared space define Tokyo’s rhythm. Even during rush hour, the city moves with remarkable calm rooted in thoughtful everyday etiquette.',
      },
      customs: [
        {
          it: 'Non si lascia mai la mancia: un servizio impeccabile è considerato parte dell’ospitalità (omotenashi).',
          en: 'Never tip—exceptional service is a point of pride under Japanese hospitality (omotenashi).',
        },
        {
          it: 'In metro parla a voce bassa, imposta il telefono in modalità silenziosa e non mangiare camminando.',
          en: 'Keep voices low on trains, silence your phone, and avoid eating while walking down the street.',
        },
        {
          it: 'Togli le scarpe entrando in ryokan, case private e in alcuni ristoranti tradizionali con tatami.',
          en: 'Remove your shoes when entering ryokan, homes, and traditional tatami dining rooms.',
        },
      ],
      phrase: {
        local: 'すみません / ありがとうございます',
        pronunciation: 'Sumimasen / Arigatō gozaimasu',
        meaning: { it: 'Mi scusi / Grazie mille', en: 'Excuse me / Thank you very much' },
      },
      localCurrency: 'JPY (¥)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Yanaka Ginza: quartiere risparmiato dai bombardamenti con vecchie botteghe, templi e gatti sui tetti.',
          en: 'Yanaka Ginza: a preserved old-Tokyo neighborhood of woodcraft shops, quiet temples, and sunset stairs.',
        },
        {
          it: 'Shimokitazawa: dedalo bohémien di negozi vintage, vinili indipendenti e micro-caffetterie specialty.',
          en: 'Shimokitazawa: a bohemian maze of vintage stores, indie vinyl shops, and tiny specialty coffee bars.',
        },
        {
          it: 'Giardino Kiyosumi: elegante parco paesaggistico con pietre da attraversamento e lago di carpe koi lontano dalla folla.',
          en: 'Kiyosumi Garden: a serene stroll garden with stepping stones and koi ponds far from tourist crowds.',
        },
      ],
      dayTrips: [
        {
          it: 'Kamakura (1h di treno): Grande Buddha in bronzo, templi tra i bambù e spiagge sull’Oceano Pacifico.',
          en: 'Kamakura (1h by train): giant bronze Buddha, bamboo-framed temples, and Pacific coast beaches.',
        },
        {
          it: 'Nikko (2h di treno): santuario Toshogu Patrimonio UNESCO immerso tra cedri secolari e cascate di montagna.',
          en: 'Nikko (2h by train): UNESCO-listed Toshogu Shrine nestled among giant cedars and mountain waterfalls.',
        },
      ],
      savingTips: [
        {
          it: 'Usa il Tokyo Subway Ticket da 24/48/72 ore se fai più di 4 corse al giorno in metropolitana.',
          en: 'Grab a 24/48/72-hour Tokyo Subway Ticket if you plan more than four metro rides per day.',
        },
        {
          it: 'Pranza nei set menu (teishoku) tra le 11:30 e le 14:00: qualità da ristorante stellato a meno della metà del prezzo serale.',
          en: 'Eat your main meal at lunch (teishoku sets) for high-end restaurant quality at under half the dinner price.',
        },
        {
          it: 'Sali gratuitamente sugli osservatori del Tokyo Metropolitan Government Building a Shinjuku invece di pagare torri affollate.',
          en: 'Enjoy free panoramic city views from the Tokyo Metropolitan Government Building in Shinjuku.',
        },
      ],
      idealPaceNote: {
        it: 'Sei giorni permettono di esplorare i grandi quartieri con calma (2 zone al giorno) e aggiungere un’escursione a Kamakura o Hakone.',
        en: 'Six days let you explore two neighboring districts a day at an easy pace plus a day trip to Kamakura or Hakone.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Tokyo',
        url: 'https://www.budgetyourtrip.com/japan/tokyo',
        type: 'budget',
        note: {
          it: 'Media giornaliera $60 budget / $155 comfort / $420 lusso',
          en: 'Daily travel averages: $60 budget / $155 mid-range / $420 luxury',
        },
      },
      {
        name: 'Numbeo — Tokyo',
        url: 'https://www.numbeo.com/cost-of-living/in/Tokyo',
        type: 'cost-of-living',
        note: {
          it: 'Pasto economico ~¥1.200, corsa metro ~¥210',
          en: 'Inexpensive meal ~¥1,200, metro ticket ~¥210',
        },
      },
      {
        name: 'JNTO Japan Travel',
        url: 'https://www.japan.travel/en/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Giappone',
          en: 'Official Japan National Tourism Organization portal',
        },
      },
    ],
  },
  {
    id: 'kyoto',
    name: { it: 'Kyoto', en: 'Kyoto' },
    country: { it: 'Giappone', en: 'Japan' },
    countryIsoA3: 'JPN',
    continent: 'asia',
    zoneId: 'east-asia',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 35.0116, lng: 135.7681 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'Aprile per i ciliegi lungo il Sentiero del Filosofo e novembre per gli aceri rossi (momiji) illuminati di sera.',
      en: 'April for cherry blossoms along the Philosopher’s Path and November for glowing crimson autumn maples.',
    },
    vibes: ['culture', 'history', 'food', 'nature'],
    tagline: {
      it: 'L’antica capitale imperiale tra migliaia di torii vermigli, giardini zen e case da tè.',
      en: 'The ancient imperial capital of vermilion torii gates, zen gardens, and wooden teahouses.',
    },
    overview: {
      it: 'Cuore spirituale ed estetico del Giappone, Kyoto custodisce oltre 1.600 templi buddisti, 400 santuari shintoisti e 17 siti UNESCO. Passeggiare all’alba tra le case machiya di Gion o ascoltare il vento nella foresta di bambù di Arashiyama regala un’atmosfera fuori dal tempo.',
      en: 'Japan’s spiritual and artistic heart, Kyoto preserves over 1,600 Buddhist temples, 400 Shinto shrines, and 17 UNESCO sites. Wandering wooden machiya lanes in Gion at dawn or listening to wind sweep through Arashiyama’s bamboo feels timeless.',
    },
    accentColor: '#fb7185',
    dailyCostsEur: {
      budget: {
        accommodation: 16,
        food: 12,
        transport: 5,
        activities: 5,
        extras: 2,
      },
      comfort: {
        accommodation: 50,
        food: 24,
        transport: 8,
        activities: 11,
        extras: 6,
      },
      luxury: {
        accommodation: 132,
        food: 54,
        transport: 16,
        activities: 21,
        extras: 14,
      },
    },
    mustVisit: [
      {
        name: { it: 'Santuario Fushimi Inari Taisha', en: 'Fushimi Inari Taisha Shrine' },
        description: {
          it: 'Migliaia di portali torii arancioni si snodano lungo i sentieri boscosi del Monte Inari; l’alba regala un silenzio magico.',
          en: 'Thousands of vermilion torii gates winding up forested Mount Inari—arrive at dawn for a quiet, atmospheric climb.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Santuario & Trekking', en: 'Shrine & Walk' },
      },
      {
        name: { it: 'Kinkaku-ji (Padiglione d’Oro)', en: 'Kinkaku-ji (Golden Pavilion)' },
        description: {
          it: 'Tempio zen ricoperto di foglia d’oro che si riflette perfettamente nello stagno specchio circondato da pini curati.',
          en: 'A gold-leaf zen pavilion mirrored in a tranquil pond framed by sculpted Japanese pines.',
        },
        durationHours: 1.5,
        estimatedCostEur: 4,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Kiyomizu-dera e Higashiyama', en: 'Kiyomizu-dera & Higashiyama' },
        description: {
          it: 'Terrazza in legno sospesa sulla collina e discesa tra le vie storiche lastricate di Ninenzaka e Sannenzaka.',
          en: 'Hillside wooden stage overlooking Kyoto, descending through the preserved stone lanes of Ninenzaka and Sannenzaka.',
        },
        durationHours: 3,
        estimatedCostEur: 4,
        category: { it: 'Tempio & Centro Storico', en: 'Temple & Old Town' },
      },
      {
        name: { it: 'Arashiyama: Foresta di Bambù e Tenryu-ji', en: 'Arashiyama Bamboo Grove & Tenryu-ji' },
        description: {
          it: 'Alti fusti di bambù smeraldo, il giardino paesaggistico zen del XIV secolo di Tenryu-ji e il ponte Togetsukyo sul fiume Katsura.',
          en: 'Towering emerald bamboo stalks paired with the 14th-century zen garden of Tenryu-ji and scenic river views.',
        },
        durationHours: 3.5,
        estimatedCostEur: 6,
        category: { it: 'Natura & Zen', en: 'Nature & Zen' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Obanzai e Cucina Kaiseki', en: 'Obanzai & Kaiseki Dining' },
        description: {
          it: 'Piccoli piatti casalinghi stagionali di Kyoto (obanzai) oppure l’alta cucina cerimoniale di più portate (kaiseki).',
          en: 'Kyoto’s comforting seasonal small plates (obanzai) or refined multi-course kaiseki artistry.',
        },
        avgPriceEur: 22,
        whereToTry: {
          it: 'Vicolo Pontocho lungo il fiume Kamo o trattorie nel centro di Nakagyo',
          en: 'Pontocho Alley by the Kamo River or cozy eateries in Nakagyo',
        },
      },
      {
        dish: { it: 'Yudofu (Tofu artigianale in brodo)', en: 'Yudofu (Simmered Artisan Tofu)' },
        description: {
          it: 'Tofu setoso preparato con le acque purissime di Kyoto, servito caldo in brodo dashi con salsa ponzu e zenzero.',
          en: 'Silky local tofu gently simmered in kelp broth with ponzu and grated ginger, inspired by temple cuisine.',
        },
        avgPriceEur: 18,
        whereToTry: {
          it: 'Ristoranti tradizionali intorno al tempio Nanzen-ji o ad Arashiyama',
          en: 'Traditional restaurants near Nanzen-ji Temple or Arashiyama',
        },
      },
      {
        dish: { it: 'Dolci al Matcha di Uji', en: 'Uji Matcha Sweets & Parfaits' },
        description: {
          it: 'Tè verde cerimoniale, warabimochi e gelati preparati con il pregiato matcha coltivato nella vicina Uji.',
          en: 'Ceremonial green tea, warabimochi, and parfaits crafted from prized matcha grown in nearby Uji.',
        },
        avgPriceEur: 8,
        whereToTry: {
          it: 'Sale da tè storiche di Gion e Mercato Nishiki',
          en: 'Historic teahouses in Gion and Nishiki Market',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Kyoto custodisce gelosamente l’estetica wabi-sabi, la cerimonia del tè e il mondo riservato delle geiko e maiko. Muoversi con discrezione e rispetto fa vivere la città nella sua forma più autentica.',
        en: 'Kyoto treasures wabi-sabi aesthetics, tea ceremony traditions, and the refined world of geiko and maiko. Moving quietly and respectfully unlocks the city’s most authentic atmosphere.',
      },
      customs: [
        {
          it: 'Rispetta i divieti fotografici nei vicoli privati di Gion e non fermare né seguire mai le maiko per strada.',
          en: 'Observe no-photography signs in private Gion alleys and never stop or chase maiko for photos.',
        },
        {
          it: 'All’ingresso dei santuari purifica mani e bocca alla fontana chozuya prima di avvicinarti all’altare.',
          en: 'Purify your hands and mouth at the shrine’s water basin (chozuya) before approaching the main hall.',
        },
        {
          it: 'Al Mercato Nishiki consuma gli assaggi fermo davanti alla bancarella: è scortese camminare mangiando tra i banchi.',
          en: 'Eat samples while standing beside the stall at Nishiki Market rather than walking while eating.',
        },
      ],
      phrase: {
        local: 'おおきに',
        pronunciation: 'Ōkini',
        meaning: { it: 'Grazie (tipico dialetto di Kyoto/Kansai)', en: 'Thank you (warm Kyoto/Kansai dialect)' },
      },
      localCurrency: 'JPY (¥)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Otagi Nenbutsu-ji: tempio muschioso a nord di Arashiyama con 1.200 statue in pietra dai volti sorridenti.',
          en: 'Otagi Nenbutsu-ji: a mossy hillside temple north of Arashiyama filled with 1,200 whimsical stone statues.',
        },
        {
          it: 'Daitoku-ji: vasto complesso zen con sotto-templi di giardini di ghiaia quasi sempre silenziosi.',
          en: 'Daitoku-ji: a sprawling zen compound with quiet sub-temple rock gardens rarely packed with tour buses.',
        },
        {
          it: 'Lungofiume Kamo al tramonto: siediti sulla riva come i residenti tra musicisti e luci delle lanterne di Pontocho.',
          en: 'Kamo Riverbank at sunset: sit by the water like locals while Pontocho’s lanterns flicker to life.',
        },
      ],
      dayTrips: [
        {
          it: 'Nara (45 min di treno): parco dei cervi sacri in libertà e l’imponente tempio Todai-ji col Grande Buddha.',
          en: 'Nara (45 min by train): bowing sacred deer roaming freely around the colossal wooden Todai-ji Temple.',
        },
        {
          it: 'Uji (25 min di treno): la patria del matcha giapponese e il raffinato tempio Byodo-in raffigurato sulla moneta da 10 yen.',
          en: 'Uji (25 min by train): Japan’s matcha capital and the graceful Byodo-in Temple featured on the 10-yen coin.',
        },
      ],
      savingTips: [
        {
          it: 'Visita i luoghi più celebri (Fushimi Inari, Arashiyama, Kiyomizu-dera) prima delle 7:30: risparmi tempo ed eviti la folla.',
          en: 'Visit top icons before 7:30 AM to beat crowds completely without paying for private tours.',
        },
        {
          it: 'Noleggia una bicicletta (circa 8 €/giorno) per collegare il lungofiume Kamo, il Palazzo Imperiale e il Sentiero del Filosofo.',
          en: 'Rent a bicycle (~€8/day) to glide effortlessly between the Kamo River, Imperial Palace, and Philosopher’s Path.',
        },
        {
          it: 'Alloggia vicino a Kyoto Station o nel quartiere Kawaramachi/Gojo per tariffe più accessibili rispetto ai ryokan di Gion.',
          en: 'Stay near Kyoto Station or Gojo/Kawaramachi for better-value hotels than heritage Gion ryokans.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni consentono di dividere la città per quadranti (Est, Ovest, Nord e Sud) inserendo mezza giornata a Nara.',
        en: 'Four days let you divide Kyoto cleanly by quadrant (East, West, North, South) with room for a half-day in Nara.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Kyoto',
        url: 'https://www.budgetyourtrip.com/japan/kyoto',
        type: 'budget',
        note: {
          it: 'Media giornaliera $44 budget / $108 comfort / $258 lusso',
          en: 'Daily travel averages: $44 budget / $108 mid-range / $258 luxury',
        },
      },
      {
        name: 'Numbeo — Kyoto',
        url: 'https://www.numbeo.com/cost-of-living/in/Kyoto',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione e trasporti pubblici',
          en: 'Local dining, grocery, and public transit price indices',
        },
      },
      {
        name: 'Kyoto City Official Travel',
        url: 'https://kyoto.travel/en/',
        type: 'official',
        note: {
          it: 'Guida turistica ufficiale della città di Kyoto',
          en: 'Official Kyoto City Travel Guide',
        },
      },
    ],
  },
  {
    id: 'seoul',
    name: { it: 'Seul', en: 'Seoul' },
    country: { it: 'Corea del Sud', en: 'South Korea' },
    countryIsoA3: 'KOR',
    continent: 'asia',
    zoneId: 'east-asia',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: 37.5665, lng: 126.9780 },
    idealDays: 5,
    minDays: 3,
    maxDays: 7,
    bestMonths: [4, 5, 9, 10, 11],
    bestSeasonNote: {
      it: 'Maggio e ottobre offrono temperature ideali, cieli tersi e parchi cittadini vestiti di fiori o ginkgo dorati.',
      en: 'May and October deliver mild temperatures, clear skies, and city parks glowing with blossoms or golden ginkgo leaves.',
    },
    vibes: ['food', 'culture', 'nightlife', 'architecture'],
    tagline: {
      it: 'Palazzi reali della dinastia Joseon, mercati notturni roventi e design hiper-contemporaneo.',
      en: 'Joseon royal palaces, sizzling night markets, and hyper-contemporary urban design.',
    },
    overview: {
      it: 'Adagiata tra montagne granitiche e il grande fiume Han, Seul fonde con naturalezza palazzi seicenteschi, villaggi tradizionali hanok e quartieri creativi aperti 24 ore su 24. Dalla cultura del caffè di Seongsu ai barbecue coreani di Euljiro, l’energia della città è contagiosa.',
      en: 'Framed by granite peaks and the wide Han River, Seoul blends 600-year-old palaces, timber hanok villages, and 24-hour creative districts. From Seongsu’s industrial-chic cafés to smoky Korean BBQ alleys in Euljiro, the city’s energy never fades.',
    },
    accentColor: '#a855f7',
    dailyCostsEur: {
      budget: {
        accommodation: 20,
        food: 14,
        transport: 5,
        activities: 6,
        extras: 3,
      },
      comfort: {
        accommodation: 64,
        food: 30,
        transport: 9,
        activities: 12,
        extras: 8,
      },
      luxury: {
        accommodation: 185,
        food: 72,
        transport: 22,
        activities: 28,
        extras: 19,
      },
    },
    mustVisit: [
      {
        name: { it: 'Palazzo Gyeongbokgung e Villaggio Bukchon Hanok', en: 'Gyeongbokgung Palace & Bukchon Hanok Village' },
        description: {
          it: 'Il principale palazzo reale della dinastia Joseon con il cambio della guardia e le adiacenti stradine di case tradizionali hanok.',
          en: 'The grand Joseon royal palace and guard ceremony, connected to hillside lanes of preserved timber hanok homes.',
        },
        durationHours: 3.5,
        estimatedCostEur: 3,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Mercato di Gwangjang e Cheonggyecheon', en: 'Gwangjang Market & Cheonggyecheon Stream' },
        description: {
          it: 'Il tempio storico dello street food coreano seguito da una passeggiata serale lungo il torrente urbano illuminato.',
          en: 'Seoul’s iconic traditional food market paired with a breezy evening stroll along the restored urban stream.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Gastronomia & Vita Urbana', en: 'Food & Urban Walk' },
      },
      {
        name: { it: 'N Seoul Tower e Monte Namsan', en: 'N Seoul Tower & Mount Namsan' },
        description: {
          it: 'Salita panoramica tra le antiche mura della fortezza fino alla torre simbolo della città per ammirare il tramonto su Seul.',
          en: 'Scenic climb along ancient fortress walls to the hilltop tower for sweeping sunset views across the capital.',
        },
        durationHours: 2.5,
        estimatedCostEur: 15,
        category: { it: 'Panorama & Natura', en: 'Viewpoint & Nature' },
      },
      {
        name: { it: 'Dongdaemun Design Plaza (DDP) e Seongsu-dong', en: 'Dongdaemun Design Plaza & Seongsu-dong' },
        description: {
          it: 'L’iconico edificio futuristico di Zaha Hadid e il quartiere creativo ex-industriale ricco di concept store e torrefazioni.',
          en: 'Zaha Hadid’s fluid silver landmark followed by Seoul’s former shoe-factory hub turned café and design playground.',
        },
        durationHours: 3,
        estimatedCostEur: 5,
        category: { it: 'Design & Avanguardia', en: 'Design & Contemporary' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Samgyeopsal (Korean BBQ)', en: 'Samgyeopsal (Korean BBQ)' },
        description: {
          it: 'Pancetta di maiale grigliata direttamente al tavolo, avvolta in foglie di lattuga con aglio arrostito, kimchi e salsa ssamjang.',
          en: 'Thick-cut pork belly grilled tabletop and wrapped in crisp lettuce with roasted garlic, kimchi, and ssamjang.',
        },
        avgPriceEur: 15,
        whereToTry: {
          it: 'Vicoli di Euljiro-3-ga o locali storici di Mapo e Hongdae',
          en: 'Euljiro-3-ga alleys or beloved grill houses in Mapo and Hongdae',
        },
      },
      {
        dish: { it: 'Bibimbap e Bindaetteok', en: 'Bibimbap & Bindaetteok' },
        description: {
          it: 'Ciotola fumante di riso con verdure di stagione, uovo e salsa gochujang, oppure croccanti frittelle di fagioli mungo.',
          en: 'Sizzling rice bowl topped with seasonal vegetables, egg, and gochujang, or crispy golden mung-bean pancakes.',
        },
        avgPriceEur: 8,
        whereToTry: {
          it: 'Bancarelle del Mercato di Gwangjang o ristoranti di Insadong',
          en: 'Gwangjang Market food stalls or traditional eateries in Insadong',
        },
      },
      {
        dish: { it: 'Chimaek (Pollo fritto croccante e birra)', en: 'Chimaek (Korean Fried Chicken & Beer)' },
        description: {
          it: 'Pollo a doppia frittura ultra-croccante glassato con salsa agrodolce piccante o aglio e soia, rito serale irrinunciabile.',
          en: 'Double-fried ultra-crispy chicken glazed in spicy yangnyeom or soy-garlic—Korea’s favorite late-night ritual.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'Parco Yeouido sul fiume Han o locali di Euljiro e Hongdae',
          en: 'Yeouido Hangang Park picnic or lively pubs in Euljiro and Hongdae',
        },
      },
    ],
    culture: {
      summary: {
        it: 'La cultura coreana unisce un profondo senso di ospitalità e condivisione a tavola (jeong) a un ritmo urbano ultramoderno (ppalli-ppalli). Mangiare insieme e rispettare gli anziani sono pilastri della vita quotidiana.',
        en: 'Korean culture pairs deep communal warmth (jeong) with fast-paced modern efficiency (ppalli-ppalli). Shared meals and respect for elders anchor daily social life.',
      },
      customs: [
        {
          it: 'Quando porgi o ricevi denaro, biglietti o un bicchiere, usa entrambe le mani in segno di cortesia.',
          en: 'Use both hands (or support your right forearm with your left hand) when handing over or receiving items.',
        },
        {
          it: 'I contorni (banchan) e l’acqua al ristorante sono quasi sempre inclusi e ricaricabili gratuitamente; la mancia non si usa.',
          en: 'Side dishes (banchan) and water are complimentary and refillable; tipping is not practiced.',
        },
        {
          it: 'Usa Naver Map o KakaoMap invece di Google Maps per indicazioni pedonali e orari dei trasporti accurati.',
          en: 'Download Naver Map or KakaoMap—they provide far more accurate walking routes and transit times than Google Maps.',
        },
      ],
      phrase: {
        local: '안녕하세요 / 감사합니다',
        pronunciation: 'Annyeonghaseyo / Gamsahamnida',
        meaning: { it: 'Buongiorno / Grazie', en: 'Hello / Thank you' },
      },
      localCurrency: 'KRW (₩)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Ikseon-dong: dedalo di cortili hanok degli anni ’20 trasformati in sale da tè, panetterie artigianali e bistrot.',
          en: 'Ikseon-dong: a warren of 1920s hanok courtyards reinvented as atmospheric tea bars, bakeries, and bistros.',
        },
        {
          it: 'Sentiero delle Mura di Naksan: camminata panoramica serale lungo le antiche mura cittadine con vista scintillante su Seul.',
          en: 'Naksan Fortress Wall Trail: an illuminated evening walk along ancient stone walls overlooking central Seoul.',
        },
        {
          it: 'Euljiro “Hipjiro”: vecchie tipografie e ferramenta che di sera celano wine bar nascosti e tavoli da griglia all’aperto.',
          en: 'Euljiro (“Hipjiro”): print-shop alleys that transform after dark into hidden speakeasies and outdoor grill streets.',
        },
      ],
      dayTrips: [
        {
          it: 'Fortezza di Hwaseong a Suwon (1h di metro/treno): imponenti mura UNESCO del XVIII secolo e quartiere del pollo fritto.',
          en: 'Suwon Hwaseong Fortress (1h by train): 18th-century UNESCO stone walls, archery pavilions, and fried chicken street.',
        },
        {
          it: 'Parco Nazionale Bukhansan (45 min di metro): creste di granito spettacolari e templi di montagna a un passo dal centro.',
          en: 'Bukhansan National Park (45 min by subway): dramatic granite peaks and mountain temples right at the city’s edge.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista una carta T-Money ricaricabile o la Climate Card per spostarti illimitatamente su metro e bus a costi minimi.',
          en: 'Pick up a reloadable T-Money card or unlimited Climate Card for inexpensive, seamless subway and bus rides.',
        },
        {
          it: 'Molti musei eccellenti, tra cui il Museo Nazionale della Corea, hanno ingresso completamente gratuito.',
          en: 'Major cultural sites like the National Museum of Korea and Cheonggyecheon exhibitions are completely free.',
        },
        {
          it: 'Sfrutta i convenience store (CU, GS25) per colazioni veloci, caffè freddo e snack eccellenti a 2-3 €.',
          en: 'Use neighborhood convenience stores (CU, GS25) for quality iced coffee, kimbap, and quick breakfasts for €2–3.',
        },
      ],
      idealPaceNote: {
        it: 'Cinque giorni equilibrano perfettamente palazzi storici, quartieri creativi (Seongsu, Hongdae, Euljiro) e una gita tra natura o fortezze.',
        en: 'Five days strike the sweet spot between royal heritage, creative districts (Seongsu, Hongdae, Euljiro), and a half-day hike or fortress trip.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Seoul',
        url: 'https://www.budgetyourtrip.com/south-korea/seoul',
        type: 'budget',
        note: {
          it: 'Media giornaliera $52 budget / $134 comfort / $355 lusso',
          en: 'Daily travel averages: $52 budget / $134 mid-range / $355 luxury',
        },
      },
      {
        name: 'Numbeo — Seoul',
        url: 'https://www.numbeo.com/cost-of-living/in/Seoul',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di pasti, caffetterie e trasporti urbani',
          en: 'Local cost benchmarks for dining, coffee, and transit',
        },
      },
      {
        name: 'Visit Seoul',
        url: 'https://english.visitseoul.net/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale della città di Seul',
          en: 'Official Seoul Tourism Organization portal',
        },
      },
    ],
  },
  {
    id: 'taipei',
    name: { it: 'Taipei', en: 'Taipei' },
    country: { it: 'Taiwan', en: 'Taiwan' },
    countryIsoA3: 'TWN',
    continent: 'asia',
    zoneId: 'east-asia',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 25.0330, lng: 121.5654 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [3, 4, 10, 11, 12],
    bestSeasonNote: {
      it: 'Autunno e tarda primavera regalano clima gradevole e meno piogge monsoniche o tifoni rispetto ai mesi estivi.',
      en: 'Autumn and spring bring comfortable temperatures and lower typhoon or heavy rain risk than humid summer months.',
    },
    vibes: ['food', 'culture', 'nature', 'nightlife'],
    tagline: {
      it: 'Mercati notturni leggendari, sorgenti termali tra le colline e un’ospitalità disarmante.',
      en: 'Legendary night markets, misty mountain hot springs, and some of Asia’s warmest hospitality.',
    },
    overview: {
      it: 'Circondata da montagne verdeggianti percorribili in metropolitana, Taipei unisce il dinamismo di una capitale hi-tech a un’anima profondamente accogliente e rilassata. Tra templi avvolti dall’incenso, sale da tè storiche e lo street food più vario dell’Asia orientale, conquista fin dal primo assaggio.',
      en: 'Cradled by lush mountains reachable by metro, Taipei pairs high-tech urban convenience with a famously warm, laid-back soul. From incense-filled temples and vintage teahouses to East Asia’s richest night-market scene, it wins travelers over immediately.',
    },
    accentColor: '#38bdf8',
    dailyCostsEur: {
      budget: {
        accommodation: 24,
        food: 15,
        transport: 6,
        activities: 6,
        extras: 4,
      },
      comfort: {
        accommodation: 96,
        food: 38,
        transport: 12,
        activities: 17,
        extras: 11,
      },
      luxury: {
        accommodation: 390,
        food: 120,
        transport: 42,
        activities: 48,
        extras: 36,
      },
    },
    mustVisit: [
      {
        name: { it: 'Taipei 101 e Sentiero di Elephant Mountain', en: 'Taipei 101 & Elephant Mountain Trail' },
        description: {
          it: 'Lo spettacolare grattacielo ispirato al bambù visto sia dall’osservatorio sia dalla breve salita panoramica al tramonto su Xiangshan.',
          en: 'Taiwan’s bamboo-inspired skyscraper paired with a short, lush stair hike up Xiangshan for golden-hour skyline views.',
        },
        durationHours: 3,
        estimatedCostEur: 18,
        category: { it: 'Skyline & Natura', en: 'Skyline & Hike' },
      },
      {
        name: { it: 'Tempio Longshan e Quartiere Dadaocheng', en: 'Longshan Temple & Dadaocheng District' },
        description: {
          it: 'Il vibrante tempio settecentesco ricco di intagli dorati e le storiche botteghe di tè ed erbe medicinali di Dihua Street.',
          en: 'An atmospheric 18th-century temple alive with chants, paired with Dihua Street’s historic tea merchants and craft shops.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Cultura & Storia', en: 'Culture & Heritage' },
      },
      {
        name: { it: 'National Palace Museum', en: 'National Palace Museum' },
        description: {
          it: 'Una delle collezioni d’arte e manufatti imperiali cinesi più straordinarie al mondo, con giade, bronzi e calligrafie millenarie.',
          en: 'One of the world’s greatest collections of imperial art, jade carvings, ceramics, and calligraphy spanning millennia.',
        },
        durationHours: 3,
        estimatedCostEur: 10,
        category: { it: 'Museo', en: 'Museum' },
      },
      {
        name: { it: 'Mercato Notturno di Raohe Street', en: 'Raohe Street Night Market' },
        description: {
          it: 'Un viale scintillante accanto al tempio Ciyou dove assaggiare decine di specialità taiwanesi preparate al momento.',
          en: 'A vibrant lantern-lit street beside Ciyou Temple serving sizzling Taiwanese specialties fresh off the grill.',
        },
        durationHours: 2.5,
        estimatedCostEur: 12,
        category: { it: 'Street Food & Sera', en: 'Night Market' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Beef Noodle Soup (Niurou Mian)', en: 'Taiwanese Beef Noodle Soup' },
        description: {
          it: 'Brodo scuro e aromatico di anice stellato e soia con manzo tenerissimo, tagliolini spessi e verdure sottaceto.',
          en: 'Rich, aromatic broth simmered with star anise and soy, tender braised beef shank, chewy noodles, and pickled greens.',
        },
        avgPriceEur: 6,
        whereToTry: {
          it: 'Ristoranti storici di Yongkang Street o Lin Dong Fang',
          en: 'Classic noodle shops around Yongkang Street or Lin Dong Fang',
        },
      },
      {
        dish: { it: 'Xiao Long Bao (Ravioli al vapore con brodo)', en: 'Xiao Long Bao (Soup Dumplings)' },
        description: {
          it: 'Sottilissimi fagottini di pasta piegati a mano ripieni di maiale e brodo bollente, serviti con zenzero a filetti e aceto nero.',
          en: 'Delicate hand-pleated dumplings filled with savory pork and hot broth, dipped in black vinegar and ginger.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Din Tai Fung (sede storica di Xinyi) o piccoli locali di quartiere',
          en: 'Din Tai Fung’s Xinyi flagship or beloved neighborhood steamer shops',
        },
      },
      {
        dish: { it: 'Hujiao Bing (Focaccia al pepe) e Bubble Tea', en: 'Black Pepper Bun & Bubble Tea' },
        description: {
          it: 'Panino croccante cotto sulle pareti del forno tandoor con ripieno di maiale pepato e cipollotto, abbinato all’autentico tè con perle di tapioca.',
          en: 'Crisp oven-baked bun stuffed with peppery pork and scallions, paired with Taiwan’s original brown-sugar bubble tea.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Ingresso del Raohe Night Market e sale da tè di Zhongshan',
          en: 'Raohe Night Market entrance stall and artisan tea bars in Zhongshan',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Taipei è celebre per la straordinaria cortesia dei suoi abitanti, la sicurezza elevatissima e una cultura civica impeccabile. I mercati notturni sono il vero salotto sociale della città.',
        en: 'Taipei stands out for exceptional friendliness, safety, and civic pride. Night markets function as the city’s communal living room where all generations gather to eat and chat.',
      },
      customs: [
        {
          it: 'Sulla metropolitana (MRT) è severamente vietato mangiare, bere (anche acqua) e masticare gomme.',
          en: 'Eating, drinking (even water), and chewing gum are strictly prohibited inside the Taipei MRT.',
        },
        {
          it: 'Sui mercati notturni porta contanti in piccoli tagli e un fazzoletto: i cestini pubblici sono rari per favorire la raccolta differenziata.',
          en: 'Carry small cash bills at night markets and expect few street bins—locals pack trash until finding a recycling station.',
        },
        {
          it: 'Nei templi entra dalla porta di destra (del Drago) ed esci da quella di sinistra (della Tigre) per buon auspicio.',
          en: 'Enter temples through the right-hand Dragon Gate and exit via the left-hand Tiger Gate for good fortune.',
        },
      ],
      phrase: {
        local: '謝謝 / 不好意思',
        pronunciation: 'Xièxie / Bù hǎoyìsi',
        meaning: { it: 'Grazie / Mi scusi', en: 'Thank you / Excuse me' },
      },
      localCurrency: 'TWD (NT$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Beitou Hot Springs: valle termale sulfurea raggiungibile in metro con antiche terme in legno e biblioteca ecologica.',
          en: 'Beitou Hot Springs: a steaming sulfur-spring valley reachable by metro with Japanese-era wooden bathhouses.',
        },
        {
          it: 'Huashan 1914 Creative Park: ex distilleria del 1914 trasformata in polo di design, cinema indie e mercatini artigianali.',
          en: 'Huashan 1914 Creative Park: an ivy-draped former winery hosting indie exhibitions, design shops, and cafés.',
        },
        {
          it: 'Funivia di Maokong: sorvola le colline boscose fino alle piantagioni di tè oolong dove sorseggiare tè con vista sulla valle.',
          en: 'Maokong Gondola: glide over lush hillsides to mountain oolong tea plantations overlooking the Taipei basin.',
        },
      ],
      dayTrips: [
        {
          it: 'Jiufen e Shifen (1h di treno/bus): villaggio minerario di lanterne rosse a picco sul mare e cascate nella valle.',
          en: 'Jiufen & Shifen (1h by train/bus): cliffside lantern-lit mountain village, teahouses, and misty valley waterfalls.',
        },
        {
          it: 'Tamsui e Costa Nord (45 min di MRT): antico porto sul fiume, fortezze coloniali e tramonti spettacolari sul molo.',
          en: 'Tamsui & North Coast (45 min by MRT): historic riverside harbor, colonial forts, and golden boardwalk sunsets.',
        },
      ],
      savingTips: [
        {
          it: 'Prendi una EasyCard in aeroporto: funziona su MRT, bus, treni regionali, bici YouBike e nei negozi 7-Eleven.',
          en: 'Grab an EasyCard on arrival—it works across the MRT, buses, local trains, YouBike rentals, and convenience stores.',
        },
        {
          it: 'I mercati notturni e le tavole calde a buffet (biandang) offrono cene complete e deliziose con 4-6 €.',
          en: 'Dine at night markets and local bento-box buffets (biandang) for hearty, delicious meals costing €4–6.',
        },
        {
          it: 'I primi 30 minuti con le biciclette pubbliche YouBike sono spesso gratuiti o simbolici con EasyCard.',
          en: 'Use Taipei’s YouBike network for short hops—the first 30 minutes are free or only a few cents with an EasyCard.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono di gustare la città con calma, immergersi nelle terme di Beitou e dedicare un giorno a Jiufen e alla costa nord.',
        en: 'Four days give you an unhurried loop of temples, night markets, Beitou hot springs, and a scenic day trip to Jiufen.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Taipei',
        url: 'https://www.budgetyourtrip.com/taiwan/taipei',
        type: 'budget',
        note: {
          it: 'Media giornaliera $60 budget / $190 comfort / $693 lusso',
          en: 'Daily travel averages: $60 budget / $190 mid-range / $693 luxury',
        },
      },
      {
        name: 'Numbeo — Taipei',
        url: 'https://www.numbeo.com/cost-of-living/in/Taipei',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione, mercati e MRT',
          en: 'Local restaurant, night market, and MRT cost indices',
        },
      },
      {
        name: 'Taipei Travel',
        url: 'https://www.travel.taipei/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale della città di Taipei',
          en: 'Official Taipei City Tourism portal',
        },
      },
    ],
  },
  {
    id: 'bangkok',
    name: { it: 'Bangkok', en: 'Bangkok' },
    country: { it: 'Thailandia', en: 'Thailand' },
    countryIsoA3: 'THA',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: 13.7563, lng: 100.5018 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [11, 12, 1, 2],
    bestSeasonNote: {
      it: 'Da novembre a febbraio il clima è secco e relativamente fresco rispetto al caldo torrido di aprile-maggio e ai monsoni.',
      en: 'November to February brings dry skies and cooler evenings compared to scorching April heat and monsoon rains.',
    },
    vibes: ['food', 'culture', 'nightlife', 'history'],
    tagline: {
      it: 'Templi dorati sul fiume Chao Phraya, street food leggendario e rooftop vertiginosi.',
      en: 'Gilded temples along the Chao Phraya, world-class street food, and sky-high rooftops.',
    },
    overview: {
      it: 'Bangkok travolge i sensi con un contrasto magnetico: barche a coda lunga scivolano tra canali storici mentre lo Skytrain sfreccia tra grattacieli scintillanti. Tra santuari ricoperti di mosaici, mercati profumati di lemongrass e massaggi rigeneranti, offre un rapporto qualità-prezzo straordinario.',
      en: 'Bangkok dazzles the senses with magnetic contrasts: long-tail boats glide past wooden canal homes while Skytrains zip between glass towers. From mosaic-clad temples and lemongrass-scented alleys to soothing Thai massages, its value and vibrancy are unmatched.',
    },
    accentColor: '#f59e0b',
    dailyCostsEur: {
      budget: {
        accommodation: 12,
        food: 9,
        transport: 4,
        activities: 6,
        extras: 3,
      },
      comfort: {
        accommodation: 42,
        food: 21,
        transport: 8,
        activities: 12,
        extras: 7,
      },
      luxury: {
        accommodation: 138,
        food: 54,
        transport: 18,
        activities: 26,
        extras: 18,
      },
    },
    mustVisit: [
      {
        name: { it: 'Gran Palazzo Reale e Wat Phra Kaew', en: 'Grand Palace & Wat Phra Kaew' },
        description: {
          it: 'Scintillante complesso reale con guglie dorate e il veneratissimo Buddha di Smeraldo, simbolo spirituale del Paese.',
          en: 'Dazzling gilded royal pavilions housing Thailand’s revered Emerald Buddha statue.',
        },
        durationHours: 3,
        estimatedCostEur: 14,
        category: { it: 'Monumento Reale', en: 'Royal Landmark' },
      },
      {
        name: { it: 'Wat Pho e Wat Arun sul Fiume', en: 'Wat Pho & Riverside Wat Arun' },
        description: {
          it: 'L’immenso Buddha sdraiato lungo 46 metri e, dall’altra sponda del Chao Phraya, la guglia di porcellana del Tempio dell’Alba.',
          en: 'The colossal 46-meter Reclining Buddha paired with a quick ferry hop to the porcelain-tiled Temple of Dawn.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Templi Storici', en: 'Historic Temples' },
      },
      {
        name: { it: 'Chinatown (Yaowarat Road) di Sera', en: 'Chinatown (Yaowarat Road) by Night' },
        description: {
          it: 'Insegne al neon, wok fiammeggianti e una delle più dense concentrazioni di street food premiato al mondo.',
          en: 'Neon-lit avenues, roaring woks, and one of the world’s highest concentrations of Michelin-recognized street food.',
        },
        durationHours: 2.5,
        estimatedCostEur: 10,
        category: { it: 'Gastronomia & Atmosfera', en: 'Food & Nightlife' },
      },
      {
        name: { it: 'Mercato del Weekend di Chatuchak o Canali di Thonburi', en: 'Chatuchak Weekend Market or Thonburi Canals' },
        description: {
          it: 'Oltre 15.000 bancarelle tra artigianato e design locale (nel weekend) oppure tour in barca nei canali verdi dell’antica Bangkok.',
          en: 'Over 15,000 stalls of local design and snacks on weekends, or a tranquil long-tail boat cruise through Thonburi’s canals.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Mercato & Esperienza', en: 'Market & Local Life' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Pad Thai e Pad Kra Pao', en: 'Pad Thai & Pad Kra Pao' },
        description: {
          it: 'Tagliolini di riso saltati al tamarindo con gamberi e arachidi oppure maiale saltato con basilico sacro e uovo fritto croccante.',
          en: 'Tamarind-glazed stir-fried rice noodles with prawns, or fiery holy-basil stir-fry crowned with a crispy fried egg.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Bancarelle di quartiere a Silom, Bang Rak o Thipsamai',
          en: 'Neighborhood stalls in Bang Rak, Silom, or legendary Thipsamai',
        },
      },
      {
        dish: { it: 'Tom Yum Goong e Som Tam', en: 'Tom Yum Goong & Som Tam' },
        description: {
          it: 'Zuppa agro-piccante profumata di galanga e foglie di lime con gamberoni, abbinata all’insalata croccante di papaya verde.',
          en: 'Hot-and-sour prawn soup fragrant with lemongrass and kaffir lime, paired with crisp green papaya salad.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Ristoranti locali di Ari o Victory Monument',
          en: 'Local eateries in Ari or around Victory Monument',
        },
      },
      {
        dish: { it: 'Mango Sticky Rice (Khao Niao Mamuang)', en: 'Mango Sticky Rice' },
        description: {
          it: 'Riso glutinoso dolce irrorato di crema di cocco salata con fette di mango maturo e fagioli mungo croccanti.',
          en: 'Sweet coconut-infused sticky rice paired with ripe golden mango and toasted mung beans.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Mae Varee a Thong Lor o banchi serali di Yaowarat',
          en: 'Mae Varee in Thong Lor or evening dessert carts on Yaowarat',
        },
      },
    ],
    culture: {
      summary: {
        it: 'La Thailandia è la “Terra del Sorriso”: calma, cortesia e spirito di adattamento (mai pen rai) guidano ogni interazione. Il rispetto per il buddismo e per la famiglia reale è sentito ovunque.',
        en: 'Known as the Land of Smiles, Thailand values calm, grace, and an easygoing attitude (mai pen rai). Deep reverence for Buddhism and the royal family permeates everyday life.',
      },
      customs: [
        {
          it: 'Per visitare i templi copri spalle e ginocchia (niente canottiere o pantaloncini corti) e togli le scarpe prima di entrare.',
          en: 'Cover shoulders and knees when entering temples and remove shoes before stepping inside ordination halls.',
        },
        {
          it: 'Non puntare mai i piedi verso le statue del Buddha o verso le persone e non toccare la testa a nessuno.',
          en: 'Avoid pointing your feet toward Buddha images or people, and never touch anyone’s head.',
        },
        {
          it: 'Evita le truffe vicino al Gran Palazzo: se qualcuno dice che il tempio è “chiuso oggi”, verifica sempre all’ingresso ufficiale.',
          en: 'Ignore touts near the Grand Palace claiming it is “closed today”—always walk directly to the official gate.',
        },
      ],
      phrase: {
        local: 'สวัสดีครับ/ค่ะ • ขอบคุณครับ/ค่ะ',
        pronunciation: 'Sawasdee khrap/kha • Khop khun khrap/kha',
        meaning: { it: 'Ciao • Grazie (khrap uomo / kha donna)', en: 'Hello • Thank you (khrap male / kha female)' },
      },
      localCurrency: 'THB (฿)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Talat Noi: quartiere cinese-portoghese sul fiume con street art, vecchie officine e caffetterie in dimore d’epoca.',
          en: 'Talat Noi: a riverside heritage enclave of street art, antique mansions, and indie coffee roasters.',
        },
        {
          it: 'Bang Kachao (“il polmone verde”): isola fluviale tropicale a 5 minuti di barca, da esplorare in bici tra passerelle sopraelevate.',
          en: 'Bang Kachao: a lush jungle peninsula five minutes across the river, explored by bicycle along elevated paths.',
        },
        {
          it: 'Jim Thompson House: splendide case tradizionali in teak immerse in un giardino tropicale nel cuore della metropoli.',
          en: 'Jim Thompson House: serene traditional teakwood pavilions hidden inside a tropical garden in central Bangkok.',
        },
      ],
      dayTrips: [
        {
          it: 'Ayutthaya (1h15 di treno): antica capitale del Siam con maestose rovine in mattoni rossi e teste di Buddha avvolte dalle radici.',
          en: 'Ayutthaya (1h15 by train): former Siamese capital of towering brick stupas and tree-entwined Buddha statues.',
        },
        {
          it: 'Mercato Ferroviario di Maeklong e Amphawa (1h30): bancarelle che si ritraggono al passaggio del treno e canali serali.',
          en: 'Maeklong Railway Market & Amphawa (1h30): trackside stalls folding back for passing trains plus riverside dining.',
        },
      ],
      savingTips: [
        {
          it: 'Spostati con i battelli pubblici bandiera arancione sul Chao Phraya (~0,50 € a corsa) e con BTS/MRT evitando il traffico.',
          en: 'Ride orange-flag Chao Phraya Express boats (~€0.50) and the BTS/MRT to beat gridlock cheaply.',
        },
        {
          it: 'Usa Grab o Bolt per auto e taxi a tariffa trasparente invece di contrattare tuk-tuk sovrapprezzati nelle zone turistiche.',
          en: 'Use Grab or Bolt for transparent, affordable rides instead of overpriced tourist tuk-tuks.',
        },
        {
          it: 'Pranza nei food court climatizzati come Pier 21 (Terminal 21): piatti autentici a 1,50-2,50 € in ambiente impeccabile.',
          en: 'Eat at local food courts like Terminal 21’s Pier 21 for authentic Thai dishes costing €1.50–2.50.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono di alternare i grandi templi lungo il fiume, quartieri creativi come Talat Noi e una gita ad Ayutthaya.',
        en: 'Four days balance river temples, creative districts like Talat Noi, indulgent street food, and a day trip to Ayutthaya.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Bangkok',
        url: 'https://www.budgetyourtrip.com/thailand/bangkok',
        type: 'budget',
        note: {
          it: 'Media giornaliera $37 budget / $98 comfort / $277 lusso',
          en: 'Daily travel averages: $37 budget / $98 mid-range / $277 luxury',
        },
      },
      {
        name: 'Numbeo — Bangkok',
        url: 'https://www.numbeo.com/cost-of-living/in/Bangkok',
        type: 'cost-of-living',
        note: {
          it: 'Pasto economico ~฿100, corsa trasporti ~฿39',
          en: 'Inexpensive meal ~฿100, transit fare ~฿39',
        },
      },
      {
        name: 'Tourism Authority of Thailand',
        url: 'https://www.tourismthailand.org/',
        type: 'official',
        note: {
          it: 'Ente ufficiale del turismo della Thailandia',
          en: 'Official Tourism Authority of Thailand portal',
        },
      },
    ],
  },
  {
    id: 'hanoi',
    name: { it: 'Hanoi', en: 'Hanoi' },
    country: { it: 'Vietnam', en: 'Vietnam' },
    countryIsoA3: 'VNM',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 21.0278, lng: 105.8342 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [3, 4, 10, 11, 12],
    bestSeasonNote: {
      it: 'Autunno e primavera offrono aria fresca, poca umidità e luce dorata ideale per passeggiare nel Quartiere Vecchio.',
      en: 'Autumn and spring deliver crisp air, comfortable humidity, and golden light for strolling the Old Quarter.',
    },
    vibes: ['food', 'history', 'culture', 'architecture'],
    tagline: {
      it: 'Mille anni di storia, caffè all’uovo su sgabelli bassi e vicoli pulsanti di vita.',
      en: 'A thousand years of history, velvety egg coffee on low stools, and buzzing lantern alleys.',
    },
    overview: {
      it: 'Capitale poetica e vibrante del Vietnam, Hanoi incanta con i suoi laghi alberati, i viali coloniali ocra e le 36 strade artigianali del Quartiere Vecchio. È una delle capitali più economiche e autentiche dell’Asia, nonché la porta d’accesso perfetta verso Ha Long Bay e Ninh Binh.',
      en: 'Vietnam’s poetic, electric capital charms with tree-lined lakes, ochre French-colonial boulevards, and the 36 guild streets of the Old Quarter. One of Asia’s most affordable and atmospheric cities, it is also the ideal launchpad for Ha Long Bay and Ninh Binh.',
    },
    accentColor: '#10b981',
    dailyCostsEur: {
      budget: {
        accommodation: 7,
        food: 5,
        transport: 2,
        activities: 3,
        extras: 2,
      },
      comfort: {
        accommodation: 24,
        food: 12,
        transport: 5,
        activities: 8,
        extras: 4,
      },
      luxury: {
        accommodation: 84,
        food: 34,
        transport: 11,
        activities: 16,
        extras: 10,
      },
    },
    mustVisit: [
      {
        name: { it: 'Quartiere Vecchio e Lago Hoan Kiem', en: 'Old Quarter & Hoan Kiem Lake' },
        description: {
          it: 'Cuore storico di Hanoi tra il ponte rosso del Tempio Ngoc Son, vecchie botteghe e il fervore quotidiano sui marciapiedi.',
          en: 'Hanoi’s beating heart, pairing the crimson bridge to Ngoc Son Temple with centuries-old guild streets.',
        },
        durationHours: 3,
        estimatedCostEur: 2,
        category: { it: 'Centro Storico', en: 'Historic Core' },
      },
      {
        name: { it: 'Tempio della Letteratura (Van Mieu)', en: 'Temple of Literature (Van Mieu)' },
        description: {
          it: 'La prima università del Vietnam fondata nel 1070: cortili silenziosi, padiglioni rossi e stele scolpite su tartarughe di pietra.',
          en: 'Vietnam’s first national university, founded in 1070, with tranquil courtyards, lotus ponds, and stone stelae.',
        },
        durationHours: 2,
        estimatedCostEur: 3,
        category: { it: 'Patrimonio & Cultura', en: 'Heritage & Culture' },
      },
      {
        name: { it: 'Complesso di Ho Chi Minh e Pagoda a Pilastro Unico', en: 'Ho Chi Minh Complex & One Pillar Pagoda' },
        description: {
          it: 'Il mausoleo monumentale, la casa su palafitte nei giardini botanici e l’iconica pagoda dell’XI secolo a forma di fiore di loto.',
          en: 'The monumental mausoleum, modest stilt house amid lush gardens, and the 11th-century lotus-shaped pagoda.',
        },
        durationHours: 2.5,
        estimatedCostEur: 2,
        category: { it: 'Storia Contemporanea', en: 'Modern History' },
      },
      {
        name: { it: 'Prigione di Hoa Lo e Teatro delle Marionette sull’Acqua', en: 'Hoa Lo Prison Museum & Water Puppet Show' },
        description: {
          it: 'Toccante museo storico del periodo coloniale seguito dallo spettacolo tradizionale vietnamita accompagnato da musica dal vivo.',
          en: 'Compelling colonial-era history museum followed by northern Vietnam’s folk water puppetry with live orchestra.',
        },
        durationHours: 3,
        estimatedCostEur: 9,
        category: { it: 'Museo & Spettacolo', en: 'Museum & Performance' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Bun Cha', en: 'Bun Cha' },
        description: {
          it: 'Il piatto simbolo di Hanoi: maiale grigliato sulla brace servito in brodo agrodolce tiepido con vermicelli di riso ed erbe fresche.',
          en: 'Hanoi’s signature dish: smoky charcoal-grilled pork served in sweet-tangy dipping broth with rice noodles and fresh herbs.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Bun Cha Dac Kim o Bun Cha Huong Lien nel centro storico',
          en: 'Bun Cha Dac Kim or Bun Cha Huong Lien in central Hanoi',
        },
      },
      {
        dish: { it: 'Pho Bo del Nord e Banh Mi', en: 'Northern Pho Bo & Banh Mi' },
        description: {
          it: 'Brodo di manzo limpido e profondo bevuto a colazione, oppure croccante baguette vietnamita farcita di paté, maiale ed erbe.',
          en: 'Clean, deeply savory Hanoi-style beef noodle soup at dawn, or crisp crusty baguettes stuffed with pâté, pork, and herbs.',
        },
        avgPriceEur: 2.5,
        whereToTry: {
          it: 'Pho Gia Truyen (49 Bat Dan) e Banh Mi 25 nel Quartiere Vecchio',
          en: 'Pho Gia Truyen (49 Bat Dan) and Banh Mi 25 in the Old Quarter',
        },
      },
      {
        dish: { it: 'Ca Phe Trung (Caffè all’uovo)', en: 'Ca Phe Trung (Egg Coffee)' },
        description: {
          it: 'Robusta vietnamita intensa sormontata da una crema montata soffice di tuorlo e latte condensato, simile a un tiramisù liquido.',
          en: 'Bold Vietnamese robusta topped with whipped velvety egg yolk and condensed milk foam—like liquid tiramisu.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Cafe Giang (l’inventore dal 1946) o Cafe Dinh con vista lago',
          en: 'Cafe Giang (its 1946 birthplace) or lakeside Cafe Dinh',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Hanoi vive all’aperto: dall’alba con il tai chi intorno al lago Hoan Kiem fino alla sera con la birra fresca bia hoi agli angoli delle strade. Il ritmo sembra caotico ma segue una coreografia sorprendentemente gentile.',
        en: 'Life in Hanoi unfolds outdoors, from dawn tai chi by Hoan Kiem Lake to evening bia hoi gatherings on street corners. Beneath the scooter buzz lies a warm, community-driven rhythm.',
      },
      customs: [
        {
          it: 'Per attraversare la strada procedi lentamente e con passo costante senza fermarti di colpo: gli scooter ti aggireranno con naturalezza.',
          en: 'Cross busy streets at a steady, predictable pace without stopping abruptly—motorbikes will flow smoothly around you.',
        },
        {
          it: 'Al Mausoleo di Ho Chi Minh è obbligatorio un abbigliamento sobrio con spalle e ginocchia coperte e atteggiamento silenzioso.',
          en: 'Dress modestly with covered shoulders and knees and maintain strict silence inside the Ho Chi Minh Mausoleum.',
        },
        {
          it: 'Nei mercati locali contratta sempre con un sorriso leggero e mai con toni bruschi.',
          en: 'Bargain gently with a smile at souvenir markets, keeping interactions lighthearted and polite.',
        },
      ],
      phrase: {
        local: 'Xin chào / Cảm ơn',
        pronunciation: 'Sin ciao / Cam on',
        meaning: { it: 'Ciao / Grazie', en: 'Hello / Thank you' },
      },
      localCurrency: 'VND (₫)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Lago Occidentale (Tay Ho) al tramonto: pagoda Tran Quoc del VI secolo e caffetterie rilassate sull’acqua.',
          en: 'West Lake (Tay Ho) at sunset: the 6th-century Tran Quoc Pagoda and breezy waterfront cafés.',
        },
        {
          it: 'Ponte Long Bien all’alba: iconico ponte ferroviario in ferro d’epoca francese affacciato sugli orti del Fiume Rosso.',
          en: 'Long Bien Bridge at dawn: historic French-era iron bridge overlooking Red River banana islands and market cyclists.',
        },
        {
          it: 'Museo Etnografico del Vietnam: straordinario parco all’aperto con case tradizionali originali delle 54 etnie del Paese.',
          en: 'Vietnam Museum of Ethnology: an outstanding open-air complex showcasing traditional homes from Vietnam’s 54 ethnic groups.',
        },
      ],
      dayTrips: [
        {
          it: 'Ninh Binh / Trang An (2h di auto/treno): barche a remi tra grotte e picchi carsici immersi nelle risaie smeraldo.',
          en: 'Ninh Binh & Trang An (2h by car/train): rowboats gliding through caves beneath towering karst peaks and emerald paddies.',
        },
        {
          it: 'Baia di Ha Long o Lan Ha (2h30): crociera tra migliaia di faraglioni calcarei emergenti dalle acque turchesi.',
          en: 'Ha Long or Lan Ha Bay (2h30): sailing among thousands of dramatic limestone karsts rising from jade waters.',
        },
      ],
      savingTips: [
        {
          it: 'Usa Grab (anche GrabBike) per ogni tragitto urbano: corse rapidissime in centro a 1-2 € senza contrattazioni.',
          en: 'Use Grab (or GrabBike) for fixed-price urban rides costing just €1–2 with zero haggling.',
        },
        {
          it: 'Siediti sugli sgabelli di plastica dove mangiano i locali: pagherai 2-3 € per i piatti più autentici della città.',
          en: 'Eat on low plastic stools where locals line up—you’ll pay €2–3 for Hanoi’s finest bowls.',
        },
        {
          it: 'Il venerdì, sabato e domenica sera le vie intorno a Hoan Kiem diventano isola pedonale con musica e giochi tradizionali gratuiti.',
          en: 'Visit Hoan Kiem Lake on weekend evenings when streets turn car-free with free street music and traditional games.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni coprono con agio il cuore storico e culinario di Hanoi; aggiungi 1-2 notti extra se includi Ninh Binh e Ha Long Bay.',
        en: 'Three days comfortably cover Hanoi’s heritage and food scene; add 1–2 extra nights for Ninh Binh and Ha Long Bay.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Hanoi',
        url: 'https://www.budgetyourtrip.com/vietnam/hanoi',
        type: 'budget',
        note: {
          it: 'Media giornaliera $21 budget / $58 comfort / $169 lusso',
          en: 'Daily travel averages: $21 budget / $58 mid-range / $169 luxury',
        },
      },
      {
        name: 'Numbeo — Hanoi',
        url: 'https://www.numbeo.com/cost-of-living/in/Hanoi',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di street food, caffè e trasporti',
          en: 'Local street food, café, and transport cost indices',
        },
      },
      {
        name: 'Vietnam Tourism',
        url: 'https://vietnam.travel/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Vietnam',
          en: 'Official Vietnam National Authority of Tourism portal',
        },
      },
    ],
  },
  {
    id: 'bali',
    name: { it: 'Bali (Ubud)', en: 'Bali (Ubud)' },
    country: { it: 'Indonesia', en: 'Indonesia' },
    countryIsoA3: 'IDN',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: -8.5069, lng: 115.2625 },
    idealDays: 6,
    minDays: 4,
    maxDays: 10,
    bestMonths: [5, 6, 7, 8, 9, 10],
    bestSeasonNote: {
      it: 'Maggio, giugno e settembre offrono stagione secca soleggiata, risaie rigogliose e prezzi più contenuti rispetto ad agosto.',
      en: 'May, June, and September bring sunny dry-season days, lush rice terraces, and lighter crowds than peak August.',
    },
    vibes: ['nature', 'culture', 'beach', 'adventure'],
    tagline: {
      it: 'Risaie terrazzate, templi d’acqua sacra, yoga nella giungla e tramonti oceanici.',
      en: 'Emerald rice terraces, sacred water temples, jungle wellness, and Indian Ocean sunsets.',
    },
    overview: {
      it: 'Con Ubud come cuore culturale e spirituale circondato da foreste tropicali e vallate fluviali, Bali unisce rituali induisti quotidiani, artigianato raffinato, cucina sana e accesso rapido a cascate, vulcani e spiagge da surf. Perfetta sia per viaggiatori zaino in spalla sia per chi cerca ville con piscina a sfioro.',
      en: 'Anchored by Ubud’s spiritual and artistic heart amidst lush river valleys, Bali weaves daily Hindu offerings, artisan craft, vibrant cafés, waterfalls, volcanoes, and surf beaches into one unforgettable island escape—equally rewarding on a backpacker or private-villa budget.',
    },
    accentColor: '#22c55e',
    dailyCostsEur: {
      budget: {
        accommodation: 10,
        food: 7,
        transport: 3,
        activities: 4,
        extras: 2,
      },
      comfort: {
        accommodation: 34,
        food: 16,
        transport: 7,
        activities: 9,
        extras: 5,
      },
      luxury: {
        accommodation: 118,
        food: 44,
        transport: 15,
        activities: 20,
        extras: 14,
      },
    },
    mustVisit: [
      {
        name: { it: 'Risaie di Tegallalang e Sentiero Campuhan Ridge', en: 'Tegallalang Rice Terraces & Campuhan Ridge' },
        description: {
          it: 'Iconiche terrazze smeraldo coltivate col sistema irriguo tradizionale subak e camminata panoramica all’alba tra palme e valli.',
          en: 'Iconic emerald subak-irrigated rice terraces paired with an early-morning ridge walk above misty river valleys.',
        },
        durationHours: 3,
        estimatedCostEur: 3,
        category: { it: 'Natura & Paesaggio', en: 'Nature & Landscape' },
      },
      {
        name: { it: 'Tempio d’Acqua Tirta Empul', en: 'Tirta Empul Water Temple' },
        description: {
          it: 'Santuario induista del X secolo celebre per le vasche di sorgente sacra dove i fedeli compiono il rito di purificazione melukat.',
          en: 'A 10th-century Hindu temple famed for its sacred spring pools where worshippers perform purification rituals.',
        },
        durationHours: 2,
        estimatedCostEur: 5,
        category: { it: 'Spiritualità & Cultura', en: 'Spirituality & Culture' },
      },
      {
        name: { it: 'Sacred Monkey Forest e Palazzo di Ubud', en: 'Sacred Monkey Forest & Ubud Palace' },
        description: {
          it: 'Riserva di giungla antica con templi muschiosi abitata da macachi balinesi, a due passi dalle danze tradizionali del palazzo reale.',
          en: 'Ancient jungle sanctuary of mossy temples and long-tailed macaques, minutes from traditional dance at Ubud Palace.',
        },
        durationHours: 2.5,
        estimatedCostEur: 6,
        category: { it: 'Natura & Tradizione', en: 'Nature & Heritage' },
      },
      {
        name: { it: 'Tempio Ulun Danu Beratan o Cascate Sekumpul', en: 'Ulun Danu Beratan Temple or Waterfalls' },
        description: {
          it: 'Il celebre tempio riflesso nel lago vulcanico di montagna oppure le spettacolari cascate nascoste nella giungla del centro-nord.',
          en: 'The lakeside mountain temple reflected in volcanic Lake Beratan, or dramatic jungle cascades in northern Bali.',
        },
        durationHours: 4,
        estimatedCostEur: 8,
        category: { it: 'Escursione & Icona', en: 'Scenic Icon' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Nasi Campur Balinese', en: 'Balinese Nasi Campur' },
        description: {
          it: 'Piatto composto con riso al vapore, pollo speziato ayam betutu, tempeh croccante, verdure al cocco (urab) e sambal piccante.',
          en: 'A vibrant platter of steamed rice surrounded by spiced shredded chicken, crispy tempeh, coconut greens, and fiery sambal.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Warung Biah Biah o piccoli warung familiari nelle vie laterali di Ubud',
          en: 'Warung Biah Biah or family-run warungs on Ubud’s side lanes',
        },
      },
      {
        dish: { it: 'Babi Guling (Maialino arrosto alle spezie)', en: 'Babi Guling (Balinese Roast Pork)' },
        description: {
          it: 'Specialità cerimoniale balinese cotta lentamente con curcuma, lemongrass e coriandolo, servita con cotenna croccantissima.',
          en: 'Bali’s famed celebratory roast pork infused with turmeric and lemongrass, served with crackling skin and lawar.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Warung Ibu Oka o Warung Babi Guling Gung Cung',
          en: 'Warung Ibu Oka or local favorite Warung Babi Guling Gung Cung',
        },
      },
      {
        dish: { it: 'Sate Lilit e Smoothie Bowls', en: 'Sate Lilit & Tropical Smoothie Bowls' },
        description: {
          it: 'Spiedini profumati di pesce tritato e cocco avvolti su steli di citronella, accanto alle celebri ciotole di frutta tropicale di Ubud.',
          en: 'Fragrant minced seafood and coconut skewers wrapped around lemongrass stalks, alongside Ubud’s fresh tropical bowls.',
        },
        avgPriceEur: 6,
        whereToTry: {
          it: 'Mercati notturni di Gianyar e caffetterie di Penestanan',
          en: 'Gianyar Night Market and leafy cafés in Penestanan',
        },
      },
    ],
    culture: {
      summary: {
        it: 'A differenza del resto dell’Indonesia, Bali è prevalentemente induista: ogni mattina offerte floreali (canang sari) e profumo d’incenso benedicono case, negozi e strade in segno di armonia con la natura.',
        en: 'Uniquely Hindu within Indonesia, Bali’s daily rhythm revolves around devotion and harmony: each morning floral offerings (canang sari) and incense adorn homes, shrines, and doorways.',
      },
      customs: [
        {
          it: 'Indossa sempre un sarong e una fascia in vita (spesso forniti all’ingresso) quando visiti qualsiasi tempio.',
          en: 'Always wear a sarong and waist sash (often provided at gates) before entering any Balinese temple.',
        },
        {
          it: 'Fai attenzione a non calpestare i piccoli cestini di offerte floreali deposti sui marciapiedi.',
          en: 'Step gently around the small floral offering baskets (canang sari) placed on sidewalks and shop thresholds.',
        },
        {
          it: 'Usa la mano destra per porgere soldi, cibo o oggetti; la sinistra è considerata impura.',
          en: 'Pass money, gifts, and food with your right hand, as the left is traditionally considered impolite.',
        },
      ],
      phrase: {
        local: 'Om Swastiastu / Suksma',
        pronunciation: 'Om Sua-sti-astu / Suks-ma',
        meaning: { it: 'Saluto di pace balinese / Grazie', en: 'Peaceful Balinese greeting / Thank you' },
      },
      localCurrency: 'IDR (Rp)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Risaie di Sidemen: vallata autentica ai piedi del vulcano Agung, serena e intatta come la Ubud di vent’anni fa.',
          en: 'Sidemen Valley: a tranquil river valley below Mount Agung offering untouched terraced landscapes like Ubud decades ago.',
        },
        {
          it: 'Tempio Gunung Kawi: maestosi santuari scolpiti nella roccia vulcanica sul fondo di una gola tropicale verdissima.',
          en: 'Gunung Kawi: monumental 11th-century shrines carved directly into sheer volcanic cliffs inside a lush river gorge.',
        },
        {
          it: 'Penestanan: tranquillo villaggio di artisti a 15 minuti a piedi dal centro di Ubud, senza traffico e ricco di atelier.',
          en: 'Penestanan: a car-free artists’ hamlet 15 minutes from Ubud center dotted with studios, yoga shalas, and quiet warungs.',
        },
      ],
      dayTrips: [
        {
          it: 'Alba sul Monte Batur (partenza ore 3:00): trekking sul vulcano attivo per ammirare il sole sorgere sopra un mare di nuvole.',
          en: 'Mount Batur Sunrise Trek: pre-dawn hike up an active volcano for sunrise above a sea of clouds and crater lake.',
        },
        {
          it: 'Penisola di Uluwatu (1h45-2h): scogliere spettacolari a picco sull’oceano, spiagge da surf e danza del fuoco Kecak al tramonto.',
          en: 'Uluwatu Peninsula (1h45–2h): dramatic sea cliffs, turquoise surf coves, and sunset Kecak fire dance at the clifftop temple.',
        },
      ],
      savingTips: [
        {
          it: 'Mangia nei warung locali autentici invece dei beach club turistici: piatti freschissimi a 3-5 € invece di 20 €.',
          en: 'Eat at family-run warungs instead of westernized venues for fresh Balinese meals at €3–5.',
        },
        {
          it: 'Per le giornate di escursione ingaggia un autista privato locale per l’intera giornata (~35-45 € divisibili tra amici).',
          en: 'Hire a private local driver for full-day temple and waterfall loops (~€35–45 per car, easily split with companions).',
        },
        {
          it: 'Scegli homestay familiari balinesi: spesso includono colazione, giardini curatissimi e un’accoglienza impareggiabile a 15-25 €.',
          en: 'Stay in traditional Balinese family homestays for lush courtyard gardens, breakfast, and warm hospitality at €15–25.',
        },
      ],
      idealPaceNote: {
        it: 'Sei giorni sono ideali per abbinare 3-4 notti tra cultura, risaie e cascate a Ubud con 2-3 notti lungo la costa a Uluwatu o Amed.',
        en: 'Six days pair nicely as 3–4 nights soaking up Ubud’s jungle and temples plus 2–3 nights on the coast in Uluwatu or Amed.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Bali',
        url: 'https://www.budgetyourtrip.com/indonesia/bali',
        type: 'budget',
        note: {
          it: 'Media giornaliera $28 budget / $77 comfort / $230 lusso',
          en: 'Daily travel averages: $28 budget / $77 mid-range / $230 luxury',
        },
      },
      {
        name: 'Numbeo — Denpasar (Bali)',
        url: 'https://www.numbeo.com/cost-of-living/in/Denpasar',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di ristorazione e mobilità a Bali',
          en: 'Local dining and transport benchmarks for Bali',
        },
      },
      {
        name: 'Wonderful Indonesia',
        url: 'https://www.indonesia.travel/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale dell’Indonesia',
          en: 'Official Indonesia Tourism portal',
        },
      },
    ],
  },
  {
    id: 'singapore',
    name: { it: 'Singapore', en: 'Singapore' },
    country: { it: 'Singapore', en: 'Singapore' },
    countryIsoA3: 'SGP',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: true,
    prominence: 'major',
    coordinates: { lat: 1.3521, lng: 103.8198 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [2, 3, 4, 7, 8],
    bestSeasonNote: {
      it: 'Destinazione tropicale visitabile tutto l’anno; da febbraio ad aprile le piogge sono generalmente più brevi e meno frequenti.',
      en: 'A year-round tropical city; February to April tends to have slightly sunnier skies and shorter afternoon showers.',
    },
    vibes: ['architecture', 'food', 'culture', 'nature'],
    tagline: {
      it: 'La città-giardino del futuro tra foreste verticali, quartieri multiculturali e hawker centre stellati.',
      en: 'The garden city of the future blending vertical rainforests, heritage quarters, and Michelin hawker food.',
    },
    overview: {
      it: 'Città-stato iconica dove architettura biofilica da fantascienza convive con templi cinesi, moschee dorate e profumi di spezie indiane. Pur avendo hotel costosi, Singapore regala una delle scene gastronomiche popolari più economiche e straordinarie al mondo grazie ai suoi hawker centre Patrimonio UNESCO.',
      en: 'An iconic city-state where sci-fi biophilic architecture sits beside Chinese temples, golden mosques, and spice-scented Little India. While hotels are pricey, UNESCO-listed hawker centres make Singapore’s world-renowned cuisine remarkably affordable.',
    },
    accentColor: '#06b6d4',
    dailyCostsEur: {
      budget: {
        accommodation: 28,
        food: 14,
        transport: 6,
        activities: 9,
        extras: 5,
      },
      comfort: {
        accommodation: 84,
        food: 30,
        transport: 10,
        activities: 18,
        extras: 9,
      },
      luxury: {
        accommodation: 205,
        food: 74,
        transport: 22,
        activities: 35,
        extras: 22,
      },
    },
    mustVisit: [
      {
        name: { it: 'Gardens by the Bay (Supertree Grove & Cloud Forest)', en: 'Gardens by the Bay (Supertrees & Cloud Forest)' },
        description: {
          it: 'Alberi solari giganteschi illuminati ogni sera dallo spettacolo Garden Rhapsody e serre monumentali con cascata indoor.',
          en: 'Towering vertical-garden Supertrees hosting nightly light shows alongside domed rainforest conservatories.',
        },
        durationHours: 3.5,
        estimatedCostEur: 28,
        category: { it: 'Architettura & Natura', en: 'Architecture & Nature' },
      },
      {
        name: { it: 'Marina Bay Waterfront e Jewel Changi', en: 'Marina Bay Waterfront & Jewel Changi' },
        description: {
          it: 'Passeggiata panoramica tra Marina Bay Sands, ArtScience Museum e il ponte Helix (oltre alla cascata indoor più alta al mondo a Changi).',
          en: 'Scenic loop past Marina Bay Sands, ArtScience Museum, and Helix Bridge—plus the world’s tallest indoor waterfall at Jewel.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Skyline & Icona', en: 'Skyline & Icon' },
      },
      {
        name: { it: 'Chinatown, Little India e Kampong Glam', en: 'Chinatown, Little India & Kampong Glam' },
        description: {
          it: 'Tre anime culturali a poche fermate di metro: shophouse colorate, Buddha Tooth Relic Temple, Moschea del Sultano e Haji Lane.',
          en: 'Three vibrant cultural enclaves minutes apart: pastel shophouses, Buddha Tooth Relic Temple, Sultan Mosque, and Haji Lane.',
        },
        durationHours: 4,
        estimatedCostEur: 0,
        category: { it: 'Quartieri Storici', en: 'Heritage Districts' },
      },
      {
        name: { it: 'Singapore Botanic Gardens (Patrimonio UNESCO)', en: 'Singapore Botanic Gardens (UNESCO)' },
        description: {
          it: 'Rigoglioso giardino tropicale ottocentesco con foresta pluviale primaria e il magnifico National Orchid Garden.',
          en: 'Lush 19th-century tropical gardens featuring primary rainforest trails and the dazzling National Orchid Garden.',
        },
        durationHours: 2.5,
        estimatedCostEur: 10,
        category: { it: 'Natura & UNESCO', en: 'Nature & UNESCO' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Hainanese Chicken Rice', en: 'Hainanese Chicken Rice' },
        description: {
          it: 'Il piatto nazionale: pollo tenerissimo cotto a bassa temperatura con riso profumato al brodo, salsa allo zenzero e peperoncino.',
          en: 'Singapore’s national dish: silky poached chicken served with fragrant stock-cooked rice, ginger paste, and chili sauce.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Maxwell Food Centre (Tian Tian) o Chinatown Complex',
          en: 'Maxwell Food Centre (Tian Tian) or Chinatown Complex',
        },
      },
      {
        dish: { it: 'Katong Laksa e Satay', en: 'Katong Laksa & Charcoal Satay' },
        description: {
          it: 'Zuppa cremosa e speziata di latte di cocco con tagliolini di riso e gamberi, oppure spiedini alla brace con salsa di arachidi.',
          en: 'Rich coconut-curry noodle soup with prawns and cockles, or smoky grilled skewers with sweet peanut sauce.',
        },
        avgPriceEur: 6,
        whereToTry: {
          it: '328 Katong Laksa e Satay Street fuori da Lau Pa Sat la sera',
          en: '328 Katong Laksa and evening Satay Street outside Lau Pa Sat',
        },
      },
      {
        dish: { it: 'Kaya Toast e Kopi', en: 'Kaya Toast & Traditional Kopi' },
        description: {
          it: 'La colazione tipica locale: pane tostato con confettura di cocco e pandan, burro, uova morbide e caffè tostato al burro.',
          en: 'Classic local breakfast of crisp toast filled with pandan-coconut jam and butter, soft-boiled eggs, and strong kopi.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Ya Kun Kaya Toast o storici kopi tiam a Tiong Bahru',
          en: 'Ya Kun Kaya Toast or retro kopitiams in Tiong Bahru',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Singapore è un crocevia armonioso di culture cinese, malese, indiana ed eurasiatica, celebre per la pulizia impeccabile, la sicurezza assoluta e l’ossessione collettiva per il buon cibo.',
        en: 'Singapore is a harmonious crossroads of Chinese, Malay, Indian, and Eurasian heritage—renowned for spotless streets, high safety, and a shared national passion for great food.',
      },
      customs: [
        {
          it: 'Negli hawker centre un pacchetto di fazzoletti posato sul tavolo significa che il posto è già riservato (“chope”).',
          en: 'A packet of tissues placed on a hawker-centre table means the seat is already reserved (“chope”).',
        },
        {
          it: 'Riconsegna sempre il vassoio e le stoviglie nelle apposite rastrelliere dopo aver mangiato agli hawker centre (è obbligatorio per legge).',
          en: 'Always return your tray and dishes to the collection racks after eating at hawker centres—it is legally required.',
        },
        {
          it: 'Rispetta rigorosamente i divieti di fumo, gomme da masticare e cibo sulla MRT: le multe sono molto salate.',
          en: 'Follow strict rules against eating on the MRT, littering, and smoking outside marked zones—fines are steep.',
        },
      ],
      phrase: {
        local: 'Shiok! / Lah (Singlish)',
        pronunciation: 'Sciòk! / La',
        meaning: { it: 'Fantastico, delizioso! (espressione tipica del Singlish)', en: 'Awesome, delicious! (signature Singlish expression)' },
      },
      localCurrency: 'SGD (S$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Tiong Bahru: quartiere Art Déco anni ’30 ricco di librerie indipendenti, pasticcerie raffinate e uno dei migliori mercati mattutini.',
          en: 'Tiong Bahru: a 1930s Art Deco enclave of indie bookstores, artisan bakeries, and a stellar morning food market.',
        },
        {
          it: 'Joo Chiat e Katong: case Peranakan dalle facciate pastello riccamente decorate con piastrelle floreali e cucina nyonya.',
          en: 'Joo Chiat & Katong: ornate pastel Peranakan shophouses with floral tiles and rich Nyonya heritage.',
        },
        {
          it: 'Southern Ridges & Henderson Waves: passerella panoramica ondulata sospesa tra le chiome della foresta urbana.',
          en: 'Southern Ridges & Henderson Waves: a sculptural timber walkway winding high above lush tropical treetops.',
        },
      ],
      dayTrips: [
        {
          it: 'Pulau Ubin (15 min di barca dal molo Changi): l’ultimo villaggio rurale (kampong) di Singapore, da esplorare in bici tra mangrovie.',
          en: 'Pulau Ubin (15 min bumboat from Changi): Singapore’s last rustic kampong island, explored by bike through mangroves.',
        },
        {
          it: 'Isola di Sentosa (20 min di monorotaia/funivia): spiagge di sabbia bianca, sentieri costieri e Fort Siloso.',
          en: 'Sentosa Island (20 min by cable car/monorail): sandy beaches, coastal boardwalks, and historic Fort Siloso.',
        },
      ],
      savingTips: [
        {
          it: 'Mangia regolarmente negli hawker centre (Maxwell, Old Airport Road, Tekka): piatti da 3-5 € di qualità straordinaria.',
          en: 'Eat most meals at hawker centres (Maxwell, Old Airport Road, Tekka) for extraordinary dishes at €3–5.',
        },
        {
          it: 'Paga metro e bus direttamente con carta contactless (Visa/Mastercard) senza comprare card turistiche costose.',
          en: 'Tap your contactless debit or credit card directly on MRT and bus gates instead of buying tourist passes.',
        },
        {
          it: 'Goditi spettacoli gratuiti ogni sera: Garden Rhapsody ai Supertrees (19:45 e 20:45) e Spectra Light Show a Marina Bay.',
          en: 'Catch free nightly spectacles: Garden Rhapsody at the Supertrees and the Spectra water-and-light show at Marina Bay.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni intensi bastano per vedere tutti i simboli di Singapore senza fretta; 4 giorni aggiungono Pulau Ubin o Sentosa.',
        en: 'Three well-paced days capture every iconic district and garden; add a fourth day for Pulau Ubin or Sentosa.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Singapore',
        url: 'https://www.budgetyourtrip.com/singapore/singapore',
        type: 'budget',
        note: {
          it: 'Media giornaliera $68 budget / $165 comfort / $390 lusso',
          en: 'Daily travel averages: $68 budget / $165 mid-range / $390 luxury',
        },
      },
      {
        name: 'Numbeo — Singapore',
        url: 'https://www.numbeo.com/cost-of-living/in/Singapore',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per hawker centre, ristoranti e MRT',
          en: 'Local price indices for hawker centres, dining, and MRT',
        },
      },
      {
        name: 'Visit Singapore',
        url: 'https://www.visitsingapore.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Singapore',
          en: 'Official Singapore Tourism Board guide',
        },
      },
    ],
  },
  {
    id: 'siem-reap',
    name: { it: 'Siem Reap & Angkor', en: 'Siem Reap & Angkor' },
    country: { it: 'Cambogia', en: 'Cambodia' },
    countryIsoA3: 'KHM',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 13.3633, lng: 103.8564 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [11, 12, 1, 2],
    bestSeasonNote: {
      it: 'Da novembre a febbraio il clima è asciutto e ventilato, perfetto per esplorare i templi all’alba senza afa eccessiva.',
      en: 'November to February brings dry, breezy mornings ideal for sunrise temple exploration without heavy monsoon heat.',
    },
    vibes: ['history', 'culture', 'adventure', 'food'],
    tagline: {
      it: 'La maestosità millenaria di Angkor Wat avvolta dalla giungla e l’ospitalità luminosa della Cambogia.',
      en: 'The timeless majesty of jungle-draped Angkor Wat and Cambodia’s luminous hospitality.',
    },
    overview: {
      it: 'Porta d’accesso al più grande complesso monumentale religioso del mondo, Siem Reap è una cittadina accogliente tra viali alberati, boutique hotel a prezzi sorprendenti e mercati serali vivaci. Vedere l’alba tingere di rosa le cinque torri di Angkor Wat o scoprire le radici giganti di Ta Prohm è un’esperienza che resta per sempre.',
      en: 'Gateway to the largest religious monument complex on Earth, Siem Reap pairs leafy boulevards, remarkable boutique-hotel value, and lively night markets with one of humanity’s greatest architectural wonders. Watching dawn illuminate Angkor Wat’s lotus towers or wandering tree-wrapped Ta Prohm is unforgettable.',
    },
    accentColor: '#eab308',
    dailyCostsEur: {
      budget: {
        accommodation: 9,
        food: 7,
        transport: 4,
        activities: 8,
        extras: 2,
      },
      comfort: {
        accommodation: 36,
        food: 18,
        transport: 9,
        activities: 16,
        extras: 6,
      },
      luxury: {
        accommodation: 152,
        food: 50,
        transport: 20,
        activities: 31,
        extras: 16,
      },
    },
    mustVisit: [
      {
        name: { it: 'Angkor Wat all’Alba', en: 'Angkor Wat at Sunrise' },
        description: {
          it: 'Capolavoro dell’architettura Khmer del XII secolo circondato da un immenso fossato, con bassorilievi epici che narrano miti induisti.',
          en: 'A 12th-century Khmer architectural masterpiece encircled by a grand moat and gallery-length carved epics.',
        },
        durationHours: 3.5,
        estimatedCostEur: 34,
        category: { it: 'Meraviglia UNESCO', en: 'UNESCO Wonder' },
      },
      {
        name: { it: 'Angkor Thom e Tempio Bayon', en: 'Angkor Thom & Bayon Temple' },
        description: {
          it: 'L’antica città murata reale con il celebre Bayon, sormontato da oltre 200 giganteschi volti sorridenti scolpiti nella pietra.',
          en: 'The walled royal capital anchored by Bayon Temple’s 200+ serene stone faces gazing in every direction.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Città Antica', en: 'Ancient City' },
      },
      {
        name: { it: 'Ta Prohm (Il Tempio nella Giungla)', en: 'Ta Prohm (The Jungle Temple)' },
        description: {
          it: 'Monastero buddista lasciato parzialmente in mano alla natura, dove colossali radici di alberi di kapok abbracciano le mura antiche.',
          en: 'An evocative monastery where giant silk-cotton tree roots cascade across weathered sandstone galleries.',
        },
        durationHours: 2,
        estimatedCostEur: 0,
        category: { it: 'Archeologia & Giungla', en: 'Jungle Ruins' },
      },
      {
        name: { it: 'Circo Cambogiano Phare e Mercato Vecchio', en: 'Phare Cambodian Circus & Old Market' },
        description: {
          it: 'Spettacolo travolgente di acrobazia, teatro e musica dal vivo a sostegno di una scuola d’arte sociale locale.',
          en: 'High-energy acrobatics, live music, and storytelling supporting an inspiring Cambodian arts social enterprise.',
        },
        durationHours: 2.5,
        estimatedCostEur: 18,
        category: { it: 'Arte & Cultura Locale', en: 'Arts & Performance' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Fish Amok', en: 'Fish Amok' },
        description: {
          it: 'Il piatto regale Khmer: filetto di pesce d’acqua dolce cotto al vapore in foglie di banano con crema di cocco, curcuma e kroeung.',
          en: 'Cambodia’s signature steamed freshwater fish mousse infused with coconut cream, lemongrass paste, and kaffir lime inside a banana leaf.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Chanrey Tree, Embassy o piccoli ristoranti lungo Kandal Village',
          en: 'Chanrey Tree or charming bistros in Kandal Village',
        },
      },
      {
        dish: { it: 'Beef Lok Lak con Pepe di Kampot', en: 'Beef Lok Lak with Kampot Pepper' },
        description: {
          it: 'Bocconcini di manzo saltati e marinati serviti su lattuga e riso con una profumata salsa al lime e pregiato pepe di Kampot.',
          en: 'Tender stir-fried beef served over crisp greens and rice with a zesty Kampot black pepper and lime dipping sauce.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Ristoranti locali intorno a Wat Bo o al Mercato Vecchio',
          en: 'Local eateries around Wat Bo or Psar Chas (Old Market)',
        },
      },
      {
        dish: { it: 'Num Banh Chok (Noodles Khmer della colazione)', en: 'Num Banh Chok (Khmer Noodles)' },
        description: {
          it: 'Tagliolini di riso fermentati conditi con curry verde leggero di pesce, fiori di banano, menta e germogli croccanti.',
          en: 'Fresh rice noodles ladled with fragrant green fish curry, banana blossom, mint, and crunchy greens.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Mercato mattutino di Psar Chas o bancarelle lungo il fiume',
          en: 'Psar Chas morning market or riverside breakfast stalls',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Il popolo Khmer accoglie i visitatori con straordinaria dolcezza e dignità, unendo la devozione buddista Theravada a una scena artistica e artigianale contemporanea in piena rinascita.',
        en: 'Cambodian hospitality shines with warmth and quiet grace, blending Theravada Buddhist traditions with a vibrant revival of Khmer crafts, cuisine, and performing arts.',
      },
      customs: [
        {
          it: 'Nel Parco Archeologico di Angkor è severamente richiesto un abbigliamento rispettoso (spalle e ginocchia coperte; gli scialli leggeri spesso non bastano sulle torri superiori).',
          en: 'Wear proper temple attire covering shoulders and knees at Angkor—scarves draped over tank tops are often turned away at upper levels.',
        },
        {
          it: 'Sostieni le comunità locali acquistando artigianato certificato (come Artisans Angkor) invece di dare denaro ai bambini che vendono souvenir.',
          en: 'Support local families via ethical craft workshops like Artisans Angkor rather than buying from or giving money to child vendors.',
        },
        {
          it: 'Circolano sia i riel cambogiani sia i dollari USA: assicurati che le banconote in dollari siano integre e senza strappi.',
          en: 'Both Cambodian riel and US dollars circulate widely—carry clean, untorn USD bills or pay in local riel for small purchases.',
        },
      ],
      phrase: {
        local: 'សួស្តី / អរគុណ',
        pronunciation: 'Sua-sdèi / Or-kun',
        meaning: { it: 'Ciao / Grazie', en: 'Hello / Thank you' },
      },
      localCurrency: 'KHR (៛) & USD ($)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Banteay Srei: raffinato tempio in arenaria rosa a 35 km, celebre per le sculture più minute e dettagliate di tutta Angkor.',
          en: 'Banteay Srei: an exquisite pink-sandstone temple 35 km north prized for the finest intricate carvings in Angkor.',
        },
        {
          it: 'Kandal Village: elegante quartiere creativo con gallerie d’arte, torrefazioni indipendenti e boutique di design Khmer.',
          en: 'Kandal Village: a leafy creative quarter filled with Khmer design boutiques, art galleries, and specialty coffee shops.',
        },
        {
          it: 'Tempio di Ta Nei: piccolo santuario immerso nella foresta raggiungibile solo su sentieri sterrati, spesso completamente deserto.',
          en: 'Ta Nei Temple: a tucked-away jungle ruin along shaded dirt tracks where you can often wander in total solitude.',
        },
      ],
      dayTrips: [
        {
          it: 'Villaggi su palafitte del Lago Tonlé Sap (Kompong Phluk, 45 min): case sospese sull’acqua e foresta allagata in barca.',
          en: 'Tonlé Sap Stilted Villages (Kompong Phluk, 45 min): towering stilted homes and flooded mangrove forests by wooden boat.',
        },
        {
          it: 'Phnom Kulen (1h30): la montagna sacra dov’è nato l’Impero Khmer, con cascate balneabili e il Fiume dei Mille Linga.',
          en: 'Phnom Kulen (1h30): the sacred birthplace of the Khmer Empire with jungle waterfalls and riverbed carvings.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista il pass Angkor da 3 giorni (~58 € totali, utilizzabili nell’arco di 10 giorni): molto più conveniente di più biglietti giornalieri.',
          en: 'Buy the 3-day Angkor Pass (~€58 total, valid over 10 days) rather than stacking single-day passes.',
        },
        {
          it: 'Usa l’app PassApp o Grab per prenotare tuk-tuk a tariffe locali oneste in città (~1-2 € a corsa), oppure noleggia una bici per il circuito breve.',
          en: 'Use PassApp or Grab for honest €1–2 tuk-tuk rides in town, or rent a bicycle for the flat Small Circuit.',
        },
        {
          it: 'Il pass acquistato dopo le 16:45 vale anche per vedere il tramonto quella sera stessa senza bruciare un giorno intero.',
          en: 'Buying your Angkor pass after 4:45 PM grants free sunset entry that same evening without using one of your paid days.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni sono perfetti: due giorni dedicati ai circuiti Piccolo e Grande di Angkor (con pause piscina nelle ore calde) e un giorno per Banteay Srei o Tonlé Sap.',
        en: 'Three days are ideal: two days split across Angkor’s Small and Grand Circuits (with midday pool breaks) plus a day for Banteay Srei or Tonlé Sap.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Siem Reap',
        url: 'https://www.budgetyourtrip.com/cambodia/siem-reap',
        type: 'budget',
        note: {
          it: 'Media giornaliera $33 budget / $93 comfort / $293 lusso',
          en: 'Daily travel averages: $33 budget / $93 mid-range / $293 luxury',
        },
      },
      {
        name: 'Numbeo — Siem Reap',
        url: 'https://www.numbeo.com/cost-of-living/in/Siem-Reap',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di ristorazione, tuk-tuk e servizi',
          en: 'Local restaurant, tuk-tuk, and living cost indices',
        },
      },
      {
        name: 'Angkor Enterprise',
        url: 'https://www.angkorenterprise.gov.kh/',
        type: 'official',
        note: {
          it: 'Portale ufficiale per i pass del Parco Archeologico di Angkor',
          en: 'Official ticketing portal for the Angkor Archaeological Park',
        },
      },
    ],
  },
  {
    id: 'osaka',
    name: { it: 'Osaka', en: 'Osaka' },
    country: { it: 'Giappone', en: 'Japan' },
    countryIsoA3: 'JPN',
    continent: 'asia',
    zoneId: 'east-asia',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 34.6937, lng: 135.5023 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'Primavera per i ciliegi nei giardini del Castello di Osaka e autunno per temperature miti e serate limpide lungo i canali.',
      en: 'Spring brings cherry blossoms around Osaka Castle, while autumn offers crisp evenings ideal for street-food strolls.',
    },
    vibes: ['food', 'nightlife', 'culture', 'architecture'],
    tagline: {
      it: 'La “cucina del Giappone” tra canali al neon, street food leggendario e calore del Kansai.',
      en: '“Japan’s Kitchen” of neon-lit canals, sizzling street food, and unmistakable Kansai warmth.',
    },
    overview: {
      it: 'Estroversa, ironica e golosa, Osaka è l’anima più esuberante del Giappone. Celebre per il motto kuidaore (“mangiare fino allo sfinimento”), conquista con i vicoli fumanti di Dotonbori e Shinsekai, un maestoso castello feudale e una base logisticamente impeccabile per esplorare l’intero Kansai.',
      en: 'Warm, witty, and unapologetically food-obsessed, Osaka is Japan’s most exuberant metropolis. Living by the motto kuidaore (“eat till you drop”), it pairs glowing Dotonbori canals and retro Shinsekai alleys with feudal heritage and effortless rail links across Kansai.',
    },
    accentColor: '#f97316',
    dailyCostsEur: {
      budget: {
        accommodation: 15,
        food: 12,
        transport: 5,
        activities: 5,
        extras: 2,
      },
      comfort: {
        accommodation: 46,
        food: 24,
        transport: 8,
        activities: 10,
        extras: 6,
      },
      luxury: {
        accommodation: 112,
        food: 50,
        transport: 14,
        activities: 19,
        extras: 13,
      },
    },
    mustVisit: [
      {
        name: { it: 'Dotonbori e Vicolo Hozenji Yokocho', en: 'Dotonbori & Hozenji Yokocho' },
        description: {
          it: 'Il canale iconico delle insegne giganti al neon (tra cui il Glico Running Man) a pochi passi dal vicolo lastricato e muschioso del tempio Hozenji.',
          en: 'The iconic neon canal of giant mechanical signs and the Glico Running Man, tucked steps from lantern-lit, moss-draped Hozenji Alley.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Street Food & Neon', en: 'Street Food & Nightlife' },
      },
      {
        name: { it: 'Castello di Osaka e Parco Nishinomaru', en: 'Osaka Castle & Nishinomaru Park' },
        description: {
          it: 'Imponente fortezza del XVI secolo circondata da fossati monumentali e da un vasto parco celebre per ciliegi e prugni.',
          en: 'Monumental 16th-century castle framed by stone moats and sprawling parkland celebrated for spring blossoms.',
        },
        durationHours: 2.5,
        estimatedCostEur: 4,
        category: { it: 'Storia & Parco', en: 'History & Park' },
      },
      {
        name: { it: 'Shinsekai e Torre Tsutenkaku', en: 'Shinsekai & Tsutenkaku Tower' },
        description: {
          it: 'Quartiere retrò dall’estetica anni ’50 progettato originariamente ispirandosi a Parigi e Coney Island, tempio degli spiedini kushikatsu.',
          en: 'A nostalgic Showa-era entertainment quarter crowned by Tsutenkaku Tower and lined with lively kushikatsu taverns.',
        },
        durationHours: 2.5,
        estimatedCostEur: 6,
        category: { it: 'Quartiere Retrò', en: 'Retro District' },
      },
      {
        name: { it: 'Mercato Kuromon e Umeda Sky Building', en: 'Kuromon Market & Umeda Sky Building' },
        description: {
          it: 'Storico mercato coperto di frutti di mare e specialità locali, seguito dall’osservatorio sospeso del grattacielo futuristico di Umeda.',
          en: 'Bustling covered seafood and produce market paired with the open-air Floating Garden Observatory above Umeda.',
        },
        durationHours: 3,
        estimatedCostEur: 12,
        category: { it: 'Mercato & Panorama', en: 'Market & Skyline' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Takoyaki', en: 'Takoyaki' },
        description: {
          it: 'Sfere dorate di pastella ripiene di polpo tenero, zenzero sottaceto e cipollotto, completate con salsa dolce, maionese e fiocchi di bonito.',
          en: 'Piping-hot savory batter spheres filled with tender octopus, topped with tangy sauce, mayo, and dancing bonito flakes.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Wanaka o Kukuru intorno a Dotonbori e Namba',
          en: 'Wanaka or Kukuru stalls around Dotonbori and Namba',
        },
      },
      {
        dish: { it: 'Okonomiyaki alla maniera di Osaka', en: 'Osaka-Style Okonomiyaki' },
        description: {
          it: 'Saporita frittella grigliata sulla piastra teppan con cavolo, maiale o gamberi, croccante fuori e soffice dentro.',
          en: 'Hearty cabbage-and-pork savory pancake griddled tabletop until crisp outside and pillowy inside.',
        },
        avgPriceEur: 10,
        whereToTry: {
          it: 'Mizuno a Dotonbori o Ajinoya vicino a Namba',
          en: 'Mizuno in Dotonbori or beloved Ajinoya near Namba',
        },
      },
      {
        dish: { it: 'Kushikatsu', en: 'Kushikatsu' },
        description: {
          it: 'Spiedini impanati e fritti al momento di carne, radice di loto e verdure, da intingere rigorosamente una sola volta nella salsa comune.',
          en: 'Crisp panko-breaded skewers of meat, lotus root, and vegetables dipped—strictly once—into tangy communal sauce.',
        },
        avgPriceEur: 12,
        whereToTry: {
          it: 'Daruma o piccoli banconi storici di Shinsekai',
          en: 'Daruma or classic standing counters in Shinsekai',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Osaka è celebre in tutto il Giappone per la sua indole aperta, il senso dell’umorismo (patria della commedia manzai) e un’ospitalità diretta che fa sentire subito a casa i viaggiatori.',
        en: 'Across Japan, Osaka is famed for its outgoing personality, quick-witted humor (birthplace of manzai comedy), and down-to-earth warmth toward visitors.',
      },
      customs: [
        {
          it: 'Sulle scale mobili a Osaka si sta sul lato destro (a differenza di Tokyo dove si sta a sinistra).',
          en: 'Stand on the right side of escalators in Osaka—the exact opposite of Tokyo’s left-side habit.',
        },
        {
          it: 'Nei locali di kushikatsu vale la regola d’oro “niente doppio tuffo”: non reimmergere mai lo spiedino già morso nella salsa condivisa.',
          en: 'At kushikatsu bars, obey the golden rule of “no double-dipping” into the shared sauce tray.',
        },
        {
          it: 'Al bancone di piccoli izakaya e takoyaki-ya è normale scambiare due chiacchiere amichevoli con cuochi e vicini di posto.',
          en: 'Chatting warmly with chefs and neighboring diners at small izakaya counters is a cherished part of Osaka nightlife.',
        },
      ],
      phrase: {
        local: 'おおきに / めっちゃ美味しい！',
        pronunciation: 'Ōkini / Metcha oishii!',
        meaning: { it: 'Grazie / Buonissimo! (dialetto di Osaka)', en: 'Thank you / Super delicious! (Osaka dialect)' },
      },
      localCurrency: 'JPY (¥)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Nakazakicho: tranquillo labirinto di vicoli prebellici con case in legno trasformate in caffetterie vintage e boutique artigianali.',
          en: 'Nakazakicho: a quiet pre-war pocket of narrow wooden alleys reinvented as indie cafés and vintage studios.',
        },
        {
          it: 'Tenjinbashisuji Shopping Street: la galleria commerciale coperta più lunga del Giappone (2,6 km), autentica e amata dai residenti.',
          en: 'Tenjinbashisuji Shopping Street: Japan’s longest covered arcade (2.6 km), brimming with local snacks and everyday life.',
        },
        {
          it: 'Santuario Sumiyoshi Taisha: uno dei santuari shintoisti più antichi del Paese, celebre per l’elegante ponte rosso ad arco Sorihashi.',
          en: 'Sumiyoshi Taisha: one of Japan’s oldest Shinto shrines, framed by an iconic vermilion arched drum bridge.',
        },
      ],
      dayTrips: [
        {
          it: 'Castello di Himeji (1h di treno): il “Castello dell’Airone Bianco”, il più spettacolare castello feudale originale del Giappone.',
          en: 'Himeji Castle (1h by train): Japan’s finest surviving original feudal fortress, gleaming white above formal gardens.',
        },
        {
          it: 'Monte Koya / Koyasan (2h): sacro villaggio montano di templi buddisti Shingon e il mistico cimitero di cedri giganti Okunoin.',
          en: 'Mount Koya / Koyasan (2h): sacred mountaintop monastic town with lantern-lit cedar trails through Okunoin.',
        },
      ],
      savingTips: [
        {
          it: 'Usa l’Osaka Amazing Pass da 1 o 2 giorni se prevedi di combinare metro illimitata, crociera sul canale e Umeda Sky Building.',
          en: 'Grab a 1- or 2-day Osaka Amazing Pass if combining unlimited subway rides with cruises and observation decks.',
        },
        {
          it: 'Cerca i locali tachinomi (bar in piedi) nei sotterranei di Umeda (Osaka Ekimae Building) per piatti e birre a 2-4 €.',
          en: 'Explore basement standing bars (tachinomi) inside the Osaka Ekimae Buildings in Umeda for €2–4 plates and drinks.',
        },
        {
          it: 'Alloggiare a Osaka costa spesso il 25-35% meno che a Kyoto, pur distando solo 30 minuti di treno regionale.',
          en: 'Using Osaka as a Kansai base often saves 25–35% on hotels compared to Kyoto, just 30 minutes away by local rail.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni catturano l’anima culinaria e i quartieri di Osaka (Namba, Umeda, Shinsekai) lasciando spazio per Himeji o Nara.',
        en: 'Three days cover Osaka’s food districts, castle, and retro alleys with time left for Himeji or Nara.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Osaka',
        url: 'https://www.budgetyourtrip.com/japan/osaka',
        type: 'budget',
        note: {
          it: 'Media giornaliera $43 budget / $102 comfort / $227 lusso',
          en: 'Daily travel averages: $43 budget / $102 mid-range / $227 luxury',
        },
      },
      {
        name: 'Numbeo — Osaka',
        url: 'https://www.numbeo.com/cost-of-living/in/Osaka',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione, street food e metropolitana',
          en: 'Local dining, street food, and subway cost indices',
        },
      },
      {
        name: 'Osaka Info',
        url: 'https://osaka-info.jp/en/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale dell’Osaka Convention & Tourism Bureau',
          en: 'Official Osaka Convention & Tourism Bureau guide',
        },
      },
    ],
  },
  {
    id: 'hong-kong',
    name: { it: 'Hong Kong', en: 'Hong Kong' },
    country: { it: 'Hong Kong (Cina)', en: 'Hong Kong (China)' },
    countryIsoA3: 'CHN',
    continent: 'asia',
    zoneId: 'east-asia',
    isCapital: false,
    prominence: 'major',
    coordinates: { lat: 22.3193, lng: 114.1694 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [10, 11, 12, 3, 4],
    bestSeasonNote: {
      it: 'Da ottobre a dicembre il clima è secco, mite e limpido: visibilità perfetta da Victoria Peak e sentieri di montagna ideali.',
      en: 'October to December delivers dry, crisp weather with clear skyline visibility from Victoria Peak and prime hiking conditions.',
    },
    vibes: ['architecture', 'food', 'nature', 'nightlife'],
    tagline: {
      it: 'Grattacieli vertiginosi sul Victoria Harbour, dim sum fumanti e isole verdi a mezz’ora dal centro.',
      en: 'Dramatic Victoria Harbour skylines, steaming dim sum halls, and emerald islands minutes from downtown.',
    },
    overview: {
      it: 'Poche metropoli al mondo vantano una scenografia così cinematografica: foreste di grattacieli incastrate tra picchi subtropicali e uno stretto percorso da storici traghetti verdi e bianchi. A Hong Kong si passa in 20 minuti dai templi profumati d’incenso di Sheung Wan ai sentieri costieri sul Mar Cinese Meridionale.',
      en: 'Few cities match Hong Kong’s sheer cinematic drama: sheer glass towers rising straight from Victoria Harbour beneath lush jungle peaks. Within 20 minutes, you can move from incense-swirled temples and classic dim sum parlors to breezy coastal mountain trails.',
    },
    accentColor: '#e11d48',
    dailyCostsEur: {
      budget: {
        accommodation: 36,
        food: 16,
        transport: 6,
        activities: 9,
        extras: 5,
      },
      comfort: {
        accommodation: 102,
        food: 36,
        transport: 10,
        activities: 19,
        extras: 11,
      },
      luxury: {
        accommodation: 270,
        food: 86,
        transport: 22,
        activities: 38,
        extras: 25,
      },
    },
    mustVisit: [
      {
        name: { it: 'Victoria Peak e Sentiero Lugard Road', en: 'Victoria Peak & Lugard Road Loop' },
        description: {
          it: 'Salita con lo storico Peak Tram (o bus 15) seguita dalla passeggiata pianeggiante alberata con il panorama più iconico dello skyline.',
          en: 'Ascend via the heritage Peak Tram (or Bus 15) and walk shaded Lugard Road for sweeping harbor views.',
        },
        durationHours: 2.5,
        estimatedCostEur: 12,
        category: { it: 'Panorama & Icona', en: 'Skyline & Landmark' },
      },
      {
        name: { it: 'Star Ferry e Lungomare di Tsim Sha Tsui', en: 'Star Ferry & Tsim Sha Tsui Promenade' },
        description: {
          it: 'Traversata di dieci minuti sul traghetto ottocentesco tra Hong Kong Island e Kowloon per ammirare lo skyline illuminato la sera.',
          en: 'Ten-minute crossing aboard the historic green-and-white ferry linking Kowloon and Central beneath the glowing skyline.',
        },
        durationHours: 2,
        estimatedCostEur: 1,
        category: { it: 'Esperienza & Porto', en: 'Harbor & Heritage' },
      },
      {
        name: { it: 'Tempio Man Mo, Central e Quartiere Sheung Wan', en: 'Man Mo Temple, Central & Sheung Wan' },
        description: {
          it: 'Spirali giganti d’incenso in un tempio del 1847, le scale mobili coperte più lunghe al mondo e il polo culturale Tai Kwun.',
          en: 'Towering incense coils inside an 1847 temple, the Mid-Levels Escalator, antique lanes, and restored Tai Kwun.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Cultura & Storia', en: 'Culture & Heritage' },
      },
      {
        name: { it: 'Museo M+ e West Kowloon Cultural District', en: 'M+ Museum & West Kowloon Cultural District' },
        description: {
          it: 'Uno dei musei di cultura visiva contemporanea più spettacolari dell’Asia, affacciato su un grande parco sul mare al tramonto.',
          en: 'Asia’s landmark museum of contemporary visual culture set along a breezy harborfront art park.',
        },
        durationHours: 3,
        estimatedCostEur: 15,
        category: { it: 'Arte & Architettura', en: 'Art & Architecture' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Dim Sum e Yum Cha', en: 'Traditional Dim Sum & Yum Cha' },
        description: {
          it: 'Cestini di bambù colmi di har gow ai gamberi, siu mai e char siu bao serviti caldissimi con tè pu-erh o gelsomino.',
          en: 'Steaming bamboo baskets of shrimp har gow, pork siu mai, and barbecue buns paired with fragrant Chinese tea.',
        },
        avgPriceEur: 11,
        whereToTry: {
          it: 'Lin Heung Lau, Tim Ho Wan o One Dim Sum a Prince Edward',
          en: 'Lin Heung Lau, Tim Ho Wan, or One Dim Sum in Prince Edward',
        },
      },
      {
        dish: { it: 'Roast Goose e Char Siu (Arrosti Cantonesi)', en: 'Cantonese Roast Goose & Char Siu' },
        description: {
          it: 'Oca arrosto dalla pelle laccata croccantissima e maiale glassato al miele serviti su riso o tagliolini all’uovo.',
          en: 'Crisp lacquered roast goose and honey-glazed barbecued pork served over steamed rice or springy egg noodles.',
        },
        avgPriceEur: 9,
        whereToTry: {
          it: 'Yat Lok a Central o Kam’s Roast Goose a Wan Chai',
          en: 'Yat Lok in Central or Kam’s Roast Goose in Wan Chai',
        },
      },
      {
        dish: { it: 'Cha Chaan Teng (Milk Tea, Pineapple Bun & Egg Tart)', en: 'Cha Chaan Teng Classics (Milk Tea & Egg Tart)' },
        description: {
          it: 'Le tipiche tavole calde locali: tè nero cremoso setoso, panino dolce croccante con burro freddo e pasticcini caldi alla crema.',
          en: 'Iconic Hong Kong diners serving silky stockings-brewed milk tea, warm crusted pineapple buns, and flaky egg tarts.',
        },
        avgPriceEur: 6,
        whereToTry: {
          it: 'Lan Fong Yuen a Central, Australia Dairy Company o Bakehouse',
          en: 'Lan Fong Yuen in Central, Australia Dairy Company, or Bakehouse',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Hong Kong fonde radici cantonesi millenarie, spirito marittimo internazionale ed efficienza fulminea. Nonostante la densità record, quasi il 70% del territorio è costituito da montagne, parchi naturali e isole.',
        en: 'Hong Kong blends deep Cantonese traditions, maritime cosmopolitanism, and lightning-fast urban efficiency—yet surprisingly, nearly 70% of its territory is lush mountains, country parks, and islands.',
      },
      customs: [
        {
          it: 'Nei ristoranti dim sum tradizionali è d’uso risciacquare tazze e bacchette col primo giro di tè caldo versato in una ciotola apposita.',
          en: 'At traditional dim sum halls, locals rinse bowls and chopsticks with the first pour of hot tea into a communal basin.',
        },
        {
          it: 'Nelle tavole calde popolari (cha chaan teng) il ritmo è rapidissimo e spesso si condivide il tavolo con altri clienti: decidi prima di chiamare il cameriere.',
          en: 'Fast-paced cha chaan teng often seat strangers together—know your order promptly and enjoy the brisk energy.',
        },
        {
          it: 'Batte leggermente due dita sul tavolo quando qualcuno ti versa il tè: è il gesto cantonese silenzioso per dire “grazie”.',
          en: 'Tap two fingers lightly on the table when someone pours your tea—a classic Cantonese gesture of thanks.',
        },
      ],
      phrase: {
        local: '唔該 / 多謝',
        pronunciation: 'M̀h gōi / Dō jeh',
        meaning: { it: 'Grazie (per un servizio) / Grazie (per un dono) in cantonese', en: 'Thank you (for service) / Thank you (for a gift) in Cantonese' },
      },
      localCurrency: 'HKD (HK$)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Sentiero Dragon’s Back: spettacolare cresta panoramica sopra le spiagge di Shek O, raggiungibile in 35 minuti di metro e bus.',
          en: 'Dragon’s Back Trail: a breezy coastal ridge hike overlooking emerald coves and Shek O Beach, just 35 minutes from Central.',
        },
        {
          it: 'Monastero di Chi Lin e Giardino Nan Lian: oasi zen in legno di cipresso costruita senza chiodi ai piedi di grattacieli imponenti.',
          en: 'Chi Lin Nunnery & Nan Lian Garden: a nail-free Tang-style cypress sanctuary framed dramatically by residential towers.',
        },
        {
          it: 'Tram storico “Ding Ding” a due piani: attraversa tutta Hong Kong Island dal piano superiore per pochi centesimi.',
          en: 'Historic “Ding Ding” Double-Decker Tram: ride the upper deck front seat across Hong Kong Island for mere cents.',
        },
      ],
      dayTrips: [
        {
          it: 'Isola di Lantau, Grande Buddha Tian Tan e Tai O (1h): funivia panoramica Ngong Ping 360 e villaggio di pescatori su palafitte.',
          en: 'Lantau Island, Tian Tan Buddha & Tai O (1h): glass-floor Ngong Ping cable car and historic stilt fishing village.',
        },
        {
          it: 'Isola di Lamma o Cheung Chau (30-45 min di traghetto): isole senz’auto tra sentieri sul mare, spiagge e ristoranti di pesce.',
          en: 'Lamma or Cheung Chau Island (30–45 min ferry): car-free islands with coastal trails, coves, and waterfront seafood.',
        },
      ],
      savingTips: [
        {
          it: 'Carica una carta Octopus (o Octopus su Apple Wallet): copre MTR, tram, traghetti, bus e convenience store senza costi extra.',
          en: 'Get an Octopus card (or mobile Octopus)—it seamlessly handles MTR, trams, ferries, buses, and quick bites.',
        },
        {
          it: 'Scegli Star Ferry (~0,60 €), tram a due piani (~0,40 €) e sentieri panoramici gratuiti al posto dei costosi tour turistici.',
          en: 'Ride the Star Ferry (~€0.60), Ding Ding trams (~€0.40), and free mountain trails instead of pricey tourist passes.',
        },
        {
          it: 'Prenota hotel o guesthouse a Kowloon (Yau Ma Tei, Jordan, Mong Kok) o North Point per risparmiare notevolmente rispetto a Central.',
          en: 'Stay in Kowloon (Jordan, Yau Ma Tei) or North Point for much sharper hotel rates than Central or Causeway Bay.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni permettono di vivere Hong Kong Island, Kowloon, il sentiero Dragon’s Back e un’intera giornata tra Lantau o le isole esterne.',
        en: 'Four days neatly cover Hong Kong Island, Kowloon’s markets, Dragon’s Back, and a full day on Lantau or an outlying island.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Hong Kong',
        url: 'https://www.budgetyourtrip.com/hong-kong/hong-kong',
        type: 'budget',
        note: {
          it: 'Media giornaliera $78 budget / $194 comfort / $481 lusso',
          en: 'Daily travel averages: $78 budget / $194 mid-range / $481 luxury',
        },
      },
      {
        name: 'Numbeo — Hong Kong',
        url: 'https://www.numbeo.com/cost-of-living/in/Hong-Kong',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione, MTR e alloggi urbani',
          en: 'Local dining, MTR, and urban living cost indices',
        },
      },
      {
        name: 'Discover Hong Kong',
        url: 'https://www.discoverhongkong.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale dell’Hong Kong Tourism Board',
          en: 'Official Hong Kong Tourism Board portal',
        },
      },
    ],
  },
  {
    id: 'chiang-mai',
    name: { it: 'Chiang Mai', en: 'Chiang Mai' },
    country: { it: 'Thailandia', en: 'Thailand' },
    countryIsoA3: 'THA',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 18.7883, lng: 98.9853 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [11, 12, 1, 2],
    bestSeasonNote: {
      it: 'Da novembre a gennaio il clima è fresco e limpido (con il magico festival delle lanterne Yi Peng a novembre); evita marzo-aprile per la stagione dei fumi.',
      en: 'November to January offers cool, clear air and November’s Yi Peng lantern festival; avoid smoky burning season in March–April.',
    },
    vibes: ['culture', 'nature', 'food', 'adventure'],
    tagline: {
      it: 'La rosa del Nord Thailandia tra templi Lanna centenari, mercati notturni e montagne nebbiose.',
      en: 'Northern Thailand’s Rose of the North: centuries-old Lanna temples, craft markets, and misty hills.',
    },
    overview: {
      it: 'Racchiusa da un antico fossato quadrato ai piedi del monte Doi Suthep, Chiang Mai è il contraltare sereno e creativo di Bangkok. Con oltre 300 templi in teak e oro, torrefazioni artigianali di caffè coltivato sulle colline del Nord, scuole di cucina e santuari etici di elefanti, conquista a un costo giornaliero straordinariamente accessibile.',
      en: 'Framed by a historic square moat beneath forested Doi Suthep, Chiang Mai is Bangkok’s tranquil, creative counterpart. With over 300 gilded Lanna temples, highland specialty coffee shops, cooking schools, and mountain retreats, it delivers immense richness at remarkably gentle prices.',
    },
    accentColor: '#d97706',
    dailyCostsEur: {
      budget: {
        accommodation: 6,
        food: 6,
        transport: 2,
        activities: 3,
        extras: 2,
      },
      comfort: {
        accommodation: 22,
        food: 12,
        transport: 5,
        activities: 9,
        extras: 4,
      },
      luxury: {
        accommodation: 84,
        food: 32,
        transport: 11,
        activities: 17,
        extras: 10,
      },
    },
    mustVisit: [
      {
        name: { it: 'Wat Phra That Doi Suthep', en: 'Wat Phra That Doi Suthep' },
        description: {
          it: 'Santuario dorato veneratissimo in cima alla montagna, raggiungibile salendo 306 gradini affiancati da draghi naga con vista su tutta la valle.',
          en: 'Revered gilded mountaintop temple reached via a 306-step naga-lined staircase overlooking the entire Chiang Mai valley.',
        },
        durationHours: 3,
        estimatedCostEur: 2,
        category: { it: 'Tempio & Panorama', en: 'Temple & Mountain View' },
      },
      {
        name: { it: 'Città Vecchia: Wat Chedi Luang e Wat Phra Singh', en: 'Old City: Wat Chedi Luang & Wat Phra Singh' },
        description: {
          it: 'Il maestoso stupa in mattoni del XIV secolo e il più elegante tempio in stile Lanna della città, collegati da vicoli tranquilli.',
          en: 'A monumental 14th-century brick chedi paired with Chiang Mai’s finest classic Lanna temple within the moated Old City.',
        },
        durationHours: 3,
        estimatedCostEur: 3,
        category: { it: 'Patrimonio Lanna', en: 'Lanna Heritage' },
      },
      {
        name: { it: 'Sunday Walking Street e Mercati Notturni', en: 'Sunday Walking Street & Night Markets' },
        description: {
          it: 'Ratchadamnoen Road si trasforma in un lungo mercato pedonale di artigianato del Nord, musica acustica e street food profumato.',
          en: 'Ratchadamnoen Road transforms into a vibrant car-free showcase of northern crafts, live music, and fragrant street eats.',
        },
        durationHours: 2.5,
        estimatedCostEur: 5,
        category: { it: 'Mercato & Artigianato', en: 'Market & Crafts' },
      },
      {
        name: { it: 'Sentiero dei Monaci (Monk’s Trail) verso Wat Pha Lat', en: 'Monk’s Trail Hike to Wat Pha Lat' },
        description: {
          it: 'Camminata di 45 minuti nella giungla fino a un suggestivo monastero nascosto tra cascate, statue muschiose e silenzio assoluto.',
          en: 'A shaded 45-minute jungle trail leading to a serene mossy forest monastery nestled beside cascading streams.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Natura & Spiritualità', en: 'Jungle Hike & Temple' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Khao Soi', en: 'Khao Soi' },
        description: {
          it: 'Il re indiscusso del Nord: zuppa cremosa di curry al cocco con tagliolini all’uovo morbidi e croccanti, pollo o manzo, lime e scalogni.',
          en: 'Northern Thailand’s iconic coconut-curry egg noodle soup crowned with crispy fried noodles, pickled mustard greens, and lime.',
        },
        avgPriceEur: 2.5,
        whereToTry: {
          it: 'Khao Soi Khun Yai, Khao Soi Mae Sai o Khao Soi Lung Prakit',
          en: 'Khao Soi Khun Yai, Khao Soi Mae Sai, or Khao Soi Lung Prakit',
        },
      },
      {
        dish: { it: 'Sai Oua e Nam Prik Ong (Specialità Lanna)', en: 'Sai Oua & Northern Lanna Platter' },
        description: {
          it: 'Salsiccia del Nord profumata di citronella, galanga e foglie di lime accompagnata da riso glutinoso e salse di pomodoro e peperoncino.',
          en: 'Herb-packed northern grilled sausage infused with lemongrass and kaffir lime, served with sticky rice and chili dips.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Huen Phen nella Città Vecchia o Tong Tem Toh a Nimman',
          en: 'Huen Phen in the Old City or Tong Tem Toh in Nimman',
        },
      },
      {
        dish: { it: 'Caffè Specialty delle Colline del Nord', en: 'Northern Highland Specialty Coffee' },
        description: {
          it: 'Arabica coltivata in quota dalle comunità montane di Chiang Mai e Chiang Rai, tostata artigianalmente in decine di caffetterie di design.',
          en: 'Single-origin highland Arabica grown in surrounding mountains and roasted in Chiang Mai’s renowned indie coffee bars.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Akha Ama Phrasingh, Ristr8to o Graph Coffee Co.',
          en: 'Akha Ama Phrasingh, Ristr8to, or Graph Coffee Co.',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Antica capitale del Regno Lanna, Chiang Mai conserva un’identità distinta per lingua, architettura in legno e ritmo di vita contemplativo. Molti templi offrono incontri aperti (“Monk Chat”) per conoscere il buddismo Theravada.',
        en: 'Former seat of the Lanna Kingdom, Chiang Mai retains a distinct gentle pace, carved-teak heritage, and warm community life—many temples even host informal “Monk Chat” sessions.',
      },
      customs: [
        {
          it: 'Scegli esclusivamente santuari etici di osservazione per gli elefanti (come Elephant Nature Park): evita cavalcate, spettacoli o bagni forzati.',
          en: 'Visit only truly ethical observation-only elephant sanctuaries (such as Elephant Nature Park); avoid riding or bathing camps.',
        },
        {
          it: 'Nei templi indossa abiti che coprano spalle e ginocchia e non scavalcare mai le soglie in legno degli ingressi.',
          en: 'Cover shoulders and knees inside temples and step over—never on—the raised wooden doorways.',
        },
        {
          it: 'Al mercato di sera contratta con gentilezza solo sull’artigianato; sui banchi di cibo i prezzi esposti sono fissi e già bassissimi.',
          en: 'Bargain politely on crafts at night markets, while food-stall prices are fixed and already very affordable.',
        },
      ],
      phrase: {
        local: 'ยินดีจ๊าดนัก / ลำแต๊ๆ',
        pronunciation: 'Yin-dee jàat nàk / Lam tàe-tàe',
        meaning: { it: 'Grazie mille / Delizioso! (dialetto Lanna del Nord)', en: 'Thank you very much / Delicious! (Northern Lanna dialect)' },
      },
      localCurrency: 'THB (฿)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Baan Kang Wat: delizioso villaggio di artisti e ceramisti immerso nel verde ai piedi di Doi Suthep, con botteghe e caffè tranquilli.',
          en: 'Baan Kang Wat: a leafy open-air artists’ village beneath Doi Suthep filled with pottery studios, indie shops, and cafés.',
        },
        {
          it: 'Wat Umong: antico tempio del XIV secolo costruito tra tunnel sotterranei scavati nella foresta e uno stagno tranquillo.',
          en: 'Wat Umong: a peaceful 14th-century forest monastery featuring mossy underground meditation tunnels.',
        },
        {
          it: 'Quartiere Nimmanhaemin (Nimman): polo creativo di gallerie, micro-torrefazioni e cucine contemporanee del Nord.',
          en: 'Nimmanhaemin (Nimman): Chiang Mai’s contemporary hub of design boutiques, specialty roasters, and creative dining.',
        },
      ],
      dayTrips: [
        {
          it: 'Parco Nazionale Doi Inthanon (1h45): la vetta più alta della Thailandia tra foreste nebulari, pagode reali e cascate spettacolari.',
          en: 'Doi Inthanon National Park (1h45): Thailand’s highest peak with cloud-forest boardwalks, twin royal pagodas, and waterfalls.',
        },
        {
          it: 'Cascate Appiccicose di Bua Thong (1h): cascate calcaree ruvide e antiscivolo su cui si può risalire a piedi nudi nell’acqua fresca.',
          en: 'Bua Thong Sticky Waterfalls (1h): mineral-rich limestone cascades you can literally climb barefoot against the flowing water.',
        },
      ],
      savingTips: [
        {
          it: 'Spostati in città con i songthaew rossi condivisi (~0,80 € a corsa) o con Grab/Bolt a tariffe locali minime.',
          en: 'Hop on shared red songthaew trucks (~€0.80) or use Grab/Bolt for quick, transparent rides around town.',
        },
        {
          it: 'Cena ai mercati locali come Chang Phuak Gate Night Market (North Gate) per piatti eccezionali a 1,50-3 €.',
          en: 'Dine at local street-food hubs like Chang Phuak (North Gate) Night Market for standout dishes at €1.50–3.',
        },
        {
          it: 'Prenota un corso di cucina thailandese di mezza giornata con visita al mercato (~22-28 €): include 4-5 piatti preparati da te.',
          en: 'Join a half-day Thai cooking class with a market tour (~€22–28)—it’s a highlight experience and covers a massive feast.',
        },
      ],
      idealPaceNote: {
        it: 'Quattro giorni lasciano spazio per Città Vecchia, Doi Suthep, un corso di cucina o santuario etico e una gita a Doi Inthanon.',
        en: 'Four days smoothly combine Old City temples, Doi Suthep, a cooking class or sanctuary visit, and a Doi Inthanon trip.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Chiang Mai',
        url: 'https://www.budgetyourtrip.com/thailand/chiang-mai',
        type: 'budget',
        note: {
          it: 'Media giornaliera $21 budget / $57 comfort / $168 lusso',
          en: 'Daily travel averages: $21 budget / $57 mid-range / $168 luxury',
        },
      },
      {
        name: 'Numbeo — Chiang Mai',
        url: 'https://www.numbeo.com/cost-of-living/in/Chiang-Mai',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi locali di ristorazione, caffè e trasporti',
          en: 'Local dining, café, and transport cost indices',
        },
      },
      {
        name: 'Tourism Authority of Thailand — Chiang Mai',
        url: 'https://www.tourismthailand.org/Destinations/Provinces/Chiang-Mai/101',
        type: 'official',
        note: {
          it: 'Guida ufficiale dell’ente del turismo thailandese per Chiang Mai',
          en: 'Official Tourism Authority of Thailand guide to Chiang Mai',
        },
      },
    ],
  },
  {
    id: 'hoi-an',
    name: { it: 'Hoi An', en: 'Hoi An' },
    country: { it: 'Vietnam', en: 'Vietnam' },
    countryIsoA3: 'VNM',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 15.8801, lng: 108.3380 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [2, 3, 4, 5, 6],
    bestSeasonNote: {
      it: 'Da febbraio a maggio il clima è caldo, asciutto e soleggiato, ideale sia per il centro storico sia per le spiagge vicine; evita ottobre-novembre per piogge e piene.',
      en: 'February to May brings dry sunshine for cycling and beach days; avoid October–November when heavy rains can flood the riverfront.',
    },
    vibes: ['history', 'food', 'culture', 'beach'],
    tagline: {
      it: 'Antico porto della seta Patrimonio UNESCO illuminato ogni sera da migliaia di lanterne sul fiume.',
      en: 'A UNESCO-listed silk-trading port glowing nightly with thousands of silk lanterns by the river.',
    },
    overview: {
      it: 'Perfettamente conservata tra case mercantili giallo ocra, sale assembleari cinesi e ponti in legno, Hoi An è uno dei gioielli più romantici del Sud-est asiatico. Di giorno si pedala tra risaie verdissime fino alla spiaggia di An Bang, mentre al calar del sole la Città Antica pedonale si accende di lanterne riflettendosi sul fiume Thu Bon.',
      en: 'Preserved in ochre timber shophouses, ornate Chinese assembly halls, and riverfront walkways, Hoi An is one of Southeast Asia’s most atmospheric towns. Spend mornings cycling through emerald rice paddies to An Bang Beach, then return at dusk as glowing lanterns light up the car-free Ancient Town.',
    },
    accentColor: '#f59e0b',
    dailyCostsEur: {
      budget: {
        accommodation: 6,
        food: 5,
        transport: 2,
        activities: 3,
        extras: 2,
      },
      comfort: {
        accommodation: 21,
        food: 11,
        transport: 4,
        activities: 7,
        extras: 4,
      },
      luxury: {
        accommodation: 68,
        food: 27,
        transport: 9,
        activities: 13,
        extras: 8,
      },
    },
    mustVisit: [
      {
        name: { it: 'Città Antica e Ponte Coperto Giapponese', en: 'Ancient Town & Japanese Covered Bridge' },
        description: {
          it: 'Il simbolo del XVI secolo affacciato sul canale, insieme alle storiche case mercantili Tan Ky e Phung Hung e alla sala Fujian.',
          en: 'The iconic 16th-century timber bridge alongside Tan Ky Merchant House and the ornate Fujian Assembly Hall.',
        },
        durationHours: 3,
        estimatedCostEur: 5,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Lungofiume Thu Bon e Mercato delle Lanterne di Sera', en: 'Thu Bon Riverfront & Lantern Night Market' },
        description: {
          it: 'Al tramonto le vie pedonali si tingono d’oro e seta colorata tra botteghe artigiane, bancarelle e barchette illuminate.',
          en: 'Dusk transforms the pedestrian riverfront into a glowing tapestry of silk lanterns, craft stalls, and wooden sampans.',
        },
        durationHours: 2.5,
        estimatedCostEur: 4,
        category: { it: 'Atmosfera & Sera', en: 'Evening & Culture' },
      },
      {
        name: { it: 'Pedalata tra le Risaie fino a Tra Que e Spiaggia di An Bang', en: 'Rice-Paddy Bike Ride to Tra Que & An Bang Beach' },
        description: {
          it: 'Pianeggiante itinerario di 5 km tra orti biologici profumati di erbe aromatiche e bufali d’acqua fino alla lunga spiaggia sabbiosa.',
          en: 'A flat 5 km cycle past aromatic organic herb gardens and grazing water buffalo straight to breezy An Bang Beach.',
        },
        durationHours: 4,
        estimatedCostEur: 2,
        category: { it: 'Natura & Mare', en: 'Cycling & Beach' },
      },
      {
        name: { it: 'Mercato Centrale di Hoi An e Laboratorio di Lanterne', en: 'Hoi An Central Market & Lantern Workshop' },
        description: {
          it: 'Coloratissimo mercato alimentare sul fiume seguito da una lezione artigianale per costruire la propria lanterna pieghevole in seta.',
          en: 'Bustling riverside produce and food hall paired with a hands-on workshop crafting your own foldable silk lantern.',
        },
        durationHours: 2.5,
        estimatedCostEur: 12,
        category: { it: 'Artigianato & Mercato', en: 'Craft & Market' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Cao Lau', en: 'Cao Lau' },
        description: {
          it: 'Specialità esclusiva di Hoi An: spessi tagliolini preparati con acqua del pozzo locale Ba Le, maiale arrosto speziato, erbe e crostini croccanti.',
          en: 'Hoi An’s signature dish: chewy noodles made with local well water, five-spice roast pork, fresh herbs, and crispy crackers.',
        },
        avgPriceEur: 2,
        whereToTry: {
          it: 'Cao Lau Thanh, Morning Glory o il food court del Mercato Centrale',
          en: 'Cao Lau Thanh, Morning Glory, or the Central Market food hall',
        },
      },
      {
        dish: { it: 'White Rose Dumplings (Banh Bao Banh Vac)', en: 'White Rose Dumplings (Banh Bao Banh Vac)' },
        description: {
          it: 'Delicatissimi ravioli traslucidi di farina di riso a forma di petali di rosa ripieni di gamberi, scalogno fritto e salsa dolce-piccante.',
          en: 'Translucent rice-paper dumplings shaped like rose petals filled with spiced shrimp and topped with crispy shallots.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'White Rose Restaurant (la famiglia che rifornisce tutta la città)',
          en: 'White Rose Restaurant, the family kitchen supplying the whole town',
        },
      },
      {
        dish: { it: 'Banh Mi di Hoi An', en: 'Hoi An Banh Mi' },
        description: {
          it: 'Considerato tra i migliori panini del Vietnam: baguette leggerissima farcita con paté artigianale, maiale alla brace, sottaceti e salsa segreta.',
          en: 'Widely hailed among Vietnam’s finest sandwiches: airy crisp baguette layered with pâté, grilled pork, herbs, and rich sauce.',
        },
        avgPriceEur: 1.5,
        whereToTry: {
          it: 'Madam Khanh (The Banh Mi Queen) o Banh Mi Phuong',
          en: 'Madam Khanh (The Banh Mi Queen) or Banh Mi Phuong',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Tra il XV e il XIX secolo Hoi An fu un crocevia marittimo tra mercanti vietnamiti, cinesi, giapponesi ed europei. Questa eredità vive oggi nelle architetture ibride, nella cucina unica del Vietnam centrale e nella celebre tradizione sartoriale.',
        en: 'Between the 15th and 19th centuries, Hoi An linked Vietnamese, Chinese, Japanese, and European traders—an inheritance still vivid in its architecture, distinct cuisine, and renowned tailoring ateliers.',
      },
      customs: [
        {
          it: 'Il centro storico è chiuso a motorini e auto in fasce orarie giornaliere: goditelo a piedi e presta attenzione alle biciclette.',
          en: 'The Ancient Town restricts motorbikes during pedestrian hours—stroll freely while keeping an eye out for bicycles.',
        },
        {
          it: 'Per visitare i monumenti storici interni (sale assembleari, case antiche, musei) acquista il biglietto cumulativo ufficiale da 5 tagliandi.',
          en: 'Buy the official 5-coupon Old Town heritage ticket (~€5) to enter historic houses, assembly halls, and museums.',
        },
        {
          it: 'Se fai confezionare un abito su misura dai sarti locali, prevedi almeno 48 ore per due prove di rifinitura accurate.',
          en: 'If commissioning custom tailoring, allow at least 48 hours for two proper fittings rather than rushing overnight.',
        },
      ],
      phrase: {
        local: 'Xin chào / Ngon quá!',
        pronunciation: 'Sin ciao / Ngon quà!',
        meaning: { it: 'Ciao / È buonissimo!', en: 'Hello / So delicious!' },
      },
      localCurrency: 'VND (₫)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Città Antica alle 6:30 del mattino: vie ocra completamente deserte, luce dorata radente e caffè vietnamita con i residenti.',
          en: 'Ancient Town at 6:30 AM: completely empty golden-walled lanes, morning market buzz, and peaceful riverside coffee.',
        },
        {
          it: 'Isola di Cam Kim: attraversa il ponte in bici per scoprire villaggi di falegnami, tessitori di stuoie e sentieri senza turisti.',
          en: 'Cam Kim Island: bike across the river to quiet boatbuilding workshops, mat weavers, and traffic-free rural lanes.',
        },
        {
          it: 'Reaching Out Tea House: silenziosa sala da tè gestita da artigiani sordomuti dove si ordina con cubetti di legno incisi.',
          en: 'Reaching Out Tea House: a serene heritage teahouse run by hearing- and speech-impaired staff using wooden message blocks.',
        },
      ],
      dayTrips: [
        {
          it: 'Santuario di My Son (1h): suggestivo complesso di templi indù Cham in mattoni rossi immerso in una valle verde Patrimonio UNESCO.',
          en: 'My Son Sanctuary (1h): atmospheric UNESCO valley of moss-covered Cham Hindu brick ruins dating back to the 4th century.',
        },
        {
          it: 'Montagne di Marmo e Passo Hai Van (45 min–1h30): grotte buddiste panoramiche verso Da Nang e una delle strade costiere più belle del Vietnam.',
          en: 'Marble Mountains & Hai Van Pass (45m–1h30): Buddhist cave shrines near Da Nang and Vietnam’s most scenic coastal mountain road.',
        },
      ],
      savingTips: [
        {
          it: 'Quasi tutti gli hotel e homestay offrono biciclette gratuite (o a 1 €/giorno): non serve alcun taxi tra centro, risaie e mare.',
          en: 'Nearly every homestay offers free (or €1/day) bicycles—making rides between Old Town, paddies, and the beach virtually free.',
        },
        {
          it: 'Soggiorna in un boutique homestay tra le risaie di Cam Chau o Cam Thanh: piscina, colazione inclusa e quiete a 18-30 €.',
          en: 'Stay at a family homestay amid Cam Chau’s rice fields for pool access, breakfast, and serenity at €18–30/night.',
        },
        {
          it: 'Condividi un transfer privato o usa Grab dall’aeroporto di Da Nang (45 min, ~12-15 € a vettura) invece di pacchetti turistici.',
          en: 'Book a Grab or pre-arranged car from Da Nang Airport (45 min, ~€12–15 total) instead of marked-up hotel transfers.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni sono l’equilibrio perfetto tra Città Antica, pedalate in spiaggia, laboratorio di cucina o lanterne e una gita a My Son.',
        en: 'Three days balance lantern-lit evenings, rice-paddy cycling to An Bang Beach, workshops, and a half-day trip to My Son.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Hoi An',
        url: 'https://www.budgetyourtrip.com/vietnam/hoi-an',
        type: 'budget',
        note: {
          it: 'Media giornaliera $20 budget / $51 comfort / $136 lusso',
          en: 'Daily travel averages: $20 budget / $51 mid-range / $136 luxury',
        },
      },
      {
        name: 'Numbeo — Da Nang / Hoi An',
        url: 'https://www.numbeo.com/cost-of-living/in/Da-Nang',
        type: 'cost-of-living',
        note: {
          it: 'Benchmark locali del Vietnam centrale per pasti e trasporti',
          en: 'Central Vietnam local dining and transport cost benchmarks',
        },
      },
      {
        name: 'Vietnam Tourism — Hoi An',
        url: 'https://vietnam.travel/places-to-go/central-vietnam/hoi-an',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Vietnam per Hoi An',
          en: 'Official Vietnam Tourism guide to Hoi An',
        },
      },
    ],
  },
  {
    id: 'kuala-lumpur',
    name: { it: 'Kuala Lumpur', en: 'Kuala Lumpur' },
    country: { it: 'Malesia', en: 'Malaysia' },
    countryIsoA3: 'MYS',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 3.1390, lng: 101.6869 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [5, 6, 7, 8, 12, 1, 2],
    bestSeasonNote: {
      it: 'Visitabile tutto l’anno con clima equatoriale caldo; da maggio ad agosto e dicembre-febbraio i rovesci pomeridiani sono in genere più brevi.',
      en: 'Warm tropical weather year-round; May–August and December–February tend to see slightly drier afternoons.',
    },
    vibes: ['architecture', 'food', 'culture', 'nightlife'],
    tagline: {
      it: 'Torri gemelle scintillanti, grotte sacre induiste e uno straordinario crocevia gastronomico asiatico.',
      en: 'Gleaming twin skyscrapers, rainbow-stepped limestone caves, and one of Asia’s richest food crossroads.',
    },
    overview: {
      it: 'Capitale cosmopolita e sorprendentemente accessibile, Kuala Lumpur accosta le iconiche Petronas Twin Towers e Merdeka 118 a quartieri coloniali, moschee contemporanee, templi cinesi e profumate vie di Little India. Offre hotel di altissimo livello a una frazione del prezzo di Singapore e una cucina multietnica strepitosa.',
      en: 'Cosmopolitan yet remarkably affordable, Kuala Lumpur pairs gleaming icons like the Petronas Twin Towers and Merdeka 118 with heritage quarters, contemporary mosques, Taoist temples, and vibrant Little India. Enjoy five-star comfort at a fraction of Singapore’s rates alongside extraordinary Malay-Chinese-Indian cuisine.',
    },
    accentColor: '#0ea5e9',
    dailyCostsEur: {
      budget: {
        accommodation: 10,
        food: 8,
        transport: 3,
        activities: 5,
        extras: 2,
      },
      comfort: {
        accommodation: 36,
        food: 18,
        transport: 6,
        activities: 11,
        extras: 6,
      },
      luxury: {
        accommodation: 132,
        food: 50,
        transport: 14,
        activities: 24,
        extras: 15,
      },
    },
    mustVisit: [
      {
        name: { it: 'Petronas Twin Towers e Parco KLCC', en: 'Petronas Twin Towers & KLCC Park' },
        description: {
          it: 'Le celebri torri gemelle alte 452 metri con lo Skybridge sospeso, circondate da un parco tropicale con fontane musicali serali.',
          en: 'The iconic 452-meter twin towers and suspended Skybridge framed by tropical KLCC Park and evening fountain shows.',
        },
        durationHours: 2.5,
        estimatedCostEur: 20,
        category: { it: 'Skyline & Architettura', en: 'Skyline & Architecture' },
      },
      {
        name: { it: 'Batu Caves', en: 'Batu Caves' },
        description: {
          it: 'Imponenti grotte calcaree consacrate al dio Murugan, precedute da una statua dorata alta 43 metri e 272 gradini variopinti.',
          en: 'Dramatic limestone cave shrines guarded by a 43-meter golden Murugan statue and 272 vibrant rainbow steps.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Santuario & Natura', en: 'Shrine & Nature' },
      },
      {
        name: { it: 'Chinatown (Petaling Street), Kwai Chai Hong e Central Market', en: 'Chinatown, Kwai Chai Hong & Central Market' },
        description: {
          it: 'Shophouse restaurate con murales, il tempio indù Sri Mahamariamman e l’edificio Art Déco del mercato artigianale.',
          en: 'Restored heritage shophouses, vibrant Kwai Chai Hong murals, Sri Mahamariamman Temple, and Art Deco Central Market.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Cultura & Quartieri', en: 'Culture & Heritage' },
      },
      {
        name: { it: 'Museo d’Arte Islamica e Parco Perdana Botanical Gardens', en: 'Islamic Arts Museum & Perdana Botanical Gardens' },
        description: {
          it: 'Splendido museo luminoso dalle cupole decorate di piastrelle turchesi, adiacente alla Moschea Nazionale e ai giardini botanici.',
          en: 'A serene architectural gem of turquoise domes and world-class Islamic artifacts beside the National Mosque and botanical gardens.',
        },
        durationHours: 3,
        estimatedCostEur: 4,
        category: { it: 'Museo & Giardini', en: 'Museum & Gardens' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Nasi Lemak', en: 'Nasi Lemak' },
        description: {
          it: 'Il piatto nazionale malese: riso profumato al latte di cocco e pandan servito con salsa sambal piccante, acciughe croccanti, arachidi, uovo e pollo rendang.',
          en: 'Malaysia’s beloved coconut-pandan rice plated with fiery sambal, crispy anchovies, peanuts, egg, and spiced chicken rendang.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Village Park Restaurant o Nasi Lemak Wanjo a Kampung Baru',
          en: 'Village Park Restaurant or Nasi Lemak Wanjo in Kampung Baru',
        },
      },
      {
        dish: { it: 'Roti Canai e Banana Leaf Rice', en: 'Roti Canai & Banana Leaf Rice' },
        description: {
          it: 'Sfoglia croccante tirata a mano servita con dhal e curry nei locali mamak, oppure ricco pasto indiano del Sud su foglia di banano.',
          en: 'Flaky griddled flatbread dipped in lentil curry at 24-hour mamak stalls, or abundant South Indian feasts on banana leaves.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Locali mamak a Brickfields (Little India) o Bangsar',
          en: 'Mamak cafés in Brickfields (Little India) or Bangsar',
        },
      },
      {
        dish: { it: 'Char Kway Teow e Street Food di Jalan Alor', en: 'Char Kway Teow & Jalan Alor Skewers' },
        description: {
          it: 'Tagliolini di riso saltati a fuoco vivissimo nel wok con gamberi, erba cipollina e germogli, accanto a satay e frutta tropicale.',
          en: 'Smoky wok-seared flat rice noodles with prawns and chives alongside charcoal satay and tropical fruit stalls.',
        },
        avgPriceEur: 5,
        whereToTry: {
          it: 'Jalan Alor di sera o Lot 10 Hutong Heritage Food Court',
          en: 'Jalan Alor night street or Lot 10 Hutong Heritage Food Court',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Kuala Lumpur vive l’incontro quotidiano tra comunità malese, cinese e indiana: in un solo isolato si possono sentire il richiamo del muezzin, il profumo dell’incenso taoista e la musica di un tempio indù.',
        en: 'Kuala Lumpur thrives on daily Malay, Chinese, and Indian coexistence—within a single block you may hear the call to prayer, smell Taoist incense, and pass a colorful Hindu temple.',
      },
      customs: [
        {
          it: 'Per entrare nelle moschee e alle Batu Caves copri spalle e ginocchia (le grandi moschee prestano tuniche gratuite ai visitatori).',
          en: 'Cover shoulders and knees at mosques and Batu Caves—major mosques provide complimentary robes at the entrance.',
        },
        {
          it: 'Togli sempre le scarpe prima di entrare in moschee, templi indù e case private; porgi denaro e cibo con la mano destra.',
          en: 'Remove shoes before entering mosques, Hindu temples, and homes, and use your right hand when giving or receiving items.',
        },
        {
          it: 'L’inglese è parlato correntemente quasi ovunque e la mancia non è attesa (molti ristoranti aggiungono già il 10% di servizio).',
          en: 'English is widely spoken everywhere, and tipping is not expected as most sit-down restaurants include a 10% service charge.',
        },
      ],
      phrase: {
        local: 'Selamat pagi / Terima kasih',
        pronunciation: 'Se-la-mat pa-ghi / Te-ri-ma ka-sih',
        meaning: { it: 'Buongiorno / Grazie (in malese)', en: 'Good morning / Thank you (in Malay)' },
      },
      localCurrency: 'MYR (RM)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Kampung Baru: autentico villaggio malese di case tradizionali in legno e bancarelle serali letteralmente ai piedi delle Petronas Towers.',
          en: 'Kampung Baru: a preserved wooden Malay village and night food enclave sitting dramatically beneath the Petronas Towers.',
        },
        {
          it: 'Tempio Thean Hou: scenografico tempio cinese a sei livelli su una collina con centinaia di lanterne rosse e vista sulla città.',
          en: 'Thean Hou Temple: a tiered hilltop Chinese temple draped in red lanterns with sweeping skyline vistas.',
        },
        {
          it: 'REXKL: ex cinema storico nel cuore di Chinatown trasformato in libreria spettacolare (BookXcess), galleria e food hall indie.',
          en: 'REXKL: a revived vintage cinema in Chinatown housing a labyrinthine BookXcess bookstore, arts spaces, and indie eats.',
        },
      ],
      dayTrips: [
        {
          it: 'Melaka (2h di bus): antico porto coloniale Patrimonio UNESCO tra canali, case Peranakan, Jonker Street e musei storici.',
          en: 'Melaka (2h by bus): UNESCO colonial port city of crimson squares, Peranakan heritage houses, and vibrant Jonker Street.',
        },
        {
          it: 'Putrajaya (35 min di treno): la futuristica capitale amministrativa costruita intorno a un lago con la scenografica Moschea Rosa.',
          en: 'Putrajaya (35 min by train): Malaysia’s lakeside planned administrative city famed for its rose-granite Putra Mosque.',
        },
      ],
      savingTips: [
        {
          it: 'Usa gli autobus gratuiti Go KL City Bus (linee colorate climatizzate) e la rete MRT/LRT (0,30-1 € a tratta) per muoverti in centro.',
          en: 'Ride the modern MRT/LRT network (€0.30–1 per trip) and Grab rides for effortless, budget-friendly city transit.',
        },
        {
          it: 'Raggiungi le Batu Caves con il treno KTM Komuter da KL Sentral per circa 0,60 € invece di prenotare tour guidati costosi.',
          en: 'Take the KTM Komuter train from KL Sentral to Batu Caves for around €0.60 instead of paying for a guided tour.',
        },
        {
          it: 'Goditi l’eccellente rapporto qualità-prezzo degli hotel: spesso trovi boutique hotel o suite con infinity pool panoramica a 55-80 €.',
          en: 'Take advantage of Kuala Lumpur’s exceptional hotel value—rooftop infinity pools often cost just €55–80 per night.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni coprono con calma KLCC, Batu Caves, i quartieri storici e i musei; un quarto giorno è ideale per Melaka.',
        en: 'Three days smoothly cover KLCC, Batu Caves, heritage quarters, and museums; add a fourth day for historic Melaka.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Kuala Lumpur',
        url: 'https://www.budgetyourtrip.com/malaysia/kuala-lumpur',
        type: 'budget',
        note: {
          it: 'Media giornaliera $30 budget / $84 comfort / $256 lusso',
          en: 'Daily travel averages: $30 budget / $84 mid-range / $256 luxury',
        },
      },
      {
        name: 'Numbeo — Kuala Lumpur',
        url: 'https://www.numbeo.com/cost-of-living/in/Kuala-Lumpur',
        type: 'cost-of-living',
        note: {
          it: 'Indici locali di ristorazione, trasporti pubblici e servizi',
          en: 'Local dining, public transit, and living cost indices',
        },
      },
      {
        name: 'Tourism Malaysia',
        url: 'https://www.malaysia.travel/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale della Malesia',
          en: 'Official Tourism Malaysia portal',
        },
      },
    ],
  },
  {
    id: 'luang-prabang',
    name: { it: 'Luang Prabang', en: 'Luang Prabang' },
    country: { it: 'Laos', en: 'Laos' },
    countryIsoA3: 'LAO',
    continent: 'asia',
    zoneId: 'southeast-asia',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 19.8833, lng: 102.1347 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [11, 12, 1, 2],
    bestSeasonNote: {
      it: 'Da novembre a febbraio le giornate sono secche, le mattine fresche lungo il Mekong e le cascate di Kuang Si splendono di un turchese intenso.',
      en: 'November to February brings dry sunshine, crisp Mekong mornings, and glowing turquoise pools at Kuang Si Falls.',
    },
    vibes: ['culture', 'nature', 'history', 'food'],
    tagline: {
      it: 'Antica capitale reale sul Mekong tra monasteri dorati, cascate turchesi e quiete senza tempo.',
      en: 'An ancient royal peninsula on the Mekong of gilded monasteries, turquoise falls, and timeless calm.',
    },
    overview: {
      it: 'Adagiata su una penisola verdeggiante alla confluenza tra i fiumi Mekong e Nam Khan, l’intera città storica di Luang Prabang è Patrimonio UNESCO. Con oltre 30 monasteri dai tetti spioventi dorati, ville indocinesi immerse nei fiori di frangipani e un ritmo lento e gentile, è uno dei rifugi più poetici dell’Asia.',
      en: 'Nestled on a leafy peninsula where the Mekong meets the Nam Khan River, Luang Prabang’s entire historic core is a UNESCO World Heritage gem. Filled with sweeping gilded temple roofs, frangipani-scented Indochinese villas, and serene monastic traditions, it is one of Asia’s most soulful escapes.',
    },
    accentColor: '#14b8a6',
    dailyCostsEur: {
      budget: {
        accommodation: 5,
        food: 4,
        transport: 2,
        activities: 2,
        extras: 1,
      },
      comfort: {
        accommodation: 14,
        food: 8,
        transport: 3,
        activities: 5,
        extras: 2,
      },
      luxury: {
        accommodation: 48,
        food: 20,
        transport: 7,
        activities: 10,
        extras: 5,
      },
    },
    mustVisit: [
      {
        name: { it: 'Wat Xieng Thong', en: 'Wat Xieng Thong' },
        description: {
          it: 'Il capolavoro del XVI secolo dell’architettura laotiana, con tetti che scendono quasi fino a terra e il celebre mosaico dell’Albero della Vita.',
          en: 'Luang Prabang’s 16th-century architectural jewel featuring sweeping tiered roofs and the glittering Tree of Life glass mosaic.',
        },
        durationHours: 1.5,
        estimatedCostEur: 2,
        category: { it: 'Monastero UNESCO', en: 'UNESCO Monastery' },
      },
      {
        name: { it: 'Cascate di Kuang Si', en: 'Kuang Si Waterfalls' },
        description: {
          it: 'Spettacolari cascate a più livelli che formano piscine naturali turchesi balneabili nella giungla, accanto al centro di recupero per orsi della luna.',
          en: 'Multi-tiered jungle cascades spilling into swimmable milky-turquoise travertine pools beside a moon-bear rescue sanctuary.',
        },
        durationHours: 4,
        estimatedCostEur: 8,
        category: { it: 'Natura & Cascate', en: 'Nature & Waterfalls' },
      },
      {
        name: { it: 'Monte Phou Si e Museo del Palazzo Reale', en: 'Mount Phou Si & Royal Palace Museum' },
        description: {
          it: 'L’antica residenza reale sul fiume seguita dalla salita di 328 gradini verso lo stupa dorato per il tramonto sulla penisola.',
          en: 'The former royal residence by the river paired with a 328-step climb to the hilltop golden stupa for Mekong sunsets.',
        },
        durationHours: 2.5,
        estimatedCostEur: 4,
        category: { it: 'Storia & Panorama', en: 'History & Sunset' },
      },
      {
        name: { it: 'Cerimonia dell’Alba (Tak Bat) e Mercato Notturno', en: 'Dawn Alms Giving (Tak Bat) & Night Market' },
        description: {
          it: 'La silenziosa processione mattutina dei monaci in tunica zafferano e, la sera, uno dei mercati tessili più curati e tranquilli del Sud-est asiatico.',
          en: 'The silent dawn procession of saffron-robed monks and one of Southeast Asia’s most refined, serene evening textile markets.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Tradizione & Artigianato', en: 'Tradition & Market' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Laap (Larb) e Riso Glutinoso', en: 'Lao Laap & Sticky Rice' },
        description: {
          it: 'Il piatto nazionale laotiano: insalata calda di pollo, pesce o anatra tritati con menta, lime, peperoncino e polvere di riso tostato.',
          en: 'Laos’s national dish: fragrant minced meat or river-fish salad tossed with mint, lime, chili, and toasted rice powder.',
        },
        avgPriceEur: 4,
        whereToTry: {
          it: 'Tamarind, Khaiphaen o piccoli locali lungo il Nam Khan',
          en: 'Tamarind, social-enterprise Khaiphaen, or Nam Khan eateries',
        },
      },
      {
        dish: { it: 'Or Lam e Khao Soi di Luang Prabang', en: 'Or Lam & Luang Prabang Khao Soi' },
        description: {
          it: 'Stufato aromatico tipico della città con verdure, funghi e legno speziato sakhan, oppure la locale zuppa di tagliolini al ragù di maiale e pomodoro.',
          en: 'Luang Prabang’s comforting herbal stew scented with peppery sakhan wood, or the local tomato-pork noodle soup.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Manda de Laos o banchetti mattutini vicino a Wat Sene',
          en: 'Manda de Laos or morning noodle stalls near Wat Sene',
        },
      },
      {
        dish: { it: 'Khao Jee (Baguette laotiana) e Caffè dell’Altopiano di Bolaven', en: 'Lao Baguette & Bolaven Plateau Coffee' },
        description: {
          it: 'Pane croccante ereditato dall’epoca francese farcito al momento e accompagnato dall’eccellente caffè organico coltivato nel Laos meridionale.',
          en: 'Crisp French-influenced baguettes paired with rich organic Arabica coffee grown on southern Laos’s volcanic Bolaven Plateau.',
        },
        avgPriceEur: 3,
        whereToTry: {
          it: 'Joma Bakery Café, Saffron Coffee o Saffron Espresso Bar sul Mekong',
          en: 'Saffron Coffee on the Mekong or Joma Bakery Café',
        },
      },
    ],
    culture: {
      summary: {
        it: 'Lo spirito del Laos si riassume nel sorriso pacato (“bo pen nyang”, non preoccuparti). A Luang Prabang la vita monastica è profondamente viva e richiede uno sguardo rispettoso, discreto e mai invadente.',
        en: 'Lao warmth is captured in the gentle motto “bo pen nyang” (no worries). Monastic life remains active and sacred in Luang Prabang, rewarding calm, discreet, and respectful travelers.',
      },
      customs: [
        {
          it: 'Durante la cerimonia mattutina Tak Bat osserva in assoluto silenzio da distanza rispettosa, senza flash e senza intralciare il cammino dei monaci.',
          en: 'Observe the dawn Tak Bat ceremony silently from across the street, without flash photography or blocking the monks’ path.',
        },
        {
          it: 'Saluta con il nop (mani giunte al petto e lieve inchino) e copri spalle e ginocchia entrando nei templi e nelle vie sacre.',
          en: 'Greet locals with a gentle nop (palms pressed together at chest height) and dress modestly in temples and historic streets.',
        },
        {
          it: 'La città osserva un coprifuoco tranquillo intorno alle 23:30: Luang Prabang si vive soprattutto dall’alba al tramonto sul fiume.',
          en: 'Town winds down quietly around 11:30 PM—Luang Prabang’s magic shines brightest from misty dawn through Mekong sunset.',
        },
      ],
      phrase: {
        local: 'ສະບາຍດີ / ຂອບໃຈ',
        pronunciation: 'Sa-bai-dee / Khòp jai',
        meaning: { it: 'Ciao (che tu stia bene) / Grazie', en: 'Hello (be well) / Thank you' },
      },
      localCurrency: 'LAK (₭)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Ock Pop Tok Living Crafts Centre: giardino sul Mekong dedicato alla tessitura tradizionale in seta naturale, con laboratori e tinture vegetali.',
          en: 'Ock Pop Tok Living Crafts Centre: a riverside silk-weaving garden showcasing traditional Lao textiles and natural dyeing.',
        },
        {
          it: 'Ponte di Bambù sul Nam Khan (stagione secca): passerella ricostruita a mano ogni anno che collega la penisola a tranquilli villaggi rurali.',
          en: 'Nam Khan Bamboo Bridge (dry season): a hand-rebuilt seasonal footbridge leading to tranquil craft villages across the river.',
        },
        {
          it: 'UXO Lao Visitor Centre: piccolo museo gratuito, toccante e fondamentale per comprendere la storia recente del Paese.',
          en: 'UXO Lao Visitor Centre: a free, deeply moving museum essential for understanding Laos’s modern history and resilience.',
        },
      ],
      dayTrips: [
        {
          it: 'Grotte di Pak Ou in barca lenta sul Mekong (mezza giornata): due caverne calcaree a picco sul fiume colme di migliaia di statue del Buddha.',
          en: 'Pak Ou Caves by Mekong Longboat (half day): dramatic riverside limestone caverns sheltering thousands of Buddha figures.',
        },
        {
          it: 'Nong Khiaw (3h di minivan): spettacolare villaggio incastonato tra picchi carsici verticali lungo il fiume Nam Ou.',
          en: 'Nong Khiaw (3h by minivan): a breathtaking riverside village ringed by sheer limestone cliffs along the Nam Ou River.',
        },
      ],
      savingTips: [
        {
          it: 'Esplora tutta la penisola storica a piedi o con una bici noleggiata (~2 €/giorno): le distanze sono minime e pianeggianti.',
          en: 'Explore the entire historic peninsula on foot or via a €2/day bicycle—everything sits within a flat, scenic loop.',
        },
        {
          it: 'Condividi un minivan collettivo verso le cascate di Kuang Si (~5-6 € a/r) prenotandolo in centro invece di un tuk-tuk privato.',
          en: 'Join a shared minivan to Kuang Si Falls (~€5–6 round trip) booked in town rather than chartering a private tuk-tuk.',
        },
        {
          it: 'Approfitta dei vicoli di street food accanto al Mercato Notturno per ottime cene laotiane alla griglia e zuppe a 2-4 €.',
          en: 'Head to the food alleys beside the Night Market for hearty grilled Lao skewers, noodles, and fruit shakes for €2–4.',
        },
      ],
      idealPaceNote: {
        it: 'Tre giorni si sposano al ritmo lento della città: penisola e templi il primo giorno, Kuang Si il secondo e Mekong o laboratori artigianali il terzo.',
        en: 'Three days match Luang Prabang’s unhurried soul: peninsula temples on day one, Kuang Si Falls on day two, and the Mekong or craft workshops on day three.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip — Luang Prabang',
        url: 'https://www.budgetyourtrip.com/laos/luang-prabang',
        type: 'budget',
        note: {
          it: 'Base BYT $7 budget / $17 comfort / $42 lusso, adeguata per guesthouse turistiche ed escursioni',
          en: 'BYT base $7 budget / $17 mid-range / $42 luxury, adjusted for tourist guesthouses & excursions',
        },
      },
      {
        name: 'Numbeo — Laos',
        url: 'https://www.numbeo.com/cost-of-living/country_result.jsp?country=Laos',
        type: 'cost-of-living',
        note: {
          it: 'Indici nazionali di ristorazione, mercati e trasporti',
          en: 'National dining, market, and transport cost benchmarks',
        },
      },
      {
        name: 'Tourismlaos',
        url: 'https://www.tourismlaos.org/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale del Laos',
          en: 'Official Laos Tourism Marketing Board portal',
        },
      },
    ],
  },
];
