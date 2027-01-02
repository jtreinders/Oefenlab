/* Presentatie Redoxreacties (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/redox/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vwo' }; };
PRESENTATIELAB.add({
  id: 'redox', vak: 'scheikunde', titel: 'Redoxreacties', jaren: [5, 6], bank: 'redox', toets: 'redox',
  lab: ['../scheikunde/redox/index.html?tab=oefen', 'Oefen bij Redoxreacties'],
  omschrijving: 'Oxidator en reductor, halfreacties, de redoxtabel en de totaalreactie. Voor vwo ook zelf halfreacties opstellen en de bronspanning. Met de bewegende elektronen uit het lab.',
  niveaus: [['havo','havo','havo'],['vwo','vwo','havo']],
  leerdoelen: [{ id: 'begrip' }, { id: 'half' }, { id: 'tabel' }, { id: 'totaal' }, { id: 'bron', alleen: ['vwo'] }],
  dias: [
    { ld: 'begrip', titel: 'Elektronen verhuizen', stap: true, punten: ['<b>Reductor</b>: staat elektronen af', '<b>Oxidator</b>: neemt elektronen op', 'Zn geeft 2 elektronen aan Cu²⁺.'],
      beeld: b('r-overdracht', 'Twee elektronen gaan van een zinkatoom naar een koperion.') },
    { ld: 'begrip', titel: 'Is het redox?', stap: true, punten: ['Verandert de <b>lading</b> van een deeltje? Dan is het redox.', 'Verbranden is ook redox.', 'Zuur-basereactie: er verhuist een <b>H⁺</b>.', 'Neerslagreactie: ionen vormen samen een vaste stof.'] },
    { ld: 'begrip', bankvraag: 'bij1' },
    { ld: 'half', titel: 'Twee halfreacties', stap: true, punten: ['Oxidator: Cu²⁺ + <b>2 e⁻</b> → Cu', 'Reductor: Zn → Zn²⁺ + <b>2 e⁻</b>', 'Atomen én lading moeten kloppen.'],
      beeld: b('r-half', 'De redoxtabel met Cu²⁺ als oxidator en Zn als reductor gemarkeerd.') },
    { ld: 'half', titel: 'Zelf opstellen', stap: true, punten: ['1. Atomen kloppend, behalve O en H', '2. O kloppend met <b>H₂O</b>', '3. H kloppend met <b>H⁺</b>', '4. Lading kloppend met <b>e⁻</b>'],
      beeld: b('r-opstellen', 'Een halfreactie groeit in vier stappen. Vier weegschalen vergelijken links en rechts.', 'weegschalen') },
    { ld: 'half', bankvraag: 'rx05' },
    { ld: 'tabel', titel: 'De redoxtabel', stap: true, punten: ['Links de oxidatoren: <b>hoog</b> is sterk', 'Rechts de reductoren: <b>laag</b> is sterk', 'V₀ staat rechts in de tabel.'],
      beeld: b('r-tabel', 'De redoxtabel met halfreacties en standaardelektrodepotentialen.') },
    { ld: 'tabel', titel: 'Twee vingers', stap: true, punten: ['Linkervinger: van <b>boven</b> naar beneden', 'Rechtervinger: van <b>onder</b> naar boven', 'Stop bij het eerste deeltje dat aanwezig is.'],
      beeld: b('r-sterkste', 'Een tabel met links oxidatoren en rechts reductoren. Twee vingers zoeken de sterkste.', 'twee-vingers') },
    { ld: 'tabel', titel: 'Welke deeltjes zijn er?', stap: true, punten: ['Schrijf <b>alles</b> op, ook H₂O.', 'Zure oplossing? Dan ook <b>H⁺</b>.', 'Kijk of een ion in beide kolommen staat, zoals Fe²⁺.'],
      beeld: b('r-deeltjes', 'De redoxtabel met de aanwezige deeltjes vet.') },
    { ld: 'tabel', titel: 'Verloopt de reactie?', stap: true, punten: ['Oxidator <b>hoger</b> dan de reductor: ja', 'Koper in zoutzuur: H⁺ staat lager dan Cu. Er gebeurt <b>niets</b>.', 'Zink in zoutzuur reageert wel.'],
      beeld: b('r-verloopt', 'De redoxtabel met koper en H⁺ gemarkeerd.') },
    { ld: 'tabel', titel: 'Edel en onedel', stap: true, punten: ['Onedel (Mg, Zn, Fe): reageert met H⁺, er ontstaat <b>H₂</b>', 'Koper, zilver en goud niet', 'Natrium reageert zelfs met <b>water</b>.'],
      beeld: b('r-metalen', 'De redoxtabel met een onedel metaal en H⁺ gemarkeerd.') },
    { ld: 'tabel', bankvraag: 'rx10' },
    { ld: 'totaal', titel: 'Elektronen gelijk maken', stap: true, punten: ['Ag⁺ + e⁻ → Ag <b>(× 2)</b>', 'Cu → Cu²⁺ + 2 e⁻', '<b>2 Ag⁺ + Cu → 2 Ag + Cu²⁺</b>'],
      beeld: b('r-elektronen', 'Een koperatoom geeft twee elektronen aan twee zilverionen.') },
    { ld: 'totaal', titel: 'In zuur milieu', stap: true, punten: ['MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O', 'Fe²⁺ → Fe³⁺ + e⁻ <b>(× 5)</b>', 'De paarse kleur verdwijnt.'],
      beeld: b('r-zuur', 'Vijf ijzer(II)ionen geven elk één elektron aan een permanganaation.') },
    { ld: 'totaal', titel: 'Stappenplan', stap: true, punten: ['1. Alle deeltjes', '2. Sterkste oxidator en reductor', '3. Verloopt het?', '4. Halfreacties, elektronen gelijk', '5. Optellen en wegstrepen'] },
    { ld: 'totaal', bankvraag: 'rx12' },
    { ld: 'bron', lv: ['vwo'], titel: 'Bronspanning', stap: true, punten: ['Oxidator en reductor elk in een eigen halfcel', '<b>ΔV₀ = V₀(oxidator) − V₀(reductor)</b>', '0,34 − (−0,76) = <b>1,10 V</b>'],
      beeld: b('r-bron', 'De redoxtabel met koper en zink en hun potentialen gemarkeerd.') },
    { ld: 'bron', lv: ['vwo'], bankvraag: 'bij7' },
  ]
});
})();
