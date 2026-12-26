/** Eigen examencasussen voor 6 vwo: zuur-baseherkenning, reactie, molbalans en pH.
 * Gebruik van een ideaal monoprotisch buffersysteem; géén boekopgaven overgenomen.
 */
import {significantGoed,cijfersVan} from '../../site/gedeeld/nakijken.js'; // afrondregel havo/vwo, besluit JT 24-12-2026
// Bij een molbalans (mmol) geldt de afrondregel alleen als het antwoord zelf geen rond getal is: 100 bij 101 mmol is geen afronding maar een vergeten stap.
const afgerond=(antwoord,waarde,unit)=>unit!=='pH'&&(unit!=='mmol'||cijfersVan(antwoord)>3)&&significantGoed(antwoord,waarde);
import {parseAnswer} from './rekenleerpad.mjs';
const PAIRS=[
 {name:'ethaanzuur/acetaat',acid:'CH₃COOH',base:'CH₃COO⁻',pKa:4.76},
 {name:'melkzuur/lactaat',acid:'C₃H₆O₃',base:'C₃H₅O₃⁻',pKa:3.86},
 {name:'ammonium/ammoniak',acid:'NH₄⁺',base:'NH₃',pKa:9.25}
];
const choose=(a,rng)=>a[Math.min(a.length-1,Math.floor(rng()*a.length))];
export function makeCombinedCase(rng=Math.random){
 const pair=choose(PAIRS,rng),kind=choose(['acid','base'],rng),volume=choose([100,200,250,500],rng);
 const cAcid=choose([0.10,0.12,0.16,0.20],rng),cBase=choose([0.10,0.12,0.16,0.20],rng);
 const initialAcid=cAcid*volume,initialBase=cBase*volume;
 const added=choose([1,2,3,4],rng); // mmol; minimum beginhoeveelheid is 10 mmol
 const finalAcid=initialAcid+(kind==='acid'?added:-added),finalBase=initialBase+(kind==='acid'?-added:added);
 const h=10**(-pair.pKa)*finalAcid/finalBase;
 const ph=-Math.log10(h);
 const equation=kind==='acid'?`${pair.base} + H₃O⁺ → ${pair.acid} + H₂O`:`${pair.acid} + OH⁻ → ${pair.base} + H₂O`;
 const target=kind==='acid'?'sterk zuur':'sterke base';
 const clean=n=>n.toFixed(2).replace('.',',');
 return {
  pair,kind,volume,cAcid,cBase,added,initialAcid,initialBase,finalAcid,finalBase,h,ph,equation,
  text:`Een leerling onderzoekt ${volume} mL van een ${pair.name}-buffer. [zuurvorm] = ${clean(cAcid)} mol L⁻¹ en [basevorm] = ${clean(cBase)} mol L⁻¹. De pKz is ${clean(pair.pKa)}. De leerling voegt ${added} mmol ${target} toe. Het volume verandert daarbij niet. Gebruik de ideale bufferbenadering.`,
  checks:[
   {type:'choice',prompt:'Welk paar vormt de buffer?',options:[`${pair.acid} / ${pair.base}`,`${pair.acid} / H₂O`,`H₃O⁺ / OH⁻`],correct:0,why:`${pair.acid} en ${pair.base} verschillen één H⁺.`},
   {type:'choice',prompt:'Welke reactie treedt op bij de toevoeging?',options:[equation,kind==='acid'?`${pair.acid} + H₃O⁺ → ${pair.base} + H₂O`:`${pair.base} + OH⁻ → ${pair.acid} + H₂O`,`${pair.acid} + ${pair.base} → H₂O`],correct:0,why:`De toegevoegde stof wordt opgevangen in de reactie ${equation}.`},
   {type:'numeric',prompt:'Bereken de hoeveelheid zuurvorm na de reactie (mmol).',answer:finalAcid,unit:'mmol',why:`Begin: ${clean(initialAcid)} mmol. ${kind==='acid'?'Er ontstaat':'Er wordt verbruikt'} ${added} mmol zuurvorm. Eind: ${clean(finalAcid)} mmol.`},
   {type:'numeric',prompt:'Bereken de hoeveelheid basevorm na de reactie (mmol).',answer:finalBase,unit:'mmol',why:`Begin: ${clean(initialBase)} mmol. ${kind==='acid'?'Er wordt verbruikt':'Er ontstaat'} ${added} mmol basevorm. Eind: ${clean(finalBase)} mmol.`},
   {type:'numeric',prompt:'Bereken [H₃O⁺] (mol L⁻¹) met Kz en de concentratieverhouding.',answer:h,unit:'mol L⁻¹',why:`[H₃O⁺] = 10^(−pKz) × n(zuurvorm)/n(basevorm) = ${h.toExponential(3)} mol L⁻¹.`},
   {type:'numeric',prompt:'Bereken de uiteindelijke pH.',answer:ph,unit:'pH',why:`pH = −log[H₃O⁺] = ${clean(ph)}.`},
   {type:'choice',prompt:'Welke verklaring past bij de verandering van de pH?',options:[kind==='acid'?'De basevorm vangt H₃O⁺ op; de pH daalt beperkt.':'De zuurvorm vangt OH⁻ op; de pH stijgt beperkt.',kind==='acid'?'Het toegevoegde zuur reageert niet en de pH verandert exact niet.':'De toegevoegde base reageert niet en de pH verandert exact niet.','Er ontstaat een volledig nieuw bufferpaar.'],correct:0,why:`Bij een toevoeging van ${target} reageert vooral de aanwezige ${kind==='acid'?'basevorm':'zuurvorm'}. De buffer onderdrukt, maar verhindert niet, de pH-verandering.`}
  ]
 };
}
export function gradeCombinedStep(step,response){
 if(step.type==='choice'){const ok=response!==null&&response!==undefined&&Number(response)===step.correct;return {ok,feedback:ok?'Correct. '+step.why:response===null||response===undefined?'Kies eerst een antwoord.':'Niet goed. Kijk welke deeltjes één H⁺ verschillen en wat er wordt toegevoegd. Probeer het nog eens.'};}
 const str=String(response).trim(),value=parseAnswer(response);
 if(!str||!Number.isFinite(value))return {ok:false,feedback:'Voer een getal in, bijvoorbeeld 3,6e-5 of 3,6×10^-5.'};
 const tolerance=step.unit==='pH'?0.015:Math.abs(step.answer)*.015;
 const ok=Math.abs(value-step.answer)<=tolerance||afgerond(step.answer,value,step.unit);
 return {ok,feedback:ok?'Correct. '+step.why:'Controleer de verhouding, de hoeveelheid stof, de eenheid en de afronding. De volgende stap wordt nog niet vrijgegeven.'};
}
