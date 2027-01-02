/* Presentatie Isotopen en atoommassa (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/deeltjeslab.html', stap: stap, alt: alt, hulp: hulp, niveau: 'havo' }; };
var p = function (stap, alt, hulp) { return { lab: '../scheikunde/periodiek-systeem/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'isotopen', vak: 'scheikunde', titel: 'Isotopen en atoommassa', jaren: [4], bank: 'isotopen', toets: 'isotopen',
  lab: ['../scheikunde/deeltjeslab.html?tab=oefen', 'Oefen met isotopen'],
  omschrijving: 'Wat isotopen zijn, de notatie, en de gemiddelde atoommassa berekenen uit een massaspectrum. Met de atomen uit het lab.',
  niveaus: [['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'iso' }, { id: 'gam' }],
  dias: [
    { ld: 'iso', titel: 'Twee soorten chloor', stap: true, punten: ['Allebei <b>17 protonen</b>', 'Chloor-35: <b>18</b> neutronen', 'Chloor-37: <b>20</b> neutronen', 'Dat zijn <b>isotopen</b>.'],
      beeld: b('iso-wat', 'Twee chlooratomen met evenveel protonen en een verschillend aantal neutronen.') },
    { ld: 'iso', titel: 'De notatie', stap: true, punten: ['Boven: <b>massagetal</b> (protonen + neutronen)', 'Onder: <b>atoomnummer</b> (protonen)', 'Je mag ook schrijven: chloor-35'],
      beeld: b('iso-notatie', 'Het symbool Cl met linksboven 35 en linksonder 17.') },
    { ld: 'iso', titel: 'Neutronen tellen', stap: true, punten: ['<b>massagetal − atoomnummer</b>', 'Chloor-37: 37 − 17 = 20'],
      beeld: b('iso-neutronen', 'Een chlooratoom waarvan de neutronen worden geteld.') },
    { ld: 'iso', titel: 'Zelfde chemie', stap: true, punten: ['Evenveel protonen, dus evenveel <b>elektronen</b>', 'De elektronen bepalen de reacties.', 'Isotopen reageren dus bijna hetzelfde.'],
      beeld: b('iso-chemie', 'Twee isotopen van chloor met dezelfde elektronen.') },
    { ld: 'iso', bankvraag: 'is4' },
    { ld: 'gam', titel: 'In de natuur', stap: true, punten: ['Chloor is een <b>mengsel</b>.', 'Ongeveer 76 % chloor-35', 'Ongeveer 24 % chloor-37'],
      beeld: p('is-gemiddelde', 'Het mengsel van chloor-35 en chloor-37 met de gemiddelde atoommassa.') },
    { ld: 'gam', titel: 'Massaspectrometer', stap: true, punten: ['Sorteert atomen op massa', 'Elke isotoop: een eigen <b>piek</b>', 'Hoogte van de piek: hoeveel er is'],
      beeld: p('is-spectrometer', 'Het massaspectrum van koper met pieken bij 63 en 65.') },
    { ld: 'gam', titel: 'Zo reken je', stap: true, tekst: '75,8 % chloor-35 (34,97 u) en 24,2 % chloor-37 (36,97 u). Bereken de gemiddelde atoommassa.', som: [['0,758 × 34,97 = 26,51', '', ''], ['0,242 × 36,97 = 8,95', '', ''], ['26,51 + 8,95 = 35,46 u', '', 'Dichter bij 35, want daar is het meeste van.']] },
    { ld: 'gam', titel: 'Andersom rekenen', stap: true, tekst: 'Koper: 62,93 u en 64,93 u, gemiddeld 63,55 u. Hoeveel procent is koper-63?', som: [['x × 62,93 + (1 − x) × 64,93 = 63,55', '', ''], ['64,93 − 2,00x = 63,55', '', ''], ['x = 1,38 : 2,00 = 0,69', '', ''], ['69 % koper-63', '', '']] },
    { ld: 'gam', bankvraag: 'gm5' },
  ]
});
})();
