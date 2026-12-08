// Rekenkern van "Rekenen met formules" (natuurkunde/NaSk 1).
// Bevat: niveaus en hun Binas, grootheden, eenheden, constanten per Binas, het formuleregister,
// de opgavengenerators (snelheid, versnelling, arbeid) en het nakijken.
// Geen DOM: dit bestand wordt ook getest met node (bronnen/tests/rekenen-met-formules.test.mjs).

/* ---------- niveaus en Binas-edities ---------- */
// Elk niveau gebruikt de Binas die bij het centrale examen hoort. Tabelnummers zijn nagekeken
// in de boeken die JT op 8-12-2026 aanleverde (zie Voor de docent in index.html).
export const BINAS={
  basis:{naam:'Binas vmbo-basis',grootheden:'tabel 6',voorvoegsels:'tabel 3',omrekenen:'tabel 2',constanten:'tabel 1',
    groothedenUitleg:'Daar staan de grootheid, het symbool en een voorbeeld met de eenheid.'},
  kgt:{naam:'Binas vmbo-kgt (2e editie)',grootheden:'tabel 6',voorvoegsels:'tabel 3',omrekenen:'tabel 2',constanten:'tabel 1',
    groothedenUitleg:'Daar staan de grootheid, het symbool en de eenheid.'},
  b7:{naam:'Binas havo/vwo (7e editie)',grootheden:'tabel 4',voorvoegsels:'tabel 2',omrekenen:'tabel 5',constanten:'tabel 7A',
    groothedenUitleg:'Daar staan alle grootheden op alfabet, met symbool en eenheid.'},
};
export const NIVEAUS=[
  {id:'bb',naam:'vmbo-basis',kort:'basis',binas:'basis',rang:0},
  {id:'kb',naam:'vmbo-kader',kort:'kader',binas:'kgt',rang:1},
  {id:'gt',naam:'vmbo-gl/tl',kort:'gl/tl',binas:'kgt',rang:2},
  {id:'havo',naam:'havo',kort:'havo',binas:'b7',rang:3},
  {id:'vwo',naam:'vwo',kort:'vwo',binas:'b7',rang:4},
];
export const niveau=id=>NIVEAUS.find(n=>n.id===id)||NIVEAUS[2];
const vanaf=(nv,min)=>niveau(nv).rang>=niveau(min).rang;
export const binasVan=nv=>BINAS[niveau(nv).binas];

/* ---------- eenheden ---------- */
// f = factor naar de SI-eenheid van de dimensie.
export const EENHEDEN={
  'm':{dim:'L',f:1},'km':{dim:'L',f:1000},'cm':{dim:'L',f:0.01},
  's':{dim:'T',f:1},'min':{dim:'T',f:60},'h':{dim:'T',f:3600},
  'm/s':{dim:'V',f:1},'km/h':{dim:'V',f:1/3.6},
  'm/s²':{dim:'A',f:1},
  'N':{dim:'F',f:1},'kN':{dim:'F',f:1000},
  'J':{dim:'E',f:1},'kJ':{dim:'E',f:1000},
  'kg':{dim:'M',f:1},'g':{dim:'M',f:0.001},
  '°C':{dim:'Temp',f:1},
  'kWh':{dim:'E',f:3.6e6},'MJ':{dim:'E',f:1e6},
  'kg/m³':{dim:'Rho',f:1},'g/cm³':{dim:'Rho',f:1000},
  'm³':{dim:'Vol',f:1},'dm³':{dim:'Vol',f:1e-3},'cm³':{dim:'Vol',f:1e-6},'L':{dim:'Vol',f:1e-3},'mL':{dim:'Vol',f:1e-6},
  'm²':{dim:'Ar',f:1},'dm²':{dim:'Ar',f:1e-2},'cm²':{dim:'Ar',f:1e-4},'mm²':{dim:'Ar',f:1e-6},
  'Pa':{dim:'Pr',f:1},'hPa':{dim:'Pr',f:100},'kPa':{dim:'Pr',f:1000},'bar':{dim:'Pr',f:1e5},
  'W':{dim:'Pw',f:1},'kW':{dim:'Pw',f:1000},
  'V':{dim:'U',f:1},'A':{dim:'I',f:1},'mA':{dim:'I',f:1e-3},'Ω':{dim:'R',f:1},'kΩ':{dim:'R',f:1000},
};
export const SI={L:'m',T:'s',V:'m/s',A:'m/s²',F:'N',E:'J',M:'kg',Temp:'°C',Rho:'kg/m³',Vol:'m³',Ar:'m²',Pr:'Pa',Pw:'W',U:'V',I:'A',R:'Ω'};
// Namen van de soorten eenheden (voor de keuzelijst met groepen)
export const DIMNAAM={L:'lengte',T:'tijd',V:'snelheid',A:'versnelling',F:'kracht',E:'energie',M:'massa',Temp:'temperatuur',Rho:'dichtheid',Vol:'volume',Ar:'oppervlakte',Pr:'druk',Pw:'vermogen',U:'spanning',I:'stroomsterkte',R:'weerstand'};
export const naarSI=(w,e)=>w*EENHEDEN[e].f;
export const vanSI=(w,e)=>w/EENHEDEN[e].f;

/* ---------- grootheden ---------- */
// sym = symbool zoals in Binas; html = met subscript.
export const GROOTHEDEN={
  s:{naam:'afstand (afgelegde weg)',sym:'s',html:'s',dim:'L'},
  t:{naam:'tijd',sym:'t',html:'t',dim:'T'},
  v:{naam:'snelheid',sym:'v',html:'v',dim:'V'},
  vb:{naam:'beginsnelheid',sym:'vb',html:'v<sub>b</sub>',dim:'V'},
  ve:{naam:'eindsnelheid',sym:'ve',html:'v<sub>e</sub>',dim:'V'},
  a:{naam:'versnelling',sym:'a',html:'a',dim:'A'},
  F:{naam:'kracht',sym:'F',html:'F',dim:'F'},
  W:{naam:'arbeid',sym:'W',html:'W',dim:'E'},
  m:{naam:'massa',sym:'m',html:'m',dim:'M'},
  Fz:{naam:'zwaartekracht (gewicht)',sym:'Fz',html:'F<sub>z</sub>',dim:'F'},
  h:{naam:'hoogte',sym:'h',html:'h',dim:'L'},
  T:{naam:'temperatuur',sym:'T',html:'T',dim:'Temp'},
  g:{naam:'valversnelling',sym:'g',html:'g',dim:'A'},
  rho:{naam:'dichtheid',sym:'ρ',html:'ρ',dim:'Rho'},
  V:{naam:'volume',sym:'V',html:'V',dim:'Vol'},
  A:{naam:'oppervlakte',sym:'A',html:'A',dim:'Ar'},
  l:{naam:'lengte',sym:'l',html:'l',dim:'L'},
  b:{naam:'breedte',sym:'b',html:'b',dim:'L'},
  p:{naam:'druk',sym:'p',html:'p',dim:'Pr'},
  P:{naam:'vermogen',sym:'P',html:'P',dim:'Pw'},
  E:{naam:'energie',sym:'E',html:'E',dim:'E'},
  U:{naam:'spanning',sym:'U',html:'U',dim:'U'},
  I:{naam:'stroomsterkte',sym:'I',html:'I',dim:'I'},
  R:{naam:'weerstand',sym:'R',html:'R',dim:'R'},
};
// Rekeneenheid van een grootheid in deze opgave (standaard de SI-eenheid; bij vmbo-dichtheid g, cm³ en g/cm³; bij kWh-sommen kW, h en kWh).
export const rekenE=(q,k)=>(q.reken&&q.reken[k])||SI[GROOTHEDEN[k].dim];
export function rekenEenheden(q){
  const ks=new Set([...q.data.filter(d=>d.g).map(d=>d.g),...q.keten.map(s=>s.onb)]);
  return [...new Set([...ks].map(k=>rekenE(q,k)))];
}
// In de keuzelijst: naam en symbool, zonder eenheid (de eenheid zoekt de leerling zelf op).
export const grootheidTekst=k=>`${GROOTHEDEN[k].naam} (${GROOTHEDEN[k].sym})`;

/* ---------- constanten: elk Binas zijn eigen waarde ---------- */
export const CONSTANTEN={
  g:{naam:'valversnelling',sym:'g',voor:'g',eenheid:'m/s²',
    basis:{w:10,tabel:'tabel 1',tabellen:['1'],noot:'In tabel 1 staat 9,81 m/s², maar je rekent met 10 m/s².'},
    kgt:{w:10,tabel:'tabel 1',tabellen:['1']},
    b7:{w:9.81,tabel:'tabel 7A',tabellen:['7','30']}},
  vgeluid:{naam:'geluidssnelheid in lucht',sym:'v',voor:'v',eenheid:'m/s',
    basis:{w:343,tabel:'tabel 1',tabellen:['1','20']},kgt:{w:343,tabel:'tabel 1',tabellen:['1','27']},
    b7:{w:343,tabel:'tabel 15A',tabellen:['15'],noot:'Daar staat 0,343 · 10³ m/s (lucht, 293 K).'}},
};
// voor = het symbool waarvoor de constante in de formule staat (de geluidssnelheid is v)
export const constVoor=k=>CONSTANTEN[k].voor||k;
// Alle waarden die de leerling in Binas opzoekt: constanten (g, geluidssnelheid) en stofgegevens (dichtheid van een metaal).
export function binasWaarden(q){
  return [...(q.constanten||[]).map(k=>{const c=constante(k,q.nv);return {voor:constVoor(k),w:c.w,e:c.eenheid,tabel:c.tabel,tabellen:c.tabellen,naam:c.naam,sym:c.sym};}),...(q.stoffen||[])];
}
// Dichtheid van metalen per Binas (basis tabel 13, kgt tabel 15: g/cm³; havo/vwo tabel 8: 10³ kg/m³).
export const METALEN={aluminium:[2.70,2.70,2.70],koper:[8.96,8.96,8.96],ijzer:[7.87,7.87,7.87],lood:[11.35,11.35,11.3],goud:[19.30,19.30,19.3],zilver:[10.50,10.50,10.50],tin:[7.28,7.28,7.31]};
export function metaalDichtheid(naam,nv){
  const bk=niveau(nv).binas,i={basis:0,kgt:1,b7:2}[bk],w=METALEN[naam][i];
  return bk==='b7'?{voor:'rho',w:w*1000,e:'kg/m³',tabel:'tabel 8',tabellen:['8'],naam:`dichtheid van ${naam}`,sym:'ρ'}
    :{voor:'rho',w,e:'g/cm³',tabel:bk==='basis'?'tabel 13':'tabel 15',tabellen:[bk==='basis'?'13':'15'],naam:`dichtheid van ${naam}`,sym:'ρ'};
}
// De tabellen die een leerling kan kiezen bij "zoek op in Binas" (titels zoals in het boek).
export const BINAS_TABELLEN={
  basis:[['1','Veel gebruikte waarden'],['2','Omrekenregels'],['3','Vermenigvuldigingsfactoren'],['5','Omtrek, oppervlakte en inhoud'],['6','Enkele grootheden'],['7','Beweging, kracht en dichtheid'],['8','Geluid'],['9','Energie'],['10','Elektriciteit'],['13','Gegevens van enkele vaste stoffen'],['14','Gegevens van enkele vloeistoffen'],['20','Voortplantingssnelheid van geluid in enkele stoffen']],
  kgt:[['1','Veel gebruikte waarden'],['2','Omrekenregels'],['3','Vermenigvuldigingsfactoren'],['5','Omtrek, oppervlakte en inhoud'],['6','Enkele grootheden'],['7','Beweging en kracht'],['8','Geluid'],['9','Vaste stoffen, vloeistoffen en gassen'],['10','Energie'],['12','Elektriciteit'],['15','Gegevens van enkele vaste stoffen'],['16','Gegevens van enkele vloeistoffen'],['17','Gegevens van enkele gassen en dampen'],['27','Voortplantingssnelheid van geluid in enkele stoffen']],
  b7:[['2','Vermenigvuldigingsfactoren'],['3','Basisgrootheden en grondeenheden in het SI'],['4','Grootheden en eenheden in het SI'],['5','Omrekenfactoren van eenheden'],['7','Waarden van enige constanten'],['8','Gegevens van metalen'],['10','Gegevens van vaste stoffen'],['11','Gegevens van vloeistoffen'],['12','Gegevens van gassen en dampen'],['15','Geluid'],['30','De aarde'],['31','Zonnestelsel'],['35','Natuurkundeformules']],
};
export const constante=(k,nv)=>({...CONSTANTEN[k],...CONSTANTEN[k][niveau(nv).binas]});

