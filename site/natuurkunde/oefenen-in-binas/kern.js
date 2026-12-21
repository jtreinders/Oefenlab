// Oefenen in Binas: zoekopdrachten voor de eigen Binas van de leerling.
// De Binas-gegevens (tabellen, constanten, stofgegevens, formules) komen uit Rekenen met formules,
// zodat beide labs precies dezelfde waarden en vindplaatsen gebruiken.
import {NIVEAUS,niveau,BINAS,BINAS_TABELLEN,constante,metaalDichtheid,soortelijkeWarmte,soortelijkeWeerstand,
  vloeistofDichtheid,stookwaarde,hemelMassa,FORMULES,basisVorm,nl,leesGetal,dichtbij} from '../rekenen-met-formules/kern.js';
export {NIVEAUS,niveau,BINAS,BINAS_TABELLEN,nl,leesGetal,dichtbij};

let rand=Math.random;
export function zetToeval(f){rand=f||Math.random;}
const kies=a=>a[Math.floor(rand()*a.length)];
const schud=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const bk=nv=>niveau(nv).binas;

/* ---------- tabelnummers ---------- */
// "tabel 35A4" → {nr:'35',deel:'35A4'}; "tabel 7, nr. 8" → {nr:'7',deel:'7'}
export function tabelCode(t){const m=String(t).match(/(\d+)([A-Z]?\d*)/);return m?{nr:m[1],deel:m[1]+m[2]}:{nr:'',deel:''};}
export const tabelTitel=(nv,nr)=>(BINAS_TABELLEN[bk(nv)].find(([n])=>n===nr)||[])[1]||'';
// Alleen de bestaande wegwijzer, geen tabelinhoud. Woorden mogen in elke volgorde.
export function vindTabellen(nv,zoek=''){
  const normaal=s=>String(s).normalize('NFD').replace(/\p{Mark}/gu,'').toLowerCase();
  const woorden=normaal(zoek).replace(/(\d+)[a-z]\d*/g,'$1').split(/[^\p{Letter}\d]+/u).filter(w=>w&&w!=='tabel');
  return BINAS_TABELLEN[bk(nv)].filter(([nr,titel])=>woorden.every(w=>/^\d+$/.test(w)?nr===w:normaal(titel).includes(w)));
}

// Goed als het hoofdnummer klopt (35 of 35A4 is allebei goed bij tabel 35A4). Leerlingen typen soms "tabel 7".
export function kijkTabelNa(antwoord,goed){
  const a=String(antwoord||'').toUpperCase().replace(/TABEL|SCHEMA|NR\.?|\s/g,'');
  if(!a)return {leeg:true};
  const g=tabelCode(goed),m=a.match(/^(\d+)([A-Z]?\d*)$/);
  if(!m)return {goed:false,raar:true};
  if(m[1]!==g.nr)return {goed:false};
  // een deeltabel die niet bestaat (35C1 als het 35A4 is) is fout
  if(m[2]&&g.deel!==g.nr&&m[1]+m[2]!==g.deel)return {goed:false,bijna:true};
  return {goed:true,precies:m[1]+m[2]===g.deel};
}

/* ---------- grootheden en eenheden (vmbo tabel 6, havo/vwo tabel 4) ---------- */
// Alleen grootheden die zeker in tabel 6 van de vmbo-Binas en tabel 4 van Binas havo/vwo staan.
// e: eenheid per Binas [basis, kgt, b7]; null = niet vragen op dat niveau.
const GH=[
  ['afgelegde weg','s',['m','m','m']],
  ['tijd','t',['s','s','s']],
  ['snelheid','v',['m/s','m/s','m/s']],
  ['versnelling','a',['m/s²','m/s²','m/s²']],
  ['massa','m',['kg','kg','kg']],
  ['kracht','F',['N','N','N']],
  ['arbeid','W',['J','J','J']],
  ['energie','E',['J','J','J']],
  ['vermogen','P',['W','W','W']],
  ['dichtheid','ρ',['g/cm³','g/cm³','kg/m³']],
  ['druk','p',['Pa','Pa','Pa']],
  ['oppervlakte','A',['m²','m²','m²']],
  ['volume','V',['m³','m³','m³']],
  ['lengte','l',['m','m','m']],
  ['moment','M',['Nm','Nm','N m']],
  ['frequentie','f',['Hz','Hz','Hz']],
  ['trillingstijd','T',['s','s','s']],
  ['elektrische spanning','U',['V','V','V']],
  ['stroomsterkte','I',['A','A','A']],
  ['weerstand','R',['Ω','Ω','Ω']],
  ['capaciteit (van een accu)','C',['Ah','Ah',null]],
  ['soortelijke warmte','c',[null,'J/(g·K)','J/(kg·K)']],
  ['warmte','Q',[null,'J','J']],
  ['lading','Q',[null,null,'C']],
  ['golflengte','λ',[null,null,'m']],
];
const IDX={basis:0,kgt:1,b7:2};
export const grootheden=nv=>GH.filter(g=>g[2][IDX[bk(nv)]]).map(([naam,sym,e])=>({naam,sym,e:e[IDX[bk(nv)]]}));

