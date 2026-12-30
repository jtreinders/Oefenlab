/* Metalen op havo/vwo: edelheid en de redoxtabel, metaal in een zoutoplossing of zuur, en beschermen met een ander metaal.
   Geen DOM. De potentialen komen uit ../redox/model.js (Binas tabel 48). Getest met: node --test bronnen/tests/metalen-hv.test.mjs
   Bron: syllabi scheikunde havo en vwo 2027, subsfeer M4 (edelheid, oxidelaag, standaardelektrodepotentiaal) en R1 (redox). */
import {TABEL,totaal,alsOxidatie,alsReductie,volt,komma} from '../redox/model.js';

const NAAM={Ag:'zilver',Cu:'koper',Pb:'lood',Sn:'tin',Ni:'nikkel',Fe:'ijzer',Zn:'zink',Al:'aluminium',Mg:'magnesium',Na:'natrium',K:'kalium'};
export const KLEUR={Ag:'#cfd4da',Cu:'#c9793f',Pb:'#7d8590',Sn:'#b9bec4',Ni:'#bcae8f',Fe:'#9aa0a6',Zn:'#b8c0c8',Al:'#d5dadf',Mg:'#d9dde1',Na:'#e2e4e6',K:'#e2e4e6'};
export const IONKLEUR={'Cu²⁺':'#9fd0ee','Fe²⁺':'#d6ead0','Ni²⁺':'#bfe3c4'};
/* de reeks: alleen metalen en waterstof, van edel (boven) naar onedel (onder) */
export const REEKS=TABEL.filter(h=>h.links.length===1&&h.rechts.length===1&&NAAM[h.red]||h.ox==='H⁺').map(h=>({s:h.red,ion:h.ox,E0:h.E0,e:h.e,naam:NAAM[h.red]||'waterstof',half:h}));
export const stof=s=>REEKS.find(r=>r.s===s);
export const bijIon=i=>REEKS.find(r=>r.ion===i);
export {volt,komma,alsOxidatie,alsReductie};

/* ---------- metaal in een oplossing ---------- */
export const PLATEN=['Ag','Cu','Pb','Sn','Fe','Zn','Mg'];
export const OPLOSSING=[['Ag⁺','zilvernitraatoplossing'],['Cu²⁺','koper(II)sulfaatoplossing'],['H⁺','verdund zoutzuur'],['Sn²⁺','tin(II)chloride-oplossing'],['Fe²⁺','ijzer(II)sulfaatoplossing'],['Zn²⁺','zinksulfaatoplossing']];
export const oplNaam=i=>OPLOSSING.find(o=>o[0]===i)[1];
export function proef(plaat,ion){
  const red=stof(plaat),ox=bijIon(ion),dV=Math.round((ox.E0-red.E0)*100)/100,loopt=dV>0,N=groot(red.naam);
  if(red===ox)return {plaat,ion,red,ox,dV:0,loopt:false,zelfde:true,uitleg:`De plaat en de ionen zijn van hetzelfde metaal. Je ziet niets veranderen.`};
  if(!loopt)return {plaat,ion,red,ox,dV,loopt,uitleg:`${N} is edeler dan ${ox.naam==='waterstof'?'waterstof. Het geeft geen elektronen aan H⁺-ionen':ox.naam+'. Het geeft geen elektronen aan de '+ion+'-ionen'}. Er gebeurt niets.`};
  const tot=totaal(ox.half,red.half);
  return {plaat,ion,red,ox,dV,loopt,tot,vgl:tot.vgl,oxi:alsOxidatie(red.half),redu:alsReductie(ox.half),gas:ion==='H⁺',
    uitleg:ion==='H⁺'?`${N} is onedel en geeft elektronen aan de H⁺-ionen. Er ontstaat waterstofgas en het metaal lost op.`:`${N} is onedeler dan ${ox.naam}. Het geeft elektronen aan de ${ion}-ionen. Er komt een laagje ${ox.naam} op de plaat.`,
    noot:plaat==='Pb'&&ion==='H⁺'?'In het echt zie je hier bijna niets. Er ontstaat een laagje loodchloride en het verschil in V₀ is klein.':plaat==='Mg'&&ion!=='H⁺'?'Magnesium reageert ook een beetje met het water. Je ziet dan belletjes.':''};}

