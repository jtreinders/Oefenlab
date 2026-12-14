/* Kern van het lab Ontleden en aantonen: gegevens en de vraaggenerator.
   Geen DOM. Getest met: node --test bronnen/tests/ontleden.test.mjs
   Leerstof: chemische reactie en reactieverschijnselen, ontleding of verbranding,
   ontleding van organische stoffen, thermolyse, fotolyse en elektrolyse, ontleedbare en
   niet-ontleedbare stoffen, dynamiet, groene waterstof, aluminium uit bauxiet,
   aantoningsreacties en verbrandingsproducten voorspellen. */

export const VERSCHIJNSELEN=['verandering van kleur','verandering van geur','verandering van smaak','warmte','rook','vlammen','licht'];
export const ENERGIE=[
  {id:'warmte',naam:'verwarmen in een reageerbuis (zonder lucht)',kort:'warmte',lyse:'thermolyse'},
  {id:'licht',naam:'belichten met fel licht',kort:'licht',lyse:'fotolyse'},
  {id:'stroom',naam:'elektrische stroom erdoor',kort:'elektrische stroom',lyse:'elektrolyse'},
  {id:'vlam',naam:'aansteken in de lucht (met zuurstof)',kort:'vlam',lyse:null},
];
/* Stoffen op de labtafel. ontleed: per energiesoort het resultaat, of niets. */
export const STOFFEN=[
  {id:'suiker',naam:'suiker',f:'C₁₂H₂₂O₁₁',org:true,fase:'s',ontleed:{warmte:{schema:'suiker(s) → koolstof(s) + water(g) + brandbare walm(g)',prod:['koolstof','water','brandbare walm'],versch:['verandering van kleur','verandering van geur','rook']}}},
  {id:'hout',naam:'hout',f:null,org:true,fase:'s',ontleed:{warmte:{schema:'hout(s) → koolstof(s) + water(l) + witte rook(g)',prod:['koolstof','water','witte rook'],versch:['verandering van kleur','verandering van geur','rook']}}},
  {id:'brood',naam:'brood',f:null,org:true,fase:'s',ontleed:{warmte:{schema:'brood(s) → koolstof(s) + water(l) + witte rook(g)',prod:['koolstof','water','witte rook'],versch:['verandering van kleur','verandering van geur','rook']}}},
  {id:'papier',naam:'papier',f:null,org:true,fase:'s',ontleed:{warmte:{schema:'papier(s) → koolstof(s) + water(l) + witte rook(g)',prod:['koolstof','water','witte rook'],versch:['verandering van kleur','verandering van geur','rook']}}},
  {id:'agcl',naam:'zilverchloride',f:'AgCl',fase:'s',ontleed:{licht:{schema:'2 AgCl(s) → 2 Ag(s) + Cl₂(g)',prod:['zilver','chloor'],versch:['verandering van kleur']}}},
  {id:'water',naam:'water',f:'H₂O',fase:'l',ontleed:{stroom:{schema:'2 H₂O(l) → 2 H₂(g) + O₂(g)',prod:['waterstof','zuurstof'],versch:[]}},niet:{warmte:'Water kookt en wordt waterdamp. Dat is een faseovergang, geen reactie.'}},
  {id:'hgo',naam:'kwikoxide',f:'HgO',fase:'s',ontleed:{warmte:{schema:'2 HgO(s) → 2 Hg(l) + O₂(g)',prod:['kwik','zuurstof'],versch:['verandering van kleur']}}},
  {id:'kclo3',naam:'kaliumchloraat',f:'KClO₃',fase:'s',ontleed:{warmte:{schema:'2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)',prod:['kaliumchloride','zuurstof'],versch:[]}}},
  {id:'nacl',naam:'natriumchloride (gesmolten)',f:'NaCl',fase:'l',ontleed:{stroom:{schema:'2 NaCl(l) → 2 Na(l) + Cl₂(g)',prod:['natrium','chloor'],versch:[]}}},
  {id:'al2o3',naam:'aluminiumoxide (gesmolten)',f:'Al₂O₃',fase:'l',ontleed:{stroom:{schema:'2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)',prod:['aluminium','zuurstof'],versch:[]}}},
  {id:'koper',naam:'koper',f:'Cu',fase:'s',element:true,ontleed:{}},
  {id:'zwavel',naam:'zwavel',f:'S',fase:'s',element:true,ontleed:{},niet:{warmte:'Zwavel smelt, maar ontleedt niet. Het is een element.'}},
  {id:'koolstof',naam:'koolstof',f:'C',fase:'s',element:true,ontleed:{}},
];
export const stof=id=>{const s=STOFFEN.find(x=>x.id===id);if(!s)throw new RangeError('Onbekende stof '+id);return s;};
const ENERGIE_ID=ENERGIE.map(e=>e.id);
/* Wat gebeurt er als je energie toevoert? */
export function probeer(stofId,energieId){
  const s=stof(stofId),e=ENERGIE.find(x=>x.id===energieId);if(!e)throw new RangeError('Onbekende energie '+energieId);
  if(energieId==='vlam'){
    if(s.org||s.id==='koolstof'||s.id==='zwavel'){const prod=s.id==='zwavel'?['zwaveldioxide']:s.id==='koolstof'?['koolstofdioxide']:['koolstofdioxide','water'];
      return {soort:'verbranding',schema:`${s.naam}(s) + zuurstof(g) → ${prod.map(p=>p+'(g)').join(' + ')}`,prod,versch:['vlammen','licht','warmte'],uitleg:`${groot(s.naam)} verbrandt: er is zuurstof bij nodig. De verbranding gaat door zolang er brandstof en zuurstof is.`};}
    return {soort:'niets',prod:[],versch:[],uitleg:`${groot(s.naam)} verbrandt niet in een gewone vlam.`};}
  const r=s.ontleed[energieId];
  if(r)return {soort:'ontleding',lyse:e.lyse,...r,uitleg:`${groot(s.naam)} ontleedt door ${e.kort}: dat is een ${e.lyse}. Uit één stof ontstaan ${r.prod.length} nieuwe stoffen.${s.org?' Stop je met verwarmen, dan stopt de ontleding.':''}`};
  const n=s.niet?.[energieId];
  return {soort:'niets',prod:[],versch:[],uitleg:n||(s.element?`${groot(s.naam)} is een element: een niet-ontleedbare stof. Er gebeurt niets.`:`Met ${e.kort} ontleedt ${s.naam} niet.`)};
}

