/* =====================================================================
   Spectroscopie – kern: ¹H-NMR (gelijkwaardige H, integratie, ligging,
   n+1-splitsing) en IR-banden, uitgerekend uit de structuur. Geen DOM.
   Getest met: node --test bronnen/tests/spectroscopie.test.mjs
   Leerlijn en waarden: McMurry, Organic Chemistry (OpenStax),
   tabel 12.1 en 19.2 (IR), tabel 13.3 en 13.4 en §13.6 (NMR),
   §17.11 en §24.10 (O–H/N–H). Alleen als leerlijn gebruikt; geen tekst of
   figuren overgenomen. De ligging is een gebied uit tabel 13.3, geen
   berekende waarde: het lab tekent de piek in het midden van dat gebied.
   ===================================================================== */
import {leesSmiles,bouw3D,formule} from '../stereolab/kern.js';

/* ---------- moleculen ---------- */
// Alleen moleculen zonder stereocentrum en zonder diastereotope H,
// en alleen omgevingen die in tabel 13.3 staan.
export const MOLECULEN=[
  {id:'ethanol',naam:'ethanol',smiles:'CCO',cond:'CH₃CH₂OH'},
  {id:'propanol1',naam:'propaan-1-ol',smiles:'CCCO',cond:'CH₃CH₂CH₂OH'},
  {id:'propanol2',naam:'propaan-2-ol',smiles:'CC(C)O',cond:'(CH₃)₂CHOH'},
  {id:'tbuoh',naam:'2-methylpropaan-2-ol',smiles:'CC(C)(C)O',cond:'(CH₃)₃COH'},
  {id:'ether',naam:'diethylether',smiles:'CCOCC',cond:'CH₃CH₂OCH₂CH₃'},
  {id:'mtbe',naam:'methyl-tert-butylether',smiles:'COC(C)(C)C',cond:'CH₃OC(CH₃)₃'},
  {id:'chloorethaan',naam:'chloorethaan',smiles:'CCCl',cond:'CH₃CH₂Cl'},
  {id:'broompropaan1',naam:'1-broompropaan',smiles:'CCCBr',cond:'CH₃CH₂CH₂Br'},
  {id:'broompropaan2',naam:'2-broompropaan',smiles:'CC(C)Br',cond:'(CH₃)₂CHBr'},
  {id:'aceton',naam:'propanon (aceton)',smiles:'CC(=O)C',cond:'CH₃COCH₃'},
  {id:'butanon',naam:'butanon',smiles:'CCC(=O)C',cond:'CH₃CH₂COCH₃'},
  {id:'propanal',naam:'propanal',smiles:'CCC=O',cond:'CH₃CH₂CHO'},
  {id:'azijnzuur',naam:'ethaanzuur (azijnzuur)',smiles:'CC(=O)O',cond:'CH₃COOH'},
  {id:'butaanzuur',naam:'butaanzuur',smiles:'CCCC(=O)O',cond:'CH₃CH₂CH₂COOH'},
  {id:'methylacetaat',naam:'methylethanoaat',smiles:'CC(=O)OC',cond:'CH₃COOCH₃'},
  {id:'ethylacetaat',naam:'ethylethanoaat',smiles:'CC(=O)OCC',cond:'CH₃COOCH₂CH₃'},
  {id:'methylpropanoaat',naam:'methylpropanoaat',smiles:'CCC(=O)OC',cond:'CH₃CH₂COOCH₃'},
  {id:'neopentaan',naam:'2,2-dimethylpropaan',smiles:'CC(C)(C)C',cond:'C(CH₃)₄'},
  {id:'isobuteen',naam:'2-methylpropeen',smiles:'C=C(C)C',cond:'CH₂=C(CH₃)₂'},
  {id:'tbuethyn',naam:'3,3-dimethylbut-1-yn',smiles:'C#CC(C)(C)C',cond:'HC≡CC(CH₃)₃'},
  {id:'benzeen',naam:'benzeen',smiles:'C1=CC=CC=C1',cond:'C₆H₆'},
  {id:'tolueen',naam:'methylbenzeen (tolueen)',smiles:'CC1=CC=CC=C1',cond:'C₆H₅CH₃'},
  {id:'ethylbenzeen',naam:'ethylbenzeen',smiles:'CCC1=CC=CC=C1',cond:'C₆H₅CH₂CH₃'},
  {id:'pxyleen',naam:'1,4-dimethylbenzeen (p-xyleen)',smiles:'CC1=CC=C(C)C=C1',cond:'CH₃C₆H₄CH₃'},
  {id:'benzaldehyde',naam:'benzaldehyde',smiles:'O=CC1=CC=CC=C1',cond:'C₆H₅CHO'},
  // Isomeren voor Structuur uit spectra (besluit JT: de formule staat weer in de vraag,
  // dus elke formule daar heeft minstens 4 stoffen met een verschillend spectrum).
  // C₄H₈O
  {id:'butanal',naam:'butanal',smiles:'CCCC=O',cond:'CH₃CH₂CH₂CHO'},
  {id:'methylpropanal',naam:'2-methylpropanal',smiles:'CC(C)C=O',cond:'(CH₃)₂CHCHO'},
  {id:'crotylalcohol',naam:'(E)-but-2-een-1-ol',smiles:'CC=CCO',cond:'CH₃CH=CHCH₂OH'},
  // C₃H₆O₂
  {id:'propaanzuur',naam:'propaanzuur',smiles:'CCC(=O)O',cond:'CH₃CH₂COOH'},
  {id:'ethylformiaat',naam:'ethylmethanoaat',smiles:'CCOC=O',cond:'HCOOCH₂CH₃'},
  {id:'hydroxyaceton',naam:'1-hydroxypropanon',smiles:'CC(=O)CO',cond:'CH₃COCH₂OH'},
  // C₄H₈O₂
  {id:'methylpropaanzuur',naam:'2-methylpropaanzuur',smiles:'CC(C)C(=O)O',cond:'(CH₃)₂CHCOOH'},
  {id:'propylformiaat',naam:'propylmethanoaat',smiles:'CCCOC=O',cond:'HCOOCH₂CH₂CH₃'},
  // C₄H₁₀O
  {id:'butanol1',naam:'butaan-1-ol',smiles:'CCCCO',cond:'CH₃CH₂CH₂CH₂OH'},
  {id:'isobutanol',naam:'2-methylpropaan-1-ol',smiles:'CC(C)CO',cond:'(CH₃)₂CHCH₂OH'},
  {id:'methylpropylether',naam:'1-methoxypropaan',smiles:'CCCOC',cond:'CH₃CH₂CH₂OCH₃'},
  {id:'methoxypropaan2',naam:'2-methoxypropaan',smiles:'COC(C)C',cond:'(CH₃)₂CHOCH₃'},
  // C₅H₁₂O
  {id:'neopentanol',naam:'2,2-dimethylpropaan-1-ol',smiles:'CC(C)(C)CO',cond:'(CH₃)₃CCH₂OH'},
  {id:'methylbutanol2',naam:'2-methylbutaan-2-ol',smiles:'CCC(C)(C)O',cond:'CH₃CH₂C(CH₃)₂OH'},
  {id:'ethoxypropaan2',naam:'2-ethoxypropaan',smiles:'CCOC(C)C',cond:'(CH₃)₂CHOCH₂CH₃'},
  // C₈H₁₀
  {id:'oxyleen',naam:'1,2-dimethylbenzeen (o-xyleen)',smiles:'CC1=CC=CC=C1C',cond:'C₆H₄(CH₃)₂'},
  {id:'mxyleen',naam:'1,3-dimethylbenzeen (m-xyleen)',smiles:'CC1=CC=CC(C)=C1',cond:'C₆H₄(CH₃)₂'},
];
const CACHE={};
export function molecuul(id){
  if(CACHE[id])return CACHE[id];
  const d=MOLECULEN.find(x=>x.id===id);if(!d)throw new Error('Onbekend molecuul '+id);
  const m=bouw3D(leesSmiles(d.smiles));m.id=id;m.naam=d.naam;m.cond=d.cond;m.formule=formule(m);
  m.arom=aromatisch(m);m.kl=klassen(m);
  return CACHE[id]=m;
}

