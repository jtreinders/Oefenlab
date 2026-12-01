/* =====================================================================
   Conformaties – kern. Geen DOM.
   1. Draaien om een C–C-binding: 3D-model, Newman-projectie, energie.
   2. Cyclohexaan: stoelvorm, axiaal/equatoriaal, omklappen, spanning.
   Getallen: McMurry, Organic Chemistry (OpenStax), tabel 3.5 en 4.1.
   Getest met: node --test bronnen/tests/conformaties.test.mjs
   ===================================================================== */
import {leesSmiles,bouw3D,tak,groepNaam} from '../stereolab/kern.js';

/* ---------- vectoren ---------- */
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],min=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],maal=(a,f)=>[a[0]*f,a[1]*f,a[2]*f];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kruis=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lengte=a=>Math.hypot(...a),eenheid=a=>maal(a,1/lengte(a));
function draai(v,as,h){const k=eenheid(as),c=Math.cos(h),s=Math.sin(h);return plus(plus(maal(v,c),maal(kruis(k,v),s)),maal(k,dot(k,v)*(1-c)));}
const graad=Math.PI/180,norm360=x=>((x%360)+360)%360;

/* =====================================================================
   1. DRAAIEN OM EEN BINDING
   ===================================================================== */
/* Tabel 3.5 (kJ/mol) */
export const KOSTEN={HH:4.0,HCH3:6.0,CH3CH3:11.0,gauche:3.8};

/* b = voorste C, c = achterste C (index in de SMILES). Op de twee C-atomen
   zitten alleen H en CH₃, zodat tabel 3.5 genoeg is. */
export const KETENS=[
  {id:'ethaan',naam:'ethaan',smiles:'CC',b:0,c:1,binding:'C1–C2'},
  {id:'propaan',naam:'propaan',smiles:'CCC',b:1,c:0,binding:'C1–C2'},
  {id:'butaan',naam:'butaan',smiles:'CCCC',b:1,c:2,binding:'C2–C3'},
  {id:'2-methylbutaan',naam:'2-methylbutaan',smiles:'CC(C)CC',b:1,c:3,binding:'C2–C3'},
  {id:'2,3-dimethylbutaan',naam:'2,3-dimethylbutaan',smiles:'CC(C)C(C)C',b:1,c:3,binding:'C2–C3'},
  {id:'2,2-dimethylbutaan',naam:'2,2-dimethylbutaan',smiles:'CC(C)(C)CC',b:1,c:4,binding:'C2–C3'},
];

const soort=(m,i)=>m.atomen[i].e==='H'?'H':'CH3';
// buren van x behalve y; zware eerst (de eerste is de referentiegroep)
const groepen=(m,x,y)=>m.atomen[x].buren.filter(z=>z!==y).sort((p,q)=>(m.atomen[q].e!=='H')-(m.atomen[p].e!=='H'));

function tweevlak(p0,p1,p2,p3){
  const b0=min(p0,p1),b1=eenheid(min(p2,p1)),b2=min(p3,p2);
  const v=min(b0,maal(b1,dot(b0,b1))),w=min(b2,maal(b1,dot(b2,b1)));
  return Math.atan2(dot(kruis(b1,v),w),dot(v,w))/graad;
}

export function keten(id){
  const d=KETENS.find(k=>k.id===id);if(!d)throw new Error('Onbekend: '+id);
  const m=bouw3D(leesSmiles(d.smiles));m.id=id;m.naam=d.naam;m.binding=d.binding;m.b=d.b;m.c=d.c;
  m.voor=groepen(m,d.b,d.c);m.achter=groepen(m,d.c,d.b);
  return m;
}
/* φ = tweevlakshoek tussen de eerste groep voor en de eerste groep achter
   (bij butaan: CH₃–C2–C3–CH₃). */
export const hoek=m=>norm360(tweevlak(m.pos[m.voor[0]],m.pos[m.b],m.pos[m.c],m.pos[m.achter[0]]));
export function zetHoek(m,phi){
  const as=min(m.pos[m.c],m.pos[m.b]),o=m.pos[m.c],delta=(phi-hoek(m))*graad;
  const deel=tak(m,m.b,m.c),k={...m,pos:m.pos.map(p=>[...p])};
  for(const i of deel)k.pos[i]=plus(o,draai(min(m.pos[i],o),as,delta));
  return k;
}
/* Hoeken van de groepen in de Newman-projectie (kijkend van b naar c),
   in graden, tegen de klok in vanaf de positieve x-as van het beeld. */
