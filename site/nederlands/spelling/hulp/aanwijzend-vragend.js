/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../grammaticalab/voornaamwoord.html?tab=uitleg', tekst: 'Voornaamwoord', waarom: 'Daar leer je wat een voornaamwoord is.' }],
    snap: P('Bij een aanwijzend voornaamwoord zou je je vinger kunnen uitsteken. Iets dichtbij is <b>deze</b> of <b>dit</b>. Iets verder weg is <b>die</b> of <b>dat</b>.', 'Bij een vragend voornaamwoord wijs je juist niet. Je weet het nog niet en wilt het horen: <b>welke</b> boom?')
      + anim('nl-av-vinger', 'Iemand wijst een boom dichtbij aan en daarna een boom ver weg.', [
        ['Deze boom: dichtbij.', { ...Z(40, 'deze*3 boom'), p: ['pop', 80, 182, { wijst: 1 }], a: ['boom', 135, 182, { z: 1.2 }], b: ['boom', 310, 182, { z: 1.2 }], k: ['kring', 135, 152, { b: 60, h: 76 }] }],
        ['Die boom: ver weg.', { ...Z(40, 'deze:die*3 boom'), p: ['pop', 80, 182, { wijst: 1 }], a: ['boom', 135, 182, { z: 1.2 }], b: ['boom', 310, 182, { z: 1.2 }], k: ['kring', 310, 152, { b: 60, h: 76 }] }],
        ['Welke boom? Nu wijs je niet. Je vraagt het.', { ...Z(40, 'deze:welke*2 boom'), p: ['pop', 80, 182], a: ['boom', 135, 182, { z: 1.2 }], b: ['boom', 310, 182, { z: 1.2 }], v: ['vraag', 222, 160, { z: 1.3 }] }]
      ])
  },
  'vb-dat': {
    snap: P('Er zijn twee soorten <i>dat</i>. De ene wijst iets aan. De andere plakt alleen twee zinnen aan elkaar. Dat is een voegwoord.', 'De test: zet er <b>dit</b> neer. <i>Ik koop dat boek, ik koop dit boek.</i> Dat kan: aanwijzend. <i>Ik denk dit het lukt.</i> Dat kan niet: voegwoord.')
      + anim('nl-av-dit', 'Dit past in ik koop dat boek, maar niet in ik denk dat het lukt.', [
        ['Twee zinnen met dat.', { ...Z(45, 'ik koop a:dat*3 boek'), ...Z(105, 'ik2:ik denk b:dat*2 het lukt') }],
        ['Zet er dit neer. In de eerste zin past het.', { ...Z(45, 'ik koop a:dit*4 boek'), ...Z(105, 'ik2:ik denk b:dat*2 het lukt'), v: ['vink', 300, 58], x: ['boek', 180, 180] }],
        ['In de tweede zin past het niet. Dat is dus lijm.', { ...Z(45, 'ik koop a:dit*4 boek'), ...Z(105, 'ik2:ik denk b:dit*2 het lukt'), v: ['vink', 300, 58], k: ['kruis', 310, 118], l: ['lijm', 180, 182, { z: 1.2 }] }]
      ])
  },
  ...geen({ 'vb-deze': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-welke': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'zo-doe-je-het': 'De stappen zijn vragen die je één voor één beantwoordt; de lastigste staat bij dat.' }),
  vervolg: [{ naar: 'betrekkelijk-voornaamwoord.html?tab=uitleg', tekst: 'Betrekkelijk voornaamwoord', waarom: 'Daar leer je die en dat in een bijzin gebruiken.' }, { naar: 'verwijswoorden.html?tab=uitleg', tekst: 'Verwijswoorden: die, dat, deze, dit', waarom: 'Daar kies je tussen die, dat, deze en dit.' }]
}
