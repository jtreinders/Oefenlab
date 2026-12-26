/** Didactische opgavengenerator: ideale verdunningen, pH/pKz/Kz en buffers. */
import {significantGoed} from '../../site/gedeeld/nakijken.js'; // afrondregel havo/vwo, besluit JT 24-12-2026
export const fmt=(n,d=2)=>Number(n).toFixed(d).replace('.',',');
const sci=n=>n.toExponential(2).replace('.',',').replace('e-',' × 10^−').replace('e+',' × 10^');
const types=['ph_uit_h','h_uit_ph','pkz_uit_kz','kz_uit_pkz','buffer_ph','buffer_h','buffer_verhouding','buffer_zuur','buffer_samenstellen_base','buffer_samenstellen_zuur'];
export function makeQuestion(level=1,rng=Math.random){
 const choices=level===1?types.slice(0,4):level===2?types.slice(0,6):types;
 const type=choices[Math.min(choices.length-1,Math.floor(rng()*choices.length))];
 const pH=2.5+Math.round(rng()*90)/10, pKz=3.5+Math.round(rng()*45)/10, ratio=[.25,.5,1,2,4][Math.floor(rng()*5)];
 let question,steps,answer,unit='',tolerance;
 switch(type){
 case 'ph_uit_h':{const H=10**(-pH);question=`De concentratie oxoniumionen is ${sci(H)} mol L⁻¹. Bereken de pH.`;steps=[['Schrijf de formule op','pH = −log[H₃O⁺]','formula'],['Vul de concentratie in',`pH = −log(${sci(H)})`,'substitute'],['Bereken de pH',`pH = ${fmt(pH)}`,'answer']];answer=pH;tolerance=.02;break;}
 case 'h_uit_ph':{question=`Een oplossing heeft pH = ${fmt(pH)}. Bereken [H₃O⁺] in mol L⁻¹.`;steps=[['Schrijf de omgekeerde formule op','[H₃O⁺] = 10^(−pH)','formula'],['Vul de pH in',`[H₃O⁺] = 10^(−${fmt(pH)})`,'substitute'],['Bereken de concentratie',`[H₃O⁺] = ${sci(10**(-pH))} mol L⁻¹`,'answer']];answer=10**(-pH);unit='mol L⁻¹';tolerance=.015;break;}
 case 'pkz_uit_kz':{let Kz=10**(-pKz);question=`Voor een zwak zuur geldt Kz = ${sci(Kz)}. Bereken pKz.`;steps=[['Schrijf de formule op','pKz = −log Kz','formula'],['Vul de zuurconstante in',`pKz = −log(${sci(Kz)})`,'substitute'],['Bereken pKz',`pKz = ${fmt(pKz)}`,'answer']];answer=pKz;tolerance=.02;break;}
 case 'kz_uit_pkz':{question=`Een zwak zuur heeft pKz = ${fmt(pKz)}. Bereken Kz.`;steps=[['Schrijf de omgekeerde formule op','Kz = 10^(−pKz)','formula'],['Vul de pKz in',`Kz = 10^(−${fmt(pKz)})`,'substitute'],['Bereken Kz',`Kz = ${sci(10**(-pKz))}`,'answer']];answer=10**(-pKz);tolerance=.015;break;}
 case 'buffer_ph':{const result=pKz+Math.log10(ratio);question=`Een buffer heeft pKz = ${fmt(pKz)} en [Z⁻]/[HZ] = ${fmt(ratio)}. Bereken de pH.`;steps=[['Herken de verhouding','De geconjugeerde base is Z⁻, het zwakke zuur HZ.','recognize'],['Schrijf de evenwichtsvoorwaarde','Kz = [Z⁻][H₃O⁺]/[HZ]','formula'],['Maak oxoniumionen vrij','[H₃O⁺] = Kz × [HZ]/[Z⁻]','rearrange'],['Bepaal de pH',`pH = pKz + log([Z⁻]/[HZ]) = ${fmt(pKz)} + log(${fmt(ratio)}) = ${fmt(result)}`,'answer']];answer=result;tolerance=.02;break;}
 case 'buffer_h':{const H=10**(-pKz)/ratio;question=`Een buffer heeft pKz = ${fmt(pKz)} en [Z⁻]/[HZ] = ${fmt(ratio)}. Bereken [H₃O⁺] in mol L⁻¹.`;steps=[['Herken zuur en base','Z⁻ is de geconjugeerde base; HZ is het zwakke zuur.','recognize'],['Schrijf de evenwichtsvoorwaarde','Kz = [Z⁻][H₃O⁺]/[HZ]','formula'],['Maak oxoniumionen vrij','[H₃O⁺] = Kz × [HZ]/[Z⁻]','rearrange'],['Bereken eerst Kz',`Kz = 10^(−${fmt(pKz)}) = ${sci(10**(-pKz))}`,'substitute'],['Bereken de concentratie',`[H₃O⁺] = ${sci(H)} mol L⁻¹`,'answer']];answer=H;unit='mol L⁻¹';tolerance=.015;break;}
 case 'buffer_verhouding':{const result=ratio;const pHBuffer=pKz+Math.log10(ratio);question=`Een buffer heeft pKz = ${fmt(pKz)} en pH = ${fmt(pHBuffer,3)}. Bereken [Z⁻]/[HZ]. Rond af op twee decimalen.`;steps=[['Start bij de evenwichtsvoorwaarde','Kz = [Z⁻][H₃O⁺]/[HZ]','formula'],['Herleid de verhouding','[Z⁻]/[HZ] = Kz/[H₃O⁺] = 10^(pH − pKz)','rearrange'],['Vul de waarden in',`[Z⁻]/[HZ] = 10^(${fmt(pHBuffer,3)} − ${fmt(pKz)})`,'substitute'],['Bepaal de verhouding',`[Z⁻]/[HZ] ≈ ${fmt(result)}`,'answer']];answer=result;tolerance=.02;break;}
 case 'buffer_zuur':{
   const base=[.10,.20,.40][Math.floor(rng()*3)],ph=pKz+Math.log10(ratio),acid=base/ratio;
   question=`Een buffer heeft pH = ${fmt(ph,3)} en pKz = ${fmt(pKz)}. De evenwichtsconcentratie [Z⁻] = ${fmt(base)} mol L⁻¹. Bereken [HZ] in mol L⁻¹.`;
   steps=[['Schrijf de evenwichtsvoorwaarde','Kz = [H₃O⁺][Z⁻]/[HZ]','formula'],['Herleid naar het zuur','[HZ] = [H₃O⁺][Z⁻]/Kz','rearrange'],['Vul de waarden in',`[HZ] = 10^(−${fmt(ph,3)}) × ${fmt(base)} / 10^(−${fmt(pKz)})`,'substitute'],['Bereken de zuurconcentratie',`[HZ] = ${sci(acid)} mol L⁻¹`,'answer']];
   answer=acid;unit='mol L⁻¹';tolerance=.015;break;
 }
 case 'buffer_samenstellen_base':
 case 'buffer_samenstellen_zuur':{
   const totalC=[.10,.20,.30][Math.floor(rng()*3)], volumeMl=[100,200,250,500][Math.floor(rng()*4)];
   const targetPH=pKz+Math.log10(ratio), totalMmol=totalC*volumeMl;
   const baseMmol=totalMmol*ratio/(1+ratio),acidMmol=totalMmol/(1+ratio);
   const askBase=type==='buffer_samenstellen_base';
   question=`Je wilt ${volumeMl} mL van een buffer maken met een totale concentratie [HZ] + [Z⁻] = ${fmt(totalC)} mol L⁻¹. De gewenste pH is ${fmt(targetPH,3)} en pKz = ${fmt(pKz)}. Bereken de benodigde hoeveelheid ${askBase?'geconjugeerde base Z⁻':'zwak zuur HZ'} in mmol. Neem aan dat mengen geen volumeverandering veroorzaakt.`;
   steps=[['Bepaal de gewenste verhouding',`[Z⁻]/[HZ] = 10^(pH − pKz) = 10^(${fmt(targetPH,3)} − ${fmt(pKz)}) ≈ ${fmt(10**(targetPH-pKz),3)}`,'formula'],
   ['Bereken de totale hoeveelheid',`n(totaal) = c(totaal) × V = ${fmt(totalC)} mol L⁻¹ × ${volumeMl} mL = ${fmt(totalMmol,2)} mmol`,'substitute'],
   ['Verdeel over zuur en base',`n(Z⁻) = n(totaal) × r/(1+r); n(HZ) = n(totaal)/(1+r), met r = [Z⁻]/[HZ]`,'rearrange'],
   ['Bereken de gevraagde hoeveelheid',`n(${askBase?'Z⁻':'HZ'}) = ${fmt(askBase?baseMmol:acidMmol,3)} mmol`,'answer']];
   answer=askBase?baseMmol:acidMmol;unit='mmol';tolerance=.015;break;
 }
 default:{const acid=[.10,.20,.40][Math.floor(rng()*3)],base=acid*ratio;const H=10**(-pKz)*acid/base;question=`Een buffer bevat [HZ] = ${fmt(acid)} mol L⁻¹ en [Z⁻] = ${fmt(base)} mol L⁻¹. pKz = ${fmt(pKz)}. Bereken [H₃O⁺] in mol L⁻¹.`;steps=[['Bepaal het zuur-basepaar','HZ is het zwakke zuur; Z⁻ zijn geconjugeerde base.','recognize'],['Evenwichtsvoorwaarde','Kz = [Z⁻][H₃O⁺]/[HZ]','formula'],['Omschrijven','[H₃O⁺] = Kz × [HZ]/[Z⁻]','rearrange'],['Invullen',`[H₃O⁺] = 10^(−${fmt(pKz)}) × ${fmt(acid)}/${fmt(base)}`,'substitute'],['Uitkomst',`[H₃O⁺] = ${sci(H)} mol L⁻¹`,'answer']];answer=H;unit='mol L⁻¹';tolerance=.015;break;}
 }
 return {type,question,steps,answer,unit,tolerance,level};
}
export function parseAnswer(input){const s=String(input).trim().replaceAll('−','-').replace(/\s/g,'').replace(',','.').replace(/[×·]/g,'*').replace(/10([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,e)=>'10^'+[...e].map(c=>c==='⁻'?'-':c==='⁺'?'+':'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/10\^([−-]?\d+)/g,(_,n)=>`1e${n.replace('−','-')}`);if(!s)return NaN;let m=s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\*(1e[+-]?\d+))?$/i);if(m)return Number(m[1])*(m[2]?Number(m[2]):1);return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)?Number(s):NaN;}
export function checkAnswer(q,input){const got=parseAnswer(input);if(!Number.isFinite(got))return {ok:false,reason:'Vul een geldig getal in. Gebruik eventueel 1,5e-5 voor de wetenschappelijke notatie.'};const absolute=['ph_uit_h','pkz_uit_kz','buffer_ph','buffer_verhouding'].includes(q.type);const ok=absolute?Math.abs(got-q.answer)<=q.tolerance:Math.abs(got-q.answer)/q.answer<=q.tolerance||significantGoed(q.answer,got);return {ok,reason:ok?'Correct.':absolute?'Controleer de logaritme, het teken en de volgorde van de verhouding.':'Controleer het minteken in de exponent, de formule en de eenheid.'};}
