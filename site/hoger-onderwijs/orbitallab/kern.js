// Kern van het Orbitallab: elektronenconfiguraties, ionen, kwantumgetallen en periodiek systeem.
// Geen DOM. Tests: node --test bronnen/tests/orbitallab.test.mjs

export const SYMBOOL=('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr '+
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu '+
  'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn').split(' ');
export const NAAM=('waterstof helium lithium beryllium boor koolstof stikstof zuurstof fluor neon natrium magnesium aluminium silicium fosfor zwavel chloor argon '+
  'kalium calcium scandium titaan vanadium chroom mangaan ijzer kobalt nikkel koper zink gallium germanium arseen seleen broom krypton '+
  'rubidium strontium yttrium zirkonium niobium molybdeen technetium ruthenium rodium palladium zilver cadmium indium tin antimoon telluur jood xenon '+
  'cesium barium lanthaan cerium praseodymium neodymium promethium samarium europium gadolinium terbium dysprosium holmium erbium thulium ytterbium lutetium '+
  'hafnium tantaal wolfraam renium osmium iridium platina goud kwik thallium lood bismut polonium astaat radon').split(' ');
export const MAXZ=SYMBOOL.length; // 86

export const L_LETTER='spdf';
// Vulvolgorde volgens de (n + l)-regel (Madelung). Subniveau = '4s', '3d', ...
export const VOLGORDE=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
export const nVan=s=>+s[0];
export const lVan=s=>L_LETTER.indexOf(s[1]);
export const orbitalen=s=>2*lVan(s)+1;
export const max=s=>2*orbitalen(s);
export const EDELGAS={2:'He',10:'Ne',18:'Ar',36:'Kr',54:'Xe',86:'Rn'};

// Uitzonderingen op de vulvolgorde (grondtoestand, gemeten), Z 1–86.
export const UITZONDERING={
  24:{'4s':1,'3d':5}, 29:{'4s':1,'3d':10},
  41:{'5s':1,'4d':4}, 42:{'5s':1,'4d':5}, 44:{'5s':1,'4d':7}, 45:{'5s':1,'4d':8}, 46:{'5s':0,'4d':10}, 47:{'5s':1,'4d':10},
  57:{'4f':0,'5d':1}, 58:{'4f':1,'5d':1}, 64:{'4f':7,'5d':1},
  78:{'6s':1,'5d':9}, 79:{'6s':1,'5d':10}
};
export const isUitzondering=Z=>Z in UITZONDERING;

/** Configuratie als Map subniveau → aantal, in vulvolgorde, zonder nullen. */
function schoon(m){const r=new Map();for(const s of VOLGORDE)if(m.get(s))r.set(s,m.get(s));return r;}

/** Vullen volgens de vulvolgorde, zonder uitzonderingen. */
export function opbouw(aantal){
  const m=new Map();let rest=aantal;
  for(const s of VOLGORDE){if(rest<=0)break;const k=Math.min(rest,max(s));m.set(s,k);rest-=k;}
  return m;
}
/** Grondtoestand van het neutrale atoom (met uitzonderingen). */
export function configuratie(Z){
  const m=opbouw(Z);
  if(UITZONDERING[Z])for(const [s,k] of Object.entries(UITZONDERING[Z]))m.set(s,k);
  return schoon(m);
}
export const aantal=c=>[...c.values()].reduce((a,b)=>a+b,0);