/* ---------- vragen ---------- */
let RNG=Math.random;export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)],hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function groot(s){return s.startsWith('ij')?'IJ'+s.slice(2):s[0].toUpperCase()+s.slice(1);}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>{const o=hussel([...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,4));return {titel,type:'keuze',opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v)),hint,kern,na};};
export const LEVELS=[
  {id:9,title:'Edelheid en de redoxtabel',ex:'Zn → Zn²⁺ + 2 e⁻',desc:'Hoe onedeler een metaal, hoe sterker de reductor. Vergelijk metalen met de standaardelektrodepotentiaal.'},
  {id:10,title:'Metaal in een oplossing',ex:'Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag',desc:'Reageert een metaal met de ionen in een zoutoplossing of zuur? Geef de halfreactie en de totaalreactie.'},
  {id:11,title:'Beschermen met een ander metaal',ex:'zinkblok op een scheepsromp',desc:'Leg uit waarom zink ijzer blijft beschermen, ook als er een kras in zit, en tin niet.'},
];
const METAAL=REEKS.filter(r=>r.s!=='H₂'&&!['Na','K'].includes(r.s));
const paar=()=>{let a,b;do{a=kies(METAAL);b=kies(METAAL);}while(Math.abs(a.E0-b.E0)<.1);return [a,b];};
function l9(){
  const v=kies(['sterkst','sterkst','rij','half','wat','ion']);
  if(v==='wat')return {tag:'reductor',ask:'Een metaal dat corrodeert, geeft elektronen af.',big:'Wat is het verband tussen edelheid en reductor?',beeld:{modus:'reeks',merk:['Ag','Mg']},
    stappen:[keuze('Hoe heet een deeltje dat elektronen afstaat?','een reductor',['een oxidator','een zuur','een katalysator'],{hint:'Een oxidator neemt juist elektronen op.'}),
      keuze('Kies het juiste verband.','Hoe onedeler het metaal, hoe sterker de reductor.',['Hoe edeler het metaal, hoe sterker de reductor.','Alle metalen zijn even sterke reductoren.','Alleen edelmetalen zijn reductoren.'],{kern:true,hint:'Een onedel metaal staat makkelijk elektronen af.'})]};
  if(v==='half'){const m=kies(METAAL),e=n=>n===1?'e⁻':n+' e⁻';
    return {tag:'halfreactie',ask:`${groot(m.naam)} wordt aangetast. De atomen worden ionen: ${m.ion}.`,big:`Wat is de halfreactie van ${m.naam} als reductor?`,beeld:{modus:'reeks',merk:[m.s]},
      stappen:[keuze('Staat een metaalatoom elektronen af of neemt het ze op?','Het staat elektronen af.',['Het neemt elektronen op.','Het staat protonen af.'],{hint:`${m.s} wordt ${m.ion}. Het deeltje wordt positief, dus er gaat negatieve lading weg.`}),
        keuze('Kies de halfreactie.',alsOxidatie(m.half),[alsReductie(m.half),`${m.s} + ${e(m.e)} → ${m.ion}`,`${m.s} → ${m.ion} + ${e(m.e===1?2:1)}`],{kern:true,hint:'De elektronen staan na de pijl. De lading links en rechts moet gelijk zijn.',fb:{[alsReductie(m.half)]:'Dit is de andere richting: hier neemt het ion elektronen op.'}})]};}
  if(v==='rij'){let r;do r=hussel(METAAL).slice(0,3);while(r.some((a,i)=>r.some((b,j)=>i!==j&&Math.abs(a.E0-b.E0)<.1)));
    const goed=[...r].sort((a,b)=>b.E0-a.E0).map(x=>x.naam),t=l=>l.join(' – '),[a,b,c]=goed;
    return {tag:'volgorde',ask:`Zoek ${t(r.map(x=>x.naam))} op in de tabel.`,big:'Zet de metalen op volgorde van edel naar onedel.',beeld:{modus:'reeks',merk:r.map(x=>x.s)},
      stappen:[keuze('Welke waarde heeft het edelste metaal?','de hoogste V₀',['de laagste V₀','V₀ = 0 V'],{hint:'Zilver is edel. Zoek zijn plek in de tabel.'}),keuze('Kies de volgorde.',t(goed),[t([c,b,a]),t([b,a,c]),t([a,c,b])],{kern:true,hint:'Edele metalen staan bovenaan, onedele onderaan.'})]};}
  if(v==='ion'){const [a,b]=paar(),h=a.E0>b.E0?a:b,l=a.E0>b.E0?b:a;
    return {tag:'oxidator',ask:`Een oplossing bevat ${h.ion}- en ${l.ion}-ionen.`,big:'Welk ion is de sterkste oxidator?',beeld:{modus:'reeks',merk:[a.s,b.s]},
      stappen:[keuze('Wat doet een oxidator?','elektronen opnemen',['elektronen afstaan','zuurstof afstaan'],{hint:'Het ion wordt weer een metaalatoom.'}),keuze('Kies het ion.',h.ion,[l.ion,'ze zijn even sterk'],{kern:true,hint:`Vergelijk V₀: ${volt(a.E0)} en ${volt(b.E0)}. De sterkste oxidator staat het hoogst.`})]};}
  const [a,b]=paar(),l=a.E0<b.E0?a:b,h=l===a?b:a;
  return {tag:'reductor',ask:`${groot(a.naam)} heeft V₀ = ${volt(a.E0)}. ${groot(b.naam)} heeft V₀ = ${volt(b.E0)}.`,big:'Welk metaal is de sterkste reductor?',beeld:{modus:'reeks',merk:[a.s,b.s]},
    stappen:[keuze('Welke V₀ hoort bij de sterkste reductor?','de laagste V₀',['de hoogste V₀','de V₀ die het dichtst bij 0 ligt'],{hint:'Natrium is een heel sterke reductor. Het staat onderaan.'}),
      keuze('Kies het metaal.',l.naam,[h.naam,'ze zijn even sterk'],{kern:true,hint:'Let op de mintekens: −0,76 is lager dan −0,45.',fb:{[h.naam]:`${groot(h.naam)} staat hoger in de tabel. Het is edeler en dus een zwakkere reductor.`}})]};
}
function l10(){
  let p;do p=proef(kies(PLATEN),kies(OPLOSSING)[0]);while(p.zelfde||Math.abs(p.dV)<.2||p.plaat==='Mg'&&p.ion!=='H⁺'||(!p.loopt&&RNG()<.45));
  const soort=p.ion==='H⁺'?'metaal in zuur':'metaal in een zoutoplossing',beeld={modus:'proef',plaat:p.plaat,ion:p.ion,tijd:0},ask=`Een plaatje ${p.red.naam} ligt in ${oplNaam(p.ion)}. Daarin zitten ${p.ion}-ionen.`;
  const st=[keuze('Gebeurt er iets?',p.loopt?'Ja, er is een reactie.':'Nee, er gebeurt niets.',[p.loopt?'Nee, er gebeurt niets.':'Ja, er is een reactie.'],{kern:!p.loopt,hint:`Het metaal reageert als het lager in de tabel staat dan het ion. ${p.plaat}: ${volt(p.red.E0)}. ${p.ion}: ${volt(p.ox.E0)}.`,na:{tijd:1}})];
  if(!p.loopt)return {tag:soort,ask,big:'Wat gebeurt er?',beeld,stappen:[...st,keuze('Waarom?',`${groot(p.red.naam)} is edeler dan ${p.ox.naam}.`,[`${groot(p.red.naam)} is onedeler dan ${p.ox.naam}.`,'Metalen reageren nooit met ionen.','De oplossing is te koud.'],{hint:'De reductor is te zwak voor deze oxidator.'})]};
  const {a,b}=p.tot,c=(n,s)=>(n>1?n+' ':'')+s,prod=p.gas?'H₂':p.ox.s,ionL=p.gas?2:1,afl=[`${p.plaat} + ${p.ion} → ${p.red.ion} + ${prod}`,`${c(a*ionL,p.ion)} + ${c(b,p.red.ion)} → ${c(b,p.plaat)} + ${c(a,prod)}`,`${c(b,p.red.ion)} + ${c(a,prod)} → ${c(b,p.plaat)} + ${c(a*ionL,p.ion)}`,`${c(b,p.plaat)} + ${c(a*ionL,p.ion)} → ${c(b,p.red.ion)} + ${c(a*(p.gas?2:1)+(p.gas?0:1),p.gas?'H₂':prod)}`].filter(x=>x!==p.vgl);
  st.push(keuze('Wat is de halfreactie van de reductor?',p.oxi,[alsReductie(p.red.half),alsReductie(p.ox.half),alsOxidatie(p.ox.half)],{hint:'De reductor is het metaal van het plaatje. De elektronen staan na de pijl.',fb:{[alsReductie(p.ox.half)]:'Dit is de halfreactie van de oxidator.'}}),
    keuze('Kies de totaalreactie.',zelfde(p),afl.filter(x=>zelfde(p)!==x),{kern:true,hint:`Zorg dat er evenveel elektronen worden opgenomen als afgestaan. Tel daarna de atomen en de lading.`}));
  return {tag:soort,ask,big:'Wat gebeurt er?',beeld,stappen:st};
}
/* totaalreactie met het metaal voorop, zoals in de keuzes */
export function zelfde(p){const c=(n,s)=>(n>1?n+' ':'')+s,{a,b}=p.tot;return `${c(b,p.plaat)} + ${c(a*(p.gas?2:1),p.ion)} → ${c(b,p.red.ion)} + ${c(a,p.gas?'H₂':p.ox.s)}`;}
function l11(){
  const v=kies(['kras','kras','offer','offer','waarom','laag','contact','oven']);
  if(v==='kras'){const zn=RNG()<.5;return {tag:zn?'verzinkt ijzer':'blik',ask:zn?'Een verzinkte emmer krijgt een diepe kras. Het ijzer is zichtbaar en het regent.':'Een conservenblik van vertind ijzer krijgt een diepe kras. Het ijzer is zichtbaar en het is vochtig.',big:'Welk metaal wordt aangetast?',beeld:{modus:'kras',laag:zn?'Zn':'Sn',tijd:0},
    stappen:[keuze('Vergelijk de twee metalen.',zn?'Zink is onedeler dan ijzer.':'Tin is edeler dan ijzer.',[zn?'Zink is edeler dan ijzer.':'Tin is onedeler dan ijzer.','Ze zijn even edel.'],{hint:`IJzer: ${volt(-.45)}. ${zn?'Zink: '+volt(-.76):'Tin: '+volt(-.14)}.`}),
      keuze('Kies het metaal dat elektronen afstaat.',zn?'zink':'ijzer',[zn?'ijzer':'tin','geen van beide'],{kern:true,hint:'Het onedelste metaal is de sterkste reductor.',na:{tijd:1}})]};}
  if(v==='offer'){const g=kies(['zink','magnesium']);return {tag:'opofferingsmetaal',ask:'Aan een stalen scheepsromp zitten blokken van een ander metaal. Die blokken moet je af en toe vervangen.',big:'Welk metaal is geschikt?',beeld:{modus:'reeks',merk:['Fe',g==='zink'?'Zn':'Mg']},
    stappen:[keuze('Wat moet het blok zijn?','onedeler dan ijzer',['edeler dan ijzer','even edel als ijzer'],{hint:'Het blok moet eerder elektronen afstaan dan het ijzer.'}),keuze('Kies het metaal.',g,['koper','tin','zilver'],{kern:true,hint:'Zoek een metaal dat in de tabel onder ijzer staat.'})]};}
  if(v==='waarom')return {tag:'opofferingsmetaal',ask:'Een zinkblok op een stalen romp wordt langzaam kleiner. Het staal roest niet.',big:'Hoe werkt dat?',beeld:{modus:'kras',laag:'Zn',tijd:1},
    stappen:[keuze('Kies de uitleg.','Zink staat elektronen af in plaats van ijzer.',['Zink sluit het hele schip af van water.','IJzer staat elektronen af aan zink.','Zink maakt het zeewater minder zout.'],{kern:true,hint:'Het onedelste metaal reageert het eerst.',fb:{'Zink sluit het hele schip af van water.':'Het blok bedekt maar een klein stukje van de romp.'}})]};
  if(v==='laag'){const m=kies([['aluminium','Al'],['zink','Zn']]);return {tag:'oxidelaag',ask:`${groot(m[0])} is onedeler dan ijzer. Toch wordt het buiten nauwelijks verder aangetast.`,big:'Wat is het verschil met roest?',beeld:{modus:'reeks',merk:['Fe',m[1]]},
    stappen:[keuze('Kies de uitleg.',`Het laagje op ${m[0]} is dicht. Roest laat lucht en water door.`,[`Op ${m[0]} ontstaat geen laagje.`,`${groot(m[0])} is een zwakkere reductor dan ijzer.`,'Roest is dicht en houdt lucht en water tegen.'],{kern:true,hint:'Het gaat niet om de edelheid, maar om de laag die ontstaat.'})]};}
  if(v==='contact'){return {tag:'contact',ask:'Een stalen waterleiding zit direct vast aan een koperen leiding. Er staat altijd water in.',big:'Welke leiding gaat het eerst lekken?',beeld:{modus:'reeks',merk:['Cu','Fe']},
    stappen:[keuze('Welk metaal is het onedelst?','ijzer (staal)',['koper','ze zijn even edel'],{hint:`Koper: ${volt(.34)}. IJzer: ${volt(-.45)}.`}),keuze('Kies de leiding.','de stalen leiding, vlak bij het koper',['de koperen leiding, vlak bij het staal','geen van beide'],{kern:true,hint:'Het onedelste metaal staat elektronen af. Door het contact met koper gaat dat zelfs sneller.'})]};}
  return {tag:'hoogoven',ask:'In de hoogoven: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. IJzer zit in het erts als Fe³⁺-ionen.',big:'Welk deeltje is de oxidator?',beeld:{modus:'hoogoven',stap:2},
    stappen:[keuze('Wat gebeurt er met Fe³⁺?','Het neemt elektronen op.',['Het staat elektronen af.','Het neemt protonen op.'],{hint:'Fe³⁺ wordt Fe. De lading gaat van 3+ naar 0.'}),keuze('Kies de oxidator.','Fe³⁺',['CO','CO₂','Fe'],{kern:true,hint:'De oxidator neemt elektronen op. CO is hier de reductor.'})]};
}
const GEN={9:l9,10:l10,11:l11};
export const sleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=GEN[level]();q.level=level;n++;}while(n<20&&vorige&&sleutel(q)===vorige);return q;}