/* ---------- bindingen en aromaten ---------- */
const orde=(m,i,j)=>{const b=m.bindingen.find(b=>(b.a===i&&b.b===j)||(b.a===j&&b.b===i));return b?b.o:0;};
const zwaar=(m,i)=>m.atomen[i].buren.filter(j=>m.atomen[j].e!=='H');
const nH=(m,i)=>m.atomen[i].buren.filter(j=>m.atomen[j].e==='H').length;
// zesringen van C-atomen met afwisselend enkel en dubbel: aromatisch
export function aromatisch(m){
  const ar=new Set(),C=i=>m.atomen[i].e==='C';
  const zoek=(pad)=>{const k=pad.at(-1);
    for(const j of zwaar(m,k)){if(!C(j))continue;
      if(pad.length===6&&j===pad[0]){const o=pad.map((a,t)=>orde(m,a,pad[(t+1)%6]));
        if(o.every((x,t)=>x+o[(t+1)%6]===3))pad.forEach(a=>ar.add(a));continue;}
      if(pad.length<6&&!pad.includes(j)&&j>pad[0])zoek([...pad,j]);}};
  m.atomen.forEach((a,i)=>{if(C(i))zoek([i]);});
  return ar;
}
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h.toString(36);}
// gelijkwaardige atomen (topologisch); aromatische bindingen tellen als 1,5
export function klassen(m){
  const ar=m.arom||aromatisch(m);
  const o=(i,j)=>ar.has(i)&&ar.has(j)?'a':String(orde(m,i,j));
  let k=m.atomen.map(a=>fnv(`${a.e}:${a.buren.length}`));
  for(let r=0;r<m.atomen.length;r++){const n=m.atomen.map((a,i)=>fnv(k[i]+'|'+a.buren.map(y=>o(i,y)+k[y]).sort().join(',')));
    if(new Set(n).size===new Set(k).size&&r>2){k=n;break;}k=n;}
  return k;
}