/** Configuratie van een ion. lading > 0: eerst uit de hoogste n (bij gelijke n de hoogste l). */
export function ionConfig(Z,lading){
  const m=new Map(configuratie(Z));
  if(lading>0){
    for(let k=0;k<lading;k++){
      const s=[...m.keys()].filter(x=>m.get(x)>0).sort((a,b)=>nVan(b)-nVan(a)||lVan(b)-lVan(a))[0];
      if(!s)throw new Error('te veel elektronen weg');
      m.set(s,m.get(s)-1);
    }
  }else if(lading<0){
    for(let k=0;k<-lading;k++){const s=VOLGORDE.find(x=>(m.get(x)||0)<max(x));m.set(s,(m.get(s)||0)+1);}
  }
  return schoon(m);
}
/** Denkfout bij positieve ionen: elektronen eruit in omgekeerde vulvolgorde (dus eerst 3d i.p.v. 4s). */
export function ionOmgekeerd(Z,lading){
  const m=new Map(configuratie(Z));
  for(let k=0;k<lading;k++){const s=[...VOLGORDE].reverse().find(x=>(m.get(x)||0)>0);m.set(s,m.get(s)-1);}
  return schoon(m);
}

/** Grootste edelgaskern die helemaal in de configuratie zit. */
export function kern(c){
  let best=null;
  for(const z of Object.keys(EDELGAS).map(Number)){
    if(z>aantal(c))continue;
    const e=configuratie(z);
    if([...e].every(([s,k])=>c.get(s)===k))best=z;
  }
  return best;
}

const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
export const sup=n=>String(n).split('').map(d=>SUP[+d]).join('');
/** Notatie, bv. '1s² 2s² 2p⁶' of '[Ar] 4s² 3d⁶'. opt.kern: edelgasnotatie. opt.plat: '1s2 2s2' (voor invoer). */
export function notatie(c,opt={}){
  const k=opt.kern?kern(c):null,kc=k?configuratie(k):new Map();
  const delen=[];
  if(k)delen.push(`[${EDELGAS[k]}]`);
  for(const [s,n] of c){if(kc.get(s)===n)continue;delen.push(s+(opt.plat?n:sup(n)));}
  return delen.join(' ')||(k?'':'—');
}

/** Lees een ingetypte configuratie. Vergevingsgezind voor vorm (spaties, ^, superscript, punten, komma's). */
export function lees(tekst){
  let t=String(tekst||'').trim();
  if(!t)return {fout:'leeg'};
  t=t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,d=>SUP.indexOf(d));
  const m=new Map();const fouten=[];
  const kernM=t.match(/\[\s*([A-Za-z]{1,2})\s*\]/g)||[];
  if(kernM.length>1)return {fout:'Gebruik maar één edelgaskern.'};
  if(kernM.length){
    const sym=kernM[0].replace(/[\[\]\s]/g,'');
    const z=Object.keys(EDELGAS).find(k=>EDELGAS[k].toLowerCase()===sym.toLowerCase());
    if(!z)return {fout:`[${sym}] is geen edelgas. Tussen de haken staat He, Ne, Ar, Kr, Xe of Rn.`};
    for(const [s,k] of configuratie(+z))m.set(s,k);
    t=t.replace(kernM[0],' ');
  }
  const re=/([0-9])\s*([spdfSPDF])\s*\^?\s*\(?([0-9]{1,2})\)?/g;let x;
  const gezien=new Set();
  const rest=t.replace(re,(_,n,l,k)=>{
    const s=n+l.toLowerCase();
    if(gezien.has(s))fouten.push(`${s} staat er twee keer in.`);
    gezien.add(s);
    if(m.has(s))fouten.push(`${s} zit al in de edelgaskern.`);
    m.set(s,(m.get(s)||0)+ +k);return ' ';
  }).replace(/[\s,.;·+]/g,'');
  if(rest)return {fout:`Ik kan „${rest.slice(0,12)}” niet lezen. Schrijf elk subniveau als 2p6 of 2p⁶.`};
  if(fouten.length)return {fout:fouten[0]};
  return {c:m};
}

export function gelijk(a,b){
  const s=new Set([...a.keys(),...b.keys()]);
  for(const k of s)if((a.get(k)||0)!==(b.get(k)||0))return false;
  return true;
}

