/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'verleden-tijd-zwak.html?tab=uitleg', tekst: 'Verleden tijd: zwakke werkwoorden', waarom: 'Daar leer je de regel voor -de en -te.' }],
    snap: P('Doe alsof het een Nederlands werkwoord is. Vergelijk <i>timen</i> met <i>werken</i>. Ik werk, hij werk<b>t</b>. Ik time, hij time<b>t</b>.', 'De Engelse e van <i>time</i> ziet er vreemd uit, maar hij blijft altijd staan. Je plakt er alleen iets achter. Haal dus nooit de e weg voor de t.')
      + anim('nl-ew-time', 'Achter time komt een t, net als bij werkt.', [
        ['Ik werk. Ik time.', { ...Z(40, 'a:ik werk*3'), ...Z(85, 'b:ik time*2'), k: ['klok', 180, 185, { u: 0 }] }],
        ['Hij werkt: er komt een t achter.', { ...Z(40, 'a:hij werk*3 +t*4'), ...Z(85, 'b:hij time*2 …*g'), k: ['klok', 180, 185, { u: 4 }] }],
        ['Hij timet: precies zo. De e blijft staan.', { ...Z(40, 'a:hij werk*3 +t*4'), ...Z(85, 'b:hij time*2 +t2:t*4'), k: ['klok', 180, 185, { u: 8 }] }]
      ])
  },
  'vb-skatete': {
    snap: P('Doe je ogen dicht en <b>luister</b>. <i>Daten</i> eindigt als stam op een e: <i>date</i>. Maar je zegt <i>deet</i>. De laatste klank is een <b>t</b>.', 'Die t zit in ’t ex-fokschaap. Dus -te: <i>datete</i>. Het ziet er gek uit, maar het klopt: <i>date</i> + <i>te</i>.')
      + anim('nl-ew-oor', 'Je hoort de t van deet, dus komt er te achter date.', [
        ['Je ziet: date. De laatste letter is een e.', { ...Z(45, 'date*3 …*g'), h: ['hart', 230, 175], o: ['oor', 110, 180, { z: 1.4 }] }],
        ['Je hoort: deet. De laatste klank is een t.', { ...Z(45, 'date*3 …*g'), t: T(230, 160, '“deet”', { m: 22 }), o: ['oor', 110, 180, { z: 1.4 }], g: ['geluid', 148, 180] }],
        ['T zit in ’t ex-fokschaap. Dus date + te.', { ...Z(45, 'date*3 +…:te*4'), h: ['hart', 230, 175, { z: 1.3 }], o: ['oor', 110, 180, { z: 1.4 }], k: ['vink', 290, 160] }]
      ])
  },
  ...geen({ 'vb-updatet': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-downloadde': 'Het luisteren naar de laatste klank wordt uitgelegd bij skatete.', 'vb-geliket': 'Het luisteren naar de laatste klank wordt uitgelegd bij skatete.', 'vb-gegamed': 'Het luisteren naar de laatste klank wordt uitgelegd bij skatete.', 'zo-doe-je-het': 'De twee lastige punten, de e en de klank, staan bij de uitleg en bij skatete.' }),
  vervolg: [{ naar: 'werkwoordstijden.html?tab=uitleg', tekst: 'Werkwoordstijden', waarom: 'Daar zet je alle tijden naast elkaar.' }]
}
