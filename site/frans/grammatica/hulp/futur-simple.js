/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, tijdlijn, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`In het Nederlands zet je er een extra woord bij: ik <b>zal</b> zingen. In het Frans zit <i>zal</i> vast aan het werkwoord, als een staart.`, `Neem het hele werkwoord ${e('chanter')} en plak er ${e('-ai')} achter: ${e('je chanterai')}. Eén woord dus: ik zal zingen.`)
      + anim('fr-fs-staart', 'Het woord zal wordt in het Frans de staart ai achter chanter.', [
        ['Nederlands: ik zal zingen. Drie woorden.', { ...Z(45, 'je:ik ai:zal*2 v:zingen*3'), p: ['pop', 160, 180], m: ['geluid', 190, 180] }],
        ['Frans: het hele werkwoord chanter.', { ...Z(45, 'je ai:…*g v:chanter*3'), p: ['pop', 160, 180], m: ['geluid', 190, 180] }],
        ['Zal gaat als staart erachter: je chanterai.', { ...Z(45, 'je v:chanter*3 +ai*2'), p: ['pop', 160, 180, { arm: 1 }], m: ['geluid', 195, 180, { z: 1.4 }] }]
      ]),
    meer: P(`De staarten komen niet uit de lucht vallen. Het zijn oude vormen van ${e('avoir')}: ${e('ai, as, a, ont')}. Lang geleden zei men zoiets als <i>ik heb te zingen</i>. Dat groeide aan elkaar.`, `Ken je ${e('avoir')}, dan ken je de futur dus al bijna. Alleen ${e('-ons')} en ${e('-ez')} zijn korter dan ${e('avons')} en ${e('avez')}.`)
      + anim('fr-fs-avoir', 'De vormen van avoir schuiven achter het werkwoord.', [
        ['Een rijtje van avoir.', { ...Z(40, "a1:j'ai*2"), ...Z(80, 'a2:tu_as*2'), ...Z(120, 'a3:il_a*2'), ...Z(160, 'a4:ils_ont*2') }],
        ['Zet er een heel werkwoord voor.', { ...Z(40, 'v1:chanter*3 a1:ai*2'), ...Z(80, 'v2:chanter*3 a2:as*2'), ...Z(120, 'v3:chanter*3 a3:a*2'), ...Z(160, 'v4:chanter*3 a4:ont*2') }],
        ['Ze groeien aan elkaar: de futur simple.', { ...Z(40, 'v1:chanter*3 +a1:ai*2'), ...Z(80, 'v2:chanter*3 +a2:as*2'), ...Z(120, 'v3:chanter*3 +a3:a*2'), ...Z(160, 'v4:chanter*3 +a4:ont*2') }]
      ]),
    voorkennis: [{ naar: 'avoir.html?tab=uitleg', tekst: 'avoir: j’ai, tu as, il a …', waarom: 'De uitgangen lijken op ai, as en a. Die leer je daar.' }]
  },
  ...geen({ 'vb-travaillerai': 'Zelfde punt als bij de uitleg bovenaan, waar de hulp staat.', 'vb-prendrons': 'Eén letter eraf; dat staat er al.', 'vb-fera': 'De eigen stammen moet je leren; ze staan in de lijst.' }),
  'zo-doe-je-het': {
    snap: P(`Lijken ${e('je chantais')} en ${e('je chanterai')} op elkaar? Zoek de ${e('r')} vlak voor de uitgang. Zie die ${e('r')} als een raket naar de toekomst.`, `Geen ${e('r')}: vroeger. Wel een ${e('r')}: later. Let op bij ${e('parler')}: daar zit ook een ${e('r')} in de stam. Kijk dus alleen vlak voor de uitgang.`)
      + anim('fr-fs-r', 'Zonder r staat het woord bij vroeger, met r bij later.', [
        ['Je chantais: geen r voor de uitgang. Vroeger.', { ...Z(40, 'je chante:chant*3 +ai:ais*5'), ...tijdlijn(150, 180), p: ['pop', 70, 148] }],
        ['Er komt een r in.', { ...Z(40, 'je chante*3 +r*2 +ai:…*g'), ...tijdlijn(150, 180), p: ['pop', 70, 148], r: ['raket', 120, 148] }],
        ['Je chanterai: met een r. Later.', { ...Z(40, 'je chante*3 +r*2 +ai*5'), ...tijdlijn(150, 180), p: ['pop', 270, 148], r: ['raket', 320, 148] }]
      ])
  },
  vervolg: [{ naar: 'conditionnel.html?tab=uitleg', tekst: 'Conditionnel', waarom: 'Die gebruikt dezelfde stam met een r.' }]
}