/* ---------- aantonen ---------- */
export const GASSEN=[
  {id:'o2',naam:'zuurstof',f:'O₂'},{id:'h2',naam:'waterstof',f:'H₂'},{id:'co2',naam:'koolstofdioxide',f:'CO₂'},
  {id:'h2o',naam:'water(damp)',f:'H₂O'},{id:'n2',naam:'stikstof',f:'N₂'},{id:'lucht',naam:'lucht',f:'lucht'},
];
export const TESTEN=[
  {id:'spaander',naam:'gloeiende houtspaander',toont:'o2'},
  {id:'lucifer',naam:'brandende lucifer bij de opening',toont:'h2'},
  {id:'kalkwater',naam:'helder kalkwater',toont:'co2'},
  {id:'kopersulfaat',naam:'wit kopersulfaat',toont:'h2o'},
];
export function test(gasId,testId){
  const t=TESTEN.find(x=>x.id===testId);if(!t)throw new RangeError('Onbekende test '+testId);if(!GASSEN.some(g=>g.id===gasId))throw new RangeError('Onbekend gas '+gasId);
  const pos=t.toont===gasId;
  const tekst={spaander:pos?'De houtspaander gaat feller gloeien (of vat vlam).':gasId==='lucht'?'De houtspaander gloeit gewoon door en dooft langzaam.':'De houtspaander dooft.',
    lucifer:pos?'Je hoort een plofje: ‘plop’.':'Geen plof.',
    kalkwater:pos?'Het heldere kalkwater wordt troebel (wit).':'Het kalkwater blijft helder.',
    kopersulfaat:pos?'Het witte kopersulfaat kleurt blauw.':'Het kopersulfaat blijft wit.'}[testId];
  return {positief:pos,tekst};
}
export const AANTONEN={o2:['gloeiende houtspaander','gaat feller gloeien'],h2:['brandende lucifer','plofje (plop)'],co2:['helder kalkwater','wordt troebel'],h2o:['wit kopersulfaat','wordt blauw']};

/* ---------- verbrandingsproducten voorspellen ---------- */
export const BRANDSTOFFEN=[
  {naam:'methaan (aardgas)',f:'CH₄',id:'methaan',vgl:'CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)',el:['C','H']},{naam:'propaan',f:'C₃H₈',id:'propaan',vgl:'C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(g)',el:['C','H']},{naam:'butaan',f:'C₄H₁₀',id:'butaan',vgl:'2 C₄H₁₀(g) + 13 O₂(g) → 8 CO₂(g) + 10 H₂O(g)',el:['C','H']},
  {naam:'octaan (in benzine)',f:'C₈H₁₈',id:'octaan',vgl:'2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(g)',el:['C','H']},{naam:'ethanol (alcohol)',f:'C₂H₆O',id:'ethanol',vgl:'C₂H₆O(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(g)',el:['C','H','O']},{naam:'glucose',f:'C₆H₁₂O₆',id:'glucose',vgl:'C₆H₁₂O₆(s) + 6 O₂(g) → 6 CO₂(g) + 6 H₂O(g)',el:['C','H','O']},
  {naam:'waterstof',f:'H₂',id:'waterstof',vgl:'2 H₂(g) + O₂(g) → 2 H₂O(g)',el:['H']},{naam:'koolstof',f:'C',id:'koolstof',vgl:'C(s) + O₂(g) → CO₂(g)',el:['C']},{naam:'zwavel',f:'S',id:'zwavel',vgl:'S(s) + O₂(g) → SO₂(g)',el:['S']},{naam:'waterstofsulfide',f:'H₂S',id:'h2s',vgl:'2 H₂S(g) + 3 O₂(g) → 2 H₂O(g) + 2 SO₂(g)',el:['H','S']},
  {naam:'koolstofdisulfide',f:'CS₂',id:'cs2',vgl:'CS₂(l) + 3 O₂(g) → CO₂(g) + 2 SO₂(g)',el:['C','S']},
];
export const OXIDE={C:'koolstofdioxide',H:'water',S:'zwaveldioxide'};
export const OXIDEF={C:'CO₂',H:'H₂O',S:'SO₂'};
export const productenVan=b=>b.el.filter(e=>OXIDE[e]).map(e=>OXIDE[e]);