/* ---------- voorvoegsels (vmbo tabel 3, havo/vwo tabel 2) ---------- */
const VV=[['giga','G',9],['mega','M',6],['kilo','k',3],['hecto','h',2],['deci','d',-1],['centi','c',-2],['milli','m',-3],['micro','µ',-6],['nano','n',-9]];
const SUPC={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
export const macht=n=>'10'+String(n).split('').map(c=>SUPC[c]).join('');
export const factorTekst=n=>`${macht(n)} (= ${nl(10**n,Math.max(0,-n))})`;
export const voorvoegsels=nv=>VV.filter(v=>bk(nv)!=='basis'||Math.abs(v[2])<=6&&v[0]!=='micro').map(([naam,sym,n])=>({naam,sym,n}));

/* ---------- constanten (vmbo tabel 1, havo/vwo tabel 7A en andere) ---------- */
// Waarden per Binas; tabel = waar je het opzoekt. Bronnen: de drie Binassen die JT aanleverde (8-12-2026).
const CONST_EXTRA={
  luchtdruk:{naam:'de luchtdruk (standaarddruk)',basis:{w:100000,e:'Pa',tabel:'tabel 1'},kgt:{w:1.0e5,e:'Pa',tabel:'tabel 1',kop:'1,0 · 10⁵ Pa'},b7:{w:1.01325e5,e:'Pa',tabel:'tabel 7A',kop:'1,01325 · 10⁵ Pa'}},
  waterrho:{naam:'de dichtheid van water',basis:{w:1.00,e:'g/cm³',tabel:'tabel 1'},kgt:{w:1.0,e:'g/cm³',tabel:'tabel 1'},b7:{w:998.2,e:'kg/m³',tabel:'tabel 11',kop:'0,9982 · 10³ kg m⁻³ (bij 293 K)'}},
  cwater:{naam:'de soortelijke warmte van water',basis:{w:4.18,e:'J/(g·°C)',tabel:'tabel 14'},kgt:{w:4.18,e:'J/(g·K)',tabel:'tabel 16'},b7:{w:4180,e:'J/(kg·K)',tabel:'tabel 11',kop:'4,18 · 10³ J kg⁻¹ K⁻¹'}},
  smeltwarmte:{naam:'de smeltwarmte van ijs',basis:{w:334,e:'J/g',tabel:'tabel 14'},kgt:{w:334,e:'J/g',tabel:'tabel 16'},b7:{w:334000,e:'J/kg',tabel:'tabel 11',kop:'334 · 10³ J kg⁻¹'}},
};
function constantenLijst(nv){
  const b=bk(nv),uit=[];
  const g=constante('g',nv);uit.push({id:'g',naam:'de valversnelling g',w:g.w,e:'m/s²',tabel:g.tabel,noot:g.noot});
  const vg=constante('vgeluid',nv);uit.push({id:'vgeluid',naam:'de geluidssnelheid in lucht',w:vg.w,e:'m/s',tabel:vg.tabel,kop:b==='b7'?'0,343 · 10³ m s⁻¹ (lucht, 293 K)':null});
  // basis: 300 000 km/s; kgt: 3,0 · 10⁸ m/s; havo/vwo: 2,99792458 · 10⁸ m/s
  const c=constante('clicht',nv);
  uit.push(b==='basis'?{id:'clicht',naam:'de lichtsnelheid',w:300000,e:'km/s',tabel:c.tabel}
    :{id:'clicht',naam:'de lichtsnelheid',w:c.w,e:'m/s',tabel:c.tabel,kop:b==='b7'?'2,99792458 · 10⁸ m s⁻¹':'3,0 · 10⁸ m/s'});
  for(const [id,x] of Object.entries(CONST_EXTRA))uit.push({id,naam:x.naam,...x[b]});
  if(b==='b7'){const G=constante('G',nv);uit.push({id:'G',naam:'de gravitatieconstante G',w:G.w,e:'N·m²/kg²',tabel:G.tabel,kop:'6,67430 · 10⁻¹¹ N m² kg⁻²'});}
  return uit;
}
export {constantenLijst as constanten};

/* ---------- stofgegevens ---------- */
const STOFVRAGEN={
  dichtheid:{grootheid:'dichtheid',stoffen:['aluminium','koper','ijzer','lood','goud','zilver','tin'],maak:metaalDichtheid,kop:{b7:x=>`${nl(x/1000)} · 10³ kg m⁻³`}},
  warmte:{grootheid:'soortelijke warmte',stoffen:['water','aluminium','koper','ijzer','olijfolie','alcohol'],maak:soortelijkeWarmte,niet:['basis'],kop:{b7:x=>`${nl(x/1000)} · 10³ J kg⁻¹ K⁻¹`}},
  weerstand:{grootheid:'soortelijke weerstand',stoffen:['koper','aluminium','ijzer','zilver','nikkel','constantaan'],maak:soortelijkeWeerstand,niet:['basis'],alleenKgt:['constantaan'],kop:{b7:x=>`${nl(x*1e9)} · 10⁻⁹ Ω m`}},
  vloeistof:{grootheid:'dichtheid',stoffen:['water','zeewater'],maak:vloeistofDichtheid,niet:['basis'],kop:{b7:x=>`${nl(x/1000,4)} · 10³ kg m⁻³`}},
  stook:{grootheid:'stookwaarde',stoffen:['benzine','gasolie','aardgas (Gronings)','hout','steenkool'],maak:n=>stookwaarde(n),alleen:['b7'],kop:{b7:(x,e)=>e==='J/kg'?`${nl(x/1e6)} · 10⁶ J kg⁻¹`:x>=1e9?`${nl(x/1e9)} · 10⁹ J m⁻³`:`${nl(x/1e6)} · 10⁶ J m⁻³`}},
  hemel:{grootheid:'massa',stoffen:['aarde','maan','Mars'],maak:n=>hemelMassa(n),alleen:['b7'],kop:{b7:x=>`${nl(x/1e24,4)} · 10²⁴ kg`}},
};
export function stofOpties(nv){
  const b=bk(nv),uit=[];
  for(const [soort,S] of Object.entries(STOFVRAGEN)){
    if(S.niet&&S.niet.includes(b))continue;if(S.alleen&&!S.alleen.includes(b))continue;
    for(const st of S.stoffen){if(b==='b7'&&S.alleenKgt&&S.alleenKgt.includes(st))continue;uit.push({soort,stof:st});}
  }
  return uit;
}
function stofGegeven(nv,soort,stof){
  const S=STOFVRAGEN[soort],x=S.maak(stof,nv),b=bk(nv);
  const kop=S.kop&&S.kop[b]?S.kop[b](x.w,x.e):null;
  const naam=soort==='hemel'?x.naam:`de ${S.grootheid} van ${stof}`;
  return {naam,w:x.w,e:x.e,tabel:x.tabel,kop};
}

/* ---------- formules ---------- */
export function formuleOpties(nv){
  const b=bk(nv);
  return Object.entries(FORMULES).filter(([,F])=>F.vorm[b]&&F.binas&&F.binas[b]&&!F.hulp).map(([id])=>id);
}

/* ---------- de soorten zoekopdrachten ---------- */
export const SOORTEN=[
  {id:'grootheid',titel:'Grootheden en eenheden',desc:'Zoek het symbool en de eenheid van een grootheid op.'},
  {id:'voorvoegsel',titel:'Voorvoegsels',desc:'Wat betekent kilo, milli of mega?'},
  {id:'constante',titel:'Constanten',desc:'Zoek een vaste waarde op, zoals g of de lichtsnelheid.'},
  {id:'stof',titel:'Stofgegevens',desc:'Zoek de dichtheid, soortelijke warmte of een andere stofwaarde op.'},
  {id:'formule',titel:'Formules zoeken',desc:'In welke tabel staat de formule, en hoe ziet hij eruit?'},
];

// Een vraag heeft altijd twee stappen: 1 de tabel, 2 het antwoord (keuze of getal + eenheid).
export function maakVraag(soort,nv,opties={}){
  if(soort==='mix')soort=kies(SOORTEN.map(s=>s.id));
  const b=bk(nv),B=BINAS[b];
  if(soort==='grootheid'){
    const lijst=grootheden(nv),g=opties.naam?lijst.find(x=>x.naam===opties.naam):kies(lijst);
    const vraag=kies(['sym','e']);
    const andereSym=[...new Set(lijst.filter(x=>x.sym!==g.sym).map(x=>x.sym))];
    const andereE=[...new Set(lijst.map(x=>x.e).filter(e=>e!==g.e))];
    const keuzes=vraag==='sym'?schud([g.sym,...schud(andereSym).slice(0,3)]):schud([g.e,...schud(andereE).slice(0,3)]);
    return {soort,nv,tabel:B.grootheden,
      tekst:vraag==='sym'?`Welk symbool hoort bij de grootheid <b>${g.naam}</b>?`:`Wat is de eenheid van ${g.naam} (${g.sym})?`,
      zoek:`${g.naam}`,vorm:'keuze',keuzes,goed:vraag==='sym'?g.sym:g.e,
      regel:{kop:['grootheid','symbool','eenheid'],rij:[g.naam,g.sym,g.e]},
      uitleg:vraag==='sym'?`In ${B.grootheden} staat bij ${g.naam} het symbool ${g.sym}.`:`In ${B.grootheden} staat bij ${g.naam} de eenheid ${g.e}.`};
  }
  if(soort==='voorvoegsel'){
    const lijst=voorvoegsels(nv),v=kies(lijst),richting=kies(['factor','naam']);
    const keuzes=richting==='factor'?schud([v.n,...schud(lijst.filter(x=>x.n!==v.n).map(x=>x.n)).slice(0,3)]).map(factorTekst)
      :schud([v.naam,...schud(lijst.filter(x=>x.naam!==v.naam).map(x=>x.naam)).slice(0,3)]);
    return {soort,nv,tabel:B.voorvoegsels,
      tekst:richting==='factor'?`Wat betekent het voorvoegsel <b>${v.naam} (${v.sym})</b>?`:`Welk voorvoegsel hoort bij de factor <b>${macht(v.n)}</b>?`,
      zoek:'voorvoegsels',vorm:'keuze',keuzes,goed:richting==='factor'?factorTekst(v.n):v.naam,
      regel:{kop:['voorvoegsel','symbool','factor'],rij:[v.naam,v.sym,macht(v.n)]},
      uitleg:`${v.naam} (${v.sym}) betekent ${factorTekst(v.n)}. Voorbeeld: 1 ${v.sym}m = ${macht(v.n)} m.`};
  }
  if(soort==='constante'){
    const c=opties.id?constantenLijst(nv).find(x=>x.id===opties.id):kies(constantenLijst(nv));
    return {soort,nv,tabel:c.tabel,tekst:`Zoek ${c.naam} op in jouw Binas. Schrijf de waarde en de eenheid op.`,
      zoek:c.naam.replace(/^de /,''),vorm:'getal',w:c.w,e:c.e,kop:c.kop||null,noot:c.noot||null,
      regel:{kop:['grootheid','in Binas'],rij:[c.naam.replace(/^de /,''),c.kop||`${exact(c.w)} ${c.e}`]},
      uitleg:`${hoofd(c.naam)} staat in ${c.tabel}: ${exact(c.w)} ${c.e}.${c.kop?` In Binas staat ${c.kop}.`:''}${c.noot?' '+c.noot:''}`};
  }
  if(soort==='stof'){
    const o=opties.stof?{soort:opties.stofsoort,stof:opties.stof}:kies(stofOpties(nv)),x=stofGegeven(nv,o.soort,o.stof);
    return {soort,nv,tabel:x.tabel,tekst:`Zoek ${x.naam} op in jouw Binas. Schrijf de waarde en de eenheid op.`,
      zoek:x.naam.replace(/^de /,''),vorm:'getal',w:x.w,e:x.e,kop:x.kop,stof:o,
      regel:{kop:['stof',x.naam.replace(/^de /,'').replace(/ van .*/,'')+' in Binas'],rij:[o.stof,x.kop||`${exact(x.w)} ${x.e}`]},
      uitleg:`${hoofd(x.naam)} staat in ${x.tabel}: ${exact(x.w)} ${x.e}.${x.kop?` In de tabel staat ${x.kop}: de factor in de kolomkop hoort bij het getal.`:''}`};
  }
  // formule
  const lijst=formuleOpties(nv),id=opties.f||kies(lijst),F=FORMULES[id];
  const goedVorm=basisVorm(F,b);
  const fout=schud((F.fout&&F.fout[b])||[]).filter(v=>v!==goedVorm).slice(0,1);
  // geen dubbele keuzes: een foute vorm kan gelijk zijn aan een andere formule (1/R tegenover R_tot = R₁ + R₂)
  const andere=[...new Set(schud(lijst.filter(k=>k!==id).map(k=>basisVorm(FORMULES[k],b)).filter(v=>v!==goedVorm&&!fout.includes(v))))].slice(0,2);
  return {soort,nv,tabel:F.binas[b],tekst:`Zoek de formule voor <b>${F.naam}</b> op. In welke tabel staat hij? En hoe ziet hij eruit?`,
    zoek:F.naam,vorm:'keuze',keuzes:schud([goedVorm,...fout,...andere]),goed:goedVorm,formule:id,
    regel:{kop:['formule','in Binas'],rij:[F.naam,goedVorm]},
    uitleg:`De formule voor ${F.naam} staat in ${F.binas[b]}: ${goedVorm}.`};
}
const hoofd=t=>t.charAt(0).toUpperCase()+t.slice(1);
// Zoals het in Binas staat: alle cijfers, met een komma (11,35 en niet 11,4).
export const exact=w=>{if(Math.abs(w)<1e-3&&w!==0)return nl(w);const t=String(+w.toPrecision(10)).split('.');return t[0].replace(/\B(?=(\d{3})+(?!\d))/g,' ')+(t[1]?','+t[1]:'');};

/* ---------- nakijken van het getal ---------- */
// Accepteert ook de schrijfwijze met de factor uit de kolomkop: 8,96 · 10³ of 8,96e3.
const EGELIJK={'Nm':['N m','N·m'],'N m':['Nm','N·m'],'J/(g·K)':['J/(g·°C)'],'J/(g·°C)':['J/(g·K)'],'N·m²/kg²':['N m² kg⁻²','N m²/kg²']};
export function kijkGetalNa(q,tekst,eenheid){
  const w=leesGetal(tekst);
  if(!Number.isFinite(w))return {soort:'geen-getal'};
  const okE=eenheid===q.e||(EGELIJK[q.e]||[]).includes(eenheid);
  if(dichtbij(w,q.w,0.01)){return okE?{goed:true}:{soort:'eenheid'};}
  // alleen het getal uit de tabel overgenomen, zonder de factor uit de kolomkop
  if(q.kop){const m=q.kop.match(/^([\d ,]+)/);if(m){const kaal=leesGetal(m[1]);if(dichtbij(w,kaal,0.01)&&!dichtbij(kaal,q.w,0.01))return {soort:'factor'};}}
  return {soort:'getal'};
}
export const FOUT={
  'geen-getal':'Vul een getal in. Je mag ook 8,96 · 10³ of 8,96e3 schrijven.',
  eenheid:'Het getal klopt, maar de eenheid niet. Kijk in de kolomkop welke eenheid erbij hoort.',
  factor:'Je hebt alleen het getal overgenomen. In de kolomkop staat ook een factor, zoals 10³. Die hoort erbij.',
  getal:'Dit getal staat niet in de goede rij of tabel. Kijk nog eens: staat de stof of grootheid echt in deze rij?',
};
export const eenhedenKeuze=q=>[...new Set([q.e,...{
  'm/s²':['m/s','N','m'],'m/s':['m/s²','km/h','m'],'Pa':['N','bar','kg/m³'],'g/cm³':['kg/m³','g','cm³'],'kg/m³':['g/cm³','kg','m³'],
  'J/(g·K)':['J/(kg·K)','J/g','J'],'J/(kg·K)':['J/(g·K)','J/kg','J'],'J/(g·°C)':['J/(kg·K)','J/g','J'],'J/g':['J/kg','J','J/(g·K)'],'J/kg':['J/g','J','J/(kg·K)'],
  'Ω·mm²/m':['Ω·m','Ω','Ω/m'],'Ω·m':['Ω·mm²/m','Ω','Ω/m'],'J/m³':['J/kg','J','J/L'],'kg':['g','N','kg/m³'],'km/s':['m/s','km/h','m/s²'],'N·m²/kg²':['N','N/kg','m/s²'],
}[q.e]||[]])];
