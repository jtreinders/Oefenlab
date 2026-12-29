/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  wat: { voorkennis: [{ naar: 'zinsopbouw.html?tab=uitleg', tekst: 'Zinsopbouw en zinslengte', waarom: 'Daar leer je een zin goed opbouwen.' }],
    snap: P('Lees dit hardop: <i>De kat sliep. De kat werd wakker. De kat had honger.</i> Na drie keer <i>de kat</i> ben je het zat. Je weet nu wel over wie het gaat.', 'Noem de kat één keer. Gebruik daarna een invaller, zoals <b>hij</b> of <b>het dier</b>: <i>De kat sliep. Hij werd wakker en had honger.</i>')
      + anim('nl-bf-kat', 'Drie keer de kat wordt één keer de kat en daarna hij.', [
        ['Drie keer de kat.', { ...Z(30, 'a:de_kat*2 sliep'), ...Z(68, 'b:de_kat*2 werd_wakker'), ...Z(106, 'c:de_kat*2 had_honger'), k: ['kat', 180, 188, { z: 1.2 }] }],
        ['De tweede wordt hij.', { ...Z(30, 'a:de_kat*2 sliep'), ...Z(68, 'b:hij*4 werd_wakker'), ...Z(106, 'c:de_kat*2 had_honger'), k: ['kat', 180, 188, { z: 1.2 }] }],
        ['En de derde valt weg met en.', { ...Z(30, 'a:de_kat*2 sliep'), ...Z(68, 'b:hij*4 werd_wakker c:en*4 had_honger'), k: ['kat', 180, 188, { z: 1.2 }] }]
      ])
  },
  'vb-weg': {
    snap: P('<i>Opeten</i> is één woord in twee stukken. In <i>Ik zal alles <b>op</b> moeten <b>eten</b></i> staat er een ander werkwoord tussen. Je lezer moet het woord zelf weer in elkaar zetten.', 'Schuif de stukken naar elkaar toe: <i>Ik zal alles moeten <b>opeten</b>.</i> Dat leest makkelijker.')
      + anim('nl-bf-op', 'Op schuift over moeten heen naar eten.', [
        ['Op en eten staan uit elkaar.', { ...Z(45, 'ik_zal_alles op*2 moeten*5 eten*2'), a: ['appel', 140, 180], b: ['peer', 180, 180], c: ['brood', 230, 180] }],
        ['Op springt over moeten heen.', { ...Z(45, 'ik_zal_alles moeten*5 op*2 eten*2'), a: ['appel', 140, 180], b: ['peer', 180, 180] }],
        ['Nu is het weer één woord: opeten.', { ...Z(45, 'ik_zal_alles moeten*5 op*2 +eten*2'), v: ['vink', 180, 160, { z: 1.4 }] }]
      ])
  },
  ...geen({ 'vb-neem': 'Een vast begin voor een voorbeeld; dat staat er al.', 'vb-zoals': 'Een vast woord voor een voorbeeld; dat staat er al.', 'zo-doe-je-het': 'Elke stap hoort bij een regel uit de tabel, met een voorbeeld erbij.' }),
  vervolg: [{ naar: 'stijlfouten.html?tab=uitleg', tekst: 'Stijlfouten', waarom: 'Daar haal je veelgemaakte fouten uit een zin.' }]
}
