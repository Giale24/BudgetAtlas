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
    prominence: 'major',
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
    prominence: 'major',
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
    prominence: 'major',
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
    prominence: 'secondary',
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
    prominence: 'secondary',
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
    prominence: 'secondary',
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
    prominence: 'major',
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
    prominence: 'secondary',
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
    prominence: 'secondary',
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
    prominence: 'major',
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
  {
    id: 'florence',
    name: { it: 'Firenze', en: 'Florence' },
    country: { it: 'Italia', en: 'Italy' },
    countryIsoA3: 'ITA',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 43.7696, lng: 11.2558 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno offrono giornate limpide sulle colline toscane, luce calda sulle facciate in pietra serena e code più gestibili rispetto a luglio-agosto.',
      en: 'Spring and early autumn bring crisp skies over the Tuscan hills, golden light on sandstone facades, and lighter crowds than midsummer.',
    },
    vibes: ['culture', 'history', 'food', 'architecture'],
    tagline: {
      it: 'La culla del Rinascimento: cupole in terracotta, capolavori di Michelangelo e botteghe artigiane d’Oltrarno.',
      en: 'The cradle of the Renaissance: terracotta domes, Michelangelo’s masterpieces, and artisan workshops across the Arno.',
    },
    overview: {
      it: 'Raccolta e interamente esplorabile a piedi, Firenze concentra in pochi chilometri quadrati una densità artistica senza eguali: dalla cupola del Brunelleschi agli Uffizi, fino alle osterie storiche, alle botteghe di cuoio e alle piazze animate dell’Oltrarno.',
      en: 'Compact and blissfully walkable, Florence packs an unrivaled concentration of art into a few square kilometers—from Brunelleschi’s soaring dome and the Uffizi to centuries-old osterias, leather ateliers, and the convivial squares of Oltrarno.',
    },
    accentColor: '#c2410c',
    dailyCostsEur: {
      budget: { accommodation: 35, food: 21, transport: 4, activities: 11, extras: 5 },
      comfort: { accommodation: 95, food: 45, transport: 9, activities: 21, extras: 10 },
      luxury: { accommodation: 256, food: 96, transport: 24, activities: 40, extras: 20 },
    },
    mustVisit: [
      {
        name: { it: 'Galleria degli Uffizi', en: 'Uffizi Gallery' },
        description: {
          it: 'La più straordinaria raccolta al mondo di pittura rinascimentale, dalla Nascita di Venere di Botticelli ai capolavori di Leonardo, Raffaello e Caravaggio.',
          en: 'The world’s premier collection of Renaissance painting, spanning Botticelli’s Birth of Venus to masterworks by Leonardo, Raphael, and Caravaggio.',
        },
        durationHours: 3.5,
        estimatedCostEur: 25,
        category: { it: 'Museo', en: 'Museum' },
      },
      {
        name: { it: 'Duomo di Santa Maria del Fiore e Cupola del Brunelleschi', en: 'Florence Cathedral & Brunelleschi’s Dome' },
        description: {
          it: 'Il complesso monumentale in marmo bianco, verde e rosa con il Battistero, il Campanile di Giotto e la salita di 463 gradini fino alla lanterna.',
          en: 'The tri-color marble cathedral complex including the Baptistery, Giotto’s Bell Tower, and the 463-step climb inside Brunelleschi’s dome.',
        },
        durationHours: 3,
        estimatedCostEur: 30,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Galleria dell’Accademia (David di Michelangelo)', en: 'Accademia Gallery (Michelangelo’s David)' },
        description: {
          it: 'La scultura simbolo del Rinascimento insieme ai potenti Prigioni incompiuti, esposti in una tribuna progettata per valorizzarne le proporzioni.',
          en: 'Michelangelo’s towering marble David alongside his haunting unfinished Prisoners, displayed in a purpose-built skylit tribune.',
        },
        durationHours: 2,
        estimatedCostEur: 16,
        category: { it: 'Arte & Scultura', en: 'Art & Sculpture' },
      },
      {
        name: { it: 'Ponte Vecchio, Palazzo Pitti e Giardino di Boboli', en: 'Ponte Vecchio, Pitti Palace & Boboli Gardens' },
        description: {
          it: 'L’antico ponte delle botteghe orafe che conduce alla reggia medicea d’Oltrarno e agli eleganti giardini all’italiana punteggiati di grotte e fontane.',
          en: 'The medieval goldsmiths’ bridge leading into the Medici palace across the river and the sculptural hillside greenery of Boboli Gardens.',
        },
        durationHours: 3.5,
        estimatedCostEur: 22,
        category: { it: 'Storia & Giardini', en: 'History & Gardens' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Lampredotto o Schiacciata Ripiena', en: 'Lampredotto or Stuffed Tuscan Schiacciata' },
        description: {
          it: 'Il re dello street food fiorentino cotto a lungo con salsa verde, oppure focaccia croccante toscana farcita con finocchiona, pecorino e crema di tartufo.',
          en: 'Florence’s beloved slow-simmered street-cart sandwich with salsa verde, or crisp olive-oil schiacciata stuffed with Tuscan cured meats and pecorino.',
        },
        avgPriceEur: 8,
        whereToTry: { it: 'Trippaio del Porcellino, Mercato di Sant’Ambrogio o I’ Girone De’ Ghiotti', en: 'Trippaio del Porcellino, Sant’Ambrogio Market, or I’ Girone De’ Ghiotti' },
      },
      {
        dish: { it: 'Bistecca alla Fiorentina & Ribollita', en: 'Bistecca alla Fiorentina & Ribollita' },
        description: {
          it: 'Taglio alto di manzo alla brace servito rigorosamente al sangue e condiviso al tavolo, affiancato dalla rustica zuppa toscana di cavolo nero e fagioli.',
          en: 'Thick-cut T-bone seared over wood coals and served rare for the table to share, alongside hearty Tuscan black-kale and cannellini bean soup.',
        },
        avgPriceEur: 28,
        whereToTry: { it: 'Trattoria Sostanza, Trattoria Cammillo o Osteria Santo Spirito', en: 'Trattoria Sostanza, Trattoria Cammillo, or Osteria Santo Spirito' },
      },
      {
        dish: { it: 'Gelato Artigianale & Cantucci con Vin Santo', en: 'Artisan Gelato & Cantucci with Vin Santo' },
        description: {
          it: 'La patria del gelato moderno (gusto crema Buontalenti nato alla corte dei Medici) e biscotti alle mandorle da intingere nel vino passito toscano.',
          en: 'The birthplace of modern gelato—including Medici-era crema Buontalenti—plus crisp almond biscotti dipped into amber Tuscan Vin Santo.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Gelateria La Carraia, Vivoli o Perché No!', en: 'Gelateria La Carraia, Vivoli, or Perché No!' },
      },
    ],
    culture: {
      summary: {
        it: 'Firenze custodisce con orgoglio la propria tradizione artigiana, il gusto per la misura estetica e i ritmi conviviali delle piazze d’Oltrarno al tramonto.',
        en: 'Florence guards its artisan heritage with pride, pairing Renaissance proportion with lively evening gatherings in the piazzas of Oltrarno.',
      },
      customs: [
        {
          it: 'Le celebri “buchette del vino” rinascimentali sono tornate in vita in centro: bussa allo sportellino in legno per un calice di Chianti da passeggio.',
          en: 'Historic Renaissance “wine windows” (buchette del vino) have been revived around town—tap the tiny wooden shutter for a glass of Chianti.',
        },
        {
          it: 'È vietato sedersi e mangiare sui gradini di chiese, monumenti e portici centrali: sono previste multe salate a tutela del patrimonio.',
          en: 'Sitting and eating on church steps or central monument ledges is prohibited and strictly fined to protect the historic stone.',
        },
        {
          it: 'Prenota Uffizi, Accademia e Cupola del Brunelleschi settimane prima sui portali ufficiali: in alta stagione gli ingressi terminano con largo anticipo.',
          en: 'Book the Uffizi, Accademia, and Brunelleschi’s Dome weeks ahead on official portals—peak-season slots routinely sell out well in advance.',
        },
      ],
      phrase: {
        local: 'Un bicchiere di Chianti e una schiacciata, per favore',
        pronunciation: 'oon beek-KYEH-reh dee KYAHN-tee eh OO-nah skyaht-CHAH-tah',
        meaning: { it: 'Un calice di Chianti e una schiacciata, per favore', en: 'A glass of Chianti and a Tuscan flatbread, please' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Basilica di San Miniato al Monte al tramonto: chiesa romanica millenaria poco sopra Piazzale Michelangelo, molto più silenziosa e con vista impagabile.',
          en: 'San Miniato al Monte at sunset: a serene thousand-year-old Romanesque basilica just above Piazzale Michelangelo with even finer views.',
        },
        {
          it: 'Officina Profumo-Farmaceutica di Santa Maria Novella: una delle farmacie storiche più antiche del mondo (1221), con sale affrescate e profumi botanici.',
          en: 'Officina Profumo-Farmaceutica di Santa Maria Novella: one of the world’s oldest historic apothecaries (1221), with frescoed halls and botanical scents.',
        },
        {
          it: 'Quartiere di Santo Spirito e San Frediano: botteghe di restauratori, mercatini domenicali e trattorie autentiche lontane dai flussi intorno al Duomo.',
          en: 'Santo Spirito and San Frediano in Oltrarno: woodcarvers, weekend markets, and neighborhood trattorias beyond the Duomo crowds.',
        },
      ],
      dayTrips: [
        {
          it: 'Siena e San Gimignano (1h15 in bus o treno): Piazza del Campo, il Duomo zebrato e le torri medievali affacciate sui vigneti del Chianti.',
          en: 'Siena & San Gimignano (1h15 by bus or train): shell-shaped Piazza del Campo, striped marble cathedrals, and medieval hilltop towers.',
        },
        {
          it: 'Fiesole o Lucca (20–75 min): antico anfiteatro romano sulle colline sopra Firenze a Fiesole, oppure la città cinta da mura ciclabili di Lucca.',
          en: 'Fiesole or Lucca (20–75 min): a Roman hillside amphitheater just above Florence in Fiesole, or Lucca’s tree-lined, bikeable Renaissance walls.',
        },
      ],
      savingTips: [
        {
          it: 'Il centro storico è così compatto che non serve spendere quasi nulla in trasporti: cammina ovunque e goditi gratis Piazzale Michelangelo e il Giardino delle Rose.',
          en: 'The historic core is so compact you barely need transit: walk everywhere and enjoy free panoramas from Piazzale Michelangelo and the Rose Garden.',
        },
        {
          it: 'Pranza nei banchi del Mercato di Sant’Ambrogio (molto più locale ed economico rispetto ai locali affacciati su Piazza della Signoria).',
          en: 'Eat lunch at Sant’Ambrogio Market’s neighborhood stalls—far more local and affordable than restaurants lining Piazza della Signoria.',
        },
        {
          it: 'I musei statali come Uffizi e Accademia aprono gratuitamente la prima domenica del mese; in alternativa scegli i biglietti combinati ufficiali di 5 giorni.',
          en: 'State museums including the Uffizi and Accademia open free on the first Sunday of the month, or save with the official 5-day PassePartout pass.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono ideali per Firenze: una giornata per Duomo e Accademia, una per Uffizi, Piazza della Signoria e Ponte Vecchio, e la terza per Oltrarno, Palazzo Pitti e un tramonto lento a San Miniato.',
        en: '3 days suit Florence beautifully: one day for the Duomo and Accademia, one for the Uffizi, Piazza della Signoria, and Ponte Vecchio, and a third for Oltrarno, Pitti Palace, and sunset at San Miniato.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/italy/florence',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $81 budget, $192 comfort, $465 lusso USD/giorno (equivalenti a €76 / €180 / €436/giorno).',
          en: 'Daily traveler benchmarks: $81 budget, $192 mid-range, $465 luxury USD/day (converted to €76 / €180 / €436/day).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Florence',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per trattorie, caffetterie, trasporti urbani e spese quotidiane a Firenze.',
          en: 'Local price benchmarks for trattorias, cafés, urban transit, and everyday expenses in Florence.',
        },
      },
      {
        name: 'Feel Florence',
        url: 'https://www.feelflorence.it/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Firenze per musei, Firenze Card, itinerari ed eventi.',
          en: 'Official Florence tourism portal covering museums, Firenze Card, itineraries, and events.',
        },
      },
    ],
  },
  {
    id: 'venice',
    name: { it: 'Venezia', en: 'Venice' },
    country: { it: 'Italia', en: 'Italy' },
    countryIsoA3: 'ITA',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 45.4408, lng: 12.3155 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [4, 5, 9, 10],
    bestSeasonNote: {
      it: 'Aprile, maggio, settembre e ottobre offrono luce cristallina sulla laguna, brezza piacevole e meno pressione turistica rispetto al pieno agosto o al Carnevale.',
      en: 'April, May, September, and October deliver luminous lagoon light, pleasant breezes, and calmer calli than peak August or Carnival.',
    },
    vibes: ['architecture', 'culture', 'history', 'food'],
    tagline: {
      it: 'La Serenissima sospesa sull’acqua: palazzi gotici sul Canal Grande, calli silenziose all’alba e bacari tradizionali.',
      en: 'La Serenissima floating on its lagoon: Gothic palazzi along the Grand Canal, hushed dawn alleys, and convivial bacari.',
    },
    overview: {
      it: 'Costruita su oltre cento isole unite da quattrocento ponti e priva di automobili, Venezia regala un’esperienza urbana irripetibile. Oltre Piazza San Marco e Rialto, basta allontanarsi di due calli per scoprire sestieri autentici come Cannaregio, Dorsoduro e Castello.',
      en: 'Built across more than a hundred car-free islands linked by four hundred bridges, Venice offers an urban atmosphere found nowhere else on Earth. Step two lanes away from St. Mark’s and Rialto to discover serene neighborhoods like Cannaregio, Dorsoduro, and Castello.',
    },
    accentColor: '#0284c7',
    dailyCostsEur: {
      budget: { accommodation: 50, food: 27, transport: 11, activities: 13, extras: 7 },
      comfort: { accommodation: 148, food: 65, transport: 20, activities: 28, extras: 15 },
      luxury: { accommodation: 435, food: 155, transport: 48, activities: 53, extras: 30 },
    },
    mustVisit: [
      {
        name: { it: 'Piazza San Marco, Basilica e Palazzo Ducale', en: 'St. Mark’s Square, Basilica & Doge’s Palace' },
        description: {
          it: 'I mosaici dorati bizantini della Basilica di San Marco e le fastose sale del potere della Repubblica di Venezia, collegate al Ponte dei Sospiri.',
          en: 'The shimmering Byzantine gold mosaics of St. Mark’s Basilica and the opulent Gothic halls of the Venetian Republic, linked to the Bridge of Sighs.',
        },
        durationHours: 3.5,
        estimatedCostEur: 33,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Canal Grande e Ponte di Rialto', en: 'Grand Canal & Rialto Bridge' },
        description: {
          it: 'La via d’acqua più spettacolare del mondo, fiancheggiata da cinque secoli di palazzi nobiliari, con lo storico mercato del pesce e della frutta a Rialto.',
          en: 'The world’s most storied waterway lined with five centuries of noble palazzi, anchored by the lively morning produce and fish market at Rialto.',
        },
        durationHours: 2.5,
        estimatedCostEur: 10,
        category: { it: 'Icona', en: 'Landmark' },
      },
      {
        name: { it: 'Gallerie dell’Accademia o Collezione Peggy Guggenheim', en: 'Gallerie dell’Accademia & Peggy Guggenheim Collection' },
        description: {
          it: 'I grandi maestri veneti (Tiziano, Tintoretto, Veronese) oppure il palazzo incompiuto sul Canal Grande dedicato all’arte moderna del Novecento.',
          en: 'Venetian Renaissance giants (Titian, Tintoretto, Veronese) alongside a canal-front palazzo filled with 20th-century modern masterpieces.',
        },
        durationHours: 2.5,
        estimatedCostEur: 16,
        category: { it: 'Arte & Musei', en: 'Art & Museums' },
      },
      {
        name: { it: 'Isole della Laguna: Murano e Burano', en: 'Lagoon Islands: Murano & Burano' },
        description: {
          it: 'Le fornaci secolari dei maestri vetrai di Murano e i canali dalle case dai colori accesi e merletti artigianali dell’isola di Burano.',
          en: 'Centuries-old glassblowing workshops on Murano paired with Burano’s rainbow-painted fishermen’s houses and handmade lace.',
        },
        durationHours: 4.5,
        estimatedCostEur: 25,
        category: { it: 'Laguna & Artigianato', en: 'Lagoon & Crafts' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Cicchetti e Ombra di Vino nei Bacari', en: 'Cicchetti & Ombra Wine in Historic Bacari' },
        description: {
          it: 'Il vero rito gastronomico veneziano: crostini con baccalà mantecato, sarde in saor e polpette gustati al bancone con un bicchiere di vino o Spritz al Select.',
          en: 'Venice’s signature social ritual: bite-sized crostini topped with whipped salt cod or sweet-and-sour sardines, paired with a glass of wine or Select Spritz.',
        },
        avgPriceEur: 12,
        whereToTry: { it: 'Cantina Do Mori, All’Arco (Rialto) o Fondamenta della Misericordia', en: 'Cantina Do Mori, All’Arco (Rialto), or Fondamenta della Misericordia' },
      },
      {
        dish: { it: 'Bigoli in Salsa o Risotto al Nero di Seppia', en: 'Bigoli in Salsa or Squid-Ink Risotto' },
        description: {
          it: 'Pasta spessa di grano tenero con cipolla stufata e acciughe salate, oppure risotto cremoso e intenso al nero di seppia pescata in laguna.',
          en: 'Thick Venetian pasta tossed in sweet caramelized onions and salted anchovies, or rich jet-black risotto made with lagoon cuttlefish.',
        },
        avgPriceEur: 20,
        whereToTry: { it: 'Osteria alle Testiere, Osteria Ca’ d’Oro alla Vedova o Dorsoduro', en: 'Osteria alle Testiere, Ca’ d’Oro alla Vedova, or Dorsoduro osterias' },
      },
      {
        dish: { it: 'Tramezzino Veneziano & Buranelli', en: 'Venetian Tramezzino & Buranelli Biscuits' },
        description: {
          it: 'Soffice panino triangolare generosamente farcito di gamberetti, carciofi o tonno per una pausa veloce, e biscotti al burro a forma di S tipici di Burano.',
          en: 'Plump, pillowy crustless sandwiches packed with shrimp, artichokes, or tuna for a quick break, plus buttery S-shaped cookies from Burano.',
        },
        avgPriceEur: 6,
        whereToTry: { it: 'Bar alla Toletta (Dorsoduro), Pasticceria Tonolo o Rizzardini', en: 'Bar alla Toletta (Dorsoduro), Pasticceria Tonolo, or Rizzardini' },
      },
    ],
    culture: {
      summary: {
        it: 'A Venezia il ritmo è dettato dall’acqua e dai passi: una città fragile e raffinata che rivela la sua anima più autentica al mattino presto e dopo il tramonto.',
        en: 'Venice moves at the pace of footsteps and tides—a delicate, poetic city that reveals its truest soul at dawn and after evening ferries depart.',
      },
      customs: [
        {
          it: 'Verifica prima di partire se le tue date prevedono il contributo d’accesso giornaliero per i visitatori in giornata (chi pernotta in struttura paga la tassa di soggiorno ed è esente, ma deve registrarsi).',
          en: 'Check before arrival whether your dates fall under Venice’s day-tripper access fee (overnight guests are exempt via hotel city tax, though registration still applies).',
        },
        {
          it: 'Non tuffarti nei canali, non fare picnic sui ponti o gradini e porta valigie leggere con ruote silenziose: i ponti hanno centinaia di gradini.',
          en: 'Never swim in canals or picnic on bridges and church steps, and pack light—crossing Venice’s stone bridges means plenty of stairs.',
        },
        {
          it: 'Per attraversare il Canal Grande con 2 € come fanno i veneziani usa i traghetti in gondola (stazi di Santa Sofia, San Tomà, Dogana) stando in piedi o seduto.',
          en: 'Cross the Grand Canal like a local for ~2 € aboard a standing-room traghetto ferry gondola at Santa Sofia, San Tomà, or Dogana.',
        },
      ],
      phrase: {
        local: 'Un’ombra de vin e do cicchetti, grassie!',
        pronunciation: 'oon OHM-brah deh veen eh doh cheek-KEHT-tee, GRAHS-syeh',
        meaning: { it: 'Un bicchiere di vino e due cicchetti, grazie! (in veneziano)', en: 'A small glass of wine and two cicchetti, thank you! (Venetian dialect)' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Ghetto Ebraico di Venezia (Cannaregio): il primo ghetto della storia (1516), con sinagoghe storiche, librerie e campi silenziosi affacciati sui canali.',
          en: 'Venice’s Historic Jewish Ghetto (Cannaregio): the world’s first ghetto (1516), home to tucked-away synagogues, bakeries, and quiet canalside squares.',
        },
        {
          it: 'Scala Contarini del Bovolo e Libreria Acqua Alta: una raffinata chiocciola tardo-gotica nascosta vicino a Campo Manin e una libreria stravagante con libri stipati in una gondola.',
          en: 'Scala Contarini del Bovolo & Libreria Acqua Alta: a hidden spiral Renaissance staircase tucked off Campo Manin and an eccentric bookshop stacking volumes in a gondola.',
        },
        {
          it: 'Isola di San Giorgio Maggiore e Castello (Via Garibaldi): sali sul campanile di fronte a San Marco senza folle per la vista più iconica sul Bacino.',
          en: 'San Giorgio Maggiore & Castello (Via Garibaldi): ride the elevator up the bell tower across from St. Mark’s for crowd-free panoramic views.',
        },
      ],
      dayTrips: [
        {
          it: 'Torcello e Mazzorbo (50 min in vaporetto): l’isola più antica della laguna, quasi disabitata, con i mosaici bizantini della Cattedrale di Santa Maria Assunta.',
          en: 'Torcello & Mazzorbo (50 min by vaporetto): the lagoon’s tranquil, nearly deserted founding island with extraordinary 7th-century Byzantine mosaics.',
        },
        {
          it: 'Padova o Verona (30–70 min in treno da Santa Lucia): la Cappella degli Scrovegni di Giotto a Padova, oppure l’Arena romana e i ponti sull’Adige a Verona.',
          en: 'Padua or Verona (30–70 min by train from Santa Lucia): Giotto’s luminous Scrovegni Chapel in Padua, or Verona’s Roman amphitheater and riverside lanes.',
        },
      ],
      savingTips: [
        {
          it: 'Il singolo biglietto del vaporetto costa 9,50 €, quindi acquista il pass ACTV 24h/48h/72h se prevedi di visitare Murano, Burano e percorrere il Canal Grande (Linea 1).',
          en: 'A single vaporetto ride costs 9.50 €, so buy a 24h/48h/72h ACTV pass whenever you plan to cruise the Grand Canal (Line 1) and visit Murano/Burano.',
        },
        {
          it: 'Pranza facendo un giro di bacari tra Cannaregio e Rialto (cicchetti a 2–3 € l’uno) e bevi dalle fontanelle pubbliche di acqua fresca sparse nei campi.',
          en: 'Turn lunch into a bacaro crawl in Cannaregio or Rialto (cicchetti run 2–3 € each) and refill bottles at free public drinking fountains in the squares.',
        },
        {
          it: 'Dormire a Mestre o Marghera (10 min di treno da Venezia Santa Lucia) abbatte sensibilmente il costo dell’alloggio in alta stagione.',
          en: 'Staying near Venice Mestre station (a 10-minute train ride into Santa Lucia) can cut accommodation costs sharply during peak months.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono essenziali per andare oltre la Venezia “mordi e fuggi”: una giornata tra San Marco e Rialto, una tra Dorsoduro, Cannaregio e i musei, e una terza dedicata alla laguna tra Murano, Burano e Torcello.',
        en: '3 days transform Venice from a rushed day-trip into pure magic: one day for St. Mark’s and Rialto, one for Dorsoduro, Cannaregio, and art museums, and a third gliding out to Murano, Burano, and Torcello.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/italy/venice',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $118 budget, $302 comfort, $787 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $118 budget, $302 mid-range, $787 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Venice',
        type: 'cost-of-living',
        note: {
          it: 'Riferimenti locali sui prezzi di ristorazione, trasporti lagunari ACTV e spese quotidiane.',
          en: 'Local cost-of-living data for Venetian dining, ACTV lagoon transit, and everyday expenses.',
        },
      },
      {
        name: 'Venezia Unica',
        url: 'https://www.veneziaunica.it/en',
        type: 'official',
        note: {
          it: 'Portale ufficiale della Città di Venezia per pass trasporti ACTV, musei civici e accessi.',
          en: 'Official City of Venice portal for ACTV water-bus passes, civic museums, and visitor info.',
        },
      },
    ],
  },
  {
    id: 'vienna',
    name: { it: 'Vienna', en: 'Vienna' },
    country: { it: 'Austria', en: 'Austria' },
    countryIsoA3: 'AUT',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 48.2082, lng: 16.3738 },
    idealDays: 4,
    minDays: 3,
    maxDays: 5,
    bestMonths: [4, 5, 6, 9, 10, 12],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno esaltano i giardini imperiali e i vigneti sulle colline; dicembre trasforma le piazze in incantevoli mercatini di Natale.',
      en: 'Spring and early autumn bring blooming imperial gardens and lively hillside wine taverns, while December fills the grand squares with Christmas markets.',
    },
    vibes: ['culture', 'architecture', 'history', 'food'],
    tagline: {
      it: 'Sfarzo asburgico, musica classica immortale, caffè letterari UNESCO e una qualità della vita tra le più alte al mondo.',
      en: 'Habsburg imperial splendor, timeless classical music, UNESCO-listed coffeehouses, and one of the highest qualities of life on Earth.',
    },
    overview: {
      it: 'Capitale della musica di Mozart, Beethoven e Mahler, Vienna unisce maestosi palazzi barocchi e collezioni d’arte enciclopediche lungo la Ringstraße a una città sorprendentemente verde, sicura, efficientissima nei trasporti e ricca di osterie vinicole (Heuriger) ai margini del Bosco Viennese.',
      en: 'Musical home of Mozart, Beethoven, and Mahler, Vienna pairs opulent Baroque palaces and encyclopedic museums along the Ringstraße with spotless public transit, sprawling parks, and rustic vineyard taverns (Heuriger) right inside city limits.',
    },
    accentColor: '#eab308',
    dailyCostsEur: {
      budget: { accommodation: 30, food: 18, transport: 6, activities: 10, extras: 4 },
      comfort: { accommodation: 94, food: 42, transport: 11, activities: 21, extras: 9 },
      luxury: { accommodation: 284, food: 104, transport: 26, activities: 42, extras: 20 },
    },
    mustVisit: [
      {
        name: { it: 'Castello di Schönbrunn e Giardini Imperiali', en: 'Schönbrunn Palace & Imperial Gardens' },
        description: {
          it: 'La residenza estiva rococò degli Asburgo con oltre 1.400 stanze, la spettacolare Gloriette panoramica e il parco labirintico patrimonio UNESCO.',
          en: 'The Habsburgs’ Rococo summer palace boasting 1,441 rooms, formal terraced gardens, and the hilltop Gloriette overlooking Vienna.',
        },
        durationHours: 4,
        estimatedCostEur: 32,
        category: { it: 'Palazzo Imperiale', en: 'Imperial Palace' },
      },
      {
        name: { it: 'Palazzo del Belvedere (Il Bacio di Klimt)', en: 'Belvedere Palace (Klimt’s The Kiss)' },
        description: {
          it: 'Due gioielli barocchi uniti da giardini a terrazze che custodiscono la più importante raccolta al mondo di Gustav Klimt insieme a Schiele e Kokoschka.',
          en: 'Twin Baroque palaces joined by sculpted gardens, housing the world’s largest collection of Gustav Klimt alongside Egon Schiele.',
        },
        durationHours: 3,
        estimatedCostEur: 18,
        category: { it: 'Arte & Architettura', en: 'Art & Architecture' },
      },
      {
        name: { it: 'Kunsthistorisches Museum e Hofburg', en: 'Kunsthistorisches Museum & Hofburg Palace' },
        description: {
          it: 'Il palazzo invernale imperiale e il monumentale museo di belle arti con opere di Bruegel, Vermeer, Caravaggio e Raffaello sotto cupole affrescate.',
          en: 'The sprawling imperial winter palace paired with Vienna’s grand Fine Arts Museum, starring Bruegel, Vermeer, Caravaggio, and Raphael.',
        },
        durationHours: 4,
        estimatedCostEur: 21,
        category: { it: 'Museo & Storia', en: 'Museum & History' },
      },
      {
        name: { it: 'Duomo di Santo Stefano, Ringstraße e Staatsoper', en: 'St. Stephen’s Cathedral, Ringstraße & State Opera' },
        description: {
          it: 'Il tetto policromo a rombi di Stephansdom nel cuore pedonale, seguito dal viale monumentale e da un concerto o tour alla leggendaria Opera di Stato.',
          en: 'The patterned tiled roof of St. Stephen’s Cathedral in the pedestrian core, followed by the grand Ringstraße boulevard and the Vienna State Opera.',
        },
        durationHours: 3,
        estimatedCostEur: 15,
        category: { it: 'Musica & Centro', en: 'Music & Old Town' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Wiener Schnitzel & Erdäpfelsalat', en: 'Wiener Schnitzel & Austrian Potato Salad' },
        description: {
          it: 'Sottilissima cotoletta di vitello impanata e fritta fino a diventare dorata e croccante, accompagnata da insalata tiepida di patate all’aceto e limone.',
          en: 'Paper-thin breaded veal cutlet fried to crisp golden perfection and served with tangy warm Austrian potato salad and lemon.',
        },
        avgPriceEur: 22,
        whereToTry: { it: 'Figlmüller, Gasthaus Pöschl o Meissl & Schadn', en: 'Figlmüller, Gasthaus Pöschl, or Meissl & Schadn' },
      },
      {
        dish: { it: 'Melange, Sachertorte o Apfelstrudel in Kaffeehaus', en: 'Melange Coffee, Sachertorte or Apfelstrudel' },
        description: {
          it: 'Il rito dei caffè storici viennesi: caffè cremoso servito su vassoio d’argento con bicchiere d’acqua e una fetta di torta al cioccolato o strudel caldo.',
          en: 'Vienna’s cherished coffeehouse ritual: frothy Melange served on a silver tray with water alongside rich chocolate Sachertorte or warm apple strudel.',
        },
        avgPriceEur: 11,
        whereToTry: { it: 'Café Sperl, Café Hawelka, Café Central o Demel', en: 'Café Sperl, Café Hawelka, Café Central, or Demel' },
      },
      {
        dish: { it: 'Käsekrainer al Würstelstand & Vino in Heuriger', en: 'Käsekrainer Sausage Stand & Heuriger Wine' },
        description: {
          it: 'Lo street food più amato a ogni ora — salsiccia ripiena di formaggio fuso con senape e rafano — oppure tagliere rustico con vino bianco giovane tra i vigneti.',
          en: 'Vienna’s iconic late-night snack—cheese-stuffed grilled sausage with mustard and horseradish—or rustic platters with crisp local white wine in a vineyard tavern.',
        },
        avgPriceEur: 9,
        whereToTry: { it: 'Bitzinger (davanti all’Albertina) o gli Heuriger di Grinzing/Stammersdorf', en: 'Bitzinger (by the Albertina) or hillside Heuriger in Grinzing/Stammersdorf' },
      },
    ],
    culture: {
      summary: {
        it: 'Vienna coltiva un’eleganza rilassata: la cultura dei caffè è patrimonio immateriale UNESCO e la musica dal vivo è accessibile a tutte le tasche, dai grandi teatri ai piccoli circoli.',
        en: 'Vienna balances imperial polish with cozy Gemütlichkeit: its coffeehouse culture is UNESCO-protected and world-class concerts remain accessible to everyone.',
      },
      customs: [
        {
          it: 'Nei caffè tradizionali puoi restare per ore a leggere un giornale o scrivere dopo aver ordinato un solo caffè: non verrai mai messo sotto pressione per liberare il tavolo.',
          en: 'In traditional Viennese coffeehouses you are welcome to linger for hours over a single coffee and a newspaper without ever being rushed.',
        },
        {
          it: 'Alla Staatsoper e al Musikverein esistono biglietti in piedi (“Stehplätze”) a 10–18 € venduti poco prima dello spettacolo: il segreto dei melomani viennesi.',
          en: 'Both the State Opera and Musikverein sell standing-room tickets (“Stehplätze”) for ~10–18 € shortly before curtain—a beloved local tradition.',
        },
        {
          it: 'I negozi al dettaglio (inclusi molti supermercati) sono chiusi la domenica: organizza gli acquisti entro sabato sera, tranne nelle stazioni ferroviarie principali.',
          en: 'Most retail shops and supermarkets close on Sundays; plan grocery runs by Saturday evening (major train stations remain open).',
        },
      ],
      phrase: {
        local: 'Grüß Gott — Eine Melange, bitte!',
        pronunciation: 'groos goht — EYE-nuh meh-LAHN-zhuh, BIH-tuh',
        meaning: { it: 'Buongiorno (saluto austriaco) — Una Melange, per favore!', en: 'Good day (Austrian greeting) — One Melange coffee, please!' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'MuseumsQuartier e quartiere Neubau (7° distretto): cortili barocchi trasformati in salotto creativo all’aperto tra musei moderni, design e bistrot indipendenti.',
          en: 'MuseumsQuartier & Neubau (7th District): former imperial stables reborn as Vienna’s open-air creative courtyard surrounded by indie boutiques and bistros.',
        },
        {
          it: 'Passeggiata tra i vigneti del Kahlenberg fino a Grinzing o Nussdorf: sentieri panoramici sul Danubio raggiungibili direttamente in tram urbano.',
          en: 'Kahlenberg vineyard walk down to Grinzing or Nussdorf: scenic trails overlooking the Danube and city skyline, easily reached by city tram.',
        },
        {
          it: 'Hundertwasserhaus e Kunst Haus Wien: architetture visionarie, facciate colorate senza linee rette e alberi che crescono direttamente dalle finestre.',
          en: 'Hundertwasserhaus & Kunst Haus Wien: whimsical, colorful organic architecture without straight lines, where trees sprout right out of balconies.',
        },
      ],
      dayTrips: [
        {
          it: 'Bratislava (1 ora in treno o catamarano sul Danubio): la capitale slovacca con il centro storico compatto e il castello bianco sul fiume, perfetta per mezza giornata.',
          en: 'Bratislava (1 hr by train or Danube hydrofoil): Slovakia’s compact, charming capital and hilltop castle make an effortless cross-border day trip.',
        },
        {
          it: 'Valle della Wachau — Melk e Dürnstein (1h15 in treno): abbazia benedettina barocca affacciata sul Danubio, vigneti terrazzati e borghi medievali.',
          en: 'Wachau Valley — Melk & Dürnstein (1h15 by train): a golden Baroque abbey perched above the Danube, terraced Riesling vineyards, and medieval towns.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista un abbonamento Wiener Linien 48h o 72h (~14–17 €): metro, tram e bus funzionano con puntualità impeccabile fino a tarda notte.',
          en: 'Grab a 48h or 72h Wiener Linien transit pass (~14–17 €): Vienna’s spotless U-Bahn, trams, and buses reach every corner smoothly.',
        },
        {
          it: 'Sfrutta i biglietti in piedi alla Staatsoper, visita gratis il parco di Schönbrunn e la chiesa barocca di Karlskirche dall’esterno, e pranza al mercato Naschmarkt o con i menu feriali (“Mittagsmenü”).',
          en: 'Use standing-room opera tickets, stroll Schönbrunn’s vast gardens for free, and eat affordable weekday “Mittagsmenü” lunches or Würstelstand bites.',
        },
        {
          it: 'Molti musei (tra cui Wien Museum su Karlsplatz) offrono la collezione permanente gratuita o l’ingresso libero la prima domenica del mese.',
          en: 'Several top museums—including the newly renovated Wien Museum on Karlsplatz—offer free permanent exhibitions or free first-Sunday admission.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni offrono a Vienna il respiro che merita: una giornata per il centro storico e Hofburg, una per Schönbrunn, una tra Belvedere e Kunsthistorisches Museum e la quarta per il Danubio, i vigneti o una gita a Bratislava.',
        en: '4 days give Vienna its ideal rhythm: one day for the historic core and Hofburg, one for Schönbrunn, one for the Belvedere and Kunsthistorisches Museum, and a fourth for hillside wine taverns or a quick Danube trip to Bratislava.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/austria/vienna',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $72 budget, $189 comfort, $509 lusso USD/giorno (equivalenti a €68 / €177 / €476/giorno).',
          en: 'Daily traveler benchmarks: $72 budget, $189 mid-range, $509 luxury USD/day (converted to €68 / €177 / €476/day).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Vienna',
        type: 'cost-of-living',
        note: {
          it: 'Indice locale del costo della vita per ristorazione, Kaffeehaus e trasporti Wiener Linien.',
          en: 'Local cost-of-living figures for dining, coffeehouses, and Wiener Linien public transit.',
        },
      },
      {
        name: 'Vienna Tourist Board',
        url: 'https://www.wien.info/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Vienna per musei, concerti, Vienna City Card ed eventi.',
          en: 'Official Vienna visitor portal covering museums, concerts, Vienna City Card, and seasonal events.',
        },
      },
    ],
  },
  {
    id: 'porto',
    name: { it: 'Porto', en: 'Porto' },
    country: { it: 'Portogallo', en: 'Portugal' },
    countryIsoA3: 'PRT',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 41.1579, lng: -8.6291 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Maggio, giugno, settembre e ottobre portano giornate soleggiate sul Douro, vendemmia in autunno e temperature miti per passeggiare su e giù tra i belvedere.',
      en: 'May, June, September, and October bring bright Atlantic sun along the Douro, autumn harvest energy, and mild weather for climbing the city’s steep lanes.',
    },
    vibes: ['food', 'culture', 'architecture', 'history'],
    tagline: {
      it: 'Case colorate aggrappate sul Douro, azulejos blu cobalto, cantine di vino Porto e tramonti dal Ponte Dom Luís I.',
      en: 'Pastel riverfront houses stacked above the Douro, cobalt-blue azulejos, historic port wine lodges, and golden sunsets from Dom Luís I Bridge.',
    },
    overview: {
      it: 'Più raccolta, verace e granitica rispetto a Lisbona, Porto seduce con il suo centro storico UNESCO che precipita verso il fiume Douro. Tra chiese rivestite di piastrelle dipinte a mano, librerie neogotiche, cantine secolari a Vila Nova de Gaia e cucina sostanziosa del nord, è una delle fughe europee più appaganti.',
      en: 'More intimate and granite-hewn than Lisbon, Porto enchants with a UNESCO-listed historic core tumbling down to the Douro River. Between hand-painted tile churches, ornate bookshops, historic port cellars in Vila Nova de Gaia, and hearty northern cooking, it is one of Europe’s most rewarding city breaks.',
    },
    accentColor: '#2563eb',
    dailyCostsEur: {
      budget: { accommodation: 30, food: 19, transport: 5, activities: 9, extras: 4 },
      comfort: { accommodation: 84, food: 40, transport: 9, activities: 18, extras: 9 },
      luxury: { accommodation: 228, food: 86, transport: 22, activities: 33, extras: 18 },
    },
    mustVisit: [
      {
        name: { it: 'Quartiere Ribeira e Ponte Dom Luís I', en: 'Ribeira District & Dom Luís I Bridge' },
        description: {
          it: 'Il dedalo medievale di facciate ocra e rosse affacciato sul Douro, dominato dall’iconico ponte in ferro a due livelli progettato dalla scuola di Eiffel.',
          en: 'The medieval waterfront tangle of ochre and terracotta facades crowned by the iconic double-deck iron arch bridge linking Porto to Gaia.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Stazione di São Bento e Torre dos Clérigos', en: 'São Bento Station & Clérigos Tower' },
        description: {
          it: 'Un atrio ferroviario rivestito da 20.000 azulejos bianchi e blu che narrano la storia del Portogallo, seguito dal campanile barocco con vista a 360°.',
          en: 'A grand railway vestibule lined with 20,000 cobalt-blue azulejos depicting Portuguese history, paired with the Baroque bell tower’s panoramic views.',
        },
        durationHours: 2.5,
        estimatedCostEur: 8,
        category: { it: 'Architettura', en: 'Architecture' },
      },
      {
        name: { it: 'Cantine di Vino Porto a Vila Nova de Gaia', en: 'Port Wine Cellars in Vila Nova de Gaia' },
        description: {
          it: 'Attraversa il ponte per visitare le storiche cantine di invecchiamento (Taylor’s, Graham’s, Sandeman o Ferreira) e degustare Tawny e Ruby affacciati sullo skyline.',
          en: 'Cross the river to tour centuries-old port aging lodges (Taylor’s, Graham’s, Ferreira) and taste vintage Ruby and Tawny facing Porto’s skyline.',
        },
        durationHours: 2.5,
        estimatedCostEur: 22,
        category: { it: 'Enogastronomia', en: 'Wine & Culture' },
      },
      {
        name: { it: 'Palácio da Bolsa, Chiesa di São Francisco e Livraria Lello', en: 'Palácio da Bolsa, São Francisco Church & Livraria Lello' },
        description: {
          it: 'Il sontuoso Salone Arabo neomoresco, gli stucchi dorati barocchi di São Francisco e una delle librerie neogotiche più scenografiche d’Europa.',
          en: 'The glittering Moorish Revival Arab Room, gold-drenched Baroque carvings inside São Francisco, and one of Europe’s most theatrical historic bookshops.',
        },
        durationHours: 3.5,
        estimatedCostEur: 28,
        category: { it: 'Storia & Arte', en: 'History & Art' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Francesinha & Bifana alla Portuense', en: 'Francesinha & Porto-Style Bifana' },
        description: {
          it: 'Il piatto più celebre e opulento di Porto: toast multistrato con bistecca, salsiccia, formaggio fuso e salsa calda alla birra e pomodoro, servito con patatine.',
          en: 'Porto’s legendary indulgent comfort dish: a layered steak-and-sausage sandwich blanketed in melted cheese and warm beer-tomato sauce with fries.',
        },
        avgPriceEur: 13,
        whereToTry: { it: 'Café Santiago, Brasão Aliados o Conga (per la bifana piccante)', en: 'Café Santiago, Brasão Aliados, or Conga (for spicy bifanas)' },
      },
      {
        dish: { it: 'Polpo alla Lagareiro & Baccalà di Mercato', en: 'Polvo à Lagareiro & Traditional Bacalhau' },
        description: {
          it: 'Polpo tenerissimo arrostito con olio extravergine, aglio e patate schiacciate, affiancato dalle mille ricette del nord per il baccalà.',
          en: 'Tender roasted octopus bathed in fragrant olive oil and garlic with crushed potatoes, alongside northern Portugal’s endless salt-cod classics.',
        },
        avgPriceEur: 17,
        whereToTry: { it: 'Taberna dos Mercadores, Adega São Nicolau o Casa Guedes', en: 'Taberna dos Mercadores, Adega São Nicolau, or Casa Guedes' },
      },
      {
        dish: { it: 'Pastel de Nata, Bolinho de Bacalhau & Porto Tonic', en: 'Pastel de Nata, Cod Fritters & White Port Tonic' },
        description: {
          it: 'Crocchette di baccalà appena fritte al Mercato do Bolhão, sfoglie alla crema calde e l’aperitivo locale a base di Porto bianco secco, tonica e menta.',
          en: 'Piping-hot salt-cod fritters at Bolhão Market, flaky custard tarts, and Porto’s refreshing signature aperitif of dry white port with tonic and mint.',
        },
        avgPriceEur: 6,
        whereToTry: { it: 'Mercado do Bolhão, Fábrica da Nata o Manteigaria (Rua Alexandre Braga)', en: 'Mercado do Bolhão, Fábrica da Nata, or Manteigaria' },
      },
    ],
    culture: {
      summary: {
        it: 'Gli abitanti di Porto (“tripeiros”) sono schietti, generosi e fieri della propria identità operosa, delle cantine storiche e del legame con l’Atlantico.',
        en: 'Locals (“tripeiros”) are warm, down-to-earth, and fiercely proud of their mercantile heritage, wine lodges, and wild Atlantic coastline.',
      },
      customs: [
        {
          it: 'A Porto il tramonto migliore si guarda dal Jardim do Morro o dal piazzale del Mosteiro da Serra do Pilar sul lato di Gaia, raggiungibili a piedi sul piano superiore del ponte.',
          en: 'The city’s favorite sunset gathering happens at Jardim do Morro and Serra do Pilar Monastery on the Gaia side—walk across the bridge’s upper deck.',
        },
        {
          it: 'Come nel resto del Portogallo, il couvert (pane, olive, formaggio) portato al tavolo si paga solo se lo consumi.',
          en: 'As across Portugal, table appetizers (couvert) brought before ordering are optional—you only pay for items you touch.',
        },
        {
          it: 'Per visitare Livraria Lello è necessario prenotare online un voucher d’ingresso a fascia oraria (il costo viene scalato se acquisti un libro).',
          en: 'Entering Livraria Lello requires an online timed voucher in advance, whose cost is credited toward any book purchase inside.',
        },
      ],
      phrase: {
        local: 'Bom dia, um Porto tónico, por favor',
        pronunciation: 'bohm DEE-ah, oom POHR-too TOH-nee-koo, pohr fah-VOHR',
        meaning: { it: 'Buongiorno, un Porto tonic per favore', en: 'Good day, one white Port and tonic, please' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Foz do Douro e Tram 1 lungo il fiume fino all’oceano: passeggiate sul lungomare tra fari battuti dalle onde, caffè sul mare e spiagge atlantiche.',
          en: 'Foz do Douro via historic Tram 1: follow the river mouth out to ocean lighthouses, breezy coastal cafés, and crashing Atlantic waves.',
        },
        {
          it: 'Quartiere di Cedofeita e Rua Miguel Bombarda: gallerie d’arte contemporanea, cortili nascosti, vinili e caffè specialty lontano dai percorsi più turistici.',
          en: 'Cedofeita & Rua Miguel Bombarda: contemporary art galleries, hidden garden cafés, vinyl shops, and indie eateries away from the riverfront crowds.',
        },
        {
          it: 'Jardins do Palácio de Cristal: parco romantico a terrazze con pavoni liberi e scorci spettacolari sulle anse del fiume Douro verso l’Atlantico.',
          en: 'Crystal Palace Gardens (Jardins do Palácio de Cristal): romantic terraced parkland with roaming peacocks and sweeping vistas down the Douro toward the sea.',
        },
      ],
      dayTrips: [
        {
          it: 'Valle del Douro — Peso da Régua e Pinhão (2 ore in treno panoramico lungo il fiume): vigneti terrazzati UNESCO, quintas storiche e gite in barca.',
          en: 'Douro Valley — Peso da Régua & Pinhão (2 hrs via scenic riverfront train): UNESCO terraced vineyards, hillside wine estates, and river cruises.',
        },
        {
          it: 'Guimarães o Braga (1 ora in treno suburbano): il centro medievale dove nacque il Portogallo a Guimarães, o la scenografica scalinata barocca del Bom Jesus a Braga.',
          en: 'Guimarães or Braga (1 hr by commuter train): Portugal’s medieval birthplace in Guimarães, or Braga’s dramatic Baroque sanctuary staircase at Bom Jesus.',
        },
      ],
      savingTips: [
        {
          it: 'Esplora la città a piedi (il centro è compatto) e usa la tessera Andante per la metro verso l’aeroporto o Matosinhos; evita la funicolare se hai gambe allenate.',
          en: 'Walk the compact historic center and load an Andante card for metro rides from the airport or out to Matosinhos beach.',
        },
        {
          it: 'Molti dei luoghi più iconici (Stazione di São Bento, Capela das Almas, Igreja do Carmo, Ponte Dom Luís I, Mercado do Bolhão) sono completamente gratuiti.',
          en: 'Many of Porto’s signature sights—São Bento Station, tiled Capela das Almas, Dom Luís I Bridge, and Bolhão Market—are completely free.',
        },
        {
          it: 'Per mangiare pesce alla brace di altissima qualità a prezzi locali, prendi la metro fino a Matosinhos dove i ristoranti cuociono direttamente sul marciapiede.',
          en: 'For top-notch charcoal-grilled seafood at neighborhood prices, hop the metro to Matosinhos where restaurants grill fresh catch right on the street.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono perfetti per Porto: due giornate piene tra Ribeira, Baixa, azulejos, cantine di Gaia e Foz do Douro, più un terzo giorno interamente dedicato ai vigneti della Valle del Douro o a Guimarães.',
        en: '3 days fit Porto seamlessly: two unhurried days for Ribeira, Baixa’s tiled churches, Gaia’s port cellars, and Foz do Douro, plus a third day for a scenic Douro Valley or Guimarães excursion.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/portugal/porto',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $72 budget, $171 comfort, $413 lusso USD/giorno (equivalenti a €67 / €160 / €387/giorno).',
          en: 'Daily traveler benchmarks: $72 budget, $171 mid-range, $413 luxury USD/day (converted to €67 / €160 / €387/day).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Porto',
        type: 'cost-of-living',
        note: {
          it: 'Riferimenti locali sui prezzi di tascas, trasporti Andante e costo della vita a Porto.',
          en: 'Local price benchmarks for tascas, Andante transit fares, and daily expenses in Porto.',
        },
      },
      {
        name: 'Visit Porto',
        url: 'https://visitporto.travel/en-GB',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Porto per Porto.Card, itinerari culturali e cantine.',
          en: 'Official Porto tourism portal covering Porto.Card, cultural routes, and wine lodges.',
        },
      },
    ],
  },
  {
    id: 'seville',
    name: { it: 'Siviglia', en: 'Seville' },
    country: { it: 'Spagna', en: 'Spain' },
    countryIsoA3: 'ESP',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 37.3891, lng: -5.9845 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [3, 4, 5, 10, 11],
    bestSeasonNote: {
      it: 'La primavera (marzo-maggio) profuma di zagara d’arancio con giornate soleggiate perfette; l’autunno è mite e luminoso, mentre luglio-agosto superano spesso i 40 °C.',
      en: 'Spring (March–May) fills the air with orange blossom and warm sunshine, and autumn stays balmy—avoid July–August when temperatures regularly top 40 °C.',
    },
    vibes: ['culture', 'history', 'food', 'architecture', 'nightlife'],
    tagline: {
      it: 'Cuore vibrante dell’Andalusia: palazzi mudéjar, cortili profumati d’arancio, flamenco appassionato e tapas a ogni angolo.',
      en: 'Andalusia’s sun-drenched heart: Mudéjar palaces, orange-scented courtyards, soul-stirring flamenco, and endless tapas bars.',
    },
    overview: {
      it: 'Città solare e teatrale attraversata dal Guadalquivir, Siviglia fonde l’eredità islamica e cristiana in capolavori come il Real Alcázar e la Giralda. La vita scorre all’aperto tra i vicoli bianchi di Santa Cruz, i bar di tapas di Triana e il ritmo magnetico delle chitarre flamenche.',
      en: 'Sunlit and deeply theatrical along the Guadalquivir River, Seville fuses Moorish and Christian heritage in wonders like the Real Alcázar and La Giralda. Daily life unfolds outdoors across Santa Cruz’s whitewashed lanes, Triana’s tile-clad tapas bars, and intimate flamenco rooms.',
    },
    accentColor: '#d97706',
    dailyCostsEur: {
      budget: { accommodation: 24, food: 16, transport: 4, activities: 8, extras: 4 },
      comfort: { accommodation: 80, food: 37, transport: 8, activities: 18, extras: 8 },
      luxury: { accommodation: 278, food: 96, transport: 24, activities: 37, extras: 20 },
    },
    mustVisit: [
      {
        name: { it: 'Real Alcázar di Siviglia', en: 'Real Alcázar of Seville' },
        description: {
          it: 'Il palazzo reale ancora in uso più antico d’Europa: un trionfo di archi mudéjar, azulejos scintillanti, cortili d’acqua e giardini esotici pieni di pavoni.',
          en: 'Europe’s oldest royal palace still in use—an intoxicating symphony of Mudéjar arches, shimmering tilework, reflecting pools, and lush palace gardens.',
        },
        durationHours: 3,
        estimatedCostEur: 15,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Cattedrale di Siviglia e Torre della Giralda', en: 'Seville Cathedral & La Giralda' },
        description: {
          it: 'La più grande cattedrale gotica del mondo, con la tomba di Cristoforo Colombo e l’ex minareto almohade salibile tramite 35 rampe panoramiche.',
          en: 'The world’s largest Gothic cathedral, housing Christopher Columbus’s tomb and the former Almohad minaret climbed via 35 sweeping ramps.',
        },
        durationHours: 2.5,
        estimatedCostEur: 13,
        category: { it: 'Architettura & Storia', en: 'Architecture & History' },
      },
      {
        name: { it: 'Plaza de España e Parco di María Luisa', en: 'Plaza de España & María Luisa Park' },
        description: {
          it: 'La grandiosa piazza semicircolare del 1929 con canali, ponti in ceramica e 48 alcove dedicate alle province spagnole, immersa in un parco ombreggiato.',
          en: 'The sweeping 1929 semicircular plaza of ceramic bridges, rowing canals, and 48 tiled provincial alcoves set inside lush María Luisa Park.',
        },
        durationHours: 2,
        estimatedCostEur: 0,
        category: { it: 'Icona', en: 'Landmark' },
      },
      {
        name: { it: 'Barrio de Santa Cruz, Triana e Spettacolo di Flamenco', en: 'Santa Cruz, Triana & Authentic Flamenco' },
        description: {
          it: 'L’antico quartiere ebraico di vicoli ombreggiati, il quartiere gitano e ceramista di Triana oltre il fiume e una serata intima in un tablao tradizionale.',
          en: 'The jasmine-scented medieval lanes of Santa Cruz, Triana’s proud riverside pottery district, and an intimate live flamenco performance.',
        },
        durationHours: 4,
        estimatedCostEur: 25,
        category: { it: 'Cultura & Tradizione', en: 'Culture & Tradition' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Tapas Sivigliane: Salmorejo, Espinacas con Garbanzos & Carrillada', en: 'Sevillian Tapas: Salmorejo, Spinach & Chickpeas & Braised Pork Cheeks' },
        description: {
          it: 'Crema fredda di pomodoro con prosciutto iberico, spinaci speziati con ceci di origine moresca e guancia di maiale iberico cotta lentamente nel vino Pedro Ximénez.',
          en: 'Velvety chilled tomato salmorejo topped with Jamón Ibérico, Moorish-spiced spinach with chickpeas, and melt-in-the-mouth pork cheeks in sherry sauce.',
        },
        avgPriceEur: 14,
        whereToTry: { it: 'El Rinconcillo (1670), Bodega Santa Cruz o Bar Las Golondrinas (Triana)', en: 'El Rinconcillo (est. 1670), Bodega Santa Cruz, or Las Golondrinas (Triana)' },
      },
      {
        dish: { it: 'Jamón Ibérico de Bellota & Pescaito Frito', en: 'Jamón Ibérico de Bellota & Crispy Fried Fish' },
        description: {
          it: 'Prosciutto iberico tagliato a coltello al momento e cartocci leggeri di pesce azzurro e calamari fritti, serviti con birra ghiacciata o vino bianco Manzanilla.',
          en: 'Hand-carved acorn-fed Iberian ham and feather-light paper cones of crispy fried anchovies and squid paired with ice-cold Manzanilla sherry.',
        },
        avgPriceEur: 15,
        whereToTry: { it: 'Freiduría Puerta de la Carne, Casa Morales o Mercado de Triana', en: 'Freiduría Puerta de la Carne, Casa Morales, or Triana Market' },
      },
      {
        dish: { it: 'Tostada con Tomate e Aceite o Churros con Chocolate', en: 'Andalusian Tostada or Morning Churros' },
        description: {
          it: 'La colazione classica andalusa su pane tostato caldo con olio extravergine e pomodoro grattugiato, oppure churros sottili e croccanti appena fritti.',
          en: 'Andalusia’s beloved breakfast of warm toasted bread drizzled with olive oil and crushed tomato, or crisp freshly fried churros.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Bar El Comercio (churros) o caffetterie di Alameda de Hércules', en: 'Bar El Comercio (churros) or cafés around Alameda de Hércules' },
      },
    ],
    culture: {
      summary: {
        it: 'Siviglia celebra l’arte di vivere in strada (“ir de tapas”): si salta di bar in bar ordinando due piattini in piedi al bancone, tra conversazioni animate fino a mezzanotte.',
        en: 'Seville perfected the art of street-level sociability (“ir de tapas”)—hopping between lively taverns for two small plates at a time well past midnight.',
      },
      customs: [
        {
          it: 'Gli orari seguono il sole del sud: pranzo tra le 14:00 e le 16:00, riposo pomeridiano nei piccoli negozi (14:30–17:30) e tapas serali dalle 20:30 in poi.',
          en: 'Daily schedules follow the southern sun: lunch runs 2:00–4:00 PM, many small shops close for mid-afternoon siesta, and dinner kicks off after 8:30 PM.',
        },
        {
          it: 'Prenota il Real Alcázar sul sito ufficiale con largo anticipo: i biglietti giornalieri sono contingentati e spesso esauriti già giorni prima.',
          en: 'Reserve Real Alcázar tickets well ahead on the official website—daily entry slots are strictly capped and frequently sell out days in advance.',
        },
        {
          it: 'Le arance che vedi sugli oltre 40.000 alberi lungo le strade sono arance amare ornamentali (usate per marmellate), non da mangiare direttamente dall’albero.',
          en: 'The bright oranges hanging from Seville’s 40,000 street trees are bitter Seville oranges used for marmalade—never bite straight into one.',
        },
      ],
      phrase: {
        local: 'Una caña y dos tapas, por favor',
        pronunciation: 'OO-nah KAH-nyah ee dohs TAH-pahs, pohr fah-BOHR',
        meaning: { it: 'Una birra piccola alla spina e due tapas, per favore', en: 'A small draft beer and two tapas, please' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Casa de Pilatos e Palacio de las Dueñas: dimore nobiliari rinascimentali-mudéjar ricche di giardini silenziosi, azulejos e cortili fioriti senza le folle dell’Alcázar.',
          en: 'Casa de Pilatos & Palacio de las Dueñas: enchanting Mudéjar-Renaissance noble mansions filled with tranquil tilework and courtyards without the Alcázar crowds.',
        },
        {
          it: 'Setas de Sevilla (Metropol Parasol) al tramonto: la più grande struttura in legno al mondo con passerella ondulata sopra i tetti del centro storico.',
          en: 'Setas de Sevilla (Metropol Parasol) at dusk: the world’s largest wooden structure offering a sinuous rooftop walkway glowing over the old town.',
        },
        {
          it: 'Alameda de Hércules e Barrio de la Macarena: viale alberato bohémien punteggiato di caffè indipendenti, mercatini vintage e taverne contemporanee.',
          en: 'Alameda de Hércules & Macarena district: a leafy, bohemian promenade packed with indie cafés, terrace bars, and contemporary tapas spots.',
        },
      ],
      dayTrips: [
        {
          it: 'Córdoba (45 min in treno veloce AVE): la straordinaria Mezquita-Cattedrale con la sua foresta di archi bicolori e i patios fioriti della Judería.',
          en: 'Córdoba (45 min via AVE high-speed train): the breathtaking Mezquita-Cathedral with its forest of striped arches and flower-filled Jewish Quarter patios.',
        },
        {
          it: 'Cadice o Ronda (1h40–2h): l’antica città atlantica circondata dall’oceano a Cadice, oppure il vertiginoso ponte sul canyon di Ronda tra i pueblos blancos.',
          en: 'Cádiz or Ronda (1h40–2h): Atlantic ocean breezes and golden light in ancient Cádiz, or Ronda’s dramatic stone bridge spanning a sheer gorge.',
        },
      ],
      savingTips: [
        {
          it: 'Ordina “tapas” (3–4,50 €) invece di “raciones” complete per assaggiare molti piatti spendendo poco; il lunedì pomeriggio il Real Alcázar offre ingressi gratuiti prenotabili online.',
          en: 'Order individual “tapas” (3–4.50 €) rather than full “raciones” to sample widely on a budget, and watch for free Monday afternoon Alcázar slots online.',
        },
        {
          it: 'Il centro di Siviglia è pianeggiante e compatto: muoviti a piedi o con le bici pubbliche Sevici risparmiando quasi interamente sui trasporti.',
          en: 'Seville’s historic core is flat and wonderfully compact—walk everywhere or hop on Sevici city bikes to keep transit costs minimal.',
        },
        {
          it: 'Plaza de España, Parco di María Luisa, il lungo Guadalquivir e le botteghe ceramiche di Triana sono completamente gratuiti e spettacolari.',
          en: 'Plaza de España, María Luisa Park, riverside promenades, and Triana’s historic ceramic workshops cost nothing to enjoy.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono la misura perfetta per Siviglia: una giornata per Alcázar, Cattedrale e Santa Cruz, una per Plaza de España, Triana e flamenco, e una terza per palazzi nascosti o una rapidissima gita in treno a Córdoba.',
        en: '3 days are ideal for Seville: one day for the Alcázar, Cathedral, and Santa Cruz, one for Plaza de España, Triana, and live flamenco, and a third for hidden noble palaces or an easy 45-minute train trip to Córdoba.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/spain/seville',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $59 budget, $162 comfort, $486 lusso USD/giorno (equivalenti a €56 / €151 / €455/giorno).',
          en: 'Daily traveler benchmarks: $59 budget, $162 mid-range, $486 luxury USD/day (converted to €56 / €151 / €455/day).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Seville',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per bar di tapas, ristorazione e trasporti urbani TUSSAM a Siviglia.',
          en: 'Local cost-of-living benchmarks for tapas bars, dining, and TUSSAM transit in Seville.',
        },
      },
      {
        name: 'Visit Sevilla',
        url: 'https://www.visitasevilla.es/en',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di Siviglia per monumenti, calendario flamenco e itinerari.',
          en: 'Official Seville tourism board covering monuments, flamenco calendars, and visitor routes.',
        },
      },
    ],
  },
  {
    id: 'edinburgh',
    name: { it: 'Edimburgo', en: 'Edinburgh' },
    country: { it: 'Regno Unito', en: 'United Kingdom' },
    countryIsoA3: 'GBR',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 55.9533, lng: -3.1883 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [5, 6, 7, 8, 9],
    bestSeasonNote: {
      it: 'Da maggio a settembre le giornate scozzesi sono lunghissime e i parchi verdissimi; agosto ospita il celebre Fringe Festival (prenota con mesi di anticipo).',
      en: 'May through September brings long Scottish daylight and lush green hills; August bursts with the world-famous Fringe Festival (book accommodation far ahead).',
    },
    vibes: ['history', 'architecture', 'culture', 'nature', 'nightlife'],
    tagline: {
      it: 'Un castello su una rupe vulcanica, vicoli medievali avvolti nella storia, pub con musica folk e sentieri panoramici nel cuore urbano.',
      en: 'A fortress perched on volcanic rock, atmospheric medieval closes, candlelit folk-music pubs, and wild hilltop trails right in the city center.',
    },
    overview: {
      it: 'Capitale della Scozia e patrimonio UNESCO, Edimburgo affascina per il contrasto scenografico tra la Old Town medievale verticale e la simmetria neoclassica georgiana della New Town. Circondata da colline verdi come Arthur’s Seat, unisce storia letteraria, musei gratuiti e calore nei pub storici.',
      en: 'Scotland’s dramatic UNESCO-listed capital pairs the vertical medieval labyrinth of the Old Town with the crisp Georgian elegance of the New Town. Framed by wild hills like Arthur’s Seat, it blends deep literary lore, free national museums, and warm hearthside pub culture.',
    },
    accentColor: '#7c3aed',
    dailyCostsEur: {
      budget: { accommodation: 42, food: 23, transport: 7, activities: 11, extras: 6 },
      comfort: { accommodation: 110, food: 50, transport: 12, activities: 24, extras: 11 },
      luxury: { accommodation: 315, food: 116, transport: 30, activities: 44, extras: 22 },
    },
    mustVisit: [
      {
        name: { it: 'Castello di Edimburgo e Royal Mile', en: 'Edinburgh Castle & The Royal Mile' },
        description: {
          it: 'La possente fortezza su Castle Rock che custodisce i Gioielli della Corona scozzese, collegata al Palazzo di Holyroodhouse dalla storica spina dorsale medievale.',
          en: 'The iconic fortress atop volcanic Castle Rock guarding Scotland’s Crown Jewels, linked to Holyrood Palace by the storied medieval Royal Mile.',
        },
        durationHours: 4,
        estimatedCostEur: 24,
        category: { it: 'Storia Reale', en: 'Royal Heritage' },
      },
      {
        name: { it: 'Arthur’s Seat e Calton Hill', en: 'Arthur’s Seat & Calton Hill' },
        description: {
          it: 'Due rilievi vulcanici spettacolari nel cuore della città: un’escursione accessibile di 45 minuti fino alla vetta di Arthur’s Seat e i monumenti neoclassici su Calton Hill.',
          en: 'Two dramatic volcanic vantage points right inside the city: an invigorating 45-minute hike up Arthur’s Seat and sunset panoramas from Calton Hill.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Natura & Panorami', en: 'Nature & Views' },
      },
      {
        name: { it: 'National Museum of Scotland e Victoria Street', en: 'National Museum of Scotland & Victoria Street' },
        description: {
          it: 'Una luminosa galleria vittoriana gratuita dedicata a storia, scienza e cultura scozzese, a pochi passi dalla celebre via curva dalle facciate colorate.',
          en: 'A soaring, free Victorian gallery celebrating Scottish history, design, and science, steps from the famously curved, rainbow-fronted Victoria Street.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Museo Gratuito', en: 'Free Museum' },
      },
      {
        name: { it: 'Dean Village, Water of Leith e New Town Georgiana', en: 'Dean Village, Water of Leith & Georgian New Town' },
        description: {
          it: 'Un antico borgo di mulini in pietra immerso nel verde lungo il fiume, collegato alle eleganti piazze e ai negozi indipendenti di Stockbridge.',
          en: 'A storybook 19th-century stone milling village tucked into a wooded river gorge, linking effortlessly to Stockbridge’s Sunday market and Georgian crescents.',
        },
        durationHours: 3,
        estimatedCostEur: 0,
        category: { it: 'Quartieri & Architettura', en: 'Districts & Architecture' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Haggis, Neeps & Tatties (anche in versione vegetariana)', en: 'Haggis, Neeps & Tatties (Traditional or Veggie)' },
        description: {
          it: 'Il piatto nazionale scozzese speziato servito con purè di rapa gialla, patate e salsa cremosa al whisky: sorprendentemente gustoso e disponibile anche vegetariano.',
          en: 'Scotland’s warmly spiced national dish stacked with mashed turnip, buttery potatoes, and whisky-peppercorn sauce—with superb vegetarian versions everywhere.',
        },
        avgPriceEur: 18,
        whereToTry: { it: 'Makars Mash Bar, Arcade Bar o The Scran & Scallie (Stockbridge)', en: 'Makars Mash Bar, Arcade Bar, or The Scran & Scallie (Stockbridge)' },
      },
      {
        dish: { it: 'Cullen Skink & Frutti di Mare Scozzesi', en: 'Cullen Skink & Scottish Seafood' },
        description: {
          it: 'Vellutata calda e affumicata di eglefino, patate e porri, accompagnata da salmone selvatico, ostriche o cozze delle coste scozzesi.',
          en: 'Smoky, comforting haddock, leek, and potato chowder paired with fresh Scottish salmon, langoustines, or mussels from northern waters.',
        },
        avgPriceEur: 22,
        whereToTry: { it: 'Mussel Inn, Ondine o i bistrot del porto di Leith', en: 'Mussel Inn, Ondine, or waterfront bistros in Leith' },
      },
      {
        dish: { it: 'Single Malt Whisky & Full Scottish Breakfast', en: 'Single Malt Whisky & Full Scottish Breakfast' },
        description: {
          it: 'Degustazione guidata tra le regioni del whisky (Islay, Speyside, Highlands) in un pub storico, e colazione scozzese con tattie scones e pane caldo.',
          en: 'A dram tasting across Scotland’s whisky regions (Islay, Speyside, Highlands) in a timber-lined pub, plus hearty breakfasts with potato tattie scones.',
        },
        avgPriceEur: 14,
        whereToTry: { it: 'The Bow Bar, Sandy Bell’s (folk dal vivo) o The Pantry (Stockbridge)', en: 'The Bow Bar, Sandy Bell’s (live folk music), or The Pantry (Stockbridge)' },
      },
    ],
    culture: {
      summary: {
        it: 'Edimburgo respira letteratura (da Walter Scott a Robert Louis Stevenson), umorismo asciutto e serate accoglienti animate da sessioni gratuite di musica folk scozzese nei pub.',
        en: 'Edinburgh breathes literary history, dry Scottish wit, and welcoming evenings filled with free live fiddle-and-guitar folk sessions in neighborhood pubs.',
      },
      customs: [
        {
          it: 'Il meteo cambia rapidamente anche in estate (“quattro stagioni in un giorno”): porta sempre strati leggeri e una giacca antipioggia con cappuccio.',
          en: 'Scottish weather shifts rapidly even in July (“four seasons in a day”)—always layer up and carry a compact waterproof jacket.',
        },
        {
          it: 'La Scozia stampa le proprie banconote in sterline (valide in tutto il Regno Unito), ma quasi ogni esercizio, pub e bus Lothian accetta pagamenti contactless.',
          en: 'Scotland issues its own sterling banknotes (legal across the UK), though nearly every café, pub, and Lothian bus accepts contactless tap-to-pay.',
        },
        {
          it: 'Prenota il Castello di Edimburgo online prima di arrivare: i biglietti sul posto costano di più e spesso si esauriscono in giornata.',
          en: 'Book Edinburgh Castle tickets online ahead of time—walk-up tickets cost more and frequently sell out by midday.',
        },
      ],
      phrase: {
        local: 'Slàinte mhath! — Cheers, pal',
        pronunciation: 'SLAHN-juh vah',
        meaning: { it: 'Alla salute! (in gaelico scozzese) — Grazie amico', en: 'Good health / Cheers! (Scottish Gaelic)' },
      },
      localCurrency: 'GBP (£)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Cimitero di Greyfriars e i “closes” nascosti lungo il Royal Mile (come Advocate’s Close e Dunbar’s Close): vicoli stretti e giardini segreti del XVII secolo.',
          en: 'Greyfriars Kirkyard & hidden Royal Mile closes (Advocate’s Close, Dunbar’s Close): atmospheric 17th-century alleyways and tucked-away walled gardens.',
        },
        {
          it: 'Quartiere portuale di Leith (The Shore): ex porto mercantile riconvertito in polo gastronomico vivace lungo il canale, raggiungibile in tram dal centro.',
          en: 'Leith & The Shore: Edinburgh’s revitalized historic docklands lined with indie bakeries, seafood pubs, and waterfront walks reached easily by tram.',
        },
        {
          it: 'Cramond Island e spiaggia di Portobello: un isolotto tidale raggiungibile a piedi con la bassa marea lungo una passerella storica sul Firth of Forth.',
          en: 'Cramond Island & Portobello Beach: a dramatic tidal island reachable on foot at low tide via a causeway across the Firth of Forth.',
        },
      ],
      dayTrips: [
        {
          it: 'Highlands Scozzesi — Loch Lomond, Glencoe o Stirling (1h–giornata intera): il castello medievale di Stirling a 50 min di treno, o le valli drammatiche di Glencoe.',
          en: 'Scottish Highlands — Stirling Castle or Glencoe (50 min to full day): historic Stirling Castle by direct train, or the sweeping glens and lochs of Glencoe.',
        },
        {
          it: 'St Andrews o North Berwick (45–75 min): rovine della cattedrale sul mare e antica università a St Andrews, o scogliere e colonie di pulcinelle di mare a North Berwick.',
          en: 'St Andrews or North Berwick (45–75 min): cliffside cathedral ruins and historic university lanes in St Andrews, or coastal wildlife and beaches in North Berwick.',
        },
      ],
      savingTips: [
        {
          it: 'Le attrazioni nazionali più belle sono gratuite: National Museum of Scotland, Scottish National Gallery, Portrait Gallery, Royal Botanic Garden, Arthur’s Seat e Calton Hill.',
          en: 'Edinburgh’s biggest cultural treasures are free: National Museum of Scotland, Scottish National Gallery, Portrait Gallery, Botanic Garden, Arthur’s Seat, and Calton Hill.',
        },
        {
          it: 'Usa la stessa carta contactless sugli autobus Lothian Buses per attivare automaticamente il tetto giornaliero (“TapTapCap”) senza comprare biglietti cartacei.',
          en: 'Tap the same contactless card on Lothian Buses to trigger automatic daily fare capping (“TapTapCap”) without buying separate passes.',
        },
        {
          it: 'Ascolta musica tradizionale scozzese dal vivo gratis ogni sera in pub storici come Sandy Bell’s o The Royal Oak invece di pagare cene-spettacolo turistiche.',
          en: 'Enjoy authentic live Scottish folk sessions for the price of a pint at pubs like Sandy Bell’s or The Royal Oak rather than tourist dinner shows.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono perfetti per Edimburgo: un giorno tra Castello, Royal Mile e Old Town, uno tra Arthur’s Seat, New Town, Dean Village e Stockbridge, e il terzo per Leith o una gita verso Stirling e le porte delle Highlands.',
        en: '3 days suit Edinburgh wonderfully: one day for the Castle, Royal Mile, and Old Town, one for Arthur’s Seat, Georgian New Town, and Dean Village, and a third for Leith or a scenic excursion to Stirling and the Highland foothills.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/united-kingdom/edinburgh',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $97 budget, $226 comfort, $574 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $97 budget, $226 mid-range, $574 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Edinburgh',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per ristorazione, pub e trasporti Lothian Buses a Edimburgo.',
          en: 'Local cost-of-living figures for Edinburgh dining, pubs, and Lothian Buses transit.',
        },
      },
      {
        name: 'Forever Edinburgh',
        url: 'https://edinburgh.org/',
        type: 'official',
        note: {
          it: 'Guida ufficiale di Edimburgo per castello, festival, musei gratuiti ed escursioni.',
          en: 'Official Edinburgh visitor guide covering the Castle, festivals, free museums, and day trips.',
        },
      },
    ],
  },
  {
    id: 'copenhagen',
    name: { it: 'Copenaghen', en: 'Copenhagen' },
    country: { it: 'Danimarca', en: 'Denmark' },
    countryIsoA3: 'DNK',
    continent: 'europe',
    zoneId: 'western-europe',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 55.6761, lng: 12.5683 },
    idealDays: 3,
    minDays: 2,
    maxDays: 5,
    bestMonths: [5, 6, 7, 8, 9],
    bestSeasonNote: {
      it: 'Da maggio a settembre le giornate nordiche sono lunghissime, i bagni nel porto aperti e le banchine piene di biciclette e locali all’aperto.',
      en: 'May through September brings long Nordic daylight, swimmable harbor baths, and lively waterfront dining packed with cyclists.',
    },
    vibes: ['architecture', 'food', 'culture', 'nightlife'],
    tagline: {
      it: 'Capitale mondiale del design, della bicicletta e della cucina neo-nordica, tra canali colorati e spirito hygge.',
      en: 'World capital of cycling, Nordic design, and New Nordic baking—framed by colorful canals and effortless hygge.',
    },
    overview: {
      it: 'Raffinata, sostenibile e straordinariamente vivibile, Copenaghen unisce i palazzi reali seicenteschi e le facciate variopinte di Nyhavn ad architetture contemporanee sull’acqua, panifici artigianali celebri in tutto il mondo e bagni pubblici direttamente nelle acque pulite del porto.',
      en: 'Refined, green, and effortlessly livable, Copenhagen pairs 17th-century royal palaces and pastel-painted Nyhavn townhouses with bold waterfront architecture, globally acclaimed bakeries, and clean harbor pools where locals swim right downtown.',
    },
    accentColor: '#06b6d4',
    dailyCostsEur: {
      budget: { accommodation: 45, food: 26, transport: 9, activities: 11, extras: 6 },
      comfort: { accommodation: 126, food: 60, transport: 15, activities: 26, extras: 12 },
      luxury: { accommodation: 365, food: 142, transport: 34, activities: 48, extras: 25 },
    },
    mustVisit: [
      {
        name: { it: 'Nyhavn, Palazzo di Amalienborg e Giro in Battello', en: 'Nyhavn, Amalienborg Palace & Harbor Cruise' },
        description: {
          it: 'Lo storico canale di case colorate e velieri in legno, la residenza reale danese e una navigazione tra ponti moderni, l’Opera e i quartieri sull’acqua.',
          en: 'The iconic colorful harborfront lined with wooden sailing ships, the royal residence, and a canal tour gliding past cutting-edge waterfront landmarks.',
        },
        durationHours: 3,
        estimatedCostEur: 18,
        category: { it: 'Icona & Porto', en: 'Landmark & Harbor' },
      },
      {
        name: { it: 'Giardini di Tivoli', en: 'Tivoli Gardens' },
        description: {
          it: 'Uno dei parchi di divertimento più antichi al mondo (1843), un giardino incantato nel centro città fatto di padiglioni luminosi, concerti e montagne russe storiche.',
          en: 'One of the world’s oldest amusement gardens (1843)—a magical downtown wonderland of glowing lanterns, concerts, and vintage wooden roller coasters.',
        },
        durationHours: 3.5,
        estimatedCostEur: 24,
        category: { it: 'Esperienza', en: 'Experience' },
      },
      {
        name: { it: 'Castello di Rosenborg e Designmuseum Danmark', en: 'Rosenborg Castle & Designmuseum Danmark' },
        description: {
          it: 'Il castello rinascimentale olandese immerso nei Giardini del Re con i Gioielli della Corona, abbinato al tempio del design scandinavo del Novecento.',
          en: 'A fairy-tale Renaissance castle housing Denmark’s Crown Jewels in the King’s Garden, paired with the landmark museum of iconic Danish design.',
        },
        durationHours: 3.5,
        estimatedCostEur: 36,
        category: { it: 'Storia & Design', en: 'History & Design' },
      },
      {
        name: { it: 'Christianshavn, Torre del Salvatore e Freetown Christiania', en: 'Christianshavn, Church of Our Saviour & Christiania' },
        description: {
          it: 'Canali tranquilli ispirati ad Amsterdam, la vertiginosa scala esterna a spirale dorata e la storica comunità autonoma ricca di murales e spazi verdi.',
          en: 'Peaceful Dutch-style canals, the corkscrew outdoor golden spire offering dramatic views, and the eclectic car-free enclave of Freetown Christiania.',
        },
        durationHours: 3,
        estimatedCostEur: 9,
        category: { it: 'Quartieri & Panorami', en: 'Districts & Views' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Smørrebrød Tradizionale (Pane di Segale Farcito)', en: 'Traditional Danish Smørrebrød' },
        description: {
          it: 'Il pranzo danese d’autore: fette di pane di segale scuro imburrato guarnite con aringa marinata, gamberetti, roast beef o pesce impanato con remoulade.',
          en: 'Denmark’s quintessential open-faced lunch on dense dark rye bread, artfully topped with pickled herring, hand-peeled shrimp, or crisp plaice.',
        },
        avgPriceEur: 18,
        whereToTry: { it: 'Torvehallerne Market (Hallernes Smørrebrød), Aamanns o Schønnemann', en: 'Torvehallerne Market (Hallernes Smørrebrød), Aamanns, or Schønnemann' },
      },
      {
        dish: { it: 'Kardemommesnurrer & Pasticceria Nordica', en: 'Cardamom Buns & New Nordic Bakery Pastries' },
        description: {
          it: 'Copenaghen è oggi una capitale mondiale della panificazione: nodi al cardamomo, sfoglie al burro fuso (spandauer) e pane a lievitazione naturale con formaggio Comté.',
          en: 'Copenhagen leads Europe’s modern bakery movement—don’t miss fragrant cardamom knots, flaky butter pastries, and sourdough with whipped butter and aged cheese.',
        },
        avgPriceEur: 7,
        whereToTry: { it: 'Juno the Bakery, Hart Bageri, Lille Bakery o Andersen & Maillard', en: 'Juno the Bakery, Hart Bageri, Lille Bakery, or Andersen & Maillard' },
      },
      {
        dish: { it: 'Street Food a Reffen & Hot Dog Danese (Pølsevogn)', en: 'Reffen Street Food & Classic Danish Hot Dog' },
        description: {
          it: 'Un immenso mercato gastronomico sostenibile sul porto ex industriale con cucine da tutto il mondo, o il classico panino croccante con cetriolini e cipolla fritta.',
          en: 'An expansive waterfront street-food hub in a former shipyard serving global bites, or a classic pølsevogn stand hot dog with crispy onions and pickles.',
        },
        avgPriceEur: 15,
        whereToTry: { it: 'Reffen (Refshaleøen), Broens Gadekøkken o DØP (hot dog bio)', en: 'Reffen (Refshaleøen), Broens Gadekøkken, or DØP organic hot dog stands' },
      },
    ],
    culture: {
      summary: {
        it: 'La vita a Copenaghen ruota attorno a biciclette, luce di candela (“hygge”), design funzionale e un forte senso di fiducia e spazio pubblico condiviso.',
        en: 'Copenhagen revolves around bicycles, candlelit coziness (“hygge”), democratic design, and a deep culture of social trust and shared waterfront space.',
      },
      customs: [
        {
          it: 'Le piste ciclabili sono vere autostrade urbane: prima di attraversarle guarda sempre da entrambi i lati e, se pedali, segnala chiaramente svolte e fermate con la mano.',
          en: 'Bike lanes operate like urban highways: look carefully before stepping across, and if cycling, always use hand signals before turning or stopping.',
        },
        {
          it: 'La Danimarca usa la Corona Danese (DKK) ed è quasi interamente cashless: paga tranquillamente con carta contactless anche un singolo caffè o panino.',
          en: 'Denmark uses the Danish Krone (DKK) and is virtually cashless—tap a card or phone smoothly even for a single pastry or coffee.',
        },
        {
          it: 'In estate porta il costume da bagno: le piscine del porto come Islands Brygge e Kalvebod Bølge sono gratuite e amatissime dai residenti.',
          en: 'Pack a swimsuit in warm months: clean downtown harbor baths like Islands Brygge and Kalvebod Bølge are free and central to summer life.',
        },
      ],
      phrase: {
        local: 'Hej — Tusind tak!',
        pronunciation: 'hai — TOO-sehn tahk',
        meaning: { it: 'Ciao — Mille grazie!', en: 'Hello — A thousand thanks!' },
      },
      localCurrency: 'DKK (kr)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Quartieri di Nørrebro e Vesterbro (Kødbyen): il parco multiculturale Superkilen, il cimitero-parco di Assistens (dove riposa Hans Christian Andersen) e l’ex Meatpacking District.',
          en: 'Nørrebro & Vesterbro (Meatpacking District): colorful Superkilen park, Assistens Cemetery park (resting place of H.C. Andersen), and Kødbyen’s buzzing food halls.',
        },
        {
          it: 'CopenHill (Amager Bakke) e Refshaleøen: una pista da sci e sentiero panoramico sopra un termovalorizzatore a zero emissioni, accanto a gallerie e panifici sul porto.',
          en: 'CopenHill & Refshaleøen: a rooftop hiking and dry-ski slope built atop a clean waste-to-energy plant, right beside harbor art spaces and bakeries.',
        },
        {
          it: 'Biblioteca Reale “The Black Diamond” e Giardino della Biblioteca: architettura in granito nero affacciata sull’acqua con un cortile silenzioso nascosto alle spalle.',
          en: 'The Black Diamond Royal Library & Library Garden: striking waterfront black-granite architecture hiding a tranquil rose-filled courtyard behind it.',
        },
      ],
      dayTrips: [
        {
          it: 'Louisiana Museum of Modern Art (40 min in treno verso nord): uno dei musei d’arte contemporanea più belli del mondo, affacciato sullo stretto di Øresund verso la Svezia.',
          en: 'Louisiana Museum of Modern Art (40 min coastal train): one of the world’s finest modern art museums, set in a sculpture park overlooking Sweden.',
        },
        {
          it: 'Castello di Kronborg (Helsingør) o Malmö in Svezia (40–45 min): la fortezza di Amleto sul mare a Helsingør, oppure un rapido salto oltre il ponte di Øresund fino a Malmö.',
          en: 'Kronborg Castle (Elsinore) or Malmö, Sweden (40–45 min): Hamlet’s sea-facing Renaissance fortress, or an effortless cross-border train hop over the Øresund Bridge to Malmö.',
        },
      ],
      savingTips: [
        {
          it: 'Usa i battelli pubblici gialli Harbour Bus (linee 991/992): inclusi nel normale biglietto metro/bus, offrono un giro panoramico sul porto a una frazione delle crociere private.',
          en: 'Ride the bright yellow Harbour Bus ferries (Lines 991/992): covered by standard transit tickets, they deliver scenic harbor views for a fraction of tourist cruises.',
        },
        {
          it: 'La Copenhagen Card (48h/72h) conviene molto se visiti Tivoli, Rosenborg, crociera sui canali e un’escursione a Louisiana o Kronborg (include tutti i trasporti e aeroporto).',
          en: 'The Copenhagen Card (48h/72h) pays off quickly if you combine Tivoli, Rosenborg, a canal cruise, and a train trip to Louisiana or Kronborg (all transit included).',
        },
        {
          it: 'Sfrutta i mercati street food come Reffen e Broens Gadekøkken, la terrazza gratuita di Christiansborg Tower (la più alta in città) e l’acqua di rubinetto gratuita ovunque.',
          en: 'Dine at street-food markets like Reffen and Broens Gadekøkken, climb Christiansborg Palace Tower for free views, and drink tap water everywhere.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono perfetti per Copenaghen: un giorno tra centro storico, Nyhavn, Rosenborg e Tivoli, uno in bici tra Christianshavn, Refshaleøen e Nørrebro, e il terzo per il museo Louisiana o una gita sulla costa nord.',
        en: '3 days match Copenhagen’s effortless scale: one day for the old core, Nyhavn, Rosenborg, and Tivoli, one cycling Christianshavn, Refshaleøen, and Nørrebro, and a third for Louisiana Museum or Kronborg Castle.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/denmark/copenhagen',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $106 budget, $261 comfort, $669 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $106 budget, $261 mid-range, $669 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Copenhagen',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per ristoranti, caffetterie e trasporti DOT/Metro a Copenaghen.',
          en: 'Local cost-of-living benchmarks for Copenhagen dining, bakeries, and DOT/Metro transit.',
        },
      },
      {
        name: 'VisitCopenhagen',
        url: 'https://www.visitcopenhagen.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Copenaghen per Copenhagen Card, musei e quartieri.',
          en: 'Official Copenhagen visitor portal covering Copenhagen Card, museums, and city neighborhoods.',
        },
      },
    ],
  },
  {
    id: 'budapest',
    name: { it: 'Budapest', en: 'Budapest' },
    country: { it: 'Ungheria', en: 'Hungary' },
    countryIsoA3: 'HUN',
    continent: 'europe',
    zoneId: 'eastern-med-europe',
    isCapital: true,
    prominence: 'secondary',
    coordinates: { lat: 47.4979, lng: 19.0402 },
    idealDays: 4,
    minDays: 3,
    maxDays: 5,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno offrono tramonti spettacolari sul Danubio e serate piacevoli nei ruin bar; anche l’inverno ha un fascino unico immersi nelle piscine termali fumanti all’aperto.',
      en: 'Spring and early autumn bring glowing Danube sunsets and lively outdoor ruin bars, while crisp winter days make soaking in steaming open-air thermal baths unforgettable.',
    },
    vibes: ['architecture', 'culture', 'nightlife', 'history', 'food'],
    tagline: {
      it: 'La Perla del Danubio: terme monumentali fumanti, un Parlamento neogotico da fiaba e ruin bar creativi a prezzi leggeri.',
      en: 'The Pearl of the Danube: steaming imperial thermal baths, a fairytale riverfront Parliament, and eclectic ruin bars at superb value.',
    },
    overview: {
      it: 'Nata dall’unione delle colline reali di Buda e della vivace pianura borghese di Pest lungo il grande Danubio, Budapest stupisce per la sua scala monumentale. Tra bagni termali turchi e neobarocchi, grandi caffè ottocenteschi, sinagoghe storiche e una scena notturna unica in Europa, offre un rapporto qualità-prezzo straordinario.',
      en: 'Formed by uniting hilly royal Buda with bustling, boulevard-lined Pest across the wide Danube, Budapest dazzles with grand scale. Pairing Ottoman and Neo-Baroque thermal baths, gilded coffeehouses, rich Jewish heritage, and Europe’s most imaginative nightlife, it delivers exceptional value.',
    },
    accentColor: '#e11d48',
    dailyCostsEur: {
      budget: { accommodation: 17, food: 12, transport: 4, activities: 6, extras: 3 },
      comfort: { accommodation: 58, food: 28, transport: 7, activities: 14, extras: 6 },
      luxury: { accommodation: 186, food: 72, transport: 18, activities: 29, extras: 14 },
    },
    mustVisit: [
      {
        name: { it: 'Parlamento Ungherese e Lungodanubio', en: 'Hungarian Parliament & Danube Embankment' },
        description: {
          it: 'Uno degli edifici legislativi più maestosi al mondo, spettacolare sia all’interno (con la Corona di Santo Stefano) sia illuminato d’oro di notte dal fiume.',
          en: 'One of the world’s grandest Gothic Revival buildings, dazzling both inside (housing Hungary’s Holy Crown) and glowing gold along the river after dark.',
        },
        durationHours: 2.5,
        estimatedCostEur: 18,
        category: { it: 'Icona & Architettura', en: 'Landmark & Architecture' },
      },
      {
        name: { it: 'Collina del Castello di Buda e Bastione dei Pescatori', en: 'Buda Castle Hill & Fisherman’s Bastion' },
        description: {
          it: 'Le torrette bianche neoromaniche con vista da cartolina sul Parlamento, la chiesa di Mattia dal tetto in maiolica e i vicoli acciottolati di Buda.',
          en: 'Whitewashed fairytale turrets framing postcard views of Parliament, the colorful ceramic-tiled Matthias Church, and cobbled hilltop lanes.',
        },
        durationHours: 3.5,
        estimatedCostEur: 10,
        category: { it: 'Storia & Panorami', en: 'History & Views' },
      },
      {
        name: { it: 'Terme Széchenyi, Gellért o Bagni Turchi Rudas', en: 'Széchenyi, Gellért or Ottoman Rudas Thermal Baths' },
        description: {
          it: 'Budapest è la capitale mondiale delle acque termali: scegli i grandi palazzi gialli di Széchenyi nel parco o le cupole ottomane cinquecentesche di Rudas.',
          en: 'The world’s premier thermal spa capital: soak in Széchenyi’s grand yellow outdoor pools or beneath the 16th-century Ottoman dome of Rudas Baths.',
        },
        durationHours: 3.5,
        estimatedCostEur: 30,
        category: { it: 'Benessere & Cultura', en: 'Thermal Spa' },
      },
      {
        name: { it: 'Quartiere Ebraico, Grande Sinagoga e Ruin Bar', en: 'Jewish Quarter, Great Synagogue & Ruin Bars' },
        description: {
          it: 'La più grande sinagoga d’Europa in stile moresco e i leggendari bar ricavati in edifici abbandonati pieni di arte e luci come Szimpla Kert.',
          en: 'Europe’s largest Moorish Revival synagogue and the atmospheric courtyard bars built inside weathered historic tenements, led by iconic Szimpla Kert.',
        },
        durationHours: 3.5,
        estimatedCostEur: 24,
        category: { it: 'Patrimonio & Vita Notturna', en: 'Heritage & Nightlife' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Gulyás (Zuppa di Gulasch) & Chicken Paprikash', en: 'Hungarian Goulash Soup & Chicken Paprikash' },
        description: {
          it: 'Zuppa fumante e profumata di paprika dolce ungherese con manzo e verdure, o pollo in salsa cremosa di paprika servito con gnocchetti nokedli.',
          en: 'Aromatic Hungarian soup rich with sweet paprika, tender beef, and root vegetables, or velvety chicken paprikash over handmade nokedli dumplings.',
        },
        avgPriceEur: 12,
        whereToTry: { it: 'Gettó Gulyás, Hungarikum Bisztró o Menza', en: 'Gettó Gulyás, Hungarikum Bisztró, or Menza' },
      },
      {
        dish: { it: 'Lángos & Kürtőskalács (Chimney Cake)', en: 'Lángos Flatbread & Kürtőskalács Chimney Cake' },
        description: {
          it: 'Pasta fritta croccante e soffice guarnita con panna acida e formaggio grattugiato, e il dolce cilindrico caramellato alla cannella o noci cotto sulla brace.',
          en: 'Crisp-yet-pillowy fried dough slathered in garlic, sour cream, and grated cheese, plus warm spit-roasted pastry spirals dusted with cinnamon or walnut.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Retro Lángos (vicino a Basilica di S. Stefano) o Mercato Centrale', en: 'Retro Lángos (near St. Stephen’s Basilica) or Central Market Hall' },
      },
      {
        dish: { it: 'Torta Dobos, Strudel & Vini Tokaji/Egri Bikavér', en: 'Dobos Torte, Rétes & Hungarian Wines' },
        description: {
          it: 'Pasticceria imperiale a strati di cioccolato e caramello croccante nei caffè storici, accompagnata dai grandi vini ungheresi come il Tokaji dolce o il rosso di Eger.',
          en: 'Imperial sponge cake layered with chocolate buttercream and crisp caramel in gilded cafés, paired with celebrated Tokaji or Eger wines.',
        },
        avgPriceEur: 9,
        whereToTry: { it: 'Café Gerbeaud, Ruszwurm (Buda) o enoteche di Pest come Doblo', en: 'Café Gerbeaud, Ruszwurm (Buda), or wine bars like Doblo' },
      },
    ],
    culture: {
      summary: {
        it: 'Budapest combina la nostalgia elegante dell’Impero austro-ungarico con una creatività giovane, termale e notturna che anima ogni cortile di Pest.',
        en: 'Budapest blends graceful Austro-Hungarian grandeur with youthful thermal-bath rituals and an inventive courtyard nightlife across Pest.',
      },
      customs: [
        {
          it: 'La valuta è il Fiorino Ungherese (HUF): paga quasi ovunque con carta selezionando sempre l’addebito in HUF (mai in EUR per evitare tassi sfavorevoli).',
          en: 'Hungary uses the Hungarian Forint (HUF): pay by card almost everywhere and always choose to be charged in HUF rather than EUR.',
        },
        {
          it: 'Per visitare le terme porta con te ciabatte antiscivolo e asciugamano (e cuffia se vuoi nuotare nella vasca olimpionica di Széchenyi) per evitare costi di noleggio.',
          en: 'Bring flip-flops and a towel to the thermal baths (plus a swim cap for Széchenyi’s lap pool) to avoid hefty rental fees.',
        },
        {
          it: 'Convalida subito i biglietti dei trasporti BKK (o usa l’app BudapestGO) e prendi il Tram 2 lungo il Danubio: è una delle linee panoramiche più belle d’Europa.',
          en: 'Validate BKK transit tickets immediately (or use the BudapestGO app) and ride Tram 2 along the Danube—one of Europe’s most scenic transit lines.',
        },
      ],
      phrase: {
        local: 'Jó napot — Köszönöm szépen!',
        pronunciation: 'yoh NAH-poht — KUH-suh-nuhm SEH-pehn',
        meaning: { it: 'Buongiorno — Grazie mille!', en: 'Good day — Thank you very much!' },
      },
      localCurrency: 'HUF (Ft)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Isola Margherita (Margitsziget) in mezzo al Danubio: parco pedonale verdissimo con rovine medievali, giardino giapponese e fontana musicale, perfetto in bici o di corsa.',
          en: 'Margaret Island (Margitsziget) mid-Danube: a car-free green sanctuary of medieval ruins, Japanese gardens, and a musical fountain.',
        },
        {
          it: 'Viale Andrássy, Metropolitana storica M1 (1896) e Piazza degli Eroi: la linea metro più antica dell’Europa continentale con stazioni rivestite in piastrelle ottocentesche.',
          en: 'Andrássy Avenue & Historic Metro Line M1 (1896): mainland Europe’s oldest subway with jewel-like tiled stations leading up to Heroes’ Square.',
        },
        {
          it: 'Memoriale delle Scarpe sul Danubio e Terrazza panoramica di Rudas: un tributo silenzioso e toccante lungo la riva di Pest, seguito da una vasca termale sul tetto vista ponti.',
          en: 'Shoes on the Danube Bank & Rudas Rooftop Pool: a deeply moving riverside memorial in Pest, and a steaming hilltop thermal tub overlooking the bridges.',
        },
      ],
      dayTrips: [
        {
          it: 'Szentendre (40 min con treno suburbano H5): delizioso borgo barocco di artisti sul Danubio dalle case colorate, gallerie e pasticcerie lungo il fiume.',
          en: 'Szentendre (40 min via H5 suburban rail): a colorful Baroque riverside artists’ town lined with galleries, cobbled alleys, and Danube cafés.',
        },
        {
          it: 'Ansa del Danubio — Visegrád ed Esztergom (1h15–1h30): la maestosa Basilica neoclassica di Esztergom e la fortezza medievale di Visegrád sopra le curve del fiume.',
          en: 'Danube Bend — Visegrád & Esztergom (1h15–1h30): Hungary’s monumental hilltop basilica at Esztergom and Visegrád’s medieval citadel overlooking the river bend.',
        },
      ],
      savingTips: [
        {
          it: 'Acquista il pass BKK 72 ore (~14 €): copre metro, bus, tram panoramico n. 2 e funivia urbana, rendendo facilissimo spostarsi tra Buda e Pest.',
          en: 'Buy a 72-hour BKK transit pass (~14 €): it covers metro, buses, and scenic Tram 2, keeping getting between Buda and Pest effortless and cheap.',
        },
        {
          it: 'Le terrazze inferiori del Bastione dei Pescatori (con le stesse viste splendide sul Parlamento) e la salita alla Collina Gellért sono gratuite, e il Parlamento si visita a tariffa molto ridotta per i cittadini UE.',
          en: 'Fisherman’s Bastion’s lower terraces (same jaw-dropping Parliament views) and Gellért Hill are free, and EU citizens get steep discounts on Parliament tours.',
        },
        {
          it: 'Pranza nei bistrot di quartiere o al Mercato Centrale con il menu fisso feriale (“napi menü” a 7–10 €) e scegli una crociera serale sul Danubio di 1 ora senza cena inclusa (~12 €).',
          en: 'Eat weekday “napi menü” lunch specials (7–10 €) and book a simple 1-hour evening Danube sightseeing boat (~12 €) rather than overpriced dinner cruises.',
        },
      ],
      idealPaceNote: {
        it: '4 giorni sono ideali per assaporare entrambe le sponde senza fretta: una giornata per Buda e Bastione dei Pescatori, una per Parlamento, Basilica e Viale Andrássy, una per terme e Quartiere Ebraico, e la quarta per Isola Margherita o Szentendre.',
        en: '4 days let you savor both banks at ease: one day for Buda Hill and Fisherman’s Bastion, one for Parliament, St. Stephen’s, and Andrássy Avenue, one for thermal baths and the Jewish Quarter, and a fourth for Margaret Island or Szentendre.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/hungary/budapest',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $46 budget, $123 comfort, $348 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $46 budget, $123 mid-range, $348 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Budapest',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per ristoranti ungheresi, caffetterie e trasporti BKK a Budapest.',
          en: 'Local cost-of-living data for Hungarian dining, cafés, and BKK urban transit in Budapest.',
        },
      },
      {
        name: 'BudapestInfo',
        url: 'https://www.budapestinfo.hu/en',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Budapest per Budapest Card, terme, musei ed eventi.',
          en: 'Official Budapest visitor portal covering the Budapest Card, thermal baths, and cultural events.',
        },
      },
    ],
  },
  {
    id: 'dubrovnik',
    name: { it: 'Dubrovnik', en: 'Dubrovnik' },
    country: { it: 'Croazia', en: 'Croatia' },
    countryIsoA3: 'HRV',
    continent: 'europe',
    zoneId: 'eastern-med-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 42.6507, lng: 18.0944 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Maggio, giugno, settembre e ottobre uniscono mare cristallino balneabile, sole caldo e vicoli molto più respirabili rispetto ai picchi di luglio-agosto.',
      en: 'May, June, September, and October deliver warm swimmable Adriatic water and clear skies with far lighter crowds than peak July–August.',
    },
    vibes: ['history', 'beach', 'architecture', 'nature'],
    tagline: {
      it: 'La Perla dell’Adriatico: possenti mura medievali a picco sul mare turchese, tetti in terracotta e isole verdi a pochi minuti di barca.',
      en: 'The Pearl of the Adriatic: towering limestone ramparts above turquoise coves, terracotta rooftops, and pine-clad islands minutes offshore.',
    },
    overview: {
      it: 'Antica Repubblica marinara di Ragusa, Dubrovnik racchiude dietro le sue intatte fortificazioni UNESCO un centro in pietra calcarea lucida che risplende sul mare Adriatico. Tra camminamenti sulle mura, bar scavati negli scogli, kayak sotto le fortezze e isole boscose come Lokrum, fonde storia e mare in modo spettacolare.',
      en: 'Once the maritime Republic of Ragusa, Dubrovnik shields a gleaming limestone Old Town behind intact UNESCO-listed stone walls plunging into the Adriatic. Between rampart walks, cliffside sea bars, sea kayaking beneath fortresses, and forested Lokrum Island, history and Mediterranean beauty merge seamlessly.',
    },
    accentColor: '#0ea5e9',
    dailyCostsEur: {
      budget: { accommodation: 28, food: 17, transport: 4, activities: 10, extras: 4 },
      comfort: { accommodation: 82, food: 38, transport: 8, activities: 21, extras: 9 },
      luxury: { accommodation: 230, food: 84, transport: 22, activities: 35, extras: 18 },
    },
    mustVisit: [
      {
        name: { it: 'Mura di Dubrovnik e Forte Lovrijenac', en: 'Dubrovnik City Walls & Fort Lovrijenac' },
        description: {
          it: 'Un percorso panoramico di 2 km lungo bastioni e torri medievali sospesi tra i tetti rossi della Città Vecchia e le acque blu cobalto dell’Adriatico.',
          en: 'A breathtaking 2 km circuit atop medieval bastions and watchtowers suspended between terracotta rooftops and cobalt Adriatic water.',
        },
        durationHours: 2.5,
        estimatedCostEur: 35,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Stradun, Palazzo del Rettore e Monastero Francescano', en: 'Stradun, Rector’s Palace & Franciscan Monastery' },
        description: {
          it: 'Il viale principale in pietra levigata, il chiostro gotico-rinascimentale con una delle farmacie più antiche d’Europa (1317) e il palazzo del governo raguseo.',
          en: 'The gleaming limestone promenade linking the Gothic-Renaissance Rector’s Palace with a tranquil cloister housing one of Europe’s oldest pharmacies (1317).',
        },
        durationHours: 3,
        estimatedCostEur: 20,
        category: { it: 'Storia & Architettura', en: 'History & Architecture' },
      },
      {
        name: { it: 'Isola di Lokrum', en: 'Lokrum Island' },
        description: {
          it: 'Riserva naturale a 15 minuti di traghetto dal Porto Vecchio: pinete profumate, giardini botanici, pavoni liberi, calette rocciose e un piccolo lago salato.',
          en: 'A lush car-free nature reserve 15 minutes by boat from the Old Port, filled with botanical gardens, roaming peacocks, rocky swim coves, and a saltwater lake.',
        },
        durationHours: 4,
        estimatedCostEur: 27,
        category: { it: 'Natura & Mare', en: 'Nature & Sea' },
      },
      {
        name: { it: 'Monte Srđ (Funivia o Sentiero) e Kayak al Tramonto', en: 'Mount Srđ Panorama & Sunset Sea Kayaking' },
        description: {
          it: 'La vista vertiginosa sull’intera città murata e sulle isole Elafiti dall’alto dei 412 metri del Monte Srđ, o una pagaiata sotto le scogliere al calar del sole.',
          en: 'Sweeping aerial views over the walled city and Elaphiti Islands from 412 m Mount Srđ, or paddling sea kayaks beneath the sunlit fortress cliffs.',
        },
        durationHours: 3,
        estimatedCostEur: 30,
        category: { it: 'Avventura & Panorami', en: 'Adventure & Views' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Crni Rižot (Risotto Nero) & Pesce Adriatico alla Griglia', en: 'Crni Rižot (Black Risotto) & Grilled Adriatic Catch' },
        description: {
          it: 'Risotto dalmata al nero di seppia profumato d’aglio, vino bianco e olio locale, oppure orata, branzino e calamari freschissimi cotti sulla brace.',
          en: 'Dalmatian squid-ink risotto perfumed with garlic, local olive oil, and white wine, alongside freshly caught Adriatic sea bream or grilled calamari.',
        },
        avgPriceEur: 21,
        whereToTry: { it: 'Konoba Dubrava, Barba (street food di mare) o Lokanda Peskarija', en: 'Konoba Dubrava, Barba (seafood street food), or Lokanda Peskarija' },
      },
      {
        dish: { it: 'Peka Dalmata & Ostriche di Ston', en: 'Traditional Dalmatian Peka & Ston Oysters' },
        description: {
          it: 'Polpo o agnello cotti lentamente sotto una campana di ferro ricoperta di braci con patate ed erbe, e le celebri ostriche della penisola di Pelješac.',
          en: 'Octopus or lamb slow-roasted under an ember-covered iron bell with herbs and potatoes, plus briny oysters harvested nearby in Ston.',
        },
        avgPriceEur: 24,
        whereToTry: { it: 'Konoba Veranda (Štikovica) o Bota Šare Oyster Bar', en: 'Konoba Veranda (Štikovica) or Bota Šare Oyster Bar' },
      },
      {
        dish: { it: 'Burek caldo & Rozata di Dubrovnik', en: 'Warm Bakery Burek & Dubrovnik Rozata' },
        description: {
          it: 'Sfoglia croccante ripiena di formaggio o carne per un pranzo rapido ed economico, e il tradizionale budino al caramello profumato al liquore di rosa.',
          en: 'Flaky pastry filled with savory cheese or spinach for an easy budget lunch, followed by Dubrovnik’s silky rose-liqueur caramel custard.',
        },
        avgPriceEur: 6,
        whereToTry: { it: 'Pekara (forni locali fuori Porta Pile) e Konoba Jezuite', en: 'Local bakeries (pekara) outside Pile Gate and Konoba Jezuite' },
      },
    ],
    culture: {
      summary: {
        it: 'Dubrovnik custodisce con fierezza il proprio passato diplomatico (“Libertas”) e un ritmo mediterraneo che unisce passeggiate serali sul marmo lucido e tuffi dagli scogli.',
        en: 'Dubrovnik cherishes its historic motto of independence (“Libertas”) and a coastal rhythm uniting evening Stradun strolls with cliffside swims.',
      },
      customs: [
        {
          it: 'La Croazia adotta l’Euro (€): paga tranquillamente in euro ovunque, ma tieni qualche contante per piccoli chioschi, panetterie e i celebri Buža Bar sugli scogli.',
          en: 'Croatia uses the Euro (€): cards work widely, though carrying a little cash helps for bakeries and the iconic cliffside Buža bars.',
        },
        {
          it: 'Nella Città Vecchia è vietato girare in costume da bagno o a torso nudo (copriti sempre salendo dalle spiagge) e conviene evitare le ore centrali nei giorni di grandi navi da crociera.',
          en: 'Wear proper cover-ups when walking back from the beach into the Old Town (swimwear in town is fined), and visit main sights early or late to dodge cruise-ship peaks.',
        },
        {
          it: 'Sali sulle Mura all’apertura (ore 8:00) o due ore prima della chiusura per goderti luce dorata, meno caldo e foto senza folle.',
          en: 'Climb the City Walls right at opening (8:00 AM) or two hours before closing for cooler temperatures, golden light, and quieter walkways.',
        },
      ],
      phrase: {
        local: 'Dobar dan — Hvala lijepa!',
        pronunciation: 'DOH-bahr dahn — HVAH-lah LYEH-pah',
        meaning: { it: 'Buongiorno — Grazie mille!', en: 'Good day — Thank you very much!' },
      },
      localCurrency: 'EUR (€)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Buža Bar (I e II) scavati nella scogliera esterna alle mura: un varco nella pietra apre su terrazze a picco sul mare per un drink e un tuffo vista Lokrum.',
          en: 'Buža Bars carved into the outer sea cliffs: step through a literal hole in the city wall onto rocky sea ledges for a cold drink and a swim facing Lokrum.',
        },
        {
          it: 'Spiaggia nascosta di Sveti Jakov e Parco Gradac: una baia di ciottoli bianchi a 20 minuti a piedi a sud-est con la vista più scenografica sulla Città Vecchia.',
          en: 'Sveti Jakov Beach & Gradac Park: a quieter white-pebble cove 20 minutes southeast with postcard views back toward the walled old town.',
        },
        {
          it: 'Quartiere di Lapad e Gruž: il mercato mattutino di Gruž, birrifici artigianali (Dubrovnik Beer Company) e lungomari ombreggiati molto amati dai residenti.',
          en: 'Lapad & Gruž districts: Gruž’s authentic morning farmers’ market, local craft breweries, and shaded coastal promenades favored by residents.',
        },
      ],
      dayTrips: [
        {
          it: 'Isole Elafiti — Lopud, Šipan e Koločep (45 min in traghetto Jadrolinija): isole tranquille e senza auto (Lopud) con la baia sabbiosa di Šunj.',
          en: 'Elaphiti Islands — Lopud, Šipan & Koločep (45 min via Jadrolinija ferry): serene pine-shaded islands with car-free lanes and Lopud’s sandy Šunj Bay.',
        },
        {
          it: 'Baia di Kotor in Montenegro o Cavtat (35 min–2h): il fiordo adriatico e il borgo fortificato di Kotor oltre confine, oppure la rilassata penisola di Cavtat.',
          en: 'Bay of Kotor, Montenegro or Cavtat (35 min–2h): dramatic fjord-like cliffs and medieval Kotor across the border, or peaceful waterfront Cavtat nearby.',
        },
      ],
      savingTips: [
        {
          it: 'Il Dubrovnik Pass 24h costa esattamente quanto il solo biglietto delle Mura (~35 €), ma include anche Palazzo del Rettore, Monastero Francescano, musei e bus urbani Libertas!',
          en: 'The 24-hour Dubrovnik Pass costs the exact same as a single City Walls ticket (~35 €) yet adds Rector’s Palace, museums, and Libertas city buses for free.',
        },
        {
          it: 'Sali a piedi sul sentiero a zig-zag del Monte Srđ (circa 1 ora, gratis) invece di pagare la costosa funivia, oppure scendi a piedi dopo aver preso solo l’andata.',
          en: 'Hike the scenic zigzag trail up Mount Srđ (~1 hr, free) instead of paying for the pricey round-trip cable car, and carry water from the free Onofrio Fountain.',
        },
        {
          it: 'Alloggia nei quartieri di Lapad o Gruž (10–15 min di bus) e mangia nei vicoli laterali o nelle konobe fuori dalle mura per risparmiare sensibilmente rispetto allo Stradun.',
          en: 'Stay in Lapad or Gruž (10–15 min by bus) and dine in side alleys or outside the walls rather than right on Stradun to save substantially.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono ideali per Dubrovnik: una giornata dedicata alle Mura, Stradun, musei e Monte Srđ, una all’isola di Lokrum e al kayak sotto le fortezze, e una terza per le Isole Elafiti o Cavtat.',
        en: '3 days are the ideal span for Dubrovnik: one day for the City Walls, Stradun, museums, and Mount Srđ, one for Lokrum Island and sea kayaking, and a third cruising to the Elaphiti Islands or Cavtat.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/croatia/dubrovnik',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $69 budget, $172 comfort, $425 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $69 budget, $172 mid-range, $425 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Dubrovnik',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per konobe, ristoranti e trasporti urbani Libertas a Dubrovnik.',
          en: 'Local cost-of-living benchmarks for konobas, dining, and Libertas transit in Dubrovnik.',
        },
      },
      {
        name: 'Dubrovnik Tourist Board',
        url: 'https://tzdubrovnik.hr/lang/en/',
        type: 'official',
        note: {
          it: 'Ente turistico ufficiale di Dubrovnik per Dubrovnik Pass, orari Mura e collegamenti isole.',
          en: 'Official Dubrovnik tourism board covering the Dubrovnik Pass, City Walls hours, and island ferries.',
        },
      },
    ],
  },
  {
    id: 'krakow',
    name: { it: 'Cracovia', en: 'Krakow' },
    country: { it: 'Polonia', en: 'Poland' },
    countryIsoA3: 'POL',
    continent: 'europe',
    zoneId: 'eastern-med-europe',
    isCapital: false,
    prominence: 'secondary',
    coordinates: { lat: 50.0647, lng: 19.9450 },
    idealDays: 3,
    minDays: 2,
    maxDays: 4,
    bestMonths: [4, 5, 6, 9, 10],
    bestSeasonNote: {
      it: 'Primavera e inizio autunno portano parchi verdi lungo il Planty, caffè all’aperto su Rynek Główny e temperature ideali per visitare centro e dintorni.',
      en: 'Spring and early autumn fill the leafy Planty ring park and Rynek Główny’s outdoor cafés with mild sunshine and relaxed crowds.',
    },
    vibes: ['history', 'culture', 'food', 'architecture', 'nightlife'],
    tagline: {
      it: 'L’antica capitale reale polacca: una piazza medievale monumentale, il vivace quartiere di Kazimierz e prezzi imbattibili in Europa.',
      en: 'Poland’s former royal capital: a vast medieval market square, soulful Kazimierz cafés, and Europe’s best big-city value.',
    },
    overview: {
      it: 'Risparmiata dalle distruzioni della Seconda Guerra Mondiale, Cracovia custodisce uno dei centri storici medievali più intatti d’Europa, abbracciato da un anello verde e dominato dal Castello reale del Wawel. Giovane, colta e accogliente, unisce profonda memoria storica, vita universitaria vivacissima a Kazimierz e costi tra i più accessibili del continente.',
      en: 'Spared World War II devastation, Krakow preserves one of Europe’s most intact medieval old towns, ringed by parkland and crowned by royal Wawel Castle. Youthful, cultured, and deeply moving, it pairs poignant 20th-century history with Kazimierz’s buzzing cafés and some of Europe’s most budget-friendly prices.',
    },
    accentColor: '#10b981',
    dailyCostsEur: {
      budget: { accommodation: 11, food: 9, transport: 2, activities: 4, extras: 2 },
      comfort: { accommodation: 34, food: 19, transport: 4, activities: 9, extras: 4 },
      luxury: { accommodation: 98, food: 42, transport: 11, activities: 15, extras: 8 },
    },
    mustVisit: [
      {
        name: { it: 'Rynek Główny, Basilica di Santa Maria e Palazzo del Tessuto', en: 'Main Market Square, St. Mary’s Basilica & Cloth Hall' },
        description: {
          it: 'Una delle piazze medievali più grandi d’Europa, con la pala gotica in legno di Veit Stoss, il richiamo orario del trombettiere (Hejnał) e le botteghe di ambra.',
          en: 'One of Europe’s grandest medieval squares, anchored by Veit Stoss’s carved altarpiece, the hourly bugle call (Hejnał), and the Renaissance Cloth Hall.',
        },
        durationHours: 2.5,
        estimatedCostEur: 8,
        category: { it: 'Patrimonio UNESCO', en: 'UNESCO Heritage' },
      },
      {
        name: { it: 'Castello Reale e Cattedrale del Wawel', en: 'Wawel Royal Castle & Cathedral' },
        description: {
          it: 'La collina simbolo della nazione polacca affacciata sulla Vistola, tra cortili rinascimentali, arazzi fiamminghi e le tombe dei sovrani polacchi.',
          en: 'Poland’s symbolic hilltop citadel overlooking the Vistula River, uniting Renaissance arcades, royal chambers, and the coronation cathedral.',
        },
        durationHours: 3,
        estimatedCostEur: 14,
        category: { it: 'Storia Reale', en: 'Royal Heritage' },
      },
      {
        name: { it: 'Quartiere Ebraico di Kazimierz', en: 'Kazimierz Jewish Quarter' },
        description: {
          it: 'Sinagoghe storiche, cortili evocativi, gallerie d’arte e una scena straordinaria di caffè bohémien, librerie e ristoranti attorno a Plac Nowy.',
          en: 'Centuries-old synagogues, atmospheric courtyards, indie galleries, and Krakow’s liveliest cluster of vintage cafés and bars around Plac Nowy.',
        },
        durationHours: 3.5,
        estimatedCostEur: 6,
        category: { it: 'Quartieri & Cultura', en: 'Districts & Culture' },
      },
      {
        name: { it: 'Fabbrica di Oskar Schindler e Quartiere Podgórze', en: 'Oskar Schindler’s Enamel Factory & Podgórze' },
        description: {
          it: 'Un museo immersivo e toccante dedicato a Cracovia durante l’occupazione nazista, affacciato sul ponte pedonale Bernatka e sulle piazze della memoria di Podgórze.',
          en: 'A powerful, deeply researched museum chronicling Krakow under Nazi occupation, set across the river in historic Podgórze.',
        },
        durationHours: 3,
        estimatedCostEur: 10,
        category: { it: 'Memoria & Storia', en: 'History & Memory' },
      },
    ],
    foodGuide: [
      {
        dish: { it: 'Pierogi Artigianali & Żurek in Pagnotta', en: 'Handmade Pierogi & Żurek Sour Rye Soup' },
        description: {
          it: 'Ravioli ripieni di patate e formaggio (ruskie), carne o funghi di bosco, affiancati dalla zuppa fermentata di segale servita calda con salsiccia e uovo.',
          en: 'Plump handmade dumplings stuffed with potato and farmer’s cheese (ruskie), braised meat, or wild mushrooms, paired with tangy rye-flour żurek soup.',
        },
        avgPriceEur: 8,
        whereToTry: { it: 'Przystanek Pierogarnia, Kuchnia u Doroty o Starka (Kazimierz)', en: 'Przystanek Pierogarnia, Kuchnia u Doroty, or Starka (Kazimierz)' },
      },
      {
        dish: { it: 'Bar Mleczny (Milk Bar Tradizionale Polacco)', en: 'Traditional Polish Bar Mleczny (Milk Bar)' },
        description: {
          it: 'Storiche tavole calde popolari dove gustare zuppa di barbabietole (barszcz), cotoletta schabowy e frittelle di patate a prezzi incredibilmente bassi.',
          en: 'Historic, no-frills Polish cafeterias serving comforting beetroot barszcz, crispy pork cutlets, and potato pancakes for just a few euros.',
        },
        avgPriceEur: 5,
        whereToTry: { it: 'Bar Mleczny Pod Temidą, Milkbar Tomasza o Bar Górnik', en: 'Bar Mleczny Pod Temidą, Milkbar Tomasza, or Bar Górnik' },
      },
      {
        dish: { it: 'Zapiekanka di Plac Nowy & Obwarzanek', en: 'Plac Nowy Zapiekanka & Obwarzanek Pretzel' },
        description: {
          it: 'Mezza baguette croccante gratinata con funghi, formaggio fuso e salse nei chioschi di Kazimierz, e la ciambella intrecciata al sesamo o semi di papavero tipica di Cracovia.',
          en: 'Half-baguette toasted with sautéed mushrooms and melted cheese at Kazimierz’s circular kiosk, plus Krakow’s signature braided street-cart bagel.',
        },
        avgPriceEur: 4,
        whereToTry: { it: 'Endzior su Plac Nowy (Kazimierz) e carrettini blu in centro', en: 'Endzior at Plac Nowy (Kazimierz) and blue street carts downtown' },
      },
    ],
    culture: {
      summary: {
        it: 'Cracovia unisce un’anima accademica secolare (l’Università Jagellonica del 1364) a una forte cultura della memoria, jazz club sotterranei e calorosa convivialità.',
        en: 'Krakow blends centuries of academic life (Jagiellonian University, founded 1364) with profound historical awareness, cellar jazz clubs, and hearty hospitality.',
      },
      customs: [
        {
          it: 'La valuta è lo Złoty polacco (PLN): le carte contactless sono accettate quasi ovunque; scegli sempre l’addebito in PLN ed evita i cambiavalute (Kantor) nelle vie turistiche con spread alti.',
          en: 'Poland uses the Polish Złoty (PLN): contactless cards are accepted nearly everywhere—always pay in PLN and avoid tourist-strip currency booths with wide spreads.',
        },
        {
          it: 'Prenota con settimane di anticipo i biglietti ufficiali per la Fabbrica di Schindler, Auschwitz-Birkenau e la Miniera di Sale di Wieliczka: gli ingressi sono contingentati.',
          en: 'Book official tickets weeks ahead for Schindler’s Factory, Auschwitz-Birkenau, and Wieliczka Salt Mine, as daily entries are strictly capped.',
        },
        {
          it: 'Allo scoccare di ogni ora ascolta l’Hejnał dalla torre di Santa Maria: la melodia si interrompe bruscamente in ricordo del leggendario trombettiere medievale.',
          en: 'Listen at the top of the hour for the Hejnał bugle call from St. Mary’s tower—it stops abruptly mid-note honoring a legendary medieval watchman.',
        },
      ],
      phrase: {
        local: 'Dzień dobry — Dziękuję bardzo!',
        pronunciation: 'jehn DOH-brih — jehn-KOO-yeh BAHR-dzoh',
        meaning: { it: 'Buongiorno — Grazie mille!', en: 'Good day — Thank you very much!' },
      },
      localCurrency: 'PLN (zł)',
    },
    ideas: {
      hiddenGems: [
        {
          it: 'Parco Planty e Collegium Maius: il cortile gotico quattrocentesco dell’Università dove studiò Copernico, immerso nell’anello verde che sostituì le antiche mura.',
          en: 'Planty Park & Collegium Maius: the 15th-century Gothic courtyard where Copernicus studied, framed by the leafy ring park tracing Krakow’s vanished walls.',
        },
        {
          it: 'Tumulo di Krakus (Kopiec Krakusa) al tramonto: una misteriosa collina erbosa preistorica a Podgórze con vista panoramica gratuita su tutta Cracovia.',
          en: 'Krakus Mound (Kopiec Krakusa) at sunset: a mysterious prehistoric grassy hilltop in Podgórze offering sweeping, free panoramic views over the whole city.',
        },
        {
          it: 'Nowa Huta: il quartiere modello realista-socialista anni ’50 progettato come città ideale operaia, oggi affascinante testimonianza architettonica raggiungibile in tram.',
          en: 'Nowa Huta: a striking 1950s Socialist Realist planned town turned quiet leafy district—a fascinating architectural contrast reached easily by tram.',
        },
      ],
      dayTrips: [
        {
          it: 'Miniera di Sale di Wieliczka (30 min in treno o bus): un labirinto UNESCO sotterraneo di cappelle, laghi salati e lampadari interamente scolpiti nel salgemma.',
          en: 'Wieliczka Salt Mine (30 min by train or bus): an extraordinary UNESCO underground world of chapels, statues, and chandeliers carved entirely from rock salt.',
        },
        {
          it: 'Memoriale e Museo di Auschwitz-Birkenau (1h15) o Zakopane nei Monti Tatra (2h): un sito fondamentale della memoria europea, oppure chalet in legno e vette alpine a Zakopane.',
          en: 'Auschwitz-Birkenau Memorial (1h15) or Zakopane in the Tatra Mountains (2h): a profoundly important memorial site, or alpine timber villages and trails in the Tatras.',
        },
      ],
      savingTips: [
        {
          it: 'Pranza nei tradizionali Bar Mleczny (5–6 € per un pasto completo) e visita il centro interamente a piedi: Stare Miasto, Wawel, Kazimierz e Podgórze sono tutti collegati.',
          en: 'Eat hearty full lunches at traditional Bar Mleczny cafeterias (5–6 €) and walk everywhere—Old Town, Wawel, Kazimierz, and Podgórze link seamlessly on foot.',
        },
        {
          it: 'Diversi musei statali offrono ingresso gratuito in giorni specifici della settimana (es. lunedì per la Fabbrica di Schindler con biglietto ritirato in giornata o cortili del Wawel sempre liberi).',
          en: 'Several major museums offer free weekly entry days (including Mondays at Schindler’s Factory with same-day tickets), and Wawel Castle’s courtyards are always free.',
        },
        {
          it: 'Raggiungi la Miniera di Sale di Wieliczka autonomamente con il treno urbano SKA1 da Kraków Główny (~2 €) invece di pagare tour privati costosi.',
          en: 'Reach Wieliczka Salt Mine independently on the SKA1 commuter train from Kraków Główny (~2 €) rather than booking pricey private transfers.',
        },
      ],
      idealPaceNote: {
        it: '3 giorni sono ideali per Cracovia: una giornata tra Città Vecchia e Castello del Wawel, una tra Kazimierz, Podgórze e la Fabbrica di Schindler, e la terza per Wieliczka o il Memoriale di Auschwitz-Birkenau.',
        en: '3 days match Krakow’s rhythm well: one day for Old Town and Wawel Castle, one for Kazimierz, Podgórze, and Schindler’s Factory, and a third for Wieliczka Salt Mine or Auschwitz-Birkenau.',
      },
    },
    dataUpdated: '2026',
    sources: [
      {
        name: 'Budget Your Trip',
        url: 'https://www.budgetyourtrip.com/poland/krakow',
        type: 'budget',
        note: {
          it: 'Medie giornaliere viaggiatori: $30 budget, $76 comfort, $190 lusso USD/giorno (convertiti a ~1 EUR = 1,09 USD).',
          en: 'Daily traveler benchmarks: $30 budget, $76 mid-range, $190 luxury USD/day (converted at ~1 EUR = 1.09 USD).',
        },
      },
      {
        name: 'Numbeo',
        url: 'https://www.numbeo.com/cost-of-living/in/Krakow-Cracow',
        type: 'cost-of-living',
        note: {
          it: 'Prezzi medi locali per pierogarnie, milk bar e trasporti urbani MPK a Cracovia.',
          en: 'Local cost-of-living figures for pierogi spots, milk bars, and MPK transit in Krakow.',
        },
      },
      {
        name: 'VisitKrakow',
        url: 'https://visitkrakow.com/',
        type: 'official',
        note: {
          it: 'Portale turistico ufficiale di Cracovia per musei, Krakow Card, trasporti ed eventi.',
          en: 'Official Krakow visitor portal covering museums, Krakow Card, transit, and cultural events.',
        },
      },
    ],
  },
];
