/* Kern van het lab Metalen: gegevens, vergelijkingen en de vraaggenerator.
   Geen DOM. Getest met: node --test bronnen/tests/metalen.test.mjs
   Leerstof: eigenschappen van metalen, edel en onedel, legeringen en karaat, zware metalen,
   corrosie en beschermen, ijzer en aluminium maken (hoogoven, elektrolyse, blokschema),
   staal, niet-hernieuwbare grondstoffen en recycling. */

const SUB={0:'₀',1:'₁',2:'₂',3:'₃',4:'₄',5:'₅',6:'₆',7:'₇',8:'₈',9:'₉'};
export const sub=s=>String(s).replace(/\d/g,d=>SUB[d]);
const coef=n=>n===1?'':n+' ';
const ggd=(a,b)=>b?ggd(b,a%b):a;

/* ---------- metalen ----------
   soort: edel / halfedel / onedel / zeer onedel. Koper is halfedel, net als kwik (besluit JT 25-12-2026, audit Vakinhoud).
   oxide: [a,b] = MₐO_b. kleur = kleur van het metaal in het beeld. */
export const METALEN=[
  {id:'au',naam:'goud',s:'Au',soort:'edel',kleur:'#e2b93b',zwaar:false,smelt:1064},
  {id:'ag',naam:'zilver',s:'Ag',soort:'edel',kleur:'#cfd4da',zwaar:false,smelt:962},
  {id:'pt',naam:'platina',s:'Pt',soort:'edel',kleur:'#dfe2e5',zwaar:false,smelt:1768},
  {id:'cu',naam:'koper',s:'Cu',soort:'halfedel',kleur:'#c9793f',oxide:[1,1],oxideNaam:'koperoxide',oxideKleur:'#2f2a26',zwaar:false,smelt:1085},
  {id:'fe',naam:'ijzer',s:'Fe',soort:'onedel',kleur:'#9aa0a6',oxide:[2,3],oxideNaam:'ijzeroxide (roest)',oxideKleur:'#a3521f',zwaar:false,smelt:1538},
  {id:'al',naam:'aluminium',s:'Al',soort:'onedel',kleur:'#d5dadf',oxide:[2,3],oxideNaam:'aluminiumoxide',oxideKleur:'#eef0f2',zwaar:false,smelt:660,laag:true},
  {id:'zn',naam:'zink',s:'Zn',soort:'onedel',kleur:'#b8c0c8',oxide:[1,1],oxideNaam:'zinkoxide',oxideKleur:'#eceee9',zwaar:false,smelt:420,laag:true},
  {id:'pb',naam:'lood',s:'Pb',soort:'onedel',kleur:'#7d8590',oxide:[1,1],oxideNaam:'loodoxide',oxideKleur:'#d9c88a',zwaar:true,smelt:327},
  {id:'na',naam:'natrium',s:'Na',soort:'zeer onedel',kleur:'#d9dde1',oxide:[2,1],oxideNaam:'natriumoxide',oxideKleur:'#f4f4ef',zwaar:false,smelt:98},
  {id:'k',naam:'kalium',s:'K',soort:'zeer onedel',kleur:'#d9dde1',oxide:[2,1],oxideNaam:'kaliumoxide',oxideKleur:'#f4f4ef',zwaar:false,smelt:64},
  {id:'ca',naam:'calcium',s:'Ca',soort:'zeer onedel',kleur:'#d9dde1',oxide:[1,1],oxideNaam:'calciumoxide',oxideKleur:'#f4f4ef',zwaar:false,smelt:842},
  {id:'ba',naam:'barium',s:'Ba',soort:'zeer onedel',kleur:'#d9dde1',oxide:[1,1],oxideNaam:'bariumoxide',oxideKleur:'#f4f4ef',zwaar:false,smelt:727},
];
export const metaal=id=>{const m=METALEN.find(x=>x.id===id);if(!m)throw new RangeError('Onbekend metaal '+id);return m;};
/* giftige zware metalen (grote dichtheid). Tin hoort hier niet bij: het wordt niet tot de giftige zware metalen gerekend. */
export const ZWAAR=['cadmium','kwik','lood'];
export const NIET_ZWAAR=['natrium','calcium','aluminium','magnesium','kalium'];
export const CHROOM={id:'cr',naam:'chroom',s:'Cr',oxide:[2,3],oxideNaam:'chroomoxide'};

/* ---------- oxide en vergelijking ---------- */
export function oxideFormule(m){const [a,b]=m.oxide;return `${m.s}${a>1?sub(a):''}O${b>1?sub(b):''}`;}
/* x M + y O₂ → z MₐO_b met de kleinste hele getallen */
export function oxidatieGetallen(m){const [a,b]=m.oxide;const z=b%2===0?1:2;return {x:z*a,y:z*b/2,z};}
export function oxidatieVgl(m,{fasen=false}={}){const {x,y,z}=oxidatieGetallen(m),f=fasen?['(s)','(g)','(s)']:['','',''];
  return `${coef(x)}${m.s}${f[0]} + ${coef(y)}O₂${f[1]} → ${coef(z)}${oxideFormule(m)}${f[2]}`;}
/* atomen tellen in een vergelijking als controle (voor de tests) */
export function telAtomen(kant){const t={};for(const term of kant.split(' + ')){const mm=term.trim().match(/^(\d+)?\s*(.+?)(\([slgaq]+\))?$/);const n=+(mm[1]||1);
  const f=mm[2].replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c));for(const [,el,k] of f.matchAll(/([A-Z][a-z]?)(\d*)/g))t[el]=(t[el]||0)+n*(+k||1);}return t;}
export function klopt(vgl){const [l,r]=vgl.split(' → ');const a=telAtomen(l),b=telAtomen(r);return Object.keys({...a,...b}).every(k=>a[k]===b[k]);}

