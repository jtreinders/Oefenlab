/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, tijdlijn, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P('Stel je een oud fotoalbum voor. Je vertelt hoe het toen was: een klein huis, elke zomer naar zee. Het gaat niet over één moment, maar over hoe het altijd ging.', `${e('En été, on nageait dans la mer.')} Dat was elke zomer zo. Dan gebruik je de imparfait.`)
      + anim('fr-im-zomer', 'Elke zomer zwemmen: het gebeurt steeds opnieuw in het verleden.', [
        ['Eén zomer lang geleden.', { ...Z(35, 'on nageait*3 en_été'), ...tijdlijn(150, 290), a: ['vis', 70, 140, { k: 3 }] }],
        ['En de zomer daarna weer.', { ...Z(35, 'on nageait*3 en_été'), ...tijdlijn(150, 290), a: ['vis', 70, 140, { k: 3 }], b: ['vis', 150, 140, { k: 3 }] }],
        ['En weer. Zo ging het altijd: imparfait.', { ...Z(35, 'on nageait*3 en_été'), ...tijdlijn(150, 290), a: ['vis', 70, 140, { k: 3 }], b: ['vis', 150, 140, { k: 3 }], c: ['vis', 230, 140, { k: 3 }], d: ['balk', 45, 85, { b: 215, k: 1, t: 'altijd weer' }] }]
      ]),
    voorkennis: [{ naar: 'werkwoorden-ir-re.html?tab=uitleg', tekst: 'Werkwoorden op -ir en -re', waarom: 'Je begint met de vorm bij nous. Die leer je daar.' }]
  },
  'vb-finissaient': {
    snap: P(`Vergeet het hele werkwoord even. Begin altijd bij ${e('nous')}. ${e('Nous choisissons')}: knip ${e('-ons')} eraf en je houdt ${e('choisiss-')} over.`, `Aan dat stuk plak je de nieuwe uitgang: ${e('ils choisissaient')}. Zo weet je zeker dat de dubbele ${e('s')} erin blijft.`)
      + anim('fr-im-knip', 'Van nous choisissons gaat ons eraf en komt aient erachter.', [
        ['Begin bij nous: nous choisissons.', Z(50, 'nous choisiss*3 +ons*5')],
        ['Knip -ons eraf. Dit is de stam.', { ...Z(50, 'nous:…*g choisiss*3 ons*5'), s: ['schaar', 230, 130, { z: 1.4 }] }],
        ['Plak de uitgang van ils eraan: ils choisissaient.', { ...Z(50, 'nous:ils choisiss*3 +ons:aient*2'), l: ['lijm', 230, 140, { z: 1.3 }] }]
      ])
  },
  ...geen({ 'vb-jouais': 'Zelfde punt als bij de uitleg bovenaan; het maken van de vorm staat bij finissaient.', 'vb-etait': 'De enige uitzondering; dat staat er al.' }),
  'zo-doe-je-het': {
    meer: P(`Waarom staat er een ${e('e')} in ${e('je nageais')}? De ${e('g')} klinkt zacht (<i>zj</i>) voor een ${e('e')} of ${e('i')}. Voor een ${e('a')} klinkt hij hard, als in ${e('garçon')}.`, `Zonder extra ${e('e')} zou je <i>nagè</i> met een harde g zeggen. De ${e('e')} is dus een kussentje. Je hoort hem niet, maar hij houdt de ${e('g')} zacht.`)
      + anim('fr-im-kussen', 'De extra e tussen de g en de a houdt de g zacht.', [
        ['Nous nageons: de g klinkt zacht.', { ...Z(50, 'nous nag*3 +e*0 +ons*5'), o: ['oor', 120, 175, { z: 1.4 }], t: T(220, 155, 'zj', { m: 22 }) }],
        ['Zonder e staat de g voor een a. Dan klinkt hij hard.', { ...Z(50, 'nous:je nag*3 +ons:ais*2'), o: ['oor', 120, 175, { z: 1.4 }], t: T(220, 155, 'harde g', { m: 22 }), k: ['kruis', 300, 165] }],
        ['De e gaat ertussen: je nageais. De g blijft zacht.', { ...Z(50, 'nous:je nag*3 +e*4 +ons:ais*2'), o: ['oor', 120, 175, { z: 1.4 }], t: T(220, 155, 'zj', { m: 22 }), k: ['vink', 300, 165] }]
      ])
  },
  vervolg: [{ naar: 'passe-compose-imparfait.html?tab=uitleg', tekst: 'Passé composé of imparfait', waarom: 'Daar kies je tussen de twee verleden tijden.' }]
}
