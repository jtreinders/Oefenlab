/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen } from '../../../gedeeld/taalbeeld.js';

export default {
  'vb-morgens': { voorkennis: [{ naar: 'volledige-zinnen.html?tab=uitleg', tekst: 'Volledige zinnen', waarom: 'Daar leer je waar een zin begint en eindigt.' }],
    snap: P('<i>’s</i> is een restje van het oude woord <i>des</i>. Het is te klein om een hoofdletter te dragen. Daarom geeft het de hoofdletter door aan zijn buurman.', '<i>’s Winters is het koud.</i> Staat het midden in de zin? Dan is er geen hoofdletter nodig: <i>Het is ’s winters koud.</i>')
      + anim('nl-hl-s', 'De hoofdletter springt van ’s naar het volgende woord.', [
        ['De zin begint met ’s. Wie krijgt de hoofdletter?', { ...Z(45, '’s*2 w:w*3 +inters is_het_koud'), k: ['kroon', 90, 110], s: ['sneeuw', 180, 185, { z: 1.2 }] }],
        ['’s is te klein. Hij geeft hem door.', { ...Z(45, '’s*2 w:w*3 +inters is_het_koud'), k: ['kroon', 118, 105], s: ['sneeuw', 180, 185, { z: 1.2 }] }],
        ['’s Winters is het koud.', { ...Z(45, '’s*2 w:W*4 +inters is_het_koud'), s: ['sneeuw', 180, 185, { z: 1.2 }], v: ['vink', 260, 160] }]
      ])
  },
  'vb-engelse': {
    snap: P('Zoek de naam die erin verstopt zit. In <i>Duits brood</i> zit <b>Duitsland</b>. Dat is een naam. De hoofdletter blijft plakken, ook als het woord langer of korter wordt.', 'In <i>zomerjas</i> zit <i>zomer</i>. Dat is geen naam, want er is elk jaar weer een zomer. Dus een kleine letter.')
      + anim('nl-hl-duits', 'In Duits zit de naam Duitsland, in zomerjas zit geen naam.', [
        ['Duitsland is een naam.', { ...Z(45, 'D*2 +uits*3 +land*5'), v: ['vlag', 180, 182, { z: 1.6, t: 'de' }] }],
        ['Duits brood: de hoofdletter blijft.', { ...Z(45, 'D*2 +uits*3 brood'), v: ['vlag', 120, 182, { z: 1.4, t: 'de' }], b: ['brood', 230, 182, { z: 1.4 }] }],
        ['Zomerjas: zomer is geen naam. Kleine letter.', { ...Z(45, 'z*5 +omer*5 +jas'), j: ['jas', 200, 182, { z: 1.3 }], z: ['zon', 120, 160] }]
      ])
  },
  'vb-van': {
    snap: P('Kijk wat er <b>voor</b> <i>van</i> staat. Staat de voornaam er? Dan begint de naam al met een hoofdletter en is <i>van</i> klein: <i>Piet van Dam</i>.', 'Is er geen voornaam? Dan is <i>Van</i> het begin van de naam en krijgt het de hoofdletter: <i>meneer Van Dam</i>. Het woord <i>meneer</i> hoort niet bij de naam.')
      + anim('nl-hl-van', 'Met een voornaam ervoor is van klein, zonder voornaam groot.', [
        ['Piet staat vooraan. Van mag klein.', { ...Z(45, 'piet:Piet*2 v:van*3 Dam*3'), p: ['pop', 180, 182, { z: 1.3 }] }],
        ['De voornaam gaat weg.', { ...Z(45, 'v:…*g Dam*3'), p: ['pop', 180, 182, { z: 1.3 }] }],
        ['Nu begint de naam met Van: hoofdletter.', { ...Z(45, 'meneer*5 v:Van*2 Dam*3'), p: ['pop', 180, 182, { z: 1.3 }], h: ['hoed', 180, 123] }]
      ])
  },
  ...geen({ wat: 'De regels staan kort in de tabel; de lastige gevallen hebben hulp bij de voorbeelden.', 'vb-bjorn': 'Namen en het begin van de zin; dat staat er al.', 'vb-juli': 'Een vaste regel: maanden krijgen een kleine letter.', 'zo-doe-je-het': 'De stappen zijn korte regels; de lastige gevallen hebben hulp bij de voorbeelden.' }),
  vervolg: [{ naar: 'leestekens.html?tab=uitleg', tekst: 'Komma, dubbele punt en aanhalingstekens', waarom: 'Daar ga je verder met de komma, de dubbele punt en aanhalingstekens.' }]
}