/* ---------- legeringen ---------- */
export const LEGERINGEN=[
  {id:'amalgaam',naam:'amalgaam',delen:[['kwik',50],['zilver',35],['tin',15]],toepassing:'vullingen in het gebit',eig:'zet weinig uit als de temperatuur verandert en is goedkoper dan goud'},
  {id:'brons',naam:'brons',delen:[['koper',88],['tin',12]],toepassing:'standbeelden',eig:'harder dan koper en tin, beter bestand tegen water en makkelijk te gieten'},
  {id:'messing',naam:'messing',delen:[['koper',65],['zink',35]],toepassing:'waterkranen (installatietechniek)',eig:'goudkleurig, goed bestand tegen water en veel goedkoper dan goud'},
  {id:'soldeer',naam:'soldeer (soldeertin)',delen:[['tin',96],['zilver',3],['koper',1]],toepassing:'solderen van printplaten',eig:'laag smeltpunt, geleidt stroom'},
  {id:'rvs',naam:'roestvast staal (rvs)',delen:[['ijzer',74],['chroom',18],['nikkel',8]],toepassing:'werkbladen en machines in keukens',eig:'roest niet: er ontstaat een beschermend laagje chroomoxide'},
  {id:'goud14',naam:'14-karaats goud',delen:[['goud',58],['zilver',21],['koper',21]],toepassing:'sieraden en trouwringen',eig:'harder dan zuiver goud, dus minder krassen'},
];
export const legering=id=>LEGERINGEN.find(x=>x.id===id);
export const DEELKLEUR={goud:'#e2b93b',zilver:'#cfd4da',koper:'#c9793f',tin:'#a9b0b8',zink:'#b8c0c8',kwik:'#8e959c',ijzer:'#8d939a',chroom:'#6f7f95',nikkel:'#bcae8f',koolstof:'#3a3a3a'};
export const karaatNaarProcent=k=>Math.round(k/24*1000)/10;
export const procentNaarKaraat=p=>Math.round(p/100*24*10)/10;

/* ---------- corrosie in het beeld ----------
   Een eenvoudig model: hoe snel een plaatje aangetast wordt (0 = niet, 1 = heel snel).
   Dit is een lesmodel, geen meting. */
export const OMGEVINGEN=[
  {id:'droog',naam:'droge lucht',f:0.15},
  {id:'vochtig',naam:'vochtige lucht',f:0.6},
  {id:'zee',naam:'zeewater (zout)',f:1},
  {id:'water',naam:'water',f:0.7},
];
export const BESCHERMINGEN=[
  {id:'geen',naam:'geen bescherming',hoe:'Het metaal komt in contact met zuurstof en water.'},
  {id:'verf',naam:'verf',hoe:'De verflaag sluit het metaal af van lucht en water.'},
  {id:'vet',naam:'vet of olie',hoe:'Een laag vet sluit het metaal af van lucht en water.'},
  {id:'zink',naam:'laagje zink (verzinken)',hoe:'Het zinklaagje beschermt het ijzer: gegalvaniseerd ijzer.'},
  {id:'tin',naam:'laagje tin (vertinnen)',hoe:'Het tinlaagje beschermt het ijzer: blik.'},
];
export function aantasting(metaalId,omgId,besch='geen'){
  const m=metaal(metaalId),o=OMGEVINGEN.find(x=>x.id===omgId)||OMGEVINGEN[0];
  if(m.soort==='edel')return {mate:0,uitleg:`${groot(m.naam)} is een edelmetaal. Het reageert niet met lucht en water.`};
  if(besch!=='geen')return {mate:0,uitleg:`${BESCHERMINGEN.find(b=>b.id===besch).hoe} Er treedt (bijna) geen corrosie op.`};
  if(m.soort==='zeer onedel'){
    if(omgId==='water'||omgId==='zee')return {mate:1,heftig:true,uitleg:`${groot(m.naam)} is zeer onedel. Het reageert heftig met water; er ontstaat waterstofgas. Daarom bewaar je het onder olie.`};
    return {mate:Math.min(1,.4+o.f),uitleg:`${groot(m.naam)} is zeer onedel. Het reageert snel met zuurstof uit de lucht.`};}
  if(m.laag)return {mate:.12,laag:true,uitleg:`Er ontstaat een flinterdun laagje ${m.oxideNaam}. Dat laagje sluit het metaal af, dus de corrosie stopt.`};
  const mate=Math.min(1,o.f*(m.id==='fe'?1:.55));
  const zout=omgId==='zee'?' In zeewater gaat corrosie sneller.':'';
  return {mate,uitleg:m.id==='fe'?`IJzer roest: het reageert met zuurstof (en water) tot ijzeroxide.${zout}`:m.soort==='halfedel'?`${groot(m.naam)} is halfedel. Het wordt maar langzaam aangetast: er ontstaat ${m.oxideNaam}.${zout}`:`${groot(m.naam)} oxideert langzaam: er ontstaat ${m.oxideNaam}.${zout}`};
}

