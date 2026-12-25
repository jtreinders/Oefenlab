// Rekenkern van het lab Dichtheid (instap: groep 7-8 en klas 1).
// Geen DOM: de tests in bronnen/tests/dichtheid.test.mjs laden dit bestand rechtstreeks.
// Waarden in gram per cm³ (= gram per kubusje van 1 cm bij 1 cm bij 1 cm). Ronde waarden; zie "Voor de docent".

/* ---------- stoffen ---------- */
// rho: dichtheid op 1 decimaal (piepschuim 2 decimalen). rond: afgerond getal voor de instap, of null.
// deeltjes: n = hoeveel deeltjes in een even groot doosje (max 36), z = zwaarte van één deeltje (1 licht … 4 heel zwaar).
import {leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
export const STOFFEN={
  piepschuim:{naam:'piepschuim',rho:0.02,rond:null,kleur:'#f1f5f9',n:3,z:1},
  kurk:{naam:'kurk',rho:0.2,rond:null,kleur:'#c99a66',n:8,z:1},
  hout:{naam:'hout',rho:0.5,rond:null,kleur:'#e2b77c',n:16,z:1},
  ijs:{naam:'ijs',rho:0.92,rond:null,kleur:'#e0f2fe',n:30,z:1},
  water:{naam:'water',rho:1.0,rond:1,kleur:'#93c5fd',n:34,z:1,vloeibaar:true},
  pvc:{naam:'plastic (pvc)',rho:1.4,rond:null,kleur:'#a7f3d0',n:30,z:2},
  aluminium:{naam:'aluminium',rho:2.7,rond:null,kleur:'#cbd5e1',n:36,z:2},
  ijzer:{naam:'ijzer',rho:7.9,rond:8,kleur:'#64748b',n:36,z:3},
  koper:{naam:'koper',rho:9.0,rond:9,kleur:'#d08a4f',n:36,z:3},
  lood:{naam:'lood',rho:11.3,rond:11,kleur:'#7c8595',n:36,z:4},
  goud:{naam:'goud',rho:19.3,rond:19,kleur:'#eab308',n:36,z:4}
};
export const VASTE=Object.keys(STOFFEN).filter(k=>!STOFFEN[k].vloeibaar);
export const RONDE=['ijzer','koper','lood','goud'];   // hele getallen per kubusje (ongeveer)

/* ---------- laagjestoren ---------- */
export const VLOEISTOFFEN={
  honing:{naam:'honing',lw:'de',rho:1.4,kleur:'#f59e0b'},
  siroop:{naam:'limonadesiroop',lw:'de',rho:1.3,kleur:'#ef6b6b'},
  afwas:{naam:'afwasmiddel',lw:'het',rho:1.05,kleur:'#6ee7a0'},
  water:{naam:'water',lw:'het',rho:1.0,kleur:'#93c5fd'},
  olie:{naam:'zonnebloemolie',lw:'de',rho:0.92,kleur:'#fde047'},
  spiritus:{naam:'spiritus',lw:'de',rho:0.8,kleur:'#c4b5fd'},
  melk:{naam:'melk',lw:'de',rho:1.03,kleur:'#f5eddf'},
  ahorn:{naam:'ahornsiroop',lw:'de',rho:1.33,kleur:'#c67a38'},
  glucose:{naam:'glucosestroop',lw:'de',rho:1.39,kleur:'#d4b377'}
};
export const MENGSEL_WS={id:'ws',naam:'water met spiritus',lw:'het',rho:0.9,kleur:'#b4c3fb',gemengd:true};
export const VOORWERPEN={
  kurk:{naam:'kurkje',lw:'het',rho:0.2,kleur:'#c99a66',vorm:'rond'},
  kraal:{naam:'plastic kraaltje',lw:'het',rho:0.95,kleur:'#f472b6',vorm:'rond'},
  druif:{naam:'druif',lw:'de',rho:1.1,kleur:'#7c3aed',vorm:'rond'},
  moer:{naam:'ijzeren moer',lw:'de',rho:7.9,kleur:'#64748b',vorm:'moer'},
  pingpongbal:{naam:'pingpongbal',lw:'de',rho:0.08,kleur:'#fff7ed',vorm:'rond'},
  flessendop:{naam:'plastic flessendop',lw:'de',rho:0.91,kleur:'#2878c6',vorm:'dop'},
  tomaat:{naam:'cherrytomaat',lw:'de',rho:1.02,kleur:'#e64936',vorm:'rond'},
  dobbelsteen:{naam:'acryl dobbelsteen',lw:'de',rho:1.19,kleur:'#efe6e4',vorm:'kubus'},
  popcornkorrel:{naam:'popcornkorrel',lw:'de',rho:1.26,kleur:'#f9a825',vorm:'korrel'},
  bout:{naam:'stalen bout',lw:'de',rho:7.85,kleur:'#7c8994',vorm:'bout'}
};

// Laagjes van boven naar onder. Water en spiritus die elkaar raken mengen tot één laag.
export function laagjes(ids){
  const uniek=[...new Set(ids)].filter(id=>VLOEISTOFFEN[id]);
  let l=uniek.map(id=>({id,...VLOEISTOFFEN[id]})).sort((a,b)=>a.rho-b.rho);
  const iw=l.findIndex(x=>x.id==='water'),is=l.findIndex(x=>x.id==='spiritus');
  if(iw>=0&&is>=0&&Math.abs(iw-is)===1){l=l.filter(x=>x.id!=='water'&&x.id!=='spiritus');l.push({...MENGSEL_WS});l.sort((a,b)=>a.rho-b.rho);}
  return l;
}
// Waar blijft een voorwerp? Index van de laag waar het bovenop ligt (-1 = drijft bovenop alles, lengte = ligt op de bodem).
export function plekVoorwerp(rho,lagen){
  if(!lagen.length)return 0;
  for(let i=0;i<lagen.length;i++)if(lagen[i].rho>rho)return i;   // ligt bovenop laag i
  return lagen.length;                                          // zinkt naar de bodem
}
const metLw=l=>`${l.lw} ${l.naam}`;
export function plekTekst(vw,lagen,p=plekVoorwerp(vw.rho,lagen)){
  if(!lagen.length)return 'ligt op de bodem van het lege glas';
  if(p===0)return `drijft bovenop ${metLw(lagen[0])}`;
  if(p===lagen.length)return 'zinkt naar de bodem';
  return `blijft tussen ${metLw(lagen[p-1])} en ${metLw(lagen[p])} hangen`;
}

/* ---------- rekenen ---------- */
export const massa=(id,kubusjes)=>STOFFEN[id].rho*kubusjes;
export const drijft=(rho,rhoVl=1)=>Math.abs(rho-rhoVl)<1e-9?'zweeft':rho<rhoVl?'drijft':'zinkt';
export function komma(x,dec=1){
  if(!Number.isFinite(x))return '–';
  const r=Math.round(x*10**dec)/10**dec;
  return (Number.isInteger(r)?String(r):r.toFixed(dec)).replace('.',',');
}
export const dicht=x=>komma(x,2).replace(/(,\d)0$/,'$1');   // 7,9 · 1,05 · 0,02
export function gram(x){ // massa netjes in gram
  if(x<0.95&&x>0)return komma(x,2).replace(/0$/,'');
  return komma(x,1);
}
// leest "8", "7,9", "7.9", "8 g/cm³" → getal
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal=t=>leesGedeeld(t);
export function juistGetal(invoer,antwoord,tol=1e-9){
  const v=leesGetal(invoer);return Number.isFinite(v)&&Math.abs(v-antwoord)<=tol+1e-9&&(antwoord===0||v!==0);
}

/* ---------- leerpad ---------- */
export const LEVELS=[
  {id:'groot',titel:'Groot of zwaar?',desc:'Vergelijk twee blokken op de weegschaal. Welke stof heeft de grootste dichtheid?',ex:'even groot, maar zwaarder → grotere dichtheid'},
  {id:'deeltjes',titel:'Hoe vol gepropt?',desc:'Kijk in twee even grote doosjes. Hoe dichter en zwaarder de deeltjes, hoe groter de dichtheid.',ex:'meer en zwaardere deeltjes → grotere dichtheid'},
  {id:'kubus',titel:'Gram per kubusje',desc:'Weeg een blok, tel de kubusjes en reken uit wat één kubusje weegt. Zoek de stof op.',ex:'40 gram : 5 kubusjes = 8 gram → ijzer'},
  {id:'drijven',titel:'Drijft het?',desc:'Eén kubusje water weegt 1 gram. Vergelijk je blok met evenveel water.',ex:'6 kubusjes, 3 gram → lichter dan 6 gram water → drijft'},
  {id:'toren',titel:'Laagjestoren',desc:'Welke vloeistof komt onderop? Waar blijft een voorwerp hangen?',ex:'honing onderop, olie boven water'},
  {id:'formule',titel:'Rekenen met ρ = m : V',desc:'Reken de dichtheid uit in g/cm³ en zoek de stof op.',ex:'27 g : 10 cm³ = 2,7 g/cm³ → aluminium',klas1:true},
  {id:'mix',titel:'Alles door elkaar',desc:'Vragen uit alle onderdelen.',ex:'alles door elkaar'}
];

/* ---------- vragen ---------- */
// Een vraag: {level,titel,vraag,groot,beeld,beeldNa,stappen:[stap]}.
// stap keuze: {soort:'keuze',vraag,opties,goed,hint,uitleg}; stap getal: {soort:'getal',vraag,antwoord,tol,eenheid,hint,fout(v)}.
const kies=(r,a)=>a[Math.floor(r()*a.length)];
function twee(r,a){const x=kies(r,a);let y=kies(r,a);let n=0;while(y===x&&n++<50)y=kies(r,a);return [x,y];}
const schud=(r,a)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function keuze(r,vraag,goedTekst,fout,extra={}){
  const opties=schud(r,[goedTekst,...fout]);return {soort:'keuze',vraag,opties,goed:opties.indexOf(goedTekst),...extra};
}

// 1. Groot of zwaar?
function genGroot(r){
  const soort=kies(r,['evengroot','evenzwaar','zelfde','groterzwaarder']);
  if(soort==='zelfde'){
    const st=kies(r,['ijzer','aluminium','hout','koper']),[a,b]=[kies(r,[1,2,3]),kies(r,[6,8,9])];
    return {level:'groot',titel:'Groot of zwaar?',vraag:`Links ligt een klein blokje ${STOFFEN[st].naam}, rechts een groot blok ${STOFFEN[st].naam}.`,groot:'Welk blok heeft de grootste dichtheid?',
      beeld:{scene:'balans',l:{st,n:a},r:{st,n:b},namen:true},
      stappen:[keuze(r,'Welk blok heeft de grootste dichtheid?','ze hebben dezelfde dichtheid',['het grote blok','het kleine blok'],
        {hint:'Het is dezelfde stof. Elk kubusje weegt dus even veel.',uitleg:'Het is dezelfde stof. Elk kubusje weegt even veel. Groot of klein maakt niet uit: de dichtheid is gelijk.'})]};
  }
  if(soort==='evengroot'){
    const [a,b]=twee(r,['hout','aluminium','ijzer','koper','pvc','kurk','lood']),n=kies(r,[2,3,4]);
    const zw=STOFFEN[a].rho>STOFFEN[b].rho?'links':'rechts';
    return {level:'groot',titel:'Groot of zwaar?',vraag:`Twee blokken zijn precies even groot: allebei ${n} kubusjes.`,groot:'Welk blok heeft de grootste dichtheid?',
      beeld:{scene:'balans',l:{st:a,n},r:{st:b,n}},
      stappen:[keuze(r,'Welk blok heeft de grootste dichtheid?',`het blok ${zw}`,[`het blok ${zw==='links'?'rechts':'links'}`,'ze hebben dezelfde dichtheid'],
        {hint:'Ze zijn even groot. Kijk naar de weegschaal: welke kant zakt?',uitleg:`De blokken zijn even groot. Het blok ${zw} is zwaarder. Dus heeft het blok ${zw} de grootste dichtheid.`})]};
  }
  if(soort==='evenzwaar'){
    // even zwaar, verschillend groot: kleiner = grotere dichtheid. Gebruik een stof die precies 2x zo dicht "lijkt": we tonen gram per kant gelijk.
    const groot=kies(r,[4,6,8]),klein=groot/2,links=r()<.5;
    return {level:'groot',titel:'Groot of zwaar?',vraag:`De weegschaal is in evenwicht. Het ene blok is twee keer zo groot als het andere.`,groot:'Welk blok heeft de grootste dichtheid?',
      beeld:{scene:'balans',l:links?{n:klein,kleur:'#a78bfa',naam:'blok A',g:klein*4}:{n:groot,kleur:'#fcd34d',naam:'blok A',g:klein*4},r:links?{n:groot,kleur:'#fcd34d',naam:'blok B',g:klein*4}:{n:klein,kleur:'#a78bfa',naam:'blok B',g:klein*4}},
      stappen:[keuze(r,'Welk blok heeft de grootste dichtheid?','het kleine blok',['het grote blok','ze hebben dezelfde dichtheid'],
        {hint:'Ze wegen even veel. Bij welk blok zit dat gewicht in minder kubusjes?',uitleg:'Ze wegen even veel. Bij het kleine blok zit dat gewicht in de helft van de kubusjes. Dus elk kubusje weegt meer: het kleine blok heeft de grootste dichtheid.'})]};
  }
  // groter én zwaarder: niet te zien zonder te delen
  const [a,b]=twee(r,['hout','aluminium','ijzer']);
  const na=kies(r,[2,3]),nb=kies(r,[8,9,10]);
  return {level:'groot',titel:'Groot of zwaar?',vraag:`Een groot blok ${STOFFEN[b].naam} en een klein blokje ${STOFFEN[a].naam}. Het zwaarste blok wint niet altijd.`,groot:'Wat moet je doen om de dichtheid eerlijk te vergelijken?',
    beeld:{scene:'balans',l:{st:a,n:na},r:{st:b,n:nb},namen:true},
    stappen:[keuze(r,'Wat moet je doen om de dichtheid eerlijk te vergelijken?','kijken wat één kubusje van elke stof weegt',['het zwaarste blok kiezen','het grootste blok kiezen'],
      {hint:'Een groot blok is vaak zwaar. Vergelijk daarom even grote stukjes.',uitleg:'Eerlijk vergelijken doe je met even grote stukjes. Bijvoorbeeld: wat weegt één kubusje van elke stof?'})]};
}

// 2. Hoe vol gepropt?
function genDeeltjes(r){
  const paren=[['piepschuim','hout'],['kurk','water'],['hout','water'],['ijs','water'],['water','aluminium'],['aluminium','ijzer'],['ijzer','goud'],['hout','ijzer']];
  const [x,y]=kies(r,paren),[a,b]=r()<.5?[x,y]:[y,x];
  const gr=STOFFEN[a].rho>STOFFEN[b].rho?'A':'B';
  const zelfdeN=STOFFEN[a].n===STOFFEN[b].n;
  return {level:'deeltjes',titel:'Hoe vol gepropt?',vraag:'Je kijkt met een supermicroscoop in twee even grote doosjes. Donkerder deeltjes zijn zwaarder.',groot:'Welk doosje heeft de grootste dichtheid?',
    beeld:{scene:'deeltjes',a,b,namen:false},beeldNa:{scene:'deeltjes',a,b,namen:true},
    stappen:[keuze(r,'Welk doosje heeft de grootste dichtheid?',`doosje ${gr}`,[`doosje ${gr==='A'?'B':'A'}`,'allebei even groot'],
      {hint:zelfdeN?'Er zitten evenveel deeltjes in. Welke deeltjes zijn zwaarder (donkerder)?':'Tel ongeveer: in welk doosje zitten de deeltjes dichter op elkaar?',
       uitleg:`Doosje A is ${STOFFEN[a].naam}, doosje B is ${STOFFEN[b].naam}. ${zelfdeN?'Er zitten evenveel deeltjes in, maar de deeltjes':'De deeltjes'} in doosje ${gr} ${zelfdeN?'zijn zwaarder':'zitten dichter op elkaar'}. Dat doosje is zwaarder: grotere dichtheid.`})]};
}

// 3. Gram per kubusje (hele getallen)
function genKubus(r){
  const st=kies(r,RONDE),per=STOFFEN[st].rond,n=kies(r,[2,3,4,5,6,8,10]),m=per*n;
  const opties=RONDE.map(k=>STOFFEN[k].naam);
  return {level:'kubus',titel:'Gram per kubusje',vraag:`Een blok van ${n} kubusjes weegt ${m} gram.`,groot:'Van welke stof is het blok?',
    beeld:{scene:'weeg',n,g:m,kleur:'#d1d5db',naam:'?'},beeldNa:{scene:'weeg',n,g:m,st},
    stappen:[
      {soort:'getal',vraag:'Hoeveel gram weegt één kubusje?',antwoord:per,tol:0,eenheid:'gram',
       hint:`Verdeel ${m} gram eerlijk over ${n} kubusjes: ${m} : ${n}.`,tabel:{m,n},
       fout:v=>v===m*n?`Je hebt keer gedaan. Eén kubusje is lichter dan het hele blok: deel ${m} door ${n}.`:v===m?'Dat is het hele blok. Hoeveel weegt één kubusje?':`Reken ${m} : ${n} nog eens uit.`},
      keuze(r,`Eén kubusje weegt ${per} gram. Welke stof is het?`,STOFFEN[st].naam,opties.filter(x=>x!==STOFFEN[st].naam).slice(0,3),
        {hint:'Zoek het getal op in de tabel "Gram per kubusje".',uitleg:`${STOFFEN[st].naam}: ongeveer ${per} gram per kubusje.`,tabel:'rond'})
    ]};
}

// 4. Drijft het?
function genDrijven(r){
  const st=kies(r,['kurk','hout','hout','ijs','aluminium','ijzer','pvc']);
  const ns={kurk:[5,10,15],hout:[2,4,6,8,10],ijs:[10,20],aluminium:[10,20],ijzer:[2,3,4,5],pvc:[5,10]}[st];
  const n=kies(r,ns),m=Math.round(STOFFEN[st].rho*n*10)/10,uit=drijft(STOFFEN[st].rho);
  return {level:'drijven',titel:'Drijft het?',vraag:`Een blok van ${n} kubusjes weegt ${komma(m)} gram. Je legt het in water.`,groot:'Drijft het of zinkt het?',
    beeld:{scene:'bak',st,n,g:m,los:false},beeldNa:{scene:'bak',st,n,g:m,los:true},
    stappen:[
      {soort:'getal',vraag:`Hoeveel gram weegt ${n} kubusjes water?`,antwoord:n,tol:0,eenheid:'gram',hint:'Eén kubusje water weegt precies 1 gram.',
       fout:v=>v===m?'Dat is je blok. Hoeveel weegt evenveel water?':`${n} kubusjes water: ${n} × 1 gram.`},
      keuze(r,`Het blok weegt ${komma(m)} gram. Evenveel water weegt ${n} gram. Wat doet het blok?`,uit==='drijft'?'het drijft':'het zinkt',[uit==='drijft'?'het zinkt':'het drijft','het zweeft precies in het midden'],
        {hint:'Lichter dan evenveel water: drijven. Zwaarder: zinken.',uitleg:`${komma(m)} gram is ${m<n?'minder':'meer'} dan ${n} gram water. Het blok ${uit==='drijft'?'drijft':'zinkt'}. Het is ${STOFFEN[st].naam}.`})
    ]};
}

// 5. Laagjestoren
function genToren(r){
  const alle=['honing','siroop','afwas','water','olie'];
  const ids=schud(r,alle).slice(0,3);
  const lagen=laagjes(ids);
  if(r()<.55){
    const vraagOnder=r()<.5,doel=vraagOnder?lagen.at(-1):lagen[0];
    return {level:'toren',titel:'Laagjestoren',vraag:`Je giet voorzichtig ${ids.map(i=>VLOEISTOFFEN[i].naam).join(', ')} in een glas.`,groot:vraagOnder?'Welke vloeistof komt onderop?':'Welke vloeistof komt bovenop?',
      beeld:{scene:'toren',lagen:[],tabel:ids},beeldNa:{scene:'toren',lagen:ids,tabel:ids},
      stappen:[keuze(r,vraagOnder?'Welke vloeistof komt onderop?':'Welke vloeistof komt bovenop?',doel.naam,lagen.filter(l=>l!==doel).map(l=>l.naam),
        {hint:vraagOnder?'De vloeistof met de grootste dichtheid zakt naar beneden.':'De vloeistof met de kleinste dichtheid drijft bovenop.',
         uitleg:`${doel.naam} heeft de ${vraagOnder?'grootste':'kleinste'} dichtheid: ${dicht(doel.rho)} g/cm³. Die ${vraagOnder?'zakt naar beneden':'drijft bovenop'}.`,tabel:'vloeistoffen'})]};
  }
  const vol=['honing','siroop','afwas','water','olie'],lg=laagjes(vol);
  const vid=kies(r,['kraal','druif','kurk','moer']),vw=VOORWERPEN[vid];
  const pg=plekVoorwerp(vw.rho,lg),goed=plekTekst(vw,lg,pg);
  const fout=schud(r,[0,1,2,3,4,5].filter(p=>p!==pg)).slice(0,3).map(p=>plekTekst(vw,lg,p));
  return {level:'toren',titel:'Laagjestoren',vraag:`In het glas zitten honing, siroop, afwasmiddel, water en olie. Je laat een ${vw.naam} vallen (${dicht(vw.rho)} g/cm³).`,groot:`Waar blijft de ${vw.naam}?`,
    beeld:{scene:'toren',lagen:vol,tabel:vol},beeldNa:{scene:'toren',lagen:vol,voorwerpen:[vid],tabel:vol},
    stappen:[keuze(r,`Waar blijft de ${vw.naam}?`,goed,fout,
      {hint:'Het voorwerp zakt door alle lagen die lichter zijn. Het blijft liggen op de eerste laag die zwaarder is.',uitleg:`De ${vw.naam} (${dicht(vw.rho)} g/cm³) ${goed}.`,tabel:'vloeistoffen'})]};
}

// 6. Klas 1: ρ = m : V
function genFormule(r){
  const st=kies(r,['hout','ijs','aluminium','ijzer','koper','lood','goud','kurk','pvc']),rho=STOFFEN[st].rho;
  const V=kies(r,[2,4,5,8,10,12,15,20,25,40]),m=Math.round(rho*V*10)/10;
  const echte=Math.round(m/V*10)/10;
  const namen=['hout','ijs','aluminium','ijzer','koper','lood','goud','kurk','pvc'];
  return {level:'formule',titel:'Rekenen met ρ = m : V',vraag:`Een blokje heeft een massa van ${komma(m)} g en een volume van ${V} cm³.`,groot:'Bereken de dichtheid. Van welke stof is het?',
    beeld:{scene:'weeg',n:Math.min(V,40),g:m,kleur:'#d1d5db',naam:'?',cm3:V},beeldNa:{scene:'weeg',n:Math.min(V,40),g:m,st,cm3:V},
    stappen:[
      keuze(r,'Welke formule gebruik je?','ρ = m : V',['ρ = V : m','ρ = m × V'],{hint:'Dichtheid = hoeveel gram per cm³. Je deelt de massa dus door het volume.',uitleg:'ρ = m : V. Massa gedeeld door volume.'}),
      {soort:'getal',vraag:'Bereken de dichtheid. Rond af op 1 decimaal.',antwoord:echte,tol:0.051,eenheid:'g/cm³',hint:`ρ = ${komma(m)} : ${V}`,
       fout:v=>Math.abs(v-V/m)<0.06?'Je hebt het volume door de massa gedeeld. Andersom: m : V.':Math.abs(v-m*V)<0.5?'Je hebt keer gedaan. Deel de massa door het volume.':`Reken ${komma(m)} : ${V} nog eens uit.`},
      keuze(r,`De dichtheid is ${komma(echte)} g/cm³. Welke stof is het?`,STOFFEN[st].naam,schud(r,namen.filter(n=>n!==st)).slice(0,3).map(n=>STOFFEN[n].naam),
        {hint:'Zoek de dichtheid op in de tabel.',uitleg:`${STOFFEN[st].naam}: ${komma(rho)} g/cm³.`,tabel:'stoffen'})
    ]};
}

export const GEN={groot:genGroot,deeltjes:genDeeltjes,kubus:genKubus,drijven:genDrijven,toren:genToren,formule:genFormule};
export function maakVraag(level,r=Math.random){
  const id=level==='mix'?kies(r,Object.keys(GEN)):level;
  return GEN[id](r);
}
