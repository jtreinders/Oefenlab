// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.038 Kommagetallen afronden op een expliciet aantal decimalen.
// Afronden gebeurt in één stap op de gevraagde nauwkeurigheid (rondAf in getal.js), halve gevallen naar boven.
// Zelf een zinvolle nauwkeurigheid kiezen is rk.g.053 en valt hier buiten.
import {D,P,toon,waarde,rondAf,gelijk,decimalenWoord,plaatsNaam,cijfer} from './getal.js';
import {pick,shuffle,namen,meerkeuze,fout,instructie} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.038',label:'Kommagetallen afronden',
 variants:['afronden','grensgeval','beoordelen','grens'],
 coverage:['direction','half','carry','chain-trap','judge','boundary'],
 tiers:[
  'Twee decimalen naar één decimaal (3,47 → 3,5). Het beslissende cijfer is nooit 5; er schuift niets door.',
  'Ook naar een heel getal (6,8 → 7). Precies een 5 als beslissend cijfer (2,45 → 2,5).',
  'Drie decimalen naar één of twee. Doorschuiven over een 9 (3,996 → 4,00). Stapjesvalkuil (2,349 → 2,3, niet 2,4).',
  'Geheel deel tot 99. Precies halve gevallen op twee decimalen (1,005 → 1,01). Grenzen met vier decimalen.',
  'Afronden op 0 tot 3 decimalen. Doorschuiven over het hele getal heen (9,995 → 10,00; 19,96 → 20,0).'
 ]
};
const bouw={
 1:{s:[2],k:[1],g:[1,9],structs:['direction']},
 2:{s:[1,2],k:null,g:[0,9],structs:['direction','half','half']},
 // De stapjesvalkuil vraagt twee weg te laten decimalen; daarom vaker gekozen, zodat hij even vaak voorkomt als de rest.
 3:{s:[3],k:[1,2],g:[0,9],structs:['direction','direction','half','carry','chain-trap','chain-trap']},
 4:{s:[3,4],k:[1,2],g:[0,99],structs:['direction','direction','half','half','carry','chain-trap']},
 5:{s:[3,4],k:[0,1,2,3],g:[0,99],structs:['direction','direction','half','carry','chain-trap','chain-trap']}
};
// Eén getal met precies de gevraagde afrondstructuur.
export function getal(t,r,want,bijnaHalf=false){
 const b=bouw[t];
 for(let poging=0;poging<500;poging++){
  const s=pick(r,b.s),k=b.k?pick(r,b.k.filter(x=>x<s)):s-1;if(k==null)continue;
  const structure=want||pick(r,b.structs),m=P(s-k),sub=m/10;
  if(structure==='chain-trap'&&s-k<2)continue;
  const g=r(b.g[0],b.g[1]);let q=g*P(k)+(k?r(0,P(k)-1):0),rem;
  const staart=()=>sub>=10?r(0,sub-1):0;
  if(structure==='direction'){const d=bijnaHalf?pick(r,[4,6]):pick(r,[1,2,3,4,6,7,8,9]);rem=d*sub+staart();if(d>=6&&q%10===9)q--;}
  else if(structure==='half'){rem=5*sub+(t===2||t===4&&r(0,1)?0:staart());if(q%10===9)q--;}
  else if(structure==='carry'){q=q-q%10+9;if(t===5&&k>0&&r(0,1))q=q-q%100+99;if(t===5&&r(0,1))q=Math.floor(q/P(k+1))*P(k+1)+P(k+1)-1;rem=r(5,9)*sub+staart();}
  else{rem=4*sub+r(5,9)*(sub/10)+(sub>=100?r(0,sub/10-1):0);}
  const x=D(q*m+rem,s);
  if(x.u%10===0||x.u===0)continue;
  const y=rondAf(x,k);
  // Controle van de bedoelde structuur, onafhankelijk van de constructie hierboven.
  const beslis=Math.floor(rem/sub),up=y.u>q;
  if(structure==='half'&&beslis!==5)continue;
  if(structure==='carry'&&!(up&&q%10===9))continue;
  if(structure==='direction'&&(beslis===5||up&&q%10===9))continue;
  if(structure==='chain-trap'&&gelijk(trap(x,k),y))continue;
  if(t===1&&(beslis===5||up&&q%10===9))continue;
  return {x,k,y,structure};
 }
 throw Error('Geen afrondgetal gevonden');
}
// Foutprocedure: afronden in stapjes, van de laatste decimaal terug naar de gevraagde plaats.
export function trap(x,k){let z=x;for(let s=x.s-1;s>=k;s--)z=rondAf(z,s);return z;}
const afkappen=(x,k)=>D(Math.floor(x.u/P(x.s-k)),k);
const omhoog=(x,k)=>D(Math.floor(x.u/P(x.s-k))+1,k);
const zonderDoorschuiven=(x,k)=>{const q=Math.floor(x.u/P(x.s-k));return D(q-q%10+(q%10+1)%10,k);};