/* ---------- getallen ---------- */
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
export function nl(x,dec){
  if(!Number.isFinite(x))return '?';
  // heel kleine getallen in wetenschappelijke notatie: 5,0 · 10⁻⁵
  if(x!==0&&Math.abs(x)<0.001&&dec===undefined){const [m,e]=x.toExponential(2).split('e');return `${m.replace('.',',').replace(/,?0+$/,'')} · 10${String(Number(e)).split('').map(c=>SUP[c]).join('')}`;}
  if(dec===undefined){const a=Math.abs(x);dec=a>=100?0:a>=10?1:a>=1?2:3;}
  let s=(Math.round(x*10**dec)/10**dec).toFixed(dec);
  if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');
  const [h,d]=s.split('.');
  const hh=h.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  return d?`${hh},${d}`:hh;
}
// Leest 3,6 / 3.6 / 3 600 / 1,2e3 / 1,2·10^3 / 1,2 x 10^3 / 1,2×10³.
export function leesGetal(t){
  if(t==null)return NaN;
  let s=String(t).trim().replace(/[\s  ]/g,'').replace(/−/g,'-');
  if(!s)return NaN;
  const sup={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'};
  s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g,c=>sup[c]);
  const m=s.match(/^([+-]?[\d.,]+)(?:(?:[x×*·]10\^?|e|E)([+-]?\d+))?$/);
  if(!m)return NaN;
  let g=m[1];
  if(g.includes(',')&&g.includes('.'))g=g.replace(/\./g,'').replace(',','.');
  else g=g.replace(',','.');
  if((g.match(/\./g)||[]).length>1)return NaN;
  const v=Number(g)*(m[2]?10**Number(m[2]):1);
  return Number.isFinite(v)?v:NaN;
}
export const dichtbij=(x,doel,rel=0.015)=>Number.isFinite(x)&&Math.abs(x-doel)<=Math.max(rel*Math.abs(doel),1e-9);

