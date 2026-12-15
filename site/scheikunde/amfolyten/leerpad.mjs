// Leerpad Amfolyten: zes stappen met gegenereerde vragen. Puur (geen DOM), zodat het te testen is.
// Elke vraag: {soort:'keuze',vraag,opties,goed,hint,uitleg} of {soort:'getal',vraag,antwoord,rel,abs,hint,uitleg}.
import {STELSELS,AMFOLYTEN,KW,constanten,fracties,benadering} from './stelsels.mjs';

export const RONDE=6, BEHEERST=5;
export const STAPPEN=[
 {id:'herken',titel:'Amfolyten herkennen',zin:'Kan het deeltje een H⁺ afstaan én opnemen?',ex:'HCO₃⁻: ja · CO₃²⁻: nee'},
 {id:'reacties',titel:'Reacties met water',zin:'Stel de reactie als zuur en als base op.',ex:'H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + H₃O⁺'},
 {id:'zuurbase',titel:'Zuur of base?',zin:'Vergelijk Kz met Kb = Kw / Kz van de vorige stap.',ex:'HCO₃⁻: Kb > Kz → basisch'},
 {id:'diagram',titel:'Verdelingsdiagram',zin:'Welke vorm overheerst bij een pH? Hoe groot is de verhouding?',ex:'[base]/[zuur] = 10^(pH − pKz)'},
 {id:'rekenen',titel:'Rekenen',zin:'pH, [H₃O⁺], pKz en de pH van een amfolytoplossing.',ex:'pH ≈ ½(pKz₁ + pKz₂)'},
 {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle stappen door elkaar.',ex:'mix'}
];

// Kleine, voorspelbare toevalsgenerator (mulberry32).
export function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const kies=(r,lijst)=>lijst[Math.floor(r()*lijst.length)];
function schud(r,lijst){const a=lijst.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Keuzevraag met geschudde opties; goed = index van het juiste antwoord na het schudden.
function keuze(r,vraag,juist,fout,hint,uitleg){const opties=schud(r,[juist,...fout]);return {soort:'keuze',vraag,opties,goed:opties.indexOf(juist),hint,uitleg}}

// Getallen netjes in het Nederlands: komma en machten van tien.
const SUB=['₀','₁','₂','₃','₄'];
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
export function komma(x,d=2){return x.toFixed(d).replace('.',',').replace('-','−')}
export function wet(x,sig=3){if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x))),m=x/10**e;if(e>=-2&&e<=3)return komma(x,Math.max(0,sig-1-e));return komma(m,sig-1)+' × 10'+String(e).split('').map(c=>SUP[c]).join('')}

const NIET=['CO₃²⁻','PO₄³⁻','SO₄²⁻','H₃PO₄','H₂CO₃','Na⁺','Cl⁻','NH₄⁺'];
// HSO₄⁻ staat bewust in geen van beide lijsten: formeel een amfolyt, maar in water praktisch alleen zuur (zie Uitleg).
const WEL=['HCO₃⁻','H₂PO₄⁻','HPO₄²⁻','H₂O','HS⁻'];