/* ---------- beelden (svg-tekst) ---------- */
const T=(x,y,t,{s=13,w=400,a='start',c='#1d211c'}={})=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}">${t}</text>`,V0='<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="260" fill="#fff"/>';
const LADDER=REEKS.filter(r=>r.s!=='K');
export function reeksSVG(merk=[]){let s=V0+T(18,20,'edel, zwakke reductor',{s:12,w:700})+T(18,254,'onedel, sterke reductor',{s:12,w:700})+`<path d="M10 28V236M5 228l5 9 5-9" fill="none" stroke="#1d211c" stroke-width="2"/>`+T(342,20,'V₀',{a:'end',s:12,w:700});
  LADDER.forEach((r,i)=>{const y=27+i*19.4,aan=merk.includes(r.s);s+=`<rect x="20" y="${y}" width="326" height="18" rx="4" fill="${aan?'#ede4fb':i%2?'#fff':'#f5f7fa'}" ${aan?'stroke="#6d28d9" stroke-width="2"':''}/><circle cx="34" cy="${y+9}" r="6" fill="${KLEUR[r.s]||'#fff'}" stroke="#1d211c"/>`+T(48,y+13.5,r.naam,{w:aan?700:400})+T(140,y+13.5,alsReductie(r.half).replace('→','⇌'),{w:aan?700:400})+T(342,y+13.5,volt(r.E0),{a:'end',w:aan?700:400});});
  return [s+'</svg>',`Tabel van edel naar onedel. ${merk.map(m=>`${stof(m).naam} ${volt(stof(m).E0)}`).join(', ')}.`];}
