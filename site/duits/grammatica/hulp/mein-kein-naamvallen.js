/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Je kent ${e('ein, eine, einen, einem, einer')}. Zet er een letter voor en je hebt een heel nieuw rijtje: ${e('mein, meine, meinen')}. Of ${e('kein, keine, keinen')}. De uitgang blijft hetzelfde.`, `Bij ${e('unser')} en ${e('ihr')} hoor je <i>ein</i> niet meer, maar de uitgangen zijn nog steeds dezelfde.`)
      + anim('de-mk-letter', 'Voor einen komt een letter: meinen, keinen.', [
        ['einen: dat ken je al.', { ...Z(50, 'v:…*g +ein +uit:en*2 Hund:Hund'), h: ['hond', 180, 182, { z: 1.3 }] }],
        ['Zet er een m voor: meinen.', { ...Z(50, 'v:m*3 +ein +uit:en*2 Hund:Hund'), h: ['hond', 180, 182, { z: 1.3 }], q: ['hart', 260, 175] }],
        ['Of een k: keinen. De uitgang blijft.', { ...Z(50, 'v:k*6 +ein +uit:en*2 Hund:Hund'), h: ['hond', 180, 182, { z: 1.3 }], q: ['kruis', 260, 175] }]
      ])
  },
  'vb-mein': {
    snap: P(`Er zijn drie lege plekken in het hele schema: mannelijk als onderwerp, en onzijdig als onderwerp of lijdend voorwerp. Daar staat het kale woord: ${e('mein')}.`, `Leer alleen die drie plekken. Overal elders moet er iets achter.`)
      + anim('de-mk-leeg', 'Op drie plekken komt er niets achter mein.', [
        ['Mannelijk, onderwerp: leeg.', { ...Z(45, 'mein*4 Hund:Hund bellt'), h: ['hond', 180, 182, { z: 1.4 }] }],
        ['Onzijdig, onderwerp: leeg.', { ...Z(45, 'mein*4 Auto:Auto fährt'), h: ['auto', 180, 182, { z: 1.4 }] }],
        ['Onzijdig, lijdend voorwerp: ook leeg.', { ...Z(45, 'ich wasche mein*4 Auto:Auto'), h: ['auto', 200, 182, { z: 1.4 }], p: ['pop', 110, 182, { wijst: 1 }] }],
        ['Maar mannelijk als lijdend voorwerp: -en.', { ...Z(45, 'ich wasche mein*2 +en*2 Hund:Hund'), h: ['hond', 200, 182, { z: 1.4 }], p: ['pop', 110, 182, { wijst: 1 }] }]
      ])
  },
  ...geen({ 'vb-keinen': 'De animatie hierboven laat de -en al zien.' }),
  'vb-seiner': {
    snap: P(`Hier spelen twee mensen mee. De eigenaar kiest het begin: hij, dus ${e('sein-')}. Het woord erachter kiest het einde: oma is vrouwelijk, en na ${e('bei')} hoort Dativ, dus ${e('-er')}.`, `Haal die twee uit elkaar. Eerst van wie, daarna de uitgang.`)
      + anim('de-mk-twee', 'De eigenaar kiest het begin, het woord erachter het einde.', [
        ['Van wie? Van hem: sein-.', { ...Z(45, 'bei sein*3 +…*g Oma:Oma'), p: ['pop', 110, 182, { k: 3 }], q: ['pop', 250, 182, { k: 6 }] }],
        ['Wie is het? Oma: vrouwelijk, na bei Dativ.', { ...Z(45, 'bei sein*3 +…*g Oma:Oma*6'), p: ['pop', 110, 182, { k: 3 }], q: ['pop', 250, 182, { k: 6, arm: 1 }] }],
        ['Dus -er: bei seiner Oma.', { ...Z(45, 'bei sein*3 +er*6 Oma:Oma*6'), p: ['pop', 200, 182, { k: 3 }], q: ['pop', 250, 182, { k: 6 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`${e('Euer')} is lastig om uit te spreken met een uitgang: ${e('euere')}. Daarom valt de middelste e weg: ${e('eure')}. Bij ${e('unser')} mag de e blijven: ${e('unsere')}.`, `Schrijf dus ${e('eure, euren, eurem, eurer')}. Zonder uitgang blijft het gewoon ${e('euer')}.`)
      + anim('de-mk-euer', 'De e van euer valt weg als er een uitgang komt.', [
        ['euer: zonder uitgang.', { ...Z(45, 'eu +k:e*3 +r Hund:Hund'), h: ['hond', 180, 182, { z: 1.3 }] }],
        ['Er komt een uitgang bij: euere? Lastig.', { ...Z(45, 'eu +k:e*6 +r +uit:e*2 Katze:Katze'), h: ['kat', 180, 182, { z: 1.4 }] }],
        ['De middelste e valt weg: eure.', { ...Z(45, 'eu +r +uit:e*2 Katze:Katze'), h: ['kat', 180, 182, { z: 1.4 }] }]
      ]),
    voorkennis: [{ naar: 'bezittelijk.html?tab=uitleg', tekst: 'Bezittelijk voornaamwoord', waarom: 'Daar leer je mein, dein, sein en ihr uit elkaar houden.' }]
  },
  vervolg: [{ naar: 'bijvoeglijk-na-ein.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord na ein', waarom: 'Daar komt er een bijvoeglijk naamwoord bij: mein neuer Freund.' }]
};