const GEN={
 herken(r){
  const t=Math.floor(r()*4);
  if(t===0){const j=kies(r,WEL);return keuze(r,'Welk deeltje is een amfolyt?',j,schud(r,NIET).slice(0,3),'Een amfolyt heeft een H⁺ om af te staan én kan een H⁺ opnemen.',`${j} kan een H⁺ afstaan en een H⁺ opnemen. De andere deeltjes kunnen er maar één van, of geen van beide.`)}
  if(t===1){const f=kies(r,NIET);return keuze(r,'Welk deeltje is géén amfolyt?',f,schud(r,WEL).slice(0,3),'Kijk of het deeltje een H heeft om af te staan, én of het nog een H⁺ kan opnemen.',`${f} kan een H⁺ alleen afstaan of alleen opnemen (of geen van beide). Dan is het geen amfolyt.`)}
  if(t===2){const a=kies(r,AMFOLYTEN),s=STELSELS[a.stelsel],af=r()<.5,juist=s.formules[a.vorm+(af?1:-1)];
   const fout=[...new Set([...s.formules.filter(x=>x!==juist&&x!==a.formule),'H₃O⁺','OH⁻',a.formule])].filter(x=>x!==juist);
   return keuze(r,`Wat ontstaat er als ${a.formule} een H⁺ ${af?'afstaat':'opneemt'}?`,juist,schud(r,fout).slice(0,3),af?'Afstaan: één H minder en één minlading meer.':'Opnemen: één H meer en één minlading minder.',`${a.formule} ${af?'−':'+'} H⁺ → ${juist}.`)}
  return keuze(r,'Wat maakt HCO₃⁻ tot een amfolyt?','Het kan zowel H⁺ opnemen als afstaan.',['Het reageert uitsluitend als zuur.','Het is een neutraal molecuul.','Het bevat een metaalion.'],'Denk aan de twee reacties van HCO₃⁻ met water.','HCO₃⁻ kan reageren tot CO₃²⁻ (proton afstaan) of tot H₂CO₃ (proton opnemen).');
 },
 reacties(r){
  const a=kies(r,AMFOLYTEN.filter(x=>x.id!=='hgly')),s=STELSELS[a.stelsel],A=s.formules[a.vorm-1],B=s.formules[a.vorm+1],X=a.formule,zuur=r()<.5;
  const alsZuur=`${X} + H₂O ⇌ ${B} + H₃O⁺`,alsBase=`${X} + H₂O ⇌ ${A} + OH⁻`,fout1=`${X} + H₂O ⇌ ${B} + OH⁻`,fout2=`${X} + H₂O ⇌ ${A} + H₃O⁺`;
  if(r()<.25){const juist=zuur?B:A;return keuze(r,`Wat is het geconjugeerde ${zuur?'base':'zuur'} van ${X}?`,juist,schud(r,[...new Set([zuur?A:B,'H₃O⁺','OH⁻',X])].filter(x=>x!==juist)).slice(0,3),zuur?'De geconjugeerde base heeft één H⁺ minder.':'Het geconjugeerde zuur heeft één H⁺ meer.',`${X} ${zuur?'− H⁺ → '+B:'+ H⁺ → '+A}.`)}
  return keuze(r,`Welke vergelijking laat zien dat ${X} als ${zuur?'zuur':'base'} met water reageert?`,zuur?alsZuur:alsBase,[zuur?alsBase:alsZuur,fout1,fout2],zuur?'Een zuur staat een H⁺ af aan water: er ontstaat H₃O⁺.':'Een base neemt een H⁺ op van water: er blijft OH⁻ over.',zuur?`${X} staat een H⁺ af en wordt ${B}. Water neemt het op en wordt H₃O⁺.`:`${X} neemt een H⁺ op en wordt ${A}. Water verliest een H⁺ en wordt OH⁻.`);
 },
 zuurbase(r){
  const a=kies(r,AMFOLYTEN),k=constanten(a.id),pV=komma(k.pKzVorig),pN=komma(k.pKzVolgend),t=Math.floor(r()*3);
  const info=`Voor ${a.formule}: de pKz van de vorige stap is ${pV}, die van ${a.formule} zelf is ${pN}.`;
  if(t===0)return {soort:'getal',vraag:`${info} Bereken Kb van ${a.formule}.`,antwoord:k.kb,rel:.025,abs:0,hint:`Kb = Kw / Kz van de vorige stap = 1,0 × 10⁻¹⁴ / 10^(−${pV}).`,uitleg:`Kb = 10⁻¹⁴ / 10^(−${pV}) = ${wet(k.kb)}.`};
  if(t===1)return {soort:'getal',vraag:`${info} Bereken Kz van ${a.formule}.`,antwoord:k.kz,rel:.025,abs:0,hint:`Kz = 10^(−pKz) = 10^(−${pN}).`,uitleg:`Kz = 10^(−${pN}) = ${wet(k.kz)}.`};
  const juist=k.overheerst==='zuur'?'Vooral als zuur: de oplossing is zuur.':'Vooral als base: de oplossing is basisch.';
  return keuze(r,`${info} Hoe reageert ${a.formule} vooral in water?`,juist,[k.overheerst==='zuur'?'Vooral als base: de oplossing is basisch.':'Vooral als zuur: de oplossing is zuur.','Zuur en base precies even sterk: de pH is altijd 7.'],'Bereken Kz = 10^(−pKz) en Kb = Kw / Kz van de vorige stap. De grootste wint.',`Kz = ${wet(k.kz)} en Kb = ${wet(k.kb)}. ${k.overheerst==='zuur'?'Kz is groter: zuurgedrag overheerst.':'Kb is groter: basegedrag overheerst.'}`);
 },
 diagram(r){
  const t=Math.floor(r()*4),id=kies(r,['carbonaat','fosfaat','glycine']),s=STELSELS[id];
  if(t===3)return keuze(r,'Bij pH = pKz van een protolysestap: wat geldt dan in het ideale model?','De aangrenzende zuur- en basevorm hebben gelijke concentraties.',['Er zijn geen oxoniumionen.','Alle vormen hebben altijd gelijke concentraties.','De zuurvorm is tien keer zo groot.'],'Kz = [H₃O⁺] · [base] / [zuur]. Wat volgt als [H₃O⁺] = Kz?','Uit Kz = [H₃O⁺][base]/[zuur] volgt bij [H₃O⁺] = Kz dat [base] = [zuur].');
  if(t===2)return keuze(r,`Wat gebeurt er in het ${s.naam} als de ingestelde pH stijgt?`,'De verder gedeprotoneerde vormen nemen toe.',['De sterker geprotoneerde vormen nemen toe.','Alle vormen verdwijnen.','De verdeling blijft gelijk.'],'Bij een hoge pH zijn er weinig H₃O⁺-ionen om H⁺ aan af te geven.','Bij hogere pH verschuift de verdeling naar vormen met minder gebonden protonen.');
  let ph;do{ph=Math.round(r()*1400)/100}while(s.pKas.some(p=>Math.abs(ph-p)<.4));
  if(t===0){const f=fracties(ph,s.pKas),i=f.indexOf(Math.max(...f));return keuze(r,`Het ${s.naam} heeft pKz = ${s.pKas.map(p=>komma(p)).join('; ')}. Welke vorm heeft bij pH = ${komma(ph)} de grootste fractie?`,s.vormen[i],s.vormen.filter((_,j)=>j!==i).slice(0,3),'Tussen twee opeenvolgende pKz-waarden overheerst de vorm die daar tussen hoort. Onder de eerste pKz: de meest geprotoneerde vorm.',`pH ${komma(ph)} ligt ${i===0?'onder pKz₁':i===s.pKas.length?'boven de laatste pKz':'tussen pKz'+SUB[i]+' en pKz'+SUB[i+1]}: ${s.vormen[i]} overheerst.`)}
  const j=Math.floor(r()*s.pKas.length),p=s.pKas[j],zuur=s.formules[j],base=s.formules[j+1],v=10**(ph-p);
  return {soort:'getal',vraag:`Het ${s.naam}, ingestelde pH = ${komma(ph)}, pKz = ${komma(p)}. Bereken de verhouding [${base}]/[${zuur}].`,antwoord:v,rel:.025,abs:0,hint:'[base]/[zuur] = Kz / [H₃O⁺] = 10^(pH − pKz).',uitleg:`10^(${komma(ph)} − ${komma(p)}) = ${wet(v)}.`};
 },
 rekenen(r){
  const t=Math.floor(r()*4);
  if(t===0){const ph=Math.round((2+r()*10)*100)/100,h=10**-ph;return {soort:'getal',vraag:`Bereken [H₃O⁺] in mol/L bij pH = ${komma(ph)}.`,antwoord:h,rel:.025,abs:0,hint:`[H₃O⁺] = 10^(−pH) = 10^(−${komma(ph)}).`,uitleg:`[H₃O⁺] = ${wet(h)} mol/L.`}}
  if(t===1){const m=Math.round((1+r()*8.9)*10)/10,e=-Math.floor(3+r()*10),kz=m*10**e,p=-Math.log10(kz);return {soort:'getal',vraag:`Kz = ${komma(m,1)} × 10${String(e).split('').map(c=>SUP[c]).join('')}. Bereken pKz in twee decimalen.`,antwoord:p,rel:0,abs:.0051,hint:'pKz = −log(Kz).',uitleg:`pKz = −log(${wet(kz,2)}) = ${komma(p)}.`}}
  if(t===2){const v=kies(r,[0.1,0.25,0.5,2,4,5,10]),pk=7.21,ph=pk+Math.log10(v);return {soort:'getal',vraag:`De verhouding [HPO₄²⁻]/[H₂PO₄⁻] is ${komma(v,v<1?2:0)}. pKz₂ = 7,21. Bereken de pH in twee decimalen.`,antwoord:ph,rel:0,abs:.0051,hint:'pH = pKz₂ + log(verhouding).',uitleg:`pH = 7,21 + log(${komma(v,v<1?2:0)}) = ${komma(ph)}.`}}
  const a=kies(r,AMFOLYTEN.filter(x=>x.id!=='hso4')),k=constanten(a.id),b=benadering(a.id);
  return {soort:'getal',vraag:`Benader de pH van een oplossing van ${a.zout} (0,10 mol/L) met ½(pKz₁ + pKz₂). Gebruik ${komma(k.pKzVorig)} en ${komma(k.pKzVolgend)}. Rond af op twee decimalen.`,antwoord:b,rel:0,abs:.0051,hint:`Bereken (${komma(k.pKzVorig)} + ${komma(k.pKzVolgend)}) / 2.`,uitleg:`pH ≈ (${komma(k.pKzVorig)} + ${komma(k.pKzVolgend)}) / 2 = ${komma(b)}.`};
 }
};
export function maakVraag(stap,seed){const r=rng(seed);const id=stap==='mix'?kies(r,['herken','reacties','zuurbase','diagram','rekenen']):stap;if(!GEN[id])throw RangeError('Onbekende stap');const q=GEN[id](r);q.stap=id;return q}
export {KW};