/* ---------- formuleregister ---------- */
// Per formule: grootheden, vrijgemaakte vormen per notatie (basis gebruikt × en :), oplossers,
// vindplaats per Binas en examenstatus. 'examen' gaat over Binas havo/vwo tabel 35:
// kolom havo/vwo = 'havo/vwo', kolom vwo = 'vwo', kolom overige = 'overige'.
export const FORMULES={
  snelheid:{naam:'snelheid',vars:['s','v','t'],basis:'s',
    vorm:{
      basis:{s:'s = v × t',v:'v = s : t',t:'t = s : v'},
      kgt:{s:'s = v · t',v:'v = s / t',t:'t = s / v'},
      b7:{s:'s = v · t',v:'v = s / t',t:'t = s / v'}},
    fout:{basis:['v = t : s','t = v : s','s = v : t'],kgt:['v = t / s','t = v / s','s = v / t'],b7:['v = t / s','t = v / s','s = v / t']},
    los:{s:x=>x.v*x.t,v:x=>x.s/x.t,t:x=>x.s/x.v},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 1 en 2',b7:'tabel 35A1'},
    examen:{b7:'havo/vwo'}},
  versnelling:{naam:'versnelling',vars:['a','ve','vb','t'],basis:'a',
    vorm:{
      basis:{a:'a = (v<sub>eind</sub> − v<sub>begin</sub>) : t',t:'t = (v<sub>eind</sub> − v<sub>begin</sub>) : a',ve:'v<sub>eind</sub> = v<sub>begin</sub> + a × t'},
      kgt:{a:'a = (v<sub>e</sub> − v<sub>b</sub>) / t',t:'t = (v<sub>e</sub> − v<sub>b</sub>) / a',ve:'v<sub>e</sub> = v<sub>b</sub> + a · t'},
      b7:{a:'a = Δv / Δt',t:'Δt = Δv / a',ve:'v<sub>e</sub> = v<sub>b</sub> + a · Δt'}},
    fout:{basis:['a = t : (v<sub>eind</sub> − v<sub>begin</sub>)','a = v<sub>eind</sub> × t','t = a × (v<sub>eind</sub> − v<sub>begin</sub>)'],
      kgt:['a = t / (v<sub>e</sub> − v<sub>b</sub>)','a = v<sub>e</sub> · t','t = a · (v<sub>e</sub> − v<sub>b</sub>)'],
      b7:['a = Δt / Δv','a = v · Δt','Δt = a · Δv']},
    los:{a:x=>(x.ve-x.vb)/x.t,t:x=>(x.ve-x.vb)/x.a,ve:x=>x.vb+x.a*x.t},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 3',b7:'tabel 35A1'},
    examen:{b7:'havo/vwo'}},
  arbeid:{naam:'arbeid',vars:['W','F','s'],basis:'W',
    vorm:{
      basis:{W:'W = F × s',F:'F = W : s',s:'s = W : F'},
      kgt:{W:'W = F · s',F:'F = W / s',s:'s = W / F'},
      b7:{W:'W = F · s',F:'F = W / s',s:'s = W / F'}},
    fout:{basis:['W = F : s','F = s : W','s = F : W'],kgt:['W = F / s','F = s / W','s = F / W'],b7:['W = F / s','F = s / W','s = F / W']},
    los:{W:x=>x.F*x.s,F:x=>x.W/x.s,s:x=>x.W/x.F},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 11',b7:'tabel 35A4'},
    examen:{b7:'havo/vwo'}},
  zwaartekracht:{naam:'zwaartekracht (gewicht)',vars:['Fz','m','g'],basis:'Fz',
    vorm:{basis:{Fz:'F<sub>z</sub> = m × g',m:'m = F<sub>z</sub> : g'},kgt:{Fz:'F<sub>z</sub> = m · g',m:'m = F<sub>z</sub> / g'},b7:{Fz:'F<sub>z</sub> = m · g',m:'m = F<sub>z</sub> / g'}},
    fout:{basis:['F<sub>z</sub> = m : g','F<sub>z</sub> = g : m'],kgt:['F<sub>z</sub> = m / g','F<sub>z</sub> = g / m'],b7:['F<sub>z</sub> = m / g','F<sub>z</sub> = g / m']},
    los:{Fz:x=>x.m*x.g,m:x=>x.Fz/x.g},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 9',b7:'tabel 35A3'},
    examen:{b7:'havo/vwo'}},
};
const vf=(a,b)=>({basis:a,kgt:b,b7:b});
Object.assign(FORMULES,{
  dichtheid:{naam:'dichtheid',vars:['rho','m','V'],basis:'rho',
    vorm:vf({rho:'ρ = m : V',m:'m = ρ × V',V:'V = m : ρ'},{rho:'ρ = m / V',m:'m = ρ · V',V:'V = m / ρ'}),
    fout:vf(['ρ = V : m','m = ρ : V','V = ρ × m'],['ρ = V / m','m = ρ / V','V = ρ · m']),
    los:{rho:x=>x.m/x.V,m:x=>x.rho*x.V,V:x=>x.m/x.rho},
    binas:{basis:'tabel 7',kgt:'tabel 9, nr. 1',b7:'tabel 35C1'},examen:{b7:'havo/vwo'}},
  druk:{naam:'druk',vars:['p','F','A'],basis:'p',
    vorm:vf({p:'p = F : A',F:'F = p × A',A:'A = F : p'},{p:'p = F / A',F:'F = p · A',A:'A = F / p'}),
    fout:vf(['p = A : F','F = p : A','A = p × F'],['p = A / F','F = p / A','A = p · F']),
    los:{p:x=>x.F/x.A,F:x=>x.p*x.A,A:x=>x.F/x.p},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 10',b7:'tabel 35C1'},examen:{b7:'overige'}},
  vermogen:{naam:'vermogen (arbeid)',vars:['P','W','t'],basis:'P',
    vorm:vf({P:'P = W : t',W:'W = P × t',t:'t = W : P'},{P:'P = W / t',W:'W = P · t',t:'t = W / P'}),
    fout:vf(['P = t : W','W = P : t','t = P × W'],['P = t / W','W = P / t','t = P · W']),
    los:{P:x=>x.W/x.t,W:x=>x.P*x.t,t:x=>x.W/x.P},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 12',b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  energie:{naam:'energie en vermogen',vars:['E','P','t'],basis:'E',
    vorm:vf({E:'E = P × t',P:'P = E : t',t:'t = E : P'},{E:'E = P · t',P:'P = E / t',t:'t = E / P'}),
    fout:vf(['E = P : t','P = t : E','t = P × E'],['E = P / t','P = t / E','t = P · E']),
    los:{E:x=>x.P*x.t,P:x=>x.E/x.t,t:x=>x.E/x.P},
    binas:{basis:'tabel 9 en 10',kgt:'tabel 10, nr. 4 en tabel 12, nr. 3',b7:'tabel 35A4 en 35D1'},examen:{b7:'havo/vwo'}},
  elvermogen:{naam:'elektrisch vermogen',vars:['P','U','I'],basis:'P',
    vorm:vf({P:'P = U × I',U:'U = P : I',I:'I = P : U'},{P:'P = U · I',U:'U = P / I',I:'I = P / U'}),
    fout:vf(['P = U : I','U = I : P','I = U × P'],['P = U / I','U = I / P','I = U · P']),
    los:{P:x=>x.U*x.I,U:x=>x.P/x.I,I:x=>x.P/x.U},
    binas:{basis:'tabel 10',kgt:'tabel 12, nr. 2',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  weerstand:{naam:'weerstand (wet van Ohm)',vars:['R','U','I'],basis:{basis:'R',kgt:'R',b7:'U'},
    vorm:{basis:{R:'R = U : I',U:'U = I × R',I:'I = U : R'},kgt:{R:'R = U / I',U:'U = I · R',I:'I = U / R'},b7:{U:'U = I · R',R:'R = U / I',I:'I = U / R'}},
    fout:vf(['R = I : U','U = I : R','I = U × R'],['R = I / U','U = I / R','I = U · R']),
    los:{R:x=>x.U/x.I,U:x=>x.I*x.R,I:x=>x.U/x.R},
    binas:{basis:'tabel 10',kgt:'tabel 12, nr. 1',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  oppervlakte:{naam:'oppervlakte rechthoek',vars:['A','l','b'],basis:'A',hulp:true,
    vorm:vf({A:'A = l × b'},{A:'A = l · b'}),fout:vf(['A = l : b'],['A = l / b']),
    los:{A:x=>x.l*x.b},
    binas:{basis:'tabel 5',kgt:'tabel 5',b7:'tabel 36B'},examen:{b7:'wiskunde'}},
});
export const basisVorm=(F,bk)=>F.vorm[bk][typeof F.basis==='object'?F.basis[bk]:F.basis];

// Formules die op de formulekaart staan maar nog niet in de oefeningen (eerste versie).
export const KAART_EXTRA=[
  {naam:'eenparig versnelde beweging',vorm:{kgt:'s<sub>e</sub> = v<sub>b</sub> · t + ½ · a · t²',b7:'x(t) = x₀ + v₀t + ½at²'},binas:{kgt:'tabel 7, nr. 4',b7:'tabel 35A1'},examen:{b7:'overige'}},
  {naam:'arbeid onder een hoek',vorm:{b7:'W = F · s · cos α'},binas:{b7:'tabel 35A4'},examen:{b7:'vwo'}},
];
export const vorm=(f,onb,nv)=>FORMULES[f].vorm[niveau(nv).binas][onb];
export const examenTekst=(f,nv)=>{
  if(niveau(nv).binas!=='b7')return 'staat in jouw Binas';
  const e=(f.examen||{}).b7;
  return e==='havo/vwo'?'examenformule havo en vwo':e==='vwo'?(nv==='vwo'?'examenformule vwo':'alleen vwo'):e==='wiskunde'?'wiskundeformule':'geen examenformule (kolom overige)';
};

/* ---------- toeval ---------- */
let rand=Math.random;
export function zetToeval(f){rand=f||Math.random;}
const kies=a=>a[Math.floor(rand()*a.length)];
const tussen=(a,b,stap=1)=>a+stap*Math.floor(rand()*(Math.round((b-a)/stap)+1));
const schud=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const rond=(x,d=3)=>Math.round(x*10**d)/10**d;

/* ---------- opgaven ---------- */
// Een opgave:
// { familie, nv, tekst (met {0},{1},… op de plek van de gegevens), slot (de vraagzin),
//   data:[{w,e,g}]  (g = grootheid of null als je het niet nodig hebt),
//   gevraagd:{g,e,vrij}  (vrij = de leerling mag zelf een passende eenheid kiezen),
//   keten:[{f,onb}]  (de formules in volgorde; bij twee formules is de eerste een tussenstap),
//   constanten:[k], antwoord (in eenheid gevraagd.e), tussen (SI-waarde van de tussenuitkomst),
//   omreken:[{i,naar,w}]  (welke gegevens je moet omrekenen) }

const BEWEGERS=[
  {wie:'Een fietser',naam:'Sem',voor:'hij',werk:'fietst',v:[4,7],dis:['De fiets heeft een massa van {k}.',12,18],
    intro:'Sem fietst elke ochtend naar school.',sterk:[['De vorige keer deed {voor} er {k} over.','min',14,30],['Van school fietst {voor} daarna nog {k} door naar de sporthal.','km',1.5,4,0.5]]},
  {wie:'Een wandelaar',naam:'Lotte',voor:'ze',werk:'loopt',v:[1,2],dis:['In de rugzak zit {k}.',4,9],
    intro:'Lotte maakt een wandeling door de duinen.',sterk:[['Na de wandeling rust {voor} {k} uit op een bankje.','min',10,25,5],['De hele route is {k} lang.','km',12,20]]},
  {wie:'Een trein',naam:'De intercity',voor:'hij',werk:'rijdt',v:[25,40],dis:['De trein heeft {k} wagons.',4,9,true],
    intro:'Een intercity rijdt van Utrecht naar Amersfoort.',sterk:[['De trein is {k} lang.','m',160,260,20],['In Amersfoort staat de trein {k} stil.','min',2,6],['Op dit traject mag hij maximaal {k} rijden.','km/h',160,160]]},
  {wie:'Een auto',naam:'De auto',voor:'hij',werk:'rijdt',v:[20,32],dis:['De auto heeft een massa van {k}.',900,1400,false,50],
    intro:'Een auto rijdt over de A28.',sterk:[['De maximumsnelheid op deze weg is {k}.','km/h',130,130],['Daarna rijdt de auto nog {k} over een provinciale weg.','km',8,20]]},
  {wie:'Een hardloper',naam:'Daan',voor:'hij',werk:'rent',v:[3,6],dis:['Het is {k}.',12,24,false,1,'T'],
    intro:'Daan traint voor een hardloopwedstrijd.',sterk:[['Voor de training doet {voor} {k} aan rekoefeningen.','min',5,15,5],['Zijn record op deze afstand is {k}.','min',10,40]]},
  {wie:'Een scooter',naam:'Mila',voor:'ze',werk:'rijdt',v:[8,12],dis:['De scooter heeft een massa van {k}.',80,110,false,5],
    intro:'Mila rijdt op haar scooter naar haar werk.',sterk:[['Een scooter mag hier maximaal {k} rijden.','km/h',45,45],['Haar werk ligt nog {k} verder dan haar oude school.','km',2,6]]},
  {wie:'Een schaatser',naam:'De schaatser',voor:'hij',werk:'schaatst',v:[9,13],dis:['Het ijs is {k}.',-6,-1,false,1,'T'],
    intro:'Een schaatser rijdt een training op de 400 m-baan.',sterk:[['Na de training fietst {voor} nog {k} naar huis.','km',3,9],['Tussen twee ritten rust {voor} {k}.','min',3,8]]},
];
const SNELHEID_SETS=[
  {s:'m',t:'s',v:'m/s',min:'bb'},
  {s:'km',t:'h',v:'km/h',min:'bb'},
  {s:'m',t:'min',v:'m/s',min:'bb'},
  {s:'km',t:'min',v:'m/s',min:'kb'},
  {s:'km',t:'s',v:'m/s',min:'kb'},
  {s:'m',t:'s',v:'km/h',min:'gt'},
  {s:'km',t:'min',v:'km/h',min:'gt'},
];
function tijdIn(e,nv){
  if(e==='s')return kies([20,30,40,45,50,60,75,80,90,100,120,150,180,200,240,300]);
  if(e==='min')return vanaf(nv,'havo')?tussen(3,45):kies([2,3,4,5,6,8,10,12,15,20,25,30]);
  return kies([0.5,1,1.5,2,2.5,3]);
}
// een getal dat je zo in een opgave zet (geen 7 decimalen)
function netjes(x,e){
  const a=Math.abs(x);
  if(e==='km'||e==='h'||e==='kN'||e==='kJ')return rond(x,a<10?2:1);
  return a>=1000?Math.round(x/10)*10:a>=100?Math.round(x):rond(x,1);
}
function verstoorder(nv,lijst,kans){
  if(rand()>(kans??(nv==='bb'?0.35:0.6)))return null;
  return lijst;
}
// Sterke afleider (vanaf kader): een gegeven met een eenheid die ook in de som zou kunnen passen,
// zodat de leerling echt moet lezen wat hij nodig heeft. sterk = [[zin, eenheid, laag, hoog, stap]].
function sterkeAfleider(nv,data,zin,sterk,vervang={}){
  if(nv==='bb'||!sterk||!sterk.length||rand()>0.9)return false;
  for(const [tpl,e,lo,hi,stap=1] of schud(sterk)){
    const k=rond(tussen(lo,hi,stap),2);
    const botst=data.some(d=>d.e&&EENHEDEN[d.e]&&EENHEDEN[e]&&EENHEDEN[d.e].dim===EENHEDEN[e].dim&&dichtbij(naarSI(d.w,d.e),naarSI(k,e),0.02));
    if(botst)continue;
    data.push({w:k,e,g:null,los:true});
    let z=tpl.replace('{k}',`{${data.length-1}}`);for(const [a,b] of Object.entries(vervang))z=z.split(`{${a}}`).join(b);
    zin.push(z);return true;
  }
  return false;
}
const hoofd=t=>t.charAt(0).toUpperCase()+t.slice(1);

function genSnelheid(nv,onb){
  if(!onb&&rand()<0.25)return genGeluid(nv);
  const sets=SNELHEID_SETS.filter(x=>vanaf(nv,x.min)),U=kies(sets),wie=kies(BEWEGERS);
  onb=onb||kies(nv==='bb'?['v','v','s','t']:['v','s','t']);
  let v_si=tussen(wie.v[0]*2,wie.v[1]*2)/2;               // nette snelheid in m/s
  if(U.v==='km/h')v_si=tussen(Math.round(wie.v[0]*3.6),Math.round(wie.v[1]*3.6))/3.6; // nette km/h
  const tW=tijdIn(U.t,nv),t_si=naarSI(tW,U.t);
  const sW=netjes(vanSI(v_si*t_si,U.s),U.s);
  const vW=rond(vanSI(v_si,U.v),2);
  const vals={s:{w:sW,e:U.s},t:{w:tW,e:U.t},v:{w:vW,e:U.v}};
  const data=[],zin=[];
  const lang=nv!=='bb',wie_=lang?wie.naam:wie.wie;
  if(lang)zin.push(wie.intro);
  // de gegevens in een vaste volgorde, de onbekende ontbreekt
  if(onb!=='s'&&onb!=='v'){data.push({...vals.s,g:'s'});data.push({...vals.v,g:'v'});zin.push(`${wie_} ${wie.werk} {0} met een snelheid van {1}.`);}
  else if(onb==='s'){data.push({...vals.v,g:'v'});data.push({...vals.t,g:'t'});zin.push(`${wie_} ${wie.werk} {1} lang met een snelheid van {0}.`);}
  else{data.push({...vals.s,g:'s'});data.push({...vals.t,g:'t'});zin.push(`${wie_} legt {0} af in {1}.`);}
  const sterk=sterkeAfleider(nv,data,zin,wie.sterk,{voor:wie.voor});
  const d=sterk?null:verstoorder(nv,wie.dis);
  if(d){const [tpl,lo,hi,heel,stap=1,g='m']=d,k=tussen(lo,hi,stap);data.push({w:k,e:g==='T'?'°C':heel?'':'kg',g:null,los:true});zin.push(tpl.replace('{k}',`{${data.length-1}}`));}
  const vraag={s:`Bereken de afstand die ${lang?wie.naam.replace(/^De /,'de '):wie.wie.toLowerCase().replace(/^een /,'de ')} aflegt`,v:'Bereken de gemiddelde snelheid',t:'Bereken hoe lang dat duurt'}[onb];
  return maakOpgave({familie:'snelheid',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'snelheid',onb}],invul:{}});
}

const ONWEER=[
  {s:'Je ziet een bliksemflits. {t} later hoor je de donder.',t:'Je ziet een bliksemflits. De onweersbui is {s} van je vandaan.',vraagS:'Bereken hoe ver de onweersbui van je af is',
    intro:'Het onweert in de verte.',sterk:[['De bui trekt met {k} over het land.','km/h',20,50,5],['Het regent al {k}.','min',10,40,5]]},
  {s:'Bij een vuurwerkshow zie je een pijl ontploffen. Pas {t} later hoor je de knal.',t:'Bij een vuurwerkshow ontploft een pijl {s} van je vandaan.',vraagS:'Bereken hoe ver de pijl van je af ontplofte',
    intro:'Het is oudejaarsavond.',sterk:[['De pijl vloog in {k} omhoog.','s',2,4],['De hele show duurt {k}.','min',10,20,5]]},
  {s:'Een houthakker slaat aan de overkant van het meer met een bijl op een boom. Je hoort de klap {t} nadat je de bijl ziet raken.',t:'Een houthakker staat {s} van je vandaan aan de overkant van het meer en slaat met een bijl op een boom.',vraagS:'Bereken hoe breed het meer is',
    intro:'Je zit aan de rand van een meer.',sterk:[['De boom is {k} hoog.','m',12,25],['De houthakker slaat elke {k} een keer.','s',3,6]]},
];
function genGeluid(nv,onb){
  const O=kies(ONWEER),c=constante('vgeluid',nv);
  onb=onb||(nv==='bb'?'s':kies(['s','s','t']));
  const t=vanaf(nv,'havo')?rond(tussen(15,90)/10,1):tussen(2,12)*(nv==='bb'?1:0.5)+(nv==='bb'?0:1);
  const s_si=c.w*t,eS=vanaf(nv,'gt')&&s_si>=1000&&rand()<0.6?'km':'m';
  const sW=netjes(vanSI(s_si,eS),eS);
  const data=[],zin=[];
  if(nv!=='bb')zin.push(O.intro);
  if(onb==='s'){data.push({w:t,e:'s',g:'t'});zin.push(O.s.replace('{t}','{0}'));}
  else{data.push({w:sW,e:eS,g:'s'});zin.push(O.t.replace('{s}','{0}'));}
  sterkeAfleider(nv,data,zin,O.sterk);
  const vraag=onb==='s'?O.vraagS:'Bereken na hoeveel tijd je het geluid hoort';
  return maakOpgave({familie:'snelheid',nv,zin:zin.map(z=>z.charAt(0).toUpperCase()+z.slice(1)),data,onb,vraagzin:vraag,gevraagdE:onb==='s'?eS:'s',keten:[{f:'snelheid',onb}],constanten:['vgeluid'],invul:{}});
}

const STARTERS=[
  {wie:'Een auto',doet:'trekt op',vb:[0,0],ve:[12,28],t:[4,12],dis:['De auto heeft een massa van {k}.',900,1400,50],voor:'hij',
    intro:'Het stoplicht springt op groen.',sterk:[['Daarna rijdt {voor} nog {k} met constante snelheid.','s',20,60,5],['Bij het volgende kruispunt moet {voor} na {k} weer stoppen.','m',300,600,50]]},
  {wie:'Een sprinter',doet:'start',vb:[0,0],ve:[6,10],t:[2,4],dis:['De sprint is onderdeel van een wedstrijd met {k} deelnemers.',6,8,1,''],voor:'ze',
    intro:'Bij een sprintwedstrijd klinkt het startschot.',sterk:[['Ze loopt de hele sprint in {k}.','s',11,13,0.1]]},
  {wie:'Een trein',doet:'vertrekt uit het station',vb:[0,0],ve:[15,30],t:[20,60],dis:['De trein is {k} lang.',80,200,10,'s'],voor:'hij',
    intro:'Een sprinter van de NS staat klaar op spoor 3.',sterk:[['De trein is {k} lang.','m',80,200,10],['Hij stond {k} stil langs het perron.','min',2,5],['Het volgende station ligt {k} verder.','km',4,12]]},
  {wie:'Een scooter',doet:'trekt op bij het stoplicht',vb:[0,0],ve:[8,12],t:[3,6],dis:['De berijder heeft een massa van {k}.',55,85,1],voor:'hij',
    intro:'Een scooter staat te wachten voor een rood licht.',sterk:[['Hij heeft {k} gewacht voor het rode licht.','s',20,60,5]]},
  {wie:'Een vrachtwagen',doet:'versnelt op de oprit',vb:[10,16],ve:[20,25],t:[6,15],dis:['De vrachtwagen heeft een massa van {k}.',9000,18000,500],voor:'hij',
    intro:'Een vrachtwagen rijdt de snelweg op.',sterk:[['De oprit is {k} lang.','m',250,400,10],['De vrachtwagen heeft een massa van {k}.','kg',9000,18000,500]]},
  {wie:'Een vliegtuig',doet:'versnelt op de startbaan',vb:[0,0],ve:[60,80],t:[25,40],dis:['De startbaan is {k} lang.',2000,3500,100,'s'],voor:'het',
    intro:'Een vliegtuig staat klaar aan het begin van de startbaan.',sterk:[['De startbaan is {k} lang.','m',2000,3500,100],['Na het opstijgen vliegt het op {k} hoogte.','m',8000,11000,500],['Het vliegtuig wachtte {k} op toestemming om te starten.','min',3,10]]},
];
function genVersnelling(nv,onb){
  let S=kies(STARTERS);
  if(nv==='bb'||nv==='kb')S=kies(STARTERS.filter(x=>x.vb[1]===0||nv==='kb'));
  onb=onb||(nv==='bb'?'a':kies(vanaf(nv,'gt')?['a','a','t','ve']:['a','a','t']));
  const kmh=vanaf(nv,'gt')&&rand()<0.4;
  const e=kmh?'km/h':'m/s';
  let vb=tussen(S.vb[0],S.vb[1]),ve=tussen(S.ve[0],S.ve[1]);
  if(kmh){vb=Math.round(vb*3.6/5)*5;ve=Math.round(ve*3.6/5)*5;}
  const t=tussen(S.t[0],S.t[1]);
  if(!kmh){ // nette versnelling: vmbo op halven, havo/vwo op tienden
    const stap=vanaf(nv,'havo')?0.1:0.5;
    const an=Math.max(stap,Math.round((ve-vb)/t/stap)*stap);
    ve=rond(vb+an*t,2);
  }
  const vbS=naarSI(vb,e),veS=naarSI(ve,e),a=(veS-vbS)/t;
  const aW=rond(a,2);
  const data=[],zin=[];
  if(nv!=='bb')zin.push(S.intro);
  const vbTekst=vb===0?'vanuit stilstand':'';
  if(onb==='a'){
    if(vb===0){data.push({w:0,e,g:'vb',stil:true});data.push({w:ve,e,g:'ve'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} ${S.doet} {0}. Na {2} is de snelheid {1}.`);}
    else{data.push({w:vb,e,g:'vb'});data.push({w:ve,e,g:'ve'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} ${S.doet}. De snelheid gaat in {2} van {0} naar {1}.`);}
  }else if(onb==='t'){
    if(vb===0){data.push({w:0,e,g:'vb',stil:true});data.push({w:ve,e,g:'ve'});data.push({w:aW,e:'m/s²',g:'a'});zin.push(`${S.wie} ${S.doet} {0} met een versnelling van {2}. Uiteindelijk is de snelheid {1}.`);}
    else{data.push({w:vb,e,g:'vb'});data.push({w:ve,e,g:'ve'});data.push({w:aW,e:'m/s²',g:'a'});zin.push(`${S.wie} ${S.doet} van {0} naar {1}, met een versnelling van {2}.`);}
  }else{
    if(vb===0){data.push({w:0,e,g:'vb',stil:true});data.push({w:aW,e:'m/s²',g:'a'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} ${S.doet} {0} met een versnelling van {1}. Dat duurt {2}.`);}
    else{data.push({w:vb,e,g:'vb'});data.push({w:aW,e:'m/s²',g:'a'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} rijdt {0} en ${S.doet} {2} lang met een versnelling van {1}.`);}
  }
  const sterk=sterkeAfleider(nv,data,zin,S.sterk,{voor:S.voor});
  const d=sterk?null:verstoorder(nv,S.dis);
  if(d){const [tpl,lo,hi,stap=1,g='m']=d,k=tussen(lo,hi,stap);data.push({w:k,e:g==='s'?'m':g===''?'':'kg',g:null,los:true});zin.push(tpl.replace('{k}',`{${data.length-1}}`));}
  const vraag={a:'Bereken de versnelling',t:'Bereken hoe lang het versnellen duurt',ve:'Bereken de eindsnelheid'}[onb];
  const gevraagdE={a:'m/s²',t:'s',ve:e}[onb];
  return maakOpgave({familie:'versnelling',nv,zin,data,onb,vraagzin:vraag,gevraagdE,keten:[{f:'versnelling',onb}],invul:{}});
}

const DUWERS=[
  {W:'Je duwt een kast {s} over de vloer. Je duwt met een kracht van {F}.',F:'Je duwt een kast {s} over de vloer. Daarbij verricht je {W} arbeid.',s:'Je duwt een kast over de vloer met een kracht van {F}. Daarbij verricht je {W} arbeid.',
    dis:['De kast heeft een massa van {k}.',30,60,5,'kg'],s_:[1,5],F_:[80,250],intro:'Je helpt met verhuizen.',sterk:[['De kast heeft een massa van {k}.','kg',30,60,5],['De kast is {k} hoog.','m',1.6,2.2,0.1],['Je doet er {k} over.','s',5,15]]},
  {W:'Sanne trekt een slee {s} door de sneeuw. Ze trekt met een kracht van {F}.',F:'Sanne trekt een slee {s} door de sneeuw. Ze verricht daarbij {W} arbeid.',s:'Sanne trekt een slee met een kracht van {F} door de sneeuw. Ze verricht daarbij {W} arbeid.',
    dis:['Dat duurt {k}.',10,40,5,'s'],s_:[20,80],F_:[30,90],intro:'Het heeft gesneeuwd.',sterk:[['Haar broertje op de slee heeft een massa van {k}.','kg',20,35],['Dat duurt {k}.','s',30,90,5],['De sneeuw ligt {k} dik.','cm',10,30,5]]},
  {W:'Een sleepboot trekt een schip {s} door de haven. De trekkracht is {F}.',F:'Een sleepboot trekt een schip {s} door de haven. De sleepboot verricht {W} arbeid.',s:'Een sleepboot trekt een schip met een kracht van {F} door de haven. De sleepboot verricht {W} arbeid.',
    dis:['Het schip heeft een massa van {k}.',20000,60000,5000,'kg'],s_:[200,900],F_:[15000,40000],min:'gt',intro:'Een groot vrachtschip moet naar de kade.',sterk:[['Het schip heeft een massa van {k}.','kg',20000,60000,5000],['Het schip is {k} lang.','m',90,180,10],['Dat duurt {k}.','min',10,30,5]]},
  {W:'Een fietser trapt {s} tegen de wind in. Hij moet een kracht van {F} leveren.',F:'Een fietser trapt {s} tegen de wind in. Hij verricht {W} arbeid.',s:'Een fietser trapt tegen de wind in met een kracht van {F}. Hij verricht {W} arbeid.',
    dis:['Hij doet daar {k} over.',60,240,10,'s'],s_:[300,2000],F_:[15,40],intro:'Het waait hard.',sterk:[['Hij doet daar {k} over.','s',60,240,10],['De wind waait met {k}.','km/h',40,70,5],['Samen met zijn fiets heeft hij een massa van {k}.','kg',75,95]]},
  {W:'Een heftruck duwt een pallet {s} vooruit met een kracht van {F}.',F:'Een heftruck duwt een pallet {s} vooruit. De heftruck verricht {W} arbeid.',s:'Een heftruck duwt een pallet vooruit met een kracht van {F}. De heftruck verricht {W} arbeid.',
    dis:['Het is {k} in de hal.',5,20,1,'°C'],s_:[2,8],F_:[300,900],intro:'In een magazijn wordt een pallet verplaatst.',sterk:[['De pallet heeft een massa van {k}.','kg',300,800,50],['De pallet staat op {k} hoogte.','m',1,3,0.5],['De heftruck rijdt met {k}.','km/h',5,10]]},
];
const TILLERS=[
  {zin:'Een kraan tilt een betonblok van {m} {h} omhoog.',m:[400,1500,50],h:[5,25],intro:'Op een bouwplaats wordt een flat gebouwd.',sterk:[['De kraan zelf heeft een massa van {k}.','kg',20000,40000,1000],['Dat duurt {k}.','s',20,60,5],['Het betonblok is {k} lang.','m',2,4,0.5]]},
  {zin:'Een lift brengt een kist van {m} {h} omhoog.',m:[60,300,10],h:[3,20],intro:'In een winkel worden spullen naar de bovenste verdieping gebracht.',sterk:[['De lift heeft een massa van {k}.','kg',400,800,50],['Dat duurt {k}.','s',10,30,5]]},
  {zin:'Je tilt een tas van {m} {h} omhoog op een plank.',m:[3,12,1],h:[0.8,1.8],hs:0.1,intro:'Je ruimt je kamer op.',sterk:[['De plank is {k} lang.','m',0.6,1.2,0.1],['Je doet er {k} over.','s',1,3]]},
  {zin:'Een bouwvakker hijst een emmer cement van {m} {h} omhoog.',m:[10,25,1],h:[4,12],intro:'Op een steiger wordt gemetseld.',sterk:[['De bouwvakker zelf heeft een massa van {k}.','kg',70,95],['Dat duurt {k}.','s',10,30,5]]},
];
function genArbeid(nv,onb,metKeten){
  const keten=metKeten??(vanaf(nv,'kb')&&rand()<0.35);
  if(keten)return genTillen(nv);
  const D=kies(DUWERS.filter(x=>!x.min||vanaf(nv,x.min)));
  onb=onb||kies(nv==='bb'?['W','W','F','s']:['W','F','s']);
  const s=D.s_[1]>50?tussen(D.s_[0]/10,D.s_[1]/10)*10:tussen(D.s_[0],D.s_[1]);
  const F=D.F_[1]>1000?tussen(D.F_[0]/1000,D.F_[1]/1000)*1000:tussen(D.F_[0]/10,D.F_[1]/10)*10;
  const W=s*F;
  // eenheden: hoger niveau soms kN, kJ of km
  let eF='N',eS='m',eW='J';
  if(vanaf(nv,'gt')){if(F>=10000&&rand()<0.7)eF='kN';if(W>=1e6||(W>=10000&&rand()<0.6))eW='kJ';if(s>=1000&&rand()<0.5)eS='km';}
  const vals={W:{w:netjes(vanSI(W,eW),eW),e:eW,g:'W'},F:{w:netjes(vanSI(F,eF),eF),e:eF,g:'F'},s:{w:netjes(vanSI(s,eS),eS),e:eS,g:'s'}};
  const data=[];
  let tekst=D[onb];
  for(const k of ['s','F','W'])if(tekst.includes(`{${k}}`)){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
  const zin=nv!=='bb'?[D.intro,tekst]:[tekst];
  const sterk=sterkeAfleider(nv,data,zin,D.sterk);
  const d=sterk?null:verstoorder(nv,D.dis);
  if(d){const [tpl,lo,hi,stap,g]=d,k=tussen(lo,hi,stap);data.push({w:k,e:g,g:null,los:true});zin.push(tpl.replace('{k}',`{${data.length-1}}`));}
  const vraag={W:'Bereken de arbeid',F:'Bereken de kracht',s:'Bereken de afstand'}[onb];
  return maakOpgave({familie:'arbeid',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,
    vrij:vanaf(nv,'havo')&&rand()<0.4,keten:[{f:'arbeid',onb}],invul:{}});
}
function genTillen(nv){
  const T=kies(TILLERS),m=tussen(T.m[0],T.m[1],T.m[2]);let h=rond(tussen(T.h[0],T.h[1],T.hs||1),1);if(h===1)h=1.2; // bij 1 m is W even groot als Fz
  const g=constante('g',nv).w,Fz=m*g,W=Fz*h;
  const eW=vanaf(nv,'gt')&&W>=10000?'kJ':'J';
  const data=[{w:m,e:'kg',g:'m'},{w:h,e:'m',g:'s'}];
  const zin=nv!=='bb'?[T.intro,T.zin.replace('{m}','{0}').replace('{h}','{1}')]:[T.zin.replace('{m}','{0}').replace('{h}','{1}')];
  if(!sterkeAfleider(nv,data,zin,T.sterk)){
    const d=verstoorder(nv,['Dat duurt {k}.',5,30,5,'s']);
    if(d){const k=tussen(1,6)*5;data.push({w:k,e:'s',g:null,los:true});zin.push(`Dat duurt {${data.length-1}}.`);}
  }
  return maakOpgave({familie:'arbeid',nv,zin,data,onb:'W',vraagzin:'Bereken de arbeid die daarvoor nodig is',gevraagdE:eW,
    keten:[{f:'zwaartekracht',onb:'Fz'},{f:'arbeid',onb:'W'}],constanten:['g'],invul:{F:'Fz'},tussenSI:Fz});
}


/* ---------- zwaartekracht ---------- */
const ZWAAR=[
  {ding:'een zak aardappelen',de:'de zak aardappelen',m:[5,25,5],intro:'In de supermarkt staat een pallet met aardappelen.',sterk:[['De pallet is {k} hoog.','m',1.2,1.8,0.1],['Er liggen {k} zakken op de pallet.','',40,80,10]]},
  {ding:'een rugzak',de:'de rugzak',m:[4,12,1],intro:'Je gaat op kamp.',sterk:[['De rugzak is {k} hoog.','cm',45,70,5],['Je loopt er {k} mee.','km',3,8]]},
  {ding:'een kist met boeken',de:'de kist met boeken',m:[15,40,1],intro:'In de bibliotheek wordt opgeruimd.',sterk:[['De kist staat {k} boven de grond.','m',0.5,1.5,0.1],['Een boek heeft een massa van {k}.','g',300,800,50]]},
  {ding:'een appel',de:'de appel',mg:[120,220,10],intro:'Je pakt een appel uit de fruitschaal.',sterk:[['De appel hangt {k} boven de grond.','m',2,4,0.5],['Je eet hem op in {k}.','min',3,6]]},
];
function genZwaartekracht(nv,onb){
  const Z=kies(ZWAAR),g=constante('g',nv).w;
  onb=onb||(nv==='bb'?'Fz':kies(['Fz','Fz','m']));
  let mW,mE;
  if(Z.mg){mW=tussen(Z.mg[0],Z.mg[1],Z.mg[2]);mE='g';if(nv==='bb'||nv==='kb'){mW=mW/1000;mE='kg';}}
  else{mW=tussen(Z.m[0],Z.m[1],Z.m[2]);mE='kg';}
  const m=naarSI(mW,mE),Fz=m*g;
  const data=[],zin=[];
  if(nv!=='bb')zin.push(Z.intro);
  if(onb==='Fz'){data.push({w:mW,e:mE,g:'m'});zin.push(hoofd(`${Z.ding} heeft een massa van {0}.`));}
  else{data.push({w:rond(Fz,2),e:'N',g:'Fz'});zin.push(hoofd(`${Z.ding} heeft een gewicht van {0}.`));}
  sterkeAfleider(nv,data,zin,Z.sterk);
  const vraag=onb==='Fz'?`Bereken de zwaartekracht op ${Z.de}`:`Bereken de massa van ${Z.de}`;
  return maakOpgave({familie:'zwaartekracht',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='Fz'?'N':(Z.mg&&vanaf(nv,'gt')?'g':'kg'),
    keten:[{f:'zwaartekracht',onb}],constanten:['g'],invul:{}});
}

/* ---------- dichtheid ---------- */
const VORMEN=[['Een blokje','het blokje'],['Een staafje','het staafje'],['Een kogel','de kogel'],['Een munt','de munt']];
const VLOEISTOFFEN=[{naam:'olijfolie',rho:0.92},{naam:'melk',rho:1.03},{naam:'benzine',rho:0.72},{naam:'glycerol',rho:1.26}];
function genDichtheid(nv,onb){
  const havo=vanaf(nv,'havo'),bk=niveau(nv).binas;
  const reken=havo?null:{rho:'g/cm³',m:'g',V:'cm³'};
  const metBinas=rand()<0.5;
  const data=[],zin=[];let stoffen=[],gE,vraag;
  if(metBinas){
    // een metaal: de dichtheid zoek je op in Binas
    const naam=kies(Object.keys(METALEN)),st=metaalDichtheid(naam,nv),[vorm,deVorm]=kies(VORMEN);
    stoffen=[st];
    onb=onb&&onb!=='rho'?onb:kies(['m','V']);
    const rho_gcm3=naarSI(st.w,st.e)/1000;
    const V=tussen(2,60);           // cm³
    const m=rond(rho_gcm3*V,1);      // g
    if(nv!=='bb')zin.push(kies(['In het practicumlokaal liggen blokjes van verschillende metalen.','Een juwelier werkt met verschillende metalen.','Bij techniek maak je een onderdeel van metaal.']));
    const Ve=havo&&rand()<0.5?'cm³':havo?'mL':'cm³';
    if(onb==='m'){data.push({w:V,e:Ve==='mL'?'cm³':Ve,g:'V'});zin.push(`${vorm} van ${naam} heeft een volume van {0}.`);gE='g';vraag=`Bereken de massa van ${deVorm}`;}
    else{const mE=vanaf(nv,'gt')&&m>=1000&&rand()<0.6?'kg':'g';data.push({w:mE==='kg'?rond(m/1000,3):m,e:mE,g:'m'});zin.push(`${vorm} van ${naam} heeft een massa van {0}.`);gE='cm³';vraag=`Bereken het volume van ${deVorm}`;}
    sterkeAfleider(nv,data,zin,[['Het is {k} in het lokaal.','°C',18,22],[`${hoofd(deVorm)} is {k} lang.`,'cm',2,6]]);
  }else{
    // een vloeistof: alles staat in de tekst
    const L=kies(VLOEISTOFFEN);
    onb=onb||kies(nv==='bb'?['rho','rho','m']:['rho','m','V']);
    const V=kies([50,100,150,200,250,500]);
    const m=rond(L.rho*V,1);
    const rhoW=havo?rond(L.rho*1000,0):L.rho,rhoE=havo?'kg/m³':'g/cm³';
    if(nv!=='bb')zin.push('Bij een practicum bepaal je de dichtheid van vloeistoffen.');
    const VE=vanaf(nv,'gt')&&rand()<0.4?'L':vanaf(nv,'kb')&&rand()<0.3?'mL':'cm³';
    const Vw=VE==='L'?V/1000:V;
    if(onb==='rho'){data.push({w:Vw,e:VE,g:'V'},{w:m,e:'g',g:'m'});zin.push(`In een maatcilinder zit {0} ${L.naam}. De ${L.naam} heeft een massa van {1}.`);gE=rhoE;vraag=`Bereken de dichtheid van ${L.naam}`;}
    else if(onb==='m'){data.push({w:Vw,e:VE,g:'V'},{w:rhoW,e:rhoE,g:'rho'});zin.push(`Je giet {0} ${L.naam} in een beker. De dichtheid van ${L.naam} is {1}.`);gE='g';vraag=`Bereken de massa van de ${L.naam}`;}
    else{data.push({w:m,e:'g',g:'m'},{w:rhoW,e:rhoE,g:'rho'});zin.push(`Je weegt {0} ${L.naam} af. De dichtheid van ${L.naam} is {1}.`);gE='cm³';vraag=`Bereken het volume van de ${L.naam}`;}
    if(!sterkeAfleider(nv,data,zin,[['De lege maatcilinder heeft een massa van {k}.','g',80,150,5],['Het is {k} in het lokaal.','°C',18,22]])){
      const d=verstoorder(nv,['Het is {k}.',18,22,1,'°C']);
      if(d){data.push({w:tussen(18,22),e:'°C',g:null,los:true});zin.push(`Het is {${data.length-1}}.`);}
    }
  }
  if(havo&&gE==='cm³'&&rand()<0.5)gE='m³';
  if(havo&&gE==='g'&&rand()<0.5)gE='kg';
  return maakOpgave({familie:'dichtheid',nv,zin,data,onb,vraagzin:vraag,gevraagdE:gE,keten:[{f:'dichtheid',onb}],stoffen,reken,invul:{}});
}

/* ---------- druk ---------- */
const DRUKKERS=[
  {zin:'Een olifant staat stil. Hij duwt met een kracht van {F} op de grond. Zijn vier voeten hebben samen een oppervlakte van {A}.',F:[40000,60000,1000],A:[0.4,0.7,0.05],Acm:false,
    intro:'In de dierentuin wordt een olifant gewogen.',sterk:[['De olifant is {k} hoog.','m',2.8,3.4,0.1],['Hij loopt met {k}.','km/h',3,6]]},
  {zin:'Een vrouw op naaldhakken duwt met {F} op de vloer. De punt van één hak heeft een oppervlakte van {A}.',F:[500,700,10],A:[0.5,1.5,0.1],Acm:true,
    intro:'Op een feest staat iemand op naaldhakken op een houten vloer.',sterk:[['De hakken zijn {k} hoog.','cm',8,12],['Ze staat daar al {k}.','min',10,30,5]]},
  {zin:'Een graafmachine drukt met {F} op de grond. De rupsbanden hebben samen een oppervlakte van {A}.',F:[150000,250000,10000],A:[3,5,0.5],Acm:false,
    intro:'Op een bouwterrein rijdt een graafmachine over zachte grond.',sterk:[['De graafmachine rijdt met {k}.','km/h',3,8],['De arm is {k} lang.','m',6,10]]},
  {zin:'Je duwt met {F} een punaise in een prikbord. De punt van de punaise heeft een oppervlakte van {A}.',F:[10,30,1],A:[0.1,0.5,0.05],Acm:'mm',
    intro:'Je hangt een poster op.',sterk:[['De poster is {k} breed.','cm',40,70,5],['Het prikbord is {k} dik.','cm',1,3]]},
];
const KISTEN=[
  {ding:'Een kist',m:[30,80,5],l:[40,80,5],b:[30,50,5],sterk:[['De kist is {k} hoog.','cm',40,70,5]]},
  {ding:'Een aquarium',m:[60,150,10],l:[60,120,10],b:[30,50,5],sterk:[['Het aquarium is {k} hoog.','cm',40,60,5],['Er zwemmen {k} vissen in.','',8,20]]},
  {ding:'Een wasmachine',m:[65,85,1],l:[55,65,5],b:[55,60,5],sterk:[['De wasmachine is {k} hoog.','cm',80,90,5],['Een wasbeurt duurt {k}.','min',60,120,10]]},
];
function genDruk(nv,onb){
  const keten=!onb&&(vanaf(nv,'gt')?rand()<0.4:nv==='kb'?rand()<0.2:false);
  if(keten){
    const K=kies(KISTEN),m=tussen(K.m[0],K.m[1],K.m[2]),cm=vanaf(nv,'gt');
    let l=tussen(K.l[0],K.l[1],K.l[2]),b=tussen(K.b[0],K.b[1],K.b[2]);
    const data=[{w:m,e:'kg',g:'m'},{w:cm?l:l/100,e:cm?'cm':'m',g:'l'},{w:cm?b:b/100,e:cm?'cm':'m',g:'b'}];
    const zin=[`${K.ding} van {0} staat op de vloer. De bodem is {1} lang en {2} breed.`];
    if(nv!=='bb')zin.unshift('Je wilt weten hoe hard iets op de vloer drukt.');
    sterkeAfleider(nv,data,zin,K.sterk);
    return maakOpgave({familie:'druk',nv,zin,data,onb:'p',vraagzin:`Bereken de druk van ${K.ding.toLowerCase().replace(/^een /,'de ').replace('de aquarium','het aquarium')} op de vloer`,gevraagdE:'Pa',
      keten:[{f:'zwaartekracht',onb:'Fz'},{f:'oppervlakte',onb:'A'},{f:'druk',onb:'p'}],constanten:['g'],invul:{F:'Fz'}});
  }
  const D=kies(DRUKKERS.filter(x=>vanaf(nv,'gt')||x.Acm===false));
  onb=onb||(nv==='bb'?'p':kies(['p','p','F','A']));
  const F=tussen(D.F[0],D.F[1],D.F[2]);
  let A=rond(tussen(D.A[0],D.A[1],D.A[2]),2),AE='m²';
  if(D.Acm===true){AE='cm²';}else if(D.Acm==='mm'){AE='mm²';}
  if((AE!=='m²')&&!vanaf(nv,'gt')){A=rond(naarSI(A,AE),6);AE='m²';}
  const p=naarSI(F,'N')/naarSI(A,AE);
  const pE=p>=1e5&&vanaf(nv,'havo')&&rand()<0.5?'kPa':'Pa';
  const FE=F>=10000&&vanaf(nv,'gt')&&rand()<0.5?'kN':'N';
  const vals={F:{w:netjes(vanSI(F,FE),FE),e:FE,g:'F'},A:{w:A,e:AE,g:'A'},p:{w:rond(vanSI(p,pE),pE==='kPa'?1:0),e:pE,g:'p'}};
  const data=[],zin=[];
  if(nv!=='bb')zin.push(D.intro);
  let tekst=D.zin;
  if(onb==='F')tekst=tekst.replace('met een kracht van {F}','').replace('met {F}','').replace('drukt  op','drukt op').replace(/\.$/,'')+'. De druk is {p}.';
  if(onb==='A')tekst=tekst.replace(/ (?:Zijn|De|De punt)[^.]*\{A\}\./,'')+' De druk is {p}.';
  for(const k of ['F','A','p'])if(tekst.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tekst.replace(/\s+/g,' ').replace(' .','.'));
  sterkeAfleider(nv,data,zin,D.sterk);
  const vraag={p:'Bereken de druk',F:'Bereken de kracht',A:'Bereken de oppervlakte'}[onb];
  return maakOpgave({familie:'druk',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'druk',onb}],invul:{}});
}

/* ---------- vermogen (P = W / t) ---------- */
const WERKERS=[
  {zin:'Een lift verricht {W} arbeid in {t}.',zW:'Een lift met een vermogen van {P} gaat {t} lang omhoog.',zt:'Een lift met een vermogen van {P} verricht {W} arbeid.',W:[20000,90000,1000],t:[15,45,5],intro:'In een flat gaat een lift naar boven.',sterk:[['De lift gaat {k} omhoog.','m',15,40,5],['In de lift staan {k} mensen.','',3,8]]},
  {zin:'Een kraan verricht {W} arbeid in {t}.',zW:'Een kraan met een vermogen van {P} tilt {t} lang.',zt:'Een kraan met een vermogen van {P} verricht {W} arbeid.',W:[100000,400000,10000],t:[20,60,5],intro:'Een bouwkraan tilt een stapel stenen.',sterk:[['De kraan is {k} hoog.','m',30,60,5],['De stenen hebben een massa van {k}.','kg',800,1500,100]]},
  {zin:'Een leerling loopt de trap op en verricht daarbij {W} arbeid in {t}.',zW:'Een leerling loopt in {t} de trap op. Hij levert een vermogen van {P}.',zt:'Een leerling loopt de trap op met een vermogen van {P}. Hij verricht daarbij {W} arbeid.',W:[2000,4000,100],t:[5,15,1],intro:'Bij gym doe je een traptest.',sterk:[['De trap heeft {k} treden.','',15,25],['De trap is {k} hoog.','m',3,6,0.5]]},
];
function genVermogen(nv,onb){
  const Wk=kies(WERKERS);onb=onb||(nv==='bb'?'P':kies(['P','P','W','t']));
  const W=tussen(Wk.W[0],Wk.W[1],Wk.W[2]),t=tussen(Wk.t[0],Wk.t[1],Wk.t[2]),P=W/t;
  const WE=W>=10000&&vanaf(nv,'gt')&&rand()<0.5?'kJ':'J',PE=P>=1000&&vanaf(nv,'gt')&&rand()<0.5?'kW':'W';
  const vals={W:{w:netjes(vanSI(W,WE),WE),e:WE,g:'W'},t:{w:t,e:'s',g:'t'},P:{w:rond(vanSI(P,PE),2),e:PE,g:'P'}};
  const data=[],zin=[];if(nv!=='bb')zin.push(Wk.intro);
  let tekst={P:Wk.zin,W:Wk.zW,t:Wk.zt}[onb];
  for(const k of ['W','t','P'])if(tekst.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tekst);sterkeAfleider(nv,data,zin,Wk.sterk);
  const vraag={P:'Bereken het vermogen',W:'Bereken de arbeid',t:'Bereken hoe lang dat duurt'}[onb];
  return maakOpgave({familie:'vermogen',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'vermogen',onb}],invul:{}});
}