export function newman(m){
  const as=eenheid(min(m.pos[m.c],m.pos[m.b]));
  // beeldassen: x loodrecht op de as, richting de eerste voorste groep omhoog
  const ref=min(m.pos[m.voor[0]],m.pos[m.b]),up=eenheid(min(ref,maal(as,dot(ref,as)))),rechts=kruis(up,as);
  const h=(i,o)=>{const v=min(m.pos[i],m.pos[o]);return norm360(Math.atan2(dot(v,up),dot(v,rechts))/graad);};
  return {voor:m.voor.map(i=>({atoom:i,hoek:h(i,m.b),soort:soort(m,i),naam:groepNaam(m,m.b,i)})),
          achter:m.achter.map(i=>({atoom:i,hoek:h(i,m.c),soort:soort(m,i),naam:groepNaam(m,m.c,i)}))};
}
/* Interacties bij een exact gestaffelde of verduisterde stand. */
const paarSleutel=(a,b)=>a==='H'&&b==='H'?'HH':a==='CH3'&&b==='CH3'?'CH3CH3':'HCH3';
export function interacties(m,phi=hoek(m)){
  const n=newman(zetHoek(m,phi)),uit=[];
  for(const v of n.voor)for(const a of n.achter){
    const d=Math.abs(((v.hoek-a.hoek)%360+540)%360-180);
    if(d<1)uit.push({soort:'verduisterd',paar:paarSleutel(v.soort,a.soort),kost:KOSTEN[paarSleutel(v.soort,a.soort)]});
    else if(Math.abs(d-60)<1&&v.soort==='CH3'&&a.soort==='CH3')uit.push({soort:'gauche',paar:'CH3CH3',kost:KOSTEN.gauche});
  }
  return uit;
}
export const tabelEnergie=(m,phi)=>Math.round(interacties(m,phi).reduce((s,x)=>s+x.kost,0)*10)/10;
/* Vloeiende kromme door de zes punten (0, 60 … 300°): fourierreeks tot orde 3,
   die precies door de waarden uit de tabel gaat. */
export function energieKromme(m){
  const ph=[0,60,120,180,240,300],E=ph.map(p=>tabelEnergie(m,p));
  const f=p=>{const x=p*graad;return [1,Math.cos(x),Math.sin(x),Math.cos(2*x),Math.sin(2*x),Math.cos(3*x)];};
  const A=ph.map(f),c=los(A,E);
  const kromme=p=>f(p).reduce((s,v,i)=>s+v*c[i],0);
  kromme.punten=ph.map((p,i)=>({hoek:p,E:E[i]}));kromme.min=Math.min(...E);
  return kromme;
}
function los(A,b){ // Gauss-eliminatie
  const n=b.length,M=A.map((r,i)=>[...r,b[i]]);
  for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;[M[k],M[p]]=[M[p],M[k]];
    for(let i=k+1;i<n;i++){const f=M[i][k]/M[k][k];for(let j=k;j<=n;j++)M[i][j]-=f*M[k][j];}}
  const x=new Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=M[i][n];for(let j=i+1;j<n;j++)s-=M[i][j]*x[j];x[i]=s/M[i][i];}
  return x;
}
/* Naam van de stand. Gestaffeld/verduisterd altijd; bij twee CH₃-referentie-
   groepen ook anti / gauche / volledig verduisterd. */
export function standNaam(m,phi){
  const p=norm360(Math.round(phi)),r=p%120===0?'verduisterd':p%60===0?'gestaffeld':null;
  if(!r)return {stand:null,naam:'tussenstand'};
  const n=newman(zetHoek(m,phi));
  if(n.voor[0].soort==='CH3'&&n.achter[0].soort==='CH3'&&m.voor.filter(i=>soort(m,i)==='CH3').length===1&&m.achter.filter(i=>soort(m,i)==='CH3').length===1){
    const d=Math.min(p,360-p);
    return {stand:r,naam:d===0?'volledig verduisterd':d===60?'gauche':d===120?'verduisterd':'anti'};
  }
  return {stand:r,naam:r};
}

/* =====================================================================
   2. CYCLOHEXAAN
   ===================================================================== */
