/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, vloer } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: '../tekstverbanden/index.html', tekst: 'Tekstverbanden', waarom: 'Daar leer je hoe oorzaak, gevolg en doel bij elkaar horen.' }],
    snap: P('Zie een opdrachtwoord als een verkeersbord. Het zegt niet waar de vraag over gaat, maar <b>wat jij moet doen</b>. Rijd je de verkeerde kant op, dan krijg je geen punten, ook al weet je alles.', '<i>Noem</i>: maak een lijstje. <i>Verklaar</i>: vertel waarom. Zelfde onderwerp, ander antwoord.')
      + anim('nl-st-bord', 'Noem vraagt om een lijstje, verklaar vraagt om een reden.', [
        ['Een vraag over de zon. Wat moet je doen?', { ...Z(45, '…*g de_zon'), w: ['wegwijzer', 90, 184, { z: 1.4 }], z: ['zon', 230, 160, { z: 1.4 }] }],
        ['Noem: een kort lijstje.', { ...Z(45, '…:noem*3 drie_sterren'), w: ['wegwijzer', 90, 184, { z: 1.4, k: 3 }], a: ['ster', 180, 180], b: ['ster', 225, 180], c: ['ster', 270, 180] }],
        ['Verklaar: vertel waarom.', { ...Z(45, '…:verklaar*2 waarom_je_schaduw_ziet'), w: ['wegwijzer', 90, 184, { z: 1.4, k: 2 }], z: ['zon', 190, 130], p: ['pop', 250, 182], s: ['lijn', 256, 182, { dx: 60, dy: 0, d: 6 }] }]
      ])
  },
  'vb-gevolg': {
    snap: P('Zet een <i>oorzaak</i> en een <i>gevolg</i> op een rij: wat gebeurt er <b>eerst</b>? Dat is de oorzaak. Wat komt er <b>daarna</b>? Dat is het gevolg.', 'Je stoot tegen een glas (oorzaak). Het glas valt om (gevolg). Test: zet er <i>daardoor</i> tussen. <i>Je stoot tegen het glas. <b>Daardoor</b> valt het om.</i>')
      + anim('nl-st-glas', 'Iemand stoot tegen een glas. Daardoor valt het om.', [
        ['Eerst: de bal rolt naar het glas.', { ...Z(45, 'oorzaak*3 …*g'), a: ['bal', 90, 180], g: ['glas', 230, 180, { z: 1.4 }], ...vloer(182) }],
        ['De bal raakt het glas: de oorzaak.', { ...Z(45, 'oorzaak*3 …*g'), a: ['bal', 198, 180, { rot: 300 }], g: ['glas', 230, 180, { z: 1.4 }], ...vloer(182) }],
        ['Daardoor valt het glas om: het gevolg.', { ...Z(45, 'oorzaak*3 daardoor*t …:gevolg*2'), a: ['bal', 198, 180, { rot: 300 }], g: ['glas', 250, 190, { z: 1.4, rot: 90, v: 0 }], ...vloer(182) }]
      ])
  },
  ...geen({ 'vb-verklaar': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-vergelijk': 'Overeenkomsten én verschillen; dat staat er al met een voorbeeld.', 'vb-noem': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-hypothese': 'De volgorde van hypothese en conclusie staat bij Let op.', 'zo-doe-je-het': 'Vijf korte stappen die je bij elke toetsvraag kunt volgen.' }),
  vervolg: [{ naar: 'woordvorming.html?tab=uitleg', tekst: 'Woordvorming', waarom: 'Daar raad je de betekenis van een woord uit de delen.' }]
}