/* ---------- productie ---------- */
export const HOOGOVEN=[
  {t:'Vullen',p:'Bovenin gaan laagjes ijzererts (met ijzeroxide, Fe₂O₃) en cokes (koolstof).',f:'ijzererts + cokes'},
  {t:'Hete lucht',p:'Onderin wordt zeer hete lucht geblazen. De zuurstof reageert met koolstof tot koolstofmonoxide.',f:'2 C(s) + O₂(g) → 2 CO(g)'},
  {t:'IJzeroxide reageert',p:'Bij de hoge temperatuur reageert ijzeroxide met koolstofmonoxide. Er ontstaat vloeibaar ijzer.',f:'Fe₂O₃(s) + 3 CO(g) → 2 Fe(l) + 3 CO₂(g)'},
  {t:'Aftappen',p:'Onderin tap je het vloeibare ruwijzer af. De vervuiling (slak) drijft erop en tap je apart af.',f:'ruwijzer en slak'},
  {t:'Hoogovengas',p:'De gassen verlaten de oven bovenin: dat is hoogovengas.',f:'hoogovengas'},
];
export const VGL={
  co:'2 C(s) + O₂(g) → 2 CO(g)',
  hoogoven:'Fe₂O₃(s) + 3 CO(g) → 2 Fe(l) + 3 CO₂(g)',
  elektrolyse:'2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)',
  elektrode:'C(s) + O₂(g) → CO₂(g)',
};
export const ALUMINIUM=[
  {t:'Bauxiet',p:'Het erts bauxiet is een mengsel van aluminiumoxide en andere stoffen, vooral ijzeroxide.',blok:'bauxiet',uit:null},
  {t:'Scheiden',p:'Eerst haal je de andere stoffen eruit. Dat afval heet rode modder. Er blijft zuiver aluminiumoxide over.',blok:'scheiden',uit:'rode modder'},
  {t:'Smelten',p:'Het aluminiumoxide wordt gesmolten in een groot bad.',blok:'smelten',uit:null},
  {t:'Elektrolyse',p:'Stroom ontleedt het gesmolten aluminiumoxide. De koolstofelektrode reageert met de zuurstof tot CO₂.',blok:'elektrolyse',uit:'CO₂'},
  {t:'Aluminium',p:'Onderin verzamelt zich vloeibaar aluminium. Er is heel veel elektrische energie voor nodig.',blok:'aluminium',uit:null},
];
export const STAAL=[
  {naam:'gietijzer',fe:'±96%',c:'veel (±4%)',eig:'heel hard maar breekbaar'},
  {naam:'constructiestaal',fe:'99,7%',c:'0,3%',eig:'een beetje buigzaam; de meest gebruikte staalsoort'},
  {naam:'roestvast staal (rvs)',fe:'±74%',c:'minder dan 0,1%',eig:'met ±18% chroom en ±8% nikkel; roest niet'},
];

/* ---------- random ---------- */
let RNG=Math.random;
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function mk(goed,afl,fb={}){const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na});
const groot=s=>s.startsWith('ij')?'IJ'+s.slice(2):s[0].toUpperCase()+s.slice(1);

export const LEVELS=[
  {id:1,title:'Eigenschappen, edel en onedel',ex:'goud · ijzer · natrium',desc:'Wat hebben metalen gemeen? Welke metalen zijn edel, halfedel, onedel of zeer onedel?'},
  {id:2,title:'Legeringen en karaat',markering:'karaat: schoolexamen',ex:'brons · messing · 14 karaat',desc:'Herken legeringen en reken met karaat.'},
  {id:3,title:'Zware metalen',ex:'lood · kwik · cadmium',desc:'Welke metalen zijn zware metalen en waarom zijn ze schadelijk?'},
  {id:4,title:'Corrosie',markering:'schoolexamen',ex:'4 Fe + 3 O₂ → 2 Fe₂O₃',desc:'Wat is corrosie? Stel de vergelijking op voor de oxidatie van een metaal.'},
  {id:5,title:'Beschermen tegen corrosie',markering:'schoolexamen',ex:'verf · rvs · blik · gegalvaniseerd',desc:'Kies hoe je ijzer beschermt. Wat zijn blik en gegalvaniseerd ijzer?'},
  {id:6,title:'IJzer en aluminium maken',markering:'schoolexamen',ex:'hoogoven · elektrolyse',desc:'Ertsen, blokschema’s, de hoogoven en de elektrolyse van aluminiumoxide.'},
  {id:7,title:'Staal en recycling',ex:'ruwijzer → staal · schroot',desc:'Soorten staal, niet-hernieuwbare ertsen en waarom je metalen recyclet.'},
  {id:8,title:'Alles door elkaar',ex:'metalen',desc:'Vragen uit alle onderdelen.'},
];

/* L1 eigenschappen en edel/onedel */
function l1(){
  const v=kies(['soort','soort','soort','eig','onderolie']);
  if(v==='eig'){
    const e=kies([['Metalen geleiden stroom en warmte.',['Metalen geleiden geen stroom.','Alle metalen zijn vloeibaar.']],
      ['Alle metalen zijn vast bij kamertemperatuur, behalve kwik.',['Alle metalen zijn vast bij kamertemperatuur.','Alle metalen zijn vloeibaar bij kamertemperatuur.']],
      ['Metalen glanzen en zijn vervormbaar.',['Metalen zijn dof en breken als glas.','Metalen lossen goed op in water.']]]);
    return {tag:'eigenschappen',ask:'Goud en lood zien er heel anders uit. Toch zijn het allebei metalen.',big:'Wat hebben alle metalen gemeen?',beeld:{modus:'corrosie',metaal:kies(['au','pb']),omg:'droog',tijd:0},
      stappen:[keuze('Kies de juiste bewering.',e[0],e[1],{kern:true,hint:'Denk aan een koperdraad in een snoer en een metalen pan op het fornuis.'})]};}
  if(v==='onderolie'){
    const m=metaal(kies(['na','k']));
    return {tag:'zeer onedel',ask:`${groot(m.naam)} wordt in het lab onder een laagje olie bewaard.`,big:'Waarom?',beeld:{modus:'corrosie',metaal:m.id,omg:'water',tijd:1},
      stappen:[keuze('Kies de beste uitleg.',`${groot(m.naam)} is zeer onedel en reageert heftig met water en zuurstof.`,[`${groot(m.naam)} is een edelmetaal en moet glimmen.`,`${groot(m.naam)} smelt anders.`,`${groot(m.naam)} is een zwaar metaal en giftig.`],{kern:true,hint:'Zeer onedele metalen reageren heftig met water. Olie sluit het metaal af.'})]};}
  const m=kies(METALEN);
  const r=RNG()<.5;
  return {tag:'edel of onedel',ask:r?`${groot(m.naam)} (${m.s}) ligt een tijd buiten in vochtige lucht.`:`Je vergelijkt ${m.naam} met andere metalen.`,big:`Is ${m.naam} edel, halfedel, onedel of zeer onedel?`,beeld:{modus:'corrosie',metaal:m.id,omg:'vochtig',tijd:0},
    stappen:[keuze('Wat betekent onedel?','Het metaal wordt aangetast door zuurstof en water.',['Het metaal wordt aangetast door zuurstof en water.','Het metaal is goedkoop.','Het metaal geleidt geen stroom.','Het metaal is zacht.'],{hint:'Een edelmetaal reageert niet met lucht en water. Je vindt het soms als element in de natuur.'}),
      keuze(`Kies voor ${m.naam}.`,m.soort,['edel','halfedel','onedel','zeer onedel'],{kern:true,hint:'Edel: goud, zilver, platina. Halfedel: koper en kwik. Zeer onedel: natrium, kalium, calcium, barium. De rest in dit lab is onedel.',na:{tijd:1}})]};
}

