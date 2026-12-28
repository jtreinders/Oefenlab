/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Kijk naar het plaatje in je hoofd. Wijs je een plek aan op de kaart, dan is het ${e('nach')}. Ga je een deur door, dan is het ${e('in')}. Kom je aan de rand van water, dan is het ${e('an')}. Klim je ergens op, dan is het ${e('auf')}. Ga je naar een mens, dan is het ${e('zu')}.`)
      + anim('de-wv-plekken', 'Elke soort plek heeft zijn eigen woord.', [
        ['Een gebouw in: in.', { ...Z(45, 'vz:in*2 das Kino:Kino'), p: ['pop', 110, 182], b: ['school', 230, 182, { z: 1.4 }] }],
        ['De berg of het dak op: auf.', { ...Z(45, 'vz:auf*4 das Kino:Dach'), p: ['pop', 230, 124], b: ['school', 230, 182, { z: 1.4 }] }],
        ['Naar de rand van het water: an.', { ...Z(45, 'vz:an*3 das Kino:Meer'), p: ['pop', 110, 182], b: ['boot', 260, 182, { z: 1.3 }] }],
        ['Naar een mens: zu.', { ...Z(45, 'vz:zu*6 Kino:Papa'), p: ['pop', 110, 182], b: ['pop', 230, 182, { k: 6, arm: 1 }] }]
      ])
  },
  'vb-nach': {
    snap: P(`Bij een plaatsnaam op een wegwijzer gebruik je ${e('nach')}. De meeste landen hebben geen lidwoord: ${e('nach Spanien')}. Een paar landen wel: ${e('die Schweiz, die Türkei, die USA, die Niederlande')}. Dan wordt het ${e('in')}.`, `Zie je dus een lidwoord bij een land, dan valt ${e('nach')} af.`)
      + anim('de-wv-land', 'Zonder lidwoord nach, met lidwoord in.', [
        ['Belgien heeft geen lidwoord: nach.', { ...Z(45, 'vz:nach*3 Land:Belgien'), w: ['wegwijzer', 240, 182, { z: 1.4 }], a: ['auto', 110, 182] }],
        ['Die Schweiz heeft er wel een.', { ...Z(45, 'vz:…*g die*2 Land:Schweiz'), w: ['wegwijzer', 240, 182, { z: 1.4 }], a: ['auto', 110, 182] }],
        ['Dan is het in: in die Schweiz.', { ...Z(45, 'vz:in*2 die*2 Land:Schweiz'), w: ['wegwijzer', 240, 182, { z: 1.4 }], a: ['auto', 160, 182] }]
      ])
  },
  'vb-zum': {
    snap: P(`Je gaat niet in een mens en niet op een mens. Je gaat naar iemand toe: ${e('zu')}. Daarom zeg je ${e('zum Arzt')} en ${e('zu Lisa')}, ook als je daar een gebouw voor binnengaat.`, `Achter ${e('zu')} staat altijd Dativ. ${e('Zu dem')} smelt samen tot ${e('zum')}, en ${e('zu der')} tot ${e('zur')}.`)
      + anim('de-wv-zum', 'Zu en dem smelten samen tot zum.', [
        ['Naar de kapper: zu dem.', { ...Z(45, 'zu*3 de +k:m*2 Friseur:Friseur'), p: ['pop', 100, 182], q: ['pop', 250, 182, { k: 2 }], s: ['schaar', 200, 175] }],
        ['De twee woorden schuiven in elkaar.', { ...Z(45, 'zu*3 +k:m*2 Friseur:Friseur'), p: ['pop', 150, 182], q: ['pop', 250, 182, { k: 2 }], s: ['schaar', 200, 175] }]
      ])
  },
  'vb-ans': {
    snap: P(`Je rijdt niet het water in, maar tot aan de rand. Daarom ${e('ans Meer')}. Zeg je ${e('ins Meer')}, dan ga je kopje-onder.`, `Hetzelfde geldt voor de muur en het bord: je komt er vlak bij en raakt de rand aan. Dus ${e('an die Wand')}.`)
      + anim('de-wv-rand', 'Ans Meer is tot de rand, ins Meer is erin.', [
        ['Tot aan de rand: ans Meer.', { ...Z(45, 'an*3 +s*3 Meer:Meer'), w: ['balk', 190, 172, { b: 150, k: 3 }], p: ['pop', 165, 180] }],
        ['Het water in: ins Meer.', { ...Z(45, 'an:in*2 +s*2 Meer:Meer'), w: ['balk', 190, 172, { b: 150, k: 3 }], p: ['pop', 260, 180, { arm: 1 }] }]
      ])
  },
  'zo-doe-je-het': {
    snap: P(`${e('Nach Hause')} en ${e('zu Hause')} lijken op elkaar. Ben je onderweg? Dan is het ${e('nach')}. Zit je al op de bank? Dan is het ${e('zu')}.`, `Bij deze twee klopt de rest van de regel niet: hier betekent ${e('zu')} niet <i>naar</i>, maar <i>thuis zijn</i>. Leer ze als vaste woorden.`)
      + anim('de-wv-hause', 'Onderweg is nach Hause, binnen is zu Hause.', [
        ['Onderweg: nach Hause.', { ...Z(45, 'vz:nach*3 Hause:Hause'), h: ['huis', 270, 182, { z: 1.6 }], f: ['fiets', 90, 182] }],
        ['Bijna daar, nog steeds nach.', { ...Z(45, 'vz:nach*3 Hause:Hause'), h: ['huis', 270, 182, { z: 1.6 }], f: ['fiets', 190, 182] }],
        ['Je bent er: zu Hause.', { ...Z(45, 'vz:zu*2 Hause:Hause'), h: ['huis', 270, 182, { z: 1.6 }], b: ['bed', 170, 182] }]
      ]),
    voorkennis: [{ naar: 'keuzevoorzetsels.html?tab=uitleg', tekst: 'Keuzevoorzetsels', waarom: 'Daar leer je waarom in, an en auf bij naar de Akkusativ krijgen.' }]
  },
  vervolg: [{ naar: 'voorzetsels-vaste-naamval.html?tab=uitleg', tekst: 'Voorzetsels met vaste naamval', waarom: 'Nach en zu horen bij het rijtje met Dativ.' }]
};
