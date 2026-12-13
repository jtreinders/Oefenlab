PRESENTATIELAB.add({
  id: 'leerstrategieen',
  vak: 'wiskunde',
  titel: 'Van herkennen naar zelf ophalen',
  jaren: [1, 2, 3],
  omschrijving: 'Ervaar welk antwoord je herkent en wat je zelf uit je geheugen kunt ophalen.',
  toets: 'leerstrategieen',
  leerdoelen: [
    { id: 'ophalen', t: 'Je kunt herkennen onderscheiden van actief ophalen.',
      lab: ['../leren/strategie/?strategie=ophalen', 'Probeer zelf actief ophalen'] },
    { id: 'plannen', t: 'Je kunt gespreid en afwisselend oefenen plannen.',
      lab: ['../leren/planner/', 'Open de Studieplanner'] },
    { id: 'begrijpen', t: 'Je kunt begrippen en stappen verklaren met zelfuitleg of een conceptmap.',
      lab: ['../leren/strategie/?strategie=conceptmap', 'Maak een conceptmap'] },
    { id: 'bijsturen', t: 'Je kunt leren van uitgewerkte voorbeelden en fouten.',
      lab: ['../leren/strategie/?strategie=fouten', 'Verbeter een fout'] }
  ],
  dias: [
    { ld: 'ophalen', titel: 'Vier woorden', tekst: 'Bekijk de woorden. Op de volgende dia schrijf je uit je hoofd op wat je nog weet.',
      regel: 'liniaal · veer · knop · zand' },
    { ld: 'ophalen', titel: 'Wat weet je nog?', tekst: 'Schrijf zoveel mogelijk woorden op. Draai daarna je papier om.',
      vraag: ['Klaar om te vergelijken?', 'De woorden waren liniaal, veer, knop en zand.'] },
    { ld: 'ophalen', titel: 'Wat deed je?', klasvraag: {
      vraag: 'Bij welke opdracht moet je het antwoord zelf uit je geheugen halen?',
      opties: ['Een antwoord kiezen uit een rij woorden.', 'Woorden opschrijven terwijl de rij is afgedekt.', 'Een rij woorden hardop voorlezen.'],
      juist: 1, uitleg: 'Bij de tweede taak staan de woorden en de antwoordopties niet in beeld.'
    } },
    { ld: 'plannen', titel: 'Drie keer tien minuten', tekst: 'Je hebt woensdag een toets. Je kunt op zaterdag, maandag en dinsdag oefenen.',
      klasvraag: {
        vraag: 'Welke planning verdeelt de drie oefenmomenten over meerdere dagen?',
        opties: ['Drie keer op dinsdag.', 'Eén keer op zaterdag en twee keer direct daarna.', 'Eén keer op zaterdag, maandag en dinsdag.'],
        juist: 2, uitleg: 'Je haalt de stof op drie verschillende dagen op. Kijk na elke poging even na.'
      } },
    { ld: 'begrijpen', titel: 'Lees de pijl als een zin', tekst: 'Wat kun je invullen op de lege pijl? Leg je keuze uit aan je buur.',
      regel: 'Hart → … → bloed',
      vraag: ['Welk werkwoord past?', 'Het hart <b>pompt</b> bloed. Een label op de pijl verduidelijkt het verband.'] },
    { ld: 'bijsturen', titel: 'Zoek de eerste verkeerde stap', stap: true,
      som: [['6²', '', ''], ['6 × 2', '', ''], ['12', '', '']],
      vraag: ['Waar begint de fout?', 'In de tweede regel. Een kwadraat betekent twee gelijke factoren: 6 × 6 = 36.'] }
  ]
});
