/* Presentatie Rekenen met formules (natuurkunde, vmbo en havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/rekenen-met-formules/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'rekenen-met-formules', vak: 'natuurkunde', titel: 'Rekenen met formules', jaren: [3, 4], bank: 'rekenen-met-formules', toets: 'rekenen-met-formules',
  lab: ['../natuurkunde/rekenen-met-formules/index.html?tab=oefen', 'Oefen rekenen met formules'],
  omschrijving: 'Van opgave naar antwoord in vijf stappen: gegeven, gevraagd, formule, berekening en antwoord. Met omschrijven en eenheden omrekenen. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo-basis', 'vmbo basis', 'vmbo-bk'], ['vmbo-kgt', 'vmbo kader en gl/tl', 'vmbo-kgt'], ['havo', 'havo/vwo', 'havo']],
  leerdoelen: [{ id: 'gegevens' }, { id: 'kiezen' }, { id: 'omschrijven' }, { id: 'omrekenen' }, { id: 'uitrekenen' }, { id: 'controle' }],
  dias: [
    { ld: 'gegevens', titel: 'Lees eerst goed', stap: true, punten: ['Zet een streep onder elk <b>getal met eenheid</b>.', 'Lees de <b>laatste zin</b> nog een keer: dat is de vraag.', 'Soms is een gegeven niet nodig.'],
      beeld: b('rf-lees', 'Een opgave waarin eerst de getallen onderstreept worden en daarna de vraag.', 'rf-lees') },
    { ld: 'gegevens', titel: 'Gegeven en gevraagd', stap: true, punten: ['De <b>eenheid</b> verraadt de grootheid.', '60 m is een afstand: s = 60 m.', '40 s is een tijd: t = 40 s.', 'Gevraagd: v = ? m/s'],
      beeld: b('rf-gegeven', 'Elk getal met een eenheid schuift naar de grootheid waar het bij hoort.', 'rf-kaartje') },
    { ld: 'gegevens', bankvraag: 'rf05' },

    { ld: 'kiezen', titel: 'Welke formule past?', stap: true, tabel: { kop: ['Je kent', 'Je zoekt', 'Formule'], rijen: [['afstand en tijd', 'snelheid', 'v = s : t'], ['spanning en stroomsterkte', 'vermogen', 'P = U × I'], ['massa en volume', 'dichtheid', 'ρ = m : V'], ['kracht en oppervlakte', 'druk', 'p = F : A']] }, na: 'Kies de formule met <b>alleen</b> letters die je kent, plus de gevraagde letter.' },
    { ld: 'kiezen', bankvraag: 'rf07' },

    { ld: 'omschrijven', titel: 'Een formule omdraaien', stap: true, punten: ['Denk aan een makkelijke som: <b>6 = 2 × 3</b>.', 'Dan is 3 = 6 : 2 en 2 = 6 : 3.', 'Met letters gaat het <b>precies zo</b>.'],
      beeld: b('rf-formule', 'De som zes is twee keer drie wordt omgeschreven. Dezelfde stap werkt met letters.', 'rf-omdraaien') },
    { ld: 'omschrijven', titel: 'Zo doe je dat', stap: true, tekst: 'F = m × g. Je zoekt de massa m.', som: [['F = m × g', '', 'Net als 6 = 2 × 3.'], ['m = F : g', '', 'Net als 2 = 6 : 3.']] },
    { ld: 'omschrijven', lv: ['havo'], titel: 'Met een kwadraat', stap: true, tekst: 'h = ½ · g · t². Je zoekt de tijd t.', som: [['2 · h = g · t²', '', 'Links en rechts keer 2.'], ['t² = 2 · h / g', '', 'Deel door g.'], ['t = √(2 · h / g)', '', 'Neem de wortel.']] },
    { ld: 'omschrijven', bankvraag: 'bij1' },

    { ld: 'omrekenen', titel: 'Eerst de eenheden', stap: true, punten: ['Reken om <b>voordat</b> je invult.', 'km wordt m: × 1000.', 'Minuten worden seconden: × 60.', 'Dan klopt de eenheid van je antwoord.'],
      beeld: b('rf-berekening', 'Eerst worden kilometer en minuten omgerekend, daarna wordt gedeeld.', 'rf-eenheid') },
    { ld: 'omrekenen', titel: 'Veel gebruikt', stap: true, tabel: { kop: ['Van', 'Naar', 'Doe'], rijen: [['km/h', 'm/s', ': 3,6'], ['gram', 'kilogram', ': 1000'], ['kW', 'W', '× 1000'], ['cm²', 'm²', ': 10 000']] } },
    { ld: 'omrekenen', bankvraag: 'rf16' },

    { ld: 'uitrekenen', titel: 'De vijf stappen', stap: true, tekst: 'Een trein rijdt 4,5 km in 3 minuten. Bereken de gemiddelde snelheid in m/s.', som: [['s = 4,5 km, t = 3 min', '', 'Gegeven'], ['v = ? m/s', '', 'Gevraagd'], ['v = s : t', '', 'Formule'], ['v = 4500 : 180', '', 'Berekening, in m en s'], ['v = 25 m/s', '', 'Antwoord met eenheid']] },
    { ld: 'uitrekenen', bankvraag: 'rf24' },

    { ld: 'controle', titel: 'Kan dit kloppen?', stap: true, punten: ['Staat de <b>eenheid</b> erbij?', 'Is het getal <b>logisch</b>?', 'Lopen: 1,5 m/s. Fietsen: 5 m/s. Auto: 28 m/s.'],
      beeld: b('rf-antwoord', 'Een wandelaar, een fietser en een auto rijden een stuk in dezelfde tijd.', 'rf-klopt') },
    { ld: 'controle', titel: 'Afronden', stap: true, punten: ['Schrijf niet alle cijfers van je rekenmachine op.', 'Kijk naar de gegevens: hoeveel cijfers hebben die?', 'Rond pas <b>aan het eind</b> af.'] },
    { ld: 'controle', bankvraag: 'rf27' },
  ]
});
})();
