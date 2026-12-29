/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Je schrijft een ${e('s')}, maar je hoort hem niet. ${e('Clé')} en ${e('clés')} klinken precies gelijk. Hoe weet een Fransman dan of het er meer zijn?`, `Hij luistert naar het woordje <b>ervoor</b>: ${e('la clé')} of ${e('les clés')}. Daar hoor je het verschil wel. Vergeet de ${e('s')} dus niet als je schrijft.`)
      + anim('fr-mv-hoor', 'Bij clés hoor je de s niet. Het verschil hoor je in la en les.', [
        ['La clé: één sleutel.', { ...Z(45, 'la*3 clé'), a: ['sleutel', 230, 175, { z: 1.3 }], o: ['oor', 100, 175, { z: 1.5 }] }],
        ['Meer sleutels. Er komt een s, maar die is stil.', { ...Z(45, 'la:…*g clé +s*5'), a: ['sleutel', 210, 175, { z: 1.3 }], b: ['sleutel', 270, 175, { z: 1.3 }], o: ['oor', 100, 175, { z: 1.5 }] }],
        ['Je hoort het aan les: les clés.', { ...Z(45, 'la:les*2 clé +s*5'), a: ['sleutel', 210, 175, { z: 1.3 }], b: ['sleutel', 270, 175, { z: 1.3 }], o: ['oor', 100, 175, { z: 1.5 }], g: ['geluid', 140, 175] }]
      ]),
    voorkennis: [{ naar: 'lidwoorden.html?tab=uitleg', tekst: 'Lidwoorden: le, la, les, un, une, des', waarom: 'Daar leer je le, la en les.' }]
  },
  'vb-animaux': {
    snap: P(`Hier komt er niets achter. Een stuk wordt <b>vervangen</b>. Van ${e('canal')} haal je ${e('-al')} eraf. Op die plek komt ${e('-aux')}: ${e('canaux')}.`, `Je zegt <i>kanoo</i>. Dit meervoud hoor je dus wel. Schrijf geen ${e('canals')} of ${e('canalx')}.`)
      + anim('fr-mv-al', 'Van canal gaat al eraf. Er komt aux voor in de plaats.', [
        ['Un canal.', { ...Z(45, 'un can*3 +al*5'), w: ['lijn', 60, 180, { dx: 240, dy: 0 }], a: ['boot', 180, 180, { z: 1.2 }] }],
        ['Twee kanalen. Haal -al eraf.', { ...Z(45, 'un:deux can*3 al*5'), w: ['lijn', 60, 180, { dx: 240, dy: 0 }], v: ['lijn', 60, 125, { dx: 240, dy: 0 }], a: ['boot', 130, 125, { z: 1.2 }], s: ['schaar', 320, 90] }],
        ['Zet -aux op die plek: deux canaux.', { ...Z(45, 'un:deux can*3 +al:aux*2'), w: ['lijn', 60, 180, { dx: 240, dy: 0 }], v: ['lijn', 60, 125, { dx: 240, dy: 0 }], a: ['boot', 130, 125, { z: 1.2 }], b: ['boot', 220, 180, { z: 1.2, k: 2 }] }]
      ])
  },
  ...geen({ 'vb-chats': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-gateaux': 'Een vaste regel bij het einde -eau; dat staat er al.', 'zo-doe-je-het': 'De stappen wijzen één voor één het einde van het woord aan.' }),
  vervolg: [{ naar: 'bijvoeglijk-naamwoord.html?tab=uitleg', tekst: 'Bijvoeglijk naamwoord', waarom: 'Ook dat krijgt in het meervoud een -s.' }]
}