/* L2 legeringen en karaat */
function l2(){
  const v=kies(['delen','toep','wat','karaat','karaat','procent']);
  if(v==='wat')return {tag:'legering',ask:'Een goudsmid smelt goud samen met zilver en koper.',big:'Hoe heet zo’n mengsel van metalen?',beeld:{modus:'legering',legering:'goud14'},
    stappen:[keuze('Kies het begrip.','een legering',['een legering','een erts','een oxide','een verbinding'],{kern:true,hint:'Samengesmolten metalen vormen een homogeen mengsel.'}),
      keuze('Wat voor mengsel is een legering?','een homogeen mengsel',['een homogeen mengsel','een suspensie','een emulsie','een zuivere stof'],{hint:'Je ziet de verschillende metalen niet meer apart.'})]};
  const L=kies(LEGERINGEN.filter(x=>x.id!=='goud14'));
  if(v==='delen'){const goed=L.delen.filter(d=>d[0]!=='koolstof').map(d=>d[0]).join(', ');
    const afl=['koper, zink','koper, tin','kwik, tin, zilver','tin, koper, zilver','ijzer, chroom, nikkel','goud, zilver, koper','ijzer, zink'].filter(x=>x.split(', ').sort().join()!==goed.split(', ').sort().join());
    return {tag:'samenstelling',ask:`${groot(L.naam)} wordt gebruikt voor ${L.toepassing}.`,big:`Uit welke metalen bestaat ${L.naam}?`,beeld:{modus:'legering',legering:'',vraag:true},
      stappen:[keuze('Kies de bestanddelen.',goed,hussel(afl).slice(0,3),{kern:true,hint:'Brons: koper en tin. Messing: koper en zink. Amalgaam: kwik, tin en zilver. Soldeer: tin, koper en zilver. Rvs: ijzer, chroom en nikkel.',na:{legering:L.id}})]};}
  if(v==='toep')return {tag:'toepassing',ask:`${groot(L.naam)}: ${L.eig}.`,big:`Waarvoor gebruik je ${L.naam}?`,beeld:{modus:'legering',legering:L.id},
    stappen:[keuze('Kies de toepassing.',L.toepassing,LEGERINGEN.filter(x=>x.id!==L.id&&x.id!=='goud14').map(x=>x.toepassing),{kern:true,hint:'Bedenk welke eigenschap je nodig hebt.'})]};
  if(v==='procent'){const p=kies([50,75,25]);const k=procentNaarKaraat(p);
    return {tag:'karaat',ask:`Een gouden armband bestaat voor ${p}% uit goud.`,big:'Hoeveel karaat is de armband?',beeld:{modus:'legering',karaat:k},
      stappen:[keuze('Hoeveel karaat is zuiver goud?','24 karaat',['24 karaat','100 karaat','18 karaat','14 karaat'],{hint:'Zuiver goud = 100% = 24 karaat.'}),
        keuze('Bereken het aantal karaat.',`${String(k).replace('.',',')} karaat`,[`${String(k).replace('.',',')} karaat`,`${p} karaat`,`${String(procentNaarKaraat(100-p)).replace('.',',')} karaat`,`${Math.round(p/24)} karaat`],{kern:true,hint:`karaat = ${p} : 100 × 24.`})]};}
  const k=kies([8,12,14,18,22]),pct=karaatNaarProcent(k),fmt=x=>String(x).replace('.',',');
  const massa=kies([10,20,5]),gr=Math.round(massa*k/24*10)/10;
  if(RNG()<.5)return {tag:'karaat',ask:`Een ring is van ${k}-karaats goud.`,big:'Hoeveel procent goud zit erin?',beeld:{modus:'legering',karaat:k},
    stappen:[keuze('Hoeveel karaat is zuiver goud?','24 karaat',['24 karaat','100 karaat','18 karaat','14 karaat'],{hint:'Zuiver goud = 100% = 24 karaat.'}),
      keuze('Bereken het massapercentage goud.',`${fmt(pct)}%`,[`${fmt(pct)}%`,`${k}%`,`${fmt(Math.round((100-pct)*10)/10)}%`,`${fmt(Math.round(k/14*1000)/10)}%`],{kern:true,hint:`massapercentage goud = ${k} : 24 × 100%.`})]};
  return {tag:'karaat',ask:`Een ring van ${massa} g is van ${k}-karaats goud.`,big:'Hoeveel gram goud zit erin?',beeld:{modus:'legering',karaat:k},
    stappen:[keuze('Welk deel is goud?',`${k} van de 24 delen`,[`${k} van de 24 delen`,`${k} van de 100 delen`,`${24-k} van de 24 delen`],{hint:'Karaat = aantal delen goud van de 24.'}),
      keuze('Bereken de massa goud.',`${fmt(gr)} g`,[`${fmt(gr)} g`,`${fmt(Math.round(massa*(24-k)/24*10)/10)} g`,`${fmt(Math.round(massa*k/100*10)/10)} g`,`${massa} g`],{kern:true,hint:`massa goud = ${k} : 24 × ${massa} g.`})]};
}

