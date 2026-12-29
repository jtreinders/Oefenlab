/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-jassen': { voorkennis: [{ naar: '../grammaticalab/zelfstandig-naamwoord.html?tab=uitleg', tekst: 'Zelfstandig naamwoord', waarom: 'Daar leer je wat een zelfstandig naamwoord is.' }],
    snap: P('Zeg <i>bom</i> en <i>boom</i>. De ene klank is kort, de andere lang. In het meervoud wil je dat verschil houden: <i>bommen</i> en <i>bomen</i>.', 'Een korte klank heeft bewaking nodig: <b>twee</b> medeklinkers. Schrijf je er maar één, dan wordt de klank lang en krijg je een ander woord.')
      + anim('nl-mv-pot', 'Eén pot, twee potten. Met één t staat er poten.', [
        ['Eén pot. De o is kort.', { ...Z(45, 'po*3 +t*2'), a: ['kop', 180, 182, { z: 1.5 }] }],
        ['Met één t staat er poten. Dat zijn de poten van een tafel!', { ...Z(45, 'po*3 +t*2 +en'), b: ['tafel', 180, 182, { z: 1.6 }], k: ['kruis', 270, 150] }],
        ['Twee t’s houden de o kort: potten.', { ...Z(45, 'po*3 +t2:t*4 +t*2 +en'), a: ['kop', 140, 182, { z: 1.5 }], c: ['kop', 220, 182, { z: 1.5 }], k: ['vink', 290, 150] }]
      ])
  },
  'vb-muren': {
    snap: P('Hak het meervoud in stukken: <i>ro-zen, ta-ken, bu-ren</i>. Het eerste stuk eindigt op een klinker. Zo\'n klinker klinkt altijd lang. Je hoeft hem dus niet dubbel te schrijven.', 'In <i>buur</i> staat er een r achter. Daar heb je wel twee u\'s nodig.')
      + anim('nl-mv-peer', 'Peer wordt peren: de tweede e valt weg.', [
        ['Eén peer: twee e’s.', { ...Z(45, 'pe*3 +e*2 +r'), a: ['peer', 180, 180, { z: 1.4 }] }],
        ['Hak het meervoud in stukken: pee-ren.', { ...Z(45, 'pe*3 +e*2 r +en'), a: ['peer', 150, 180, { z: 1.4 }], b: ['peer', 210, 180, { z: 1.4 }], s: ['schaar', 290, 100] }],
        ['De e staat achteraan en klinkt al lang: pe-ren.', { ...Z(45, 'pe*3 r +en'), a: ['peer', 150, 180, { z: 1.4 }], b: ['peer', 210, 180, { z: 1.4 }] }]
      ])
  },
  ...geen({ wat: 'De regels staan kort in de tabel; de lastige hebben hulp bij het voorbeeld.', 'vb-brieven': 'De v hoor je als je het woord hardop zegt; dat staat er al.', 'vb-ganzen': 'De z hoor je als je het woord hardop zegt; dat staat er al.', 'vb-wielrenners': 'Er komt alleen een s achter.', 'zo-doe-je-het': 'De stappen horen bij de voorbeelden; daar staat de hulp.' }),
  vervolg: [{ naar: 'verkleinwoorden.html?tab=uitleg', tekst: 'Verkleinwoorden', waarom: 'Daar maak je woorden klein, zoals zonnetje.' }, { naar: 'd-of-t.html?tab=uitleg', tekst: 'Laatste letter: d of t', waarom: 'Daar maak je een woord langer om de laatste letter te horen.' }]
}