/** Zoek de belangrijkste denkfout in een (geldig gelezen) antwoord. Geeft null als het klopt. */
export function diagnose(antw,juist,{Z=null,lading=0}={}){
  if(gelijk(antw,juist))return null;
  for(const s of antw.keys()){
    const n=nVan(s),l=lVan(s);
    if(l<0)return `${s} bestaat niet.`;
    if(l>=n)return `${s} bestaat niet: l moet kleiner zijn dan n. In schil ${n} zitten alleen ${[...L_LETTER.slice(0,n)].map(x=>n+x).join(', ')}.`;
    if(antw.get(s)>max(s))return `In ${s} passen maximaal ${max(s)} elektronen: ${orbitalen(s)} orbitaal${orbitalen(s)>1?'en':''} × 2 (uitsluitingsprincipe van Pauli).`;
  }
  const na=aantal(antw),nj=aantal(juist);
  if(na!==nj)return `Je hebt ${na} elektronen ingevuld. Het moeten er ${nj} zijn${lading?` (${Z} protonen, lading ${ladingTekst(lading)})`:''}.`;
  if(Z&&lading>0&&gelijk(antw,ionOmgekeerd(Z,lading)))
    return 'Je haalde de elektronen weg uit het subniveau dat het laatst gevuld is. Bij een positief ion gaan eerst de elektronen met de hoogste n eruit: ns vóór (n−1)d.';
  if(Z&&!lading&&isUitzondering(Z)&&gelijk(antw,opbouw(Z)))
    return `Volgens de vulvolgorde klopt dit, maar ${NAAM[Z-1]} is een uitzondering: ${notatie(juist,{kern:true})}.`;
  const s=VOLGORDE.find(x=>(antw.get(x)||0)!==(juist.get(x)||0));
  const voor=VOLGORDE.slice(0,VOLGORDE.indexOf(s)).find(x=>(antw.get(x)||0)<(juist.get(x)||0));
  if((antw.get(s)||0)>(juist.get(s)||0)){
    const eerder=VOLGORDE.slice(0,VOLGORDE.indexOf(s)).filter(x=>(antw.get(x)||0)<max(x)).at(-1);
    return eerder?`${s} heeft te veel elektronen, terwijl ${eerder} nog niet vol is. Volg de vulvolgorde: eerst ${eerder}, dan ${s}.`:`${s} heeft te veel elektronen.`;
  }
  const later=VOLGORDE.slice(VOLGORDE.indexOf(s)+1).find(x=>(antw.get(x)||0)>(juist.get(x)||0));
  return later?`${s} is nog niet vol, maar je zette al elektronen in ${later}. Volg de vulvolgorde: ${VOLGORDE.slice(0,Math.max(VOLGORDE.indexOf(later),VOLGORDE.indexOf(s))+1).join(' → ')}.`
    :(voor?`Kijk nog eens naar ${voor}.`:`Kijk nog eens naar ${s}.`);
}
export const ladingTekst=q=>q===0?'0':(Math.abs(q)===1?'':Math.abs(q))+(q>0?'+':'−');
export const ionNaam=(Z,q)=>SYMBOOL[Z-1]+(q?(Math.abs(q)===1?'':sup(Math.abs(q))).replace(/^$/,'')+(q>0?'⁺':'⁻'):'');

/** Orbitaaldiagram volgens Hund: per subniveau een lijst hokjes met aantal elektronen (0, 1 of 2). */
export function hokjes(s,k){
  const o=orbitalen(s),r=Array(o).fill(0);
  for(let i=0;i<k;i++)r[i%o]++;
  return r;
}
export const ongepaard=c=>[...c].reduce((t,[s,k])=>t+Math.min(k,max(s)-k),0);
/** Controle van een ingevuld diagram voor één subniveau (array met 0/1/2). */
export function controleerHokjes(s,vak,nodig){
  const som=vak.reduce((a,b)=>a+b,0);
  if(som!==nodig)return {ok:false,soort:'aantal',som};
  const enkel=vak.filter(x=>x===1).length,leeg=vak.filter(x=>x===0).length,dubbel=vak.filter(x=>x===2).length;
  if(dubbel>0&&(leeg>0))return {ok:false,soort:'hund'};
  return {ok:true};
}