/* ---------- ontleedbaar of niet ---------- */
export const ELEMENTEN=[['C','koolstof'],['S','zwavel'],['Co','kobalt'],['Li','lithium'],['Fe','ijzer'],['Cu','koper'],['O₂','zuurstof'],['H₂','waterstof'],['N₂','stikstof'],['Cl₂','chloor'],['Na','natrium'],['Hg','kwik'],['Al','aluminium']];
export const VERBINDINGEN=[['CO','koolstofmonoxide'],['CO₂','koolstofdioxide'],['NaCl','natriumchloride'],['H₂O','water'],['KClO₃','kaliumchloraat'],['Al₂O₃','aluminiumoxide'],['AgCl','zilverchloride'],['CH₄','methaan'],['NH₃','ammoniak'],['HgO','kwikoxide']];
/* aantal atoomsoorten in een formule */
export const atoomsoorten=f=>new Set([...f.replace(/[₀-₉]/g,'').matchAll(/[A-Z][a-z]?/g)].map(m=>m[0])).size;

/* ---------- toepassingen ---------- */
export const NITRO={f:'C₃H₅N₃O₉',vgl:'4 C₃H₅N₃O₉(l) → 12 CO₂(g) + 10 H₂O(g) + 6 N₂(g) + O₂(g)'};
export const ALU_STAPPEN=['bauxiet','scheiden (rode modder eruit)','aluminiumoxide','smelten','elektrolyse','aluminium'];

/* ---------- random ---------- */
let RNG=Math.random;
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function mk(goed,afl,fb={}){const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na});
const groot=s=>s[0].toUpperCase()+s.slice(1);

export const LEVELS=[
  {id:1,title:'Reactie en reactieverschijnselen',ex:'kleur · geur · smaak · warmte · rook · vlammen · licht',desc:'Herken een chemische reactie en benoem reactieverschijnselen.'},
  {id:2,title:'Ontleding of verbranding',ex:'organische stof(s) → koolstof(s) + water(l) + witte rook(g)',desc:'Is het een ontleding of een verbranding? Ontleed organische stoffen.'},
  {id:3,title:'Thermolyse, fotolyse, elektrolyse',ex:'warmte · licht · stroom',desc:'Welke soort energie ontleedt de stof?'},
  {id:4,title:'Ontleedbaar of niet',ex:'Co of CO?',desc:'Verdeel zuivere stoffen in ontleedbare en niet-ontleedbare stoffen.'},
  {id:5,title:'Toepassingen van ontleden',ex:'dynamiet · groene waterstof · aluminium',desc:'Nitroglycerine, waterstof maken en aluminium uit bauxiet.'},
  {id:6,title:'Stoffen aantonen',ex:'houtspaander · plop · kalkwater · kopersulfaat',desc:'Toon zuurstof, waterstof, koolstofdioxide en water aan.'},
  {id:7,title:'Verbrandingsproducten voorspellen',ex:'CH₄ → CO₂ en H₂O',desc:'Voorspel uit de formule van een brandstof welke stoffen ontstaan.'},
  {id:8,title:'Alles door elkaar',ex:'ontleden en aantonen',desc:'Vragen uit alle onderdelen.'},
];

