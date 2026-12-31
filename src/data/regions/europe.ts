import type { City } from '../../types/atlas';

export const EUROPE_CITIES: City[] = [
  {
    id: 'rome',
    name: { it: 'Roma', en: 'Rome' },
    country: { it: 'Italia', en: 'Italy' },
    countryIsoA3: 'ITA',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    coordinates: { lat: 41.9028, lng: 12.4964 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno offrono giornate luminose, piazze vivibili e temperature ideali per camminare ore tra le rovine.',
      en: 'Spring and early autumn bring golden light, lively piazzas, and ideal temperatures for long walks through ancient ruins.',
    },
    vibes: ['history', 'culture', 'food', 'architecture'],
    tagline: {
      it: 'Un museo a cielo aperto dove tremila anni di storia convivono con trattorie veraci e piazze barocche.',
      en: 'An open-air museum where three millennia of history mingle with bustling trattorias and Baroque piazzas.',
    },
    overview: {
      it: 'Roma stratifica epoche come nessun’altra capitale: dai fori imperiali alle cupole rinascimentali, fino ai vicoli popolari di Trastevere e Testaccio. Camminare è il modo migliore per scoprirla, alternando grandi monumenti, fontanelle di acqua fresca e pause espresso al banco.',
      en: 'Rome layers eras like no other capital, from imperial forums and Renaissance domes to the lively lanes of Trastevere and Testaccio. Exploring on foot is the best way to experience it, pairing iconic landmarks with historic drinking fountains and quick counter espressos.',
    },
    accentColor: '#e07a5f',
    dailyCostsEur: {
      budget: { accommodation: 36, food: 21, transport: 5, activities: 11, extras: 5 },
      comfort: { accommodation: 108, food: 50, transport: 11, activities: 23, extras: 11 },
      luxury: { accommodation: 325, food: 120, transport: 32, activities: 48, extras: 25 },
    },
    mustVisit: [
      {
        name: { it: 'Colosseo, Foro Romano e Palatino', en: 'Colosseum, Roman Forum & Palatine Hill' },
        description: {
          it: 'Il cuore monumentale dell’Impero Romano: l’anfiteatro Flavio, le rovine dei templi repubblicani e il colle panoramico dei palazzi imperiali.',
          en: 'The monumental heart of the Roman Empire: the Flavian Amphitheatre, ancient temple ruins, and the hilltop imperial palaces.',
        },
        durationHours: 4,
        estimatedCostEur: 18,
        category: { it: 'Archeologia', en: 'Archaeology' },
      },
      {
        name: { it: 'Musei Vaticani, Cappella Sistina e San Pietro', en: 'Vatican Museums, Sistine Chapel & St. Peter’s' },
        description: {
          it: 'Una delle collezioni d’arte più straordinarie al mondo, culminante negli affreschi di Michelangelo e nella maestosa basilica papale.',
          en: 'One of the world’s greatest art collections, culminating in Michelangelo’s frescoed ceiling and the monumental papal basilica.',
        },
        durationHours: 4.5,
        estimatedCostEur: 25,
        category: { it: 'Arte & Storia', en: 'Art & History' },
      },
      {
        name: { it: 'Pantheon e Centro Barocco', en: 'Pantheon & Baroque Center' },
        description: {
          it: 'La cupola in calcestruzzo romano più grande mai costruita, seguita da una passeggiata tra Piazza Navona, Campo de’ Fiori e Fontana di Trevi.',
          en: 'The largest unreinforced concrete dome ever built, followed by a stroll linking Piazza Navona, Campo de’ Fiori, and the Trevi Fountain.',
        },
        durationHours: 3,
        estimatedCostEur: 5,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Galleria Borghese e Villa Borghese', en: 'Borghese Gallery & Park' },
        description: {
          it: 'Capolavori di Bernini, Caravaggio e Canova in una villa seicentesca immersa nel grande parco panoramico sopra Piazza del Popolo.',
          en: 'Masterpieces by Bernini, Caravaggio, and Canova housed in a 17th-century villa inside the hilltop gardens above Piazza del Popolo.',
        },
        durationHours: 2.5,
        estimatedCostEur: 17,
        category: { it: 'Museo', en: 'Museum' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Carbonara o Cacio e Pepe', en: 'Carbonara or Cacio e Pepe' },
        description: {
          it: 'I pilastri della cucina romana: pasta al dente mantecata con pecorino romano DOP, pepe nero e guanciale croccante (nella carbonara).',
          en: 'Pillars of Roman pasta: al dente noodles emulsified with aged Pecorino Romano, cracked black pepper, and crisp guanciale in carbonara.',
        },
        avgPriceEur: 14,
        whereToTry: { it: 'Osterie storiche di Testaccio e Trastevere', en: 'Traditional osterias in Testaccio and Trastevere' },
      },
      {
        dish: { it: 'Supplì al Telefono & Pizza al Taglio', en: 'Supplì & Roman Pizza al Taglio' },
        description: {
          it: 'Crocchette di riso al sugo con cuore di mozzarella filante e tranci di pizza croccante venduti a peso, perfetti per un pranzo veloce.',
          en: 'Crispy fried tomato-rice croquettes with molten mozzarella centers and airy Roman pan pizza sold by weight for an easy street lunch.',
        },
        avgPriceEur: 7,
        whereToTry: { it: 'Forno Campo de’ Fiori, Pizzarium o Mercato Testaccio', en: 'Forno Campo de’ Fiori, Pizzarium, or Testaccio Market' },
      },
      {
        dish: { it: 'Carciofi alla Giudia & Maritozzo', en: 'Carciofi alla Giudia & Maritozzo' },
        description: {
          it: 'Carciofi fritti due volte fino a diventare dorati e croccanti nel Ghetto Ebraico, e brioche soffice ripiena di panna fresca per colazione.',
          en: 'Twice-fried crispy whole artichokes from the Jewish Ghetto, plus pillowy sweet brioche overflowing with whipped cream at breakfast.',
        },
        avgPriceEur: 9,
        whereToTry: { it: 'Portico d’Ottavia (Ghetto) e Pasticceria Regoli', en: 'Portico d’Ottavia (Jewish Ghetto) and Pasticceria Regoli' },
      },
    ],
    culture: {
      summary: {
        it: 'La vita romana ruota attorno alla socialità all’aperto: colazione veloce al banco, passeggiate serali tra le piazze e cene lunghe e conviviali.',
        en: 'Roman life revolves around outdoor sociability: quick morning coffees at the bar, evening passeggiata strolls, and lingering dinners.',
      },
      customs: [
        {
          it: 'Bere il caffè in piedi al bancone costa spesso la metà rispetto al servizio al tavolo, ed è la vera abitudine locale.',
          en: 'Drinking coffee standing at the bar often costs half the seated table price and is the authentic local habit.',
        },
        {
          it: 'Le fontanelle in ghisa chiamate “nasoni” erogano acqua potabile freschissima gratuitamente in tutta la città: porta una borraccia.',
          en: 'Cast-iron fountains called “nasoni” provide free, cold, drinkable mountain water across the city—bring a refillable bottle.',
        },
        {
          it: 'Per entrare nelle basiliche (inclusa San Pietro) è richiesto un abbigliamento sobrio che copra spalle e ginocchia.',
          en: 'Modest dress covering shoulders and knees is strictly required to enter churches and St. Peter’s Basilica.',
        },
      ],
      phrase: {
        local: 'Un caffè al banco, per favore',
        pronunciation: 'oon kahf-FEH ahl BAHN-koh, pehr fah-VOH-reh',
        meaning: { it: 'Un espresso al bancone, per favore', en: 'An espresso at the counter, please' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Giardino degli Aranci e il Buco della Serratura dei Cavalieri di Malta sull’Aventino, con vista incorniciata su San Pietro.',
          en: 'Orange Garden (Giardino degli Aranci) and the Aventine Keyhole, perfectly framing St. Peter’s dome through a garden hedge.',
        },
        {
          it: 'Quartiere Coppedè, un angolo fiabesco tra Liberty, gotico e barocco nascosto a nord di Villa Borghese.',
          en: 'Quartiere Coppedè, an enchanting pocket of Art Nouveau, Gothic, and whimsical fantasy architecture north of Villa Borghese.',
        },
        {
          it: 'Centrale Montemartini, dove sculture classiche romane dialogano con le turbine industriali di una ex centrale elettrica.',
          en: 'Centrale Montemartini, where ancient Roman marble sculptures stand dramatically beside early-20th-century power plant turbines.',
        },
      ],
      dayTrips: [
        {
          it: 'Ostia Antica (35 min in treno): l’antico porto di Roma, vasto quanto Pompei ma molto più tranquillo e ombreggiato.',
          en: 'Ostia Antica (35 min by train): Rome’s ancient port city, rivaling Pompeii in scale yet far quieter and tree-shaded.',
        },
        {
          it: 'Tivoli — Villa d’Este e Villa Adriana (1 ora): giardini rinascimentali con centinaia di fontane e la reggia dell’imperatore Adriano.',
          en: 'Tivoli — Villa d’Este & Hadrian’s Villa (1 hr): Renaissance hillside gardens bursting with fountains plus Emperor Hadrian’s vast estate.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista i biglietti ufficiali per Colosseo e Musei Vaticani settimane prima sui siti istituzionali per evitare rincari dei rivenditori.',
          en: 'Book Colosseum and Vatican Museums tickets weeks ahead on official websites to avoid steep third-party reseller markups.',
        },
        {
          it: 'Molte chiese conservano capolavori di Caravaggio, Bernini e Michelangelo a ingresso completamente gratuito (es. San Luigi dei Francesi).',
          en: 'Dozens of churches display masterpieces by Caravaggio, Bernini, and Michelangelo completely free of charge (like San Luigi dei Francesi).',
        },
        {
          it: 'Pranza nei mercati rionali come Mercato Testaccio o Mercato Centrale e sfrutta i nasoni invece di comprare acqua imbottigliata.',
          en: 'Eat lunch at neighborhood markets like Mercato Testaccio and refill at public nasoni fountains instead of buying bottled water.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni permettono di dedicare una giornata piena a Roma Antica, una al Vaticano e Castel Sant’Angelo, una al centro barocco con Galleria Borghese e l’ultima a quartieri autentici come Testaccio, Appia Antica o Trastevere senza corse.',
        en: '4 days let you devote a full day to Ancient Rome, one to the Vatican and Castel Sant’Angelo, one to the Baroque core and Borghese Gallery, and a final day to authentic neighborhoods like Testaccio, the Appian Way, or Trastevere without rushing.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/italy/rome',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $85 budget, $221 comfort, $599 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $85 budget, $221 mid-range, $599 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Rome',
        type: 'cost-of-living',
        note: {
          it: 'Costo della vita locale: pasto economico ~€17, biglietto singolo trasporto urbano €1,50.',
          en: 'Local cost-of-living index: inexpensive meal ~€17, single urban transit ticket €1.50.',
        },
      },
      {
        name: 'Parco Archeologico del Colosseo',
        url: 'https://colosseo.it/en/',
        type: 'official',
        note: {
          it: 'Portale ufficiale biglietti e orari per Colosseo, Foro Romano e Palatino.',
          en: 'Official tickets and hours portal for the Colosseum, Roman Forum, and Palatine Hill.',
        },
      },
    ],
  },
  {
    id: 'paris',
    name: { it: 'Parigi', en: 'Paris' },
    country: { it: 'Francia', en: 'France' },
    countryIsoA3: 'FRA',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    coordinates: { lat: 48.8566, lng: 2.3522 },
    idealDays: 5,
    minDays: 3,
    maxDays: 7,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Maggio, giugno e settembre regalano parchi fioriti, lungosenna animati e lunghe serate nei bistrot all’aperto.',
      en: 'May, June, and September bring blooming gardens, lively Seine embankments, and long evenings on café terraces.',
    },
    vibes: ['culture', 'architecture', 'food', 'history'],
    tagline: {
      it: 'Eleganza haussmanniana, musei leggendari, boulangerie fragranti e l’arte senza tempo del flâneur.',
      en: 'Haussmannian elegance, legendary museums, fragrant boulangeries, and the timeless art of unhurried strolling.',
    },
    overview: {
      it: 'Parigi incanta per la coerenza scenografica dei suoi boulevard, i ponti sulla Senna e l’identità distinta di ogni arrondissement: dal fascino medievale del Marais alle scalinate bohémien di Montmartre, fino ai caffè letterari della Rive Gauche.',
      en: 'Paris captivates with its sweeping boulevards, graceful Seine bridges, and the distinct character of every arrondissement—from the medieval lanes of Le Marais and hilltop Montmartre to the literary cafés of the Left Bank.',
    },
    accentColor: '#6366f1',
    dailyCostsEur: {
      budget: { accommodation: 48, food: 26, transport: 7, activities: 13, extras: 7 },
      comfort: { accommodation: 146, food: 65, transport: 15, activities: 29, extras: 15 },
      luxury: { accommodation: 465, food: 162, transport: 44, activities: 58, extras: 32 },
    },
    mustVisit: [
      {
        name: { it: 'Museo del Louvre e Giardini delle Tuileries', en: 'Louvre Museum & Tuileries Garden' },
        description: {
          it: 'Il museo più visitato al mondo, dalla Gioconda alla Nike di Samotracia, collegato alla prospettiva monumentale verso Place de la Concorde.',
          en: 'The world’s most visited museum, home to the Mona Lisa and Winged Victory, opening onto the grand formal Tuileries Garden.',
        },
        durationHours: 4,
        estimatedCostEur: 22,
        category: { it: 'Museo', en: 'Museum' },
      },
      {
        name: { it: 'Torre Eiffel e Crociera sulla Senna', en: 'Eiffel Tower & Seine River Cruise' },
        description: {
          it: 'Il simbolo di ferro battuto di Parigi visto dal Trocadéro o dalla cima, seguito dai panorami sull’acqua al tramonto.',
          en: 'Paris’s wrought-iron icon admired from Trocadéro or the summit, paired with golden-hour views gliding past illuminated bridges.',
        },
        durationHours: 3,
        estimatedCostEur: 35,
        category: { it: 'Icona', en: 'Landmark' },
      },
      {
        name: { it: 'Museo d’Orsay', en: 'Musée d’Orsay' },
        description: {
          it: 'Un’ex stazione ferroviaria Beaux-Arts che custodisce la più celebre raccolta al mondo di capolavori impressionisti e post-impressionisti.',
          en: 'A soaring Beaux-Arts former railway station housing the world’s premier collection of Impressionist and Post-Impressionist art.',
        },
        durationHours: 3,
        estimatedCostEur: 16,
        category: { it: 'Arte', en: 'Art' },
      },
      {
        name: { it: 'Île de la Cité, Sainte-Chapelle e Le Marais', en: 'Île de la Cité, Sainte-Chapelle & Le Marais' },
        description: {
          it: 'Le spettacolari vetrate gotiche della Sainte-Chapelle, Notre-Dame e le corti nobiliari di Place des Vosges.',
          en: 'The jewel-box stained glass of Sainte-Chapelle, Notre-Dame Cathedral, and the aristocratic courtyards of Place des Vosges.',
        },
        durationHours: 3.5,
        estimatedCostEur: 13,
        category: { it: 'Storia & Quartieri', en: 'History & Districts' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Croissant au Beurre & Baguette Tradition', en: 'Butter Croissant & Baguette Tradition' },
        description: {
          it: 'Sfoglia dorata al burro AOP e baguette croccanti sfornate calde più volte al giorno nelle boulangerie artigianali.',
          en: 'Flaky, golden AOP-butter croissants and crusty artisan baguettes baked fresh throughout the day in neighborhood boulangeries.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Boulangerie Du Pain et des Idées o Utopie (10°/11° arr.)', en: 'Du Pain et des Idées or Boulangerie Utopie (10th/11th arr.)' },
      },
      {
        dish: { it: 'Steak-Frites o Confit de Canard in Bouillon', en: 'Steak-Frites or Duck Confit in a Bouillon' },
        description: {
          it: 'Classici della cucina da bistrot serviti in sale storiche Art Nouveau a prezzi sorprendentemente accessibili.',
          en: 'Classic French bistro comfort dishes served in bustling, historic Art Nouveau dining halls at remarkably fair prices.',
        },
        avgPriceEur: 18,
        whereToTry: { it: 'Bouillon Chartier, Bouillon Pigalle o bistrot della Rive Gauche', en: 'Bouillon Chartier, Bouillon Pigalle, or Left Bank bistros' },
      },
      {
        dish: { it: 'Formaggi Francesi & Galette Bretonne', en: 'Artisan French Cheeses & Breton Galette' },
        description: {
          it: 'Degustazione di Comté, Brie de Meaux e Roquefort da una fromagerie per un picnic lungo la Senna, oppure crêpe salata di grano saraceno.',
          en: 'Tasting Comté, Brie de Meaux, and Roquefort from a local fromagerie for a Seine picnic, or a savory buckwheat galette.',
        },
        avgPriceEur: 14,
        whereToTry: { it: 'Rue Cler, Marché d’Aligre o Breizh Café nel Marais', en: 'Rue Cler, Marché d’Aligre, or Breizh Café in Le Marais' },
      },
    ],
    culture: {
      summary: {
        it: 'La cortesia formale apre ogni porta a Parigi: la città valorizza il piacere estetico, le conversazioni ai tavolini rivolti verso la strada e l’arte in ogni forma.',
        en: 'Polite etiquette opens every door in Paris: the city prizes aesthetic beauty, people-watching from street-facing café chairs, and everyday art.',
      },
      customs: [
        {
          it: 'Saluta sempre con un chiaro “Bonjour” entrando in qualsiasi negozio, panetteria o ristorante prima di fare domande.',
          en: 'Always greet staff with a warm “Bonjour” upon entering any shop, bakery, or café before asking a question.',
        },
        {
          it: 'Il servizio è incluso per legge nei conti dei ristoranti (“service compris”): lasciare 1–2 € o arrotondare è apprezzato ma non obbligatorio.',
          en: 'Service is included by law on restaurant bills (“service compris”); rounding up or leaving 1–2 € for great service is appreciated but optional.',
        },
        {
          it: 'Chiedere “une carafe d’eau” garantisce acqua del rubinetto fresca e gratuita al ristorante, una consuetudine universale tra i parigini.',
          en: 'Asking for “une carafe d’eau” brings free, chilled tap water at restaurants—standard practice for every local.',
        },
      ],
      phrase: {
        local: 'Bonjour, une carafe d’eau s’il vous plaît',
        pronunciation: 'bohn-ZHOOR, ewn kah-RAHF doh seel voo pleh',
        meaning: { it: 'Buongiorno, una caraffa d’acqua per favore', en: 'Hello, a carafe of tap water please' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Passages Couverts del 2° e 9° arrondissement (Galerie Vivienne, Passage des Panoramas): gallerie ottocentesche in ferro e vetro piene di librerie e bistrot.',
          en: '19th-century covered arcades like Galerie Vivienne and Passage des Panoramas, lined with mosaic floors, bookshops, and hidden bistros.',
        },
        {
          it: 'Canal Saint-Martin al tramonto: chiuse storiche, ponti pedonali in ferro e l’aperitivo informale dei giovani parigini.',
          en: 'Canal Saint-Martin at sunset, with iron footbridges, historic locks, and locals gathering along the water with wine and baguettes.',
        },
        {
          it: 'Musée de l’Orangerie e le Ninfee di Monet immerse nella luce naturale di due sale ovali silenziose.',
          en: 'Musée de l’Orangerie, where Monet’s monumental Water Lilies wrap around two serene, sunlit oval galleries.',
        },
      ],
      dayTrips: [
        {
          it: 'Reggia di Versailles (45 min con RER C): la Galleria degli Specchi, gli appartamenti reali e gli immensi giardini di Le Nôtre.',
          en: 'Palace of Versailles (45 min via RER C): the Hall of Mirrors, royal apartments, Marie-Antoinette’s estate, and sprawling formal gardens.',
        },
        {
          it: 'Giverny (1h15 tra treno e navetta): la casa rosa e il giardino acquatico di Claude Monet in Normandia, aperto da aprile a ottobre.',
          en: 'Giverny (1h15 by train and shuttle): Claude Monet’s pink house and famous water-lily gardens in Normandy, open April to October.',
        },
      ],
      savingTips: [
        {
          it: 'I cittadini UE sotto i 26 anni entrano gratis nei principali musei nazionali (Louvre, Orsay, Orangerie, Arco di Trionfo) prenotando lo slot online.',
          en: 'EU residents under 26 enter major national museums (Louvre, Orsay, Orangerie, Arc de Triomphe) for free by booking a timed slot online.',
        },
        {
          it: 'Pranza con le formule “menu du jour” (antipasto + piatto o piatto + dessert a 18–24 €) o fai un picnic nei Giardini del Lussemburgo con prodotti di boulangerie.',
          en: 'Eat lunch with “menu du jour” fixed deals (18–24 €) or build a bakery-and-cheese picnic for Luxembourg Gardens or the Seine.',
        },
        {
          it: 'Sali gratuitamente sulla terrazza panoramica delle Galeries Lafayette Haussmann per una vista spettacolare su Opéra e Torre Eiffel.',
          en: 'Head up to the free rooftop terrace at Galeries Lafayette Haussmann for sweeping views of the Palais Garnier and Eiffel Tower.',
        },
      ],
      idealPaceNote: {
        it: '5 giorni sono l’equilibrio perfetto a Parigi: consentono di visitare due o tre grandi musei senza affaticamento, esplorare quartieri diversi ogni pomeriggio e includere una gita di mezza giornata a Versailles.',
        en: '5 days strike the ideal Parisian balance: time for two or three major museums without fatigue, a different neighborhood each afternoon, and an easy half-day trip to Versailles.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/france/paris',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $110 budget, $294 comfort, $830 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $110 budget, $294 mid-range, $830 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Paris',
        type: 'cost-of-living',
        note: {
          it: 'Costo della vita locale: pasto economico ~€18, corsa singola metro €2,55.',
          en: 'Local cost-of-living index: inexpensive meal ~€18, single metro fare €2.55.',
        },
      },
      {
        name: 'Musée du Louvre',
        url: 'https://www.louvre.fr/en',
        type: 'official',
        note: {
          it: 'Sito ufficiale del Louvre per tariffe d’ingresso, prenotazioni e aperture serali.',
          en: 'Official Louvre site for admission prices, timed reservations, and evening hours.',
        },
      },
    ],
  },
  {
    id: 'london',
    name: { it: 'Londra', en: 'London' },
    country: { it: 'Regno Unito', en: 'United Kingdom' },
    countryIsoA3: 'GBR',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    coordinates: { lat: 51.5074, lng: -0.1278 },
    idealDays: 5,
    minDays: 3,
    maxDays: 7,
    bestMonths: [5, 6, 7, 8, 9],
    bestSeasonNote: {
      it: 'Da maggio a settembre i parchi reali sono verdissimi, le giornate lunghissime e i mercati all’aperto al massimo splendore.',
      en: 'From May to September the royal parks are lush, daylight stretches late into the evening, and open-air street markets thrive.',
    },
    vibes: ['culture', 'history', 'food', 'nightlife', 'architecture'],
    tagline: {
      it: 'Metropoli globale dove storia reale, musei gratuiti di livello mondiale e quartieri creativi convivono sul Tamigi.',
      en: 'A global metropolis uniting royal heritage, free world-class museums, and electric creative neighborhoods along the Thames.',
    },
    overview: {
      it: 'Londra è un mosaico di “villaggi” uniti dalla metropolitana più antica del mondo: dalle cerimonie di Westminster ai grattacieli avveniristici della City, dalla street art di Shoreditch ai mercati gastronomici di Borough e Camden.',
      en: 'London is a patchwork of distinct villages stitched together by the world’s oldest subway: royal ceremonies in Westminster, futuristic towers in the City, Shoreditch street art, and buzzing food markets from Borough to Camden.',
    },
    accentColor: '#ef4444',
    dailyCostsEur: {
      budget: { accommodation: 46, food: 25, transport: 10, activities: 11, extras: 6 },
      comfort: { accommodation: 142, food: 62, transport: 17, activities: 26, extras: 15 },
      luxury: { accommodation: 455, food: 158, transport: 46, activities: 57, extras: 32 },
    },
    mustVisit: [
      {
        name: { it: 'British Museum', en: 'The British Museum' },
        description: {
          it: 'Oltre due milioni di anni di storia umana, dalla Stele di Rosetta ai marmi del Partenone, sotto la celebre Great Court in vetro.',
          en: 'Two million years of human history, from the Rosetta Stone to Egyptian mummies, beneath the soaring glass-roofed Great Court.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Museo Gratuito', en: 'Free Museum' },
      },
      {
        name: { it: 'Torre di Londra e Tower Bridge', en: 'Tower of London & Tower Bridge' },
        description: {
          it: 'La fortezza normanna sul Tamigi che custodisce i Gioielli della Corona, accanto al ponte levatoio vittoriano simbolo della città.',
          en: 'The Norman riverside fortress guarding the Crown Jewels, right beside London’s iconic Victorian bascule bridge.',
        },
        durationHours: 3.5,
        estimatedCostEur: 40,
        category: { it: 'Storia Reale', en: 'Royal Heritage' },
      },
      {
        name: { it: 'Westminster, Big Ben e National Gallery', en: 'Westminster, Big Ben & National Gallery' },
        description: {
          it: 'Passeggiata monumentale dal Parlamento e dall’Abbazia di Westminster fino a Trafalgar Square e ai capolavori di Van Gogh, Turner e Da Vinci.',
          en: 'A grand walk from the Houses of Parliament and Westminster Abbey up to Trafalgar Square and masterpieces by Van Gogh and Turner.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Icone & Arte', en: 'Landmarks & Art' },
      },
      {
        name: { it: 'South Bank, Tate Modern e Borough Market', en: 'South Bank, Tate Modern & Borough Market' },
        description: {
          it: 'Il lungofiume più vivace della città tra arte contemporanea in una ex centrale elettrica, il Globe Theatre e lo storico mercato gourmet.',
          en: 'London’s liveliest riverside walk combining contemporary art inside a converted power station, Shakespeare’s Globe, and a historic food market.',
        },
        durationHours: 4,
        estimatedCostEur: 12,
        category: { it: 'Cultura & Food', en: 'Culture & Food' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Sunday Roast con Yorkshire Pudding', en: 'Traditional Sunday Roast' },
        description: {
          it: 'Arrosto di manzo o agnello servito la domenica nei pub con patate croccanti, verdure, salsa gravy e Yorkshire pudding soffice.',
          en: 'Classic Sunday pub feast of roast beef or lamb with crispy potatoes, seasonal greens, rich gravy, and a fluffy Yorkshire pudding.',
        },
        avgPriceEur: 24,
        whereToTry: { it: 'Pub storici a Bloomsbury, Hampstead o Blacklock (Soho)', en: 'Historic pubs in Bloomsbury, Hampstead, or Blacklock (Soho)' },
      },
      {
        dish: { it: 'Street Food di Borough & Dishoom Curry', en: 'Borough Market Street Food & London Curry' },
        description: {
          it: 'Londra è capitale mondiale della cucina indiana e multietnica: dai naan ripieni e dal nero di Dishoom ai banchi gastronomici di Borough.',
          en: 'London excels at South Asian and global street food—from fragrant black daal and bacon naan rolls to Borough Market’s artisan stalls.',
        },
        avgPriceEur: 16,
        whereToTry: { it: 'Borough Market, Brick Lane o Dishoom (Shoreditch/Covent Garden)', en: 'Borough Market, Brick Lane, or Dishoom (Shoreditch/Covent Garden)' },
      },
      {
        dish: { it: 'Fish & Chips con Mushy Peas', en: 'Fish & Chips with Mushy Peas' },
        description: {
          it: 'Filetto di merluzzo in pastella croccante alla birra, patatine spesse condite con aceto di malto e crema di piselli.',
          en: 'Crisp beer-battered cod paired with thick-cut chips splashed with malt vinegar and warm mushy peas.',
        },
        avgPriceEur: 18,
        whereToTry: { it: 'Poppies (Spitalfields/Soho) o The Golden Hind (Marylebone)', en: 'Poppies (Spitalfields/Soho) or The Golden Hind (Marylebone)' },
      },
    ],
    culture: {
      summary: {
        it: 'Londra è straordinariamente cosmopolita, ordinata negli spostamenti e vivissima nei pub di quartiere, nei teatri del West End e nei parchi pubblici.',
        en: 'London is fiercely cosmopolitan, orderly on the move, and deeply social in neighborhood pubs, West End theaters, and sprawling royal parks.',
      },
      customs: [
        {
          it: 'Sulle scale mobili della Tube stai rigorosamente a destra e lascia libera la sinistra a chi cammina di fretta.',
          en: 'On Tube escalators, always stand on the right and keep the left side clear for commuters walking briskly.',
        },
        {
          it: 'Nei pub tradizionali si ordina e si paga direttamente al bancone (spesso in contactless) senza aspettare il cameriere al tavolo.',
          en: 'In traditional pubs, order and pay directly at the bar (almost always contactless) rather than waiting for table service.',
        },
        {
          it: 'Londra è quasi interamente cashless: usa direttamente una carta contactless o smartphone sui bus e sulla Tube con tetto tariffario giornaliero.',
          en: 'London is largely cashless: simply tap a contactless bank card or phone on buses and the Tube to get automatic daily fare capping.',
        },
      ],
      phrase: {
        local: 'Cheers, mate! Mind the gap',
        meaning: { it: 'Grazie mille! / Attenzione allo spazio tra treno e banchina', en: 'Thanks a lot! / Classic Tube platform warning' },
      },
      localCurrency: 'GBP (£)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Little Venice e Regent’s Canal fino a Camden: case galleggianti colorate, caffè sull’acqua e un’oasi silenziosa nel cuore urbano.',
          en: 'Little Venice along Regent’s Canal to Camden: colorful narrowboats, floating cafés, and a tranquil waterside towpath.',
        },
        {
          it: 'Sir John Soane’s Museum a Lincoln’s Inn Fields: una casa-museo gratuita e labirintica piena di antichità, dipinti di Hogarth e specchi.',
          en: 'Sir John Soane’s Museum at Lincoln’s Inn Fields: an extraordinary, free eccentric house packed with antiquities and Hogarth paintings.',
        },
        {
          it: 'Hampstead Heath e Parliament Hill: brughiera selvaggia, stagni balneabili e uno degli skyline migliori di tutta Londra.',
          en: 'Hampstead Heath and Parliament Hill: wild parkland, swimming ponds, and one of the finest panoramic skyline views in London.',
        },
      ],
      dayTrips: [
        {
          it: 'Greenwich (25 min in battello Uber Boat): l’Osservatorio Reale sul Meridiano Zero, il veliero Cutty Sark e il mercato coperto.',
          en: 'Greenwich (25 min via Uber Boat): the Royal Observatory on the Prime Meridian, the Cutty Sark clipper, and a charming covered market.',
        },
        {
          it: 'Oxford o Windsor (45–60 min in treno): college medievali dorati e librerie storiche a Oxford, oppure il castello reale abitato più grande al mondo a Windsor.',
          en: 'Oxford or Windsor (45–60 min by train): honey-colored medieval university colleges in Oxford, or the world’s largest inhabited royal castle at Windsor.',
        },
      ],
      savingTips: [
        {
          it: 'Sfrutta i grandi musei gratuiti (British Museum, National Gallery, Tate Modern, V&A, Natural History Museum): prenotare lo slot evita file.',
          en: 'Take full advantage of free world-class museums (British Museum, National Gallery, Tate Modern, V&A, Natural History)—just book free timed entry.',
        },
        {
          it: 'Prenota gratis online l’ingresso allo Sky Garden o a Horizon 22 nella City per panorami vertiginosi a costo zero invece di pagare piattaforme care.',
          en: 'Reserve free advance tickets to Sky Garden or Horizon 22 in the City for soaring skyline views instead of paying for pricey observation decks.',
        },
        {
          it: 'Usa gli autobus rossi (tariffa fissa con cambi illimitati entro 60 minuti grazie alla Hopper Fare) e cerca biglietti teatrali last-minute su TodayTix o TKTS.',
          en: 'Ride red buses (flat fare with unlimited transfers within 60 minutes via Hopper Fare) and snag last-minute West End seats through TodayTix or TKTS.',
        },
      ],
      idealPaceNote: {
        it: '5 giorni permettono di scoprire una capitale vastissima suddividendola per aree (Westminster, City & South Bank, South Kensington, East London e Soho/Camden) senza passare metà viaggio in metropolitana.',
        en: '5 days let you tackle this vast capital zone by zone (Westminster, City & South Bank, South Kensington, East London, and Soho/Camden) without spending half your trip underground.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/united-kingdom/london',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $107 budget, $286 comfort, $815 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $107 budget, $286 mid-range, $815 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/London',
        type: 'cost-of-living',
        note: {
          it: 'Indice locale del costo della vita per ristorazione, trasporti TfL e spese quotidiane.',
          en: 'Local cost-of-living benchmarks for dining, TfL public transit, and everyday expenses.',
        },
      },
      {
        name: 'Visit London',
        url: 'https://www.visitlondon.com/',
        type: 'official',
        note: {
          it: 'Guida turistica ufficiale di Londra per musei gratuiti, attrazioni ed eventi.',
          en: 'Official London visitor guide covering free museums, attractions, and seasonal events.',
        },
      },
    ],
  },
  {
    id: 'lisbon',
    name: { it: 'Lisbona', en: 'Lisbon' },
    country: { it: 'Portogallo', en: 'Portugal' },
    countryIsoA3: 'PRT',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    coordinates: { lat: 38.7223, lng: -9.1393 },
    idealDays: 4,
    minDays: 3,
    maxDays: 5,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'La luce atlantica di primavera e autunno esalta gli azulejos e rende piacevoli le salite tra i sette colli senza il caldo estivo.',
      en: 'Crisp Atlantic light in spring and autumn makes the tiled facades glow and keeps climbing the city’s seven hills effortless.',
    },
    vibes: ['culture', 'food', 'history', 'nightlife', 'architecture'],
    tagline: {
      it: 'Tram gialli, facciate di azulejos, belvedere sull’estuario del Tago e la dolce malinconia del fado.',
      en: 'Yellow streetcars, hand-painted azulejos, sunlit Tagus viewpoints, and the soulful melancholy of fado.',
    },
    overview: {
      it: 'Adagiata su colline ripide affacciate sull’estuario del Tago, Lisbona unisce l’anima marinara dei quartieri popolari come Alfama e Mouraria a una scena gastronomica e creativa tra le più vivaci d’Europa, mantenendo un ottimo rapporto qualità-prezzo.',
      en: 'Sprawled across steep hills overlooking the Tagus estuary, Lisbon pairs the maritime soul of Alfama and Mouraria with one of Europe’s liveliest dining and creative scenes—all at welcoming prices.',
    },
    accentColor: '#f59e0b',
    dailyCostsEur: {
      budget: { accommodation: 32, food: 20, transport: 6, activities: 10, extras: 5 },
      comfort: { accommodation: 88, food: 42, transport: 10, activities: 18, extras: 10 },
      luxury: { accommodation: 230, food: 86, transport: 24, activities: 32, extras: 18 },
    },
    mustVisit: [
      {
        name: { it: 'Alfama, Castello di São Jorge e Miradouros', en: 'Alfama, São Jorge Castle & Miradouros' },
        description: {
          it: 'Il labirinto moresco più antico di Lisbona, con terrazze panoramiche come Santa Luzia e Portas do Sol dominate dalla fortezza moresca.',
          en: 'Lisbon’s oldest Moorish maze of cobbled alleys, crowned by sweeping terraced viewpoints like Santa Luzia and the hilltop castle.',
        },
        durationHours: 3.5,
        estimatedCostEur: 15,
        category: { it: 'Storia & Panorami', en: 'History & Views' },
      },
      {
        name: { it: 'Monastero dos Jerónimos e Torre di Belém', en: 'Jerónimos Monastery & Belém Tower' },
        description: {
          it: 'Capolavori UNESCO dello stile manuelino sull’estuario, testimoni dell’epoca delle grandi esplorazioni oceaniche portoghesi.',
          en: 'UNESCO-listed Manueline masterpieces along the riverfront celebrating Portugal’s Age of Discoveries.',
        },
        durationHours: 3.5,
        estimatedCostEur: 18,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Baixa, Chiado e Carmo Convent', en: 'Baixa, Chiado & Carmo Convent' },
        description: {
          it: 'Dalla monumentale Praça do Comércio all’elegante Chiado fino alle suggestive navate gotiche a cielo aperto del Convento do Carmo.',
          en: 'From grand riverside Praça do Comércio up to literary Chiado and the haunting roofless Gothic arches of Carmo Convent.',
        },
        durationHours: 3,
        estimatedCostEur: 7,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Museo Nazionale dell’Azulejo & LX Factory', en: 'National Tile Museum & LX Factory' },
        description: {
          it: 'Cinque secoli di ceramica portoghese in un antico convento e, a ovest, un complesso industriale riconvertito in librerie, design e rooftop.',
          en: 'Five centuries of Portuguese ceramic art inside a former convent, paired with a former textile factory reborn with indie shops and cafés.',
        },
        durationHours: 3,
        estimatedCostEur: 10,
        category: { it: 'Arte & Creatività', en: 'Art & Design' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Pastel de Nata caldo con cannella', en: 'Warm Pastel de Nata' },
        description: {
          it: 'Cestino di pasta sfoglia croccantissima ripieno di crema pasticcera caramellata, da gustare appena sfornato con una spolverata di cannella.',
          en: 'Blistered, ultra-crisp puff pastry cups filled with silky caramelized custard, best eaten warm with a dusting of cinnamon.',
        },
        avgPriceEur: 2,
        whereToTry: { it: 'Pastéis de Belém, Manteigaria (Chiado) o Castro', en: 'Pastéis de Belém, Manteigaria (Chiado), or Castro' },
      },
      {
        dish: { it: 'Bacalhau à Brás & Sardine alla brace', en: 'Bacalhau à Brás & Grilled Sardines' },
        description: {
          it: 'Baccalà sfilacciato con patate paglia, cipolle e uova cremose, oppure sardine grigliate sul carbone profumate d’estate.',
          en: 'Shredded salt cod folded with matchstick potatoes, sweet onions, and soft eggs, or smoky charcoal-grilled sardines.',
        },
        avgPriceEur: 14,
        whereToTry: { it: 'Tascas tradizionali a Mouraria, Alfama o Bica', en: 'Family-run tascas in Mouraria, Alfama, or Bica' },
      },
      {
        dish: { it: 'Bifana & Ginjinha', en: 'Bifana Sandwich & Ginjinha' },
        description: {
          it: 'Panino caldo con fettine sottili di maiale marinate in aglio e vino bianco, accompagnato da un bicchierino di liquore alle amarene.',
          en: 'Warm crusty roll stuffed with garlic-and-white-wine marinated pork slices, followed by a sour-cherry ginjinha liqueur shot.',
        },
        avgPriceEur: 6,
        whereToTry: { it: 'O Trevo (Chiado) e A Ginjinha vicino al Rossio', en: 'O Trevo (Chiado) and A Ginjinha near Rossio' },
      },
    ],
    culture: {
      summary: {
        it: 'Lisbona vive a un ritmo rilassato e caloroso: chioschi (quiosques) sulle piazze panoramiche, tramonti lunghi e serate che sfumano dal fado ai locali del Bairro Alto.',
        en: 'Lisbon moves at a warm, unhurried pace anchored by open-air plaza kiosks (quiosques), lingering sunsets, and nights drifting from fado to Bairro Alto.',
      },
      customs: [
        {
          it: 'Gli stuzzichini portati al tavolo prima di ordinare (couvert: pane, olive, formaggio) non sono gratuiti: paghi solo ciò che consumi.',
          en: 'Table appetizers brought before you order (couvert: bread, olives, cheese) are not free—you only pay for what you eat.',
        },
        {
          it: 'Indossa scarpe con suola antiscivolo: la tipica pavimentazione in pietra bianca e nera (calçada portuguesa) diventa scivolosa in discesa.',
          en: 'Wear grippy shoes: the iconic black-and-white mosaic cobblestones (calçada portuguesa) can be surprisingly slick on steep hills.',
        },
        {
          it: 'Durante un’esibizione di fado vige il silenzio assoluto (“Silêncio, que se vai cantar o fado!”) per rispetto dei musicisti.',
          en: 'Complete silence is expected while fado is being sung (“Silêncio, que se vai cantar o fado!”) out of respect for the performers.',
        },
      ],
      phrase: {
        local: 'Um café e um pastel de nata, se faz favor',
        pronunciation: 'oom kah-FEH ee oom pahsh-TEHL duh NAH-tah, suh fahzh fah-VOHR',
        meaning: { it: 'Un espresso e un pastel de nata, per favore', en: 'An espresso and a custard tart, please' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Traghetto da Cais do Sodré a Cacilhas al tramonto: 10 minuti sul Tago per cenare pesce fresco vista skyline di Lisbona.',
          en: 'Ferry from Cais do Sodré to Cacilhas at sunset: a 10-minute river crossing for seafood dinners looking back at Lisbon’s glowing hills.',
        },
        {
          it: 'Miradouro da Senhora do Monte e quartiere Graça: meno affollato rispetto a Santa Luzia e con la vista più ampia sulla città.',
          en: 'Miradouro da Senhora do Monte and Graça neighborhood: calmer than central viewpoints with the widest panorama over town.',
        },
        {
          it: 'Casa do Alentejo nascosta vicino al Rossio: un anonimo portone che apre su un sorprendente cortile neomoresco pieno di azulejos.',
          en: 'Casa do Alentejo off Rossio: an unassuming doorway concealing a jaw-dropping Neo-Moorish courtyard wrapped in colorful tiles.',
        },
      ],
      dayTrips: [
        {
          it: 'Sintra (40 min di treno dal Rossio): palazzi fiabeschi tra le foreste come il Palácio da Pena e i pozzi iniziatici di Quinta da Regaleira.',
          en: 'Sintra (40 min by train from Rossio): fairy-tale hilltop palaces in misty woods, including colorful Pena Palace and Quinta da Regaleira.',
        },
        {
          it: 'Cascais e Cabo da Roca (40 min lungo la costa): borgo balneare elegante, piste ciclabili sull’oceano e il punto più occidentale d’Europa continentale.',
          en: 'Cascais & Cabo da Roca (40 min coastal train): an airy seaside town, ocean bike paths, and mainland Europe’s westernmost cliffs.',
        },
      ],
      savingTips: [
        {
          it: 'Carica la tessera Navegante con il biglietto 24h (circa 7 €): include metro, bus, tram storici (anche il 28) e l’Elevador de Santa Justa.',
          en: 'Load a 24-hour Navegante transit pass (~7 €): it covers metro, buses, historic trams (including Tram 28), and the Santa Justa Lift.',
        },
        {
          it: 'Cerca il “prato do dia” a pranzo nelle tascas locali: zuppa, piatto principale e caffè spesso restano sotto i 10–12 €.',
          en: 'Look for the weekday “prato do dia” lunch special in neighborhood tascas—soup, main, and coffee often stay under 10–12 €.',
        },
        {
          it: 'Prendi il Tram 28 molto presto la mattina (prima delle 8:30) o usa il meno affollato Tram 12E per goderti il percorso senza code.',
          en: 'Board Tram 28 early (before 8:30 AM) or ride the quieter Tram 12E loop to enjoy vintage streetcar charm without long queues.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni sono la durata ideale: tre giornate per assaporare con calma i quartieri collinari, Belém e le serate di fado, più una giornata intera dedicata alla magica gita a Sintra.',
        en: '4 days hit the sweet spot: three relaxed days for the hilly neighborhoods, Belém, and fado evenings, plus a dedicated full day for the magical train trip to Sintra.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/portugal/lisbon',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $80 budget, $183 comfort, $425 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $80 budget, $183 mid-range, $425 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Lisbon',
        type: 'cost-of-living',
        note: {
          it: 'Riferimenti locali su pasti in tasca, trasporti Carris/Metro e prezzi medi in città.',
          en: 'Local price benchmarks for dining, Carris/Metro fares, and everyday city costs.',
        },
      },
      {
        name: 'Visit Lisboa',
        url: 'https://www.visitlisboa.com/',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di Lisbona per Lisboa Card, musei e percorsi locali.',
          en: 'Official Lisbon tourism board covering Lisboa Card, monuments, and city routes.',
        },
      },
    ],
  },
  {
    id: 'barcelona',
    name: { it: 'Barcellona', en: 'Barcelona' },
    country: { it: 'Spagna', en: 'Spain' },
    countryIsoA3: 'ESP',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: false,
    coordinates: { lat: 41.3874, lng: 2.1686 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Maggio, giugno e settembre combinano mare balneabile, serate tiepide sulle terrazze e meno afa rispetto a luglio e agosto.',
      en: 'May, June, and September combine swimmable Mediterranean water, balmy terrace nights, and fewer crowds than peak July–August.',
    },
    vibes: ['architecture', 'beach', 'food', 'nightlife', 'culture'],
    tagline: {
      it: 'Genio modernista di Gaudí, vicoli gotici medievali, tapas al tramonto e spiagge urbane sul Mediterraneo.',
      en: 'Gaudí’s Modernista imagination, medieval Gothic alleys, sunset tapas, and golden urban beaches on the Mediterranean.',
    },
    overview: {
      it: 'Capitale della Catalogna, Barcellona fonde la visione architettonica unica di Antoni Gaudí con un’energia mediterranea contagiosa: mercati coperti coloratissimi, piazze alberate nell’Eixample e a Gràcia, e chilometri di lungomare soleggiato.',
      en: 'Catalonia’s vibrant capital blends Antoni Gaudí’s surreal architecture with infectious Mediterranean energy—colorful food markets, leafy plazas in Eixample and Gràcia, and miles of sun-drenched coastline.',
    },
    accentColor: '#f97316',
    dailyCostsEur: {
      budget: { accommodation: 32, food: 18, transport: 5, activities: 10, extras: 5 },
      comfort: { accommodation: 96, food: 44, transport: 10, activities: 19, extras: 10 },
      luxury: { accommodation: 280, food: 102, transport: 26, activities: 40, extras: 22 },
    },
    mustVisit: [
      {
        name: { it: 'Sagrada Família', en: 'Sagrada Família' },
        description: {
          it: 'La basilica incompiuta di Antoni Gaudí, dove colonne arborescenti e vetrate policrome creano una foresta di luce unica al mondo.',
          en: 'Antoni Gaudí’s soaring unfinished basilica, where tree-like columns and vivid stained glass bathe the nave in rainbow light.',
        },
        durationHours: 2.5,
        estimatedCostEur: 26,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Park Güell e Case Moderniste dell’Eixample', en: 'Park Güell & Eixample Modernista Houses' },
        description: {
          it: 'I mosaici trencadís panoramici di Park Güell abbinati alle facciate organiche di Casa Batlló e La Pedrera su Passeig de Gràcia.',
          en: 'Gaudí’s mosaic-tiled hilltop park paired with the undulating facades of Casa Batlló and La Pedrera along Passeig de Gràcia.',
        },
        durationHours: 4,
        estimatedCostEur: 38,
        category: { it: 'Modernismo', en: 'Modernisme' },
      },
      {
        name: { it: 'Barri Gòtic, El Born e Museo Picasso', en: 'Gothic Quarter, El Born & Picasso Museum' },
        description: {
          it: 'Vicoli medievali, la Cattedrale di Santa Maria del Mar e i palazzi nobiliari che custodiscono le opere giovanili di Picasso.',
          en: 'Atmospheric medieval lanes, Santa Maria del Mar basilica, and five noble palaces housing Picasso’s formative works.',
        },
        durationHours: 3.5,
        estimatedCostEur: 14,
        category: { it: 'Storia & Arte', en: 'History & Art' },
      },
      {
        name: { it: 'Collina di Montjuïc e Fondazione Joan Miró', en: 'Montjuïc Hill & Joan Miró Foundation' },
        description: {
          it: 'Giardini botanici, panorami sul porto, il Padiglione di Mies van der Rohe e la luminosa galleria dedicata a Joan Miró.',
          en: 'Botanical gardens, sweeping harbor views, the Mies van der Rohe Pavilion, and the sunlit museum celebrating Joan Miró.',
        },
        durationHours: 3.5,
        estimatedCostEur: 15,
        category: { it: 'Cultura & Panorami', en: 'Culture & Views' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Tapas Catalane: Bomba, Patatas Bravas & Pa amb Tomàquet', en: 'Catalan Tapas: Bomba, Bravas & Pa amb Tomàquet' },
        description: {
          it: 'Pane tostato strofinato con pomodoro maturo e olio extravergine, crocchette piccanti della Barceloneta e patate con salsa brava.',
          en: 'Toasted bread rubbed with ripe tomato and olive oil, spicy Barceloneta potato-meat bombas, and crispy bravas.',
        },
        avgPriceEur: 16,
        whereToTry: { it: 'Bar El Xampanyet (El Born) o La Cova Fumada (Barceloneta)', en: 'El Xampanyet (El Born) or La Cova Fumada (Barceloneta)' },
      },
      {
        dish: { it: 'Fideuà o Arroz Negro di Mare', en: 'Seafood Fideuà or Arroz Negro' },
        description: {
          it: 'Variante catalana della paella con tagliolini tostati o riso al nero di seppia, servita con salsa aioli fatta in casa.',
          en: 'Catalonia’s coastal answer to paella made with toasted short noodles or squid-ink rice, topped with garlicky aioli.',
        },
        avgPriceEur: 22,
        whereToTry: { it: 'Can Solé (Barceloneta) o Xiringuito Escribà sul mare', en: 'Can Solé (Barceloneta) or beachfront Xiringuito Escribà' },
      },
      {
        dish: { it: 'Vermut della Casa & Frutti di Mare al Mercato', en: 'House Vermouth & Market Seafood' },
        description: {
          it: 'Il rito domenicale di “fer el vermut” con olive, acciughe e patatine prima di pranzo, o pesce freschissimo al banco dei mercati.',
          en: 'The beloved ritual of “fer el vermut” with olives and anchovies before lunch, or grilled market-fresh seafood at the counter.',
        },
        avgPriceEur: 12,
        whereToTry: { it: 'Mercat de Sant Antoni, Mercat de Santa Caterina o Morro Fi', en: 'Sant Antoni Market, Santa Caterina Market, or Morro Fi' },
      },
    ],
    culture: {
      summary: {
        it: 'Barcellona ha una forte identità catalana, orgogliosa della propria lingua, del design e di ritmi sociali tardivi che riempiono le piazze fino a mezzanotte.',
        en: 'Barcelona pulses with proud Catalan identity, cutting-edge design, and late Mediterranean schedules that keep plazas humming past midnight.',
      },
      customs: [
        {
          it: 'Gli orari dei pasti sono spostati in avanti: il pranzo è tra le 14:00 e le 15:30, la cena raramente inizia prima delle 21:00.',
          en: 'Meal times run late: lunch typically falls between 2:00 and 3:30 PM, and locals rarely sit down for dinner before 9:00 PM.',
        },
        {
          it: 'Un semplice “Bon dia” o “Gràcies” in catalano è molto apprezzato dai residenti (tutti parlano anche spagnolo).',
          en: 'A friendly “Bon dia” or “Gràcies” in Catalan is warmly appreciated by locals (everyone speaks Spanish as well).',
        },
        {
          it: 'Presta particolare attenzione a zaini e telefoni lungo La Rambla, in metro e in spiaggia: è la zona più sensibile ai borseggi.',
          en: 'Keep bags zipped and phones secure along La Rambla, on the metro, and at the beach, where pickpockets are most active.',
        },
      ],
      phrase: {
        local: 'Bon dia, moltes gràcies!',
        pronunciation: 'bohn DEE-ah, MOHL-tehs GRAH-syehs',
        meaning: { it: 'Buongiorno, molte grazie! (in catalano)', en: 'Good morning, thank you very much! (in Catalan)' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Recinte Modernista de Sant Pau: un immenso ospedale Art Nouveau di Domènech i Montaner, splendido e molto meno affollato delle opere di Gaudí.',
          en: 'Recinte Modernista de Sant Pau: a dazzling Art Nouveau hospital complex with far smaller crowds than Gaudí’s sites.',
        },
        {
          it: 'Quartiere di Vila de Gràcia: ex borgo indipendente fatto di piazzette intime (Plaça del Sol, Plaça de la Virreina), botteghe e cinema d’essai.',
          en: 'Vila de Gràcia: a former village of intimate leafy squares (Plaça del Sol, Plaça de la Virreina), indie boutiques, and local cafés.',
        },
        {
          it: 'Bunkers del Carmel (Turó de la Rovira) al mattino presto per una vista a 360 gradi su tutta la scacchiera dell’Eixample fino al mare.',
          en: 'Bunkers del Carmel (Turó de la Rovira) in the morning for sweeping 360-degree views across Eixample’s grid out to the sea.',
        },
      ],
      dayTrips: [
        {
          it: 'Monastero di Montserrat (1 ora tra treno e cremagliera): santuario benedettino incastonato tra spettacolari pinnacoli rocciosi.',
          en: 'Montserrat Monastery (1 hr by train & rack railway): a dramatic mountaintop Benedictine abbey cradled by jagged rock spires.',
        },
        {
          it: 'Girona o Sitges (40 min in treno): borgo medievale ebraico e ponti colorati a Girona, oppure spiagge e case bianche a Sitges.',
          en: 'Girona or Sitges (40 min by train): medieval Jewish Quarter lanes and colorful river houses in Girona, or sunny beaches in Sitges.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista la tessera T-Casual (10 corse a circa 12 € su metro, bus e tram): imbattibile rispetto ai biglietti singoli.',
          en: 'Buy a T-Casual card (10 rides for ~12 € across metro, buses, and trams)—far cheaper than single tickets.',
        },
        {
          it: 'Prenota Sagrada Família e Park Güell in anticipo online ed evita i ristoranti turistici su La Rambla scegliendo i “menú del día” a pranzo.',
          en: 'Book Sagrada Família and Park Güell online in advance, and skip La Rambla tourist traps for weekday “menú del día” lunch deals.',
        },
        {
          it: 'Molti musei (tra cui Museo Picasso, MNAC e MUHBA) offrono l’ingresso gratuito la prima domenica del mese o la domenica pomeriggio.',
          en: 'Many museums—including Picasso Museum, MNAC, and MUHBA—offer free entry on the first Sunday of the month or Sunday afternoons.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni permettono di distribuire con respiro le grandi opere di Gaudí, i quartieri storici, un pomeriggio di relax tra spiaggia e Montjuïc e una cena lunga di tapas senza fretta.',
        en: '4 days let you pace Gaudí’s architectural icons alongside the Gothic Quarter, a relaxed beach-and-Montjuïc afternoon, and unhurried tapas nights.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/spain/barcelona',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $76 budget, $195 comfort, $513 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $76 budget, $195 mid-range, $513 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Barcelona',
        type: 'cost-of-living',
        note: {
          it: 'Dati locali sul costo di ristorazione, trasporti TMB e spesa quotidiana a Barcellona.',
          en: 'Local cost-of-living figures for Barcelona restaurants, TMB transit, and daily prices.',
        },
      },
      {
        name: 'Sagrada Família',
        url: 'https://sagradafamilia.org/en/',
        type: 'official',
        note: {
          it: 'Portale ufficiale della Basilica per biglietti d’ingresso, torri e orari di visita.',
          en: 'Official Basilica website for timed tickets, tower access, and visiting hours.',
        },
      },
    ],
  },
  {
    id: 'amsterdam',
    name: { it: 'Amsterdam', en: 'Amsterdam' },
    country: { it: 'Paesi Bassi', en: 'Netherlands' },
    countryIsoA3: 'NLD',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    coordinates: { lat: 52.3676, lng: 4.9041 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [4, 5, 6, 9],
    bestSeasonNote: {
      it: 'Aprile e maggio portano la fioritura dei tulipani, mentre giugno e settembre regalano lunghe giornate luminose perfette per i canali in bici.',
      en: 'April and May bring famous tulip blooms, while June and September offer long, luminous days ideal for cycling along the canals.',
    },
    vibes: ['culture', 'architecture', 'nightlife', 'history'],
    tagline: {
      it: 'Anelli di canali seicenteschi, capolavori dei maestri olandesi, biciclette ovunque e caffè intimi sull’acqua.',
      en: 'Seventeenth-century canal rings, Dutch Old Masters, endless bicycles, and cozy waterfront cafés.',
    },
    overview: {
      it: 'Compatta e straordinariamente fotogenica, Amsterdam incanta con le sue case a timpano strette lungo i canali UNESCO, musei di densità artistica rara al mondo e una cultura progressista, verde e a misura di bicicletta.',
      en: 'Compact and endlessly photogenic, Amsterdam charms with its gabled Golden Age canal houses, astonishing museum density, and a progressive, green, bicycle-first way of life.',
    },
    accentColor: '#0ea5e9',
    dailyCostsEur: {
      budget: { accommodation: 40, food: 22, transport: 6, activities: 12, extras: 5 },
      comfort: { accommodation: 116, food: 50, transport: 12, activities: 25, extras: 12 },
      luxury: { accommodation: 332, food: 118, transport: 31, activities: 46, extras: 24 },
    },
    mustVisit: [
      {
        name: { it: 'Rijksmuseum', en: 'Rijksmuseum' },
        description: {
          it: 'Il grande museo nazionale dedicato al Secolo d’Oro olandese, con la Ronda di Notte di Rembrandt e i dipinti luminosi di Vermeer.',
          en: 'The grand national museum of the Dutch Golden Age, starring Rembrandt’s The Night Watch and Vermeer’s luminous interiors.',
        },
        durationHours: 3,
        estimatedCostEur: 23,
        category: { it: 'Museo', en: 'Museum' },
      },
      {
        name: { it: 'Museo Van Gogh', en: 'Van Gogh Museum' },
        description: {
          it: 'La più vasta collezione al mondo di dipinti, disegni e lettere di Vincent van Gogh, raccontati lungo tutta la sua parabola artistica.',
          en: 'The world’s largest collection of Vincent van Gogh’s paintings, drawings, and letters, tracing his dramatic artistic evolution.',
        },
        durationHours: 2.5,
        estimatedCostEur: 22,
        category: { it: 'Arte', en: 'Art' },
      },
      {
        name: { it: 'Casa di Anna Frank e Quartiere Jordaan', en: 'Anne Frank House & Jordaan District' },
        description: {
          it: 'Il commovente alloggio segreto sul Prinsengracht, seguito dalle botteghe indipendenti, gallerie e cortili nascosti del Jordaan.',
          en: 'The deeply moving Secret Annex on Prinsengracht, surrounded by Jordaan’s indie galleries, cozy cafés, and quiet hidden courtyards.',
        },
        durationHours: 3,
        estimatedCostEur: 16,
        category: { it: 'Storia & Quartieri', en: 'History & Districts' },
      },
      {
        name: { it: 'Crociera sui Canali & De Negen Straatjes', en: 'Canal Cruise & The Nine Streets' },
        description: {
          it: 'Navigazione in barca elettrica sotto i ponti illuminati del Grachtengordel e passeggiata tra le nove stradine trasversali più eleganti.',
          en: 'An electric boat glide beneath the UNESCO canal bridges followed by browsing the boutique-lined Nine Streets.',
        },
        durationHours: 2.5,
        estimatedCostEur: 20,
        category: { it: 'Esperienza', en: 'Experience' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Stroopwafel caldi & Poffertjes', en: 'Fresh Stroopwafel & Poffertjes' },
        description: {
          it: 'Cialde sottili ripiene di caramello caldo preparate al momento sui mercati, e mini pancake soffici con burro e zucchero a velo.',
          en: 'Thin griddled waffles pressed warm around spiced caramel syrup, plus pillowy buckwheat mini-pancakes dusted with powdered sugar.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Mercato Albert Cuyp (De Pijp) o Van Wonderen', en: 'Albert Cuyp Market (De Pijp) or street stalls' },
      },
      {
        dish: { it: 'Bitterballen & Birra Artigianale in Bruin Café', en: 'Bitterballen & Craft Beer in a Brown Café' },
        description: {
          it: 'Crocchette bollenti di ragù di manzo servite con senape forte nei tradizionali pub foderati in legno scuro (“bruine kroegen”).',
          en: 'Crisp, molten beef-ragout croquettes dipped in sharp mustard inside centuries-old timber-paneled “brown cafés.”',
        },
        avgPriceEur: 12,
        whereToTry: { it: 'Café ’t Smalle (Jordaan), Café Hoppe o Brouwerij ’t IJ', en: 'Café ’t Smalle (Jordaan), Café Hoppe, or Brouwerij ’t IJ' },
      },
      {
        dish: { it: 'Rijsttafel Indonesiana & Aringa Olandese (Haring)', en: 'Indonesian Rijsttafel & Dutch Raw Herring' },
        description: {
          it: 'Eredità storica coloniale, la tavola di riso indonesiana offre una dozzina di piattini speziati; a pranzo prova il panino con aringa e cipolla.',
          en: 'A beloved heritage feast of spiced Indonesian small plates paired with rice; for a quick bite, try fresh maatjesharing with onions and pickles.',
        },
        avgPriceEur: 26,
        whereToTry: { it: 'Tempo Doeloe, Blauw o Frens Haringhandel', en: 'Tempo Doeloe, Restaurant Blauw, or Frens Haringhandel' },
      },
    ],
    culture: {
      summary: {
        it: 'Gli olandesi sono diretti, pratici e profondamente legati al concetto di “gezelligheid” (calore conviviale) e alla mobilità ciclabile quotidiana.',
        en: 'Dutch culture blends refreshing directness, cycling-first pragmatism, and “gezelligheid”—a cozy, convivial warmth shared in cafés and living rooms.',
      },
      customs: [
        {
          it: 'Non camminare mai sulle piste ciclabili rosse: le biciclette hanno sempre la precedenza e procedono velocissime.',
          en: 'Never step or linger on the red brick bike lanes—cyclists have priority and ride much faster than visitors expect.',
        },
        {
          it: 'Quasi tutti i negozi, tram e musei accettano solo pagamenti elettronici (carte contactless); il contante è spesso rifiutato.',
          en: 'Most cafés, trams, and museums are card-only (“alleen pinnen”), so carry a contactless card or mobile wallet.',
        },
        {
          it: 'Prenota la Casa di Anna Frank e il Museo Van Gogh con settimane di anticipo: i biglietti non si vendono sul posto e vanno esauriti in fretta.',
          en: 'Reserve Anne Frank House and Van Gogh Museum weeks ahead; neither sells walk-up tickets and both regularly sell out.',
        },
      ],
      phrase: {
        local: 'Dank je wel — wat gezellig!',
        pronunciation: 'dahnk yuh vehl — vaht khe-ZEH-likh',
        meaning: { it: 'Grazie mille — che atmosfera accogliente!', en: 'Thank you — how cozy and lovely!' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Begijnhof: uno dei cortili medievali più antichi e silenziosi della città, con la casa in legno più vecchia di Amsterdam.',
          en: 'Begijnhof: a hushed medieval courtyard tucked behind a wooden door, home to Amsterdam’s oldest surviving timber house.',
        },
        {
          it: 'Traghetto gratuito per Amsterdam Noord e NDSM Wharf: ex cantieri navali trasformati in hub di street art, bar sulla spiaggia e mercatini.',
          en: 'Free ferry across the IJ to NDSM Wharf in Amsterdam Noord: former shipyards reborn with giant murals, waterside bars, and flea markets.',
        },
        {
          it: 'Brouwerij ’t IJ: birrificio artigianale ricavato accanto a un autentico mulino a vento in legno nel quartiere Oost.',
          en: 'Brouwerij ’t IJ: a lively craft brewery tucked right beneath a historic wooden windmill in Amsterdam Oost.',
        },
      ],
      dayTrips: [
        {
          it: 'Zaanse Schans o Haarlem (20 min in treno): mulini a vento storici sul fiume Zaan oppure la raffinata città sorella di Haarlem con il museo Frans Hals.',
          en: 'Zaanse Schans or Haarlem (20 min by train): historic working windmills along the Zaan river, or charming canal-lined Haarlem.',
        },
        {
          it: 'Giardini di Keukenhof (aprile-maggio) o Utrecht (30 min in treno): distese di tulipani in primavera, o i canali su due livelli di Utrecht tutto l’anno.',
          en: 'Keukenhof Gardens (Apr–May) or Utrecht (30 min by train): dazzling spring tulip fields, or Utrecht’s unique two-level wharf canals year-round.',
        },
      ],
      savingTips: [
        {
          it: 'I traghetti blu-bianchi dietro Centraal Station verso Amsterdam Noord sono completamente gratuiti 24 ore su 24.',
          en: 'The blue-and-white ferries behind Centraal Station across the IJ river to Amsterdam Noord are 100% free around the clock.',
        },
        {
          it: 'Esplora il centro a piedi (è molto compatto) e noleggia la bici solo per un giorno verso i parchi e Noord; usa i mercati come Albert Cuyp per pranzi gustosi ed economici.',
          en: 'Walk the compact canal ring and rent a bike for just one day to explore parks and Noord; graze on affordable lunches at Albert Cuyp Market.',
        },
        {
          it: 'Valuta la I amsterdam City Card solo se visiti 3+ musei e crociera in 48–72 ore (nota: non include il Museo Van Gogh né Anna Frank).',
          en: 'Only buy the I amsterdam City Card if you plan 3+ included museums plus a canal cruise in 48–72 hrs (note: Van Gogh & Anne Frank are excluded).',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono perfetti per Amsterdam grazie alle sue dimensioni raccolte: un giorno per Museumplein, uno per Jordaan, canali e Anna Frank, e il terzo per De Pijp, Noord o una rapida gita ai mulini.',
        en: '3 days are ideal for compact Amsterdam: one day for Museumplein’s masterpieces, one for Jordaan, canals, and Anne Frank, and a third for De Pijp, Noord, or a quick windmill escape.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/netherlands/amsterdam',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $93 budget, $235 comfort, $601 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $93 budget, $235 mid-range, $601 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Amsterdam',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per ristoranti, trasporti GVB e spese quotidiane ad Amsterdam.',
          en: 'Local price benchmarks for Amsterdam dining, GVB transit, and everyday costs.',
        },
      },
      {
        name: 'I amsterdam',
        url: 'https://www.iamsterdam.com/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Amsterdam per musei, City Card e trasporti.',
          en: 'Official Amsterdam tourism portal for museums, City Card details, and transit info.',
        },
      },
    ],
  },
  {
    id: 'reykjavik',
    name: { it: 'Reykjavik', en: 'Reykjavik' },
    country: { it: 'Islanda', en: 'Iceland' },
    countryIsoA3: 'ISL',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    coordinates: { lat: 64.1466, lng: -21.9426 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [6, 7, 8, 9, 2, 3],
    bestSeasonNote: {
      it: 'Estate (giugno-agosto) per il sole di mezzanotte e le strade aperte; febbraio-marzo e settembre-ottobre per l’aurora boreale con giornate non troppo brevi.',
      en: 'Summer (June–August) brings midnight sun and open highland roads; Feb–Mar and Sep–Oct pair Northern Lights chases with decent daylight.',
    },
    vibes: ['nature', 'adventure', 'culture', 'architecture'],
    tagline: {
      it: 'La capitale più a nord del mondo: case colorate in lamiera, piscine geotermali e porta d’accesso a ghiacciai, geyser e aurore.',
      en: 'The world’s northernmost capital: colorful corrugated houses, steaming geothermal pools, and the gateway to geysers, glaciers, and auroras.',
    },
    overview: {
      it: 'Piccola, sicura e sorprendentemente creativa, Reykjavik combina una scena musicale e di design nordico vivissima con il privilegio unico di poter raggiungere cascate imponenti, campi di lava e lagune termali in meno di un’ora dal centro.',
      en: 'Intimate, ultra-safe, and fiercely creative, Reykjavik blends thriving Nordic music, coffee, and design culture with immediate access to thundering waterfalls, lava fields, and steaming geothermal lagoons.',
    },
    accentColor: '#14b8a6',
    dailyCostsEur: {
      budget: { accommodation: 48, food: 28, transport: 11, activities: 15, extras: 6 },
      comfort: { accommodation: 140, food: 66, transport: 24, activities: 34, extras: 13 },
      luxury: { accommodation: 465, food: 170, transport: 68, activities: 82, extras: 34 },
    },
    mustVisit: [
      {
        name: { it: 'Hallgrímskirkja e Laugavegur', en: 'Hallgrímskirkja & Laugavegur Street' },
        description: {
          it: 'La chiesa modernista ispirata alle colonne di basalto vulcanico, con ascensore panoramico sui tetti colorati e la via creativa di Rainbow Street.',
          en: 'The soaring church inspired by volcanic basalt columns, offering rooftop views over colorful tin roofs and bustling Rainbow Street.',
        },
        durationHours: 2,
        estimatedCostEur: 10,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Harpa Concert Hall e Scultura Sun Voyager', en: 'Harpa Concert Hall & Sun Voyager' },
        description: {
          it: 'La spettacolare facciata a nido d’ape in vetro firmata Olafur Eliasson sul porto vecchio, a pochi passi dalla nave vichinga stilizzata sul mare.',
          en: 'Olafur Eliasson’s shimmering honeycomb glass concert hall on the Old Harbour, a short coastal walk from the iconic Sun Voyager sculpture.',
        },
        durationHours: 2,
        estimatedCostEur: 0,
        category: { it: 'Design & Porto', en: 'Design & Harbour' },
      },
      {
        name: { it: 'Sky Lagoon o Piscina Geotermale Municipale', en: 'Sky Lagoon or Local Geothermal Pool' },
        description: {
          it: 'Il rito islandese per eccellenza: immergersi in acque calde geotermali all’aperto vista oceano, alternando sauna e nebbia fredda.',
          en: 'Iceland’s defining ritual: soaking in steaming outdoor geothermal waters overlooking the Atlantic, cycling between sauna and cold plunge.',
        },
        durationHours: 3,
        estimatedCostEur: 75,
        category: { it: 'Benessere', en: 'Geothermal Spa' },
      },
      {
        name: { it: 'Perlan — Wonders of Iceland & Grotta di Ghiaccio', en: 'Perlan — Wonders of Iceland & Ice Cave' },
        description: {
          it: 'Museo interattivo su vulcani, ghiacciai e aurora boreale con una vera grotta di ghiaccio indoor e terrazza panoramica a 360°.',
          en: 'Interactive exhibits on volcanoes, glaciers, and the aurora featuring a real indoor ice cave and a 360-degree observation deck.',
        },
        durationHours: 2.5,
        estimatedCostEur: 38,
        category: { it: 'Natura & Scienza', en: 'Nature & Science' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Pylsur (Hot Dog Islandese di Agnello)', en: 'Bæjarins Beztu Pylsur (Icelandic Hot Dog)' },
        description: {
          it: 'Lo street food più celebre e conveniente del paese: würstel di agnello con cipolle crude e croccanti, remoulade e senape dolce.',
          en: 'Iceland’s iconic budget street bite: a snappy lamb hot dog loaded with raw and crispy onions, remoulade, and sweet brown mustard.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Chiosco Bæjarins Beztu Pylsur vicino al porto', en: 'Bæjarins Beztu Pylsur stand near the Old Harbour' },
      },
      {
        dish: { it: 'Kjötsúpa (Zuppa di Agnello) o Plokkfiskur', en: 'Kjötsúpa (Lamb Soup) or Plokkfiskur' },
        description: {
          it: 'Zuppa rustica e fumante di agnello allevato allo stato brado con verdure di radice, oppure cremoso sformato di merluzzo con pane di segale dolce.',
          en: 'Hearty, warming free-range lamb soup with root vegetables, or creamy mashed cod stew served with dark, sweet geothermal rye bread.',
        },
        avgPriceEur: 22,
        whereToTry: { it: 'Café Loki (di fronte a Hallgrímskirkja) o Svarta Kaffið', en: 'Café Loki (facing Hallgrímskirkja) or Svarta Kaffið' },
      },
      {
        dish: { it: 'Snúður alla Cannella & Pesce Artico del Giorno', en: 'Cinnamon Snúður & Fresh Arctic Char' },
        description: {
          it: 'Girella islandese soffice e speziata al mattino in forni artigianali, e salmerino artico o merluzzo freschissimo a cena.',
          en: 'Fluffy, spiced Icelandic cinnamon rolls fresh from artisan bakeries in the morning, and ultra-fresh Arctic char or cod at dinner.',
        },
        avgPriceEur: 28,
        whereToTry: { it: 'Brauð & Co (pane e snúður) e Messinn o Seabaron sul porto', en: 'Brauð & Co (bakery) and Messinn or Seabaron by the harbour' },
      },
    ],
    culture: {
      summary: {
        it: 'La società islandese è egalitaria, profondamente connessa alla natura estrema e animata dalle piscine di quartiere, vero salotto sociale della città.',
        en: 'Icelandic society is warm, egalitarian, and deeply tuned to wild nature—with neighborhood geothermal pools serving as the city’s real living room.',
      },
      customs: [
        {
          it: 'Prima di entrare in qualsiasi piscina pubblica o laguna è obbligatoria una doccia completa senza costume per mantenere l’acqua quasi priva di cloro.',
          en: 'Showering thoroughly without a swimsuit before entering any public pool or lagoon is mandatory so the water stays nearly chlorine-free.',
        },
        {
          it: 'La mancia non è attesa né consueta in Islanda, poiché il servizio è già incluso nei prezzi.',
          en: 'Tipping is neither expected nor customary in Iceland, as service charges are already built into prices.',
        },
        {
          it: 'L’acqua del rubinetto è purissima acqua glaciale (l’acqua calda può avere un lieve odore naturale di zolfo geotermale): non serve comprare bottiglie.',
          en: 'Cold tap water is pure glacial spring water (hot water carries a faint, harmless geothermal sulfur scent)—never buy bottled water.',
        },
      ],
      phrase: {
        local: 'Takk fyrir!',
        pronunciation: 'tahk FIH-rihr',
        meaning: { it: 'Grazie mille!', en: 'Thank you very much!' },
      },
      localCurrency: 'ISK (kr)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Sundhöllin o Vesturbæjarlaug: piscine geotermali frequentate dai residenti con vasche bollenti all’aperto a meno di 10 €.',
          en: 'Sundhöllin or Vesturbæjarlaug: beloved neighborhood geothermal pools with steaming hot pots for under 10 €.',
        },
        {
          it: 'Faro di Grótta a Seltjarnarnes: riserva naturale sull’estrema punta ovest di Reykjavik, perfetta per tramonti oceanici e aurore boreali.',
          en: 'Grótta Lighthouse on Seltjarnarnes peninsula: a windswept coastal reserve at the city’s western tip, prime for sunsets and Northern Lights.',
        },
        {
          it: 'Quartiere Grandi sul Porto Vecchio: ex magazzini della pesca riconvertiti in torrefazioni, gelaterie, gallerie e ristoranti di mare.',
          en: 'Grandi Harbour District: converted fish-packing warehouses now housing micro-roasteries, artisan ice cream shops, and seafood spots.',
        },
      ],
      dayTrips: [
        {
          it: 'Circolo d’Oro (anello in giornata): il parco tettonico di Þingvellir, il geyser attivo Strokkur e la possente cascata Gullfoss.',
          en: 'The Golden Circle (full-day loop): Þingvellir’s tectonic rift valley, the erupting Strokkur geyser, and thundering Gullfoss waterfall.',
        },
        {
          it: 'Costa Sud fino a Vík (giornata intera): le cascate Seljalandsfoss e Skógafoss e la spiaggia nera vulcanica di Reynisfjara.',
          en: 'South Coast to Vík (full day): Seljalandsfoss and Skógafoss waterfalls plus the dramatic black-sand basalt beach of Reynisfjara.',
        },
      ],
      savingTips: [
        {
          it: 'Fai la spesa nei supermercati Bónus o Krónan (soprattutto colazioni e pranzi al sacco) e sfrutta le piscine comunali invece delle sole spa di lusso.',
          en: 'Shop at Bónus or Krónan supermarkets for breakfasts and road-trip lunches, and enjoy municipal pools instead of only luxury lagoons.',
        },
        {
          it: 'Usa l’app locale “Appy Hour” per scoprire gli orari di happy hour in centro, dove birra e vino costano quasi la metà.',
          en: 'Check local happy-hour deals in downtown bars between 4 and 7 PM, when craft beer and wine often drop to nearly half price.',
        },
        {
          it: 'Bevi esclusivamente acqua di rubinetto (è tra le più pure al mondo) e approfitta dei menu pranzo feriali nei ristoranti del porto.',
          en: 'Drink cold tap water everywhere (among the purest on Earth) and book sit-down meals at weekday lunch specials rather than dinner.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni sono il compromesso ideale usando Reykjavik come base: un giorno pieno per esplorare la capitale e le sue terme, più tre giornate per Circolo d’Oro, Costa Sud e penisola di Reykjanes o Snæfellsnes.',
        en: '4 days make Reykjavik the ideal base: one full day for the city and geothermal pools, plus three unforgettable day trips covering the Golden Circle, South Coast, and Reykjanes or Snæfellsnes.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/iceland/reykjavik',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $118 budget, $302 comfort, $893 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $118 budget, $302 mid-range, $893 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Reykjavik',
        type: 'cost-of-living',
        note: {
          it: 'Indice locale dei prezzi per ristorazione, alimentari e trasporti a Reykjavik.',
          en: 'Local cost-of-living data for Reykjavik dining, groceries, and public transport.',
        },
      },
      {
        name: 'Visit Reykjavik',
        url: 'https://visitreykjavik.is/',
        type: 'official',
        note: {
          it: 'Guida ufficiale di Reykjavik con piscine geotermali municipali, City Card ed eventi.',
          en: 'Official Reykjavik visitor guide covering municipal geothermal pools, City Card, and events.',
        },
      },
    ],
  },
  {
    id: 'prague',
    name: { it: 'Praga', en: 'Prague' },
    country: { it: 'Repubblica Ceca', en: 'Czech Republic' },
    countryIsoA3: 'CZE',
    continent: 'europe',
    zoneId: 'eastern-med-europe',
    isCapital: true,
    coordinates: { lat: 50.0755, lng: 14.4378 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno avvolgono le cento torri in una luce dorata, con parchi fioriti o foliage e prezzi ancora molto accessibili.',
      en: 'Spring and early autumn bathe the City of a Hundred Spires in golden light, with lively beer gardens and far lighter crowds than mid-summer.',
    },
    vibes: ['architecture', 'history', 'culture', 'nightlife'],
    tagline: {
      it: 'La Città delle Cento Torri: ponti gotici nella bruma, birrerie storiche e un centro fiabesco a misura di budget.',
      en: 'The City of a Hundred Spires: mist-draped Gothic bridges, historic beer halls, and fairy-tale streets at unbeatable value.',
    },
    overview: {
      it: 'Scampata alle distruzioni belliche, Praga conserva uno dei centri storici meglio preservati d’Europa, attraversato dalla Moldava. Tra vicoli medievali, palazzi Art Nouveau, caffè letterari e taverne di quartiere, offre una ricchezza culturale rara a costi contenuti.',
      en: 'Spared wartime devastation, Prague preserves one of Europe’s finest historic cores straddling the Vltava River. Blending medieval lanes, Art Nouveau gems, literary cafés, and lively neighborhood pubs, it delivers extraordinary beauty on a friendly budget.',
    },
    accentColor: '#a855f7',
    dailyCostsEur: {
      budget: { accommodation: 22, food: 14, transport: 4, activities: 7, extras: 4 },
      comfort: { accommodation: 65, food: 31, transport: 7, activities: 14, extras: 7 },
      luxury: { accommodation: 176, food: 68, transport: 18, activities: 25, extras: 14 },
    },
    mustVisit: [
      {
        name: { it: 'Castello di Praga e Cattedrale di San Vito', en: 'Prague Castle & St. Vitus Cathedral' },
        description: {
          it: 'Il più grande complesso castellano antico del mondo, con la cattedrale gotica, l’Antico Palazzo Reale e il pittoresco Vicolo d’Oro.',
          en: 'The world’s largest ancient castle complex, encompassing soaring St. Vitus Cathedral, the Old Royal Palace, and storybook Golden Lane.',
        },
        durationHours: 3.5,
        estimatedCostEur: 18,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Ponte Carlo e Malá Strana', en: 'Charles Bridge & Malá Strana' },
        description: {
          it: 'Il celebre ponte trecentesco fiancheggiato da trenta statue barocche, che conduce ai giardini nascosti e ai palazzi pastello della Città Piccola.',
          en: 'The 14th-century stone bridge lined with thirty Baroque statues, leading into the pastel palaces and tucked-away gardens of Lesser Town.',
        },
        durationHours: 2.5,
        estimatedCostEur: 0,
        category: { it: 'Icona', en: 'Landmark' },
      },
      {
        name: { it: 'Piazza della Città Vecchia e Orologio Astronomico', en: 'Old Town Square & Astronomical Clock' },
        description: {
          it: 'Il cuore medievale di Staré Město, incorniciato dalla Chiesa di Týn e dallo storico orologio astronomico del 1410.',
          en: 'The medieval centerpiece of Staré Město, framed by the gothic spires of Týn Church and the 1410 Astronomical Clock.',
        },
        durationHours: 2,
        estimatedCostEur: 12,
        category: { it: 'Centro Storico', en: 'Old Town' },
      },
      {
        name: { it: 'Quartiere Ebraico (Josefov)', en: 'Jewish Quarter (Josefov)' },
        description: {
          it: 'Le sinagoghe storiche, la Sinagoga Vecchia-Nuova e il suggestivo Antico Cimitero Ebraico, tra i patrimoni più toccanti d’Europa.',
          en: 'Historic synagogues, the 13th-century Old-New Synagogue, and the deeply evocative Old Jewish Cemetery.',
        },
        durationHours: 2.5,
        estimatedCostEur: 22,
        category: { it: 'Patrimonio', en: 'Heritage' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Svíčková na Smetaně con Knedlíky', en: 'Svíčková na Smetaně with Dumplings' },
        description: {
          it: 'Manzo brasato in vellutata salsa di verdure e panna, guarnito con mirtilli rossi e accompagnato dai classici canederli boemi di pane.',
          en: 'Tender braised beef in velvety root-vegetable cream sauce, topped with cranberries and served with fluffy Bohemian bread dumplings.',
        },
        avgPriceEur: 11,
        whereToTry: { it: 'Lokál Dlouhááá, Café Imperial o U Kroka', en: 'Lokál Dlouhááá, Café Imperial, or U Kroka' },
      },
      {
        dish: { it: 'Gulasch Ceco & Birra Pilsner da Tank', en: 'Czech Goulash & Tank-Poured Pilsner' },
        description: {
          it: 'Stufato ricco e speziato di manzo servito con cipolla fresca e una pinta di Pilsner non pastorizzata spillata direttamente dalle vasche.',
          en: 'Rich, paprika-warmed beef stew topped with raw onion rings, paired with crisp unpasteurized tank-poured Pilsner.',
        },
        avgPriceEur: 10,
        whereToTry: { it: 'U Fleků, Lokál U Bílé Kuželky o Pivovarský Klub', en: 'U Fleků, Lokál U Bílé Kuželky, or neighborhood hospody' },
      },
      {
        dish: { it: 'Chlebíčky (Tartine Ceche) & Koláče', en: 'Chlebíčky (Open-Faced Sandwiches) & Koláče' },
        description: {
          it: 'Le vere merende praghesi: tartine farcite con insalata di patate, prosciutto di Praga e uova, più soffici focaccine dolci ai semi di papavero o prugne.',
          en: 'True Prague classics: deli open-faced sandwiches topped with potato salad and Prague ham, plus sweet pastries filled with plum or poppy seed.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Lahůdky Zlatý Kříž, Sisters Bistro o Kus Koláče', en: 'Lahůdky Zlatý Kříž, Sisters Bistro, or Kus Koláče' },
      },
    ],
    culture: {
      summary: {
        it: 'Praga intreccia un animo bohemien e musicale (Mozart, Dvořák, Kafka) a una cultura conviviale della birra vissuta come rito quotidiano e democratico.',
        en: 'Prague pairs deep musical and literary heritage (Mozart, Dvořák, Kafka) with an unpretentious, deeply social beer-hall culture.',
      },
      customs: [
        {
          it: 'La valuta locale è la Corona Ceca (CZK): paga sempre in CZK con carta evitando la conversione dinamica e i cambiavalute di strada con commissioni alte.',
          en: 'The local currency is the Czech Koruna (CZK): always pay in CZK by card and avoid street exchange booths with poor rates.',
        },
        {
          it: 'Quando brindi in birreria guarda negli occhi i commensali dicendo “Na zdraví!” prima di appoggiare il boccale.',
          en: 'Make eye contact when clinking beer mugs and say “Na zdraví!” before taking your first sip.',
        },
        {
          it: 'Convalida il biglietto cartaceo dei trasporti nelle macchinette gialle alla prima salita (o usa l’app PID Lítačka): i controllori sono molto severi.',
          en: 'Validate paper transit tickets in the yellow stamping machines on first boarding (or use the PID Lítačka app), as inspectors are strict.',
        },
      ],
      phrase: {
        local: 'Dobrý den — Na zdraví!',
        pronunciation: 'DOH-bree dehn — nah ZDRAH-vee',
        meaning: { it: 'Buongiorno — Alla salute!', en: 'Good day — Cheers!' },
      },
      localCurrency: 'CZK (Kč)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Parco di Letná e il suo Beer Garden panoramico: vista spettacolare sui ponti allineati lungo la Moldava con una birra a pochi euro.',
          en: 'Letná Park Beer Garden: unbeatable sweeping views of Prague’s aligned bridges over the Vltava with a cold beer for just a few euros.',
        },
        {
          it: 'Fortezza di Vyšehrad: parco silenzioso su una rupe a sud del centro, con la basilica neogotica e il cimitero monumentale di artisti e compositori cechi.',
          en: 'Vyšehrad Fortress: a peaceful cliffside citadel south of the center with a twin-spired basilica and the resting place of Dvořák and Smetana.',
        },
        {
          it: 'Quartieri di Vinohrady e Karlín: architetture Art Nouveau, mercati contadini, torrefazioni specialty e ristoranti contemporanei fuori dai flussi turistici.',
          en: 'Vinohrady and Karlín neighborhoods: leafy Art Nouveau avenues, farmers’ markets, specialty coffee roasters, and modern bistros away from crowds.',
        },
      ],
      dayTrips: [
        {
          it: 'Kutná Hora (1 ora in treno): antica città mineraria UNESCO con la gotica Cattedrale di Santa Barbara e il celebre Ossario di Sedlec.',
          en: 'Kutná Hora (1 hr by train): a UNESCO silver-mining town famed for soaring St. Barbara’s Cathedral and the eerie Sedlec Ossuary.',
        },
        {
          it: 'Český Krumlov (2h45 in bus): borgo rinascimentale da cartolina abbracciato da un’ansa stretta della Moldava nella Boemia meridionale.',
          en: 'Český Krumlov (2h45 by bus): a storybook Renaissance town wrapped inside a horseshoe bend of the Vltava River in South Bohemia.',
        },
      ],
      savingTips: [
        {
          it: 'Attraversa Ponte Carlo all’alba (intorno alle 6:30–7:30): è gratis, magico e completamente privo delle folle diurne.',
          en: 'Walk Charles Bridge at sunrise (6:30–7:30 AM): completely free, atmospheric, and empty of daytime tour groups.',
        },
        {
          it: 'Evita i locali su Piazza della Città Vecchia e mangia a Vinohrady, Žižkov o nei menu del giorno (“polední menu”) serviti tra le 11:30 e le 14:30.',
          en: 'Skip restaurants right on Old Town Square and dine in Vinohrady or Žižkov, especially weekday “polední menu” lunch specials (11:30 AM–2:30 PM).',
        },
        {
          it: 'Il pass trasporti da 72 ore costa circa 13 € e copre metro, tram (incluso il panoramico Tram 22 verso il Castello) e funicolare di Petřín.',
          en: 'A 72-hour public transit pass costs roughly 13 € and covers metro, trams (including scenic Tram 22 to the Castle), and Petřín funicular.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono ideali per Praga: il centro storico è compatto e interamente percorribile a piedi, lasciando spazio a Città Vecchia e Josefov, Castello e Malá Strana, e una terza giornata tra Letná, Vyšehrad e Vinohrady.',
        en: '3 days are the sweet spot for compact, walkable Prague: one day for Old Town and Josefov, one for the Castle and Malá Strana, and a third for Letná, Vyšehrad, and leafy Vinohrady.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/czech-republic/prague',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $56 budget, $135 comfort, $328 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $56 budget, $135 mid-range, $328 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Prague',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per birrerie, pasti tradizionali e trasporti pubblici PID a Praga.',
          en: 'Local cost-of-living benchmarks for pubs, traditional meals, and PID public transit in Prague.',
        },
      },
      {
        name: 'Prague.eu',
        url: 'https://www.prague.eu/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale della città di Praga per monumenti, pass e trasporti.',
          en: 'Official City of Prague tourism portal for landmarks, visitor passes, and transit.',
        },
      },
    ],
  },
  {
    id: 'athens',
    name: { it: 'Atene', en: 'Athens' },
    country: { it: 'Grecia', en: 'Greece' },
    countryIsoA3: 'GRC',
    continent: 'europe',
    zoneId: 'eastern-med-europe',
    isCapital: true,
    coordinates: { lat: 37.9838, lng: 23.7275 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Aprile, maggio, settembre e ottobre regalano sole caldo, serate perfette sui rooftop vista Acropoli e temperature molto più miti rispetto a luglio-agosto.',
      en: 'April, May, September, and October deliver warm sunshine, breezy rooftop nights overlooking the Acropolis, and relief from midsummer heat.',
    },
    vibes: ['history', 'food', 'culture', 'nightlife'],
    tagline: {
      it: 'Culla della democrazia dove il marmo dell’Acropoli domina taverne vivaci, mercati speziati e bar panoramici.',
      en: 'Cradle of democracy where the sunlit Parthenon watches over lively tavernas, spice markets, and electric rooftop bars.',
    },
    overview: {
      it: 'Atene sorprende chi la considera solo uno scalo verso le isole: sotto la rocca sacra del Partenone pulsa una capitale mediterranea contemporanea, fatta di vicoli bianchi ad Anafiotika, street art a Psirri, caffè freddo a ogni ora e cucina greca generosa ed economica.',
      en: 'Athens rewards travelers who linger beyond the ferry ports: beneath the marble Parthenon beats a gritty, creative Mediterranean capital of whitewashed Anafiotika lanes, Psirri street art, iced coffees, and generous, affordable cuisine.',
    },
    accentColor: '#3b82f6',
    dailyCostsEur: {
      budget: { accommodation: 25, food: 17, transport: 5, activities: 10, extras: 4 },
      comfort: { accommodation: 79, food: 37, transport: 9, activities: 17, extras: 9 },
      luxury: { accommodation: 212, food: 79, transport: 22, activities: 32, extras: 16 },
    },
    mustVisit: [
      {
        name: { it: 'Acropoli e Partenone', en: 'Acropolis & Parthenon' },
        description: {
          it: 'La cittadella sacra del V secolo a.C. con il Partenone, l’Eretteo e il Teatro di Dioniso: il monumento simbolo dell’antichità classica.',
          en: 'The 5th-century BCE hilltop citadel crowned by the Parthenon, Erechtheion, and Theatre of Dionysus—the defining monument of classical antiquity.',
        },
        durationHours: 2.5,
        estimatedCostEur: 20,
        category: { it: 'Archeologia', en: 'Archaeology' },
      },
      {
        name: { it: 'Museo dell’Acropoli', en: 'Acropolis Museum' },
        description: {
          it: 'Architettura contemporanea in vetro e cemento costruita sopra scavi visibili, con le Cariatidi originali e la galleria del fregio del Partenone.',
          en: 'Sleek glass-and-concrete museum suspended over live excavations, showcasing the original Caryatids and the sunlit Parthenon Gallery.',
        },
        durationHours: 2.5,
        estimatedCostEur: 15,
        category: { it: 'Museo', en: 'Museum' },
      },
      {
        name: { it: 'Agorà Antica, Plaka e Anafiotika', en: 'Ancient Agora, Plaka & Anafiotika' },
        description: {
          it: 'Il cuore civico dove insegnava Socrate con il Tempio di Efesto perfettamente conservato, seguito dalle case cicladiche bianche aggrappate alla rocca.',
          en: 'Socrates’s civic marketplace with the intact Temple of Hephaestus, paired with the Cycladic whitewashed lanes of Anafiotika.',
        },
        durationHours: 3.5,
        estimatedCostEur: 10,
        category: { it: 'Storia & Quartieri', en: 'History & Districts' },
      },
      {
        name: { it: 'Museo Archeologico Nazionale o Collina del Licabetto', en: 'National Archaeological Museum & Lycabettus Hill' },
        description: {
          it: 'I tesori micenei (come la Maschera di Agamennone) e bronzi classici, seguiti dal tramonto dalla cima più alta di Atene.',
          en: 'Mycenaean gold (including the Mask of Agamemnon) and classical bronzes, followed by sunset views from Athens’s highest hilltop.',
        },
        durationHours: 3.5,
        estimatedCostEur: 12,
        category: { it: 'Arte & Panorami', en: 'Art & Views' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Souvlaki & Gyros in Pita', en: 'Souvlaki & Gyros Pita Wrap' },
        description: {
          it: 'Spiedini o carne arrosto avvolti in pita calda con tzatziki cremoso, pomodori, cipolla rossa e patatine: il re dello street food ateniese.',
          en: 'Chargrilled pork or chicken skewers wrapped in warm pita with tangy tzatziki, ripe tomato, red onion, and fries—Athens’s ultimate street meal.',
        },
        avgPriceEur: 4,
        whereToTry: { it: 'Kostas (Syntagma), O Kostas (Agia Irini) o Elvis (Kerameikos)', en: 'Kostas (Syntagma), Hoocut, or Elvis (Kerameikos)' },
      },
      {
        dish: { it: 'Tavola di Meze (Moussaka, Feta al Forno, Polpo)', en: 'Greek Meze Spread (Moussaka, Saganaki, Octopus)' },
        description: {
          it: 'Piatti da condividere al centro tavola tra insalata greca con olio d’oliva aromatico, polpo alla griglia, dolmades e moussaka di melanzane.',
          en: 'Shared plates of horiatiki salad drenched in fragrant olive oil, grilled octopus, dolmades, saganaki cheese, and bubbling eggplant moussaka.',
        },
        avgPriceEur: 17,
        whereToTry: { it: 'Taverne di Koukaki, Pangrati o Diporto nel Mercato Centrale', en: 'Neighborhood tavernas in Koukaki, Pangrati, or Diporto by the Central Market' },
      },
      {
        dish: { it: 'Bougatsa o Spanakopita & Freddo Espresso', en: 'Spanakopita / Bougatsa & Freddo Espresso' },
        description: {
          it: 'Pasta fillo croccante con spinaci e feta (o crema alla vaniglia) accompagnata dal caffè espresso shakerato freddo amato da tutta la Grecia.',
          en: 'Crisp filo pies stuffed with spinach and feta (or warm custard) alongside Greece’s signature chilled, frothy Freddo Espresso.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Ariston Bakery (Voulis), Takis Bakery (Koukaki) o caffetterie di Exarchia', en: 'Ariston Bakery (Voulis), Takis Bakery (Koukaki), or Exarchia cafés' },
      },
    ],
    culture: {
      summary: {
        it: 'L’ospitalità greca (“philoxenia”) si traduce in serate lunghissime, cene rumorose condivise in taverna e caffè sorseggiati lentamente all’ombra.',
        en: 'Greek hospitality (“philoxenia”) shines in late-night rooftop conversations, generous shared taverna tables, and unhurried iced coffees.',
      },
      customs: [
        {
          it: 'Il cibo in taverna si ordina al centro tavola per essere condiviso da tutti, accompagnato da brocche di vino sfuso (retsina o bianco della casa).',
          en: 'Taverna dishes are meant to be ordered for the middle of the table and shared family-style alongside carafes of house wine.',
        },
        {
          it: 'Sull’Acropoli indossa scarpe con buona aderenza: il marmo levigato dai secoli è scivoloso anche con il sole.',
          en: 'Wear grippy footwear on the Acropolis—the ancient marble paths have been polished slick by millions of footsteps.',
        },
        {
          it: 'La vita serale decolla tardi: i bar di Psirri, Koukaki e Monastiraki si riempiono dopo le 21:30 e restano aperti fino a notte fonda.',
          en: 'Nightlife starts late: tavernas and rooftop bars in Psirri, Koukaki, and Monastiraki hit their stride after 9:30 PM.',
        },
      ],
      phrase: {
        local: 'Καλημέρα — Ευχαριστώ πολύ (Kaliméra — Efcharistó polý)',
        pronunciation: 'kah-lee-MEH-rah — ehf-khah-rees-TOH poh-LEE',
        meaning: { it: 'Buongiorno — Grazie mille', en: 'Good morning — Thank you very much' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Collina di Filopappo e roccia dell’Areopago al tramonto: ingresso gratuito, pini mediterranei e la vista più iconica sul Partenone illuminato.',
          en: 'Philopappos Hill and Areopagus Rock at sunset: free pine-scented trails with front-row views of the illuminated Parthenon.',
        },
        {
          it: 'Mercato Centrale Varvakios e via Evripidou delle spezie: il cuore sensoriale della gastronomia ateniese tra erbe, olive e pescherie storiche.',
          en: 'Varvakios Central Market and Evripidou spice street: Athens’s aromatic culinary heart lined with olives, herbs, and lively seafood counters.',
        },
        {
          it: 'Quartiere di Pangrati e Koukaki: caffè di design, librerie indipendenti e cinema all’aperto estivi (Cine Paris, Cine Thisio) vista Acropoli.',
          en: 'Pangrati and Koukaki neighborhoods: indie cafés, vintage shops, and beloved open-air summer cinemas (like Cine Thisio) under the Acropolis.',
        },
      ],
      dayTrips: [
        {
          it: 'Capo Sunio e Tempio di Poseidone (1h30 lungo la Riviera Ateniese): colonne doriche a picco sull’Egeo per un tramonto leggendario.',
          en: 'Cape Sounion & Temple of Poseidon (1h30 along the Athens Riviera): dramatic clifftop Doric columns glowing over the Aegean at sunset.',
        },
        {
          it: 'Isola di Idra o Egina dal Pireo (45–90 min in aliscafo): un assaggio immediato di isole greche senza auto (Idra) o pistacchi e templi antichi (Egina).',
          en: 'Hydra or Aegina from Piraeus (45–90 min by hydrofoil): instant island magic with car-free stone lanes on Hydra or ancient temples on Aegina.',
        },
      ],
      savingTips: [
        {
          it: 'Prenota lo slot delle 8:00 del mattino sul sito ufficiale per l’Acropoli: eviti caldo, gruppi da crociera e costi extra di agenzia.',
          en: 'Book the 8:00 AM timed entry on the official Acropolis portal to beat heat, cruise-ship crowds, and reseller surcharges.',
        },
        {
          it: 'Un biglietto metro urbano costa solo 1,20 € (o 8,20 € il pass 5 giorni, escluso aeroporto): raggiungi quasi tutte le attrazioni a piedi o in poche fermate.',
          en: 'Standard metro tickets cost just 1.20 € (or 8.20 € for a 5-day pass, airport excluded), and central sites connect via scenic pedestrian promenades.',
        },
        {
          it: 'Da novembre a marzo i siti archeologici statali hanno tariffe ridotte e la prima domenica del mese l’ingresso è gratuito.',
          en: 'From November to March state archaeological sites drop to winter prices and open for free on the first Sunday of each month.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono la durata perfetta per Atene: due giornate dense tra Acropoli, grandi musei e quartieri storici pedonali, più una terza per la Riviera Ateniese fino a Capo Sunio o una rapida fuga in barca verso Egina.',
        en: '3 days are ideal for Athens: two rich days for the Acropolis, museums, and walkable historic quarters, plus a third for Cape Sounion’s coastal sunset or a quick ferry hop to Aegina.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/greece/athens',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $67 budget, $165 comfort, $393 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $67 budget, $165 mid-range, $393 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Athens',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per taverne, street food e trasporti urbani OASA ad Atene.',
          en: 'Local price benchmarks for tavernas, street food, and OASA urban transit in Athens.',
        },
      },
      {
        name: 'Hellenic Heritage Tickets',
        url: 'https://hhticket.gr/',
        type: 'official',
        note: {
          it: 'Biglietteria ufficiale del Ministero della Cultura greco per Acropoli e siti archeologici.',
          en: 'Official Greek Ministry of Culture ticket portal for the Acropolis and archaeological sites.',
        },
      },
    ],
  },
  {
    id: 'istanbul',
    name: { it: 'Istanbul', en: 'Istanbul' },
    country: { it: 'Turchia', en: 'Turkey' },
    countryIsoA3: 'TUR',
    continent: 'europe',
    zoneId: 'eastern-med-europe',
    isCapital: false,
    coordinates: { lat: 41.0082, lng: 28.9784 },
    idealDays: 4,
    minDays: 3,
    maxDays: 6,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Aprile (stagione dei tulipani nei parchi), maggio, settembre e ottobre offrono brezza sul Bosforo e luce dorata sui minareti.',
      en: 'April (tulip festival season), May, September, and October deliver mild Bosphorus breezes and crisp golden light over the minarets.',
    },
    vibes: ['history', 'food', 'culture', 'architecture', 'adventure'],
    tagline: {
      it: 'L’unica grande metropoli a cavallo tra Europa e Asia: cupole imperiali, bazar profumati di spezie e traghetti sul Bosforo.',
      en: 'The iconic transcontinental metropolis bridging Europe and Asia: imperial domes, spice-scented bazaars, and Bosphorus ferries.',
    },
    overview: {
      it: 'Ex capitale degli imperi Romano, Bizantino e Ottomano, Istanbul travolge i sensi con una stratificazione grandiosa: le moschee monumentali di Sultanahmet, le vie creative di Beyoğlu e Karaköy e l’anima rilassata e gastronomica della sponda asiatica a Kadıköy.',
      en: 'Former capital of the Roman, Byzantine, and Ottoman empires, Istanbul dazzles the senses—from Sultanahmet’s imperial mosques and Beyoğlu’s steep cultural avenues to the laid-back food markets of Asian-side Kadıköy.',
    },
    accentColor: '#e11d48',
    dailyCostsEur: {
      budget: { accommodation: 21, food: 14, transport: 4, activities: 11, extras: 4 },
      comfort: { accommodation: 67, food: 32, transport: 8, activities: 18, extras: 8 },
      luxury: { accommodation: 180, food: 68, transport: 20, activities: 29, extras: 14 },
    },
    mustVisit: [
      {
        name: { it: 'Santa Sofia e Moschea Blu', en: 'Hagia Sophia & The Blue Mosque' },
        description: {
          it: 'Due capolavori dirimpettai separati da giardini alberati: la vertiginosa cupola bizantina del VI secolo e le oltre 20.000 piastrelle di Iznik ottomane.',
          en: 'Facing architectural titans across a leafy plaza: the 6th-century Byzantine dome of Hagia Sophia and the Blue Mosque’s luminous Iznik tiles.',
        },
        durationHours: 3,
        estimatedCostEur: 25,
        category: { it: 'Patrimonio Imperiale', en: 'Imperial Heritage' },
      },
      {
        name: { it: 'Palazzo Topkapı e Cisterna Basilica', en: 'Topkapı Palace & Basilica Cistern' },
        description: {
          it: 'La residenza dei sultani ottomani con il leggendario Harem sul Corno d’Oro e la suggestiva foresta sotterranea di 336 colonne bizantine.',
          en: 'The sprawling Ottoman sultans’ palace and ornate Harem overlooking the Bosphorus, paired with a haunting underground forest of 336 columns.',
        },
        durationHours: 4.5,
        estimatedCostEur: 75,
        category: { it: 'Storia & Musei', en: 'History & Museums' },
      },
      {
        name: { it: 'Gran Bazar, Bazar delle Spezie e Moschea di Solimano', en: 'Grand Bazaar, Spice Bazaar & Süleymaniye Mosque' },
        description: {
          it: 'Migliaia di botteghe sotto volte storiche, montagne di zafferano e tè, fino alla terrazza tranquilla della più grande moschea di Sinan.',
          en: 'Vaulted labyrinths of craft stalls and fragrant spice hills, climbing up to the serene panoramic courtyard of Sinan’s grandest mosque.',
        },
        durationHours: 3.5,
        estimatedCostEur: 0,
        category: { it: 'Mercati & Architettura', en: 'Bazaars & Architecture' },
      },
      {
        name: { it: 'Crociera sul Bosforo e Sponda Asiatica (Kadıköy)', en: 'Bosphorus Ferry & Asian Side (Kadıköy)' },
        description: {
          it: 'Attraversare lo stretto in traghetto tra gabbiani e palazzi sull’acqua per esplorare i mercati, i locali e i caffè di Moda sulla riva asiatica.',
          en: 'Gliding between continents by commuter ferry past waterfront mansions to explore Kadıköy’s vibrant markets and Moda’s seaside cafés.',
        },
        durationHours: 4,
        estimatedCostEur: 5,
        category: { it: 'Esperienza', en: 'Experience' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Kahvaltı (Colazione Turca Completa) & Simit', en: 'Serpme Kahvaltı (Turkish Breakfast) & Simit' },
        description: {
          it: 'Un banchetto mattutino di formaggi, olive, miele con panna kaymak, menemen (uova ai pomodori) e tè nero infinito, o uno snack veloce di ciambella al sesamo.',
          en: 'A lavish table of cheeses, olives, honey with clotted kaymak cream, menemen scrambled eggs, and endless black tea—or a crisp sesame simit on the go.',
        },
        avgPriceEur: 11,
        whereToTry: { it: 'Quartiere Beşiktaş (“Breakfast Street”) o Van Kahvaltı Evi (Cihangir)', en: 'Beşiktaş Breakfast Street or Van Kahvaltı Evi (Cihangir)' },
      },
      {
        dish: { it: 'Meze, Kebab Anatolici e Lahmacun', en: 'Anatolian Kebabs, Meze & Lahmacun' },
        description: {
          it: 'Sottile sfoglia croccante con carne speziata e limone (lahmacun), spiedini alla brace (Adana/Urfa) e piatti regionali preparati come a casa.',
          en: 'Paper-thin crispy spiced flatbread (lahmacun) squeezed with lemon, charcoal-grilled Adana kebabs, and regional Anatolian home cooking.',
        },
        avgPriceEur: 12,
        whereToTry: { it: 'Çiya Sofrası (Kadıköy), Zubeyir Ocakbaşı o Borsam Taşfırın', en: 'Çiya Sofrası (Kadıköy), Zubeyir Ocakbaşı, or Borsam Taşfırın' },
      },
      {
        dish: { it: 'Baklava al Pistacchio, Balık Ekmek & Caffè Turco', en: 'Pistachio Baklava, Balık Ekmek & Turkish Coffee' },
        description: {
          it: 'Sfoglie sottilissime al pistacchio di Gaziantep, panino caldo con sgombro grigliato sul porto di Eminönü e caffè turco bollito nella sabbia.',
          en: 'Flaky Gaziantep pistachio baklava, freshly grilled mackerel sandwiches by Eminönü pier, and rich cardamom-scented Turkish coffee.',
        },
        avgPriceEur: 6,
        whereToTry: { it: 'Karaköy Güllüoğlu (baklava) e riva di Karaköy/Eminönü', en: 'Karaköy Güllüoğlu (baklava) and Karaköy/Eminönü piers' },
      },
    ],
    culture: {
      summary: {
        it: 'L’ospitalità turca è leggendaria e scandita da bicchierini di çay (tè nero) a tulipano, richiami alla preghiera che risuonano tra le colline e gatti di quartiere coccolati da tutti.',
        en: 'Turkish hospitality is legendary—paced by tulip-shaped glasses of hot çay, melodic calls to prayer echoing across the hills, and beloved community cats.',
      },
      customs: [
        {
          it: 'Per entrare nelle moschee attive (come la Moschea Blu e Solimano) ci si toglie le scarpe, si coprono spalle e ginocchia e le donne indossano un foulard (fornito anche all’ingresso).',
          en: 'When entering active mosques (like the Blue Mosque and Süleymaniye), remove shoes, cover shoulders and knees, and women wear a headscarf (loaned free at entrances).',
        },
        {
          it: 'Nei bazar storici la trattativa cortese fa parte del gioco culturale, mentre nei ristoranti, negozi moderni e caffè i prezzi sono fissi.',
          en: 'Friendly bargaining is part of the tradition in the Grand Bazaar, whereas restaurants, cafés, and modern boutiques have fixed prices.',
        },
        {
          it: 'Acquista e ricarica subito una Istanbulkart: funziona su tram, metro, funicolari e soprattutto sui traghetti pubblici tra Europa e Asia.',
          en: 'Pick up and top up an Istanbulkart right away—it unlocks trams, metro, funiculars, and iconic public ferries between Europe and Asia.',
        },
      ],
      phrase: {
        local: 'Merhaba — Teşekkür ederim',
        pronunciation: 'mehr-hah-BAH — teh-shehk-KEWR eh-deh-REEM',
        meaning: { it: 'Ciao / Salve — Grazie mille', en: 'Hello — Thank you very much' },
      },
      localCurrency: 'TRY (₺)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Balat e Fener lungo il Corno d’Oro: case ottomane in legno dai colori pastello, chiese ortodosse storiche, caffè vintage e laboratori artigiani.',
          en: 'Balat and Fener along the Golden Horn: rainbow Ottoman wooden houses, historic Orthodox landmarks, antique shops, and indie cafés.',
        },
        {
          it: 'Moschea di Rüstem Pasha nascosta vicino al Bazar delle Spezie: un piccolo scrigno completamente rivestito delle più pregiate piastrelle di Iznik.',
          en: 'Rüstem Pasha Mosque tucked above the Spice Bazaar: a quiet jewel box wrapped floor-to-ceiling in Istanbul’s finest Iznik tiles.',
        },
        {
          it: 'Un bagno turco storico (Hamam) come Kılıç Ali Paşa o Ayasofya Hürrem Sultan per vivere un rito ottomano di vapore e relax.',
          en: 'A centuries-old Turkish bathhouse (hamam) such as Kılıç Ali Paşa or Çemberlitaş for an authentic Ottoman steam-and-scrub ritual.',
        },
      ],
      dayTrips: [
        {
          it: 'Isole dei Principi — Büyükada o Heybeliada (1 ora di traghetto): isole senza auto nel Mar di Marmara con ville ottomane in legno e pinete sul mare.',
          en: 'Princes’ Islands — Büyükada or Heybeliada (1 hr ferry): car-free islands in the Sea of Marmara lined with wooden mansions and coastal pines.',
        },
        {
          it: 'Gita fino ad Anadolu Kavağı sullo stretto del Bosforo (1h30 in traghetto Şehir Hatları): villaggio di pescatori e castello bizantino affacciato sul Mar Nero.',
          en: 'Anadolu Kavağı up the Bosphorus (1h30 municipal ferry): a sleepy fishing village and hilltop Byzantine castle overlooking the Black Sea mouth.',
        },
      ],
      savingTips: [
        {
          it: 'Usa i traghetti municipali Şehir Hatları (circa 1 € con Istanbulkart) invece delle crociere turistiche costose per ammirare il Bosforo al tramonto.',
          en: 'Ride municipal Şehir Hatları ferries (~1 € with Istanbulkart) instead of pricey tourist boats to soak in sunset Bosphorus views.',
        },
        {
          it: 'Le grandi moschee ottomane (Moschea Blu, Solimano, Rüstem Pasha) sono gratuite: bilancia così il costo elevato degli ingressi di Topkapı e Cisterna.',
          en: 'Grand active mosques (Blue Mosque, Süleymaniye, Rüstem Pasha) are free to visit—balancing out steeper ticket fees at Topkapı and the Cistern.',
        },
        {
          it: 'Mangia nelle “lokanta” (tavole calde turche con pentole a vista) e sul lato asiatico a Kadıköy: cucina straordinaria a una frazione dei prezzi di Sultanahmet.',
          en: 'Dine at neighborhood “lokanta” steam-table cafeterias and across the water in Kadıköy for extraordinary home cooking at a fraction of Sultanahmet prices.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni sono il minimo ideale per abbracciare le due anime di Istanbul: un giorno e mezzo per Sultanahmet e i bazar, uno per Galata, Beyoğlu e Balat, uno per la sponda asiatica di Kadıköy e un’escursione sul Bosforo.',
        en: '4 days give both continents their due: a day and a half for Sultanahmet and the bazaars, one for Galata, Beyoğlu, and Balat, one for Asian-side Kadıköy, and a Bosphorus or Princes’ Islands ferry escape.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/turkey/istanbul',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $59 budget, $145 comfort, $339 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $59 budget, $145 mid-range, $339 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Istanbul',
        type: 'cost-of-living',
        note: {
          it: 'Indice locale dei prezzi per lokanta, street food e trasporti Istanbulkart.',
          en: 'Local cost-of-living benchmarks for lokantas, street food, and Istanbulkart transit.',
        },
      },
      {
        name: 'GoTürkiye',
        url: 'https://goturkiye.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale della Turchia per siti storici, musei e informazioni di viaggio.',
          en: 'Official Türkiye tourism portal covering historic landmarks, museums, and travel guidance.',
        },
      },
    ],
  },
];