/** Kwantumgetallen van een elektron: subniveau, hokje (0 = links, ml = −l) en spin (0 = ↑, 1 = ↓). */
export function kwantum(s,hokje,spin){return {n:nVan(s),l:lVan(s),ml:hokje-lVan(s),ms:spin?-0.5:0.5};}
export const msTekst=ms=>ms>0?'+½':'−½';
/** Mag deze combinatie? Geeft null of de reden. */
export function magSet(n,l,ml,ms){
  if(!(n>=1))return 'n is een positief geheel getal.';
  if(l<0||l>n-1)return `l loopt van 0 tot n − 1 = ${n-1}.`;
  if(Math.abs(ml)>l)return `mₗ loopt van −l tot +l: hier van −${l} tot +${l}.`;
  if(Math.abs(ms)!==0.5)return 'mₛ is +½ of −½.';
  return null;
}

/** Blok (s, p, d, f) volgens de plaats in het periodiek systeem. He hoort bij het s-blok.
    Met La in groep 3 en Ce–Lu in de f-rij (indeling van het boek, OpenStax figuur 3.29; besluit JT 29-11-2026, #603)
    valt dit samen met het laatst gevulde subniveau in de vulvolgorde, behalve bij La (d-blok) en Lu (f-blok). */
export function blok(Z){if(Z===2)return 's';const p=plaats(Z);return p.rij===8?'f':p.kol<=2?'s':p.kol<=12?'d':'p';}
/** Plaats in het periodiek systeem: rij 1–7 (rij 8 = f-rij van periode 6), kolom 1–18. */
export function plaats(Z){
  if(Z===1)return {rij:1,kol:1};
  if(Z===2)return {rij:1,kol:18};
  const per=[[3,10,2],[11,18,3]];
  for(const [a,b,p] of per)if(Z>=a&&Z<=b){const i=Z-a;return {rij:p,kol:i<2?i+1:i+11};}
  if(Z<=36)return {rij:4,kol:Z-18};
  if(Z<=54)return {rij:5,kol:Z-36};
  if(Z<=56)return {rij:6,kol:Z-54};
  if(Z===57)return {rij:6,kol:3};           // La in groep 3
  if(Z<=71)return {rij:8,kol:Z-58+3};      // Ce–Lu in de f-rij
  return {rij:6,kol:Z-72+4};                // Hf–Rn
}
export const periode=Z=>{const r=plaats(Z).rij;return r===8?6:r;};
export const groep=Z=>plaats(Z).rij===8?null:plaats(Z).kol;
/** Elektronen buiten de edelgaskern. */
export function buitenKern(c){const k=kern(c);return aantal(c)-(k||0);}
/** Elektronen in de buitenste schil (hoogste n). */
export function buitensteSchil(c){const n=Math.max(...[...c.keys()].map(nVan));return {n,k:[...c].filter(([s])=>nVan(s)===n).reduce((a,[,k])=>a+k,0)};}
/** Elektronen per schil (voor het schillenbeeld). */
export function perSchil(c){const r={};for(const [s,k] of c)r[nVan(s)]=(r[nVan(s)]||0)+k;return r;}

/** Ionen die in Oefenen voorkomen. Hun configuratie is vergeleken met gemeten grondtoestanden (zie de tests). */
export const IONEN=[[11,1],[12,2],[13,3],[19,1],[20,2],[7,-3],[8,-2],[9,-1],[16,-2],[17,-1],[35,-1],[34,-2],[21,3],[22,2],[23,3],[24,3],[25,2],[26,2],[26,3],[27,2],[28,2],[29,1],[29,2],[30,2],[31,3],[47,1],[48,2],[50,2],[82,2],[53,-1]];
export const ionGecontroleerd=(Z,q)=>q===0||IONEN.some(([z,l])=>z===Z&&l===q);
