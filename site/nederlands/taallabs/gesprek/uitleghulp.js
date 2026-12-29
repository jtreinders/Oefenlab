/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

// kort-1 t/m 3: de stappen bij een kort gesprek; lang-1 t/m 3: bij een langer gesprek.
export const HULP = {
  'kort-1': { voorkennis: [{ naar: '../uitspraak/index.html?tab=uitleg', tekst: 'Uitspraak', waarom: 'Daar oefen je hoe je een zin laat klinken als een vraag.' }],
    snap: P('Zie een gesprek als een wandeling. Je moet weten waar je heen wilt. Wil je een nieuwe afspraak? Of wil je alleen iets vragen? Dat is je <b>doel</b>.', 'Kies het doel vóór je begint te praten. Kijk bij elke reactie: kom ik zo dichterbij? Een goede zin die niet bij je doel past, brengt je de verkeerde kant op.')
      + anim('ge-doel', 'De wegwijzer laat het doel zien. Elke reactie brengt je dichterbij.', [
        ['Waar wil je heen? Kies eerst je doel.', { ...Z(40, 'x:doel*2'), p: ['pop', 80, 184, { z: 1.2 }], w: ['wegwijzer', 180, 184, { z: 1.3 }], v: ['vraag', 80, 110] }],
        ['Je doel: een nieuwe jas kopen.', { ...Z(40, 'x:doel*2'), p: ['pop', 80, 184, { z: 1.2, wijst: 1 }], w: ['wegwijzer', 180, 184, { z: 1.3 }], j: ['jas', 290, 180, { z: 1.4 }] }],
        ['Elke reactie brengt je dichterbij.', { ...Z(40, 'x:doel*2'), p: ['pop', 230, 184, { z: 1.2, wijst: 1 }], w: ['wegwijzer', 150, 184, { z: 1.3 }], j: ['jas', 290, 180, { z: 1.4 }] }]
      ])
  },
  'kort-2': {
    snap: P('Kijk eerst met wie je praat. Een vriend? Dan zeg je <i>je</i>, <i>du</i> of <i>tu</i>. Iemand die je niet kent, of een volwassene in een winkel? Dan zeg je <i>u</i>, <i>Sie</i> of <i>vous</i>.', 'In het Engels is het altijd <i>you</i>. Beleefd ben je daar met woorden als <i>please</i> en <i>could</i>.')
      + anim('ge-uje', 'Tegen een vriend zeg je je, tegen een onbekende u.', [
        ['Met wie praat je?', { ...Z(40, 'x:…*g'), a: ['pop', 100, 184, { z: 1.2 }], b: ['vraag', 260, 160, { z: 1.4 }] }],
        ['Een vriend: je, du, tu.', { ...Z(40, 'x:je*3 du*3 tu*3'), a: ['pop', 100, 184, { z: 1.2, arm: 1 }], b: ['pop', 260, 184, { z: 1.2, k: 4, arm: 1 }] }],
        ['Iemand die je niet kent: u, Sie, vous.', { ...Z(40, 'x:u*2 Sie*2 vous*2'), a: ['pop', 100, 184, { z: 1.2 }], b: ['pop', 260, 184, { z: 1.4, k: 5 }], h: ['hoed', 260, 126] }]
      ])
  },
  ...geen({ 'kort-3': 'De andere route staat naast de uitleg, helemaal uitgeschreven.', 'lang-1': 'Dit is het doel van dit ene gesprek; wat een doel is, staat met hulp bij de korte gesprekken.' }),
  'lang-2': {
    snap: P('Zie het gesprek als een weg met zijwegen. Bij elke splitsing kies jij wat je zegt. Zeg je <i>ja, graag</i>, dan ga je links. Zeg je <i>nee, dank u</i>, dan ga je rechts.', 'Beide wegen zijn goed. Ze komen alleen ergens anders uit. Zo’n eindpunt heet hier een <b>afloop</b>. Speel het gesprek nog een keer en kies anders. Dan zie je de andere afloop.')
      + anim('ge-weg', 'Met een andere reactie kom je bij een andere afloop.', [
        ['Een splitsing. Wat zeg je?', { p: ['pop', 180, 186, { z: 1.1 }], a: ['pijl', 155, 125, { dx: -55, dy: -30 }], b: ['pijl', 205, 125, { dx: 55, dy: -30 }], h: ['kop', 70, 90, { z: 1.4 }], t: ['tas', 290, 90, { z: 1.2 }] }],
        ['Ja, graag: je krijgt thee.', { p: ['pop', 110, 100, { z: 1.1, arm: 1 }], a: ['pijl', 155, 165, { dx: -55, dy: -30 }], h: ['kop', 70, 90, { z: 1.4 }], t: ['tas', 290, 90, { z: 1.2 }], x: ['ballon', 122, 52, { t: 'Ja, graag.' }] }],
        ['Nee, dank u: je pakt je tas en gaat.', { p: ['pop', 245, 100, { z: 1.1 }], b: ['pijl', 205, 165, { dx: 55, dy: -30 }], h: ['kop', 70, 90, { z: 1.4 }], t: ['tas', 290, 90, { z: 1.2 }], x: ['ballon', 233, 52, { t: 'Nee, dank u.', naar: -1 }] }]
      ])
  },
  'lang-3': {
    snap: P('Je kunt precies hetzelfde vragen en toch onaardig klinken. <i>Geef me water!</i> Dat is een bevel. <i>Mag ik wat water?</i> Dat is een vraag. Je krijgt in beide gevallen misschien water, maar de ander voelt het verschil.', 'Lees je reactie hardop. Zou je het fijn vinden als iemand dit zo tegen jou zei? Dan is de toon goed.')
      + anim('ge-toon', 'Een bevel maakt de ander boos, een vraag niet.', [
        ['Geef me water! Een bevel.', { a: ['pop', 90, 186, { z: 1.2, wijst: 1 }], x: ['ballon', 105, 125, { t: 'Geef me water!' }], b: ['pop', 270, 186, { z: 1.2, k: 5, boos: 1 }], g: ['glas', 220, 184, { v: 0 }] }],
        ['Mag ik wat water? Een vraag.', { a: ['pop', 90, 186, { z: 1.2 }], x: ['ballon', 105, 125, { t: 'Mag ik wat water?' }], b: ['pop', 270, 186, { z: 1.2, k: 5 }], g: ['glas', 220, 184, { v: 0 }] }],
        ['Hetzelfde doel, een betere toon.', { a: ['pop', 90, 186, { z: 1.2, arm: 1 }], b: ['pop', 270, 186, { z: 1.2, k: 5 }], g: ['glas', 135, 184, { v: .8 }], v: ['vink', 180, 100] }]
      ])
  },
  vervolg: [{ naar: '../../spelling/volledige-zinnen.html?tab=uitleg', tekst: 'Volledige zinnen', waarom: 'Daar maak je hele zinnen op papier.' }]
};
