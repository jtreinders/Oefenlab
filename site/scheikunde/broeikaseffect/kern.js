/* Kern van het lab Broeikaseffect: gegevens, rekenen en de vraaggenerator.
   Geen DOM. Getest met: node --test bronnen/tests/broeikaseffect.test.mjs
   Leerstof: broeikasgassen, hoe het (versterkte) broeikaseffect ontstaat, gevolgen,
   maatregelen en de CO₂-uitstoot bij het verbranden van een brandstof berekenen. */

import {MOLECULEN} from './straling.js';

export const BROEIKASGASSEN=[
  {id:'co2',naam:'koolstofdioxide',f:'CO₂',bron:'het verbranden van fossiele brandstoffen (aardgas, aardolie, steenkool, benzine)'},
  {id:'ch4',naam:'methaan',f:'CH₄',bron:'de landbouw: verteringsprocessen, vooral bij koeien'},
  {id:'n2o',naam:'lachgas',f:'N₂O',bron:'de landbouw, onder andere door kunstmest'},
];
/* waterdamp is ook een broeikasgas, maar komt vooral uit de natuur (verdamping); de methode noemt de drie gassen hierboven */
export const WATERDAMP={id:'h2o',naam:'waterdamp',f:'H₂O',bron:'verdamping van water uit zee, meren en planten (natuurlijk)'};
export const GEEN_BROEIKASGAS=['zuurstof','stikstof','argon','waterstof'];
export const WERKING=[
  {t:'Straling van de zon',p:'De zon straalt energie naar de aarde. Die warmt het aardoppervlak op.'},
  {t:'De aarde straalt warmte uit',p:'Het warme aardoppervlak straalt warmte (infrarode straling) uit naar de ruimte.'},
  {t:'Broeikasgassen houden warmte vast',p:'Broeikasgassen in de dampkring absorberen een deel van die warmte en zenden die in alle richtingen weer uit, ook terug naar de aarde. Daardoor is het op aarde gemiddeld 15 °C. Dat is het (natuurlijke) broeikaseffect.'},
  {t:'Meer broeikasgassen',p:'Door het verbranden van fossiele brandstoffen en de landbouw komen er meer broeikasgassen in de lucht. Het CO₂-gehalte steeg van 0,028 vol.% naar ruim 0,04 vol.%.'},
  {t:'Het versterkte broeikaseffect',p:'Er wordt meer warmte vastgehouden: de temperatuur op aarde stijgt. Het deel dat door de mens komt, heet het versterkte broeikaseffect.'},
];
export const GEVOLGEN=[
  {t:'De temperatuur op aarde stijgt.',uitleg:'Meer broeikasgassen houden meer warmte vast.'},
  {t:'IJs op land en zee smelt.',uitleg:'Smeltend zee-ijs versterkt de opwarming: open water neemt meer zonlicht op dan wit ijs.'},
  {t:'De zeespiegel stijgt.',uitleg:'Warm water zet uit en smeltend landijs komt in zee.'},
  {t:'Er is vaker langdurige droogte.',uitleg:'Er valt weinig regen en er verdampt meer water door de hogere temperatuur.'},
];
export const GEEN_GEVOLG=['Er ontstaat een gat in de ozonlaag.','Het regent overal meer zure regen.','De zon gaat feller schijnen.','De aarde gaat sneller draaien.'];
export const MAATREGELEN=[
  {t:'de thermostaat een graad lager zetten',bron:'aardgas voor verwarming'},
  {t:'je huis isoleren (dubbel glas, vloer en muren)',bron:'aardgas voor verwarming'},
  {t:'verwarmen met een warmtepomp',bron:'aardgas voor verwarming'},
  {t:'minder elektriciteit verbruiken, bijvoorbeeld de wasdroger laten staan',bron:'elektriciteit uit fossiele brandstoffen'},
  {t:'minder rundvlees en kaas eten',bron:'methaan uit de veeteelt'},
  {t:'fietsen of het openbaar vervoer nemen',bron:'benzine en diesel'},
  {t:'minder vaak (ver) vliegen',bron:'kerosine'},
  {t:'stroom opwekken met wind en zon',bron:'elektriciteit uit fossiele brandstoffen'},
];
export const GEEN_MAATREGEL=['vaker met de auto naar school gaan','meer aardgas stoken','een oude koelkast blijven gebruiken','meer rundvlees eten','de verwarming hoger zetten'];

