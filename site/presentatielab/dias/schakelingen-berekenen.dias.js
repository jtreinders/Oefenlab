/* Presentatie Schakelingen berekenen (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'schakelingen-berekenen') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'schakelingen-berekenen', vak: 'natuurkunde', titel: 'Schakelingen berekenen', jaren: [3, 4], bank: 'schakelingen-berekenen', toets: 'schakelingen-berekenen',
  lab: ['../natuurkunde/schakelingen-berekenen/index.html?tab=oefen', 'Oefen bij Schakelingen berekenen'],
  omschrijving: 'Rekenen met U = I · R, aan serie-, parallel- en gemengde schakelingen, de weerstand van een draad en de capaciteit van een batterij. Met de bewegende beelden uit het lab.',
  niveaus: [['gt', 'vmbo gl/tl', 'vmbo-kgt'], ['hv', 'havo', 'havo']],
  leerdoelen: [{ id: 'ohm' }, { id: 'serie' }, { id: 'parallel' }, { id: 'gemengd' }, { id: 'draad' }, { id: 'batterij' }],
  dias: [
    { ld: 'ohm', titel: 'Spanning, stroom en weerstand', stap: true, punten: ['<b>Spanning U</b> in volt (V): hoe hard de batterij duwt.', '<b>Stroomsterkte I</b> in ampère (A): hoeveel lading er per seconde langskomt.', '<b>Weerstand R</b> in ohm (Ω): houdt de stroom tegen.'],
      beeld: b('ohm', 'Een kring met een batterij en een weerstand van 20 ohm. De stroom is 0,3 ampère.') },
    { ld: 'ohm', titel: 'Drinken door een rietje', stap: true, punten: ['Harder zuigen: <b>meer stroom</b>. Dat is meer spanning.', 'Rietje dichtknijpen: <b>minder stroom</b>. Dat is meer weerstand.'],
      beeld: b('ohm', 'Een rietje waar vloeistof door stroomt. Als je het dichtknijpt, stroomt er minder door.', 'sr-rietje') },
    { ld: 'ohm', titel: 'U = I · R', stap: true, tekst: 'Een lampje van 20 Ω krijgt 0,3 A. Hoe groot is de spanning?', som: [['U = I · R', '', 'de formule'], ['U = 0,3 · 20 = 6 V', '', 'invullen en uitrekenen']], na: 'Zoek je R? Dan R = U : I. Zoek je I? Dan I = U : R.' },
    { ld: 'ohm', bankvraag: 'sk02' },
    { ld: 'ohm', bankvraag: 'sk05' },

    { ld: 'serie', titel: 'Serie: één weg', stap: true, punten: ['Alles staat <b>achter elkaar</b>.', 'De stroom is <b>overal even groot</b>.', 'De spanning wordt <b>verdeeld</b>.'],
      beeld: b('serie-stroom', 'Twee weerstanden achter elkaar in één kring. De stroom is overal gelijk.') },
    { ld: 'serie', titel: 'Zo reken je een serieschakeling uit', stap: true, tekst: '4 Ω en 8 Ω in serie op 6 V.', som: [['4 + 8 = 12 Ω', '', 'Eerst de weerstanden optellen.'], ['6 : 12 = 0,5 A', '', 'Dan de stroom.'], ['0,5 · 4 = 2 V', '', 'Dan de spanning per weerstand.']],
      beeld: b('serie-rekenen', 'Een serieschakeling van 4 en 8 ohm op 6 volt. Eerst optellen, dan de stroom, dan de spanningen.', 'sr-volgorde') },
    { ld: 'serie', bankvraag: 'sk08' },

    { ld: 'parallel', titel: 'Parallel: meer wegen', stap: true, punten: ['Elke tak zit <b>direct</b> aan de batterij.', 'Over elke tak staat dus de <b>hele spanning</b>.', 'Reken elke tak apart uit.'],
      beeld: b('parallel-spanning', 'Twee weerstanden naast elkaar. Over allebei staat 12 volt.') },
    { ld: 'parallel', titel: 'De stroom splitst', stap: true, punten: ['Bij een <b>knooppunt</b> splitst de stroom.', 'Daarna komt hij weer samen.', 'Totale stroom = alle takken <b>opgeteld</b>.', 'Net als auto’s op een weg die splitst.'],
      beeld: b('parallel-stroom', 'Auto’s op een weg die splitst en weer samenkomt.', 'schakeling-wegen') },
    { ld: 'parallel', titel: 'Zo reken je een parallelschakeling uit', stap: true, tekst: '20 Ω en 30 Ω parallel op 12 V.', som: [['12 : 20 = 0,6 A', '', 'stroom door tak 1'], ['12 : 30 = 0,4 A', '', 'stroom door tak 2'], ['0,6 + 0,4 = 1,0 A', '', 'totale stroom'], ['12 : 1,0 = 12 Ω', '', 'weerstand van het geheel']],
      beeld: b('parallel-stroom', 'Twee weerstanden van 20 en 30 ohm naast elkaar op 12 volt. De batterij levert 1 ampère.') },
    { ld: 'parallel', titel: 'Een extra weg', stap: true, punten: ['Zet er een weerstand <b>parallel</b> bij.', 'Er is dan een extra weg voor de stroom.', 'De totale weerstand wordt <b>kleiner</b>.'],
      beeld: b('parallel-formule', 'Eén weg laat een beetje stroom door. Twee wegen samen laten meer door.', 'sr-makkelijk') },
    { ld: 'parallel', bankvraag: 'sk12' },

    { ld: 'gemengd', titel: 'Een gemengde schakeling', stap: true, genummerd: true, punten: ['Zoek het <b>parallelle blokje</b>.', 'Vervang het door één weerstand.', 'Nu is het een gewone <b>serieschakeling</b>.'],
      beeld: b('gemengd', 'Het blokje met 20 en 30 ohm parallel gaat in een doosje van 12 ohm. Dan blijft een gewone serieschakeling over.', 'sr-doosje') },
    { ld: 'gemengd', titel: 'Hoe verdeelt de stroom zich?', stap: true, punten: ['Door 8 Ω gaat de hele stroom: 0,60 A.', 'Bij het blokje splitst hij.', 'De <b>kleinste weerstand</b> krijgt de meeste stroom.'],
      beeld: b('gemengd', 'Er komt 0,60 ampère bij het blokje aan. Die splitst in 0,36 en 0,24 ampère.', 'sr-splits') },
    { ld: 'gemengd', bankvraag: 'sk17' },

    { ld: 'draad', titel: 'De weerstand van een draad', stap: true, punten: ['Een <b>lange</b> draad heeft meer weerstand.', 'Een <b>dikke</b> draad heeft minder weerstand.', 'Ook de stof telt: koper geleidt heel goed.'],
      beeld: b('draad', 'Mensen in een gang. Door een lange, smalle gang kom je moeilijk, door een brede gang makkelijk.', 'sr-gang') },
    { ld: 'draad', titel: 'Rekenen aan een draad', stap: true, tekst: 'Koperdraad: 100 m lang, doorsnede 1,7 mm². De soortelijke weerstand ρ van koper is 0,017 Ω·mm²/m.', som: [['R = ρ · l : A', '', 'l = lengte in m, A = doorsnede in mm²'], ['R = 0,017 · 100 : 1,7 = 1 Ω', '', 'invullen en uitrekenen']] },
    { ld: 'draad', bankvraag: 'sk25' },

    { ld: 'batterij', titel: 'Hoe lang doet een batterij het?', stap: true, punten: ['De <b>capaciteit C</b> zegt hoeveel lading erin zit.', '<b>C = I · t</b>, met C in mAh, I in mA en t in uur.', '2000 mAh bij 100 mA: 2000 : 100 = <b>20 uur</b>.'],
      beeld: b('lading', 'Een batterij van 2000 milliampère-uur en een lamp. De batterij loopt langzaam leeg.') },
    { ld: 'batterij', titel: 'Denk aan een spaarpot', stap: true, punten: ['Er zit € 20 in. Elk uur gaat er € 4 uit.', '20 : 4 = 5 uur, dan is hij leeg.', 'Een grotere stroom maakt de batterij <b>sneller leeg</b>.'],
      beeld: b('lading', 'Een spaarpot met 20 euro. Elk uur gaat er 4 euro uit. Na 5 uur is hij leeg.', 'sr-spaarpot') },
    { ld: 'batterij', bankvraag: 'sk26' }
  ]
});
})();