/* ---------- ligging: tabel 13.3 ---------- */
export const GEBIED={
  primair:{naam:'alkyl, CH₃',lo:0.7,hi:1.3},
  secundair:{naam:'alkyl, CH₂',lo:1.2,hi:1.6},
  tertiair:{naam:'alkyl, CH',lo:1.4,hi:1.8},
  allylisch:{naam:'allylisch (naast C=C)',lo:1.6,hi:2.2},
  carbonyl:{naam:'naast C=O',lo:2.0,hi:2.4},
  benzylisch:{naam:'naast een benzeenring',lo:2.3,hi:3.0},
  alkynyl:{naam:'alkynyl (≡C–H)',lo:2.5,hi:3.0},
  halogenide:{naam:'naast Cl, Br of I',lo:2.5,hi:4.0},
  alcohol:{naam:'O–H van een alcohol',lo:2.5,hi:5.0},
  zuurstof:{naam:'naast O (alcohol, ether, ester)',lo:3.3,hi:4.5},
  vinylisch:{naam:'vinylisch (=C–H)',lo:4.5,hi:6.5},
  aryl:{naam:'aromatisch (Ar–H)',lo:6.5,hi:8.0},
  // H–COO– van een ester van methaanzuur: niet in tabel 13.3; standaardwaarde ≈ 8,0–8,1 ppm
  formiaat:{naam:'methanoaat (H–COO–)',lo:8.0,hi:8.2},
  aldehyde:{naam:'aldehyde (–CHO)',lo:9.7,hi:10.0},
  zuur:{naam:'O–H van een carbonzuur',lo:11.0,hi:12.0},
};
export function soortH(m,h){
  const c=m.atomen[h].buren[0],A=m.atomen,e=A[c].e;
  if(e==='O')return zwaar(m,c).some(j=>A[j].buren.some(x=>A[x].e==='O'&&orde(m,j,x)===2))?'zuur':'alcohol';
  if(m.arom.has(c))return 'aryl';
  const z=zwaar(m,c);
  if(z.some(j=>A[j].e==='O'&&orde(m,c,j)===2))return z.some(j=>A[j].e==='O'&&orde(m,c,j)===1)?'formiaat':'aldehyde';
  if(z.some(j=>orde(m,c,j)===3))return 'alkynyl';
  if(z.some(j=>orde(m,c,j)===2))return 'vinylisch';
  if(z.some(j=>A[j].e==='O'))return 'zuurstof';
  if(z.some(j=>['Cl','Br','I'].includes(A[j].e)))return 'halogenide';
  if(z.some(j=>m.arom.has(j)))return 'benzylisch';
  if(z.some(j=>A[j].buren.some(x=>A[x].e==='O'&&orde(m,j,x)===2)))return 'carbonyl';
  if(z.some(j=>A[j].buren.some(x=>orde(m,j,x)>=2)))return 'allylisch';
  return ['','tertiair','secundair','primair'][nH(m,c)];
}

