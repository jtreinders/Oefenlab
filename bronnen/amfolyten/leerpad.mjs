// Leerpad Amfolyten: zes stappen met gegenereerde vragen. Puur (geen DOM), zodat het te testen is.
// Elke vraag: {soort:'keuze',vraag,opties,goed,hint,uitleg} of {soort:'getal',vraag,antwoord,rel,abs,hint,uitleg},
// met voorstap (tussenvraag, alleen bij veel hulp), beeld (vóór het antwoord, verklapt niets) en na (beeld erna).
import {STELSELS,AMFOLYTEN,KW,constanten,fracties,benadering,reactie} from './stelsels.mjs';
import {komma,wet,macht,SUB} from './getallen.mjs';
export {komma,wet,KW};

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
export function schud(r,lijst){const a=lijst.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Keuzevraag met geschudde opties; goed = index van het juiste antwoord na het schudden.
function keuze(r,vraag,juist,fout,hint,uitleg,extra={}){const opties=schud(r,[juist,...fout]);return {soort:'keuze',vraag,opties,goed:opties.indexOf(juist),hint,uitleg,...extra}}
const tussen=(r,vraag,juist,fout,hint)=>{const opties=schud(r,[juist,...fout]);return {vraag,opties,goed:opties.indexOf(juist),hint}};

// Geen amfolyt, met de reden.
export const NIET={'CO₃²⁻':'heeft geen H om af te staan','PO₄³⁻':'heeft geen H om af te staan','SO₄²⁻':'heeft geen H om af te staan','C₂O₄²⁻':'heeft geen H om af te staan',
 'H₃PO₄':'neemt in water geen H⁺ op','H₂CO₃':'neemt in water geen H⁺ op','NH₄⁺':'kan geen H⁺ meer opnemen','Na⁺':'heeft geen H en neemt ook geen H⁺ op','Cl⁻':'heeft geen H en neemt in water geen H⁺ op'};
// Amfolyt, met [na opnemen, na afstaan]. HSO₄⁻ staat bewust in geen van beide lijsten: formeel een amfolyt,
// maar in water praktisch alleen zuur (zie Uitleg). HS⁻ ook niet: Zuren en basen rekent dat tot de basen.
export const WEL={'HCO₃⁻':['H₂CO₃','CO₃²⁻'],'H₂PO₄⁻':['H₃PO₄','HPO₄²⁻'],'HPO₄²⁻':['H₂PO₄⁻','PO₄³⁻'],'HSO₃⁻':['H₂SO₃','SO₃²⁻'],'HC₂O₄⁻':['H₂C₂O₄','C₂O₄²⁻'],'H₂O':['H₃O⁺','OH⁻']};
const IN_LEERPAD=AMFOLYTEN.filter(a=>a.leerpad!==false);
const schema=f=>({type:'schema',midden:f,links:WEL[f][0],rechts:WEL[f][1]});
const schemaVan=a=>({type:'schema',midden:a.formule,links:reactie(a.id,'base').product,rechts:reactie(a.id,'zuur').product});
const vraagteken=onder=>({type:'leeg',t:'?',onder});

const GEN={
 herken(r){
  const t=Math.floor(r()*4);
  if(t===0){const j=kies(r,Object.keys(WEL)),fout=schud(r,Object.keys(NIET)).slice(0,3);return keuze(r,'Welk deeltje is een amfolyt?',j,fout,'Een amfolyt heeft een H⁺ om af te staan én kan een H⁺ opnemen.',`${j} kan een H⁺ afstaan en een H⁺ opnemen. ${fout[0]} niet: dat deeltje ${NIET[fout[0]]}.`,{beeld:vraagteken('Kan het een H⁺ afstaan én opnemen?'),na:schema(j)})}
  if(t===1){const f=kies(r,Object.keys(NIET));return keuze(r,'Welk deeltje is géén amfolyt?',f,schud(r,Object.keys(WEL)).slice(0,3),'Kijk of het deeltje een H heeft om af te staan, én of het nog een H⁺ kan opnemen.',`${f} ${NIET[f]}. Dan is het geen amfolyt.`,{beeld:vraagteken('Welk deeltje kan maar één kant op?'),na:{type:'leeg',t:f,onder:NIET[f]}})}
  if(t===2){const a=kies(r,IN_LEERPAD),s=STELSELS[a.stelsel],af=r()<.5,juist=s.formules[a.vorm+(af?1:-1)];
   const fout=[...new Set([...s.formules.filter(x=>x!==juist&&x!==a.formule),'H₃O⁺','OH⁻',a.formule])].filter(x=>x!==juist);
   return keuze(r,`Wat ontstaat er als ${a.formule} een H⁺ ${af?'afstaat':'opneemt'}?`,juist,schud(r,fout).slice(0,3),af?'Afstaan: één H minder en de lading wordt één lager.':'Opnemen: één H meer en de lading wordt één hoger.',`${a.formule} ${af?'−':'+'} H⁺ → ${juist}.`,
    {beeld:{type:'schema',midden:a.formule,links:'?',rechts:'?'},na:schemaVan(a),voorstap:tussen(r,`Wat verandert er als een deeltje een H⁺ ${af?'afstaat':'opneemt'}?`,af?'Eén H minder, de lading wordt één lager.':'Eén H meer, de lading wordt één hoger.',[af?'Eén H meer, de lading wordt één hoger.':'Eén H minder, de lading wordt één lager.','Eén H anders, de lading blijft gelijk.'],'Een H⁺ heeft lading 1+. Die lading gaat mee.')})}
  return keuze(r,'Wat maakt HCO₃⁻ tot een amfolyt?','Het kan zowel H⁺ opnemen als afstaan.',['Het reageert uitsluitend als zuur.','Het is een neutraal molecuul.','Het bevat een metaalion.'],'Denk aan de twee reacties van HCO₃⁻ met water.','HCO₃⁻ kan reageren tot CO₃²⁻ (proton afstaan) of tot H₂CO₃ (proton opnemen).',{beeld:{type:'schema',midden:'HCO₃⁻',links:'?',rechts:'?'},na:schema('HCO₃⁻')});
 },
 reacties(r){
  const a=kies(r,IN_LEERPAD),X=a.formule,zuur=r()<.5,z=reactie(a.id,'zuur'),b=reactie(a.id,'base'),A=b.product,B=z.product;
  const extra={beeld:{type:'schema',midden:X,links:'?',rechts:'?'}};
  if(r()<.25){const juist=zuur?B:A;return keuze(r,`Wat is ${zuur?'de geconjugeerde base':'het geconjugeerde zuur'} van ${X}?`,juist,schud(r,[...new Set([zuur?A:B,'H₃O⁺','OH⁻',X])].filter(x=>x!==juist)).slice(0,3),zuur?'De geconjugeerde base heeft één H⁺ minder.':'Het geconjugeerde zuur heeft één H⁺ meer.',`${X} ${zuur?'− H⁺ → '+B:'+ H⁺ → '+A}.`,{...extra,na:schemaVan(a)})}
  const fout1=`${X} + H₂O ⇌ ${B} + OH⁻`,fout2=`${X} + H₂O ⇌ ${A} + H₃O⁺`;
  return keuze(r,`Welke vergelijking laat zien dat ${X} als ${zuur?'zuur':'base'} met water reageert?`,zuur?z.tekst:b.tekst,[zuur?b.tekst:z.tekst,fout1,fout2],zuur?'Een zuur staat een H⁺ af aan water: er ontstaat H₃O⁺.':'Een base neemt een H⁺ op van water: er blijft OH⁻ over.',zuur?`${X} staat een H⁺ af en wordt ${B}. Water neemt het op en wordt H₃O⁺.`:`${X} neemt een H⁺ op en wordt ${A}. Water verliest een H⁺ en wordt OH⁻.`,
   {...extra,na:{type:'reactie',id:a.id,rol:zuur?'zuur':'base'},voorstap:tussen(r,`${X} reageert als ${zuur?'zuur':'base'}. Wat doet het deeltje dan?`,zuur?'Het staat een H⁺ af aan water.':'Het neemt een H⁺ op van water.',[zuur?'Het neemt een H⁺ op van water.':'Het staat een H⁺ af aan water.','Het lost alleen op.'],'Zuur = H⁺ afstaan. Base = H⁺ opnemen.')});
 },
 zuurbase(r){
  const a=kies(r,IN_LEERPAD),k=constanten(a.id),pV=komma(k.pKzVorig),pN=komma(k.pKzVolgend),t=Math.floor(r()*3);
  const info=`Voor ${a.formule}: de pKz van de vorige stap is ${pV}, die van ${a.formule} zelf is ${pN}.`;
  const extra={beeld:{type:'ladder',id:a.id},na:{type:'k',id:a.id}};
  const welke=(vraag,juist,fout,hint)=>tussen(r,vraag,juist,[fout,'Het gemiddelde van die twee'],hint);
  if(t===0)return {soort:'getal',vraag:`${info} Bereken Kb van ${a.formule}.`,antwoord:k.kb,rel:.025,abs:0,hint:`Kb = Kw / Kz van de vorige stap = 1,0 × 10⁻¹⁴ / 10^(−${pV}).`,uitleg:`Kb = 10⁻¹⁴ / 10^(−${pV}) = ${wet(k.kb)}.`,...extra,voorstap:welke(`Welke pKz gebruik je voor Kb van ${a.formule}?`,`${pV} (de stap ervoor)`,`${pN} (de stap erna)`,'Als base gaat het deeltje terug naar de vorige vorm. Dan hoort de stap ervoor erbij.')};
  if(t===1)return {soort:'getal',vraag:`${info} Bereken Kz van ${a.formule}.`,antwoord:k.kz,rel:.025,abs:0,hint:`Kz = 10^(−pKz) = 10^(−${pN}).`,uitleg:`Kz = 10^(−${pN}) = ${wet(k.kz)}.`,...extra,voorstap:welke(`Welke pKz gebruik je voor Kz van ${a.formule}?`,`${pN} (de stap erna)`,`${pV} (de stap ervoor)`,'Als zuur staat het deeltje zelf een H⁺ af. Dat is de volgende stap.')};
  const zuur=k.overheerst==='zuur',juist=zuur?'Vooral als zuur: de oplossing is zuur.':'Vooral als base: de oplossing is basisch.';
  return keuze(r,`${info} Hoe reageert ${a.formule} vooral in water?`,juist,[zuur?'Vooral als base: de oplossing is basisch.':'Vooral als zuur: de oplossing is zuur.','Zuur en base precies even sterk: de pH is altijd 7.'],'Bereken Kz = 10^(−pKz) en Kb = Kw / Kz van de vorige stap. De grootste wint.',`Kz = ${wet(k.kz)} en Kb = ${wet(k.kb)}. ${zuur?'Kz is groter: zuurgedrag overheerst.':'Kb is groter: basegedrag overheerst.'}`,
   {...extra,voorstap:tussen(r,'Welke twee constanten vergelijk je?',`Kz = 10^(−${pN}) en Kb = 10⁻¹⁴ / 10^(−${pV})`,[`Kz = 10^(−${pV}) en Kb = 10⁻¹⁴ / 10^(−${pN})`,`Kz = 10^(−${pN}) en Kb = 10⁻¹⁴ / 10^(−${pN})`],'Kz hoort bij de stap erna. Kb hoort bij de stap ervoor.')});
 },
 diagram(r){
  const t=Math.floor(r()*4),id=kies(r,['carbonaat','fosfaat','glycine','sulfiet','oxalaat','citraat']),s=STELSELS[id];
  if(t===3)return keuze(r,'Bij pH = pKz van een protolysestap: wat geldt dan in het ideale model?','De aangrenzende zuur- en basevorm hebben gelijke concentraties.',['Er zijn geen oxoniumionen.','Alle vormen hebben altijd gelijke concentraties.','De zuurvorm is tien keer zo groot.'],'Kz = [H₃O⁺] · [base] / [zuur]. Wat volgt als [H₃O⁺] = Kz?','Uit Kz = [H₃O⁺][base]/[zuur] volgt bij [H₃O⁺] = Kz dat [base] = [zuur].',{beeld:{type:'diagram',stelsel:id,ph:s.pKas[1],lijnen:false},na:{type:'diagram',stelsel:id,ph:s.pKas[1]}});
  if(t===2)return keuze(r,`Wat gebeurt er in het ${s.naam} als de ingestelde pH stijgt?`,'De vormen met minder H⁺ nemen toe.',['De vormen met meer H⁺ nemen toe.','Alle vormen verdwijnen.','De verdeling blijft gelijk.'],'Bij een hoge pH is [H₃O⁺] klein. Dan staan deeltjes makkelijker een H⁺ af.','Bij hogere pH verschuift de verdeling naar vormen met minder gebonden protonen.',{beeld:{type:'diagram',stelsel:id,lijnen:false},na:{type:'diagram',stelsel:id}});
  let ph;do{ph=Math.round(r()*1400)/100}while(s.pKas.some(p=>Math.abs(ph-p)<.4));
  const extra={beeld:{type:'diagram',stelsel:id,ph,lijnen:false},na:{type:'diagram',stelsel:id,ph}};
  if(t===0){const i=s.pKas.filter(p=>p<ph).length,waar=j=>j===0?'Onder pKz₁':j===s.pKas.length?`Boven pKz${SUB[j]}`:`Tussen pKz${SUB[j]} en pKz${SUB[j+1]}`;
   return keuze(r,`Het ${s.naam} heeft pKz = ${s.pKas.map(p=>komma(p)).join('; ')}. Welke vorm heeft bij pH = ${komma(ph)} de grootste fractie?`,s.vormen[i],s.vormen.filter((_,j)=>j!==i).slice(0,3),'Tussen twee opeenvolgende pKz-waarden overheerst de vorm die daar tussen hoort. Onder de eerste pKz: de vorm met de meeste H⁺.',`pH ${komma(ph)} ligt ${waar(i).toLowerCase().replaceAll('pkz','pKz')}: ${s.vormen[i]} overheerst.`,
    {...extra,voorstap:tussen(r,`Waar ligt pH ${komma(ph)}?`,waar(i),s.vormen.map((_,j)=>j).filter(j=>j!==i).map(waar),'Vergelijk de pH met elke pKz.')})}
  const j=Math.floor(r()*s.pKas.length),p=s.pKas[j],zuur=s.formules[j],base=s.formules[j+1],v=10**(ph-p);
  return {soort:'getal',vraag:`Het ${s.naam}, ingestelde pH = ${komma(ph)}, pKz = ${komma(p)}. Bereken de verhouding [${base}]/[${zuur}].`,antwoord:v,rel:.025,abs:0,hint:'[base]/[zuur] = Kz / [H₃O⁺] = 10^(pH − pKz).',uitleg:`10^(${komma(ph)} − ${komma(p)}) = ${wet(v)}.`,...extra,
   voorstap:tussen(r,'Schat eerst. Van welk deeltje is er meer?',v>1?base:zuur,[v>1?zuur:base,'Van allebei evenveel'],`De pH is ${v>1?'hoger':'lager'} dan de pKz. ${v>1?'Boven':'Onder'} de pKz is er meer ${v>1?'base':'zuur'}.`)};
 },
 rekenen(r){
  const t=Math.floor(r()*4),formule=(juist,...fout)=>tussen(r,'Welke formule gebruik je?',juist,fout,'Kijk wat je weet en wat je zoekt.');
  if(t===0){const ph=Math.round((2+r()*10)*100)/100,h=10**-ph;return {soort:'getal',vraag:`Bereken [H₃O⁺] in mol/L bij pH = ${komma(ph)}.`,antwoord:h,rel:.025,abs:0,hint:`[H₃O⁺] = 10^(−pH) = 10^(−${komma(ph)}).`,uitleg:`[H₃O⁺] = ${wet(h)} mol/L.`,beeld:{type:'schaal'},na:{type:'schaal',x:ph},voorstap:formule('[H₃O⁺] = 10^(−pH)','pH = −log[H₃O⁺]','[H₃O⁺] = 14 − pH')}}
  if(t===1){const m=Math.round((1+r()*8.9)*10)/10,e=-Math.floor(3+r()*10),kz=m*10**e,p=-Math.log10(kz);return {soort:'getal',vraag:`Kz = ${komma(m,1)} × ${macht(e)}. Bereken pKz in twee decimalen.`,antwoord:p,rel:0,abs:.0051,hint:'pKz = −log(Kz).',uitleg:`pKz = −log(${wet(kz,2)}) = ${komma(p)}.`,beeld:{type:'schaal',groot:'Kz',klein:'pKz'},na:{type:'schaal',groot:'Kz',klein:'pKz',x:p},voorstap:formule('pKz = −log(Kz)','pKz = 10^(−Kz)','pKz = 14 − Kz')}}
  if(t===2){const v=kies(r,[0.1,0.25,0.5,2,4,5,10]),ph=7.21+Math.log10(v),vt=komma(v,v<1?2:0);return {soort:'getal',vraag:`De verhouding [HPO₄²⁻]/[H₂PO₄⁻] is ${vt}. pKz₂ = 7,21. Bereken de pH in twee decimalen.`,antwoord:ph,rel:0,abs:.0051,hint:'pH = pKz₂ + log(verhouding).',uitleg:`pH = 7,21 + log(${vt}) = ${komma(ph)}.`,beeld:{type:'diagram',stelsel:'fosfaat',lijnen:false},na:{type:'diagram',stelsel:'fosfaat',ph},voorstap:tussen(r,'Schat eerst. Ligt de pH boven of onder 7,21?',v>1?'Boven 7,21':'Onder 7,21',[v>1?'Onder 7,21':'Boven 7,21','Precies op 7,21'],'Is er meer base dan zuur? Dan ligt de pH boven de pKz.')}}
  const a=kies(r,IN_LEERPAD.filter(x=>x.benadering!==false)),k=constanten(a.id),b=benadering(a.id),pV=komma(k.pKzVorig),pN=komma(k.pKzVolgend),i=a.vorm;
  return {soort:'getal',vraag:`Benader de pH van een oplossing van ${a.zout} (0,10 mol/L) met ½(pKz${SUB[i]} + pKz${SUB[i+1]}). Gebruik ${pV} en ${pN}. Rond af op twee decimalen.`,antwoord:b,rel:0,abs:.0051,hint:`Bereken (${pV} + ${pN}) / 2.`,uitleg:`pH ≈ (${pV} + ${pN}) / 2 = ${komma(b)}.`,beeld:{type:'ladder',id:a.id},na:{type:'diagram',stelsel:a.stelsel,ph:b}};
 }
};
// Afkortingen uitleggen waar ze voorkomen.
export const noot=t=>/Cit/.test(t)?'Cit staat voor de rest van citroenzuur: H₃Cit is citroenzuur zelf.':/Gly/.test(t)?'HGly is het aminozuur glycine: ⁺H₃N–CH₂–COO⁻.':'';
export function maakVraag(stap,seed){const r=rng(seed);const id=stap==='mix'?kies(r,['herken','reacties','zuurbase','diagram','rekenen']):stap;if(!GEN[id])throw RangeError('Onbekende stap');const q=GEN[id](r);q.stap=id;q.noot=noot(q.vraag+(q.opties||[]).join(' '));return q}