/* ---------- energie (E = P · t) ---------- */
const APPARATEN=[
  {naam:'waterkoker',P:[1800,2400,200],t:[2,5,1],te:'min'},
  {naam:'föhn',P:[1000,1600,100],t:[5,15,1],te:'min'},
  {naam:'ledlamp',P:[5,12,1],t:[3,8,1],te:'h'},
  {naam:'televisie',P:[60,150,10],t:[2,5,0.5],te:'h'},
  {naam:'laptop',P:[40,90,5],t:[2,6,1],te:'h'},
  {naam:'stofzuiger',P:[600,1200,100],t:[10,30,5],te:'min'},
];
function genEnergie(nv,onb){
  const Ap=kies(APPARATEN);onb=onb||(nv==='bb'?'E':kies(['E','E','P','t']));
  const kwh=rand()<(vanaf(nv,'havo')?0.3:0.5);
  const P=tussen(Ap.P[0],Ap.P[1],Ap.P[2]);let tW=rond(tussen(Ap.t[0],Ap.t[1],Ap.t[2]),1),tE=Ap.te;
  const reken=kwh?{E:'kWh',P:'kW',t:'h'}:null;
  if(!kwh&&nv==='bb'&&tE==='h'){tW=tW*60;tE='min';}
  if(kwh&&tE==='min')tW=kies([6,12,15,18,30]); // een nette fractie van een uur
  const E=P*naarSI(tW,tE);
  const EE=kwh?'kWh':E>=1e6&&vanaf(nv,'gt')?'kJ':E>=100000&&vanaf(nv,'gt')&&rand()<0.5?'kJ':'J';
  const PE=kwh&&rand()<0.4?'kW':'W';
  const vals={P:{w:PE==='kW'?P/1000:P,e:PE,g:'P'},t:{w:tW,e:tE,g:'t'},E:{w:rond(vanSI(E,EE),EE==='kWh'?3:0),e:EE,g:'E'}};
  const data=[],zin=[];
  if(nv!=='bb')zin.push(kies(['Thuis wil je weten hoeveel energie je apparaten gebruiken.','Op de energierekening zie je hoeveel energie je gebruikt.']));
  const tekst={E:`Een ${Ap.naam} met een vermogen van {P} staat {t} aan.`,P:`Een ${Ap.naam} staat {t} aan en gebruikt daarbij {E} energie.`,t:`Een ${Ap.naam} met een vermogen van {P} gebruikt {E} energie.`}[onb];
  let tt=tekst;for(const k of ['P','t','E'])if(tt.includes(`{${k}}`)){data.push(vals[k]);tt=tt.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tt);
  sterkeAfleider(nv,data,zin,[['Het stopcontact levert een spanning van {k}.','V',230,230],['Eén kWh kost {k} euro.','',0.25,0.4,0.05]]);
  const vraag={E:'Bereken hoeveel energie de '+Ap.naam+' gebruikt',P:'Bereken het vermogen van de '+Ap.naam,t:'Bereken hoe lang de '+Ap.naam+' aan staat'}[onb];
  return maakOpgave({familie:'energie',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'energie',onb}],reken,invul:{}});
}