/* ---------- splitsing: n+1 (tabel 13.4) ---------- */
export const MULT=['singlet','doublet','triplet','kwartet','kwintet','sextet','septet','octet','nonet'];
export const multNaam=n=>MULT[n]??`multiplet (${n+1} pieken)`;
export function pascal(n){let r=[1];for(let i=0;i<n;i++)r=r.map((x,k)=>x+(r[k-1]||0)).concat(1);return r;}
const ggd=(a,b)=>b?ggd(b,a%b):a;

/* ---------- NMR ---------- */
export function nmr(m){
  const A=m.atomen,kl=m.kl,groepen={};
  A.forEach((a,i)=>{if(a.e==='H')(groepen[kl[i]]??=[]).push(i);});
  let sig=Object.values(groepen).map(h=>{
    const c=A[h[0]].buren[0],soort=soortH(m,h[0]),g=GEBIED[soort],eigen=kl[h[0]];
    const s={h,n:h.length,c,soort,gebied:g,lo:g.lo,hi:g.hi,breed:A[c].e==='O'};
    if(s.breed){s.buren=0;s.bklassen=0;s.mult='breed singlet';s.pieken=[1];s.benadering=false;return s;}
    // H-atomen op de C-buren (drie bindingen ver), geen O–H, niet gelijkwaardig
    const bh=zwaar(m,c).filter(j=>A[j].e==='C').flatMap(j=>A[j].buren.filter(x=>A[x].e==='H'&&kl[x]!==eigen));
    s.buren=bh.length;s.bklassen=new Set(bh.map(x=>kl[x])).size;
    s.benadering=s.bklassen>1;
    if(soort==='aryl'&&s.buren>0){s.mult='multiplet';s.pieken=null;s.aromMult=true;}
    else{s.mult=multNaam(s.buren);s.pieken=pascal(s.buren);}
    return s;});
  // aromatische multipletten overlappen: samen één signaal (zoals in het boek)
  const am=sig.filter(s=>s.aromMult);
  if(am.length>1){const h=am.flatMap(s=>s.h);sig=sig.filter(s=>!s.aromMult);sig.push({...am[0],h,n:h.length,benadering:false,samen:true});}
  // integratie als kleinste gehele getallen
  const d=sig.reduce((t,s)=>ggd(t,s.n),0);sig.forEach(s=>s.int=s.n/d);
  // plaats: midden van het gebied; gelijke plaatsen iets uit elkaar
  sig.sort((a,b)=>(a.lo+a.hi)-(b.lo+b.hi)||a.n-b.n);
  sig.forEach(s=>s.ppm=(s.lo+s.hi)/2);
  for(let i=1;i<sig.length;i++)if(Math.abs(sig[i].ppm-sig[i-1].ppm)<0.15)sig[i].ppm=sig[i-1].ppm+0.18;
  sig.forEach(s=>s.ppm=Math.round(s.ppm*100)/100);
  return sig;
}
export const verhouding=sig=>sig.map(s=>s.int).join(' : ');
export const beschrijfH=(m,s)=>{const c=m.atomen[s.c],n=s.n;
  const plek={O:'aan O',C:'aan C'}[c.e]||'';return `${n} H ${plek}`;};