/* L1 reactie en verschijnselen */
function l1(){
  const v=kies(['reactie','reactie','versch','versch','geen']);
  if(v==='reactie'){const s=stof(kies(['hout','brood','papier']));
    return {tag:'chemische reactie',ask:`Je verhit ${s.naam} in een reageerbuis. Er blijft een zwarte stof over en je ziet condens.`,big:'Wat is er gebeurd?',beeld:{modus:'labtafel',stof:s.id,energie:'warmte',klaar:false},
      stappen:[keuze('Kies de beschrijving.','De beginstof verdwijnt en er ontstaan nieuwe stoffen.',['De beginstof verdwijnt en er ontstaan nieuwe stoffen.','De stof smelt en wordt later weer vast.','De stof lost op in water.','Er verandert niets aan de stof.'],{kern:true,hint:'Bij een chemische reactie ontstaan stoffen met andere eigenschappen.',na:{klaar:true}}),
        keuze('Welke stoffen zijn ontstaan?','koolstof, water, witte rook',['koolstofdioxide en water','alleen water','koolstof en zuurstof'],{hint:'Zwart = koolstof. Condens = water.'})]};}
  if(v==='geen'){const g=kies([['IJs smelt in de zon.','Het is een faseovergang: ijs en water zijn dezelfde stof.'],['Suiker lost op in thee.','Bij oplossen ontstaat geen nieuwe stof.'],['Water kookt in een pan.','Waterdamp is nog steeds water.']]);
    return {tag:'reactie of niet',ask:g[0],big:'Is dit een chemische reactie?',beeld:{modus:'labtafel',stof:'water',energie:'warmte',klaar:true},
      stappen:[keuze('Kies het antwoord.','Nee, er ontstaat geen nieuwe stof.',['Nee, er ontstaat geen nieuwe stof.','Ja, er ontstaat een nieuwe stof.','Ja, want er is warmte nodig.'],{kern:true,hint:g[1]})]};}
  const goed=kies(VERSCHIJNSELEN),fout=['de stof wordt zwaarder','het volume blijft gelijk','de stof lost op','de stof smelt'];
  return {tag:'reactieverschijnsel',ask:'Je ziet en ruikt van alles als eten aanbrandt of hout verbrandt.',big:'Welke is een reactieverschijnsel?',beeld:{modus:'labtafel',stof:'hout',energie:'vlam',klaar:true},
    stappen:[keuze('Kies het reactieverschijnsel.',goed,hussel(fout).slice(0,3),{kern:true,hint:'Er zijn zeven: kleur, geur, smaak, warmte, rook, vlammen en licht.'}),
      keuze('Hoeveel reactieverschijnselen ken je uit de lijst?','zeven',['zeven','drie','vijf','tien'],{hint:'Kleur, geur, smaak, warmte, rook, vlammen, licht.'})]};
}

/* L2 ontleding of verbranding */
function l2(){
  const v=kies(['schema','schema','zuurstof','org','stopt']);
  if(v==='schema'){const sch=kies([['papier(s) → koolstof(s) + water(l) + witte rook(g)','ontleding'],['methaan(g) + zuurstof(g) → koolstofdioxide(g) + water(g)','verbranding'],['hout(s) + zuurstof(g) → verbrandingsproducten','verbranding'],['2 HgO(s) → 2 Hg(l) + O₂(g)','ontleding'],['zwavel(s) + zuurstof(g) → zwaveldioxide(g)','verbranding'],['suiker(s) → koolstof(s) + water(g) + brandbare walm(g)','ontleding']]);
    return {tag:'ontleding of verbranding',ask:`Reactieschema: ${sch[0]}`,big:'Is dit een ontleding of een verbranding?',beeld:{modus:'labtafel',stof:sch[1]==='ontleding'?'papier':'hout',energie:sch[1]==='ontleding'?'warmte':'vlam',klaar:true},
      stappen:[keuze('Staat er zuurstof voor de pijl?',sch[1]==='verbranding'?'ja':'nee',['ja','nee'],{hint:'Kijk alleen naar de beginstoffen, links van de pijl.'}),
        keuze('Kies het soort reactie.',sch[1],['ontleding','verbranding'],{kern:true,hint:'Ontleding: één beginstof → twee of meer producten. Verbranding: brandstof + zuurstof.'})]};}
  if(v==='zuurstof')return {tag:'verbranding',ask:'Een kaars onder een glazen pot dooft na een tijdje.',big:'Welke stof is nodig voor elke verbranding?',beeld:{modus:'labtafel',stof:'hout',energie:'vlam',klaar:true},
    stappen:[keuze('Kies de stof.','zuurstof',['zuurstof','stikstof','koolstofdioxide','waterstof'],{kern:true,hint:'Bij een ontleding is die stof niet nodig, bij een verbranding wel.'})]};
  if(v==='stopt')return {tag:'ontleding',ask:'Je verhit hout in een reageerbuis. Halverwege haal je de brander weg.',big:'Wat gebeurt er met de ontleding?',beeld:{modus:'labtafel',stof:'hout',energie:'warmte',klaar:true},
    stappen:[keuze('Kies het antwoord.','De ontleding stopt.',['De ontleding stopt.','De ontleding gaat vanzelf door.','Het hout gaat branden.'],{kern:true,hint:'Een ontleding houd je op gang door te blijven verhitten. Een verbranding gaat vanzelf door.'})]};
  const s=stof(kies(['papier','brood','hout']));
  return {tag:'organische stof',ask:`${groot(s.naam)} is een organische stof.`,big:`Welk reactieschema hoort bij het ontleden van ${s.naam}?`,beeld:{modus:'labtafel',stof:s.id,energie:'warmte',klaar:false},
    stappen:[keuze('Kies het reactieschema.',s.ontleed.warmte.schema,[`${s.naam}(s) + zuurstof(g) → koolstofdioxide(g) + water(g)`,`${s.naam}(s) → koolstof(s) + zuurstof(g)`,`${s.naam}(s) → koolstofdioxide(g) + water(l)`],{kern:true,hint:'Organische stof(s) → koolstof(s) + water(l) + witte rook(g). Er staat geen zuurstof voor de pijl.',na:{klaar:true}}),
      keuze('Hoe kun je nagaan of een stof organisch is?','Verhit hem: er ontstaan koolstof, water en witte rook.',['Verhit hem: er ontstaan koolstof, water en witte rook.','Kijk of hij oplost in water.','Kijk of hij stroom geleidt.'],{hint:'Bij elke organische stof ontstaan bij ontleden dezelfde stoffen.'})]};
}

