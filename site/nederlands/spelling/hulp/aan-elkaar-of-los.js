/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Daar leer je wat een zelfstandig naamwoord is.' }],
    snap: P('Bij een samenstelling maak je van twee woorden één nieuw ding. Een appel en een taart zijn twee dingen. Een <b>appeltaart</b> is één ding. Dus schrijf je ook één woord.', 'Je hoort het ook. Zeg het hardop en klap mee op de klemtoon: APpeltaart. Eén harde klap, dus één woord.')
      + anim('nl-ae-taart', 'Een appel en een taart worden samen één appeltaart.', [
        ['Appel en taart: twee dingen, twee woorden.', { ...Z(45, 'appel*3 taart*2'), a: ['appel', 110, 180, { z: 1.3 }], b: ['taart', 250, 180, { z: 1.5 }] }],
        ['Ze komen bij elkaar.', { ...Z(45, 'appel*3 taart*2'), a: ['appel', 155, 180, { z: 1.3 }], b: ['taart', 215, 180, { z: 1.5 }] }],
        ['Eén ding, één klap, één woord: appeltaart.', { ...Z(45, 'appel*3 +taart*2'), a: ['appel', 180, 145, { z: .8 }], b: ['taart', 180, 182, { z: 1.8 }], g: ['geluid', 250, 170, { z: 1.3 }] }]
      ])
  },
  'vb-mooie': {
    snap: P('Eén spatie kan de betekenis veranderen. Een <b>hogeschool</b> is een soort school, waar je na de havo heen kunt. Een <b>hoge school</b> is een school met veel verdiepingen.', 'Luister maar. HOgeschool heeft één klemtoon. Bij HOge SCHOOL hoor je er twee.')
      + anim('nl-ae-hoog', 'Een hogeschool is een soort school, een hoge school is een school die hoog is.', [
        ['Hogeschool: een soort school. Eén klap.', { ...Z(45, 'hoge*3 +school*3'), a: ['school', 180, 182, { z: 1.4 }] }],
        ['Er komt een spatie tussen.', { ...Z(45, 'hoge*2 school*3'), a: ['school', 180, 182, { z: 1.4 }], b: ['pijl', 250, 180, { dx: 0, dy: -70 }] }],
        ['Hoge school: een school die hoog is. Twee klappen.', { ...Z(45, 'hoge*2 school*3'), c: ['kader', 180, 148, { b: 66, h: 68, k: 2 }], a: ['school', 180, 118, { z: 1.4 }], b: ['pijl', 250, 180, { dx: 0, dy: -108 }] }]
      ])
  },
  ...geen({ 'vb-tuinstoel': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-hiervoor': 'Een vaste regel voor er, hier, daar en waar; dat staat er al.', 'vb-zevenhonderd': 'Een vaste regel voor getallen; dat staat er al.', 'vb-kennismaken': 'Wat er in de zin met zo\'n werkwoord gebeurt, staat bij Zo doe je het.' }),
  'zo-doe-je-het': {
    meer: P('<i>Opruimen</i> is één woord. Toch zeg je: ik <b>ruim</b> mijn kamer <b>op</b>. Heet zo\'n werkwoord daarom scheidbaar? Precies. In de zin kan het uit elkaar gaan.', 'Zodra de twee delen weer <b>naast elkaar</b> staan, schrijf je ze aan elkaar: ik ga mijn kamer <b>opruimen</b>. Komt er <i>te</i> tussen, dan schrijf je alles los: <b>op te ruimen</b>.')
      + anim('nl-ae-op', 'Op en ruimen staan los in de zin en komen weer samen.', [
        ['Opruimen: één woord.', { ...Z(45, 'op*2 +ruim:ruimen*3'), d: ['doos', 180, 182, { z: 1.4 }], a: ['bal', 90, 182], b: ['boek', 270, 182] }],
        ['Ik ruim mijn kamer op: uit elkaar.', { ...Z(45, 'ik ruim*3 mijn_kamer op*2'), d: ['doos', 180, 182, { z: 1.4 }], a: ['bal', 120, 182], b: ['boek', 240, 182] }],
        ['Ik ga mijn kamer opruimen: weer één woord.', { ...Z(45, 'ik ga mijn_kamer op*2 +ruim:ruimen*3'), d: ['doos', 180, 182, { z: 1.4, dicht: 1 }] }]
      ])
  },
  vervolg: [{ naar: 'tussenletters.html?tab=uitleg', tekst: 'Tussenletters in samenstellingen', waarom: 'Schrijf je er een -s-, -e- of -en- tussen?' }, { naar: 'koppelteken.html?tab=uitleg', tekst: 'Koppelteken en weglatingsstreepje', waarom: 'Wanneer zet je een streepje in een woord?' }]
}
