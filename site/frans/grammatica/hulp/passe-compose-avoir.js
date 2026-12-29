/* Hulpteksten bij Uitleg van dit lab: `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   Uitleg en tekenhulp: bronnen/uitleghulp/README.md en gedeeld/taalbeeld.js. */
import { anim, Z, P, geen, taal } from '../../../gedeeld/taalbeeld.js';
const e = taal('fr');

export default {
  wat: {
    snap: P(`Het werkt net als in het Nederlands. <i>Ik heb gekookt</i> bestaat uit twee delen: een vorm van <b>hebben</b> en een <b>voltooid deelwoord</b>. In het Frans: ${e("j'ai cuisiné")}.`, `${e('Avoir')} verandert met de persoon mee. Het tweede deel blijft gelijk. En ${e('ge-')} bestaat niet in het Frans. Daar zit het teken achteraan: ${e('-é')}.`)
      + anim('fr-pa-koken', 'Ik heb gekookt wordt j’ai cuisiné. Bij een andere persoon verandert alleen avoir.', [
        ['Ik heb gekookt: twee delen.', { ...Z(45, "ik:ik h:heb*2 v:gekookt*3"), p: ['pop', 150, 182], t: ['taart', 215, 182, { z: 1.2 }] }],
        ["In het Frans ook: j'ai cuisiné.", { ...Z(45, "ik:j' +h:ai*2 v:cuisiné*3"), p: ['pop', 150, 182], t: ['taart', 215, 182, { z: 1.2 }] }],
        ['Een ander: tu as cuisiné. Alleen avoir verandert.', { ...Z(45, "ik:tu h:as*2 v:cuisiné*3"), p: ['pop', 150, 182, { k: 4 }], t: ['taart', 215, 182, { z: 1.2 }] }]
      ]),
    voorkennis: [{ naar: 'avoir.html?tab=uitleg', tekst: 'avoir: j’ai, tu as, il a …', waarom: 'Je hebt ai, as en a nodig. Die oefen je daar.' }]
  },
  ...geen({ 'vb-j-ai': 'Zelfde punt als bij de uitleg bovenaan; de spelling staat bij Zo doe je het.', 'vb-avons': 'Een vaste regel voor werkwoorden op -ir; dat staat er al.', 'vb-a': 'Een onregelmatige vorm om te leren; dat staat er al.' }),
  'zo-doe-je-het': {
    snap: P(`${e('-er')} en ${e('-é')} klinken hetzelfde. Je oor helpt dus niet. Gebruik een Nederlandse truc: vul <i>gekookt</i> of <i>koken</i> in.`, `Past <b>gekookt</b>? Schrijf ${e('-é')}: ${e("j'ai cuisiné")}. Past <b>koken</b>? Schrijf ${e('-er')}: ${e('je veux cuisiner')}. Na ${e('avoir')} is het dus altijd ${e('-é')}.`)
      + anim('fr-pa-truc', 'Na avoir past gekookt, dus é. Na veux past koken, dus er.', [
        ['Je hoort twee keer hetzelfde. Wat schrijf je?', { ...Z(45, "a:j'ai b:cuisin*3 +c:…*g"), ...Z(105, 'd:je_veux f:cuisin*3 +g:…*g'), o: ['oor', 40, 95, { z: 1.2 }] }],
        ['Ik heb gekookt: -é.', { ...Z(45, "a:j'ai b:cuisin*3 +c:é*2^gekookt"), ...Z(105, 'd:je_veux f:cuisin*3 +g:…*g'), o: ['oor', 40, 95, { z: 1.2 }] }],
        ['Ik wil koken: -er.', { ...Z(45, "a:j'ai b:cuisin*3 +c:é*2^gekookt"), ...Z(105, 'd:je_veux f:cuisin*3 +g:er*4^koken'), o: ['oor', 40, 95, { z: 1.2 }] }]
      ])
  },
  vervolg: [{ naar: 'passe-compose-etre.html?tab=uitleg', tekst: 'Passé composé met être', waarom: 'Daar leer je de werkwoorden van gaan en komen.' }, { naar: 'passe-compose-imparfait.html?tab=uitleg', tekst: 'Passé composé of imparfait', waarom: 'Daar kies je tussen twee verleden tijden.' }]
}
