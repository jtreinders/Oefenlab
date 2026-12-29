/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('en');

export default {
  wat: {
    snap: P(`In het Nederlands draai je het werkwoord om: <i>hij zwemt</i>, <i>zwemt hij?</i> In het Engels mag dat niet. Je roept een hulpje: ${e('do')}.`, `Dat hulpje gaat vooraan staan. De ${e('s')} van ${e('he swims')} springt mee naar het hulpje. Zo krijg je ${e('Does he swim?')} Er is maar één s, en die zit nu in ${e('does')}.`)
      + anim('en-do-hulpje', 'De s springt van swims naar do. Samen is dat does.', [
        ['Gewone zin: he swims. De s zit aan swim vast.', { ...Z(60, 'he swim +s*2'), p: ['pop', 180, 182, { k: 3, arm: 1 }] }],
        ['Voor een vraag komt er een hulpje vooraan: do.', { ...Z(60, 'do*1 he swim +s*2'), p: ['pop', 180, 182, { k: 3, arm: 1 }] }],
        ['De s springt naar het hulpje. Do wordt does.', { ...Z(60, 'do*1 +s:es*2 he swim'), p: ['pop', 180, 182, { k: 3, arm: 1 }] }],
        ['Swim is weer kaal: Does he swim?', { ...Z(60, 'do:Do*1 +s:es*2 he swim ?*t'), p: ['pop', 150, 182, { k: 3, arm: 1 }], v: ['vraag', 230, 176] }]
      ]),
    voorkennis: [{ naar: 'present-simple-s.html?tab=uitleg', tekst: 'Present simple: he, she, it + s', waarom: 'Daar leer je wanneer er een s achter het werkwoord komt.' }]
  },
  'vb-doesn-t': {
    snap: P(`Ook bij <i>niet</i> heb je het hulpje nodig. Het hulpje draagt twee dingen: de s en het woordje ${e('not')}.`, `${e('He drinks milk')} wordt eerst ${e('he does not drink milk')}. Kort is dat ${e("doesn't")}. De o van not valt weg en daar komt een komma in de lucht.`)
      + anim('en-do-niet', 'Does en not schuiven tegen elkaar. De o van not valt weg.', [
        ['He drinks milk. De s zit aan drink vast.', { ...Z(60, 'he drink +s*2 milk'), g: ['glas', 180, 180, { z: 1.5, v: .8 }] }],
        ['Het hulpje does komt erbij en neemt de s over.', { ...Z(60, 'he do*1 +s:es*2 n:not*3 drink milk'), g: ['glas', 180, 180, { z: 1.5, v: .8 }], k: ['kruis', 240, 176] }],
        ["Kort: does + not wordt doesn't.", { ...Z(60, "he do*1 +s:es*2 +n:n't*3 drink milk"), g: ['glas', 180, 180, { z: 1.5, v: .8 }], k: ['kruis', 240, 176] }]
      ])
  },
  ...geen({ 'vb-do': 'Eén duidelijke regel; het hulpje wordt bovenaan uitgelegd.', 'vb-does': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'zo-doe-je-het': {
    meer: P(`Dat hulpje zit eigenlijk altijd in de zin, maar je ziet het niet. Soms komt het toch tevoorschijn, als je iets extra sterk zegt: ${e('I do like it!')} Dat betekent: ik vind het <b>echt</b> lekker.`, `In korte antwoorden zie je het ook: ${e('Yes, I do.')} Het hulpje vervangt dan de hele rest van de zin.`)
      + anim('en-do-nadruk', 'Het hulpje do komt tevoorschijn als iemand nadruk legt.', [
        ['Iemand twijfelt: vind je die taart niet lekker?', { a: ['pop', 100, 182, { k: 4 }], b: ['pop', 220, 182, { k: 3 }], b1: ['ballon', 112, 138, { t: "You don't like it." }], t: ['taart', 285, 182] }],
        ['Jawel! Do komt tevoorschijn en maakt het sterker.', { a: ['pop', 100, 182, { k: 4 }], b: ['pop', 220, 182, { k: 3, arm: 1 }], b1: ['ballon', 208, 138, { t: 'I do like it!', naar: -1, k: 1 }], t: ['taart', 285, 182] }],
        ['Een kort antwoord kan ook. Do staat voor de hele zin.', { a: ['pop', 100, 182, { k: 4 }], b: ['pop', 220, 182, { k: 3 }], b1: ['ballon', 208, 138, { t: 'Yes, I do.', naar: -1, k: 1 }], t: ['taart', 285, 182] }]
      ])
  },
  vervolg: [{ naar: 'past-simple-onregelmatig.html?tab=uitleg', tekst: 'Past simple: onregelmatig', waarom: 'In de verleden tijd heet het hulpje did.' }]
}