/* ---------- elektriciteit: wet van Ohm en elektrisch vermogen ---------- */
const STROOM=[
  {naam:'lampje',lw:'het',U:[3,12,1.5],I:[0.1,0.5,0.05]},
  {naam:'föhn',lw:'de',U:[230,230],I:[4,8,0.5]},
  {naam:'oplader',lw:'de',U:[5,5],I:[1,3,0.5]},
  {naam:'verwarmingselement',lw:'het',U:[230,230],I:[5,10,0.5]},
  {naam:'motortje',lw:'het',U:[6,12,3],I:[0.2,0.8,0.1]},
];
function genElektriciteit(nv,onb){
  const S=kies(STROOM),soort=onb?(['R'].includes(onb)?'weerstand':'elvermogen'):kies(['weerstand','elvermogen']);
  const U=rond(tussen(S.U[0],S.U[1],S.U[2]||1),1),I=rond(tussen(S.I[0],S.I[1],S.I[2]),2);
  const mA=I<1&&vanaf(nv,'gt')&&rand()<0.6;
  const IE=mA?'mA':'A',Iw=mA?rond(I*1000,0):I;
  const data=[],zin=[];
  if(nv!=='bb')zin.push(kies(['Bij een practicum meet je aan een schakeling.','Je onderzoekt een apparaat met een spanningsmeter en een stroommeter.']));
  if(soort==='weerstand'){
    const R=U/I;onb=onb||(nv==='bb'?'R':kies(['R','R','U','I']));
    const RE=R>=1000&&vanaf(nv,'gt')?'kΩ':'Ω';
    const vals={U:{w:U,e:'V',g:'U'},I:{w:Iw,e:IE,g:'I'},R:{w:rond(vanSI(R,RE),RE==='kΩ'?2:1),e:RE,g:'R'}};
    const T={R:`Over een ${S.naam} staat een spanning van {U}. Er loopt een stroom van {I} door.`,U:`Een ${S.naam} heeft een weerstand van {R}. Er loopt een stroom van {I} door.`,I:`Een ${S.naam} heeft een weerstand van {R}. Er staat een spanning van {U} over.`}[onb];
    let tt=T;for(const k of ['U','I','R'])if(tt.includes(`{${k}}`)){data.push(vals[k]);tt=tt.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(tt);
    sterkeAfleider(nv,data,zin,[[`${hoofd(S.lw)} ${S.naam} staat {k} per dag aan.`,'h',2,6],[`Het vermogen van ${S.lw} ${S.naam} is {k}.`,'W',rond(U*I,1),rond(U*I,1)]]);
    const vraag={R:`Bereken de weerstand van ${S.lw} ${S.naam}`,U:'Bereken de spanning',I:'Bereken de stroomsterkte'}[onb];
    return maakOpgave({familie:'elektriciteit',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'weerstand',onb}],invul:{}});
  }
  const P=U*I;onb=onb||(nv==='bb'?'P':kies(['P','P','U','I']));
  const PE=P>=1000&&vanaf(nv,'gt')&&rand()<0.5?'kW':'W';
  const vals={U:{w:U,e:'V',g:'U'},I:{w:Iw,e:IE,g:'I'},P:{w:rond(vanSI(P,PE),2),e:PE,g:'P'}};
  const T={P:`Een ${S.naam} is aangesloten op {U}. Er loopt een stroom van {I}.`,U:`Een ${S.naam} heeft een vermogen van {P}. Er loopt een stroom van {I}.`,I:`Een ${S.naam} heeft een vermogen van {P} en is aangesloten op {U}.`}[onb];
  let tt=T;for(const k of ['U','I','P'])if(tt.includes(`{${k}}`)){data.push(vals[k]);tt=tt.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tt);
  sterkeAfleider(nv,data,zin,[[`${hoofd(S.lw)} ${S.naam} staat {k} aan.`,'min',5,30,5],[`Het snoer is {k} lang.`,'m',1,2,0.5]]);
  const vraag={P:`Bereken het vermogen van ${S.lw} ${S.naam}`,U:'Bereken de spanning',I:'Bereken de stroomsterkte'}[onb];
  return maakOpgave({familie:'elektriciteit',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'elvermogen',onb}],invul:{}});
}

