/** Oorspronkelijke oefencasus, gebaseerd op vaardigheden §17.2; geen boekopgaven overgenomen. */
import {significantGoed,cijfersVan} from '../../site/gedeeld/nakijken.js'; // afrondregel havo/vwo, besluit JT 24-12-2026
// Bij een molbalans (mmol) geldt de afrondregel alleen als het antwoord zelf geen rond getal is: 100 bij 101 mmol is geen afronding maar een vergeten stap.
const afgerond=(antwoord,waarde,unit)=>unit!=='pH'&&(unit!=='mmol'||cijfersVan(antwoord)>3)&&significantGoed(antwoord,waarde);
import {parseAnswer} from './rekenleerpad.mjs';
const round=(x,d=2)=>Number(x.toFixed(d));
const choose=(items,rng)=>items[Math.floor(rng()*items.length)];
export function maakExamenopgave(rng=Math.random){
 const pair=choose([{name:'ethaanzuur/acetaat',pKz:4.76},{name:'ammonium/ammoniak',pKz:9.25},{name:'melkzuur/lactaat',pKz:3.86}],rng);
 const kind=choose(['zuur','base','bereiden','omgekeerd'],rng);
 const p=pair.pKz;
 if(kind==='zuur'||kind==='base'){
  const v=choose([100,200,250,500],rng),ca=choose([.08,.10,.12,.16],rng),cb=choose([.10,.12,.15,.20],rng);
  const na=ca*v,nb=cb*v,add=choose([1,2,3,4],rng); // mol/L × mL = mmol
  const a=kind==='zuur'?na+add:na-add,b=kind==='zuur'?nb-add:nb+add;
  if(a<=0||b<=0)return maakExamenopgave(rng);
  const ans=p+Math.log10(b/a);
  return {kind,skill:'toevoeging',title:kind==='zuur'?'Sterk zuur toevoegen':'Sterke base toevoegen',story:`Je hebt ${v} mL ${pair.name}-buffer met [HZ] = ${ca.toFixed(3).replace('.',',')} mol L⁻¹ en [Z⁻] = ${cb.toFixed(3).replace('.',',')} mol L⁻¹. pKz = ${p.toFixed(2).replace('.',',')}. Voeg ${add.toFixed(2).replace('.',',')} mmol ${kind==='zuur'?'sterk zuur':'sterke base'} toe. Verwaarloos volumeverandering. Bereken de nieuwe pH.`,answer:ans,unit:'pH',steps:[{label:'Beginhoeveelheid HZ (mmol)',answer:na,unit:'mmol',explain:'n = c × V, waarbij mol L⁻¹ × mL = mmol.',hint:'Gebruik de opgegeven concentratie HZ en het beginvolume.'},{label:'Beginhoeveelheid Z⁻ (mmol)',answer:nb,unit:'mmol',explain:'n(Z⁻) = c(Z⁻) × V.',hint:'Bereken de hoeveelheid geconjugeerde base.'},{label:'Hoeveelheid HZ na reactie (mmol)',answer:a,unit:'mmol',explain:kind==='zuur'?'H₃O⁺ zet Z⁻ om in HZ.':'OH⁻ zet HZ om in Z⁻.',hint:'Stel eerst de reactievergelijking op.'},{label:'Hoeveelheid Z⁻ na reactie (mmol)',answer:b,unit:'mmol',explain:'Controleer de molbalans en de omzetting van 1 : 1.',hint:'Het ene deeltje neemt evenveel af als het andere toeneemt.'},{label:'Nieuwe pH',answer:ans,unit:'pH',explain:'Via Kz = [H₃O⁺][Z⁻]/[HZ]; dus pH = pKz + log(n(Z⁻)/n(HZ)).',hint:'Gebruik de nieuwe hoeveelheden in de evenwichtsvoorwaarde.'}]};
 }
 if(kind==='bereiden'){
  const v=choose([200,250,500],rng),c=choose([.10,.15,.20],rng),delta=choose([-.3,-.2,.2,.3],rng),target=round(p+delta,2),r=10**delta,n=c*v;
  const acid=n/(1+r),base=n-acid;
  return {kind,skill:'bereiden',title:'Een buffer samenstellen',story:`Maak ${v} mL ${pair.name}-buffer met totale bufferconcentratie ${c.toFixed(3).replace('.',',')} mol L⁻¹ en gewenste pH ${target.toFixed(2).replace('.',',')}. pKz = ${p.toFixed(2).replace('.',',')}. Bereken hoeveel mmol HZ en Z⁻ nodig zijn. Ga uit van ideale omstandigheden.`,answer:acid,unit:'mmol',steps:[{label:'Verhouding n(Z⁻)/n(HZ)',answer:r,unit:'verhouding',explain:'De verhouding volgt uit 10^(pH − pKz).',hint:'Leid deze verhouding af uit de evenwichtsvoorwaarde.'},{label:'Totale hoeveelheid stof (mmol)',answer:n,unit:'mmol',explain:'n(totaal) = c × V.',hint:'Zet het volume om; mol/L × mL geeft mmol.'},{label:'Hoeveelheid HZ (mmol)',answer:acid,unit:'mmol',explain:'n(HZ) = n(totaal)/(1+r).',hint:'n(HZ) + n(Z⁻) = n(totaal).'}, {label:'Hoeveelheid Z⁻ (mmol)',answer:base,unit:'mmol',explain:'n(Z⁻) = n(totaal) − n(HZ).',hint:'Gebruik de molbalans.'}]};
 }
 const ph=round(p+choose([-.35,-.2,.2,.35],rng),2),cb=choose([.04,.08,.10,.16],rng),h=10**(-ph),k=10**(-p),ca=h*cb/k;
 return {kind,skill:'omgekeerd',title:'Onbekende zuurconcentratie',story:`Bij een ${pair.name}-buffer meet je pH ${ph.toFixed(2).replace('.',',')}. De pKz is ${p.toFixed(2).replace('.',',')} en [Z⁻] = ${cb.toFixed(3).replace('.',',')} mol L⁻¹. Bereken de evenwichtsconcentratie [HZ].`,answer:ca,unit:'mol L⁻¹',steps:[{label:'[H₃O⁺] (mol L⁻¹)',answer:h,unit:'mol L⁻¹',hint:'Gebruik 10^(−pH).',explain:'[H₃O⁺] = 10^(−pH).'}, {label:'Kz',answer:k,unit:'mol L⁻¹',hint:'Gebruik 10^(−pKz).',explain:'Kz = 10^(−pKz).'}, {label:'[HZ] (mol L⁻¹)',answer:ca,unit:'mol L⁻¹',hint:'Herleid de evenwichtsvoorwaarde.',explain:'[HZ] = [H₃O⁺][Z⁻]/Kz.'}]};
}
export function beoordeelGetal(answer,raw,unit){const x=parseAnswer(raw);if(!Number.isFinite(x))return {ok:false,message:'Vul een geldig getal in (bijv. 1,8e-5).'};const tol=unit==='pH'?0.015:Math.abs(answer)*.015;const ok=Math.abs(x-answer)<=tol||afgerond(answer,x,unit);return {ok,message:ok?'Correct.':'Controleer je berekening, eenheid en afronding.'}}
export function volgendeHulpniveau(current,history){const last=history.slice(-3);if(last.length===3&&last.every(x=>x.correctFirst&&x.hints===0))return Math.min(2,current+1);if(history.length&& !history.at(-1).correctFirst)return Math.max(0,current-1);return current;}

// Een zelfstandige bereidingsopgave vraagt twee eindantwoorden. Beide blijven
// verplicht, ook wanneer de voorgeschreven tussenstappen zijn afgebouwd.
export function examenStappen(question,level){
 return level===2?question.steps.slice(question.kind==='bereiden'?-2:-1):question.steps;
}