/* ---------- IR: tabel 12.1 en 19.2 ---------- */
export const BAND={
  ch_alkaan:{naam:'C–H (alkaan)',lo:2850,hi:2960,sterk:'middel'},
  ch_vinyl:{naam:'=C–H (alkeen)',lo:3020,hi:3100,sterk:'middel'},
  ch_aryl:{naam:'C–H (aromaat)',lo:3030,hi:3030,sterk:'zwak'},
  ch_alkyn:{naam:'≡C–H (alkyn)',lo:3300,hi:3300,sterk:'sterk'},
  cc_dubbel:{naam:'C=C (alkeen)',lo:1640,hi:1680,sterk:'middel'},
  cc_drie:{naam:'C≡C (alkyn)',lo:2100,hi:2260,sterk:'middel'},
  ring:{naam:'aromatische ring',lo:1450,hi:1600,sterk:'middel'},
  oh_alc:{naam:'O–H (alcohol)',lo:3400,hi:3650,sterk:'sterk',breed:true},
  co_alc:{naam:'C–O (alcohol)',lo:1050,hi:1150,sterk:'sterk'},
  co_ether:{naam:'C–O (ether)',lo:1050,hi:1150,sterk:'sterk'},
  oh_zuur:{naam:'O–H (carbonzuur)',lo:2500,hi:3100,sterk:'sterk',breed:true},
  co_aldehyde:{naam:'C=O (aldehyde)',lo:1730,hi:1730,sterk:'sterk'},
  co_aromald:{naam:'C=O (aromatisch aldehyde)',lo:1705,hi:1705,sterk:'sterk'},
  co_keton:{naam:'C=O (keton)',lo:1715,hi:1715,sterk:'sterk'},
  co_ester:{naam:'C=O (ester)',lo:1735,hi:1735,sterk:'sterk'},
  co_zuur:{naam:'C=O (carbonzuur)',lo:1710,hi:1710,sterk:'sterk'},
  c_cl:{naam:'C–Cl',lo:600,hi:800,sterk:'sterk'},
  c_br:{naam:'C–Br',lo:500,hi:600,sterk:'sterk'},
};
// banden boven 1500 cm⁻¹ zijn het makkelijkst te herkennen
export const KENMERKEND=['oh_alc','oh_zuur','co_aldehyde','co_aromald','co_keton','co_ester','co_zuur','ch_alkyn','cc_drie','cc_dubbel','ch_vinyl','ch_aryl'];
export function ir(m){
  const A=m.atomen,uit=new Set();
  A.forEach((a,i)=>{
    if(a.e==='C'){
      const h=nH(m,i),z=zwaar(m,i),o2=z.find(j=>A[j].e==='O'&&orde(m,i,j)===2);
      if(h&&m.arom.has(i))uit.add('ch_aryl');
      else if(h&&z.some(j=>orde(m,i,j)===3))uit.add('ch_alkyn');
      else if(h&&z.some(j=>A[j].e==='C'&&orde(m,i,j)===2))uit.add('ch_vinyl');
      else if(h&&o2===undefined)uit.add('ch_alkaan');
      if(!m.arom.has(i))for(const j of z)if(A[j].e==='C'&&j>i&&!m.arom.has(j)){const o=orde(m,i,j);if(o===2)uit.add('cc_dubbel');if(o===3)uit.add('cc_drie');}
      if(o2!==undefined){const oh=z.find(j=>A[j].e==='O'&&orde(m,i,j)===1);
        if(oh!=null&&nH(m,oh))uit.add('co_zuur').add('oh_zuur');
        else if(oh!=null)uit.add('co_ester');
        else if(h)uit.add(z.some(j=>m.arom.has(j))?'co_aromald':'co_aldehyde');
        else uit.add('co_keton');}
      if(z.some(j=>A[j].e==='Cl'))uit.add('c_cl');if(z.some(j=>A[j].e==='Br'))uit.add('c_br');
    }
    // ether: O tussen twee C-atomen, geen van beide met C=O (dat is een ester)
    if(a.e==='O'&&!nH(m,i)&&zwaar(m,i).length===2&&zwaar(m,i).every(j=>A[j].e==='C'&&!A[j].buren.some(x=>A[x].e==='O'&&orde(m,j,x)===2)))uit.add('co_ether');
    if(a.e==='O'&&nH(m,i)&&!zwaar(m,i).some(j=>A[j].buren.some(x=>A[x].e==='O'&&orde(m,j,x)===2)))uit.add('oh_alc').add('co_alc');
  });
  if(m.arom.size)uit.add('ring');
  return Object.keys(BAND).filter(k=>uit.has(k)).map(k=>({id:k,...BAND[k]}));
}
/** Welke bindingen horen bij een IR-band? Geeft indexen in m.bindingen. */
export function irBindingen(m,id){
  const A=m.atomen,co2=i=>A[i].e==='C'&&A[i].buren.some(j=>A[j].e==='O'&&orde(m,i,j)===2);
  const test={
    ring:(a,b)=>m.arom.has(a)&&m.arom.has(b),
    cc_dubbel:(a,b,o)=>A[a].e==='C'&&A[b].e==='C'&&o===2&&!m.arom.has(a),
    cc_drie:(a,b,o)=>A[a].e==='C'&&A[b].e==='C'&&o===3,
    c_cl:(a,b)=>A[b].e==='Cl',c_br:(a,b)=>A[b].e==='Br',
    ch_aryl:(a,b)=>A[b].e==='H'&&m.arom.has(a),
    ch_alkyn:(a,b)=>A[b].e==='H'&&A[a].e==='C'&&A[a].buren.some(j=>orde(m,a,j)===3),
    ch_vinyl:(a,b)=>A[b].e==='H'&&A[a].e==='C'&&!m.arom.has(a)&&A[a].buren.some(j=>A[j].e==='C'&&orde(m,a,j)===2),
    ch_alkaan:(a,b)=>A[b].e==='H'&&A[a].e==='C'&&!m.arom.has(a)&&A[a].buren.every(j=>orde(m,a,j)===1),
    oh_alc:(a,b)=>A[b].e==='H'&&A[a].e==='O',oh_zuur:(a,b)=>A[b].e==='H'&&A[a].e==='O',
    co_alc:(a,b,o)=>A[b].e==='O'&&A[a].e==='C'&&o===1&&!co2(a)&&nH(m,b)>0,
    co_ether:(a,b,o)=>A[b].e==='O'&&A[a].e==='C'&&o===1&&!nH(m,b),
  }[id]||((a,b,o)=>A[b].e==='O'&&A[a].e==='C'&&o===2);
  const uit=[];m.bindingen.forEach((b,k)=>{const o=orde(m,b.a,b.b);if(test(b.a,b.b,o)||test(b.b,b.a,o))uit.push(k);});return uit;}
