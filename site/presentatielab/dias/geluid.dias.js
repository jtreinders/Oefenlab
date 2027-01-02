/* Presentatie Geluid (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'X') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
b = function (stap, alt, hulp) { return { lab: '../natuurkunde/geluidlab.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'geluid', vak: 'natuurkunde', titel: 'Geluid', jaren: [2, 3], bank: 'geluid', toets: 'geluid',
  lab: ['../natuurkunde/geluidlab.html?tab=oefen', 'Oefen bij Geluid'],
  omschrijving: 'Van trilling tot oor: toonhoogte, geluidssterkte, golflengte, echo, decibel, gehoorschade en antigeluid. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-gt']],
  leerdoelen: [{ id: 'trilling' }, { id: 'snelheid' }, { id: 'oor' }, { id: 'frequentie' }, { id: 'gehoor' }, { id: 'amplitude' }, { id: 'klankkleur' }, { id: 'trillingstijd' }, { id: 'oscilloscoop' }, { id: 'golflengte' }, { id: 'decibel' }, { id: 'schade' }, { id: 'antigeluid' }],
  dias: [
    { ld: 'trilling', titel: 'Geluid begint bij een trilling', stap: true, punten: ['Een <b>geluidsbron</b> trilt.', 'Voorbeelden: je stembanden, een snaar, een luidspreker.', 'Voel maar: leg je hand op je keel en neurie.'],
      beeld: b('bron', 'Een luidspreker trilt en brengt de lucht ervoor in beweging.') },
    { ld: 'trilling', titel: 'Geluid heeft een stof nodig', stap: true, punten: ['De trilling gaat door een <b>tussenstof</b>, zoals lucht.', 'De deeltjes trillen heen en weer.', 'In <b>vacuüm</b> hoor je niets.'],
      beeld: b('tussenstof', 'Luchtdeeltjes tussen een luidspreker en een oor. Ze trillen heen en weer.') },
    { ld: 'trilling', titel: 'Net een wave in een stadion', stap: true, punten: ['De golf gaat het hele stadion rond.', 'Iedereen blijft bij zijn <b>eigen stoel</b>.', 'Zo doen luchtdeeltjes het ook.'],
      beeld: b('tussenstof', 'Een wave in een stadion. De golf loopt van links naar rechts, de mensen blijven op hun plek.', 'ge-stadion') },
    { ld: 'trilling', bankvraag: 'ge02' },

    { ld: 'snelheid', titel: 'Snel, maar niet even snel', stap: true, tabel: { kop: ['stof', 'snelheid'], rijen: [['lucht', 'ongeveer 340 m/s'], ['water', 'ongeveer 1480 m/s'], ['ijzer', 'ongeveer 5100 m/s']] },
      beeld: b('snelheid', 'IJzer en lucht naast elkaar. Door het ijzer gaat de duw veel sneller.', 'ge-ijzer') },
    { ld: 'snelheid', titel: 'Rekenen met s = v · t', tekst: 'Je ziet de bliksem. Na 3 s hoor je de donder.', stap: true,
      som: [['s = v · t', '', 'De formule.'], ['s = 340 · 3', '', 'Vul in.'], ['s = 1020 m', '', 'Ongeveer 1 km.']] },
    { ld: 'snelheid', titel: 'Echo: heen en terug', stap: true, punten: ['Geluid kaatst terug tegen een muur.', 'De tijd geldt voor heen <b>én</b> terug.', 'Deel de afstand daarom door <b>2</b>.'],
      beeld: b('echo', 'Iemand roept naar een muur. Het geluid gaat heen en komt weer terug.') },
    { ld: 'snelheid', titel: 'Hoe ver staat de muur?', stap: true, punten: ['Heen en terug: 0,6 · 340 = <b>204 m</b>.', 'Alleen heen: 204 : 2 = <b>102 m</b>.', 'Zo werken ook een echolood en een vleermuis.'],
      beeld: b('echo', 'Geluid gaat naar een muur op 102 meter en weer terug. De hele weg is 204 meter.', 'ge-heenterug') },
    { ld: 'snelheid', bankvraag: 'ge34' },

    { ld: 'oor', titel: 'Je oor vangt de trilling op', stap: true, genummerd: true, punten: ['<b>Oorschelp</b>: vangt op.', '<b>Trommelvlies</b>: trilt mee.', '<b>Gehoorbeentjes</b>: geven door.', '<b>Slakkenhuis</b>: maakt een signaal.', '<b>Gehoorzenuw</b>: naar de hersenen.'],
      beeld: b('oor', 'Een doorsnede van het oor met de namen van de delen.') },
    { ld: 'oor', titel: 'In drie groepen', stap: true, punten: ['<b>Opvangen</b>: oorschelp en gehoorgang.', '<b>Doorgeven</b>: trommelvlies en gehoorbeentjes.', '<b>Vertalen</b>: slakkenhuis.'],
      beeld: b('oor', 'Het oor in drie groepen: opvangen, doorgeven en vertalen.', 'ge-groepen') },
    { ld: 'oor', bankvraag: 'ge30' },

    { ld: 'frequentie', titel: 'Hoog en laag', stap: true, punten: ['De <b>frequentie</b> is het aantal trillingen per seconde.', 'De eenheid is <b>hertz (Hz)</b>.', 'Hogere frequentie: <b>hogere toon</b>.'],
      beeld: b('frequentie', 'Een lage en een hoge toon op een oscilloscoop. De hoge toon heeft meer trillingen in dezelfde tijd.') },
    { ld: 'frequentie', bankvraag: 'bij2' },

    { ld: 'gehoor', titel: 'Wat kun jij horen?', stap: true, punten: ['Een jong mens: ongeveer <b>20 Hz tot 20 000 Hz</b>.', 'Ouder? Dan hoor je hoge tonen minder goed.', 'Een hond hoort ook hogere tonen.'] },
    { ld: 'gehoor', bankvraag: 'bij7' },

    { ld: 'amplitude', titel: 'Hard en zacht', stap: true, punten: ['De <b>amplitude</b> is de grootste uitwijking.', 'Meet vanaf de <b>middenlijn</b>.', 'Grotere amplitude: <b>harder</b> geluid.'],
      beeld: b('amplitude', 'Een hard en een zacht geluid op een oscilloscoop. Het harde geluid heeft een grotere uitwijking.') },
    { ld: 'amplitude', titel: 'Harder of hoger?', stap: true, punten: ['Golf wordt hoger op het scherm: <b>harder</b>.', 'Golven komen dichter op elkaar: <b>hogere toon</b>.'],
      beeld: b('amplitude', 'Een golf op een scherm. Eerst slaat hij verder uit, daarna komen de golven dichter op elkaar.', 'ge-knop') },
    { ld: 'amplitude', bankvraag: 'ge10' },

    { ld: 'klankkleur', titel: 'Fluit of viool?', stap: true, punten: ['Zelfde toon, even hard, toch een ander geluid.', 'De <b>vorm</b> van de golf is anders: de <b>klankkleur</b>.', 'Een <b>sinus</b> is een zuivere toon.'],
      figuur: { viewBox: '0 0 400 250', alt: 'Twee golven met dezelfde frequentie. Boven een gladde sinus, onder een hoekige blokgolf.', svg: '<text x="10" y="24">sinus</text><path class="lijn dik" d="M10 75 C 30 15 60 15 80 75 S 130 135 150 75 S 200 15 220 75 S 270 135 290 75 S 340 15 360 75"/><text x="10" y="148">blokgolf</text><path class="lijn dik" d="M10 200 V165 H80 V235 H150 V165 H220 V235 H290 V165 H360 V200"/>' } },
    { ld: 'klankkleur', bankvraag: 'ge13' },

    { ld: 'trillingstijd', titel: 'De trillingstijd', stap: true, punten: ['<b>T</b> is de tijd van één trilling.', '<b>f = 1 : T</b>, met T in <b>seconden</b>.', '1 ms = 0,001 s'],
      beeld: b('trillingstijd', 'Een golf op een oscilloscoop. Eén trilling is aangegeven met een pijl.') },
    { ld: 'trillingstijd', titel: 'Rekenen met de trillingstijd', tekst: 'Eén trilling duurt 5 ms. Bereken de frequentie.', stap: true,
      som: [['5 ms = 0,005 s', '', 'Eerst naar seconden.'], ['f = 1 : 0,005', '', 'Vul in.'], ['f = 200 Hz', '', '200 trillingen per seconde.']] },
    { ld: 'trillingstijd', bankvraag: 'ge17' },

    { ld: 'oscilloscoop', titel: 'Aflezen in drie stappen', stap: true, genummerd: true, punten: ['Tel de <b>hokjes</b> van één trilling: 5.', 'Keer de <b>tijdbasis</b>: 5 · 10 ms = 50 ms = 0,05 s.', 'f = 1 : 0,05 = <b>20 Hz</b>.'],
      beeld: b('trillingstijd', 'Eén trilling is 5 hokjes van 10 milliseconde. Dat is 0,05 seconde, dus 20 hertz.', 'ge-hokjes') },
    { ld: 'oscilloscoop', bankvraag: 'bij11' },

    { ld: 'golflengte', titel: 'De golflengte', stap: true, punten: ['De <b>golflengte λ</b> is de lengte van één golf.', '<b>λ = v : f</b>', 'Hogere toon: kortere golf.'], tekst: 'Een toon van 85 Hz in lucht.',
      som: [['λ = 340 : 85', '', 'Vul in.'], ['λ = 4 m', '', 'Langer dan een auto.']] },
    { ld: 'golflengte', bankvraag: 'ge24' },

    { ld: 'decibel', titel: 'Decibel', stap: true, punten: ['Geluidssterkte meet je in <b>decibel (dB)</b>.', '<b>0 dB</b>: gehoordrempel.', 'Vanaf <b>80 dB</b>: kans op gehoorschade.', '<b>140 dB</b>: pijngrens.'],
      beeld: b('decibel', 'Een schaal in decibel, van de gehoordrempel tot de pijngrens.') },
    { ld: 'decibel', titel: 'Twee keer zoveel lawaai', stap: true, punten: ['Eén stofzuiger: 70 dB.', 'Twee stofzuigers: <b>73 dB</b>. Dus geen 140 dB.', 'Vier stofzuigers: <b>76 dB</b>.', 'Twee keer zoveel bronnen: <b>3 dB erbij</b>.'],
      beeld: b('decibel', 'Eén, twee en vier stofzuigers. De meter gaat van 70 naar 73 naar 76 decibel.', 'ge-verdubbel') },
    { ld: 'decibel', bankvraag: 'ge40' },

    { ld: 'schade', titel: 'Gehoorschade', stap: true, punten: ['In je slakkenhuis zitten <b>haarcellen</b>.', 'Hard geluid beschadigt ze.', 'Ze groeien <b>niet</b> terug.', 'Het hangt af van hoe <b>hard</b> en hoe <b>lang</b>.'] },
    { ld: 'schade', titel: 'Lawaai aanpakken', stap: true, punten: ['Bij de <b>bron</b>: stiller asfalt.', '<b>Onderweg</b>: een geluidsscherm.', 'Bij de <b>ontvanger</b>: dubbel glas, oordoppen.'],
      beeld: b('hinder', 'Een auto, een geluidsscherm en een huis: bron, tussenstof en ontvanger.') },
    { ld: 'schade', bankvraag: 'bij14' },

    { ld: 'antigeluid', titel: 'Antigeluid', stap: true, punten: ['Een microfoon meet het lawaai.', 'De koptelefoon maakt de <b>omgekeerde</b> golf.', 'Top en dal heffen elkaar op: bijna <b>stil</b>.'],
      beeld: b('antigeluid', 'Het lawaai, het antigeluid en de som van die twee: bijna een vlakke lijn.') },
    { ld: 'antigeluid', titel: 'Kuil en berg', stap: true, punten: ['Een berg zand past precies in een kuil.', 'Samen wordt het <b>vlak</b>.', 'Komt de berg te laat, dan past het niet.'],
      beeld: { lab: '../natuurkunde/geluidlab.html', stap: 'antigeluid', hulp: 'ge-kuil', t: .45, alt: 'Een kuil en een berg zand van dezelfde grootte. Samen worden ze vlak.' } },
    { ld: 'antigeluid', bankvraag: 'ge59' }
  ]
});
})();