/* L3 soorten ontleding */
function l3(){
  const kandidaten=STOFFEN.filter(s=>Object.keys(s.ontleed).length&&!s.org||s.id==='suiker');
  const s=kies(kandidaten),eid=Object.keys(s.ontleed)[0],e=ENERGIE.find(x=>x.id===eid);
  if(RNG()<.35){const L=kies(ENERGIE.filter(x=>x.lyse));
    return {tag:L.lyse,ask:`Bij een ${L.lyse} ontleedt een stof.`,big:'Welke soort energie wordt dan gebruikt?',beeld:{modus:'labtafel',stof:L.id==='licht'?'agcl':L.id==='stroom'?'water':'suiker',energie:L.id,klaar:false,verberg:true},
      stappen:[keuze('Kies de energie.',L.kort,['warmte','licht','elektrische stroom','geluid'],{kern:true,hint:'thermo = warmte, foto = licht, elektro = elektrische stroom.',na:{klaar:true,verberg:false}})]};}
  return {tag:'soort ontleding',ask:`${groot(s.naam)} ontleedt: ${s.ontleed[eid].schema}`,big:'Welke soort ontleding is dit?',beeld:{modus:'labtafel',stof:s.id,energie:eid,klaar:false,verberg:true},
    stappen:[keuze('Welke energie zorgt voor deze ontleding?',e.kort,['warmte','licht','elektrische stroom'],{hint:s.id==='agcl'?'Zilverchloride op fotopapier wordt donker in het licht.':s.id==='water'||s.fase==='l'?'Gesmolten stoffen en water ontleed je met het toestel van Hofmann of met elektroden.':'Je verhit de stof met een brander.',na:{verberg:false}}),
      keuze('Kies de naam.',e.lyse,['thermolyse','fotolyse','elektrolyse'],{kern:true,hint:'warmte → thermolyse, licht → fotolyse, stroom → elektrolyse.',na:{klaar:true}})]};
}

/* L4 ontleedbaar of niet */
function l4(){
  const v=kies(['formule','formule','naam','begrip']);
  if(v==='begrip'){const r=RNG()<.5;
    return {tag:'ontleedbaar',ask:r?'Een stof die je niet verder kunt ontleden.':'Een stof die je wel kunt ontleden.',big:'Welke groep stoffen is dit?',beeld:{modus:'labtafel',stof:r?'zwavel':'water',energie:r?'warmte':'stroom',klaar:true},
      stappen:[keuze('Kies de groep.',r?'elementen':'verbindingen',['elementen','verbindingen','mengsels','oplossingen'],{kern:true,hint:'Alle elementen zijn niet-ontleedbaar. Alle verbindingen zijn ontleedbaar.'})]};}
  const isEl=RNG()<.5,[f,naam]=kies(isEl?ELEMENTEN:VERBINDINGEN),n=atoomsoorten(f);
  const opgave=v==='naam'?naam:f;
  return {tag:'ontleedbaar of niet',ask:v==='naam'?`De stof ${naam}.`:`De stof met formule ${f}.`,big:'Is deze stof ontleedbaar of niet-ontleedbaar?',beeld:{modus:'formule',f,naam,toon:false},
    stappen:[keuze('Hoeveel atoomsoorten zitten erin?',String(n),['1','2','3'],{hint:v==='naam'?`De formule van ${naam} is ${f}. Elke hoofdletter is een nieuwe atoomsoort.`:'Elke hoofdletter is een nieuwe atoomsoort. Co (kobalt) is één atoomsoort, CO is er twee.',na:{toon:true}}),
      keuze(`Is ${opgave} ontleedbaar?`,isEl?'niet-ontleedbaar (element)':'ontleedbaar (verbinding)',['niet-ontleedbaar (element)','ontleedbaar (verbinding)'],{kern:true,hint:'Eén atoomsoort = element = niet-ontleedbaar.'})]};
}

