/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, T, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');

export default {
  wat: {
    snap: P(`Zelfstandige naamwoorden zijn namen van mensen, dieren, dingen en gevoelens. In het Duits krijgen ze allemaal een hoed op: de hoofdletter.`, `De proef: zet er ${e('der, die')} of ${e('das')} voor. ${e('die Musik')} kan, dus een hoed. ${e('die laufen')} kan niet, dus geen hoed.`)
      + anim('de-hu-hoed', 'Musik krijgt een hoofdletter, tanzen niet.', [
        ['Welk woord krijgt een hoed?', { ...Z(75, 'm:m*3 +usik tanzen'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['die Musik: dat kan. Hoed op!', { ...Z(75, 'm:M*2 +usik tanzen'), h: ['hoed', 119, 59, { z: .7 }], p: ['pop', 180, 182, { arm: 1 }] }],
        ['die tanzen: dat kan niet. Geen hoed.', { ...Z(75, 'm:M*2 +usik tanzen*5'), h: ['hoed', 119, 59, { z: .7 }], p: ['pop', 180, 182, { arm: 1 }] }]
      ])
  },
  'vb-eszett': {
    snap: P(`Trek de klank voor de s eens uit. Lukt dat makkelijk, zoals in ${e('Spaaaß')}? Dan is hij lang en komt er ${e('ß')}. Wordt het raar, zoals bij ${e('Kuss')}? Dan is hij kort en komt er ${e('ss')}.`, `Een tweeklank is altijd lang: ${e('draußen, dreißig')}.`)
      + anim('de-hu-lang', 'Een lange klank krijgt ß, een korte klank krijgt ss.', [
        ['Spaß: je kunt de a lang aanhouden.', { ...Z(45, 'sp:Sp +a:a*3 +…*g'), m: ['mond', 90, 165, { open: 1, z: 1.4 }], b: ['balk', 140, 158, { b: 180, v: 1, k: 3 }] }],
        ['Lang, dus ß.', { ...Z(45, 'sp:Sp +a:a*3 +…:ß*2'), m: ['mond', 90, 165, { open: 1, z: 1.4 }], b: ['balk', 140, 158, { b: 180, v: 1, k: 3 }] }],
        ['Kuss: de u is meteen voorbij. Kort, dus ss.', { ...Z(45, 'sp:K +a:u*3 +…:ss*4'), m: ['mond', 90, 165, { z: 1.4 }], b: ['balk', 140, 158, { b: 180, v: .15, k: 3 }] }]
      ])
  },
  ...geen({ 'vb-znw': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-sie': 'De beleefde vorm heeft een eigen uitleg bij Persoonlijke voornaamwoorden.' }),
  'vb-umlaut': {
    meer: P(`De puntjes waren vroeger een klein lettertje e boven de a, o of u. Dat lettertje werd steeds slordiger geschreven, tot er twee streepjes overbleven.`, `Daarom mag je nog steeds ${e('ae, oe, ue')} schrijven als je toetsenbord geen puntjes heeft. ${e('Bär')} wordt dan ${e('Baer')}.`)
      + anim('de-hu-puntjes', 'Een kleine e boven de a verandert in twee puntjes.', [
        ['Vroeger: een kleine e boven de a.', { ...Z(110, 'B a*3 r', { m: 24 }), e: T(180, 76, 'e', { m: 18 }) }],
        ['De e wordt steeds kleiner en slordiger.', { ...Z(110, 'B a*3 r', { m: 24 }), e: T(180, 80, 'ıı', { m: 15 }) }],
        ['Er blijven twee puntjes over: Bär.', { ...Z(110, 'B a:ä*2 r', { m: 24 }) }]
      ], { hoog: 160 })
  },
  'zo-doe-je-het': {
    snap: P(`In een woordenboek vind je niet elke vorm. Je zoekt een ouder van het woord. Bij een werkwoord is dat het hele werkwoord: ${e('gelacht')} staat bij ${e('lachen')}.`, `Bij een meervoud is dat het enkelvoud: ${e('Gärten')} staat bij ${e('Garten')}. Doe bij het zoeken alsof de puntjes er niet zijn.`)
      + anim('de-hu-opzoeken', 'Gärten staat in het woordenboek bij Garten.', [
        ['Je zoekt Gärten. Dat staat er niet zo in.', { ...Z(45, 'g:G +ä*2 +rten'), l: ['loep', 110, 180, { z: 1.4 }], b: ['boek', 230, 180, { z: 1.5 }] }],
        ['Denk de puntjes weg en maak er één van.', { ...Z(45, 'g:G +ä:a*3 +rten'), l: ['loep', 170, 180, { z: 1.4 }], b: ['boek', 230, 180, { z: 1.5 }] }],
        ['Gevonden: der Garten, de tuin.', { ...Z(45, 'der*4 g:G +ä:a*3 +rten'), b: ['boek', 200, 180, { z: 1.5 }], v: ['vink', 270, 180] }]
      ])
  },
  vervolg: [{ naar: 'meervoud.html?tab=uitleg', tekst: 'Meervoud', waarom: 'Daar zie je wanneer een meervoud puntjes krijgt.' }]
}
