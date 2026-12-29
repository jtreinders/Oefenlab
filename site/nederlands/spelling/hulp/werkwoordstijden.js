/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, tijdlijn } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'voltooid-deelwoord.html?tab=uitleg', tekst: 'Voltooid deelwoord', waarom: 'Daar leer je hoe je een voltooid deelwoord maakt.' }],
    snap: P('Zie de afkorting als een postcode. Elke letter geeft antwoord op één vraag. Letter 1: is het <b>klaar</b>? (v = voltooid, o = nog niet.) Letter 2: is het nu of <b>vroeger</b>? (t of v.) Soms een extra t: komt het nog? De laatste t betekent gewoon <i>tijd</i>.', 'Je hoeft de acht namen dus niet te leren. Je bouwt ze zelf.')
      + anim('nl-wt-code', 'De afkorting wordt letter voor letter opgebouwd.', [
        ['Ik had gegeten. Letter 1: klaar? Ja: v.', { ...Z(40, 'ik had*0 gegeten*2'), ...Z(105, 'a:v*2^voltooid b:…*g c:…*g', { m: 20 }), p: ['pop', 50, 184, { arm: 1 }], q: ['kop', 90, 184] }],
        ['Letter 2: had is verleden tijd. Dus v.', { ...Z(40, 'ik had*3 gegeten'), ...Z(105, 'a:v*2^voltooid b:v*3^verleden c:…*g', { m: 20 }), p: ['pop', 50, 184, { arm: 1 }], q: ['kop', 90, 184] }],
        ['Geen zullen. Dan nog de t van tijd: vvt.', { ...Z(40, 'ik had gegeten'), ...Z(105, 'a:v*2^voltooid b:v*3^verleden c:t*5^tijd', { m: 20 }), p: ['pop', 50, 184, { arm: 1 }], q: ['kop', 90, 184], v: ['vink', 290, 120] }]
      ])
  },
  'vb-was': {
    snap: P('Zet de tijden op een lijn. <i>Ik eet</i> is nu. <i>Ik at</i> is vroeger. <i>Ik had gegeten</i> is nóg eerder: het was al klaar voordat er iets anders gebeurde.', '<i>Ik had al gegeten toen Bo kwam.</i> Eerst eten, daarna Bo. Zo zie je waar de vvt voor is: het verleden van het verleden.')
      + anim('nl-wt-lijn', 'Eerst was het eten klaar, daarna kwam Bo.', [
        ['Bo kwam. Dat is vroeger: ovt.', { ...Z(35, 'Bo kwam*3'), ...tijdlijn(150, 290), b: ['pop', 200, 148, { k: 4 }] }],
        ['Daarvóór had ik al gegeten.', { ...Z(35, 'Bo kwam*3'), ...Z(75, 'ik had_gegeten*2'), ...tijdlijn(150, 290), b: ['pop', 200, 148, { k: 4 }], a: ['pop', 80, 148], c: ['pizza', 112, 150, { z: .8 }] }],
        ['Toen Bo kwam, was de pizza op: vvt.', { ...Z(35, 'Bo kwam*3'), ...Z(75, 'ik had_gegeten*2'), ...tijdlijn(150, 290), b: ['pop', 200, 148, { k: 4, boos: 1 }], a: ['pop', 80, 148], c: ['pizza', 112, 150, { z: .8, n: 0 }], p: ['pijl', 185, 105, { dx: -80, dy: 0 }] }]
      ])
  },
  ...geen({ 'vb-hebben': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-zal': 'Een vorm van zullen geeft de extra t; dat staat er al.', 'vb-zou': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-is': 'Geen voltooid deelwoord, dus een o; dat staat er al.', 'zo-doe-je-het': 'De vier stappen staan in beeld bij de uitleg bovenaan.', boom: 'De beslisboom is zelf al hulp in kleine stappen.' }),
  vervolg: [{ naar: 'soorten-werkwoorden.html?tab=uitleg', tekst: 'Soorten werkwoorden', waarom: 'Daar zie je wat hebben, zijn en worden in een zin doen.' }]
}
