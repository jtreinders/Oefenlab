/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Teken een pan met een steel over de tabel. De pan is de Nominativ: drie keer -e. De steel is de Akkusativ bij die en das: nog twee keer -e. In de pan ligt -e. Eromheen ligt overal -en.`, `Vijf vakjes hoef je te onthouden. Weet je zeker dat je erbuiten zit, dan schrijf je altijd ${e('-en')}.`)
      + anim('de-bd-pan', 'In de pan staat -e, erbuiten staat -en.', [
        ['Nominativ: der, die en das krijgen -e.', { ...Z(50, 'n1:-e*2 n2:-e*2 n3:-e*2 n4:-en*5', { x: 200 }), tn: T(12, 55, 'Nom.', { a: 'start' }) }],
        ['Akkusativ: alleen bij die en das nog -e.', { ...Z(50, 'n1:-e*2 n2:-e*2 n3:-e*2 n4:-en*5', { x: 200 }), ...Z(95, 'a1:-en*5 a2:-e*2 a3:-e*2 a4:-en*5', { x: 200 }), tn: T(12, 55, 'Nom.', { a: 'start' }), ta: T(12, 100, 'Akk.', { a: 'start' }) }],
        ['Dativ en meervoud: overal -en.', { ...Z(50, 'n1:-e*2 n2:-e*2 n3:-e*2 n4:-en*5', { x: 200 }), ...Z(95, 'a1:-en*5 a2:-e*2 a3:-e*2 a4:-en*5', { x: 200 }), ...Z(140, 'd1:-en*5 d2:-en*5 d3:-en*5 d4:-en*5', { x: 200 }), tn: T(12, 55, 'Nom.', { a: 'start' }), ta: T(12, 100, 'Akk.', { a: 'start' }), td: T(12, 145, 'Dat.', { a: 'start' }) }]
      ])
  },
  'vb-kleine': {
    snap: P(`Het lidwoord doet hier al het werk. Aan ${e('der')} zie je dat het mannelijk is. Het bijvoeglijk naamwoord hoeft niets te vertellen en krijgt alleen een zachte -e.`, `Zet dus nooit twee keer dezelfde letter: niet ${e('der kleiner Hund')}, maar ${e('der kleine Hund')}.`)
      + anim('de-bd-werk', 'De r staat al op der, dus niet nog een keer.', [
        ['De r staat op het lidwoord.', { ...Z(50, 'de +k:r*2 klein Hund:Hund'), h: ['hond', 180, 182, { z: 1 }] }],
        ['Nog een r? Dat is dubbel.', { ...Z(50, 'de +k:r*2 klein +e:er*6 Hund:Hund'), h: ['hond', 180, 182, { z: 1 }], x: ['kruis', 260, 180] }],
        ['Een -e is genoeg.', { ...Z(50, 'de +k:r*2 klein +e:e*4 Hund:Hund'), h: ['hond', 180, 182, { z: 1 }], x: ['vink', 260, 180] }]
      ])
  },
  'vb-neuen': {
    snap: P(`Kijk of het lidwoord een andere vorm heeft gekregen. ${e('Der')} wordt ${e('den')}, ${e('dem')} of ${e('des')}. Dan verandert het bijvoeglijk naamwoord mee: er komt een n bij.`, `Je kunt het horen: ${e('den neuen')}. Twee keer een n aan het einde.`)
      + anim('de-bd-mee', 'Der wordt den, en nieuw krijgt ook een n.', [
        ['Gewone vorm: der, met -e.', { ...Z(50, 'de +k:r*3 neu +e:e Mantel:Mantel'), j: ['jas', 180, 182, { z: 1.4 }] }],
        ['Lijdend voorwerp: der wordt den.', { ...Z(50, 'de +k:n*2 neu +e:e Mantel:Mantel'), j: ['jas', 210, 182, { z: 1.4 }], p: ['pop', 120, 182, { wijst: 1 }] }],
        ['De n gaat mee: den neuen.', { ...Z(50, 'de +k:n*2 neu +e:e +n:n*2 Mantel:Mantel'), j: ['jas', 210, 182, { z: 1.4 }], p: ['pop', 120, 182, { wijst: 1 }] }]
      ])
  },
  ...geen({ 'vb-alten': 'Meervoud is altijd -en. Dat staat in de eerste animatie.' }),
  'zo-doe-je-het': {
    snap: P(`Stel jezelf twee vragen. Eén: is het meervoud? Twee: ziet het lidwoord er anders uit dan in het woordenboek? Is één antwoord ja, dan schrijf je -en. Is alles nee, dan schrijf je -e.`, `Bij vrouwelijk staat ${e('die')} in het woordenboek. Zie je ${e('der')} bij een vrouwelijk woord, dan is het dus veranderd: -en.`)
      + anim('de-bd-vragen', 'Twee vragen: meervoud, of een veranderd lidwoord?', [
        ['mit der … Tasche. Meervoud? Nee.', { ...Z(50, 'mit der*3 alt +e:…*g Tasche:Tasche'), t: ['tas', 180, 182, { z: 1.4 }] }],
        ['In het woordenboek staat die Tasche. Veranderd!', { ...Z(50, 'mit der*2 alt +e:…*g Tasche:Tasche'), t: ['tas', 130, 182, { z: 1.4 }], b: ['boek', 230, 182, { z: 1.3 }] }],
        ['Dus -en: mit der alten Tasche.', { ...Z(50, 'mit der*2 alt +e:en*2 Tasche:Tasche'), t: ['tas', 180, 182, { z: 1.4 }], v: ['vink', 250, 180] }]
      ]),
    voorkennis: [{ naar: 'naamval-kiezen.html?tab=uitleg', tekst: 'Welke naamval hoort hier?', waarom: 'Je hebt eerst de naamval nodig.' }]
  },
  vervolg: [{ naar: 'bijvoeglijk-na-ein.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord na ein', waarom: 'Na ein zijn er drie plekken anders.' }]
};
