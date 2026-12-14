/* =====================================================================
   Spectroscopie – vragen voor Oefenen. Geen DOM.
   Alleen vragen die eenduidig uit tabel 12.1/13.3/13.4 volgen:
   geen sextet-benaderingen, geen tellen van overlappende aromatische H.
   Opzet zoals bij Stereochemie, Conformaties en Reactiemechanismen.
   ===================================================================== */
import * as K from './kern.js';

export const NIVEAUS=[
  {id:'signalen',titel:'Signalen tellen',zin:'Hoeveel soorten gelijkwaardige H heeft het molecuul?',vb:'CH₃CH₂OH: 3 signalen'},
  {id:'integratie',titel:'Integratie',zin:'De oppervlakte van een signaal telt de H-atomen.',vb:'CH₃CH₂Cl: 3 : 2'},
  {id:'splitsing',titel:'Splitsing (n+1)',zin:'In hoeveel pieken splitst een signaal?',vb:'CH₃ naast CH₂: triplet'},
  {id:'ligging',titel:'Ligging in ppm',zin:'Waar in het spectrum ligt een signaal?',vb:'H naast O: 3,3–4,5 ppm'},
  {id:'ir',titel:'IR-banden',zin:'Welke banden verwacht je in het IR-spectrum?',vb:'Keton: C=O bij 1715 cm⁻¹'},
  {id:'structuur',titel:'Structuur uit spectra',zin:'Welk molecuul past bij de gegevens?',vb:'C₄H₈O₂, triplet + singlet + kwartet'},
  {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle niveaus.',vb:'De eindtoets van dit onderdeel.'},
];
export const RONDE=10,BEHEERST=8;

const kies=(r,l)=>l[Math.floor(r()*l.length)];
function schud(r,l){const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const opt=(t,goed,uitleg='')=>({t,goed,uitleg});
function uniek(r,goed,fout,n=4){const z=new Set([goed.t]),uit=[goed];for(const f of schud(r,fout)){if(uit.length>=n)break;if(!z.has(f.t)){z.add(f.t);uit.push(f);}}return schud(r,uit);}
const M=id=>K.molecuul(id),ALLE=()=>K.MOLECULEN.map(d=>M(d.id));
const S=m=>K.nmr(m);
const hTekst=(m,s)=>{const c=m.atomen[s.c];return c.e==='O'?'de H van O–H':s.n===1?'het gemarkeerde H-atoom':`de ${s.n} gemarkeerde H-atomen`;};

/* ---------- 1. signalen tellen ---------- */
function vraagSignalen(r){
  const m=kies(r,ALLE().filter(m=>!S(m).some(s=>s.samen))),n=S(m).length,nH=m.atomen.filter(a=>a.e==='H').length;
  const fout=[n-1,n+1,n+2,nH,m.atomen.filter(a=>a.e==='C').length].filter(x=>x>0&&x!==n);
  return {niveau:'signalen',m:m.id,titel:m.naam,formule:m.cond,stappen:[
    {id:'n',vraag:`Hoeveel signalen geeft ${m.naam} (${m.cond}) in het ¹H-NMR-spectrum?`,hint:'Gelijkwaardige H-atomen (zelfde omgeving, bijvoorbeeld door symmetrie) geven samen één signaal. De H van O–H telt ook mee.',
      opties:uniek(r,opt(String(n),true,'Klopt.'),fout.map(x=>opt(String(x),false,x===nH?'Je telt nu alle H-atomen. Gelijkwaardige H-atomen geven samen één signaal.':`Zoek de groepen gelijkwaardige H-atomen. ${m.naam} heeft er ${n}.`)))},
  ],uitleg:`${m.naam}: ${S(m).map(s=>`${s.n} H (${s.gebied.naam})`).join(', ')}. Dat ${n===1?'is 1 signaal':`zijn ${n} signalen`}.`};
}
/* ---------- 2. integratie ---------- */
function vraagIntegratie(r){
  const m=kies(r,ALLE().filter(m=>S(m).length>=2&&new Set(S(m).map(s=>s.soort)).size===S(m).length)),s=S(m),goed=K.verhouding(s);
  const fout=[[...s].reverse().map(x=>x.int).join(' : '),s.map(x=>x.n).join(' : '),s.map(()=>1).join(' : '),s.map(x=>x.int+1).join(' : '),schud(r,s).map(x=>x.int).join(' : ')].filter(x=>x!==goed);
  const sm=s.map(x=>x.n).join(' : ')!==goed;
  const max=Math.max(...s.map(x=>x.n)),eenGroot=s.filter(x=>x.n===max).length===1;
  return {niveau:'integratie',m:m.id,titel:m.naam,formule:m.cond,stappen:[
    ...(!eenGroot?[]:[{id:'groot',hulp:[0],vraag:`Welk signaal van ${m.cond} is het grootst?`,hint:'Het signaal met de meeste gelijkwaardige H-atomen heeft de grootste oppervlakte.',
      opties:uniek(r,opt(grootste(s),true,'Klopt.'),s.filter(x=>x.n!==Math.max(...s.map(y=>y.n))).map(x=>opt(`${x.gebied.naam} (${x.n} H)`.replace(/^/,''),false,'Tel de H-atomen per signaal.')))}]),
    {id:'verh',vraag:`${m.naam} heeft ${s.length} signalen. Wat is de verhouding van de oppervlakken, van laag naar hoog ppm (rechts naar links)?`,hint:`De signalen van laag naar hoog ppm: ${s.map(x=>x.gebied.naam).join(', ')}. Tel per signaal de H-atomen.`,
      opties:uniek(r,opt(goed,true,'Klopt.'),fout.map(x=>opt(x,false,x===s.map(y=>y.n).join(' : ')&&sm?'Goed geteld, maar vereenvoudig de verhouding.':`Per signaal: ${s.map(y=>y.n+' H').join(', ')}.`)))},
  ],uitleg:`${s.map(x=>`${x.gebied.naam}: ${x.n} H`).join('; ')}. Verhouding ${goed}.`};
}
const grootste=s=>{const x=s.reduce((a,b)=>b.n>a.n?b:a);return `${x.gebied.naam} (${x.n} H)`;};
/* ---------- 3. splitsing ---------- */
const splitsbaar=()=>ALLE().flatMap(m=>S(m).filter(s=>!s.benadering&&!s.aromMult&&!s.samen).map(s=>({m,s})));
function vraagSplitsing(r){
  const {m,s}=kies(r,splitsbaar()),goed=s.mult;
  const bron=s.breed?'Een O–H-proton wisselt snel uit; het splitst daardoor meestal niet en geeft een breed singlet.':`Op de C-buren zitten ${s.buren} niet-gelijkwaardige H-atomen: ${s.buren}+1 = ${s.buren+1} ${s.buren+1===1?'piek':'pieken'}, een ${goed}.`;
  const stap1={id:'buren',hulp:[0,1],vraag:`Hoeveel H-atomen zitten er op de C-atomen náást het C-atoom van de gemarkeerde H (niet-gelijkwaardig)?`,hint:'Kijk naar de C-atomen die direct vastzitten. Tel hun H-atomen. H aan O telt niet mee.',
    opties:uniek(r,opt(String(s.buren),true,'Klopt.'),[0,1,2,3,4,6].filter(x=>x!==s.buren).map(x=>opt(String(x),false,`Tel opnieuw: alleen H op C-atomen die direct aan dit C-atoom vastzitten. Het zijn er ${s.buren}.`)))};
  const keuzes=['singlet','doublet','triplet','kwartet','kwintet','septet','breed singlet'];
  return {niveau:'splitsing',m:m.id,markeer:s.h,titel:m.naam,formule:m.cond,stappen:[...(s.breed?[]:[stap1]),
    {id:'mult',vraag:`${m.naam} (${m.cond}): hoe ziet het signaal van ${hTekst(m,s)} eruit?`,hint:s.breed?'Splitst een O–H-proton?':'n+1-regel: n niet-gelijkwaardige buur-H geven n+1 pieken.',
      opties:uniek(r,opt(goed,true,'Klopt.'),keuzes.filter(x=>x!==goed).map(x=>opt(x,false,bron)))},
  ],uitleg:bron};
}
/* ---------- 4. ligging ---------- */
function vraagLigging(r){
  const m=kies(r,ALLE()),s=kies(r,S(m)),g=s.gebied;
  const tekst=G=>`${G.naam}: ${K.komma(G.lo.toFixed(1))}–${K.komma(G.hi.toFixed(1))} ppm`;
  const fout=Object.entries(K.GEBIED).filter(([k])=>k!==s.soort&&!(['primair','secundair','tertiair'].includes(k)&&['primair','secundair','tertiair'].includes(s.soort)));
  return {niveau:'ligging',m:m.id,markeer:s.h,titel:m.naam,formule:m.cond,stappen:[
    {id:'gebied',vraag:`${m.naam} (${m.cond}): in welk gebied ligt het signaal van ${hTekst(m,s)}?`,hint:'Kijk waar het C-atoom van deze H aan vastzit: aan O, aan een halogeen, naast C=O, naast een ring of C=C? Hoe sterker de omgeving elektronen wegtrekt, hoe hoger de ppm.',
      opties:uniek(r,opt(tekst(g),true,'Klopt.'),fout.map(([k,G])=>opt(tekst(G),false,`Deze H is: ${g.naam}. Tabel 13.3: ${K.komma(g.lo.toFixed(1))}–${K.komma(g.hi.toFixed(1))} ppm.`)))},
  ],uitleg:`${g.naam}: ${K.komma(g.lo.toFixed(1))}–${K.komma(g.hi.toFixed(1))} ppm (tabel 13.3).`};
}
/* ---------- 5. IR ---------- */
function vraagIR(r){
  const m=kies(r,ALLE()),goed=K.irTekst(m),gr=K.groep(m);
  const andere=schud(r,ALLE().filter(x=>K.irSleutel(x)!==K.irSleutel(m)&&K.irTekst(x)!==goed));
  return {niveau:'ir',m:m.id,titel:m.naam,formule:m.cond,stappen:[
    {id:'groep',hulp:[0,1],vraag:`Wat voor stof is ${m.naam} (${m.cond})?`,hint:'Zoek de functionele groep: O–H, C=O, C–O–C, C=C, C≡C, een benzeenring of een halogeen.',
      opties:uniek(r,opt(gr,true,'Klopt.'),K.GROEPEN.filter(x=>x!==gr).map(x=>opt(x,false,`${m.naam} is een ${gr}.`)))},
    {id:'ir',vraag:`Welke IR-banden zijn kenmerkend voor ${m.naam}?`,hint:'Tabel 12.1: O–H 3400–3650 (breed), C=O 1700–1740, C≡C 2100–2260, C=C 1640–1680. Het gebied onder 1500 cm⁻¹ is lastig (vingerafdruk).',
      opties:uniek(r,opt(goed,true,'Klopt.'),andere.map(x=>opt(K.irTekst(x),false,`Dat past bij een ${K.groep(x)}. Bij ${m.naam}: ${goed}.`)))},
  ],uitleg:`${m.naam} (${gr}): ${goed}.`};
}
/* ---------- 6. structuur uit spectra ---------- */
export function nmrTabel(m){return S(m).map(s=>({ppm:s.ppm,int:s.int,mult:K.multTekst(s),breed:s.breed}));}
/* Besluit JT: de molecuulformule staat in de vraag. Alle afleiders hebben dezelfde formule
   (isomeren) en een ander spectrum. Een formule met minder dan 4 van zulke stoffen doet niet mee. */
export const AFLEIDERS=3;
export function isomeren(m){const sl=K.tabelSleutel(m);return ALLE().filter(x=>x.id!==m.id&&x.formule===m.formule&&K.tabelSleutel(x)!==sl);}
export const structuurStoffen=()=>ALLE().filter(m=>isomeren(m).length>=AFLEIDERS);
function vraagStructuur(r){
  const m=kies(r,structuurStoffen()),afl=schud(r,isomeren(m)).slice(0,AFLEIDERS);
  const metIR=r()<0.5;
  return {niveau:'structuur',titel:'Onbekende stof',formule:m.formule,tabel:nmrTabel(m),ir:metIR?K.irTekst(m):null,antwoord:m.id,stappen:[
    {id:'groep',hulp:[0],vraag:`Welke soort stof met formule ${m.formule} past bij deze gegevens?`,hint:'Kijk naar de hoogste ppm: 9,7–10 is een aldehyde, 11–12 een carbonzuur, 6,5–8 een benzeenring, 3,3–4,5 H naast O.',
      opties:uniek(r,opt(K.groep(m),true,'Klopt.'),K.GROEPEN.filter(x=>x!==K.groep(m)).map(x=>opt(x,false,`De gegevens passen bij een ${K.groep(m)}.`)))},
    {id:'stof',vraag:`Welk molecuul met formule ${m.formule} geeft dit spectrum?`,hint:'Alle keuzes hebben dezelfde formule. Tel de signalen, vergelijk de integratie en kijk naar de splitsing: een triplet en een kwartet samen wijzen op een ethylgroep (CH₃CH₂–).',
      opties:schud(r,[opt(`${m.naam} (${m.cond})`,true,'Klopt.'),...afl.map(x=>opt(`${x.naam} (${x.cond})`,false,waarom(m,x)))])},
  ],uitleg:`${m.naam}: ${S(m).map(s=>`${s.n} H ${K.multTekst(s)} (${s.gebied.naam})`).join('; ')}.`};
}
function waarom(m,x){const a=S(m),b=S(x);
  if(a.length!==b.length)return `${x.naam} geeft ${b.length} signalen; het spectrum heeft er ${a.length}.`;
  if(K.verhouding(a)!==K.verhouding(b))return `${x.naam} geeft de verhouding ${K.verhouding(b)}; het spectrum heeft ${K.verhouding(a)}.`;
  return `${x.naam} geeft andere splitsingen of liggingen: ${b.map(s=>K.multTekst(s)).join(', ')}.`;}

const MAKER={signalen:vraagSignalen,integratie:vraagIntegratie,splitsing:vraagSplitsing,ligging:vraagLigging,ir:vraagIR,structuur:vraagStructuur};
function maakEen(niveau,r){return MAKER[niveau==='mix'?kies(r,['signalen','integratie','splitsing','splitsing','ligging','ir','structuur','structuur']):niveau](r);}
/* Geen herhaling (zoals Stereochemie en #1566): de app geeft {vorige, gezien} mee.
   Dezelfde vraag komt nooit direct terug; binnen een ronde liefst ook niet. */
const sleutelDeel=x=>x==null?'':typeof x==='object'?(x.id??JSON.stringify(x)):String(x);
export function vraagSleutel(v){return [v.niveau,v.titel,v.m,v.phi,v.ring,v.markeer,v.a,v.r,v.antwoord,v.stappen.at(-1).vraag].map(sleutelDeel).join('|');}
export function maakVraag(niveau,r=Math.random,vermijd){
  if(!vermijd)return maakEen(niveau,r);
  let v,reserve=null;
  for(let k=0;k<40;k++){v=maakEen(niveau,r);const s=vraagSleutel(v);if(s===vermijd.vorige)continue;if(!vermijd.gezien||!vermijd.gezien.has(s))return v;reserve??=v;}
  return reserve||v;
}
export const stappenBij=(v,hulp)=>v.stappen.filter((s,i)=>i===v.stappen.length-1||!s.hulp||s.hulp.includes(hulp));
export function pasHulpAan(hulp,reeks,goed){
  if(!goed)return {hulp:Math.max(0,hulp-1),reeks:0};
  reeks++;if(hulp===0&&reeks>=2)return {hulp:1,reeks:0};if(hulp===1&&reeks>=3)return {hulp:2,reeks:0};return {hulp,reeks};
}
