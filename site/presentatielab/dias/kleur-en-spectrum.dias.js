/* Presentatie Kleur en spectrum (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'kleur-en-spectrum') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'kleur-en-spectrum', vak: 'natuurkunde', titel: 'Kleur en spectrum', jaren: [3, 4], bank: 'kleur-en-spectrum', toets: 'kleur-en-spectrum',
  lab: ['../natuurkunde/kleur-en-spectrum/index.html?tab=oefen', 'Oefen bij Kleur en spectrum'],
  omschrijving: 'Licht mengen, de kleur van voorwerpen, filters, inkt, het spectrum van lampen en straling die je niet ziet. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'mengen' }, { id: 'voorwerp' }, { id: 'filter' }, { id: 'inkt' }, { id: 'lampen' }, { id: 'soorten' }],
  dias: [
    { ld: 'mengen', titel: 'Wit licht is een mengsel', stap: true, punten: ['In zonlicht zitten <b>alle kleuren</b>.', 'Een prisma haalt ze uit elkaar.', 'De rij kleuren heet een <b>spectrum</b>.'],
      beeld: b('wit', 'Wit licht wordt door een prisma uit elkaar gehaald in alle kleuren.') },
    { ld: 'mengen', titel: 'Licht mengen: steeds lichter', stap: true, punten: ['rood + groen = <b>geel</b>', 'groen + blauw = <b>cyaan</b>', 'rood + blauw = <b>magenta</b>', 'alle drie = <b>wit</b>'],
      beeld: b('mengen', 'Rood, groen en blauw licht overlappen op een scherm. In het midden is het wit.') },
    { ld: 'mengen', titel: 'Zo werkt een beeldscherm', stap: true, punten: ['Een scherm bestaat uit <b>pixels</b>.', 'In elke pixel: een <b>rood</b>, een <b>groen</b> en een <b>blauw</b> lampje.', 'Van een afstand zie je één kleur.'],
      beeld: b('scherm', 'Een vergroot stukje beeldscherm met rode, groene en blauwe lampjes in elke pixel.') },
    { ld: 'mengen', titel: 'Van dichtbij en van ver', stap: true, punten: ['Van dichtbij zie je rode en groene stippen.', 'Van ver zie je <b>geel</b>.'],
      beeld: b('scherm', 'Rode en groene stippen, van dichtbij en van ver weg.', 'ks-stippen') },
    { ld: 'mengen', bankvraag: 'bij2' },

    { ld: 'voorwerp', titel: 'Waarom is een tomaat rood?', stap: true, punten: ['Er valt wit licht op de tomaat.', 'Hij neemt groen en blauw <b>op</b>.', 'Hij kaatst <b>rood</b> terug naar je oog.', 'Wit kaatst alles terug. Zwart neemt bijna alles op.'],
      beeld: b('voorwerp', 'Wit licht valt op een tomaat. Alleen het rode licht kaatst terug naar het oog.') },
    { ld: 'voorwerp', titel: 'Alleen rood mag terug', stap: true, punten: ['Rode, groene en blauwe ballen vliegen naar een rode muur.', 'Alleen de <b>rode</b> komen terug.'],
      beeld: b('voorwerp', 'Rode, groene en blauwe ballen vliegen naar een rode muur. Alleen de rode komen terug.', 'ks-ballen') },
    { ld: 'voorwerp', titel: 'Een tomaat in groen licht', stap: true, punten: ['Er is geen rood licht om terug te kaatsen.', 'Het groene licht wordt opgenomen.', 'Je ziet de tomaat <b>zwart</b>.'],
      beeld: b('gekleurd', 'Een groene lamp schijnt op een rode tomaat. De tomaat lijkt zwart.') },
    { ld: 'voorwerp', bankvraag: 'bij4' },

    { ld: 'filter', titel: 'Een filter houdt licht tegen', stap: true, punten: ['Een rood filter laat <b>rood</b> door.', 'Groen en blauw houdt het <b>tegen</b>.', 'Het voegt dus geen kleur toe.'],
      beeld: b('filter', 'Wit licht valt op een rood filter. Alleen rood licht gaat erdoor.') },
    { ld: 'filter', titel: 'Net een zeef', stap: true, punten: ['Ballen in drie kleuren komen bij de zeef.', 'Alleen rood gaat erdoor.', 'Zet er een blauwe zeef achter: er komt <b>niets</b> meer door.'],
      beeld: b('filter', 'Ballen in drie kleuren komen bij een zeef. Alleen de rode gaan erdoor.', 'ks-zeef') },
    { ld: 'filter', bankvraag: 'bij5' },

    { ld: 'inkt', titel: 'Inkt mengen: steeds donkerder', stap: true, punten: ['Inkt werkt als een <b>filter</b> op wit papier.', 'cyaan + geel = <b>groen</b>', 'cyaan + magenta = <b>blauw</b>', 'magenta + geel = <b>rood</b>', 'alle drie: bijna <b>zwart</b>'],
      beeld: b('inkt', 'Cyaan, magenta en gele inkt overlappen op papier. In het midden is het bijna zwart.') },
    { ld: 'inkt', titel: 'Elke laag haalt licht weg', stap: true, punten: ['Zonder inkt kaatst alles terug: <b>wit</b>.', 'Eén laag haalt één kleur licht weg.', 'Twee lagen halen twee kleuren weg.'],
      beeld: b('inkt', 'Licht valt op papier zonder inkt, met één laag en met twee lagen inkt.', 'ks-lagen') },
    { ld: 'inkt', bankvraag: 'bij8' },

    { ld: 'lampen', titel: 'Elke lamp heeft een eigen spectrum', stap: true, punten: ['<b>Gloeilamp</b>: alle kleuren, vooral veel rood.', '<b>Witte led</b>: een blauwe piek en een brede bult bij geel.', '<b>Natriumlamp</b>: bijna alleen oranjegeel.'],
      beeld: b('lampen', 'De spectra van verschillende lampen.') },
    { ld: 'lampen', bankvraag: 'ks15' },

    { ld: 'soorten', titel: 'Licht dat je niet ziet', stap: true, punten: ['Van kort naar lang:', 'gamma, röntgen, <b>ultraviolet</b>,', '<b>zichtbaar licht</b>,', '<b>infrarood</b>, microgolven, radio'],
      beeld: b('soorten', 'Het elektromagnetisch spectrum, met een klein stukje zichtbaar licht.') },
    { ld: 'soorten', titel: 'Eén toets op een piano', stap: true, punten: ['De piano is het hele spectrum.', 'Zichtbaar licht is maar een <b>klein stukje</b>.'],
      beeld: b('soorten', 'Een piano met veel toetsen. Eén toets is gekleurd.', 'ks-piano') },
    { ld: 'soorten', titel: 'Korte golven dragen meer energie', stap: true, punten: ['<b>Ultraviolet</b> kan je huid verbranden.', '<b>Röntgen</b> en <b>gamma</b> kunnen cellen beschadigen.', '<b>Radiogolven</b> hebben heel weinig energie per pakketje.'],
      beeld: b('energie', 'Golven met een korte en een lange golflengte. De korte golf heeft meer energie per pakketje.') },
    { ld: 'soorten', bankvraag: 'ks17' }
  ]
});
})();
