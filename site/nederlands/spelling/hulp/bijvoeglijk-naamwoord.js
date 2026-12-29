/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-frisse': { voorkennis: [{ naar: '../grammaticalab/bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Daar leer je hoe je een bijvoeglijk naamwoord herkent.' }],
    snap: P('Zie de medeklinker als een muurtje. Bij <i>wit</i> staat er een t achter de i. Die houdt de klank <b>kort</b>. Zet je er een e achter, dan loopt de t mee naar de volgende lettergreep: <i>wi-te</i>. Dat klinkt als <i>wiete</i>.', 'Bouw dus een extra muurtje: <b>wit-te</b>. Nu blijft de i kort.')
      + anim('nl-bn-muur', 'Een extra t houdt de i van witte kort.', [
        ['Wit: de t houdt de i kort.', { ...Z(45, 'wi*3 +t*2'), a: ['huis', 180, 182, { z: 1.5, k: 0 }] }],
        ['Met één t: wi-te. Dat klinkt als wiete.', { ...Z(45, 'wi*3 t*2 +e'), a: ['huis', 180, 182, { z: 1.5, k: 0 }], k: ['kruis', 260, 150] }],
        ['Een extra t erbij: wit-te. De i blijft kort.', { ...Z(45, 'wi*3 +tt:t*4 t*2 +e'), a: ['huis', 180, 182, { z: 1.5, k: 0 }], k: ['vink', 260, 150] }]
      ])
  },
  'vb-zure': {
    snap: P('Hak het woord in stukken. <i>Groot</i> is één stuk. De lange klank schrijf je dan met twee o\'s. Bij <i>gro-te</i> staat de o <b>achteraan</b> in zijn stuk. Daar klinkt één o al lang.', 'Een klinker aan het eind van een stuk klinkt altijd lang. De tweede o is dan niet meer nodig.')
      + anim('nl-bn-hak', 'Groot wordt grote: de tweede o valt weg.', [
        ['Groot: één stuk, twee o’s.', { ...Z(45, 'gro*3 +o*2 +t'), a: ['boom', 180, 182, { z: 1.9 }] }],
        ['Hak het woord in stukken: groo-te.', { ...Z(45, 'gro*3 +o*2 t +e'), a: ['boom', 180, 182, { z: 1.9 }], s: ['schaar', 300, 100] }],
        ['De o staat nu achteraan en klinkt vanzelf lang: gro-te.', { ...Z(45, 'gro*3 t +e'), a: ['boom', 180, 182, { z: 1.9 }] }]
      ])
  },
  ...geen({ wat: 'De korte en de lange vorm staan in beeld bij Zo doe je het.', 'vb-lieve': 'De v hoor je als je het woord hardop zegt; dat staat er al.', 'vb-grijze': 'De z hoor je als je het woord hardop zegt; dat staat er al.', 'vb-houten': 'Eén vorm die nooit verandert; dat staat er al.' }),
  'zo-doe-je-het': {
    snap: P('Wanneer laat je de -e weg? Alleen als er drie dingen kloppen: er staat <b>een</b> (of niets) voor, het is een <b>het-woord</b> en het is er maar <b>één</b>.', '<i>Het huis: een klein huis.</i> Is er iets anders? Dan komt de -e terug: <i>het kleine huis, de kleine huizen, een kleine boom</i>.')
      + anim('nl-bn-een', 'Een klein huis heeft geen e, het kleine huis en kleine huizen wel.', [
        ['Een + het-woord: een klein huis. Geen -e.', { ...Z(45, 'l:een*3 klein*2 h:huis'), a: ['huis', 180, 182] }],
        ['Met het ervoor komt de -e erbij.', { ...Z(45, 'l:het*3 klein*2 +e*4 h:huis'), a: ['huis', 180, 182] }],
        ['Meer dan één: ook een -e.', { ...Z(45, 'l:de*3 klein*2 +e*4 h:huizen'), a: ['huis', 130, 182], b: ['huis', 180, 182], c: ['huis', 230, 182] }]
      ])
  },
  vervolg: [{ naar: 'trappen-van-vergelijking.html?tab=uitleg', tekst: 'Trappen van vergelijking', waarom: 'Daar maak je de vormen groot, groter en grootst.' }]
}
