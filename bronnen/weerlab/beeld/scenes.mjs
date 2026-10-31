// A4b — register van scèneprofielen voor de generator in panorama.mjs.
// Elk profiel volgt beeld/scene-contract.mjs: geo · illustratie · model · animatie · didactiek.
// Het gematigde voorbeeld plus de regionale scènes uit regioscenes.mjs, allemaal met hetzelfde contract.
import {GEMATIGD, vegetatieKeuze} from './klimaatprofielen.mjs';
import {contourY, landPunt, rivierRoute, modelPunt, PROJECTIE} from './relief.mjs';
import {REGIOSCENES} from './regioscenes.mjs';

const diepVries = o => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(diepVries); } return o; };

export const GEMATIGDE_SCENE = diepVries({
  id: 'gematigd',
  status: 'in-gebruik',
  geo: {
    locatie: null, // algemeen voorbeeld, geen plek in het locatieregister
    omschrijving: 'Gematigd berglandschap aan zee, zomer'
  },
  illustratie: {
    weergave: 'Schematisch perspectief: alleen de hoogste top volgt de ingestelde berghoogte; dalvormen en afstanden zijn niet op schaal.',
    assets: {relief: GEMATIGD.reliefAsset, vegetatie: GEMATIGD.vegetatieAsset, bodem: GEMATIGD.bodemAsset},
    geometrie: {
      soort: 'contour-gematigd',
      contourY, landPunt, rivierRoute, modelPunt,
      // Beeld-x van de drie punten waarmee de modeldoorsnede (0, 12, 26, 50 km) in het panorama valt.
      registratie: {kust: 390, top: PROJECTIE.topX, land: 1600}
    },
    lucht: {soort: 'verloop', verloop: [[0, '#86bcd5'], [.65, '#c2dde0'], [1, '#ecedce']], zon: {x: 170, y: 140, straal: 350, kleur: '#fff5cd'}},
    zee: {aanwezig: true, kleuren: ['#6fa7b4', '#368ca8', '#22758f']},
    kust: {aanwezig: true, strand: '#d9c99e', begroeiing: true},
    terrein: {soort: 'asset-contour', bronvak: [100, 140, 1572, 684], doelvak: [390, 140, 1210, 620],
      kustvlakte: '#acb57d', vlakte: ['#a4af73', '#879c58'], spikkels: ['#5d85421c', '#eef2bd20']},
    water: {soort: 'rivier', bron: 3, verbreding: 22, monding: true,
      kleuren: {oever: '#c3bd94', ondiep: '#90c0c2', diep: '#438fa5', glans: '#c6e3d9'}},
    vegetatie: {soort: 'atlas-zones', profiel: GEMATIGD, kies: vegetatieKeuze, pogingen: 6000},
    bodem: {soort: 'asset-lagen', basis: '#89765a', lagen: ['#746247', '#b4a384', '#96977e', '#747d77', '#929f96'], dek: ['#606d45', '#a5a47a']}
  },
  model: {
    koppeling: 'stuwingsregen',
    invoer: {
      temperatuur: {standaard: 15, bereik: [-10, 35], soort: 'schematisch', bron: 'Vrij te kiezen begintemperatuur van het luchtpakketje; geen klimaatwaarde van een plek.'},
      rv: {standaard: 80, bereik: [1, 100], soort: 'schematisch', bron: 'Relatieve vochtigheid boven zee; vrij te kiezen.'},
      rvLand: {standaard: 50, bereik: [1, 100], soort: 'schematisch', bron: 'Landlucht bij aflandige wind; schematisch gekozen in de kern.'},
      berghoogte: {standaard: 1500, bereik: [0, 3000], soort: 'schematisch', bron: 'Hoogte van de modelberg in de doorsnede van 50 km.'},
      wind: {standaard: 'aanlandig', soort: 'schematisch', bron: 'Wind van zee of van land.'},
      efficientie: {standaard: 1, bereik: [0, 1], soort: 'schematisch', bron: 'Deel van nieuw condensaat dat uitregent; idealisatie.'}
    },
    ontbreekt: ['ijsfase', 'sneeuwvoorraad', 'bodemwater', 'grondwaterstroming', 'vegetatiewater', 'tijd en seizoenen']
  },
  animatie: {
    weer: 'model',
    overgangMs: 220,
    processen: {
      verdamping: {status: 'zoals-getekend', anker: [70, 410]},
      condensatie: {status: 'uit-model'},
      neerslag: {status: 'uit-model'},
      afstroming: {status: 'zoals-getekend', anker: [300, 600]},
      infiltratie: {status: 'zoals-getekend', anker: [910, 715]},
      grondwater: {status: 'zoals-getekend', anker: [690, 838]},
      transpiratie: {status: 'zoals-getekend', anker: [1110, 480]}
    }
  },
  didactiek: {
    titel: 'Gematigd voorbeeldlandschap',
    afbakening: 'Top volgt de invoer; dalvormen en afstanden zijn schematisch. Vegetatie: gematigd klimaatvoorbeeld. Wolkpositie en neerslag: berekend; omvang schematisch.',
    begroeiing: 'Dit is een gematigd zomerlandschap. In het laagland groeien vooral loofbomen. Hoger volgen gemengd bos, naaldbos, struiken en bergweiden. Op de hoogste hellingen blijven lage planten en rotsen over.'
  }
});

export const SCENES = Object.freeze(Object.fromEntries([GEMATIGDE_SCENE, ...REGIOSCENES].map(s => [s.id, s])));
export const scene = id => SCENES[id] || null;

/** Alle scènes van één locatie uit het register (bijvoorbeeld zomer en winter), zomer eerst. */
export const scenesVoor = locatieId => Object.values(SCENES).filter(s => s.geo.locatie === locatieId).sort((a, b) => (a.geo.seizoen === 'winter') - (b.geo.seizoen === 'winter'));