/* Tabel 4.1: 1,3-diaxiale spanning per interactie met één H (kJ/mol). */
export const DIAXIAAL={F:0.5,Cl:1.0,Br:1.0,OH:2.1,CH3:3.8,CH2CH3:4.0,'CH(CH3)2':4.6,'C(CH3)3':11.4,C6H5:6.3,COOH:2.9,CN:0.4};
export const GROEP_TEKST={F:'F',Cl:'Cl',Br:'Br',OH:'OH',CH3:'CH₃',CH2CH3:'CH₂CH₃','CH(CH3)2':'CH(CH₃)₂','C(CH3)3':'C(CH₃)₃',C6H5:'C₆H₅',COOH:'COOH',CN:'CN'};
export const GROEP_NAAM={F:'fluor',Cl:'chloor',Br:'broom',OH:'hydroxy',CH3:'methyl',CH2CH3:'ethyl','CH(CH3)2':'isopropyl','C(CH3)3':'tert-butyl',C6H5:'fenyl',COOH:'carboxy',CN:'cyaan'};
// atoom dat aan de ring vastzit, voor de kleur in 3D
export const GROEP_ATOOM={F:'F',Cl:'Cl',Br:'Br',OH:'O',CH3:'C',CH2CH3:'C','CH(CH3)2':'C','C(CH3)3':'C',C6H5:'C',COOH:'C',CN:'C'};
/* Een ring: per C-atoom (0–5) een groep en de kant (boven/onder). */
export const RINGEN=[
  {id:'cyclohexaan',naam:'cyclohexaan',sub:[]},
  {id:'methyl',naam:'methylcyclohexaan',sub:[[0,'CH3','boven']]},
  {id:'ethyl',naam:'ethylcyclohexaan',sub:[[0,'CH2CH3','boven']]},
  {id:'isopropyl',naam:'isopropylcyclohexaan',sub:[[0,'CH(CH3)2','boven']]},
  {id:'tbutyl',naam:'tert-butylcyclohexaan',sub:[[0,'C(CH3)3','boven']]},
  {id:'fenyl',naam:'fenylcyclohexaan',sub:[[0,'C6H5','boven']]},
  {id:'ol',naam:'cyclohexanol',sub:[[0,'OH','boven']]},
  {id:'fluor',naam:'fluorcyclohexaan',sub:[[0,'F','boven']]},
  {id:'chloor',naam:'chloorcyclohexaan',sub:[[0,'Cl','boven']]},
  {id:'broom',naam:'broomcyclohexaan',sub:[[0,'Br','boven']]},
  {id:'zuur',naam:'cyclohexaancarbonzuur',sub:[[0,'COOH','boven']]},
  {id:'nitril',naam:'cyclohexaancarbonitril',sub:[[0,'CN','boven']]},
  {id:'cis12',naam:'cis-1,2-dimethylcyclohexaan',sub:[[0,'CH3','boven'],[1,'CH3','boven']]},
  {id:'trans12',naam:'trans-1,2-dimethylcyclohexaan',sub:[[0,'CH3','boven'],[1,'CH3','onder']]},
  {id:'cis14',naam:'cis-1,4-dimethylcyclohexaan',sub:[[0,'CH3','boven'],[3,'CH3','boven']]},
  {id:'trans14',naam:'trans-1,4-dimethylcyclohexaan',sub:[[0,'CH3','boven'],[3,'CH3','onder']]},
  {id:'tbu4cl',naam:'cis-1-tert-butyl-4-chloorcyclohexaan',sub:[[0,'C(CH3)3','boven'],[3,'Cl','boven']]},
];
export const ring=id=>{const r=RINGEN.find(x=>x.id===id);if(!r)throw new Error('Onbekend: '+id);return r;};

/* Stoel: C-atomen op een cirkel, om en om 0,25 Å boven en onder het vlak.
   s = +1 of −1 (de twee stoelen). t (0..1) loopt van stoel s naar −s
   (schematische overgang via een vlakke ring; geen echte route). */
