/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`In het Nederlands zeg je: ik <b>heb</b> me gewassen. In het Frans <b>ben</b> je gewassen: ${e('je me suis lavé')}. Bij elk werkwoord met ${e('se')} is het ${e('être')}. Zonder uitzondering.`, `Leer ${e('me suis')} als één blokje. Dat scheelt nadenken: ${e("me suis, t'es, s'est")}.`)
      + anim('fr-wu-blok', 'Me en suis vormen samen een blokje voor lavé.', [
        ['Ik heb me gewassen.', { ...Z(45, 'je:ik h:heb*5 me*3 v:gewassen*4'), p: ['pop', 180, 182, { z: 1.1 }], r: ['regen', 180, 125] }],
        ['In het Frans geen hebben, maar zijn: suis.', { ...Z(45, 'je me*3 h:suis*2 v:lavé*4'), p: ['pop', 180, 182, { z: 1.1 }], r: ['regen', 180, 125] }],
        ['Me suis is één blokje.', { ...Z(45, 'je me*3 +h:suis*2 v:lavé*4'), p: ['pop', 180, 182, { z: 1.1, arm: 1 }] }]
      ]),
    voorkennis: [{ naar: 'wederkerend.html?tab=uitleg', tekst: 'Wederkerende werkwoorden: se laver', waarom: 'Daar leer je me, te en se in de tegenwoordige tijd.' }, { naar: 'passe-compose-etre.html?tab=uitleg', tekst: 'Passé composé met être', waarom: 'Wederkerende werkwoorden krijgen ook être.' }]
  },
  'vb-se': {
    snap: P(`Het blokje ${e('se sont')} laat zich niet openbreken. ${e('Ne')} en ${e('pas')} gaan dus om het hele blokje heen: ${e('ils ne se sont pas perdus')}.`, 'Zie het als een pakje: het touw gaat eromheen, niet ertussendoor.')
      + anim('fr-wu-pakje', 'Ne en pas gaan om het blokje se sont heen.', [
        ['Ils se sont perdus: ze zijn verdwaald.', { ...Z(45, 'ils se*3 +sont*2 perdus*4'), a: ['pop', 130, 182], b: ['pop', 165, 182, { k: 4 }], v: ['vraag', 148, 128], w: ['wegwijzer', 250, 182, { z: 1.2 }] }],
        ['Ne en pas mogen niet tussen se en sont.', { ...Z(45, 'ils …*g se*3 +sont*2 …2:…*g perdus*4'), a: ['pop', 130, 182], b: ['pop', 165, 182, { k: 4 }], w: ['wegwijzer', 250, 182, { z: 1.2 }] }],
        ['Eromheen: ils ne se sont pas perdus.', { ...Z(45, 'ils …:ne*1 se*3 +sont*2 …2:pas*1 perdus*4'), a: ['pop', 130, 182, { arm: 1 }], b: ['pop', 165, 182, { k: 4, arm: 1 }], w: ['wegwijzer', 250, 182, { z: 1.2 }] }]
      ])
  },
  ...geen({ 'vb-s-est': 'De extra e werkt net als bij elle est allée.', 'vb-nous': 'Het voornaamwoord past bij het onderwerp; dat staat er al.' }),
  'zo-doe-je-het': {
    meer: P(`Waarom krijgt ${e('elle s’est lavé les cheveux')} geen extra ${e('e')}? Vraag: <b>wat</b> heeft ze gewassen? Het haar, niet zichzelf. En ${e('les cheveux')} staat pas <b>achter</b> het deelwoord.`, `Bij ${e('elle s’est lavée')} heeft ze <b>zichzelf</b> gewassen. ${e('Se')} staat er al voor. Dan past het deelwoord zich wel aan.`)
      + anim('fr-wu-haar', 'Wast ze zichzelf, dan komt er een e bij. Wast ze haar haar, dan niet.', [
        ["Ze wast zichzelf: elle s'est lavée.", { ...Z(45, "elle s'est*2 lavé*4 +e*6"), p: ['pop', 180, 184, { z: 1.3, k: 6 }], k: ['kring', 180, 154, { b: 66, h: 80 }] }],
        ['Nu wast ze alleen haar haar. Wat wast ze?', { ...Z(45, "elle s'est*2 lavé*4 +e:…*g les_cheveux"), p: ['pop', 180, 184, { z: 1.3, k: 6 }], k: ['kring', 180, 131, { b: 50, h: 36 }] }],
        ["Dat staat erachter. Geen e: elle s'est lavé les cheveux.", { ...Z(45, "elle s'est*2 lavé*4 les_cheveux*3"), p: ['pop', 180, 184, { z: 1.3, k: 6 }], k: ['kring', 180, 131, { b: 50, h: 36 }] }]
      ])
  },
  vervolg: [
    { naar: 'passe-compose-imparfait.html?tab=uitleg', tekst: 'Passé composé of imparfait', waarom: 'Daar kies je tussen twee verleden tijden.' }
  ]
}
