// Uitleg stap voor stap: voor elke amfolyt dezelfde zeven stappen, met een beeld dat meeloopt.
// Alle getallen komen uit het model in stelsels.mjs.
import {STELSELS,amfolyt,constanten,reactie,amfolytOplossing,benadering,fracties} from './stelsels.mjs';
import {komma,wet,tienMin,SUB} from './getallen.mjs';
const ph=(id,c=.1)=>amfolytOplossing(id,c).pH;
// Wat er bijzonder is aan deze amfolyt; staat bij de laatste stap.
export const BIJZONDER={
 hco3:'Let op: opgelost CO₂ en H₂CO₃ tellen samen als één vorm. Daarom heet pKz₁ = 6,35 een schijnbare waarde.',
 h2po4:'H₂PO₄⁻ en HPO₄²⁻ samen vormen de fosfaatbuffer in je cellen. Eén amfolyt alleen is nog geen buffer.',
 hpo4:'H₂PO₄⁻ en HPO₄²⁻ zijn allebei amfolyten, maar de ene oplossing is zuur en de andere basisch.',
 hso3:'SO₂(aq) en H₂SO₃ tellen samen als één vorm, net als bij koolzuur.',
 hc2o4:`Hier werkt de benadering minder goed. H₂C₂O₄ is een vrij sterk zuur: Kz₁ is niet veel kleiner dan de concentratie. De benadering geeft ${komma(benadering('hc2o4'))}, het model ${komma(ph('hc2o4'))}.`,
 h2cit:`De pKz-waarden van citroenzuur liggen dicht bij elkaar. De lijnen lopen daarom door elkaar: H₂Cit⁻ komt nooit boven ${Math.ceil(100*Math.max(...Array.from({length:1401},(_,i)=>fracties(i/100,STELSELS.citraat.pKas)[1])))}%.`,
 hcit:'Citroenzuur geeft twee amfolyten. Anders dan bij fosfaat zijn ze allebei vooral een zuur.',
 hgly:'HGly is een zwitterion: ⁺H₃N–CH₂–COO⁻. De ⁺NH₃-groep kan een H⁺ afstaan, de COO⁻-groep kan er een opnemen. Bij pH 5,97 is de gemiddelde lading nul. Dat heet het iso-elektrisch punt.',
 hso4:'HSO₄⁻ is een tegenvoorbeeld. Op papier is het een amfolyt. Maar H₂SO₄ is een sterk zuur, dus HSO₄⁻ neemt in water bijna nooit een H⁺ op. De benadering met ½(pKz₁ + pKz₂) werkt hier niet.'
};
export function uitlegStappen(id){
 const a=amfolyt(id),s=STELSELS[a.stelsel],k=constanten(id),X=a.formule,z=reactie(id,'zuur'),b=reactie(id,'base'),i=a.vorm,zuur=k.overheerst==='zuur';
 const pV=komma(k.pKzVorig),pN=komma(k.pKzVolgend),pH=ph(id),goedBenaderd=a.benadering!==false;
 return [
  {id:'am-herken',titel:'Herken de amfolyt',tekst:`${X} kan een H⁺ afstaan. Dan ontstaat ${z.product}. Het kan ook een H⁺ opnemen. Dan ontstaat ${b.product}. Een deeltje dat allebei kan, heet een **amfolyt**.`,beeld:{type:'schema',midden:X,links:b.product,rechts:z.product}},
  {id:'am-zuur',titel:'Als zuur',tekst:`Een zuur staat een H⁺ af. Kijk naar de H⁺ met de gele rand: die gaat van ${X} naar water. Water wordt H₃O⁺.`,vergelijking:z.tekst,beeld:{type:'reactie',id,rol:'zuur'}},
  {id:'am-base',titel:'Als base',tekst:`Een base neemt een H⁺ op. Nu geeft water een H⁺ aan ${X}. Er blijft OH⁻ over.`,vergelijking:b.tekst,beeld:{type:'reactie',id,rol:'base'}},
  {id:'am-kz',titel:'Bereken Kz',tekst:`Als zuur zet ${X} de stap **erna**: naar ${z.product}. Daar hoort pKz${SUB[i+1]} = ${pN} bij.`,vergelijking:`Kz = ${tienMin(k.pKzVolgend)} = ${wet(k.kz)}`,beeld:{type:'ladder',id,markeer:'kz'}},
  {id:'am-kb',titel:'Bereken Kb',tekst:`Als base gaat ${X} terug naar ${b.product}. Dat is de stap **ervoor**, met pKz${SUB[i]} = ${pV}. Gebruik Kb = Kw / Kz${SUB[i]}.`,vergelijking:`Kb = 10⁻¹⁴ / ${tienMin(k.pKzVorig)} = ${wet(k.kb)}`,beeld:{type:'ladder',id,markeer:'kb'}},
  {id:'am-vergelijk',titel:'Vergelijk en trek een conclusie',tekst:`${zuur?'Kz is groter dan Kb. Het zuurgedrag wint: de oplossing is **zuur**.':'Kb is groter dan Kz. Het basegedrag wint: de oplossing is **basisch**.'} Het model geeft pH ${komma(pH)} bij 0,10 mol/L ${a.zout}.`+(goedBenaderd?` Benadering: ½ × (${pV} + ${pN}) = ${komma(benadering(id))}.`:''),beeld:{type:'k',id}},
  {id:'am-verdeling',titel:'Bekijk de verdeling',tekst:`De streep staat bij pH ${komma(pH)}, de pH van de oplossing. Waar de lijnen van twee opeenvolgende vormen elkaar kruisen, is de pH gelijk aan de pKz van die stap. ${BIJZONDER[id]}`,beeld:{type:'diagram',stelsel:a.stelsel,ph:Math.max(0,Math.min(14,pH))}}
 ];
}