function foutAfrondingen(x,k,y,structure){
 const up=y.u>Math.floor(x.u/P(x.s-k));
 return [
  ...(structure==='chain-trap'?[fout(trap(x,k),'chain-rounding')]:[]),
  up?fout(afkappen(x,k),structure==='half'?'five-down':'truncate'):fout(omhoog(x,k),'always-up'),
  ...(structure==='carry'?[fout(zonderDoorschuiven(x,k),'carry-dropped')]:[]),
  ...(k+1<x.s?[fout(rondAf(x,k+1),'wrong-place')]:[]),
  ...(k>=1?[fout(rondAf(x,k-1),'wrong-place')]:[])
 ];
}
const hintsAfronden=k=>[`Zoek de laatste plaats die je mag houden: ${k===0?'de eenheden':`de ${plaatsNaam[-k]}`}.`,'Kijk alleen naar het cijfer direct rechts daarvan. Is het vijf of meer, dan rond je naar boven af. Rond niet in stapjes af.','Alle cijfers rechts daarvan vallen weg. Wordt een negen een tien? Dan schuift er één door naar links.'];
function uitleg(x,k,y){
 const c=cijfer(x,-(k+1));
 return `Bij afronden op ${decimalenWoord(k)} kijk je naar het cijfer direct rechts daarvan: ${c}. Dat is ${c>=5?'5 of meer, dus naar boven':'minder dan 5, dus naar beneden'}. ${toon(x)} wordt ${toon(y)}.`;
}
const contexten=[
 x=>`Een liter benzine kost € ${toon(x)}.`,x=>`Een plank is ${toon(x)} meter lang.`,x=>`Een zak appels weegt ${toon(x)} kilogram.`,x=>`Een fles bevat ${toon(x)} liter limonade.`
];

// 'grensgeval' vraagt dezelfde handeling, maar altijd met een beslissende 5, doorschuiven of de stapjesvalkuil (tier 1: net onder of boven de helft).
function afronden(t,r,grensgeval=false){
 const want=grensgeval&&t>=2?pick(r,t===2?['half']:['half','carry','chain-trap']):null;
 const {x,k,y,structure}=getal(t,r,want,grensgeval&&t===1),ctx=t>=2&&r(0,3)===0?pick(r,contexten)(x):null;
 return {prompt:(ctx?ctx+' Rond dit getal af op ':`Rond ${toon(x)} af op `)+decimalenWoord(k)+'.',presentation:'number',
  instruction:k===0?'Schrijf een heel getal.':'Schrijf een getal met een komma, bijvoorbeeld 4,38. Een 0 achteraan mag, maar hoeft niet.',
  data:{shown:toon(x),precision:k},answer:{kind:'number',value:waarde(y),display:toon(y)},patterns:foutAfrondingen(x,k,y,structure),
  hints:hintsAfronden(k),explanation:uitleg(x,k,y),
  coverage:structure,content:['round',waarde(x),k],operations:['round'],strategy:'look-right-digit',steps:structure==='carry'?2:1,context:ctx?1:0,
  arithmetic:{decimals:x.s,precision:k,dropped:x.s-k}};
}

function beoordelen(t,r){
 const {x,k,y,structure}=getal(t,r),naam=pick(r,namen);
 const ander=gelijk(omhoog(x,k),y)?afkappen(x,k):omhoog(x,k);
 // Mogelijke foute antwoorden met hun foutprocedure, zonder dubbele waarden.
 const kandidaten=[];
 const voeg=(v,code)=>{if(v&&!gelijk(v,y)&&!kandidaten.some(c=>gelijk(c.v,v)))kandidaten.push({v,code});};
 if(structure==='chain-trap')voeg(trap(x,k),'chain-rounding');
 voeg(ander,gelijk(ander,afkappen(x,k))?(structure==='half'?'five-down':'truncate'):'always-up');
 if(structure==='carry')voeg(zonderDoorschuiven(x,k),'carry-dropped');
 voeg(rondAf(x,k+1),'wrong-place');if(k>=1)voeg(rondAf(x,k-1),'wrong-place');
 // Reserve zonder foutcode, zodat er altijd drie keuzes zijn.
 voeg(D(y.u+1,k),null);if(y.u>1)voeg(D(y.u-1,k),null);
 const goed=r(0,3)===0,claim=goed?null:kandidaten[0],noa=goed?y:claim.v;
 const nee=v=>`Nee, het moet ${toon(v)} zijn.`;
 const juist=goed?{label:'Ja, dat klopt.',code:null}:{label:nee(y),code:null};
 const rest=kandidaten.filter(c=>c!==claim).map(c=>({label:nee(c.v),code:goed?'correct-rejected':c.code}));
 if(!goed&&!claim.code)return beoordelen(t,r);
 const afl=goed?rest:[{label:'Ja, dat klopt.',code:'error-not-noticed'},...rest];
 const mc=meerkeuze(r,juist,afl);
 return {prompt:`${naam} rondt ${toon(x)} af op ${decimalenWoord(k)}. Het antwoord is ${toon(noa)}. Klopt dat?`,presentation:'choice',instruction:instructie.keuze,
  data:{shown:toon(x),precision:k,claimed:toon(noa),options:mc.options},answer:mc.answer,patterns:mc.patterns,
  hints:['Rond het getal eerst zelf af. Vergelijk daarna met het antwoord.',...hintsAfronden(k).slice(1)],
  explanation:uitleg(x,k,y)+(goed?' Het antwoord klopt.':` Het antwoord ${toon(noa)} klopt dus niet.`),
  coverage:'judge',content:['judge',waarde(x),k,goed?'ok':waarde(noa)],operations:['round','evaluate'],strategy:'round-then-compare',steps:2,
  arithmetic:{decimals:x.s,precision:k,claimWrong:!goed,claimError:goed?null:claim.code}};
}

