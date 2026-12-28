/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Leer sterke werkwoorden als een liedje van drie woorden: ${e('singen, sang, gesungen')}. Je hoort de klinker verspringen: i, a, u.`, `Het Nederlands heeft zulke liedjes ook: <i>zingen, zong, gezongen</i>. Ken je één Duits rijtje, dan ken je vaak ook de buren: ${e('trinken, finden, springen')}.`)
      + anim('de-sv-lied', 'De klinker verspringt: i, a, u.', [
        ['Het hele werkwoord heeft een i.', { ...Z(45, 's +k:i*3 +ng +u:en'), m: ['mond', 150, 178, { z: 1.4, open: .3 }], g: ['geluid', 200, 178] }],
        ['Vroeger: een a. En er staat niets achter.', { ...Z(45, 's +k:a*2 +ng'), m: ['mond', 150, 178, { z: 1.4, open: 1 }], g: ['geluid', 200, 178] }],
        ['Voltooid: een u, met ge- en -en.', { ...Z(45, 'ge +s +k:u*4 +ng +u:en'), m: ['mond', 150, 178, { z: 1.4, open: .6 }], g: ['geluid', 200, 178] }]
      ])
  },
  'vb-fuhr': {
    snap: P(`Bij regelmatige werkwoorden plak je er -te achter. Bij sterke werkwoorden verandert het woord van binnen. Dan is er geen -te meer nodig.`, `Daarom is ${e('er fuhr')} al klaar. Zet er ook geen t achter, zoals bij ${e('er fährt')}. In het Nederlands zeg je ook <i>hij voer</i> en niet <i>hij voert</i>.`)
      + anim('de-sv-binnen', 'Regelmatig verandert achteraan, sterk verandert van binnen.', [
        ['Regelmatig: er komt -te achter.', { ...Z(45, 'er mach +te*2'), a: ['fiets', 180, 182, { z: 1.2 }] }],
        ['Sterk: de klinker verandert van binnen.', { ...Z(45, 'er mach +te*2'), ...Z(95, 'e2:er f +k:u*3 +hr'), a: ['auto', 180, 182, { z: 1.2 }] }],
        ['Er komt niets achter: er fuhr.', { ...Z(95, 'e2:er f +k:u*3 +hr +leeg:…*g'), a: ['auto', 280, 182, { z: 1.2 }] }]
      ])
  },
  'vb-getrunken': {
    snap: P(`Kijk eerst of er een hulpje in de zin staat: ${e('habe, hat, bin, ist')}. Staat er een hulpje, dan komt de derde vorm achteraan. Staat er geen hulpje, dan heb je de tweede vorm nodig.`, `Het hulpje en de derde vorm horen altijd bij elkaar, net als een slot en een sleutel.`)
      + anim('de-sv-hulpje', 'Met een hulpje komt de derde vorm, zonder hulpje de tweede.', [
        ['Geen hulpje in de zin: tweede vorm.', { ...Z(45, 'er trank*2 Tee:Tee'), k: ['kop', 180, 180, { z: 1.4 }] }],
        ['Er staat een hulpje: hat.', { ...Z(45, 'er hat*3 Tee:Tee …*g'), s: ['sleutel', 180, 180, { z: 1.4 }] }],
        ['Dan komt de derde vorm achteraan.', { ...Z(45, 'er hat*3 Tee:Tee getrunken*3'), k: ['kop', 180, 180, { z: 1.4 }] }]
      ])
  },
  ...geen({ 'vb-gingen': 'De uitgangen staan bij Zo doe je het.' }),
  'zo-doe-je-het': {
    snap: P(`Verdeel de werkwoorden over laatjes. In het laatje <i>ei</i> liggen ${e('schreiben, bleiben')} en ${e('steigen')}. Ze doen allemaal hetzelfde: ie, ie. Leer dus per laatje, niet door elkaar.`, `Alleen ${e('gehen, kommen, stehen')} en ${e('tun')} passen in geen laatje. Die leer je los.`)
      + anim('de-sv-laatjes', 'Werkwoorden met hetzelfde patroon liggen in één laatje.', [
        ['schreiben: ei wordt ie.', { ...Z(45, 'schr +k:ei*3 +ben'), d: ['doos', 180, 182, { z: 1.5, t: 'ei' }] }],
        ['schrieb. En bleiben ligt in hetzelfde laatje.', { ...Z(45, 'schr +k:ie*2 +b'), ...Z(92, 'bl +k2:ei*3 +b2:ben'), d: ['doos', 180, 182, { z: 1.5, t: 'ei' }] }],
        ['Dus ook blieb. Zelfde laatje, zelfde wissel.', { ...Z(45, 'schr +k:ie*2 +b'), ...Z(92, 'bl +k2:ie*2 +b2:b'), d: ['doos', 180, 182, { z: 1.5, t: 'ei' }] }]
      ]),
    voorkennis: [{ naar: 'perfekt.html?tab=uitleg', tekst: 'Perfekt', waarom: 'Daar leer je wanneer je haben of sein gebruikt.' }]
  },
  vervolg: [{ naar: 'praeteritum-regelmatig.html?tab=uitleg', tekst: 'Verleden tijd: regelmatig', waarom: 'Vergelijk de sterke werkwoorden met wohnte en arbeitete.' }]
};
