/* Presentatie Nieuws en nepnieuws (maatschappijleer). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../maatschappijleer/nieuws/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel }; };
PRESENTATIELAB.add({
  id: 'nieuws-en-media', vak: 'maatschappijleer', titel: 'Nieuws en nepnieuws', jaren: [2, 3, 4], bank: 'nieuws-en-media', toets: 'nieuws-en-media',
  lab: ['../maatschappijleer/nieuws/index.html?tab=oefen', 'Oefen bij Nieuws en nepnieuws'],
  omschrijving: 'Bronnen controleren, signalen herkennen en zien hoe een bericht zich verspreidt. Met de bewegende beelden uit het lab.',
  niveaus: [['vm','vmbo','vmbo-gt'],['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'bron' }, { id: 'signalen' }, { id: 'verspreiding' }, { id: 'maatregelen' }],
  dias: [
    { ld: 'bron', titel: 'Klopt het wel?', stap: true, punten: ['<b>Misinformatie</b>: onjuist, per ongeluk', '<b>Desinformatie</b>: onjuist, met opzet'],
      beeld: b('nw-soorten', 'Twee mensen delen hetzelfde onjuiste bericht. De een weet het niet, de ander doet het met opzet.', 'nw-opzet') },
    { ld: 'bron', titel: 'Drie vragen', stap: true, punten: ['<b>Wie</b> zegt het?', 'Welk <b>bewijs</b> is er?', 'Wat zeggen <b>andere</b> bronnen?'],
      foto: { src: '../maatschappijleer/verkiezingen/beeld/actie-krant.webp', w: 1200, h: 800, alt: 'Een journalist met een koptelefoon stelt vragen aan een gast in een radiostudio.', bron: 'Beeld: afbeeldingenbank van Oefenlab (gemaakt met AI)' } },
    { ld: 'bron', titel: 'Lateraal lezen', stap: true, punten: ['Blijf niet in het bericht hangen.', 'Zoek wat <b>anderen</b> erover zeggen.'],
      beeld: b('nw-broncontrole', 'Iemand hoort dat het zwembad dicht is en vraagt het na bij iemand die er net was.', 'nw-buren') },
    { ld: 'bron', titel: 'Tel de echte bronnen', stap: true, punten: ['Twintig websites, allemaal hetzelfde bericht?', 'Dan heb je <b>één</b> bron.'] },
    { ld: 'bron', bankvraag: 'bij1' },
    { ld: 'signalen', titel: 'Waarschuwingssignalen', stap: true, punten: ['Een kop die je <b>boos</b> of bang maakt', 'Geen naam, datum of bron', 'Een vreemd webadres'] },
    { ld: 'signalen', titel: 'Kijk naar het adres', stap: true, tabel: { kop: ['Adres', 'Wat valt op?'], rijen: [['nos.nl', 'het echte adres'], ['n0s-nieuws.info', 'een nul in plaats van een o']] } },
    { ld: 'signalen', titel: 'Oude foto, nieuw verhaal', stap: true, punten: ['De foto is echt, het <b>bijschrift</b> niet.', 'Zoek de foto op en kijk naar de datum.'] },
    { ld: 'signalen', titel: 'Een misleidende grafiek', stap: true, tabel: { kop: ['Begin van de as', '52 en 54 procent lijkt'], rijen: [['bij 0', 'bijna gelijk'], ['bij 50', 'twee keer zo veel']] } },
    { ld: 'signalen', titel: 'Satire', stap: true, punten: ['Een <b>grap</b> die op nieuws lijkt', 'Kijk wat de site nog meer plaatst.'] },
    { ld: 'signalen', bankvraag: 'nm06' },
    { ld: 'verspreiding', titel: 'Een netwerk', stap: true, punten: ['Binnen je groep heb je <b>veel</b> contacten.', 'Eén persoon kan het naar een andere groep brengen.'],
      beeld: b('nw-netwerk', 'Vijf groepen met stippen en lijnen. Een bericht begint in één groep.', '', '#net') },
    { ld: 'verspreiding', titel: 'Emotie wint', stap: true, punten: ['Schrik, boosheid en verbazing worden <b>vaker</b> gedeeld.'],
      beeld: b('nw-emotie', 'Een saai bericht gaat naar één persoon. Een bericht over slangen in de bus gaat naar steeds meer mensen.', 'nw-delen') },
    { ld: 'verspreiding', titel: 'Het algoritme', stap: true, punten: ['<b>Rekenregels</b> kiezen wat jij ziet.', 'Veel reacties? Dan komt het bovenaan.'],
      beeld: b('nw-algoritme', 'Hetzelfde netwerk. Met het algoritme ziet bijna iedereen het bericht.', '', '#net') },
    { ld: 'verspreiding', titel: 'Filterbubbel', stap: true, punten: ['Je ziet steeds <b>meer van hetzelfde</b>.'],
      beeld: b('nw-algoritme', 'Een telefoon met alleen kattenfilmpjes. Sport, nieuws en muziek vallen buiten beeld.', 'nw-bubbel') },
    { ld: 'verspreiding', titel: 'Jouw feed', stap: true, punten: ['Niet iedereen ziet wat jij ziet.'],
      foto: { src: '../maatschappijleer/verkiezingen/beeld/actie-social.webp', w: 1200, h: 800, alt: 'Een jongen kijkt op zijn telefoon naar berichten met hartjes en reacties.', bron: 'Beeld: afbeeldingenbank van Oefenlab (gemaakt met AI)' } },
    { ld: 'verspreiding', bankvraag: 'nm10' },
    { ld: 'maatregelen', titel: 'Wat kan een platform doen?', stap: true, tabel: { kop: ['Maatregel', 'Nadeel'], rijen: [['label na een factcheck', 'niet iedereen gelooft het label'], ['grens aan doorsturen', 'ook goed nieuws gaat langzamer'], ['feed op tijd', 'je mist soms wat je zoekt']] } },
    { ld: 'maatregelen', titel: 'Een drempel', stap: true, punten: ['Ook <b>goed nieuws</b> moet over de drempel.'],
      beeld: b('nw-maatregelen', 'Twee auto’s rijden over een verkeersdrempel: een met nieuws en een met onzin.', 'nw-drempel') },
    { ld: 'maatregelen', titel: 'Waarom is dit belangrijk?', stap: true, punten: ['Je kiest op basis van <b>informatie</b>.', 'Daarom is een vrije pers nodig.'],
      foto: { src: '../maatschappijleer/verkiezingen/beeld/nieuws-schandaal.webp', w: 1200, h: 800, alt: 'Verslaggevers met camera’s en microfoons stellen vragen aan iemand voor een gebouw.', bron: 'Beeld: afbeeldingenbank van Oefenlab (gemaakt met AI)' } },
    { ld: 'maatregelen', titel: 'De overheid beslist wat waar is?', stap: true, punten: ['Dan kan ze ook <b>kritiek</b> verbieden.'] },
    { ld: 'maatregelen', titel: 'Wat kun jij doen?', stap: true, punten: ['<b>Controleer</b> voor je deelt.', 'Twijfel gerust, maar geloof niet alles of niets.'] },
    { ld: 'maatregelen', bankvraag: 'bij5' },
  ]
});
})();
