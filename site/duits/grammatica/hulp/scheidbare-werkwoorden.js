/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Denk aan een aanhanger achter een auto. In het woordenboek zitten ze vast: ${e('zumachen')} (dichtdoen). In een zin koppel je de aanhanger los en die blijft helemaal achteraan staan.`, `${e('Ich mache die Kiste zu.')} Precies zoals in het Nederlands: <i>ik doe de kist dicht</i>.`)
      + anim('de-sch-los', 'Zu komt los van machen en springt naar het einde van de zin.', [
        ['In het woordenboek zit alles vast: zumachen.', { ...Z(50, 'zu*2 +mach*3 +u:en*3'), d: ['doos', 180, 182, { z: 1.7 }] }],
        ['In de zin laat zu los.', { ...Z(50, 'ich zu*2 mach*3 +u:e*3 die_Kiste'), d: ['doos', 180, 182, { z: 1.7 }] }],
        ['Zu springt naar het einde: ich mache die Kiste zu.', { ...Z(50, 'ich mach*3 +u:e*3 die_Kiste zu*2'), d: ['doos', 180, 182, { z: 1.7, dicht: 1 }] }]
      ]),
    voorkennis: [{ naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde: werkwoord op plaats twee', waarom: 'Daar leer je dat het werkwoord op plaats twee staat.' }]
  },
  'vb-stehe': {
    snap: P(`Hoe lang de zin ook wordt, het voorvoegsel blijft achteraan. Je kunt er steeds meer tussen zetten.`, `${e('Ich räume auf.')} – ${e('Ich räume heute auf.')} – ${e('Ich räume heute mein Zimmer auf.')} Lees dus altijd tot het eind. Pas dan weet je welk werkwoord het is.`)
      + anim('de-sch-rek', 'De zin wordt langer en auf schuift steeds verder naar achteren.', [
        ['Een korte zin: ich räume auf.', { ...Z(50, 'ich räume*3 auf*2'), p: ['pop', 120, 182], d: ['doos', 230, 182] }],
        ['Er komt iets tussen. Auf schuift op.', { ...Z(50, 'ich räume*3 heute auf*2'), p: ['pop', 120, 182], d: ['doos', 230, 182] }],
        ['Nog meer ertussen. Auf blijft de laatste.', { ...Z(50, 'ich räume*3 heute mein_Zimmer auf*2'), p: ['pop', 120, 182, { arm: 1 }], d: ['doos', 230, 182], v: ['vink', 300, 175] }]
      ])
  },
  ...geen({ 'vb-ruft': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-fangt': 'De klinkerwissel hoort bij Sterke werkwoorden.', 'vb-kommst': 'De vraag werkt net als in het Nederlands; het voorvoegsel blijft achteraan.' }),
  'zo-doe-je-het': {
    snap: P(`Met een modaal werkwoord erbij hoeft er niets los. Het hele werkwoord gaat naar het einde en daar staan de twee delen weer naast elkaar.`, `${e('Ich mache die Kiste zu')}, maar ${e('ich muss die Kiste zumachen')}.`)
      + anim('de-sch-vast', 'Met muss erbij klikken zu en machen achteraan weer aan elkaar.', [
        ['Los: ich mache die Kiste zu.', { ...Z(50, 'ich mach*3 +u:e*3 die_Kiste zu*2'), d: ['doos', 180, 182, { z: 1.7 }] }],
        ['Muss komt erbij. Machen gaat naar het einde …', { ...Z(50, 'ich muss*1 die_Kiste zu*2 mach*3 +u:en*3'), d: ['doos', 180, 182, { z: 1.7 }] }],
        ['… en klikt weer vast aan zu: zumachen.', { ...Z(50, 'ich muss*1 die_Kiste zu*2 +mach*3 +u:en*3'), d: ['doos', 180, 182, { z: 1.7, dicht: 1 }] }]
      ]),
    meer: P(`Hoe weet je of een voorvoegsel loslaat? Luister naar de klemtoon. Ligt die op het voorvoegsel, dan kan het los: ${e('<b>ab</b>holen')}.`, `Voorvoegsels als ${e('be-, ver-, er-')} en ${e('ent-')} krijgen nooit de klemtoon en blijven vast: ${e('ich verkaufe das Auto')}. Net als <i>verkopen</i> in het Nederlands.`)
      + anim('de-sch-klemtoon', 'Ab met klemtoon laat los, ver zonder klemtoon blijft vast.', [
        ['abholen: je hoort ab het hardst.', { ...Z(50, 'ab*2 +holen'), g: ['geluid', 110, 130], o: ['oor', 180, 175, { z: 1.4 }] }],
        ['Dan kan ab los: ich hole dich ab.', { ...Z(50, 'ich holen:hole dich ab*2'), o: ['oor', 180, 175, { z: 1.4 }] }],
        ['verkaufen: ver hoor je zacht. Het blijft vast: ich verkaufe.', { ...Z(50, 'ich ab:ver*5 +holen:kaufe'), o: ['oor', 180, 175, { z: 1.4 }], s: ['sleutel', 290, 170] }]
      ])
  },
  vervolg: [
    { naar: 'perfekt.html?tab=uitleg', tekst: 'Perfekt: haben/sein + voltooid deelwoord', waarom: 'Daar komt er ook een deel van het werkwoord achteraan.' }
  ]
}