/* L3 zware metalen */
function l3(){
  const v=kies(['welk','niet','schade','schade','betekenis','kca','dichtheid']);
  if(v==='welk'){const z=kies(ZWAAR);return {tag:'zware metalen',ask:'Bij de verwerking van afval komen soms metalen in rivieren terecht.',big:'Welk metaal is een zwaar metaal?',beeld:{modus:'corrosie',metaal:'pb',omg:'water',tijd:0},
    stappen:[keuze('Kies het zware metaal.',z,hussel(NIET_ZWAAR).slice(0,3),{kern:true,hint:'Giftige zware metalen zijn cadmium, kwik en lood.'})]};}
  if(v==='niet'){const z=kies(NIET_ZWAAR);return {tag:'zware metalen',ask:'Sommige metalen zijn giftig en hopen zich op in het milieu.',big:'Welk metaal is géén zwaar metaal?',beeld:{modus:'corrosie',metaal:'pb',omg:'water',tijd:0},
    stappen:[keuze('Kies het metaal dat géén zwaar metaal is.',z,hussel(ZWAAR),{kern:true,hint:'Giftige zware metalen zijn cadmium, kwik en lood. De andere metalen hebben een kleine dichtheid.'})]};}
  if(v==='kca')return {tag:'zware metalen',ask:'Een oude oplaadbare batterij bevat cadmium.',big:'Wat doe je met de lege batterij?',beeld:{modus:'corrosie',metaal:'pb',omg:'droog',tijd:0},
    stappen:[keuze('Kies wat je doet.','Inleveren bij een inzamelpunt voor batterijen of klein chemisch afval.',['Bij het restafval gooien.','In de bak voor plastic doen.','Begraven in de tuin.'],{kern:true,hint:'Cadmium is een giftig zwaar metaal. Het mag niet in het milieu komen.'})]};
  if(v==='dichtheid')return {tag:'zware metalen',ask:'Lood heeft een dichtheid van 11,3 g/cm³. Aluminium heeft een dichtheid van 2,7 g/cm³.',big:'Welk metaal is een zwaar metaal?',beeld:{modus:'corrosie',metaal:'pb',omg:'droog',tijd:0},
    stappen:[keuze('Kies het zware metaal.','lood',['aluminium','allebei','geen van beide'],{kern:true,hint:'Zware metalen hebben een grote dichtheid: veel massa per cm³.'})]};
  if(v==='betekenis')return {tag:'zware metalen',ask:'Lood, kwik en cadmium heten zware metalen.',big:'Wat betekent ‘zwaar’ hier?',beeld:{modus:'corrosie',metaal:'pb',omg:'droog',tijd:0},
    stappen:[keuze('Kies de betekenis.','Ze hebben een grote dichtheid.',['Ze hebben een grote dichtheid.','Ze zijn moeilijk op te tillen.','Ze hebben een hoog smeltpunt.','Ze zijn duur.'],{kern:true,hint:'Zwaar zegt iets over de massa per cm³.'})]};
  const s=kies([['Tonijn bevat zware metalen, vooral kwik.','Kwik hoopt zich op in vissen; via de voedselketen komt het in je lichaam.'],
    ['Vroeger gebruikten mensen loodwit als make-up.','Lood hoopt zich op in het lichaam en is giftig.'],
    ['Oude waterleidingen zijn soms van lood.','Er kan lood in het drinkwater komen; dat is schadelijk voor de gezondheid.'],
    ['Vroeger zat er kwik in koortsthermometers. Die worden niet meer verkocht.','Kwik is giftig. Als zo’n thermometer breekt, komt er kwik in je huis en in het milieu.']]);
  return {tag:'schadelijk',ask:s[0],big:'Waarom is dat een probleem?',beeld:{modus:'corrosie',metaal:'pb',omg:'water',tijd:0},
    stappen:[keuze('Kies de beste uitleg.',s[1],['Zware metalen maken het voedsel zwaarder.','Zware metalen geven een vieze kleur, maar zijn onschadelijk.','Zware metalen zorgen dat water bevriest.'],{kern:true,hint:'Zware metalen zijn giftig. Kleine hoeveelheden kunnen zich ophopen.'})]};
}

/* L4 corrosie */
function l4(){
  const v=kies(['vgl','vgl','vgl','wat','roest']);
  if(v==='wat')return {tag:'corrosie',ask:'Een metalen hek wordt na jaren buiten dof en raakt aangetast.',big:'Wat is corrosie?',beeld:{modus:'corrosie',metaal:'fe',omg:'vochtig',tijd:1},
    stappen:[keuze('Kies de beschrijving.','Het aantasten van een metaal door een chemische reactie met stoffen uit de omgeving.',['Het smelten van een metaal.','Het oplossen van een metaal in water zonder reactie.','Het samensmelten van twee metalen.'],{kern:true,hint:'Corrosie is een chemische reactie: er ontstaat een nieuwe stof, zoals een oxide.'}),
      keuze('Welke beginstoffen zijn nodig voor de oxidatie van een metaal?','een metaal en zuurstof',['een metaal en zuurstof','een metaal en stikstof','alleen het metaal','een metaal en koolstofdioxide'],{hint:'Het reactieproduct is een metaaloxide.'})]};
  if(v==='roest')return {tag:'roesten',ask:'Bij ijzer heet oxideren anders.',big:'Hoe heet de oxidatie van ijzer?',beeld:{modus:'corrosie',metaal:'fe',omg:'zee',tijd:1},
    stappen:[keuze('Kies het woord.','roesten',['roesten','verzinken','galvaniseren','legeren'],{kern:true,hint:'Alleen bij ijzer heet het zo.'}),
      keuze('Waar roest ijzer het snelst?','in zeewater',['in zeewater','in droge lucht','in een vacuüm','onder een laag vet'],{hint:'Zout maakt corrosie sneller.'})]};
  const m=metaal(kies(['fe','al','cu','zn','ca','na','pb']));const goed=oxidatieVgl(m);const {x,y,z}=oxidatieGetallen(m);
  const afl=[`${m.s} + O₂ → ${oxideFormule(m)}`,`${coef(x)}${m.s} + ${coef(y+1)}O₂ → ${coef(z)}${oxideFormule(m)}`,`${coef(x)}${m.s} + ${coef(y)}O → ${coef(z)}${oxideFormule(m)}`,`${coef(z)}${m.s} + ${coef(y)}O₂ → ${coef(z)}${oxideFormule(m)}`].filter(a=>a!==goed&&!klopt(a));
  return {tag:'vergelijking',ask:`${groot(m.naam)} reageert met zuurstof tot ${m.oxideNaam}, ${oxideFormule(m)}.`,big:'Welke reactievergelijking klopt?',beeld:{modus:'corrosie',metaal:m.id,omg:'vochtig',tijd:0},
    stappen:[keuze('Wat is de formule van zuurstof?','O₂',['O₂','O','O₃','2 O'],{hint:'Zuurstof is een van de zeven twee-atomige elementen.'}),
      keuze('Kies de kloppende vergelijking.',goed,afl,{kern:true,hint:`Tel de atomen links en rechts. Begin met O: rechts zit ${m.oxide[1]} O per ${oxideFormule(m)}.`,na:{tijd:1}})]};
}

