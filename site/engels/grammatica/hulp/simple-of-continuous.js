/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`Denk aan een kalender en een foto.`, `De <b>kalender</b> laat zien wat steeds terugkomt: elke dinsdag zwemmen. Dat is de present simple: ${e('He swims.')}`, `De <b>foto</b> laat zien wat er op dit moment gebeurt. Dat is de present continuous: ${e('He is swimming.')}`)
      + anim('en-sc-kalender', 'Een kalender met kruisjes voor een gewoonte, en een foto voor wat nu gebeurt.', [
        ['Een kalender. Elke dinsdag hetzelfde: zwemmen.', { k: ['kader', 95, 105, { b: 150, h: 130, t: 'dinsdag' }], v1: ['vink', 55, 105], v2: ['vink', 95, 105], v3: ['vink', 135, 105], v4: ['vink', 55, 150], v5: ['vink', 95, 150] }],
        ['Dat komt steeds terug: he swims. Present simple.', { k: ['kader', 95, 105, { b: 150, h: 130, t: 'dinsdag' }], v1: ['vink', 55, 105], v2: ['vink', 95, 105], v3: ['vink', 135, 105], v4: ['vink', 55, 150], v5: ['vink', 95, 150], ...Z(188, 'he swim +s*2', { x: 95 }) }],
        ['Een foto van nu. Hij ligt in het water.', { k: ['kader', 95, 105, { b: 150, h: 130, t: 'dinsdag' }], v1: ['vink', 55, 105], v2: ['vink', 95, 105], v3: ['vink', 135, 105], v4: ['vink', 55, 150], v5: ['vink', 95, 150], ...Z(188, 'he swim +s*2', { x: 95 }), f: ['kader', 265, 105, { b: 150, h: 130, t: 'nu', k: '#fff' }], p: ['pop', 265, 150, { k: 2, arm: 1 }], w: ['kader', 265, 146, { b: 130, h: 34, k: 3 }] }],
        ['Nu bezig: he is swimming. Present continuous.', { k: ['kader', 95, 105, { b: 150, h: 130, t: 'dinsdag' }], v1: ['vink', 55, 105], v2: ['vink', 95, 105], v3: ['vink', 135, 105], v4: ['vink', 55, 150], v5: ['vink', 95, 150], ...Z(188, 'he swim +s*2', { x: 95 }), f: ['kader', 265, 105, { b: 150, h: 130, t: 'nu', k: '#fff' }], p: ['pop', 265, 150, { k: 2, arm: 1 }], w: ['kader', 265, 146, { b: 130, h: 34, k: 3 }], ...Z(188, 'n1:he n2:is*1 n3:swimm +n4:ing*1', { x: 265 }) }]
      ], { hoog: 212 }),
    voorkennis: [{ naar: 'present-simple-s.html?tab=uitleg', tekst: 'Present simple: he, she, it + s', waarom: 'Daar oefen je de eerste vorm.' }, { naar: 'present-continuous.html?tab=uitleg', tekst: 'Present continuous: am/is/are + -ing', waarom: 'Daar oefen je de tweede vorm.' }]
  },
  ...geen({ 'vb-every': 'Het signaalwoord wijst duidelijk de weg.', 'vb-now': 'Het signaalwoord wijst duidelijk de weg.', 'vb-never': 'Never wordt al genoemd als gewoonte: iets wat nul keer gebeurt, blijft een gewoonte.' }),
  'zo-doe-je-het': {
    snap: P(`Geen signaalwoord in de zin? Doe dan de test met <i>nu</i>. Kun je zeggen: <i>kijk, op dit moment</i>? Dan is het bezig.`, `${e('My uncle drives a bus.')} Dat is zijn werk, ook als hij nu op de bank zit. ${e('Look, he is driving a bus!')} Je ziet hem nu achter het stuur.`)
      + anim('en-sc-buschauffeur', 'Een buschauffeur thuis en een buschauffeur achter het stuur.', [
        ['Mijn oom zit thuis. Toch klopt: he drives a bus.', { ...Z(35, 'he drive +s*2 a_bus'), h: ['huis', 90, 180, { z: 1.6 }], p: ['pop', 170, 182, { k: 3 }] }],
        ['Het is zijn werk. Hij doet het steeds weer.', { ...Z(35, 'he drive +s*2 a_bus'), h: ['huis', 90, 180, { z: 1.6 }], p: ['pop', 170, 182, { k: 3 }], b: ['bus', 270, 180, { z: 1.4 }] }],
        ['Nu zie je hem rijden: he is driving a bus.', { ...Z(35, 'he is*1 drive:driv +ing*1 a_bus'), b: ['bus', 120, 180, { z: 1.7 }], v: ['lijn', 14, 182, { dx: 332, dy: 0 }] }],
        ['Op dit moment dus. Present continuous.', { ...Z(35, 'he is*1 drive:driv +ing*1 a_bus'), b: ['bus', 260, 180, { z: 1.7 }], v: ['lijn', 14, 182, { dx: 332, dy: 0 }] }]
      ]),
    meer: P(`Sommige werkwoorden krijgen bijna nooit ${e('-ing')}, ook niet als het nu zo is. Dat zijn werkwoorden voor denken, voelen en hebben: ${e('know, like, want, need')}.`, `Je zegt dus ${e('I want a drink')} en niet <i>I am wanting</i>. Zo'n gevoel is geen handeling waar je mee bezig bent. Het is er gewoon.`)
      + anim('en-sc-gevoel', 'Een handeling krijgt ing, een gevoel niet.', [
        ['Een handeling kun je zien: she is drinking.', { ...Z(40, 'she is*1 drink +ing*1'), p: ['pop', 150, 182, { k: 6, wijst: 1 }], g: ['glas', 190, 165, { k: 3 }] }],
        ['Een gevoel zit vanbinnen. Je ziet geen handeling.', { p: ['pop', 150, 182, { k: 6 }], h: ['hart', 215, 150, { tril: 2 }], ...Z(40, 'she want +s*2 a_drink') }],
        ['Daarom geen -ing: she wants a drink.', { p: ['pop', 150, 182, { k: 6 }], h: ['hart', 215, 150, { tril: 2 }], ...Z(40, 'she want +s*2 a_drink'), k: ['vink', 285, 150] }]
      ])
  },
  vervolg: [{ naar: 'past-simple-regelmatig.html?tab=uitleg', tekst: 'Past simple: regelmatig', waarom: 'Na nu en altijd komt vroeger aan de beurt.' }]
}
