/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-lampenkap': { voorkennis: [{ naar: 'aan-elkaar-of-los.html?tab=uitleg', tekst: 'Aan elkaar of los?', waarom: 'Daar leer je eerst welke woorden je aan elkaar schrijft.' }],
    snap: P('Je hoort <i>panne</i>, zonder n. Je oor zegt dus niets over de n. Kijk alleen naar het <b>meervoud</b> van het linkerdeel. Eén pan, twee pann<b>en</b>. Dan schrijf je die -en- ook in <i>pannendeksel</i>.', 'Ook als het maar om één pan gaat. De regel telt geen pannen. Hij kijkt alleen naar het woord.')
      + anim('nl-tl-kat', 'Kat heeft het meervoud katten, dus wordt het kattenmand.', [
        ['Een mand voor een kat. Katte- of katten-?', { ...Z(45, 'katte*3 +n:…*g +mand'), a: ['mand', 180, 182, { z: 1.8 }], b: ['kat', 80, 182] }],
        ['Kijk naar het meervoud: katten. Alleen op -en.', { ...Z(45, 'katte*3 +n*2'), a: ['kat', 110, 182], b: ['kat', 180, 182], c: ['kat', 250, 182] }],
        ['Dus: kattenmand. Ook voor één kat.', { ...Z(45, 'katte*3 +n*2 +mand'), a: ['mand', 180, 182, { z: 1.8 }], b: ['kat', 178, 152] }]
      ])
  },
  'vb-kapperszaak': {
    snap: P('Bij <i>stationsstraat</i> hoor je maar één s. Hoort die bij <i>straat</i>, of zit er nog een tussen? Dat kun je niet horen, want de twee plakken aan elkaar.', 'Wissel het laatste deel om voor een woord <b>zonder</b> s: <i>stationsklok</i>. Je hoort nu toch een s. Dus schrijf je er ook een in <i>station<b>s</b>straat</i>.')
      + anim('nl-tl-station', 'In stationsklok hoor je de s. Dan hoort hij ook in stationsstraat.', [
        ['Station + straat. Zit er een extra s tussen?', { ...Z(45, 'station*3 +s:…*g +x:straat'), a: ['trein', 180, 182, { z: 1.5 }], v: ['vraag', 280, 170] }],
        ['Zet er klok achter: stationsklok. Je hoort de s.', { ...Z(45, 'station*3 +s*2 +x:klok'), a: ['trein', 110, 182, { z: 1.5 }], k: ['klok', 230, 182, { z: 1.2 }], g: ['geluid', 280, 170] }],
        ['Dan hoort hij hier ook: stationsstraat.', { ...Z(45, 'station*3 +s*2 +x:straat'), a: ['trein', 180, 182, { z: 1.5 }], v: ['vink', 280, 170] }]
      ])
  },
  ...geen({ wat: 'De twee tussenletters hebben elk hulp bij het voorbeeld.', 'vb-onweersbui': 'Je hoort de s gewoon; dat staat er al.', 'vb-zonnebloem': 'Er is er maar één van; dat staat er al.', 'vb-groentesoep': 'Een meervoud op -s erbij; dat staat er al.', 'zo-doe-je-het': 'De stappen horen bij de voorbeelden; daar staat de hulp.' }),
  vervolg: [{ naar: 'woordvorming.html?tab=uitleg', tekst: 'Woordvorming', waarom: 'Daar zie je nog meer manieren om een woord te maken.' }]
}