/* L5 toepassingen */
function l5(){
  const v=kies(['nitro','kracht','nobel','waterstof','waterstof','alu','alu']);
  if(v==='nitro')return {tag:'dynamiet',ask:'Alfred Nobel vond dynamiet uit.',big:'Wat is de werkzame stof in dynamiet?',beeld:{modus:'toepassing',wat:'dynamiet',stap:0},
    stappen:[keuze('Kies de stof.','nitroglycerine',['nitroglycerine','buskruit','waterstof','aluminium'],{kern:true,hint:'Formule C₃H₅N₃O₉: een groot molecuul dat makkelijk uiteenvalt.'}),
      keuze('Welke soort reactie is de ontploffing?','een ontledingsreactie',['een ontledingsreactie','een verbranding met zuurstof uit de lucht','een faseovergang'],{hint:'Eén beginstof valt uiteen in meerdere producten.',na:{stap:1}})]};
  if(v==='kracht')return {tag:'dynamiet',ask:NITRO.vgl,big:'Waarom heeft nitroglycerine zo’n grote explosieve kracht?',beeld:{modus:'toepassing',wat:'dynamiet',stap:0},
    stappen:[keuze('Kies de uitleg.','Uit een beetje vloeistof ontstaat heel snel veel gas, met een veel groter volume.',['Uit een beetje vloeistof ontstaat heel snel veel gas, met een veel groter volume.','Er ontstaat veel vaste stof.','Er is veel zuurstof uit de lucht voor nodig.','Nitroglycerine is zwaar.'],{kern:true,hint:'Kijk naar de toestandsaanduidingen van de producten: allemaal (g).',na:{stap:1}})]};
  if(v==='nobel')return {tag:'dynamiet',ask:'Zuivere nitroglycerine ontplofte al door schokken tijdens het vervoer.',big:'Wat deed Nobel om dat te voorkomen?',beeld:{modus:'toepassing',wat:'dynamiet',stap:2},
    stappen:[keuze('Kies het antwoord.','Hij liet de nitroglycerine opzuigen door een stof met veel kleine gaatjes.',['Hij liet de nitroglycerine opzuigen door een stof met veel kleine gaatjes.','Hij verbrandde de nitroglycerine eerst.','Hij loste de nitroglycerine op in water.','Hij maakte de nitroglycerine vast door te koelen.'],{kern:true,hint:'Dat mengsel noemde hij dynamiet; het was veiliger te vervoeren.'})]};
  if(v==='waterstof'){const r=kies(['hoe','groen','nadeel']);
    if(r==='hoe')return {tag:'waterstof',ask:'Waterstof kan een brandstof van de toekomst zijn.',big:'Hoe maak je waterstof uit water?',beeld:{modus:'toepassing',wat:'waterstof',stap:1},
      stappen:[keuze('Kies het proces.','elektrolyse van water',['elektrolyse van water','verbranding van water','fotolyse van zilverchloride','thermolyse van suiker'],{kern:true,hint:'Je leidt elektrische stroom door water.'}),
        keuze('Kies de vergelijking.','2 H₂O(l) → 2 H₂(g) + O₂(g)',['2 H₂O(l) → 2 H₂(g) + O₂(g)','H₂O(l) → H₂(g) + O₂(g)','2 H₂O(l) → H₂(g) + 2 O₂(g)'],{hint:'Tel de H- en O-atomen links en rechts.'})]};
    if(r==='groen')return {tag:'groene waterstof',ask:'Een fabriek op een oud boorplatform op zee maakt waterstof met stroom van windturbines.',big:'Waarom heet dit ‘groene waterstof’?',beeld:{modus:'toepassing',wat:'waterstof',stap:2},
      stappen:[keuze('Kies de uitleg.','De elektrische energie is duurzaam opgewekt.',['De elektrische energie is duurzaam opgewekt.','De waterstof is groen van kleur.','Er komt koolstofdioxide bij vrij.','Er is geen energie voor nodig.'],{kern:true,hint:'Wind en zon raken niet op en geven geen CO₂-uitstoot.'})]};
    return {tag:'waterstof',ask:'Bij het verbranden van waterstof ontstaat alleen waterdamp.',big:'Wat is het nadeel van waterstof maken met elektrolyse?',beeld:{modus:'toepassing',wat:'waterstof',stap:1},
      stappen:[keuze('Kies het nadeel.','Er is veel elektrische energie voor nodig.',['Er is veel elektrische energie voor nodig.','Er is weinig water op aarde.','Er ontstaat koolstofdioxide.','Het proces is heel ingewikkeld.'],{kern:true,hint:'Het voordeel is dat water in overvloed aanwezig is.'})]};}
  const i=1+Math.floor(RNG()*(ALU_STAPPEN.length-2));
  return {tag:'aluminium',ask:`Aluminium maken: ${ALU_STAPPEN.map((s,k)=>k===i?'…':s).join(' → ')}`,big:'Welke stap ontbreekt?',beeld:{modus:'toepassing',wat:'aluminium',stap:i},
    stappen:[keuze('Kies de ontbrekende stap.',ALU_STAPPEN[i],ALU_STAPPEN.filter((_,k)=>k>0&&k<ALU_STAPPEN.length-1),{kern:true,hint:'Eerst de rode modder uit het bauxiet, dan smelten, dan ontleden met stroom.',na:{stap:ALU_STAPPEN.length-1}}),
      keuze('Welke vergelijking hoort bij de elektrolyse?','2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)',['2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)','Al₂O₃(l) → 2 Al(l) + O₃(g)','2 Al₂O₃(l) → 2 Al(l) + 3 O₂(g)'],{hint:'Links 4 Al en 6 O.'})]};
}