export function proefSVG(plaat,ion,tijd){const p=proef(plaat,ion),t=tijd&&p.loopt,ionK=t&&p.red.ion==='Cu²⁺'?'#9fd0ee':t?'#eef6fa':IONKLEUR[ion]||'#e3f0f7';
  const bol=(x,y,txt,k)=>`<circle cx="${x}" cy="${y}" r="16" fill="${k}" stroke="#1d211c" stroke-width="1.3"/>`+T(x,y+4,txt,{a:'middle',s:11,w:700});
  const P=[[46,118],[46,178],[190,110],[190,170],[60,216],[176,214]],n=t?(p.gas?2:2):6;
  let s=V0+T(120,20,`${p.red.naam} in ${oplNaam(ion)}`,{a:'middle',w:700,s:12})+`<path d="M22 84V236H214V84Z" fill="${ionK}"/><path d="M22 60V236H214V60" fill="none" stroke="#1d211c" stroke-width="3"/>`;
  s+=`<rect x="98" y="38" width="40" height="164" rx="3" fill="${KLEUR[plaat]}" stroke="#1d211c" stroke-width="1.6"/>`+T(118,56,plaat,{a:'middle',w:700});
  if(t&&!p.gas)for(let i=0;i<22;i++){const y=92+Math.floor(i/2)*10.4,l=i%2;s+=`<circle cx="${l?140:96}" cy="${y}" r="${5+i%3}" fill="${KLEUR[p.ox.s]}" stroke="#1d211c"/>`;}
  if(t&&p.gas)for(let i=0;i<9;i++)s+=`<circle class="bel" cx="${[92,144,90,146,94,142,88,148,92][i]}" cy="${110+i*11}" r="${3+i%3}" fill="#fff" stroke="#1d211c"/>`;
  P.forEach(([x,y],i)=>{s+=i<n?bol(x,y,ion,'#fff'):bol(x,y,p.red.ion,KLEUR[plaat]);});
  /* mini-tabel: het hoogste staat boven */
  const [h,l]=p.red.E0>p.ox.E0?[p.red,p.ox]:[p.ox,p.red],rij=(r,y)=>{const ox=r===p.ox;return `<rect x="226" y="${y}" width="126" height="50" rx="8" fill="${ox?'#e9f2f7':'#fdeedd'}" stroke="#1d211c"/>`+T(289,y+20,ox?ion:plaat,{a:'middle',w:700,s:15})+T(289,y+39,volt(r.E0),{a:'middle',s:12});};
  if(!p.zelfde){s+=T(289,56,'hoogste V₀',{a:'middle',s:12})+rij(h,62)+rij(l,146)+T(289,212,'laagste V₀',{a:'middle',s:12});
    if(tijd)s+=p.loopt?`<path d="M289 144V116M283 124l6-9 6 9" fill="none" stroke="#17703f" stroke-width="3"/>`+T(300,135,'e⁻',{w:700,c:'#17703f'}):T(289,135,'✗ geen e⁻',{a:'middle',w:700,c:'#b3261e'});}
  s+=T(120,254,tijd?(p.loopt?(p.gas?'er ontstaat waterstofgas':`er komt een laagje ${p.ox.naam}`):'er verandert niets'):'net in de oplossing',{a:'middle',s:12});
  return [s+'</svg>',`${groot(p.red.naam)} in ${oplNaam(ion)}. ${tijd?p.uitleg:'De proef is net begonnen.'}`];}
