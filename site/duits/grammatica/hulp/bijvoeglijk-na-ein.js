/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Eén woord moet laten zien of het der of das is. Bij ${e('der kleine Hund')} doet het lidwoord dat. ${e('Ein')} doet het niet. Dan springt de r over naar het bijvoeglijk naamwoord: ${e('ein kleiner Hund')}.`, `De letter verdwijnt dus niet. Hij staat alleen op een andere plek.`)
      + anim('de-bn-sprong', 'De r springt van der naar kleiner.', [
        ['De r zit op het lidwoord.', { ...Z(60, 'lw:de +k:r*2 klein +e Hund:Hund'), h: ['hond', 180, 182] }],
        ['ein heeft geen plek voor de r.', { ...Z(60, 'lw:ein klein +e Hund:Hund'), ...Z(105, 'k:r*2', { x: 110 }), h: ['hond', 180, 182] }],
        ['Dus gaat de r achter klein staan.', { ...Z(60, 'lw:ein klein +e +k:r*2 Hund:Hund'), h: ['hond', 180, 182] }]
      ])
  },
  ...geen({ 'vb-grosser': 'Dit is precies wat de animatie hierboven laat zien.' }),
  'vb-neues': {
    snap: P(`Bij onzijdige woorden springt de s van ${e('das')}. Je hoort hem ook in ${e('es')}. ${e('Das neue Auto')} wordt ${e('ein neues Auto')}.`, `Onzijdig is in de Nominativ en de Akkusativ gelijk. Daarom maakt het hier niet uit of het onderwerp of lijdend voorwerp is.`)
      + anim('de-bn-das', 'De s van das springt naar neues.', [
        ['De s zit op das.', { ...Z(60, 'lw:da +k:s*4 neu +e Auto:Auto'), a: ['auto', 180, 182, { z: 1.4 }] }],
        ['Bij ein gaat de s achter neu staan.', { ...Z(60, 'lw:ein neu +e +k:s*4 Auto:Auto'), a: ['auto', 180, 182, { z: 1.4 }] }]
      ])
  },
  'vb-alten': {
    snap: P(`Heeft ${e('ein')} zelf al een uitgang, zoals ${e('einem')} of ${e('einen')}? Dan is het werk gedaan. Het bijvoeglijk naamwoord krijgt gewoon ${e('-en')}, net als na ${e('dem')} en ${e('den')}.`, `Alleen bij vrouwelijk ${e('eine')} blijft het -e: ${e('eine alte Tür')}.`)
      + anim('de-bn-klaar', 'Einem heeft al een m, dus komt er -en.', [
        ['einem: de m staat er al.', { ...Z(50, 'mit eine +k:m*2 alt Rad:Rad'), f: ['fiets', 180, 182, { z: 1.3 }] }],
        ['Dan is -en genoeg.', { ...Z(50, 'mit eine +k:m*2 alt +en*4 Rad:Rad'), f: ['fiets', 180, 182, { z: 1.3 }], v: ['vink', 260, 182] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`Kijk alleen naar het einde van ${e('ein, mein')} of ${e('kein')}. Is het kaal? Dan heb je -er of -es nodig. Staat er een e, bij een vrouwelijk woord? Dan -e. Staat er iets anders, of is het meervoud? Dan -en.`, `Let op ${e('unser')}: dat lijkt een uitgang te hebben, maar het woord is kaal.`)
      + anim('de-bn-einde', 'Kijk naar het einde van mein.', [
        ['mein: kaal. Hemd is das-woord: -es.', { ...Z(50, 'mein:mein*3 +uit:…*g blau +b:es*2 Ding:Hemd'), t: ['trui', 180, 182, { k: 3, z: 1.2 }] }],
        ['meine, vrouwelijk: -e.', { ...Z(50, 'mein:mein*3 +uit:e*3 blau +b:e*2 Ding:Jacke'), t: ['jas', 180, 182, { k: 3, z: 1.2 }] }],
        ['meinen: iets anders. Dan -en.', { ...Z(50, 'mein:mein*3 +uit:en*3 blau +b:en*2 Ding:Hut'), t: ['hoed', 180, 175, { k: 3, z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'mein-kein-naamvallen.html?tab=uitleg', tekst: 'Mein en kein in elke naamval', waarom: 'Je moet de uitgang van mein en kein herkennen.' }]
  },
  vervolg: [
    { naar: 'vergelijken.html?tab=uitleg', tekst: 'Vergelijken', waarom: 'Daar maak je van klein kleiner en am kleinsten.' }
  ]
};
