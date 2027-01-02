/* Presentatie Bruggen en constructies (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'constructielab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'constructies', vak: 'natuurkunde', titel: 'Bruggen en constructies', jaren: [3, 4], bank: 'constructies', toets: 'constructies',
  lab: ['../natuurkunde/constructielab/index.html?tab=oefen', 'Oefen bij Bruggen en constructies'],
  omschrijving: 'Trek en druk, een balk die doorbuigt, waarom driehoeken stevig zijn, gewapend beton, materialen en ontwerpen. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'trekdruk' }, { id: 'balk' }, { id: 'driehoek' }, { id: 'belasting' }, { id: 'materialen' }, { id: 'gewapend' }, { id: 'ontwerpen' }],
  dias: [
    { ld: 'trekdruk', titel: 'Trek en druk', stap: true, punten: ['<b>Trek</b>: uitrekken. Denk aan een kabel.', '<b>Druk</b>: indrukken. Denk aan een pilaar.', 'Zoek in de brug: waar is trek, waar is druk?'],
      beeld: b('br-trekdruk', 'Een tuibrug. De kabels worden uitgerekt, de pyloon wordt ingedrukt.') },
    { ld: 'trekdruk', titel: 'Voel het zelf', stap: true, punten: ['Hang aan een stang: <b>trek</b> in je armen.', 'Sta op je handen: <b>druk</b> in je armen.'],
      beeld: b('br-trekdruk', 'Een turner hangt aan een stang: trek in de armen.', 'br-turner') },
    { ld: 'trekdruk', titel: 'De tuibrug', stap: true, punten: ['Het dek hangt aan <b>kabels</b>: trek.', 'De <b>pyloon</b> wordt ingedrukt: druk.', 'Een kabel kan alleen trekken.'],
      beeld: b('br-tui', 'Een tuibrug met een pyloon en schuine kabels aan het dek.') },
    { ld: 'trekdruk', bankvraag: 'co03' },

    { ld: 'balk', titel: 'Een balk buigt door', stap: true, punten: ['De bovenkant wordt korter: <b>druk</b>.', 'De onderkant wordt langer: <b>trek</b>.', 'In het midden gebeurt bijna niets.'],
      beeld: b('br-balk', 'Een plank op twee steunen met een last buigt door. Boven druk, onder trek.') },
    { ld: 'balk', titel: 'Buig een spons', stap: true, punten: ['Teken streepjes op een spons.', 'Buig hem.', 'Boven komen de streepjes <b>dichter</b> bij elkaar, onder <b>verder</b> uit elkaar.'],
      beeld: b('br-balk', 'Een spons met rechte streepjes wordt gebogen. Boven komen de streepjes dichter bij elkaar.', 'br-spons') },
    { ld: 'balk', titel: 'Plat of op zijn kant?', stap: true, punten: ['Leg een liniaal over de tafelrand.', 'Plat buigt hij ver door.', 'Op zijn kant bijna niet.', '<b>2 keer zo hoog</b>: <b>8 keer</b> zo stijf.'],
      beeld: b('br-kant', 'Een liniaal steekt over de tafel. Plat buigt hij ver door, op zijn kant bijna niet.', 'br-liniaal') },
    { ld: 'balk', bankvraag: 'bij3' },

    { ld: 'driehoek', titel: 'Een vierkant zakt scheef', stap: true, punten: ['Vier latjes met één spijker in elke hoek.', 'Duw ertegen: het zakt <b>scheef</b>.', 'Geen latje wordt langer of korter.'],
      beeld: b('br-vierkant', 'Vier latjes met één spijker in elke hoek. Het vierkant zakt scheef.', 'br-vierkant') },
    { ld: 'driehoek', titel: 'Een driehoek is stevig', stap: true, punten: ['Zet er één schuin latje in: een <b>schoor</b>.', 'Nu zijn het <b>twee driehoeken</b>.', 'Het blijft recht staan.'],
      beeld: b('br-driehoek', 'Hetzelfde vierkant met een schuin latje erbij. Het blijft recht staan.', 'br-driehoek') },
    { ld: 'driehoek', titel: 'De vakwerkbrug', stap: true, punten: ['Een balk van <b>driehoeken</b>.', 'Bovenrand: <b>druk</b>. Onderrand: <b>trek</b>.', 'Veel lichter dan een dikke balk.'],
      beeld: b('br-vakwerk', 'Een vakwerkbrug met een vrachtwagen. De kleuren tonen trek en druk.') },
    { ld: 'driehoek', bankvraag: 'bij4' },

    { ld: 'belasting', titel: 'Hoe zwaar is de last?', tekst: 'Een vrachtwagen van 20 ton.', stap: true,
      som: [['20 ton = 20 000 kg', '', '1 ton is 1000 kg.'], ['F = 20 000 · 10', '', 'F = m · g'], ['F = 200 000 N = 200 kN', '', '1 kN is 1000 N.']] },
    { ld: 'belasting', titel: 'Waar staat de last?', stap: true, punten: ['In het <b>midden</b>: de grootste krachten.', '2 keer zo zwaar: alle krachten <b>2 keer</b> zo groot.'],
      beeld: b('br-vakwerk', 'Een vakwerkbrug met een last. De krachten in de staven staan erbij.') },
    { ld: 'belasting', bankvraag: 'co12' },

    { ld: 'materialen', titel: 'Het juiste materiaal', stap: true, tabel: { kop: ['', 'goed in', 'let op'], rijen: [['staal', 'trek en druk', 'roest'], ['beton', 'druk', 'scheurt bij trek'], ['baksteen', 'druk', 'zwaar'], ['hout', 'licht, isoleert', 'brandbaar']] } },
    { ld: 'materialen', titel: 'Knikken', stap: true, punten: ['Duw op een korte spaghettistengel: sterk.', 'Duw op een lange: hij buigt <b>opzij</b>.', 'Dat heet <b>knikken</b>.', 'Een steun halverwege helpt.'],
      beeld: b('br-materiaal', 'Een korte en een lange spaghettistengel worden van boven ingeduwd. De lange buigt opzij.', 'br-knik') },
    { ld: 'materialen', bankvraag: 'co15' },

    { ld: 'gewapend', titel: 'Beton en staal samen', stap: true, punten: ['Beton kan goed tegen <b>druk</b>, slecht tegen <b>trek</b>.', 'Een balk scheurt daarom <b>onderin</b>.', 'Leg daar <b>stalen staven</b>: gewapend beton.'],
      beeld: b('br-beton', 'Een betonnen balk met een last. Aan de onderkant ontstaat een scheur.') },
    { ld: 'gewapend', titel: 'Breek een krijtje', stap: true, punten: ['Hard induwen: het houdt.', 'Een beetje trekken: het <b>breekt</b>.', 'Met staal erin vangt het staal de trek op.'],
      beeld: b('br-beton', 'Een krijtje kun je hard induwen, maar met een klein beetje trek breekt het.', 'br-krijt') },
    { ld: 'gewapend', bankvraag: 'bij10' },

    { ld: 'ontwerpen', titel: 'Zo werkt een ontwerper', stap: true, genummerd: true, punten: ['Welke <b>lasten</b> komen erop?', 'Hoe groot is de <b>kracht</b> in elk onderdeel?', 'Welke <b>vorm</b> en welk <b>materiaal</b>?', 'Reken een ruime <b>veiligheidsmarge</b>.'],
      beeld: b('br-ontwerp', 'Een lift voor vier personen kan veel meer dragen dan nodig is.', 'br-marge') },
    { ld: 'ontwerpen', bankvraag: 'co24' }
  ]
});
})();