/* L5 beschermen */
function l5(){
  const v=kies(['kies','blik','galv','alu','rvs']);
  if(v==='blik')return {tag:'blik',ask:'Een conservenblik voor tomaten is van ijzer met een dun laagje van een ander metaal.',big:'Wat is blik?',beeld:{modus:'corrosie',metaal:'fe',omg:'vochtig',besch:'tin',tijd:1},
    stappen:[keuze('Kies de beschrijving.','ijzer met een laagje tin',['ijzer met een laagje tin','ijzer met een laagje zink','aluminium met een laagje plastic','een legering van ijzer en chroom'],{kern:true,hint:'Blik = vertind ijzer.'})]};
  if(v==='galv')return {tag:'gegalvaniseerd',ask:'Moeren, bouten en hekken buiten krijgen vaak een laagje zink.',big:'Hoe heet ijzer met een laagje zink?',beeld:{modus:'corrosie',metaal:'fe',omg:'vochtig',besch:'zink',tijd:1},
    stappen:[keuze('Kies het begrip.','gegalvaniseerd ijzer',['gegalvaniseerd ijzer','blik','roestvast staal','gietijzer'],{kern:true,hint:'Het aanbrengen van zink heet verzinken of galvaniseren.'}),
      keuze('Wat doet het zinklaagje?','Het beschermt het ijzer tegen corrosie.',['Het beschermt het ijzer tegen corrosie.','Het maakt het ijzer zachter.','Het maakt het ijzer magnetisch.'],{hint:'Het ijzer komt niet meer in contact met lucht en water.'})]};
  if(v==='alu')return {tag:'aluminium',ask:'Aluminium is onedeler dan ijzer. Toch roest een aluminium raamkozijn niet weg.',big:'Hoe komt dat?',beeld:{modus:'corrosie',metaal:'al',omg:'vochtig',tijd:1},
    stappen:[keuze('Kies de uitleg.','Er ontstaat een flinterdun laagje aluminiumoxide dat lucht- en waterdicht is.',['Aluminium reageert niet met zuurstof.','Aluminium is een edelmetaal.','Er zit altijd verf op aluminium.'],{kern:true,hint:'Het oxide zelf vormt een beschermlaag.'})]};
  if(v==='rvs')return {tag:'rvs',ask:'Werkbladen in professionele keukens zijn van rvs.',big:'Waarom roest rvs niet?',beeld:{modus:'legering',legering:'rvs'},
    stappen:[keuze('Uit welke metalen bestaat rvs?','ijzer met chroom en nikkel',['ijzer met chroom en nikkel','ijzer met zink','koper met tin','ijzer met veel koolstof'],{hint:'Roestvast staal is een legering.'}),
      keuze('Waarom roest het niet?','Er ontstaat een beschermend laagje chroomoxide.',['Er ontstaat een beschermend laagje chroomoxide.','Er zit een laagje verf op.','Chroom maakt het ijzer edel.'],{kern:true,hint:'Net als bij aluminium beschermt het oxide.'})]};
  const s=kies([['een auto in de fabriek','verf'],['een fietsketting','vet of olie'],['een schroef in een tuinhek','laagje zink (verzinken)'],['een conservenblik','laagje tin (vertinnen)']]);
  return {tag:'beschermen',ask:`Je wilt ${s[0]} beschermen tegen roest.`,big:'Welke bescherming is het meest gebruikelijk?',beeld:{modus:'corrosie',metaal:'fe',omg:'vochtig',besch:'geen',tijd:0},
    stappen:[keuze('Kies de bescherming.',s[1],BESCHERMINGEN.filter(b=>b.id!=='geen').map(b=>b.naam),{kern:true,hint:'Een ketting moet kunnen bewegen; een blik is voor voedsel; een auto moet er mooi uitzien.',na:{besch:BESCHERMINGEN.find(b=>b.naam===s[1]).id,tijd:1}}),
      keuze('Hoe werkt verven of invetten?','Het sluit het metaal af van lucht en water.',['Het sluit het metaal af van lucht en water.','Het maakt het metaal edel.','Het reageert met de roest.'],{hint:'Zonder zuurstof en water geen corrosie.'})]};
}