function grens(t,r){
 const k=t<=2?1:pick(r,[1,2]),s=k+(t>=4?2:1),g=t<=3?r(1,9):r(10,99);
 const X=D(g*P(k)+r(1,P(k)-1),k),stap=P(s-k),half=stap/2,Xs=X.u*stap,smallest=r(0,1)===1;
 const goal=D(smallest?Xs-half:Xs+half-1,s);
 const patterns=smallest?[fout(D(Xs-half+1,s),'boundary-exclusive'),fout(D(Xs,s),'target-itself'),fout(D(Xs-half-1,s),'below-boundary')]
  :[fout(D(Xs+half,s),'five-included'),fout(D(Xs,s),'target-itself'),fout(D(Xs+stap-1,s),'same-leading-digits')];
 return {prompt:`Welk getal met ${decimalenWoord(s)} is het ${smallest?'kleinste':'grootste'} getal dat afgerond op ${decimalenWoord(k)} ${toon(X)} wordt?`,presentation:'number',instruction:`Schrijf een getal met ${decimalenWoord(s)}.`,
  data:{target:toon(X),precision:k,decimals:s,smallest},answer:{kind:'number',value:waarde(goal),display:toon(goal)},patterns,
  hints:[`Welke getallen met ${decimalenWoord(s)} liggen vlak bij ${toon(X)}?`,'Een getal precies halverwege rond je naar boven af.',smallest?'Zoek het eerste getal dat al naar boven afrondt.':'Zoek het laatste getal dat nog naar beneden afrondt.'],
  explanation:`Afgerond op ${decimalenWoord(k)} worden alle getallen van ${toon(D(Xs-half,s))} tot en met ${toon(D(Xs+half-1,s))} gelijk aan ${toon(X)}. Het ${smallest?'kleinste':'grootste'} is ${toon(goal)}.`,
  coverage:'boundary',content:['bound',waarde(X),k,s,smallest?'min':'max'],operations:['round','reverse'],strategy:'boundary-reasoning',steps:2,
  arithmetic:{decimals:s,precision:k}};
}
export function make(t,v,r){return v==='afronden'?afronden(t,r):v==='grensgeval'?afronden(t,r,true):v==='beoordelen'?beoordelen(t,r):grens(t,r);}

export const foutpatronen={
 'truncate':'Je hebt de cijfers alleen weggelaten. Kijk naar het cijfer direct rechts van de laatste plaats: bij 5 of meer rond je naar boven af.',
 'five-down':'Bij een 5 als beslissend cijfer rond je naar boven af.',
 'always-up':'Bij 0, 1, 2, 3 of 4 als beslissend cijfer rond je naar beneden af.',
 'chain-rounding':'Je hebt in stapjes afgerond. Kijk alleen naar het cijfer direct rechts van de gevraagde plaats.',
 'carry-dropped':'Een 9 die naar boven afrondt wordt 0, en de plaats links ervan wordt 1 groter.',
 'wrong-place':'Controleer op hoeveel decimalen je moet afronden.',
 'error-not-noticed':'Rond eerst zelf af. Het antwoord in de vraag klopt niet.',
 'correct-rejected':'Rond eerst zelf af. Het antwoord in de vraag was wel goed.',
 'boundary-exclusive':'Een getal precies halverwege rond je naar boven af. Dat getal hoort er dus al bij.',
 'target-itself':'Dat is het afgeronde getal zelf. Er zijn ook kleinere of grotere getallen die zo afronden.',
 'below-boundary':'Rond je antwoord zelf af. Het wordt dan kleiner dan het gevraagde getal.',
 'five-included':'Een 5 rond je naar boven af. Dat getal hoort al bij het volgende afgeronde getal.',
 'same-leading-digits':'Niet alle getallen met hetzelfde begin ronden hetzelfde af. Kijk naar het cijfer rechts van de afrondplaats.'
};