/* L6 aantonen */
function l6(){
  const g=kies(['o2','h2','co2','h2o']),G=GASSEN.find(x=>x.id===g),[reag,res]=AANTONEN[g],tst=TESTEN.find(t=>t.toont===g);
  if(RNG()<.5)return {tag:'aantonen',ask:`Je wilt weten of er ${G.naam} in een buis zit.`,big:'Hoe toon je dat aan?',beeld:{modus:'aantonen',gas:g,test:tst.id,klaar:false,verberg:true},
    stappen:[keuze('Kies het reagens of de test.',reag,Object.values(AANTONEN).map(x=>x[0]),{kern:true,hint:'Zuurstof: gloeiende houtspaander. Waterstof: plop. Koolstofdioxide: kalkwater. Water: wit kopersulfaat.',na:{verberg:false}}),
      keuze('Wat zie of hoor je als de stof er is?',res,Object.values(AANTONEN).map(x=>x[1]),{hint:'Bij een positieve test zie of hoor je iets duidelijks.',na:{klaar:true}})]};
  return {tag:'aantonen',ask:`Je test een onbekend gas: de ${tst.naam} geeft dit resultaat: ${res}.`,big:'Welke stof heb je aangetoond?',beeld:{modus:'aantonen',gas:g,test:tst.id,klaar:true},
    stappen:[keuze('Kies de stof.',G.naam,['zuurstof','waterstof','koolstofdioxide','water(damp)'],{kern:true,hint:'Zuurstof: feller gloeien. Waterstof: plop. Koolstofdioxide: troebel kalkwater. Water: blauw kopersulfaat.'}),
      ...(g==='co2'||g==='h2o'?[keuze('Waarom heet dit een reagens?','Het reageert alleen met die ene stof.',['Het reageert alleen met die ene stof.','Het reageert met alle stoffen.','Het is altijd wit.'],{hint:'Een reagens is specifiek.'})]:[])]};
}

/* L7 verbrandingsproducten */
function l7(){
  const b=kies(BRANDSTOFFEN),prod=productenVan(b),goed=prod.join(' en ');
  const alles=['koolstofdioxide en water','water','koolstofdioxide','zwaveldioxide','water en zwaveldioxide','koolstofdioxide en zwaveldioxide','koolstofdioxide, water en zuurstof'];
  return {tag:'verbrandingsproducten',ask:`Je verbrandt ${b.naam}, ${b.f}, volledig.`,big:'Welke verbrandingsproducten ontstaan?',beeld:{modus:'formule',f:b.f,naam:b.naam,toon:true},
    stappen:[keuze('Welke atoomsoorten zitten in de brandstof?',b.el.join(', '),[...new Set(['C, H','C, H, O','H','C','S','H, S','C, S',b.el.join(', ')])],{hint:'Lees de hoofdletters in de formule. O in de brandstof geeft geen nieuw product.'}),
      keuze('Kies de verbrandingsproducten.',goed,alles,{kern:true,hint:'C → koolstofdioxide (CO₂), H → water (H₂O), S → zwaveldioxide (SO₂).'})]};
}

