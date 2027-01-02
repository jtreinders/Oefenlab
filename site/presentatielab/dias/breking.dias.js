/* Presentatie Breking (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'breking') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'breking', vak: 'natuurkunde', titel: 'Breking', jaren: [3, 4], bank: 'breking', toets: 'breking',
  lab: ['../natuurkunde/breking/index.html?tab=oefen', 'Oefen bij Breking'],
  omschrijving: 'Waarom licht knikt bij water en glas, de normaal en de hoeken, schijnbare diepte, totale terugkaatsing, de glasvezel en het prisma. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'hoeken' }, { id: 'richting' }, { id: 'schijn' }, { id: 'grenshoek' }, { id: 'kleur' }],
  dias: [
    { ld: 'hoeken', titel: 'Licht knikt', stap: true, punten: ['In één stof gaat licht <b>rechtdoor</b>.', 'Gaat het schuin een andere stof in, dan <b>knikt</b> het.', 'Dat heet <b>breking</b>.', 'Een klein deel kaatst terug.'],
      beeld: b('breken', 'Een lichtstraal gaat schuin van lucht naar water en knikt bij het oppervlak.') },
    { ld: 'hoeken', titel: 'Meet vanaf de normaal', stap: true, punten: ['De <b>normaal</b> staat loodrecht op het oppervlak.', '<b>i</b> = hoek van inval', '<b>r</b> = hoek van breking', 'Meet nooit vanaf het oppervlak.'],
      beeld: b('normaal', 'De normaal als stippellijn, met de hoek van inval en de hoek van breking.') },
    { ld: 'hoeken', bankvraag: 'br02' },

    { ld: 'richting', titel: 'Waarom breekt licht?', stap: true, punten: ['Licht gaat in glas <b>langzamer</b> dan in lucht.', 'Eén kant van de bundel komt als eerste in het glas.', 'Die kant remt af. De bundel <b>draait</b>.'],
      beeld: b('langzamer', 'Een lichtbundel valt schuin op glas. Eén kant remt eerder af, daardoor draait de bundel.') },
    { ld: 'richting', titel: 'Net als een karretje in het gras', stap: true, punten: ['Het karretje rijdt schuin het gras in.', 'Eén wiel komt er <b>eerder</b> in en remt af.', 'Het karretje draait.'],
      beeld: b('langzamer', 'Een karretje rijdt schuin van een glad pad het gras in en draait daardoor.', 'br-karretje') },
    { ld: 'richting', titel: 'Erin en eruit', stap: true, punten: ['Lucht naar glas: <b>naar</b> de normaal toe.', 'Glas naar lucht: <b>van</b> de normaal af.', 'Loodrecht erop: gewoon <b>rechtdoor</b>.'],
      beeld: b('eruit', 'Een straal gaat van glas naar lucht en breekt van de normaal af.') },
    { ld: 'richting', titel: 'Door een ruit', stap: true, punten: ['Eerst naar de normaal toe, daarna er weer van af.', 'De straal komt er <b>evenwijdig</b> uit.', 'Hij is alleen een stukje <b>verschoven</b>.'],
      beeld: b('plaat', 'Een straal gaat door een ruit en komt er evenwijdig, maar verschoven, weer uit.') },
    { ld: 'richting', bankvraag: 'br04' },

    { ld: 'schijn', titel: 'Water lijkt ondiep', stap: true, punten: ['Het licht van de munt breekt als het uit het water komt.', 'Je hersenen denken dat licht rechtdoor ging.', 'Je ziet de munt <b>hoger</b> dan hij ligt.'],
      beeld: b('water', 'Een munt op de bodem van een bak water. Het oog ziet hem hoger dan hij ligt.') },
    { ld: 'schijn', titel: 'De reiger weet het', stap: true, punten: ['De vis lijkt hoger te zwemmen.', 'Waar moet de reiger prikken?', '<b>Lager</b> dan waar hij de vis ziet.'],
      beeld: b('water', 'Een reiger kijkt naar een vis. De vis lijkt hoger te zwemmen dan hij doet.', 'br-reiger') },
    { ld: 'schijn', bankvraag: 'bij7' },

    { ld: 'grenshoek', titel: 'Het licht kan er niet meer uit', stap: true, punten: ['Van glas naar lucht is r groter dan i.', 'Bij de <b>grenshoek</b> gaat de straal plat langs het oppervlak.', 'Is i nog groter: <b>totale terugkaatsing</b>.'],
      beeld: b('grens', 'Een straal in glas komt steeds schuiner aan, tot al het licht terugkaatst.') },
    { ld: 'grenshoek', titel: 'De glasvezel', stap: true, punten: ['Het licht valt heel schuin op de wand.', 'Alles kaatst terug, steeds opnieuw.', 'Zo werkt <b>internet</b> via glasvezel.', 'Een arts kijkt ermee in je lichaam.'],
      beeld: b('vezel', 'Licht kaatst steeds terug tegen de wand van een glasvezel.') },
    { ld: 'grenshoek', bankvraag: 'br14' },

    { ld: 'kleur', titel: 'Het prisma', stap: true, punten: ['Wit licht is een <b>mengsel</b> van kleuren.', '<b>Rood</b> breekt het minst, <b>violet</b> het sterkst.', 'De kleuren waaieren uit: een <b>spectrum</b>.'],
      beeld: b('prisma', 'Wit licht valt op een prisma en komt er uit als een spectrum van rood tot violet.') },
    { ld: 'kleur', titel: 'Elke kleur draait anders', stap: true, punten: ['Vier karretjes rijden samen het gras in.', 'Elk karretje draait een <b>ander stukje</b>.', 'Zo gaat het ook in een regendruppel: je ziet een <b>regenboog</b>.'],
      beeld: b('prisma', 'Vier gekleurde karretjes rijden samen het gras in en draaien elk een ander stukje.', 'br-kleur') },
    { ld: 'kleur', bankvraag: 'bij5' }
  ]
});
})();
