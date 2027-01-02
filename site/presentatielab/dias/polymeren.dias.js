/* Presentatie Polymeren (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/polymeren/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'polymeren', vak: 'scheikunde', titel: 'Polymeren', jaren: [4, 5, 6], bank: 'polymeren', toets: 'polymeren',
  lab: ['../scheikunde/polymeren/index.html?tab=oefen', 'Oefen bij Polymeren'],
  omschrijving: 'Esters, additie- en condensatiepolymeren, thermoplast en thermoharder, en eiwitten. Met de structuren uit het lab.',
  niveaus: [['havo','havo/vwo','havo']],
  leerdoelen: [{ id: 'ester' }, { id: 'additie' }, { id: 'condensatie' }, { id: 'netwerk' }, { id: 'eiwit' }],
  dias: [
    { ld: 'ester', titel: 'Verestering', stap: true, punten: ['Alkaanzuur + alkanol ⇄ <b>ester + water</b>', 'Het zuur verliest <b>OH</b>, het alkanol <b>H</b>.', 'Het is een <b>condensatie</b>.'],
      beeld: b('p-verestering', 'Ethaanzuur en ethanol geven ethylethanoaat en water.') },
    { ld: 'ester', titel: 'De naam', stap: true, punten: ['Eerst de alkylgroep van het <b>alkanol</b>', 'Dan het <b>zuur</b>deel met -oaat', 'Butaanzuur + methanol → methylbutanoaat'],
      beeld: b('p-naam', 'De structuurformule van methylbutanoaat.') },
    { ld: 'ester', titel: 'Hydrolyse', stap: true, punten: ['Water splitst de ester weer.', 'Met zuur: katalysator, evenwicht', 'Met base: de base wordt <b>verbruikt</b>.'],
      beeld: b('p-hydrolyse', 'Een ester en water geven een alkaanzuur en een alkanol.') },
    { ld: 'ester', bankvraag: 'bij9' },
    { ld: 'additie', titel: 'Een heel lang molecuul', stap: true, punten: ['<b>Monomeer</b>: het kleine molecuul', '<b>Polymeer</b>: duizenden monomeren aan elkaar', '<b>Herhalingseenheid</b>: tussen haken met een n'],
      beeld: b('p-polymeren', 'De herhalingseenheid van een polymeer tussen haken met een n.') },
    { ld: 'additie', titel: 'Additiepolymerisatie', stap: true, punten: ['Nodig: een <b>C=C</b>', 'De dubbele binding klapt open.', 'Er komt <b>niets</b> vrij.'],
      beeld: b('p-additie', 'Monomeren waarvan de dubbele binding openklapt. De keten groeit met steeds twee C-atomen.', 'openklappen') },
    { ld: 'additie', titel: 'Terug naar het monomeer', stap: true, punten: ['1. Neem <b>twee C-atomen</b> uit de keten.', '2. Neem hun groepen mee.', '3. Zet er een <b>C=C</b> tussen.', 'Pvc → chlooretheen'],
      beeld: b('p-terug', 'Een stuk pvc-keten en het monomeer chlooretheen.') },
    { ld: 'additie', bankvraag: 'pm07' },
    { ld: 'condensatie', titel: 'Polyesters', stap: true, punten: ['<b>Diol</b> + <b>dizuur</b>', 'Per koppeling één <b>H₂O</b>', 'Voorbeeld: pet, van petflessen'],
      beeld: b('p-polyester', 'Een diol en een dizuur geven een polyester. De estergroep is gekleurd.') },
    { ld: 'condensatie', titel: 'Polyamiden', stap: true, punten: ['<b>Diamine</b> + <b>dizuur</b>', 'Binding: <b>–CO–NH–</b>', 'Nylon-6,6: hexaan-1,6-diamine en hexaandizuur'],
      beeld: b('p-polyamide', 'Een diamine en een dizuur geven een polyamide. De amidebinding is gekleurd.') },
    { ld: 'condensatie', titel: 'Eén monomeer', stap: true, punten: ['Melkzuur heeft een OH én een COOH.', 'Het reageert met zichzelf tot <b>PLA</b>.'],
      beeld: b('p-een', 'Melkzuurmoleculen koppelen tot polymelkzuur.') },
    { ld: 'condensatie', titel: 'Afbreken', stap: true, punten: ['<b>Ester</b> en <b>amide</b>: te splitsen met water', '<b>C–C</b>-keten (polyetheen): niet', 'Dat plastic blijft dus heel lang in het milieu.'],
      foto: { src: '../biologie/kringlopen/foto/microplastics.webp', w: 1024, h: 673, alt: 'Een hoop kleine stukjes plastic, verzameld uit zee.', bron: 'Foto: Oregon State University, Flickr (CC BY-SA 2.0), verkleind' } },
    { ld: 'condensatie', bankvraag: 'pm12' },
    { ld: 'netwerk', titel: 'Twee groepen of drie?', stap: true, punten: ['2 reactieve groepen: <b>losse ketens</b>', '3 reactieve groepen: <b>netwerk</b>', 'Glycerol heeft er drie.'],
      beeld: b('p-thermo', 'De structuurformule van propaan-1,2,3-triol met drie OH-groepen.') },
    { ld: 'netwerk', titel: 'Spaghetti of visnet', stap: true, punten: ['<b>Thermoplast</b>: ketens glijden, wordt zacht', '<b>Thermoharder</b>: netwerk, wordt niet zacht', 'Heel heet: een thermoharder <b>ontleedt</b>.'],
      beeld: b('p-thermo', 'Links losse ketens, rechts een netwerk. Bij verwarmen glijden de losse ketens langs elkaar.', 'spaghetti-visnet') },
    { ld: 'netwerk', bankvraag: 'pm15' },
    { ld: 'eiwit', titel: 'Eiwitten', stap: true, punten: ['Polyamide van <b>aminozuren</b>', 'COOH + NH₂ → <b>peptidebinding</b> + H₂O', 'n aminozuren: n − 1 bindingen'],
      beeld: b('p-eiwitten', 'Aminozuren gekoppeld met peptidebindingen.') },
    { ld: 'eiwit', titel: 'Verteren is hydrolyse', stap: true, punten: ['Enzymen splitsen met <b>water</b>.', 'Eiwitten → aminozuren', 'Vetten → glycerol en vetzuren'],
      beeld: b('p-afbreken', 'De hydrolyse van een keten in losse moleculen.') },
    { ld: 'eiwit', bankvraag: 'pm20' },
  ]
});
})();
