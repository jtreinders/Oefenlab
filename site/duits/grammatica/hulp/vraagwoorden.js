/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('de');
export default {
  wat: {
    snap: P(`Twee woorden houden je voor de gek. Duits ${e('wer')} klinkt als <i>weer</i>, maar betekent <i>wie</i>. En Duits ${e('wie')} ziet eruit als <i>wie</i>, maar betekent <i>hoe</i>.`, `Zo onthoud je het: ${e('wer')} eindigt op een r, net als ${e('er')} (hij). Het gaat dus over een persoon.`)
      + anim('de-vw-wer', 'Wer hoort bij een persoon, wie bij hoe iets gaat.', [
        ['Wie zingt daar? Je zoekt een persoon.', { ...Z(45, 'w:…*g singt da ?*t'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['wer: de r van er. Wer singt da?', { ...Z(45, 'w:wer*2 singt da ?*t'), p: ['pop', 180, 182, { arm: 1 }] }],
        ['Hoe zingt hij? Dat is wie. Wie singt er?', { ...Z(45, 'w:wie*4 singt da:er ?*t'), p: ['pop', 180, 182, { arm: 1 }], g: ['geluid', 205, 160] }]
      ]),
    voorkennis: [{ naar: 'sein-haben.html?tab=uitleg', tekst: 'sein en haben', waarom: 'Daar leer je bist, ist en sind. Die staan vaak in een vraag.' }]
  },
  'vb-wohin': {
    snap: P(`In ${e('wohin')} zit ${e('hin')}: van hier weg, ernaartoe. In ${e('woher')} zit ${e('her')}: naar hier toe, ervandaan. Bij ${e('wo')} staat alles stil.`, `Het Nederlands doet dat ook: <i>waar</i>, <i>waarheen</i>, <i>waarvandaan</i>. Alleen zeg je in het Nederlands vaak kortweg <i>waar ga je heen?</i>`)
      + anim('de-vw-hin', 'De auto staat stil bij wo, rijdt weg bij wohin en komt aan bij woher.', [
        ['De auto staat stil: wo?', { ...Z(45, 'wo*5'), h: ['huis', 180, 182, { z: 1.2 }], a: ['auto', 110, 182] }],
        ['De auto rijdt ernaartoe: wohin?', { ...Z(45, 'wo*5 +h:hin*2'), h: ['huis', 290, 182, { z: 1.2 }], a: ['auto', 100, 182], p: ['pijl', 135, 160, { dx: 90, dy: 0 }] }],
        ['De auto komt ervandaan: woher?', { ...Z(45, 'wo*5 +h:her*4'), h: ['huis', 60, 182, { z: 1.2 }], a: ['auto', 260, 182], p: ['pijl', 110, 160, { dx: 90, dy: 0 }] }]
      ])
  },
  ...geen({ 'vb-wer': 'Wer en wie worden uitgelegd bij de uitleg bovenaan.', 'vb-woher': 'Zelfde punt als bij wohin, waar de hulp staat.', 'vb-wie': 'Wer en wie worden uitgelegd bij de uitleg bovenaan.' }),
  'zo-doe-je-het': {
    meer: P(`Je kunt een vraag ook verpakken in een andere zin, bijvoorbeeld als je het netjes wilt vragen: ${e('Wissen Sie, wo der Markt ist?')} Dan gaat het werkwoord naar het einde.`, `Vergelijk: <i>Waar <b>is</b> de markt?</i> en <i>Weet u waar de markt <b>is</b>?</i> Het Nederlands doet precies hetzelfde.`)
      + anim('de-vw-inpakken', 'In de ingepakte vraag springt ist naar het einde.', [
        ['Een gewone vraag: het werkwoord staat vooraan.', { ...Z(45, 'wo:Wo*3 ist*2 der Markt ?*t'), p: ['pop', 180, 182, { wijst: 1 }] }],
        ['Je pakt de vraag in: Wissen Sie …', { ...Z(45, 'Wissen*5 Sie*5 ,*t'), ...Z(95, 'wo*3 ist*2 der Markt ?*t'), p: ['pop', 180, 190, { wijst: 1 }] }],
        ['Nu springt ist naar het einde.', { ...Z(45, 'Wissen*5 Sie*5 ,*t'), ...Z(95, 'wo*3 der Markt ist*2 ?*t'), p: ['pop', 180, 190, { wijst: 1 }] }]
      ])
  },
  vervolg: [{ naar: 'woordvolgorde.html?tab=uitleg', tekst: 'Woordvolgorde', waarom: 'Daar oefen je de plek van het werkwoord.' }, { naar: 'keuzevoorzetsels.html?tab=uitleg', tekst: 'Keuzevoorzetsels', waarom: 'Ook daar vraag je je af: wo of wohin?' }]
}
