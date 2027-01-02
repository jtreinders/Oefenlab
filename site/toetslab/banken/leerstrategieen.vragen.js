/* Eigen vragen voor #1290. OBIT is handmatig voorgesteld voor een docentpilot. */
(function () {
  const leerdoelen = [
    ['ophalen', 'Je kunt herkennen onderscheiden van actief ophalen.'],
    ['plannen', 'Je kunt gespreid en afwisselend oefenen plannen.'],
    ['begrijpen', 'Je kunt begrippen en stappen verklaren met zelfuitleg of een conceptmap.'],
    ['bijsturen', 'Je kunt leren van uitgewerkte voorbeelden en fouten.']
  ];
  // De eerste optie is juist. Het Toetslab wisselt de volgorde.
  const gesloten = [
    ['ophalen', 1, 'R', 'O', 'Wat betekent actief ophalen?', 'Uit je geheugen een antwoord geven.', 'Een antwoord opzoeken.', 'Opvallende zinnen markeren.'],
    ['ophalen', 1, 'R', 'O', 'Wanneer herken je een antwoord?', 'Je ziet een bekend antwoord tussen opties.', 'Je omschrijft zelf een begrip.', 'Je tekent uit je hoofd.'],
    ['ophalen', 2, 'T1', 'B', 'Je kiest de juiste tekening tussen vier plaatjes. Wat heb je laten zien?', 'Dat je de juiste tekening uit deze opties herkent.', 'Dat je de tekening zelf kunt maken.', 'Dat je de tekening volgende week kunt maken.'],
    ['ophalen', 2, 'T2', 'T', 'Je wilt controleren of je de namen van de botten kunt ophalen. Welke proef past?', 'Label een lege afbeelding zonder woordenlijst.', 'Bekijk de gelabelde tekening nog eens.', 'Verbind de zichtbare namen met nummers volgens een voorbeeld.'],
    ['ophalen', 3, 'I', 'I', 'Bij acht kaartjes ben je zeker. Zonder kaartjes kun je drie begrippen uitleggen. Welke conclusie past?', 'Voor zelfstandig uitleggen moet je verder oefenen en opnieuw testen.', 'Kaartjes hebben de begrippen uit je geheugen gewist.', 'De drie begrippen waren zeker de moeilijkste.'],
    ['plannen', 1, 'R', 'O', 'Wat verschilt bij gespreid en aaneengesloten oefenen?', 'De verdeling van momenten over de tijd.', 'Of je pen of potlood gebruikt.', 'De lengte van elk antwoord.'],
    ['plannen', 1, 'R', 'O', 'Wat oefen je bij afwisselend oefenen?', 'Verwante opgaven waarvoor je verschillende aanpakken kiest.', 'Alleen steeds dezelfde bekende som.', 'Uitsluitend nieuwe soorten opgaven zonder uitleg.'],
    ['plannen', 2, 'T1', 'T', 'Welke planning verdeelt drie oefenmomenten duidelijk over de week?', 'Maandag, woensdag en vrijdag telkens tien minuten.', 'Vrijdag drie rondes van tien minuten achter elkaar.', 'Maandag één lesvideo van dertig minuten.'],
    ['plannen', 2, 'T2', 'B', 'Waarom worden de namen van de somtypes bij een mix soms weggelaten?', 'Zo moet je zelf uit de vraag afleiden welke aanpak past.', 'Zo hoef je geen aanpak te kiezen.', 'Dan hebben de sommen geen verschillende typen meer.'],
    ['plannen', 3, 'I', 'I', 'Een leerling wisselt onbegrepen somtypen dagelijks af, raakt steeds vast en kijkt geen antwoorden na. Wat past als vervolg?', 'Begin per type met een voorbeeld en feedback; maak daarna een mix.', 'Wissel nog sneller tussen de typen zonder ze na te kijken.', 'Stel alle sommen uit tot de avond voor de toets.'],
    ['begrijpen', 1, 'R', 'O', 'Wat staat op de pijl in een conceptmap?', 'Een woordgroep die het verband tussen beide begrippen aangeeft.', 'Altijd alleen de naam van de leerling.', 'Een formule die in het hoofdstuk voorkomt, ongeacht het verband.'],
    ['begrijpen', 2, 'T1', 'B', 'Welke zin van een leerling bevat zelfuitleg?', 'Ik deel beide kanten door vier, zodat x alleen staat en de gelijkheid blijft.', 'Het laatste antwoord is zeven.', 'Het voorbeeld heeft drie regels.'],
    ['begrijpen', 2, 'T1', 'T', 'Welke pijl geeft een correct verband?', 'Wortels → nemen op → water.', 'Water → neemt op → wortels.', 'Water → groeit uit tot → wortels.'],
    ['begrijpen', 2, 'T2', 'B', 'Waarom lees je bij een conceptmap ook het woord op een pijl?', 'Je controleert welke uitspraak de twee begrippen samen vormen.', 'Je hoeft dan de begrippen zelf niet meer te lezen.', 'De pijl hoeft dan niet de juiste kant op te wijzen.'],
    ['begrijpen', 3, 'I', 'I', 'Een leerling zegt: delen door twee kan, want er staat een even getal rechts. Welke uitleg is beter?', 'Dezelfde bewerking op beide kanten behoudt de gelijkheid; rechts hoeft niet even te zijn.', 'Delen mag alleen als rechts nul staat.', 'Je mag alleen rechts delen en links ongewijzigd laten.'],
    ['bijsturen', 1, 'R', 'O', 'Wat zie je bij een uitgewerkt voorbeeld?', 'Een vraag met de stappen van een oplossing.', 'Alleen de vraag.', 'Alleen een cijfer voor je werk.'],
    ['bijsturen', 2, 'T1', 'B', 'Waarom bedek je de laatste stap bij een tweede voorbeeld?', 'Je probeert de stap in een soortgelijke opgave zelf te maken.', 'Je wilt de opgave korter laten lijken.', 'Je herhaalt alleen het eerste antwoord.'],
    ['bijsturen', 2, 'T2', 'T', 'Een leerling schrijft 7² = 7 × 2 = 14. Welke verbetering pakt de eerste fout aan?', 'Schrijf 7 × 7 omdat een kwadraat twee gelijke factoren heeft.', 'Verander alleen 14 in 49.', 'Schrijf 2 × 7 in plaats van 7 × 2.'],
    ['bijsturen', 3, 'I', 'I', 'Je paste de verkeerde formule toe en rondde daarna ook te vroeg af. Waar begin je met verbeteren?', 'Bij de formule. Reken vervolgens met de juiste tussenstappen verder.', 'Bij het aantal decimalen van het bestaande eindantwoord.', 'Bij het overschrijven van de vraag.'],
    ['bijsturen', 3, 'T2', 'T', 'Na feedback kun je het verbeterde voorbeeld navertellen. Welke vervolgstap geeft nieuwe informatie?', 'Maak een andere opgave waarin dezelfde denkfout kan voorkomen.', 'Schrijf het verbeterde voorbeeld uit het voorbeeldboek over.', 'Kijk alleen of je het eindantwoord nog herkent.']
  ];
  const open = [
    ['ophalen', 2, 'T1', 'T', 'Bedenk een proef om twee namen van landen zonder woordenlijst op te halen.',
      'Bedek de landenlijst. Schrijf twee namen op en controleer ze daarna met de lijst.',
      ['Geeft aan dat de lijst tijdens de poging buiten beeld blijft.', 'Geeft een poging en een controle achteraf.']],
    ['ophalen', 3, 'I', 'I', 'Waarom vertel je na een herkenningstaak liever niet meteen dat iemand de hele uitleg kan reproduceren?',
      'Herkennen geeft aanwijzingen en mogelijke antwoorden. Bij reproduceren moet je het antwoord zelf formuleren zonder zichtbare opties.',
      ['Beschrijft de aanwijzingen bij herkennen.', 'Beschrijft de zelfstandige productie bij ophalen.']],
    ['plannen', 2, 'T1', 'T', 'Maak voor een toets op zaterdag een plan met drie sessies van tien minuten op verschillende dagen.',
      'Maandag haal ik de kern op, woensdag oefen ik één vraag per onderwerp en vrijdag maak ik een gemengde oefenronde.',
      ['Drie sessies van tien minuten op verschillende dagen vóór de toets.', 'Noemt minstens één actieve oefenvorm.']],
    ['plannen', 3, 'I', 'I', 'Bij breuken haalt Noor optellen en vermenigvuldigen door elkaar. Wat doe je vóór en tijdens een gemengde ronde?',
      'Laat Noor per type een korte uitwerking bekijken. Geef daarna gemengde vragen zonder kopje zodat Noor zelf de bewerking kiest.',
      ['Biedt hulp per soort vóór de mix.', 'Laat de leerling in de mix zelf de aanpak kiezen.']],
    ['begrijpen', 2, 'T1', 'T', 'Verbind in een conceptmap hart, bloed en zuurstof met twee pijlen die je als zinnen kunt lezen.',
      'Hart → pompt → bloed. Bloed → vervoert → zuurstof.',
      ['Een correcte verbinding tussen hart en bloed.', 'Een correcte verbinding tussen bloed en zuurstof.']],
    ['begrijpen', 3, 'I', 'I', 'Leg uit waarom aan beide kanten 5 aftrekken bij x + 5 = 12 de oplossing bewaart.',
      'Beide gelijke waarden veranderen evenveel. De +5 valt links weg en rechts blijft 7 over. Met 5 erbij krijg je de oorspronkelijke vergelijking terug.',
      ['Legt uit waarom aan beide kanten dezelfde bewerking nodig is.', 'Verbindt de bewerking met het wegvallen van +5 of laat zien hoe je de stap omkeert.']],
    ['bijsturen', 2, 'T1', 'T', 'Een voorbeeld eindigt met 3x = 21. Maak een vergelijkbare som en laat de laatste stap aan een leerling over.',
      'Bijvoorbeeld 3x + 2 = 26 → 3x = 24 → x = …',
      ['Gebruikt een vergelijkbare, kloppende opgave en tussenstap.', 'Laat de laatste stap zichtbaar open.']],
    ['bijsturen', 3, 'I', 'I', 'Een klasgenoot schrijft 4 × (3 + 2) = 4 × 3 + 2 = 14. Verbeter de eerste verkeerde stap en geef feedback.',
      'Schrijf 4 × 3 + 4 × 2. Beide termen binnen de haakjes moeten met 4 worden vermenigvuldigd. De uitkomst is 20.',
      ['Verbetert de eerste stap: 4 × 3 + 4 × 2.', 'Verklaart dat factor 4 voor beide termen geldt.']]
  ];
  TOETSLAB.add({
    id: 'leerstrategieen', soorten:true, vak: 'wiskunde', titel: 'Leerstrategieën',
    omschrijving: 'Herkennen, ophalen, gespreid en gemengd oefenen, zelfuitleg, conceptmaps en fouten verbeteren.',
    jaren: [1, 2, 3], niveaus: ['vmbo-bk', 'vmbo-gt', 'havo'],
    leerdoelen: leerdoelen.map(([id, t]) => ({ id, t, lab: ['../leren/strategie/', 'Probeer de leerstrategie'] })),
    vragen: [
      ...gesloten.map(([ld, moeilijkheid, rtti, obit, q, ...opts], i) => ({
        id: 'ls-m' + (i + 1), type: 'mc', ld, moeilijkheid, rtti, obit, q, opts, a: 0
      })),
      ...open.map(([ld, moeilijkheid, rtti, obit, q, model, criteria], i) => ({
        id: 'ls-o' + (i + 1), type: 'open', ld, moeilijkheid, rtti, obit, q, model,
        punten: criteria.map(c => [c, 1]), p: criteria.length
      }))
    ]
  });
})();