export function krasSVG(laag,tijd){const zn=laag==='Zn',k=KLEUR[laag];let s=V0+T(180,24,zn?'ijzer met een laagje zink':'ijzer met een laagje tin',{a:'middle',w:700,s:14})+`<path d="M20 130H340V236H20Z" fill="${KLEUR.Fe}" stroke="#1d211c" stroke-width="1.6"/><path d="M120 104Q180 34 240 104Z" fill="#bfe0f5" stroke="#1d211c" stroke-width="1.6"/><path d="M132 104H228L212 130H148Z" fill="#bfe0f5"/><path d="M20 104H132L148 130H20Z" fill="${k}" stroke="#1d211c" stroke-width="1.6"/><path d="M340 104H228L212 130H340Z" fill="${k}" stroke="#1d211c" stroke-width="1.6"/>`+T(56,122,zn?'zink':'tin',{w:700})+T(180,212,'ijzer',{a:'middle',w:700})+T(180,84,'water',{a:'middle',s:12});
  if(tijd)s+=zn?`<path d="M120 104H132L148 130H128Z M240 104H228L212 130H232Z" fill="#fff" stroke="#1d211c" stroke-dasharray="3 3"/><path d="M70 146Q110 172 158 146M148 144l11 1-6 10" fill="none" stroke="#17703f" stroke-width="3"/>`+T(112,184,'e⁻ van zink naar ijzer',{a:'middle',s:12,w:700,c:'#17703f'})+T(92,60,'Zn²⁺',{a:'middle',w:700})+`<path d="M130 98L104 66" stroke="#1d211c" stroke-width="1.5"/>`:`<path d="M148 130H212Q206 168 180 170Q154 168 148 130Z" fill="#a3521f" stroke="#1d211c"/><path d="M202 154Q240 176 280 146M270 146l11-1-3 11" fill="none" stroke="#17703f" stroke-width="3"/>`+T(256,186,'e⁻ van ijzer naar tin',{a:'middle',s:12,w:700,c:'#17703f'})+T(92,60,'Fe²⁺',{a:'middle',w:700})+`<path d="M156 128L104 66" stroke="#1d211c" stroke-width="1.5"/>`;
  s+=T(180,254,tijd?(zn?'het zink lost op, het ijzer blijft heel':'het ijzer roest onder het tin'):'er zit een diepe kras in de laag',{a:'middle',s:12});
  return [s+'</svg>',`${zn?'Verzinkt':'Vertind'} ijzer met een kras en een druppel water. ${tijd?(zn?'Zink staat elektronen af en lost op.':'IJzer staat elektronen af en roest.'):''}`];}
export const beeld=B=>B.modus==='reeks'?reeksSVG(B.merk||[]):B.modus==='proef'?proefSVG(B.plaat||'Cu',B.ion||'Ag⁺',B.tijd):krasSVG(B.laag||'Zn',B.tijd);