/* ---------- model voor het beeld (geen voorspelling, alleen ‘meer of minder’) ---------- */
export const CO2_NIVEAUS=[
  {id:-1,naam:'ijstijd, 20 000 jaar geleden',vol:'0,019 vol.%'},
  {id:0,naam:'rond 1750, vóór de industriële revolutie',vol:'0,028 vol.%'},
  {id:1,naam:'nu',vol:'ruim 0,04 vol.%'},
  {id:2,naam:'nog veel meer uitstoot',vol:'meer dan nu'},
];
/* 0 = geen broeikasgassen, 1 = natuurlijk, hoger = versterkt */
export function vasthouden({co2=1,ch4=true,n2o=true}={}){return Math.round((1+co2*0.45+(ch4?0.15:0)+(n2o?0.1:0))*100)/100;}
export function oordeel(v){return v<1.1?'weinig broeikasgassen: kouder':v<1.4?'zoals vroeger: natuurlijk broeikaseffect':v<1.9?'warmer dan vroeger: versterkt broeikaseffect':'nog veel warmer: sterk versterkt broeikaseffect';}

/* ---------- rekenen ---------- */
export const MASSA={C:12.0,H:1.0,O:16.0};
export const BRANDSTOFREKEN=[
  {id:'octaan',naam:'benzine (octaan)',f:'C₈H₁₈',vgl:'2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O',kb:2,kc:16,mb:114.0,dichtheid:0.70},
  {id:'methaan',naam:'aardgas (methaan)',f:'CH₄',vgl:'CH₄ + 2 O₂ → CO₂ + 2 H₂O',kb:1,kc:1,mb:16.0,dichtheid:null},
  {id:'propaan',naam:'propaan',f:'C₃H₈',vgl:'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O',kb:1,kc:3,mb:44.0,dichtheid:null},
];
export const MCO2=44.0;
/* massaverhouding brandstof : CO₂ en de massa CO₂ bij m kg brandstof */
export function verhouding(b){return {links:b.kb*b.mb,rechts:b.kc*MCO2};}
export function co2Van(b,kg){const v=verhouding(b);return Math.round(kg*v.rechts/v.links*10)/10;}
export const fmt=(x,d=1)=>String(Math.round(x*10**d)/10**d).replace('.',',');

/* ---------- random ---------- */
let RNG=Math.random;
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function mk(goed,afl,fb={}){const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na});

export const LEVELS=[
  {id:1,title:'Broeikasgassen',ex:'CO₂ · methaan · lachgas',desc:'Noem broeikasgassen en waar ze vandaan komen.'},
  {id:2,title:'Hoe het werkt',ex:'zon → aarde → warmte vastgehouden',desc:'Leg uit hoe het (versterkte) broeikaseffect ontstaat.'},
  {id:3,title:'Gevolgen',ex:'warmer · ijs smelt · zeespiegel stijgt',desc:'Noem gevolgen van het versterkte broeikaseffect.'},
  {id:4,title:'Maatregelen',ex:'isoleren · fietsen · minder rundvlees',desc:'Kies maatregelen die de uitstoot van broeikasgassen verkleinen.'},
  {id:5,title:'CO₂-uitstoot berekenen',ex:'28 kg benzine → ? kg CO₂',desc:'Reken met een massaverhouding uit hoeveel CO₂ er ontstaat.'},
  {id:6,title:'Straling en moleculen',ex:'infrarood · CO₂ trilt · N₂ laat door',desc:'Leg uit welke moleculen infrarood opnemen en wat ze daarna doen.'},
  {id:7,title:'Alles door elkaar',ex:'broeikaseffect',desc:'Vragen uit alle onderdelen.'},
];