// Zet de opgave in elkaar en reken het antwoord uit met de getallen zoals ze in de tekst staan.
function maakOpgave(o){
  const q0={reken:o.reken||null};
  const RE=k=>rekenE(q0,k);
  const x={};
  o.data.forEach(d=>{if(d.g)x[d.g]=vanSI(naarSI(d.w,d.e),RE(d.g));});
  binasWaarden({constanten:o.constanten,stoffen:o.stoffen,nv:o.nv}).forEach(b=>{x[b.voor]=vanSI(naarSI(b.w,b.e),RE(b.voor));});
  let uit;
  o.keten.forEach((st,i)=>{
    const F=FORMULES[st.f],xx={...x};
    // invul: de uitkomst van een eerdere stap (Fz) is de kracht F van een volgende formule
    if(i>0&&o.invul)for(const [doel,bron] of Object.entries(o.invul))if(xx[doel]==null)xx[doel]=x[bron];
    uit=F.los[st.onb](xx);x[st.onb]=uit;
  });
  const omreken=o.data.map((d,i)=>({i,d})).filter(({d})=>d.g&&EENHEDEN[d.e]&&d.e!==RE(d.g)&&!d.stil)
    .map(({i,d})=>({i,naar:RE(d.g),w:vanSI(naarSI(d.w,d.e),RE(d.g))}));
  const gE=o.gevraagdE,last=o.keten.at(-1).onb,uitSI=naarSI(uit,RE(last));
  const tus=o.keten.length>1?naarSI(x[o.keten[0].onb],RE(o.keten[0].onb)):null;
  return {familie:o.familie,nv:o.nv,zin:o.zin,data:o.data,reken:o.reken||null,stoffen:o.stoffen||[],
    slot:o.vrij?`${o.vraagzin}.`:`${o.vraagzin} in ${gE}.`,
    gevraagd:{g:o.onb,e:gE,vrij:!!o.vrij},keten:o.keten,constanten:o.constanten||[],
    antwoord:vanSI(uitSI,gE),antwoordSI:uitSI,tussenSI:o.tussenSI??tus,omreken};
}

export const FAMILIES=[
  {id:'snelheid',titel:'Snelheid',formule:'snelheid',desc:'Afstand, tijd en snelheid. Soms zoek je de geluidssnelheid op in Binas.',gen:genSnelheid},
  {id:'versnelling',titel:'Versnelling',formule:'versnelling',desc:'Hoe snel wordt iets sneller? Let op de beginsnelheid.',gen:genVersnelling},
  {id:'zwaartekracht',titel:'Zwaartekracht',formule:'zwaartekracht',desc:'Massa en gewicht. De valversnelling g zoek je op in Binas.',gen:genZwaartekracht},
  {id:'arbeid',titel:'Arbeid',formule:'arbeid',desc:'Kracht maal afstand. Bij tillen reken je eerst de zwaartekracht uit.',gen:genArbeid},
  {id:'vermogen',titel:'Vermogen',formule:'vermogen',desc:'Hoeveel arbeid per seconde?',gen:genVermogen},
  {id:'energie',titel:'Energie en vermogen',formule:'energie',desc:'Hoeveel energie gebruikt een apparaat? Soms in kWh.',gen:genEnergie},
  {id:'elektriciteit',titel:'Spanning, stroom en weerstand',formule:'weerstand',desc:'Wet van Ohm en elektrisch vermogen.',gen:genElektriciteit},
  {id:'dichtheid',titel:'Dichtheid',formule:'dichtheid',desc:'Massa en volume. Soms zoek je de dichtheid op in Binas.',gen:genDichtheid},
  {id:'druk',titel:'Druk',formule:'druk',desc:'Kracht per oppervlakte. Soms reken je eerst de oppervlakte uit.',gen:genDruk},
];
// Is dit onderwerp een examenformule op dit niveau? (alleen havo/vwo kent het onderscheid; vmbo: alles in je Binas)
export const isExamen=(fam,nv)=>{
  if(niveau(nv).binas!=='b7')return true;
  const f=FAMILIES.find(x=>x.id===fam);const e=FORMULES[f.formule].examen.b7;
  return e==='havo/vwo'||(e==='vwo'&&nv==='vwo');
};
export function maakVraag(familie,nv,opties={}){
  const fam=familie==='mix'?kies(FAMILIES.filter(f=>!opties.examen||isExamen(f.id,nv))).id:familie;
  if(fam==='arbeid')return genArbeid(nv,opties.onb,opties.keten);
  return FAMILIES.find(f=>f.id===fam).gen(nv,opties.onb);
}

/* ---------- tekst van de opgave ---------- */
export function gegevenTekst(d){
  if(d.stil)return 'vanuit stilstand';
  return d.e?`${nl(d.w)} ${d.e}`:nl(d.w);
}
// Geeft stukken: {t:'tekst'} of {i:index} zodat de pagina de getallen kan markeren.
export function stukken(q){
  const out=[];
  q.zin.join(' ').split(/(\{\d+\})/).forEach(p=>{const m=p.match(/^\{(\d+)\}$/);if(m)out.push({i:+m[1]});else if(p)out.push({t:p});});
  return out;
}
export const vraagTekst=q=>stukken(q).map(s=>s.t??gegevenTekst(q.data[s.i])).join('')+' '+q.slot;