export const kenmerkend=m=>ir(m).filter(b=>KENMERKEND.includes(b.id));
// korte samenvatting van wat IR zegt (voor afleiders en uitleg)
export function irSleutel(m){const b=new Set(ir(m).map(x=>x.id));
  const co=['co_aldehyde','co_aromald','co_keton','co_ester','co_zuur'].find(x=>b.has(x));
  return [co||'geen C=O',b.has('oh_zuur')?'O–H zuur':b.has('oh_alc')?'O–H':'geen O–H',b.has('ring')?'ring':'',b.has('co_ether')?'C–O–C':'',b.has('cc_dubbel')?'C=C':'',b.has('cc_drie')?'C≡C':''].filter(Boolean).join(',');}

export const komma=x=>String(x).replace('.',',');
export const ppmTekst=s=>`${komma(s.lo.toFixed(1))}–${komma(s.hi.toFixed(1))} ppm`;
export const bandTekst=b=>b.lo===b.hi?`${b.lo} cm⁻¹`:`${b.lo}–${b.hi} cm⁻¹`;

/* ---------- functionele groep (voor IR-vragen) ---------- */
export function groep(m){
  const b=new Set(ir(m).map(x=>x.id)),A=m.atomen;
  if(b.has('oh_zuur'))return 'carbonzuur';if(b.has('co_ester'))return 'ester';if(b.has('co_keton'))return 'keton';
  if(b.has('co_aldehyde')||b.has('co_aromald'))return 'aldehyde';if(b.has('oh_alc'))return 'alcohol';
  if(A.some((a,i)=>a.e==='O'&&zwaar(m,i).length===2))return 'ether';
  if(b.has('c_cl')||b.has('c_br'))return 'halogeenalkaan';if(b.has('cc_drie'))return 'alkyn';if(b.has('cc_dubbel'))return 'alkeen';
  if(b.has('ring'))return 'aromaat';return 'alkaan';
}
export const GROEPEN=['alkaan','alkeen','alkyn','aromaat','halogeenalkaan','alcohol','ether','aldehyde','keton','carbonzuur','ester'];
// leesbare IR-verwachting: de kenmerkende banden, of "alleen C–H"
export function irTekst(m){const k=kenmerkend(m).filter(b=>b.id!=='ch_aryl'&&b.id!=='ch_vinyl');
  const t=k.map(b=>`${b.naam} ${bandTekst(b)}${b.breed?' (breed)':''}`);
  const b=new Set(ir(m).map(x=>x.id));
  if(b.has('ring'))t.push(`aromatische ring ${bandTekst(BAND.ring)}`);
  if(!t.length&&b.has('co_ether'))t.push(`C–H (2850–2960 cm⁻¹) en ${BAND.co_ether.naam} ${bandTekst(BAND.co_ether)} (sterk), geen O–H en geen C=O`);
  if(!t.length)t.push(b.has('c_cl')?`alleen C–H en C–Cl (${bandTekst(BAND.c_cl)})`:b.has('c_br')?`alleen C–H en C–Br (${bandTekst(BAND.c_br)})`:'alleen C–H (2850–2960 cm⁻¹), geen O–H en geen C=O');
  else if(!b.has('oh_alc')&&!b.has('oh_zuur')&&(b.has('co_keton')||b.has('co_ester')||b.has('co_aldehyde')||b.has('co_aromald')))t.push('geen O–H');
  return t.join('; ');}
// splitsing zoals je die in een echt spectrum ziet: buren met verschillende J geven een multiplet
export const multTekst=s=>s.benadering?'multiplet':s.mult;
// vingerafdruk van wat de structuurvraag laat zien (ligging, integratie, splitsing)
export const tabelSleutel=m=>nmr(m).map(s=>`${s.soort}/${s.int}/${multTekst(s)}`).sort().join('|');
// vingerafdruk van het NMR-spectrum (om afleiders met hetzelfde spectrum te weren)
export const nmrSleutel=m=>nmr(m).map(s=>`${s.soort}/${s.int}/${s.mult}`).sort().join('|');
