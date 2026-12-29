/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'aan-elkaar-of-los.html?tab=uitleg', tekst: 'Aan elkaar of los?', waarom: 'Daar leer je hoe twee woorden samen één woord worden.' }],
    snap: P('Zie morfemen als bouwblokjes. Sommige blokjes kunnen <b>alleen</b> staan: <i>bed, lamp, vriend</i>. Andere blokjes hebben een buurman nodig: <i>on-, ver-, -heid, -loos</i>.', 'Twee blokjes die alleen kunnen staan? Dan is het een samenstelling: <i>bedlamp</i>. Zit er een blokje bij dat niet alleen kan? Dan is het een afleiding: <i>gekheid</i>.')
      + anim('nl-wv-blok', 'Bed en lamp kunnen allebei los staan. Heid kan dat niet.', [
        ['Bed en lamp: ze kunnen allebei los.', { ...Z(45, 'bed*3 lamp*2'), a: ['bed', 110, 182, { z: 1.4 }], b: ['lamp', 250, 182, { z: 1.4 }] }],
        ['Klik ze vast: bedlamp. Een samenstelling.', { ...Z(45, 'bed*3 +lamp*2'), a: ['bed', 170, 182, { z: 1.4 }], b: ['lamp', 235, 182, { z: 1.4 }] }],
        ['Heid kan niet los. Dus gekheid is een afleiding.', { ...Z(45, 'bed:gek*3 +lamp:heid*4'), p: ['puzzel', 180, 175, { z: 1.4 }] }]
      ])
  },
  ...geen({ 'vb-zonnebril': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-schoonheid': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-onecht': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.' }),
  'zo-doe-je-het': {
    meer: P('Het laatste deel is de baas. Een <b>koffiekop</b> is een soort <i>kop</i>. Een <b>kopkoffie</b> zou een soort <i>koffie</i> zijn. Draai je de delen om, dan krijg je iets heel anders.', 'De baas bepaalt ook het lidwoord: <b>het</b> raam, dus <b>het</b> schoolraam, ook al is het <b>de</b> school.')
      + anim('nl-wv-baas', 'In schoolraam is raam de baas. Het laatste deel kiest het lidwoord.', [
        ['De school en het raam.', { ...Z(45, 'de*3 school*3 het*2 raam*2'), a: ['school', 100, 182, { z: 1.3 }], b: ['raam', 260, 182, { z: 1.3 }] }],
        ['Schoolraam: een soort raam. Raam is de baas.', { ...Z(45, 'school*3 +raam*2'), b: ['raam', 180, 182, { z: 1.6 }], k: ['kroon', 215, 95] }],
        ['De baas kiest het lidwoord: het schoolraam.', { ...Z(45, 'het*2 school*3 +raam*2'), b: ['raam', 180, 182, { z: 1.6 }], k: ['kroon', 234, 95] }]
      ])
  },
  vervolg: [{ naar: 'nieuwe-taal.html?tab=uitleg', tekst: 'Nieuwe taal', waarom: 'Daar zie je hoe er nieuwe woorden bij komen.' }, { naar: 'leenwoorden.html?tab=uitleg', tekst: 'Leenwoorden', waarom: 'Daar schrijf je woorden uit andere talen.' }]
}