const R_RING=1.446,Z_RING=0.25;
export function stoelPos(s=1,t=0){
  const z=Z_RING*s*(1-2*t);
  return [0,1,2,3,4,5].map(k=>[R_RING*Math.cos(k*Math.PI/3),R_RING*Math.sin(k*Math.PI/3),(k%2===0?z:-z)]);
}
/* Twee tetraëdrische richtingen buiten de ring; de bijna verticale is axiaal. */
export function richtingen(C,k){
  const a=C[(k+5)%6],b=C[(k+1)%6],p=C[k];
  const u1=eenheid(min(a,p)),u2=eenheid(min(b,p)),bis=eenheid(maal(plus(u1,u2),-1)),n=eenheid(kruis(u1,u2));
  const hk=54.75*graad,d1=plus(maal(bis,Math.cos(hk)),maal(n,Math.sin(hk))),d2=plus(maal(bis,Math.cos(hk)),maal(n,-Math.sin(hk)));
  const [ax,eq]=Math.abs(d1[2])>Math.abs(d2[2])?[d1,d2]:[d2,d1];
  return {ax,eq};
}
/* Bij stoel s: is de groep op C-atoom k aan kant `kant` axiaal? */
export function isAxiaal(s,k,kant){
  const C=stoelPos(s),{ax}=richtingen(C,k);
  return (ax[2]>0)===(kant==='boven');
}
/* Spanning van één stoel volgens tabel 4.1 (+ gauche tussen naburige CH₃'s,
   behalve als ze allebei axiaal staan: dan staan ze anti). */
export function stoelEnergie(r,s){
  const regels=[];let E=0;
  for(const [k,g,kant] of r.sub){if(isAxiaal(s,k,kant)){const e=2*DIAXIAAL[g];E+=e;regels.push({tekst:`${GROEP_TEKST[g]} axiaal: 2 × ${komma(DIAXIAAL[g])}`,kost:e});}}
  for(let i=0;i<r.sub.length;i++)for(let j=i+1;j<r.sub.length;j++){
    const [k1,g1,z1]=r.sub[i],[k2,g2,z2]=r.sub[j];
    if((Math.abs(k1-k2)===1||Math.abs(k1-k2)===5)&&g1==='CH3'&&g2==='CH3'&&!(isAxiaal(s,k1,z1)&&isAxiaal(s,k2,z2))){E+=KOSTEN.gauche;regels.push({tekst:'CH₃ en CH₃ gauche',kost:KOSTEN.gauche});}
  }
  return {E:rond(E),regels,posities:r.sub.map(([k,g,kant])=>({k,g,kant,axiaal:isAxiaal(s,k,kant)}))};
}
/* 3D-model van een stoel: 6 C, axiale en equatoriale H, en groepen als één
   bol met een label. rol: 'ring' | 'ax' | 'eq'. Bij t tussen 0 en 1 is het
   een schematische overgang naar de andere stoel. */
export function ringMolecuul(r,s=1,t=0){
  const C=stoelPos(s,t),atomen=[],bindingen=[],pos=[];
  C.forEach((p,k)=>{atomen.push({e:'C',rol:'ring',k});pos.push(p);});
  for(let k=0;k<6;k++)bindingen.push({a:k,b:(k+1)%6,o:1});
  for(let k=0;k<6;k++){
    const {ax,eq}=richtingen(C,k);
    // een groep blijft altijd aan dezelfde kant van de ring; boven = de richting met de grootste z
    const [bov,ond]=ax[2]>eq[2]?[ax,eq]:[eq,ax];
    for(const [kant,d] of [['boven',bov],['onder',ond]]){
      const rol=d===ax?'ax':'eq';
      const sub=r.sub.find(([kk,,z])=>kk===k&&z===kant);
      const i=atomen.length;
      if(sub){const g=sub[1];atomen.push({e:GROEP_ATOOM[g],label:GROEP_TEKST[g],groep:g,rol,k,kant});pos.push(plus(C[k],maal(d,1.55)));}
      else{atomen.push({e:'H',rol,k,kant});pos.push(plus(C[k],maal(d,1.09)));}
      bindingen.push({a:k,b:i,o:1});
    }
  }
  return {atomen,bindingen,pos,naam:r.naam,id:r.id};
}
export const R_GAS=8.315,T_KAMER=298;
/* Percentage van de stabielste stoel bij temperatuur T (ΔE = −RT ln K). */
export function percentage(dE,T=T_KAMER){const K=Math.exp(Math.abs(dE)*1000/(R_GAS*T));return 100*K/(1+K);}
export function vergelijk(r){
  const a=stoelEnergie(r,1),b=stoelEnergie(r,-1),dE=rond(Math.abs(a.E-b.E));
  return {a,b,dE,beste:a.E<b.E?1:b.E<a.E?-1:0,procent:dE?percentage(dE):50};
}
const rond=x=>Math.round(x*10)/10;
export const komma=x=>String(rond(x)).replace('.',',');