/* L6 productie */
function l6(){
  const v=kies(['erts','erts','hoogovenvgl','covgl','elektrolyse','blok','producten']);
  if(v==='erts'){const al=RNG()<.5;return {tag:'erts',ask:al?'In mijnen in onder andere China en Australië graaft men een rood erts op.':'Een hoogoven in IJmuiden maakt ijzer.',big:al?'Welk erts is de grondstof voor aluminium?':'Wat is de grondstof voor ijzer?',beeld:{modus:al?'aluminium':'hoogoven',stap:0},
    stappen:[keuze('Kies het erts.',al?'bauxiet':'ijzererts',['bauxiet','ijzererts','kalksteen','zand'],{kern:true,hint:'Aluminium komt uit bauxiet, ijzer uit ijzererts.'}),
      keuze('Welke stof zit in het erts?',al?'aluminiumoxide (Al₂O₃)':'ijzeroxide (Fe₂O₃)',['aluminiumoxide (Al₂O₃)','ijzeroxide (Fe₂O₃)','zuiver metaal','koolstofdioxide'],{hint:'Onedele metalen vind je niet als element, maar als verbinding.'})]};}
  if(v==='covgl')return {tag:'hoogoven',ask:'Onderin de hoogoven reageert koolstof (cokes) met zuurstof uit de hete lucht.',big:'Welke vergelijking klopt?',beeld:{modus:'hoogoven',stap:1},
    stappen:[keuze('Welk gas ontstaat?','koolstofmonoxide',['koolstofmonoxide','koolstofdioxide','waterstof','stikstof'],{hint:'Dit gas reageert daarna met het ijzeroxide.'}),
      keuze('Kies de vergelijking.',VGL.co,['C(s) + O₂(g) → CO(g)','2 C(s) + O₂(g) → CO₂(g)','C(s) + O(g) → CO(g)'],{kern:true,hint:'Tel de O-atomen: O₂ levert er twee.'})]};
  if(v==='hoogovenvgl')return {tag:'hoogoven',ask:'In de hoogoven reageert ijzeroxide met koolstofmonoxide.',big:'Welke vergelijking klopt?',beeld:{modus:'hoogoven',stap:2},
    stappen:[keuze('Welke stoffen ontstaan?','ijzer en koolstofdioxide',['ijzer en koolstofdioxide','ijzer en zuurstof','roest en koolstof','ijzer en water'],{hint:'Het CO neemt zuurstof op uit het ijzeroxide.'}),
      keuze('Kies de vergelijking.',VGL.hoogoven,['Fe₂O₃(s) + CO(g) → 2 Fe(l) + CO₂(g)','Fe₂O₃(s) + 3 CO(g) → Fe(l) + 3 CO₂(g)','Fe₂O₃(s) + 3 CO(g) → 2 Fe(l) + 3 CO(g)'],{kern:true,hint:'Tel per atoomsoort: Fe, O en C moeten links en rechts gelijk zijn.',na:{stap:3}})]};
  if(v==='elektrolyse')return {tag:'elektrolyse',ask:'Gesmolten aluminiumoxide wordt met stroom ontleed.',big:'Welke vergelijking klopt?',beeld:{modus:'aluminium',stap:3},
    stappen:[keuze('Hoe heet ontleden met stroom?','elektrolyse',['elektrolyse','thermolyse','fotolyse','oxidatie'],{hint:'Elektrische stroom levert de energie.'}),
      keuze('Kies de vergelijking.',VGL.elektrolyse,['Al₂O₃(l) → 2 Al(l) + O₂(g)','2 Al₂O₃(l) → 4 Al(l) + 3 O(g)','Al₂O₃(l) → Al(l) + O₃(g)'],{kern:true,hint:'Links 6 O-atomen: dat zijn 3 O₂.',na:{stap:4}})]};
  if(v==='producten'){const p=kies([['slak','de vervuiling die je onderin apart aftapt'],['hoogovengas','de gassen die bovenin de oven verlaten'],['ruwijzer','het vloeibare ijzer dat je onderin aftapt']]);
    return {tag:'hoogoven',ask:`In de hoogoven: ${p[1]}.`,big:'Hoe heet dat?',beeld:{modus:'hoogoven',stap:4},stappen:[keuze('Kies het begrip.',p[0],['slak','hoogovengas','ruwijzer','cokes'],{kern:true,hint:'Onderin: ruwijzer en slak. Bovenin: hoogovengas. Cokes gaat erin.'})]};}
  const s=kies([['rode modder','scheiden'],['CO₂','elektrolyse']]);
  return {tag:'blokschema',ask:'In het blokschema van de aluminiumproductie gaat bij twee blokken een stof naar buiten.',big:`Bij welk blok wordt ${s[0]} afgevoerd?`,beeld:{modus:'aluminium',stap:4},
    stappen:[keuze('Hoe lees je een blokschema?','van links naar rechts; in een blok staat een proces',['van links naar rechts; in een blok staat een proces','van rechts naar links; in een blok staat een stof','van onder naar boven; pijlen zijn processen'],{hint:'Bij de pijlen staan de stoffen, in de blokken de processen.'}),
      keuze('Kies het blok.',s[1],['scheiden','smelten','elektrolyse'],{kern:true,hint:'Eerst gaat de rode modder uit het bauxiet. Bij de elektrolyse reageert de koolstofelektrode met zuurstof.'})]};
}

