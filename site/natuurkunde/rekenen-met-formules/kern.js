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
};
export const SI={L:'m',T:'s',V:'m/s',A:'m/s²',F:'N',E:'J',M:'kg',Temp:'°C'};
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
};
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
// De tabellen die een leerling kan kiezen bij "zoek op in Binas" (titels zoals in het boek).
export const BINAS_TABELLEN={
  basis:[['1','Veel gebruikte waarden'],['2','Omrekenregels'],['3','Vermenigvuldigingsfactoren'],['5','Omtrek, oppervlakte en inhoud'],['6','Enkele grootheden'],['7','Beweging, kracht en dichtheid'],['8','Geluid'],['9','Energie'],['10','Elektriciteit'],['13','Gegevens van enkele vaste stoffen'],['14','Gegevens van enkele vloeistoffen'],['20','Voortplantingssnelheid van geluid in enkele stoffen']],
  kgt:[['1','Veel gebruikte waarden'],['2','Omrekenregels'],['3','Vermenigvuldigingsfactoren'],['5','Omtrek, oppervlakte en inhoud'],['6','Enkele grootheden'],['7','Beweging en kracht'],['8','Geluid'],['9','Vaste stoffen, vloeistoffen en gassen'],['10','Energie'],['12','Elektriciteit'],['15','Gegevens van enkele vaste stoffen'],['16','Gegevens van enkele vloeistoffen'],['17','Gegevens van enkele gassen en dampen'],['27','Voortplantingssnelheid van geluid in enkele stoffen']],
  b7:[['2','Vermenigvuldigingsfactoren'],['3','Basisgrootheden en grondeenheden in het SI'],['4','Grootheden en eenheden in het SI'],['5','Omrekenfactoren van eenheden'],['7','Waarden van enige constanten'],['10','Gegevens van vaste stoffen'],['11','Gegevens van vloeistoffen'],['12','Gegevens van gassen en dampen'],['15','Geluid'],['30','De aarde'],['31','Zonnestelsel'],['35','Natuurkundeformules']],
};
export const constante=(k,nv)=>({...CONSTANTEN[k],...CONSTANTEN[k][niveau(nv).binas]});