function l1(){
  const g=kies(BROEIKASGASSEN),v=kies(['welk','bron','bron']);
  if(v==='welk')return {tag:'broeikasgas',ask:'De dampkring bevat veel verschillende gassen.',big:'Welk gas is een broeikasgas?',beeld:{modus:'model',co2:1},
    stappen:[keuze('Kies het broeikasgas.',g.naam,hussel(GEEN_BROEIKASGAS).slice(0,3),{kern:true,hint:'Drie broeikasgassen: koolstofdioxide, methaan en lachgas.'}),
      keuze('Wat doet een broeikasgas?','Het absorbeert warmte die de aarde uitstraalt.',['Het absorbeert warmte die de aarde uitstraalt.','Het houdt het zonlicht tegen.','Het maakt de ozonlaag dunner.'],{hint:'Broeikasgassen houden warmte vast.'})]};
  return {tag:'bron',ask:`${g.naam[0].toUpperCase()+g.naam.slice(1)} (${g.f}) is een broeikasgas.`,big:'Waar komt het vooral vandaan?',beeld:{modus:'model',co2:g.id==='co2'?2:1,ch4:true,n2o:true},
    stappen:[keuze('Kies de belangrijkste bron.',g.bron,BROEIKASGASSEN.map(x=>x.bron),{kern:true,hint:'CO₂: verbranden van fossiele brandstoffen. Methaan: koeien en vertering. Lachgas: landbouw en kunstmest.'})]};
}
function l2(){
  const v=kies(['volgorde','versterkt','natuurlijk','co2']);
  if(v==='volgorde'){const i=1+Math.floor(RNG()*3);
    return {tag:'hoe het werkt',ask:`Stap ${i}: ${WERKING[i-1].p}`,big:'Wat is de volgende stap?',beeld:{modus:'model',co2:1,stap:i},
      stappen:[keuze('Kies de volgende stap.',WERKING[i].t,WERKING.map(w=>w.t),{kern:true,hint:'Zon → aardoppervlak warm → aarde straalt warmte uit → broeikasgassen houden een deel vast.',na:{stap:i+1}})]};}
  if(v==='versterkt')return {tag:'versterkt',ask:'Er is een natuurlijk broeikaseffect en een versterkt broeikaseffect.',big:'Wat is het versterkte broeikaseffect?',beeld:{modus:'model',co2:2},
    stappen:[keuze('Kies de beschrijving.','De extra opwarming door broeikasgassen die de mens uitstoot.',['De extra opwarming door broeikasgassen die de mens uitstoot.','Het broeikaseffect dat er altijd al was.','Het warmer worden door een fellere zon.','Het kouder worden door minder CO₂.'],{kern:true,hint:'Versterkt = het deel dat door de mens komt.'})]};
  if(v==='natuurlijk')return {tag:'natuurlijk',ask:'Zonder broeikasgassen zou de aarde veel kouder zijn.',big:'Waarom is het broeikaseffect ook nuttig?',beeld:{modus:'model',co2:0,ch4:false,n2o:false},
    stappen:[keuze('Kies de uitleg.','Het houdt warmte vast, zodat het gemiddeld 15 °C is op aarde.',['Het houdt warmte vast, zodat het gemiddeld 15 °C is op aarde.','Het beschermt ons tegen regen.','Het maakt zuurstof.','Het zorgt voor dag en nacht.'],{kern:true,hint:'Zonder broeikaseffect zou alle warmte de ruimte in gaan.'})]};
  return {tag:'CO₂-gehalte',ask:'Op Hawaii meten ze al tientallen jaren het CO₂-gehalte van de lucht.',big:'Wat laat die meting zien?',beeld:{modus:'model',co2:1},
    stappen:[keuze('Kies het antwoord.','Het CO₂-gehalte stijgt steeds verder.',['Het CO₂-gehalte stijgt steeds verder.','Het CO₂-gehalte daalt.','Het CO₂-gehalte blijft gelijk.'],{kern:true,hint:'Van 0,028 vol.% naar ruim 0,04 vol.%.'}),
      keuze('Wat is de belangrijkste oorzaak?','het verbranden van fossiele brandstoffen',['het verbranden van fossiele brandstoffen','vulkanen','ademhaling van mensen','planten'],{hint:'Aardgas, aardolie, steenkool en benzine.'})]};
}
function l3(){
  if(RNG()<.35)return {tag:'ijs',ask:'Zee-ijs op de noordpool is wit. Als het smelt, komt er donker zeewater voor in de plaats.',big:'Wat is het gevolg?',beeld:{modus:'ijs',stap:1},
    stappen:[keuze('Kies het gevolg.','Het water neemt meer zonlicht op, dus het wordt nog warmer.',['Het water neemt meer zonlicht op, dus het wordt nog warmer.','Het water weerkaatst meer zonlicht, dus het wordt kouder.','Er verandert niets.'],{kern:true,hint:'Wit ijs weerkaatst zonlicht. Dit proces versterkt zichzelf.',na:{stap:3}})]};
  const g=kies(GEVOLGEN);
  return {tag:'gevolg',ask:'Door het versterkte broeikaseffect verandert het klimaat.',big:'Welke is een gevolg van het versterkte broeikaseffect?',beeld:{modus:g.t.includes('IJs')?'ijs':'model',co2:2,stap:2},
    stappen:[keuze('Kies het gevolg.',g.t,hussel(GEEN_GEVOLG).slice(0,3),{kern:true,hint:'Zure regen en het gat in de ozonlaag zijn andere milieuproblemen.'}),
      ...(g.t.includes('zeespiegel')?[keuze('Waarom stijgt de zeespiegel?','Warm water zet uit en landijs smelt.',['Warm water zet uit en landijs smelt.','Het regent meer.','Rivieren worden breder.'],{hint:g.uitleg})]:[])]};
}
function l4(){
  const m=kies(MAATREGELEN);
  if(RNG()<.5)return {tag:'maatregel',ask:'Je wilt zelf iets doen tegen het versterkte broeikaseffect.',big:'Welke maatregel helpt?',beeld:{modus:'model',co2:1},
    stappen:[keuze('Kies de maatregel.',m.t,hussel(GEEN_MAATREGEL).slice(0,3),{kern:true,hint:'Minder fossiele brandstoffen verbranden en minder methaan uitstoten helpt.',na:{co2:0}})]};
  return {tag:'waarom helpt het?',ask:`Maatregel: ${m.t}.`,big:'Welke uitstoot verminder je daarmee vooral?',beeld:{modus:'model',co2:1},
    stappen:[keuze('Kies de bron.',m.bron,[...new Set(MAATREGELEN.map(x=>x.bron))],{kern:true,hint:'Verwarmen: aardgas. Elektriciteit: vooral uit fossiele brandstoffen. Koeien: methaan.'})]};
}
function l5(){
  const b=kies(BRANDSTOFREKEN),kg=b.id==='octaan'?kies([28,14,35,7]):kies([10,16,22,4]),v=verhouding(b),uit=co2Van(b,kg);
  const fout=[fmt(kg*b.kc*MCO2/b.mb),fmt(kg*v.links/v.rechts),fmt(kg*MCO2/b.mb),fmt(uit+kg)].filter(x=>x!==fmt(uit));
  return {tag:'CO₂ berekenen',ask:`Je verbrandt ${kg} kg ${b.naam}: ${b.vgl}.`,big:'Hoeveel kg CO₂ ontstaat er?',beeld:{modus:'reken',b:b.id,kg,toon:false},
    stappen:[keuze('Wat is de massaverhouding brandstof : CO₂?',`${fmt(v.links,0)} : ${fmt(v.rechts,0)}`,[`${fmt(v.links,0)} : ${fmt(v.rechts,0)}`,`${fmt(b.mb,0)} : ${fmt(MCO2,0)}`,`${b.kb} : ${b.kc}`,`${fmt(v.rechts,0)} : ${fmt(v.links,0)}`],{hint:`Coëfficiënt × molecuulmassa: ${b.kb} × ${fmt(b.mb)} u en ${b.kc} × 44,0 u.`,na:{toon:1}}),
      keuze('Bereken de massa CO₂.',`${fmt(uit)} kg`,fout.map(x=>x+' kg'),{kern:true,hint:`massa CO₂ = ${kg} × ${fmt(v.rechts,0)} : ${fmt(v.links,0)}.`,na:{toon:2}})]};
}
function l6(){
  const BK=['co2','h2o','ch4','n2o'],nm=m=>`${MOLECULEN[m].naam} (${MOLECULEN[m].f})`,v=kies(['welk','welk','zichtbaar','richting','uv','n2o2','microgolf']);
  if(v==='welk'){const g=kies(BK),niet=kies(['n2','o2']);
    return {tag:'infrarood',ask:'Infrarood is de warmte die de aarde uitstraalt.',big:'Welk molecuul neemt infrarood op?',beeld:{modus:'mol',straling:'ir',mol:niet},
      stappen:[keuze('Kies het molecuul.',nm(g),[nm('n2'),nm('o2'),'argon (Ar)'],{kern:true,hint:'Moleculen van drie of meer atomen nemen infrarood op. Stikstof en zuurstof bestaan uit twee gelijke atomen.',fb:{[nm(niet)]:'Kijk naar het beeld: dit molecuul laat het infrarood door.'},na:{mol:g}}),
        keuze('Wat doet het molecuul met die energie?','Het trilt even en zendt dan een nieuw golfje infrarood uit.',['Het trilt even en zendt dan een nieuw golfje infrarood uit.','Het houdt de energie voor altijd vast.','Het valt uit elkaar.'],{hint:'Kijk naar het beeld: het molecuul gloeit even en zendt dan weer uit.'})]};}
  if(v==='zichtbaar')return {tag:'zonlicht',ask:'Zonlicht (zichtbaar licht) schijnt door de dampkring, langs koolstofdioxide en waterdamp.',big:'Wat gebeurt er met het zonlicht?',beeld:{modus:'mol',straling:'zichtbaar',mol:kies(['co2','h2o'])},
    stappen:[keuze('Kies het antwoord.','Het gaat erdoorheen, dus het komt bij het aardoppervlak.',['Het gaat erdoorheen, dus het komt bij het aardoppervlak.','Het wordt opgenomen door de broeikasgassen.','Het wordt teruggekaatst naar de zon.'],{kern:true,hint:'Broeikasgassen nemen infrarood op, geen zichtbaar licht.'})]};
  if(v==='richting')return {tag:'uitzenden',ask:'Een CO₂-molecuul heeft een golfje infrarood opgenomen.',big:'Wat gebeurt er daarna?',beeld:{modus:'mol',straling:'ir',mol:'co2'},
    stappen:[keuze('Kies wat er gebeurt.','Het zendt een nieuw golfje uit, in een willekeurige richting.',['Het zendt een nieuw golfje uit, in een willekeurige richting.','Het stuurt het golfje altijd terug naar de aarde.','Het kaatst het golfje terug, zoals een bal.','Het houdt de warmte voor altijd vast.'],{kern:true,hint:'Kijk waar de nieuwe golfjes heen gaan: steeds een andere kant op.'}),
      keuze('Hoeveel van die nieuwe golfjes gaan ongeveer terug naar de aarde?','ongeveer de helft',['ongeveer de helft','allemaal','geen enkele'],{hint:'Een willekeurige richting: even vaak omhoog als omlaag.'})]};
  if(v==='uv')return {tag:'uv en ozon',ask:'Hoog in de dampkring zit de ozonlaag. Ozon is O₃.',big:'Wat gebeurt er als uv-straling een ozonmolecuul raakt?',beeld:{modus:'mol',straling:'zichtbaar',mol:'o3'},
    stappen:[keuze('Kies het antwoord.','Het ozonmolecuul neemt de uv op en valt uit elkaar in O₂ en O.',['Het ozonmolecuul neemt de uv op en valt uit elkaar in O₂ en O.','Het ozonmolecuul gaat trillen en zendt warmte uit.','Er gebeurt niets: uv gaat erdoorheen.'],{kern:true,hint:'Uv heeft veel energie: genoeg om een binding te breken.',na:{straling:'uv'}})]};
  if(v==='n2o2')return {tag:'geen broeikasgas',ask:'De lucht bestaat voor 99 % uit stikstof en zuurstof.',big:'Waarom zijn stikstof en zuurstof geen broeikasgassen?',beeld:{modus:'mol',straling:'ir',mol:kies(['n2','o2'])},
    stappen:[keuze('Kies de uitleg.','Ze nemen geen infrarood op: de warmte gaat erdoorheen.',['Ze nemen geen infrarood op: de warmte gaat erdoorheen.','Er zit te weinig van in de lucht.','Ze nemen al het zonlicht op.','Ze zijn te zwaar om te bewegen.'],{kern:true,hint:'Kijk naar het beeld: wat doet het golfje infrarood?'})]};
  return {tag:'microgolven',ask:'In een magnetron gaan watermoleculen sneller draaien. Daardoor wordt je eten warm.',big:'Welke straling gebruikt een magnetron?',beeld:{modus:'mol',straling:'zichtbaar',mol:'h2o'},
    stappen:[keuze('Kies de straling.','microgolven',['microgolven','infrarood','zichtbaar licht','uv-straling'],{kern:true,hint:'De naam zit al in het woord magnetron (in het Engels: microwave).',na:{straling:'microgolf'}})]};
}
/* ---------- reacties die je met deeltjes kunt bekijken (gedeeld/reactie-animatie.js) ---------- */
const FASE={octaan:'(l)',methaan:'(g)',propaan:'(g)'};
export const REACTIES=[
  ...BRANDSTOFREKEN.map(b=>({id:'brand-'+b.id,naam:`${b.naam} verbranden`,vgl:b.vgl.replace(/(\d+ )?([A-Z][^ ]*)/g,(m,n,f)=>(n||'')+f+(f===b.f?FASE[b.id]:'(g)')),groep:'Fossiele brandstoffen'})),
  {id:'brand-steenkool',naam:'steenkool (koolstof) verbranden',vgl:'C(s) + O₂(g) → CO₂(g)',groep:'Fossiele brandstoffen'},
];
export const reactie=id=>REACTIES.find(r=>r.id===id);
const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6};
function maakEen(level){const id=level===7?kies([1,2,3,4,5,6]):level;const q=GEN[id]();q.level=id;
  if(q.beeld?.modus==='reken')q.reactie='brand-'+q.beeld.b;else if(q.tag==='CO₂-gehalte'||q.tag==='bron'&&q.ask.startsWith('Koolstofdioxide'))q.reactie='brand-methaan';return q;}
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}