/* L7 staal en recycling */
function l7(){
  const v=kies(['staal','staal','hernieuw','recycle','recycle','urban']);
  if(v==='staal'){const s=kies(STAAL);return {tag:'staal',ask:`Een staalsoort: ${s.eig}.`,big:'Welke staalsoort is dit?',beeld:{modus:'hoogoven',stap:3},
    stappen:[keuze('Wat haal je uit ruwijzer om staal te maken?','koolstof',['koolstof','ijzer','chroom','zuurstof'],{hint:'Ruwijzer bevat ongeveer 4% koolstof en is hard en breekbaar. Je blaast er zuurstof doorheen.'}),
      keuze('Kies de staalsoort.',s.naam,STAAL.map(x=>x.naam),{kern:true,hint:'Gietijzer: veel koolstof, hard en breekbaar. Constructiestaal: weinig koolstof. Rvs: met chroom en nikkel.'})]};}
  if(v==='hernieuw')return {tag:'grondstof',ask:'Kobalterts vind je vooral in Congo. De voorraden raken ooit op.',big:'Hoe noem je zo’n grondstof?',beeld:{modus:'aluminium',stap:0},
    stappen:[keuze('Kies het begrip.','niet-hernieuwbaar',['niet-hernieuwbaar','hernieuwbaar','biologisch afbreekbaar','edel'],{kern:true,hint:'Ertsen groeien niet terug.'}),
      keuze('Hoe zorg je dat zo’n materiaal niet opraakt?','Het hergebruiken in een gesloten kringloop.',['Het hergebruiken in een gesloten kringloop.','Er meer van opgraven.','Het verbranden.'],{hint:'Recycling sluit de kringloop.'})]};
  if(v==='urban')return {tag:'recycling',ask:'Oude telefoons bevatten goud, koper, kobalt en lithium.',big:'Hoe heet het terugwinnen van metalen uit afgedankte apparaten?',beeld:{modus:'aluminium',stap:0},
    stappen:[keuze('Kies het begrip.','urban mining',['urban mining','mijnbouw','elektrolyse','legeren'],{kern:true,hint:'Het recyclen van stedelijk afval.'})]};
  const s=kies([['Gebruikt aluminium omsmelten kost veel minder energie dan nieuw aluminium maken.','aluminium'],['IJzerschroot kun je mengen met ijzererts in de hoogoven.','ijzer'],['Bij het winnen van kobalt raakt drinkwater vervuild met zware metalen.','kobalt']]);
  return {tag:'recycling',ask:s[0],big:'Wat is een voordeel van metalen recyclen?',beeld:{modus:'aluminium',stap:4},
    stappen:[keuze('Kies het voordeel.','Het bespaart energie, voorkomt tekorten en milieuvervuiling.',['Het bespaart energie, voorkomt tekorten en milieuvervuiling.','Het maakt metalen edeler.','Het maakt metalen lichter.','Er is dan geen erts meer nodig voor andere metalen.'],{kern:true,hint:'Denk aan energie, voorraad en mijnbouw.'}),
      keuze('Waarom is een chipszak met een laagje aluminium lastig te recyclen?','Plastic en aluminium zijn niet van elkaar te scheiden.',['Plastic en aluminium zijn niet van elkaar te scheiden.','Aluminium kun je niet smelten.','Er zit te veel zout op.'],{hint:'De zak wordt in zijn geheel verbrand.'})]};
}

/* ---------- reacties die je met deeltjes kunt bekijken (gedeeld/reactie-animatie.js) ---------- */
export const REACTIES=[
  ...METALEN.filter(m=>m.oxide).map(m=>({id:'ox-'+m.id,naam:`${m.naam} + zuurstof → ${m.oxideNaam.replace(' (roest)','')}`,vgl:oxidatieVgl(m,{fasen:true}),groep:'Corrosie'})),
  {id:'cr',naam:'chroom + zuurstof → chroomoxide (rvs)',vgl:'4 Cr(s) + 3 O₂(g) → 2 Cr₂O₃(s)',groep:'Corrosie'},
  {id:'na-water',naam:'natrium + water → natronloog + waterstof',vgl:'2 Na(s) + 2 H₂O(l) → 2 NaOH(aq) + H₂(g)',groep:'Zeer onedel'},
  {id:'k-water',naam:'kalium + water → kaliloog + waterstof',vgl:'2 K(s) + 2 H₂O(l) → 2 KOH(aq) + H₂(g)',groep:'Zeer onedel'},
  {id:'ca-water',naam:'calcium + water → kalkwater + waterstof',vgl:'Ca(s) + 2 H₂O(l) → Ca(OH)₂(aq) + H₂(g)',groep:'Zeer onedel'},
  {id:'ba-water',naam:'barium + water → barietwater + waterstof',vgl:'Ba(s) + 2 H₂O(l) → Ba(OH)₂(aq) + H₂(g)',groep:'Zeer onedel'},
  {id:'hoog-co',naam:'hoogoven: koolstof + zuurstof → koolstofmonoxide',vgl:VGL.co,groep:'IJzer en staal'},
  {id:'hoog-fe',naam:'hoogoven: ijzeroxide + koolstofmonoxide → ijzer',vgl:VGL.hoogoven,groep:'IJzer en staal'},
  {id:'staal',naam:'staal maken: koolstof uit ruwijzer verbrandt',vgl:'C(s) + O₂(g) → CO₂(g)',groep:'IJzer en staal'},
  {id:'elektrolyse',naam:'elektrolyse van aluminiumoxide',vgl:VGL.elektrolyse,groep:'Aluminium'},
  {id:'elektrode',naam:'koolstofelektrode + zuurstof → koolstofdioxide',vgl:VGL.elektrode,groep:'Aluminium'},
];
export const reactie=id=>REACTIES.find(r=>r.id===id);
/* welke reactie hoort bij een vraag (of geen) */
function reactieBij(q){const b=q.beeld||{};
  if(q.tag==='vergelijking')return 'ox-'+b.metaal;
  if(['roesten','corrosie'].includes(q.tag))return 'ox-fe';
  if(q.tag==='aluminium')return 'ox-al';
  if(q.tag==='rvs')return 'cr';
  if(q.tag==='zeer onedel')return b.metaal+'-water';
  if(q.tag==='hoogoven')return b.stap===1?'hoog-co':'hoog-fe';
  if(q.tag==='elektrolyse'||q.tag==='blokschema')return 'elektrolyse';
  if(q.tag==='staal')return 'staal';
  return null;}
const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6,7:l7};
function maakEen(level){const id=level===8?kies([1,2,3,4,5,6,7]):level;const q=GEN[id]();q.level=id;const r=reactieBij(q);if(r&&reactie(r))q.reactie=r;return q;}
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}