/* ---------- getallen ---------- */
export function nl(x,dec){
  if(!Number.isFinite(x))return '?';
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
// Formules die op de formulekaart staan maar nog niet in de oefeningen (eerste versie).
export const KAART_EXTRA=[
  {naam:'eenparig versnelde beweging',vorm:{kgt:'s<sub>e</sub> = v<sub>b</sub> · t + ½ · a · t²',b7:'x(t) = x₀ + v₀t + ½at²'},binas:{kgt:'tabel 7, nr. 4',b7:'tabel 35A1'},examen:{b7:'overige'}},
  {naam:'arbeid onder een hoek',vorm:{b7:'W = F · s · cos α'},binas:{b7:'tabel 35A4'},examen:{b7:'vwo'}},
];
export const vorm=(f,onb,nv)=>FORMULES[f].vorm[niveau(nv).binas][onb];
export const examenTekst=(f,nv)=>{
  if(niveau(nv).binas!=='b7')return 'staat in jouw Binas';
  const e=(f.examen||{}).b7;
  return e==='havo/vwo'?'examenformule havo en vwo':e==='vwo'?(nv==='vwo'?'examenformule vwo':'alleen vwo'):'geen examenformule (kolom overige)';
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
  const T=kies(TILLERS),m=tussen(T.m[0],T.m[1],T.m[2]),h=rond(tussen(T.h[0],T.h[1],T.hs||1),1);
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

// Zet de opgave in elkaar en reken het antwoord uit met de getallen zoals ze in de tekst staan.
function maakOpgave(o){
  const x={};
  o.data.forEach(d=>{if(d.g)x[d.g]=naarSI(d.w,d.e);});
  (o.constanten||[]).forEach(k=>{x[constVoor(k)]=constante(k,o.nv).w;});
  let uit;
  o.keten.forEach((st,i)=>{
    const F=FORMULES[st.f],xx={...x};
    // invul: de uitkomst van de vorige stap (Fz) is de kracht F van de volgende formule
    if(i>0&&o.invul)for(const [doel,bron] of Object.entries(o.invul))xx[doel]=x[bron];
    uit=F.los[st.onb](xx);x[st.onb]=uit;
  });
  const omreken=o.data.map((d,i)=>({i,d})).filter(({d})=>d.g&&EENHEDEN[d.e]&&EENHEDEN[d.e].f!==1&&!d.stil)
    .map(({i,d})=>({i,naar:SI[EENHEDEN[d.e].dim],w:naarSI(d.w,d.e)}));
  const gE=o.gevraagdE;
  return {familie:o.familie,nv:o.nv,zin:o.zin,data:o.data,
    slot:o.vrij?`${o.vraagzin}.`:`${o.vraagzin} in ${gE}.`,
    gevraagd:{g:o.onb,e:gE,vrij:!!o.vrij},keten:o.keten,constanten:o.constanten||[],
    antwoord:vanSI(uit,gE),antwoordSI:uit,tussenSI:o.tussenSI??null,omreken};
}

export const FAMILIES=[
  {id:'snelheid',titel:'Snelheid',ex:'s = v · t',desc:'Afstand, tijd en snelheid. Soms moet je eerst omrekenen.',gen:genSnelheid},
  {id:'versnelling',titel:'Versnelling',ex:'a = (v<sub>e</sub> − v<sub>b</sub>) / t',desc:'Hoe snel wordt iets sneller? Let op de beginsnelheid.',gen:genVersnelling},
  {id:'arbeid',titel:'Arbeid',ex:'W = F · s',desc:'Kracht maal afstand. Bij tillen reken je eerst de zwaartekracht uit.',gen:genArbeid},
];
export function maakVraag(familie,nv,opties={}){
  const fam=familie==='mix'?kies(FAMILIES).id:familie;
  if(fam==='snelheid')return genSnelheid(nv,opties.onb);
  if(fam==='versnelling')return genVersnelling(nv,opties.onb);
  return genArbeid(nv,opties.onb,opties.keten);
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
  const basis={snelheid:['s','t','v','m'],versnelling:['vb','ve','a','t','s','m'],arbeid:['W','F','s','m','t']}[q.familie];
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
  const andere=metAndere?Object.keys(FORMULES).filter(k=>k!==st.f&&k!=='zwaartekracht').map(k=>FORMULES[k].vorm[bk][FORMULES[k].basis]):[];
  const lijst=[goed,...schud([...zelfde,...fout]).slice(0,2),...schud(andere).slice(0,1)];
  return {goed,lijst:schud([...new Set(lijst)])};
}
// Eenheden waaruit de leerling kiest bij het antwoord.
export function eenheidKeuze(q){
  const dim=GROOTHEDEN[q.gevraagd.g].dim;
  const zelfde=Object.keys(EENHEDEN).filter(e=>EENHEDEN[e].dim===dim);
  const anders={L:['m/s','s'],T:['m','m/s'],V:['m/s²','m','s'],A:['m/s','N'],F:['J','kg'],E:['N','W'].filter(e=>EENHEDEN[e])}[dim]||[];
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
  (q.constanten||[]).forEach(k=>{ruw[constVoor(k)]=constante(k,q.nv).w;});
  try{
    let x={...ruw},u;
    q.keten.forEach((s,i)=>{const xx={...x};if(i>0)xx.F=x.Fz;u=FORMULES[s.f].los[s.onb](xx);x[s.onb]=u;});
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
  (q.constanten||[]).forEach(k=>{x[constVoor(k)]=constante(k,q.nv).w;});
  if(q.keten.length>1)x.F=q.tussenSI;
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
  if(tot>=3)(q.constanten||[]).forEach(k=>{const c=constante(k,q.nv);geg.push(`<span class="sym geg" title="gegeven">${c.sym}</span> = ${nl(c.w)} ${c.eenheid} <span class="bron">(Binas ${c.tabel})</span>`);});
  const gevr=`${sym(q.gevraagd.g,'gevr')} = ? ${q.gevraagd.vrij?'':q.gevraagd.e}`;
  const form=q.keten.map((s,i)=>kleurFormule(FORMULES[s.f].vorm[bk][s.onb],rollen(q,i)));
  let ber=[];
  if(tot>=4){
    const x=waarden(q);
    q.keten.forEach((s,i)=>{
      const xx={...x};if(i>0)xx.F=x.Fz;
      const uit=FORMULES[s.f].los[s.onb](xx);x[s.onb]=uit;
      ber.push(`${kleurSym(s.onb,i===last?'gevr':'tus')} = ${invulTekst(s,xx,bk)} = ${nl(uit)} ${SI[GROOTHEDEN[s.onb].dim]}`);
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
  const consts=(q.constanten||[]).map(k=>({k,c:constante(k,q.nv)}));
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
    const c=consts.find(x=>constVoor(x.k)===r.g&&!nodig.some(n=>n.d.g===r.g));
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
  if(q.keten.length>1)delen.push({id:'tus',soort:'tus',tekst:`F<sub>z</sub> in N`,goed:q.tussenSI,eh:'N'});
  const s=q.keten.at(-1),si=SI[GROOTHEDEN[s.onb].dim];
  delen.push({id:'uit',soort:'uit',tekst:`${GROOTHEDEN[s.onb].html} in ${si}`,goed:q.antwoordSI,eh:si});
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
const TOK={'v<sub>eind</sub>':'ve','v<sub>e</sub>':'ve','v<sub>begin</sub>':'vb','v<sub>b</sub>':'vb','F<sub>z</sub>':'Fz','Δv':'dv','Δt':'t'};
const TOK_RE=/v<sub>(?:eind|begin|e|b)<\/sub>|F<sub>z<\/sub>|Δv|Δt|\b[svtaFWmg]\b/g;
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
  (q.constanten||[]).forEach(k=>r[constVoor(k)]='geg');
  if(q.keten.length>1&&q.data.some(d=>d.g==='s'))r.h='geg';
  r.dv='geg';
  const st=q.keten[i];
  if(q.keten.length>1){r.Fz='tus';r.F='tus';}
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
  const x={};q.data.forEach(d=>{if(d.g)x[d.g]=naarSI(d.w,d.e);});
  (q.constanten||[]).forEach(k=>x[constVoor(k)]=constante(k,q.nv).w);
  if(x.ve!=null&&x.vb!=null)x.dv=x.ve-x.vb;
  return x;
}
// Per formule in de keten: de vorm, links het gevraagde symbool, rechts invulvakken met de goede waarde.
export function invulStappen(q){
  const bk=niveau(q.nv).binas,x=waarden(q);
  return q.keten.map((s,i)=>{
    const html=FORMULES[s.f].vorm[bk][s.onb],is=html.indexOf('=');
    const links=html.slice(0,is),rechts=html.slice(is+1);
    const xx={...x};if(i>0)xx.F=x.Fz;
    const delen=tokens(rechts).map(t=>t.t==='sym'?{...t,w:xx[t.key]}:t);
    const uit=FORMULES[s.f].los[s.onb](xx);x[s.onb]=uit;if(s.onb==='Fz')x.F=uit;
    return {i,f:s.f,onb:s.onb,links,delen,uit,eh:SI[GROOTHEDEN[s.onb].dim],rol:rollen(q,i)};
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
    const k=(q.constanten||[]).find(c=>constVoor(c)===sym);
    if(k)return {bron:'binas',k};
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
      else{const c=constante(b.k,nv);taken.push({soort:'binas',sym,k:b.k,w:c.w,e:c.eenheid,tabellen:c.tabellen});}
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
    const waardeGoed=Number.isFinite(w)&&inv.e&&EENHEDEN[inv.e]&&EENHEDEN[inv.e].dim===EENHEDEN[t.e].dim&&dichtbij(naarSI(w,inv.e),t.w,0.005);
    return {goed:tabelGoed&&waardeGoed,tabelGoed,waardeGoed};
  }
  return {goed:false};
}
