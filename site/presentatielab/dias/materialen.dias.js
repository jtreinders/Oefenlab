/* Presentatie Materialen (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/materialen/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vwo' }; };
PRESENTATIELAB.add({
  id: 'materialen', vak: 'scheikunde', titel: 'Materialen', jaren: [4, 5, 6], bank: 'materialen', toets: 'materialen',
  lab: ['../scheikunde/materialen/index.html?tab=oefen', 'Oefen bij Materialen'],
  omschrijving: 'Metalen, keramiek, kunststoffen en composieten: de opbouw, de eigenschappen en het juiste materiaal kiezen. Met de beelden uit het lab.',
  niveaus: [['havo','havo','havo'],['vwo','vwo','havo']],
  leerdoelen: [{ id: 'klasse' }, { id: 'opbouw' }, { id: 'keuze' }, { id: 'composiet' }],
  dias: [
    { ld: 'klasse', titel: 'Vier soorten', stap: true, punten: ['<b>Metalen</b>', '<b>Keramiek</b>', '<b>Kunststoffen</b>', '<b>Composieten</b>', 'De opbouw verklaart de eigenschappen.'],
      beeld: b('soorten', 'De materiaalkaart: de stijfheid tegen de dichtheid voor verschillende materialen.') },
    { ld: 'klasse', titel: 'Om je heen', stap: true, punten: ['Glas: keramisch materiaal', 'Schroeven en fles: metaal', 'Bakje: kunststof', 'Hout: een natuurlijk <b>composiet</b>'],
      foto: { src: '../img/materialen/fotos/materialen-overzicht.webp', w: 1536, h: 1024, alt: 'Voorwerpen van hout, glas, metaal en kunststof.', bron: 'Beeld: afbeeldingenbank van Oefenlab' } },
    { ld: 'klasse', bankvraag: 'ma03' },
    { ld: 'opbouw', titel: 'Metalen', stap: true, punten: ['Positieve atoomresten met <b>vrije elektronen</b>', 'Geleiden stroom en warmte', 'Lagen kunnen schuiven: <b>vervormbaar</b>'],
      beeld: b('metalen', 'Een metaalrooster van positieve atoomresten met vrije elektronen ertussen.') },
    { ld: 'opbouw', titel: 'Keramiek', stap: true, punten: ['Ionrooster of covalent netwerk', 'Sterke bindingen: hard en hittebestendig', 'Geen vrije elektronen: <b>geen geleiding</b>'],
      beeld: b('keramiek', 'Het rooster van een keramisch materiaal.') },
    { ld: 'opbouw', titel: 'Waarom is keramiek bros?', stap: true, punten: ['Een laag schuift een plek op.', 'Gelijke ladingen komen <b>naast elkaar</b>.', 'Ze stoten af: het <b>scheurt</b>.'],
      beeld: b('bros', 'Links een metaal, rechts een ionrooster. Het metaal blijft heel, het ionrooster splijt.', 'laag-schuiven') },
    { ld: 'opbouw', titel: 'Kunststoffen', stap: true, punten: ['<b>Thermoplast</b>: losse ketens, wordt zacht', '<b>Thermoharder</b>: netwerk, wordt niet zacht', '<b>Elastomeer</b>: een paar dwarsverbindingen, rekbaar'],
      beeld: b('kunststoffen', 'De ketens van een thermoplast, een thermoharder en een elastomeer.') },
    { ld: 'opbouw', bankvraag: 'bij3' },
    { ld: 'keuze', titel: 'Het juiste materiaal', stap: true, punten: ['Moet het stijf, licht of hittebestendig zijn?', 'Moet het isoleren?', 'Is het te <b>recyclen</b>?', 'Wat kost het?'],
      beeld: b('kiezen', 'De materiaalkaart met de stijfheid en de dichtheid.') },
    { ld: 'keuze', titel: 'Een racefiets', stap: true, punten: ['Het gaat om stijfheid per gram: <b>E/ρ</b>', 'Koolstofvezel-epoxy wint.', 'Nadeel: duur en lastig te recyclen'] },
    { ld: 'keuze', bankvraag: 'ma09' },
    { ld: 'composiet', titel: 'Samen sterker', stap: true, punten: ['<b>Vezels</b>: sterk en stijf', '<b>Matrix</b>: houdt de vezels bij elkaar', 'Voorbeeld: koolstofvezel in epoxy, gewapend beton'],
      beeld: b('composieten', 'Een doorsnede van een composiet: vezels in een matrix.') },
    { ld: 'composiet', titel: 'Multiplex', stap: true, punten: ['Houtlagen, op elkaar gelijmd', 'De vezels liggen steeds <b>kruislings</b>.', 'Zo is het in twee richtingen sterk.'],
      foto: { src: '../techniek/materialen-verbinden/foto/multiplex.webp', w: 960, h: 720, alt: 'Een hoek van multiplex waarin de dunne houtlagen te zien zijn.', bron: 'Foto: Lutzeputz, Wikimedia Commons (CC BY-SA 3.0), verkleind' } },
    { ld: 'composiet', titel: 'Mengregel', stap: true, punten: ['<b>E = f · E<sub>vezel</sub> + (1 − f) · E<sub>matrix</sub></b>', 'f: volumefractie vezel', 'Alleen <b>langs</b> de vezels', 'Voor de dichtheid geldt hetzelfde.'],
      beeld: b('mengregel', 'Een composiet met staven voor de stijfheid langs en dwars op de vezels.') },
    { ld: 'composiet', titel: 'Zo reken je', stap: true, tekst: '60 volumeprocent koolstofvezel (E = 230 GPa) in epoxy (E = 3,0 GPa). Bereken E langs de vezels.', som: [['vezel: 0,60 × 230 = 138 GPa', '', ''], ['matrix: 0,40 × 3,0 = 1,2 GPa', '', ''], ['E = 138 + 1,2 = 139 GPa', '', '']] },
    { ld: 'composiet', lv: ['vwo'], titel: 'Terugrekenen', stap: true, punten: ['<b>f = (E − E<sub>matrix</sub>) : (E<sub>vezel</sub> − E<sub>matrix</sub>)</b>', 'Meer dan ongeveer 70 % vezel lukt niet.'],
      beeld: b('vezelfractie', 'De stijfheid en de dichtheid van een composiet bij een gekozen vezelfractie.') },
    { ld: 'composiet', bankvraag: 'bij9' },
  ]
});
})();