/* ---------- keuzes voor de stappen ---------- */
// Welke grootheden staan in de keuzelijst bij Gegeven en Gevraagd.
export function groothedenKeuze(q){
  const basis={snelheid:['s','t','v','m'],versnelling:['vb','ve','a','t','s','m'],arbeid:['W','F','s','m','t'],zwaartekracht:['Fz','m','g','h'],dichtheid:['rho','m','V','l'],druk:['p','F','A','m','l','b'],vermogen:['P','W','t','s','m'],energie:['E','P','t','U'],elektriciteit:['U','I','R','P','t']}[q.familie];
  const extra=q.data.map(d=>d.g).filter(Boolean);
  if(q.data.some(d=>d.los&&d.e==='°C'))extra.push('T');
  if(q.keten.length>1)extra.push('Fz','h');
  return [...new Set([...basis,...extra,q.gevraagd.g])];
}
// Formulekeuze: de goede vorm plus foute vormen (verkeerd omgeschreven en andere formules).
export function formuleKeuzes(q,stap,metAndere=true){
  const nv=q.nv,bk=niveau(nv).binas,st=q.keten[stap],F=FORMULES[st.f];
  const goed=F.vorm[bk][st.onb];
  const zelfde=Object.values(F.vorm[bk]).filter(v=>v!==goed);
  const fout=F.fout[bk].filter(v=>v!==goed);
  const andere=metAndere?Object.keys(FORMULES).filter(k=>k!==st.f&&k!=='zwaartekracht'&&!FORMULES[k].hulp).map(k=>basisVorm(FORMULES[k],bk)):[];
  const lijst=[goed,...schud([...zelfde,...fout]).slice(0,2),...schud(andere).slice(0,1)];
  return {goed,lijst:schud([...new Set(lijst)])};
}
// Eenheden waaruit de leerling kiest bij het antwoord.
export function eenheidKeuze(q){
  const dim=GROOTHEDEN[q.gevraagd.g].dim;
  const zelfde=Object.keys(EENHEDEN).filter(e=>EENHEDEN[e].dim===dim);
  const anders={L:['m/s','s'],T:['m','m/s'],V:['m/s²','m','s'],A:['m/s','N'],F:['J','kg'],E:['N','W'],M:['N','g/cm³'],Rho:['g','cm³'],Vol:['cm²','g/cm³'],Pr:['N','m²'],Ar:['m³','Pa'],Pw:['J','kWh'],U:['A','Ω'],I:['V','W'],R:['V','A']}[dim]||[];
  return [...new Set([...zelfde,...anders.filter(e=>EENHEDEN[e])])];
}

/* ---------- nakijken ---------- */
export function kijkGegevenNa(q,keuzes){
  // keuzes[i] = grootheid-sleutel of 'nee' (niet nodig)
  return q.data.map((d,i)=>{
    const k=keuzes[i];
    const goed=d.g?(k===d.g||(q.keten.length>1&&d.g==='s'&&k==='h')):k==='nee';
    let soort='';
    if(!goed){
      if(!k)soort='leeg';
      else if(d.g&&k==='nee')soort='wel-nodig';
      else if(!d.g&&k!=='nee')soort='niet-nodig';
      else soort='verkeerde-grootheid';
    }
    return {i,goed,soort};
  });
}
export function kijkGevraagdNa(q,k){return k===q.gevraagd.g||(q.gevraagd.g==='s'&&k==='h'&&q.keten.length>1);}

// Kijkt een eindantwoord na en zoekt bij een fout de waarschijnlijke oorzaak.
export function kijkAntwoordNa(q,tekst,eenheid){
  const w=leesGetal(tekst);
  if(!Number.isFinite(w))return {goed:false,soort:'geen-getal'};
  if(!eenheid)return {goed:false,soort:'geen-eenheid',getal:dichtbij(w,q.antwoord)};
  const E=EENHEDEN[eenheid],dim=GROOTHEDEN[q.gevraagd.g].dim;
  if(!E||E.dim!==dim)return {goed:false,soort:'verkeerde-eenheid',getal:dichtbij(w,q.antwoord)};
  const si=naarSI(w,eenheid);
  if(dichtbij(si,q.antwoordSI)){
    if(!q.gevraagd.vrij&&eenheid!==q.gevraagd.e)return {goed:false,soort:'andere-eenheid'};
    return {goed:true};
  }
  return {goed:false,soort:oorzaak(q,w,eenheid)};
}
// Probeert veelgemaakte fouten na te rekenen.
export function oorzaak(q,w,eenheid){
  const doel=x=>dichtbij(x,naarSI(w,eenheid))||dichtbij(x,w);
  const st=q.keten.at(-1),F=FORMULES[st.f];
  // 1. niet omgerekend: reken met de getallen zoals ze er staan
  const ruw={};q.data.forEach(d=>{if(d.g)ruw[d.g]=d.w;});
  binasWaarden(q).forEach(b=>{ruw[b.voor]=b.w;});
  try{
    let x={...ruw},u;
    q.keten.forEach((s,i)=>{const xx={...x};if(xx.F==null&&x.Fz!=null)xx.F=x.Fz;u=FORMULES[s.f].los[s.onb](xx);x[s.onb]=u;});
    if(q.omreken.length&&dichtbij(u,w))return 'niet-omgerekend';
  }catch(e){}
  // 2. verkeerde g (9,81 in plaats van 10 of andersom)
  if(q.constanten.includes('g')){
    const anders=constante('g',q.nv).w===10?9.81:10;
    if(dichtbij(q.antwoordSI*anders/constante('g',q.nv).w,naarSI(w,eenheid)))return 'verkeerde-g';
  }
  // 3. tussenuitkomst als antwoord gegeven
  if(q.tussenSI!=null&&doel(q.tussenSI))return 'tussenuitkomst';
  // 4. verkeerd omgeschreven: probeer de omgekeerde deling en vermenigvuldigen in plaats van delen
  const x={};q.data.forEach(d=>{if(d.g)x[d.g]=naarSI(d.w,d.e);});
  binasWaarden(q).forEach(b=>{x[b.voor]=naarSI(b.w,b.e);});
  if(q.keten.length>1&&x.F==null&&q.keten[0].onb==='Fz')x.F=q.tussenSI;
  const andere=F.vars.filter(k=>k!==st.onb&&x[k]!=null);
  if(andere.length>=2){
    const [p,r]=andere.map(k=>x[k]);
    if(doel(p*r)||doel(p/r)||doel(r/p))return 'verkeerde-formule';
  }
  if(st.f==='versnelling'&&(doel(x.ve/x.t)||doel(x.ve*x.t)))return 'beginsnelheid';
  // 5. het overbodige gegeven gebruikt
  const los=q.data.filter(d=>d.los).map(d=>d.w);
  for(const l of los)for(const d of q.data.filter(d=>d.g))if(doel(l*d.w)||doel(l/d.w)||doel(d.w/l))return 'verkeerd-gegeven';
  // 6. verkeerd afgerond of verkeerde eenheid
  if(dichtbij(naarSI(w,eenheid),q.antwoordSI,0.08))return 'afronding';
  return 'rekenfout';
}
export const FOUTTEKST={
  'geen-getal':'Vul een getal in. Gebruik een komma voor decimalen.',
  'geen-eenheid':'Kies de eenheid bij je antwoord.',
  'verkeerde-eenheid':'Deze eenheid past niet bij de grootheid die gevraagd wordt.',
  'andere-eenheid':'Je getal klopt, maar de vraag wil het antwoord in een andere eenheid. Reken nog om.',
  'niet-omgerekend':'Je hebt niet omgerekend. Zet eerst alle gegevens in de goede eenheid, bijvoorbeeld km → m of min → s.',
  'verkeerde-g':'Je gebruikt een andere waarde voor g dan jouw Binas.',
  'tussenuitkomst':'Dit is je tussenuitkomst. Gebruik die nu in de tweede formule.',
  'verkeerde-formule':'Je hebt de formule verkeerd omgeschreven: je deelt of vermenigvuldigt de verkeerde grootheden.',
  'beginsnelheid':'Je bent de beginsnelheid vergeten. Gebruik het verschil: eindsnelheid min beginsnelheid.',
  'verkeerd-gegeven':'Je rekent met een gegeven dat je niet nodig hebt.',
  'afronding':'Je zit in de buurt. Controleer je omrekening en je afronding.',
  'rekenfout':'De uitkomst klopt niet. Controleer je invullen en je berekening.',
};

/* ---------- het rekenblad (beeld rechts) ---------- */
// Geeft de vijf regels van het rekenblad. 'tot' = hoeveel stappen al af zijn (0–5).
export function rekenblad(q,tot,metUitkomst=true){
  const bk=niveau(q.nv).binas,last=q.keten.length-1;
  const r0=rollen(q,last);
  const sym=(k,rol)=>kleurSym(k,rol||r0[k]||'geg');
  const geg=q.data.filter(d=>d.g).map(d=>{
    const om=q.omreken.find(o=>q.data[o.i]===d);
    return `${sym(d.g)} = ${gegevenTekst(d).replace('vanuit stilstand','0 m/s')}${om&&tot>=4?` = ${nl(om.w)} ${om.naar}`:''}`;
  });
  // een waarde uit Binas verschijnt pas als de leerling hem in het plan heeft opgezocht (na de formulestap)
  if(tot>=3)binasWaarden(q).forEach(b=>{geg.push(`<span class="sym geg" title="gegeven">${b.sym}</span> = ${nl(b.w)} ${b.e} <span class="bron">(Binas ${b.tabel})</span>`);});
  const gevr=`${sym(q.gevraagd.g,'gevr')} = ? ${q.gevraagd.vrij?'':q.gevraagd.e}`;
  const form=q.keten.map((s,i)=>kleurFormule(FORMULES[s.f].vorm[bk][s.onb],rollen(q,i)));
  let ber=[];
  if(tot>=4){
    const x=waarden(q);
    invulStappen(q).forEach((st,i)=>{
      ber.push(`${kleurSym(st.onb,i===last?'gevr':'tus')} = ${st.delen.map(d=>d.t==='sym'?nl(d.w):d.s).join('')} = ${nl(st.uit)} ${st.eh}`);
    });
  }
  const ant=`${sym(q.gevraagd.g,'gevr')} = ${nl(q.antwoord)} ${q.gevraagd.e}`;
  return [
    {kop:'Gegeven',regels:tot>=1?geg:[]},
    {kop:'Gevraagd',regels:tot>=2?[gevr]:[]},
    {kop:'Formule',regels:tot>=3?form:[]},
    {kop:'Berekening',regels:tot>=4&&metUitkomst?ber:[]},
    {kop:'Antwoord',regels:tot>=5&&metUitkomst?[ant]:[]},
  ];
}
function invulTekst(s,x,bk){
  const keer=bk==='basis'?' × ':' · ',deel=bk==='basis'?' : ':' / ';
  const n=k=>nl(x[k]);
  const T={
    snelheid:{s:()=>n('v')+keer+n('t'),v:()=>n('s')+deel+n('t'),t:()=>n('s')+deel+n('v')},
    versnelling:{a:()=>`(${n('ve')} − ${n('vb')})${deel}${n('t')}`,t:()=>`(${n('ve')} − ${n('vb')})${deel}${n('a')}`,ve:()=>`${n('vb')} + ${n('a')}${keer}${n('t')}`},
    arbeid:{W:()=>n('F')+keer+n('s'),F:()=>n('W')+deel+n('s'),s:()=>n('W')+deel+n('F')},
    zwaartekracht:{Fz:()=>n('m')+keer+n('g'),m:()=>n('Fz')+deel+n('g')},
  };
  return T[s.f][s.onb]();
}

