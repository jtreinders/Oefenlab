/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Je hoeft geen zes vormen los te leren. Er zit een patroon in. ${e('Nous')} en ${e('vous')} lijken op het hele werkwoord: ${e('pouvoir')}, dus ${e('pouvons, pouvez')}. De andere vier horen bij elkaar: ${e('peux, peux, peut, peuvent')}.`, `Zo werkt het ook bij ${e('vouloir')} en ${e('devoir')}.`)
      + anim('fr-o1-groep', 'Nous en vous houden pouv van pouvoir. De andere vier hebben peu.', [
        ['Het hele werkwoord: pouvoir.', Z(35, 'h:pouvoir*2')],
        ['Nous en vous houden hetzelfde begin: pouv-.', { ...Z(35, 'h:pouvoir*2'), ...Z(80, 'a:pouv*2 +ons^nous b:pouv*2 +ez^vous') }],
        ['De andere vier hebben peu-.', { ...Z(35, 'h:pouvoir*2'), ...Z(80, 'a:pouv*2 +ons^nous b:pouv*2 +ez^vous'), ...Z(140, 'c:peux*3^je,_tu d:peut*3^il e:peuvent*3^ils') }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-ir-re.html?tab=uitleg', tekst: 'Werkwoorden op -ir en -re', waarom: 'Daar leer je eerst de regelmatige werkwoorden.' }]
  },
  ...geen({ 'vb-peuvent': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-devons': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-prennent': 'Een spelling om te onthouden; dat staat er al.' }),
  'zo-doe-je-het': {
    meer: P(`<i>Kunnen</i> is in het Frans twee woorden. Heb je het <b>geleerd</b>? Dan ${e('savoir')}: ${e('Je sais jouer de la guitare.')} Is het nu <b>mogelijk</b>? Dan ${e('pouvoir')}.`, `Is je gitaar kapot of weg, dan zeg je: ${e('Je ne peux pas jouer.')} Je hebt het geleerd, maar het lukt nu niet.`)
      + anim('fr-o1-savoir', 'Iemand kan gitaar spelen met savoir. Zonder gitaar lukt het niet met pouvoir.', [
        ['Je sais jouer: ik heb het geleerd.', { ...Z(45, 'je sais*3 jouer'), p: ['pop', 150, 182, { wijst: 1 }], g: ['gitaar', 195, 182, { z: 1.3 }], n: ['geluid', 240, 160] }],
        ['De gitaar is weg.', { ...Z(45, 'je …*g jouer'), p: ['pop', 150, 182], k: ['kader', 210, 155, { b: 50, h: 56, streep: 1 }] }],
        ['Je ne peux pas jouer: nu is het niet mogelijk.', { ...Z(45, 'je ne …:peux*2 pas jouer'), p: ['pop', 150, 182, { boos: 1 }], k: ['kader', 210, 155, { b: 50, h: 56, streep: 1 }], x: ['kruis', 210, 172] }]
      ])
  },
  vervolg: [{ naar: 'onregelmatig-2.html?tab=uitleg', tekst: 'Onregelmatig 2', waarom: 'Daar staan nog acht werkwoorden die je vaak nodig hebt.' }]
}