/* ---------- reacties die je met deeltjes kunt bekijken (gedeeld/reactie-animatie.js) ---------- */
export const REACTIES=[
  {id:'ontl-suiker',naam:'suiker ontleden (vereenvoudigd)',vgl:'C₁₂H₂₂O₁₁(s) → 12 C(s) + 11 H₂O(g)',groep:'Ontleden met warmte',model:'De brandbare walm is weggelaten.'},
  {id:'ontl-hout',naam:'hout, brood of papier ontleden (model: cellulose)',vgl:'C₆H₁₀O₅(s) → 6 C(s) + 5 H₂O(g)',groep:'Ontleden met warmte',model:'Hout, brood en papier zijn mengsels; het model gebruikt één bouwsteen van cellulose. De witte rook is weggelaten.'},
  {id:'ontl-hgo',naam:'kwikoxide ontleden',vgl:'2 HgO(s) → 2 Hg(l) + O₂(g)',groep:'Ontleden met warmte'},
  {id:'ontl-kclo3',naam:'kaliumchloraat ontleden',vgl:'2 KClO₃(s) → 2 KCl(s) + 3 O₂(g)',groep:'Ontleden met warmte'},
  {id:'ontl-agcl',naam:'zilverchloride ontleden (fotolyse)',vgl:'2 AgCl(s) → 2 Ag(s) + Cl₂(g)',groep:'Ontleden met licht'},
  {id:'ontl-water',naam:'water ontleden (elektrolyse)',vgl:'2 H₂O(l) → 2 H₂(g) + O₂(g)',groep:'Ontleden met stroom'},
  {id:'ontl-nacl',naam:'gesmolten natriumchloride ontleden',vgl:'2 NaCl(l) → 2 Na(l) + Cl₂(g)',groep:'Ontleden met stroom'},
  {id:'ontl-al2o3',naam:'gesmolten aluminiumoxide ontleden',vgl:'2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)',groep:'Ontleden met stroom'},
  {id:'nitro',naam:'nitroglycerine ontleedt (ontploffing)',vgl:NITRO.vgl,groep:'Toepassingen'},
  {id:'verbr-suiker',naam:'suiker verbranden',vgl:'C₁₂H₂₂O₁₁(s) + 12 O₂(g) → 12 CO₂(g) + 11 H₂O(g)',groep:'Verbranden'},
  {id:'verbr-hout',naam:'hout verbranden (model: cellulose)',vgl:'C₆H₁₀O₅(s) + 6 O₂(g) → 6 CO₂(g) + 5 H₂O(g)',groep:'Verbranden',model:'Hout is een mengsel; het model gebruikt één bouwsteen van cellulose.'},
  ...BRANDSTOFFEN.map(b=>({id:'brand-'+b.id,naam:`${b.naam} verbranden`,vgl:b.vgl,groep:'Verbranden'})),
  {id:'aant-o2',naam:'zuurstof aantonen: de gloeiende houtspaander (koolstof) verbrandt feller',vgl:'C(s) + O₂(g) → CO₂(g)',groep:'Aantonen'},
  {id:'aant-co2',naam:'koolstofdioxide aantonen: kalkwater wordt troebel',vgl:'CO₂(g) + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l)',groep:'Aantonen',model:'Kalkwater is een oplossing van calciumhydroxide; het witte troebel is calciumcarbonaat.'},
  {id:'aant-h2o',naam:'water aantonen: wit kopersulfaat wordt blauw',vgl:'CuSO₄(s) + 5 H₂O(l) → CuSO₄·5H₂O(s)',groep:'Aantonen',model:'Blauw kopersulfaat bevat kristalwater.'},
];
export const reactie=id=>REACTIES.find(r=>r.id===id);
/* welke reactie hoort bij een labtafelproef */
export function reactieVanProef(stofId,energieId){const s=stof(stofId),r=probeer(stofId,energieId);
  if(r.soort==='verbranding')return s.id==='suiker'?'verbr-suiker':s.org?'verbr-hout':'brand-'+s.id;
  if(r.soort==='ontleding')return s.org&&s.id!=='suiker'?'ontl-hout':'ontl-'+s.id;return null;}
function reactieBij(q){const b=q.beeld||{},a=q.ask||'';
  if(q.level===2&&q.tag==='ontleding of verbranding'){if(a.includes('methaan'))return 'brand-methaan';if(a.includes('zwavel(s)'))return 'brand-zwavel';if(a.includes('HgO'))return 'ontl-hgo';if(a.includes('suiker'))return 'ontl-suiker';if(a.includes('hout(s) + zuurstof'))return 'verbr-hout';return 'ontl-hout';}
  if(b.modus==='labtafel'&&b.stof&&b.energie)return reactieVanProef(b.stof,b.energie);
  if(b.modus==='toepassing')return b.wat==='dynamiet'?'nitro':b.wat==='waterstof'?'ontl-water':'ontl-al2o3';
  if(b.modus==='aantonen')return {o2:'aant-o2',h2:'brand-waterstof',co2:'aant-co2',h2o:'aant-h2o'}[b.gas]||null;
  if(q.tag==='verbrandingsproducten'){const br=BRANDSTOFFEN.find(x=>x.f===b.f);return br?'brand-'+br.id:null;}
  return null;}
const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6,7:l7};
function maakEen(level){const id=level===8?kies([1,2,3,4,5,6,7]):level;const q=GEN[id]();q.level=id;const r=reactieBij(q);if(r&&reactie(r))q.reactie=r;return q;}
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}
export {ENERGIE_ID};