/* ---------- Vrij proberen: alles zelf invullen ---------- */
// De leerling schrijft zelf de gegevens op als rijen {g, w (tekst of getal), e}.
// Constanten (zoals g) mag je opschrijven, maar het hoeft niet.
const zelfdeWaarde=(w1,e1,w2,e2)=>EENHEDEN[e1]&&EENHEDEN[e2]&&EENHEDEN[e1].dim===EENHEDEN[e2].dim&&dichtbij(naarSI(w1,e1),naarSI(w2,e2),0.005);
export function kijkGegevensNa(q,rijen){
  const nodig=q.data.map((d,i)=>({d,i})).filter(x=>x.d.g);
  const consts=binasWaarden(q).map(b=>({k:b.voor,c:{w:naarSI(b.w,b.e),eenheid:b.e}}));
  const gevonden=new Set(),uit=[];
  rijen.forEach((r,ri)=>{
    const w=typeof r.w==='number'?r.w:leesGetal(r.w);
    if(!r.g&&(r.w===''||r.w==null)){uit.push({ri,soort:'leeg'});return;}
    if(!r.g){uit.push({ri,soort:'geen-grootheid'});return;}
    if(!Number.isFinite(w)){uit.push({ri,soort:'geen-getal'});return;}
    if(!r.e){uit.push({ri,soort:'geen-eenheid'});return;}
    const G=GROOTHEDEN[r.g];
    // een gegeven uit de tekst dat je niet nodig hebt (zelfde getal en eenheid)
    if(q.data.some(d=>d.los&&d.e===r.e&&dichtbij(w,d.w))){uit.push({ri,soort:'niet-nodig'});return;}
    // een constante uit Binas
    const c=consts.find(x=>x.k===r.g&&!nodig.some(n=>n.d.g===r.g));
    if(c){uit.push({ri,soort:EENHEDEN[r.e].dim===EENHEDEN[c.c.eenheid].dim&&dichtbij(naarSI(w,r.e),c.c.w,0.005)?'goed-constante':'verkeerd-getal'});return;}
    if(G&&EENHEDEN[r.e].dim!==G.dim){uit.push({ri,soort:'eenheid-past-niet'});return;}
    const pastG=x=>x.d.g===r.g||(q.keten.length>1&&x.d.g==='s'&&r.g==='h');
    const isStil=x=>x.d.stil&&dichtbij(w,0);
    const metWaarde=nodig.find(x=>!gevonden.has(x.i)&&(isStil(x)||zelfdeWaarde(w,r.e,x.d.w,x.d.e)));
    const metG=nodig.find(x=>!gevonden.has(x.i)&&pastG(x));
    if(metWaarde&&pastG(metWaarde)){gevonden.add(metWaarde.i);uit.push({ri,soort:'goed',i:metWaarde.i});return;}
    if(metWaarde){uit.push({ri,soort:'verkeerde-grootheid',i:metWaarde.i});return;}
    if(q.data.some(d=>d.los&&dichtbij(w,d.w)))uit.push({ri,soort:'niet-nodig'});
    else if(metG)uit.push({ri,soort:'verkeerd-getal',i:metG.i});
    else uit.push({ri,soort:'niet-nodig'});
  });
  const mist=nodig.filter(x=>!gevonden.has(x.i)).map(x=>x.i);
  const goed=!mist.length&&uit.every(x=>x.soort==='goed'||x.soort==='goed-constante'||x.soort==='leeg');
  return {goed,rijen:uit,mist};
}
export function kijkGevraagdZelfNa(q,g,e){
  if(!g)return {goed:false,soort:'geen-grootheid'};
  if(!kijkGevraagdNa(q,g))return {goed:false,soort:'verkeerde-grootheid'};
  if(!e)return {goed:false,soort:'geen-eenheid'};
  const dim=GROOTHEDEN[q.gevraagd.g].dim;
  if(!EENHEDEN[e]||EENHEDEN[e].dim!==dim)return {goed:false,soort:'eenheid-past-niet'};
  if(!q.gevraagd.vrij&&e!==q.gevraagd.e)return {goed:false,soort:'andere-eenheid'};
  return {goed:true};
}
// gekozen = [{f, onb}] in volgorde
export function kijkFormulesNa(q,gekozen){
  const k=q.keten;
  const res=gekozen.map((x,i)=>{
    if(!x.f||!x.onb)return 'leeg';
    const doel=k[i];
    if(doel&&x.f===doel.f&&x.onb===doel.onb)return 'goed';
    if(k.some(s=>s.f===x.f&&s.onb===x.onb))return 'volgorde';
    if(k.some(s=>s.f===x.f))return 'verkeerde-vorm';
    return 'andere-formule';
  });
  const goed=gekozen.length===k.length&&res.every(r=>r==='goed');
  return {goed,res,teWeinig:gekozen.filter(x=>x.f).length<k.length,teVeel:gekozen.length>k.length};
}
// De delen van de berekening: omrekenen, eventueel tussenuitkomst, uitkomst in de SI-eenheid.
export function rekenDelen(q){
  const delen=q.omreken.map((o,i)=>({id:'om'+i,soort:'om',tekst:`${gegevenTekst(q.data[o.i])} in ${o.naar}`,goed:o.w,eh:o.naar}));
  const st=invulStappen(q);
  st.slice(0,-1).forEach(x=>delen.push({id:'tus'+x.i,soort:'tus',tekst:`${GROOTHEDEN[x.onb].html} in ${x.eh}`,goed:x.uit,eh:x.eh}));
  const u=st.at(-1);
  delen.push({id:'uit',soort:'uit',tekst:`${GROOTHEDEN[u.onb].html} in ${u.eh}`,goed:u.uit,eh:u.eh});
  return delen;
}
export const VRIJ_FOUT={
  'geen-grootheid':'Kies welke grootheid het is.',
  'geen-getal':'Vul een getal in.',
  'geen-eenheid':'Kies de eenheid.',
  'eenheid-past-niet':'Deze eenheid past niet bij de grootheid.',
  'verkeerde-grootheid':'Dit getal staat wel in de opgave, maar het hoort bij een andere grootheid.',
  'verkeerd-getal':'Deze grootheid heb je nodig, maar het getal of de eenheid klopt niet met de opgave.',
  'niet-nodig':'Dit gegeven heb je niet nodig voor deze vraag.',
  'andere-eenheid':'De vraag wil het antwoord in een andere eenheid. Lees de laatste zin nog eens.',
  'volgorde':'Goede formule, maar de volgorde klopt niet: welke grootheid moet je eerst uitrekenen?',
  'verkeerde-vorm':'Goede formule, maar dan staat de verkeerde grootheid links. Wat moet je uitrekenen?',
  'andere-formule':'Deze formule verbindt niet de grootheden uit de opgave.',
  'leeg':'Kies een formule en wat links staat.',
};

/* ---------- symbolen in formules: kleuren en invullen ---------- */
const TOK={'v<sub>eind</sub>':'ve','v<sub>e</sub>':'ve','v<sub>begin</sub>':'vb','v<sub>b</sub>':'vb','F<sub>z</sub>':'Fz','Δv':'dv','Δt':'t','ρ':'rho'};
const TOK_RE=/v<sub>(?:eind|begin|e|b)<\/sub>|F<sub>z<\/sub>|Δv|Δt|ρ|\b[svtaFWmgVpAPEUIRlb]\b/g;
// Splitst een formule (html) in tekst en symbolen.
export function tokens(html){
  const out=[];let last=0;
  for(const m of html.matchAll(TOK_RE)){
    if(m.index>last)out.push({t:'txt',s:html.slice(last,m.index)});
    out.push({t:'sym',s:m[0],key:TOK[m[0]]||m[0]});last=m.index+m[0].length;
  }
  if(last<html.length)out.push({t:'txt',s:html.slice(last)});
  return out;
}
// Rol van elk symbool in schakel i van de keten: gegeven, gevraagd of tussenuitkomst.
export function rollen(q,i){
  const r={};
  q.data.forEach(d=>{if(d.g)r[d.g]='geg';});
  binasWaarden(q).forEach(b=>r[b.voor]='geg');
  if(q.keten.length>1&&q.data.some(d=>d.g==='s'))r.h='geg';
  r.dv='geg';
  const st=q.keten[i];
  q.keten.slice(0,-1).forEach(s=>{r[s.onb]='tus';if(s.onb==='Fz')r.F='tus';});
  if(i===q.keten.length-1)r[st.onb]='gevr';
  return r;
}
const ROLNAAM={geg:'gegeven',gevr:'gevraagd',tus:'tussenuitkomst'};
export function kleurFormule(html,rol){
  return tokens(html).map(x=>x.t==='txt'?x.s:rol[x.key]?`<span class="sym ${rol[x.key]}" title="${ROLNAAM[rol[x.key]]}">${x.s}</span>`:x.s).join('');
}
export const kleurSym=(k,rol)=>`<span class="sym ${rol}" title="${ROLNAAM[rol]}">${GROOTHEDEN[k]?GROOTHEDEN[k].html:k}</span>`;

// Waarden in de standaardeenheid, ook tussenuitkomsten.
export function waarden(q){
  const x={};q.data.forEach(d=>{if(d.g)x[d.g]=vanSI(naarSI(d.w,d.e),rekenE(q,d.g));});
  binasWaarden(q).forEach(b=>{x[b.voor]=vanSI(naarSI(b.w,b.e),rekenE(q,b.voor));});
  if(x.ve!=null&&x.vb!=null)x.dv=x.ve-x.vb;
  return x;
}
// Per formule in de keten: de vorm, links het gevraagde symbool, rechts invulvakken met de goede waarde.
export function invulStappen(q){
  const bk=niveau(q.nv).binas,x=waarden(q);
  return q.keten.map((s,i)=>{
    const html=FORMULES[s.f].vorm[bk][s.onb],is=html.indexOf('=');
    const links=html.slice(0,is),rechts=html.slice(is+1);
    const xx={...x};
    const delen=tokens(rechts).map(t=>t.t==='sym'?{...t,w:xx[t.key]}:t);
    const uit=FORMULES[s.f].los[s.onb](xx);x[s.onb]=uit;if(s.onb==='Fz'&&x.F==null)x.F=uit;
    return {i,f:s.f,onb:s.onb,links,delen,uit,eh:rekenE(q,s.onb),rol:rollen(q,i)};
  });
}
// Staan de gegevens al in de goede eenheid? (zo niet: eerst omrekenen)
export const moetOmrekenen=q=>q.omreken.length>0;


/* ---------- Plan: werken vanuit het gevraagde (gegevens aanvullen) ---------- */
// Bekende grootheden: uit de tekst, plus constanten die de leerling zelf al bij Gegeven opschreef.
export function bekendeSymbolen(q,extra=[]){
  const k=new Set(q.data.filter(d=>d.g).map(d=>d.g));
  if(q.keten.length>1&&k.has('s'))k.add('h');
  if(k.has('ve')&&k.has('vb'))k.add('dv');
  extra.forEach(x=>k.add(x));
  return k;
}
const rechtsSymbolen=(f,onb,nv)=>{const html=FORMULES[f].vorm[niveau(nv).binas][onb];return [...new Set(tokens(html.slice(html.indexOf('=')+1)).filter(t=>t.t==='sym').map(t=>t.key))];};
// Maakt de taken van het plan, in de volgorde waarin de leerling ze doet.
// soort: formule (kies formule + wat links staat), onbekend (welke ken je nog niet), bron (waar haal je hem vandaan), binas (tabel + waarde).
export function planTaken(q,extraBekend=[]){
  const nv=q.nv,bekend=bekendeSymbolen(q,extraBekend),taken=[];
  const altijdVragen=vanaf(nv,'havo');
  const zoekBron=sym=>{
    const i=q.keten.findIndex(st=>st.onb===sym||(sym==='F'&&st.onb==='Fz'));
    if(i>=0)return {bron:'formule',st:q.keten[i]};
    const b=binasWaarden(q).find(b=>b.voor===sym);
    if(b)return {bron:'binas',b};
    return null;
  };
  const voegFormule=(st,doel)=>{
    taken.push({soort:'formule',f:st.f,onb:st.onb,doel});
    const rechts=rechtsSymbolen(st.f,st.onb,nv),onb=rechts.filter(x=>!bekend.has(x));
    if(onb.length||altijdVragen)taken.push({soort:'onbekend',f:st.f,onb:st.onb,rechts,onbekend:onb});
    onb.forEach(sym=>{
      const b=zoekBron(sym);if(!b)return;
      taken.push({soort:'bron',sym,juist:b.bron});
      if(b.bron==='formule')voegFormule(b.st,sym);
      else taken.push({soort:'binas',sym,w:b.b.w,e:b.b.e,tabel:b.b.tabel,tabellen:b.b.tabellen,naam:b.b.naam});
      bekend.add(sym);
    });
  };
  voegFormule(q.keten.at(-1),q.gevraagd.g);
  return taken;
}
export function kijkTaakNa(t,inv,nv){
  if(t.soort==='formule'){
    if(!inv.f||!inv.onb)return {goed:false,soort:'leeg'};
    if(inv.f===t.f&&inv.onb===t.onb)return {goed:true};
    if(inv.f===t.f)return {goed:false,soort:'verkeerde-vorm'};
    return {goed:false,soort:'andere-formule'};
  }
  if(t.soort==='onbekend'){
    const g=new Set(inv.gekozen||[]),juist=new Set(t.onbekend);
    const teVeel=[...g].filter(x=>!juist.has(x)),teWeinig=t.onbekend.filter(x=>!g.has(x));
    return {goed:!teVeel.length&&!teWeinig.length,teVeel,teWeinig};
  }
  if(t.soort==='bron'){
    if(!inv.bron)return {goed:false,soort:'leeg'};
    return {goed:inv.bron===t.juist,soort:inv.bron===t.juist?'':'bron-'+inv.bron};
  }
  if(t.soort==='binas'){
    const w=leesGetal(inv.w);
    const tabelGoed=t.tabellen.includes(inv.tabel);
    const waardeGoed=Number.isFinite(w)&&inv.e&&EENHEDEN[inv.e]&&EENHEDEN[inv.e].dim===EENHEDEN[t.e].dim&&dichtbij(naarSI(w,inv.e),naarSI(t.w,t.e),0.005);
    return {goed:tabelGoed&&waardeGoed,tabelGoed,waardeGoed};
  }
  return {goed:false};
}
