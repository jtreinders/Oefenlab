/* =====================================================================
   Zuren-en-basenlab – kern: stoffen, reacties, pH-model en vraaggenerators.
   Geen DOM. Getest met node --test bronnen/tests/zuren-basen.test.mjs.
   Inhoud volgt de leerdoelen van NaSk2 4 vmbo-TL, hoofdstuk Zuren en basen.
   ===================================================================== */
import {kleurNaam,vindIndicator,soortBijPH} from '../../gedeeld/indicatoren.js';

/* ---------- oplossingen ---------- */
// deeltjes: aantallen in het vat (model). actief: het deeltje dat de pH bepaalt.
// zwak: de pH verandert maar half zo snel bij verdunnen (azijn, ammonia, soda).
export const STOFFEN=[
  {id:'zoutzuur',naam:'zoutzuur',uit:'oplossing van waterstofchloride',soort:'zuur',pH:1,notatie:'H⁺(aq) + Cl⁻(aq)',deeltjes:{h:6,cl:6},geleidt:true,actief:'h'},
  {id:'salpeterzuur',naam:'salpeterzuuroplossing',uit:'oplossing van salpeterzuur',soort:'zuur',pH:1,notatie:'H⁺(aq) + NO₃⁻(aq)',deeltjes:{h:6,no3:6},geleidt:true,actief:'h'},
  {id:'zwavelzuur',naam:'verdund zwavelzuur',uit:'oplossing van zwavelzuur',soort:'zuur',pH:1,notatie:'2 H⁺(aq) + SO₄²⁻(aq)',deeltjes:{h:6,so4:3},geleidt:true,actief:'h'},
  {id:'azijn',naam:'schoonmaakazijn',uit:'oplossing van azijnzuur',soort:'zuur',pH:2.5,notatie:'H⁺(aq) + Ac⁻(aq)',deeltjes:{h:4,ac:4},geleidt:true,actief:'h',zwak:true},
  {id:'citroensap',naam:'citroensap',uit:'bevat citroenzuur',soort:'zuur',pH:2.4,notatie:null,deeltjes:{h:4,z:4},geleidt:true,actief:'h',zwak:true},
  {id:'cola',naam:'cola',uit:'bevat fosforzuur en koolzuur',soort:'zuur',pH:2.6,notatie:null,deeltjes:{h:3,z:3,suiker:2},geleidt:true,actief:'h',zwak:true},
  {id:'water',naam:'gedestilleerd water',uit:'zuiver water',soort:'neutraal',pH:7,notatie:'H₂O(l)',deeltjes:{},geleidt:false},
  {id:'suikerwater',naam:'suikeroplossing',uit:'suiker opgelost in water',soort:'neutraal',pH:7,notatie:'C₁₂H₂₂O₁₁(aq)',deeltjes:{suiker:5},geleidt:false},
  {id:'zoutoplossing',naam:'keukenzoutoplossing',uit:'oplossing van natriumchloride',soort:'neutraal',pH:7,notatie:'Na⁺(aq) + Cl⁻(aq)',deeltjes:{na:5,cl:5},geleidt:true},
  {id:'soda',naam:'sodaoplossing',uit:'oplossing van natriumcarbonaat',soort:'base',pH:11.5,notatie:'2 Na⁺(aq) + CO₃²⁻(aq)',deeltjes:{na:6,co3:3},geleidt:true,actief:'co3',zwak:true},
  {id:'ammonia',naam:'ammonia',uit:'oplossing van het gas ammoniak',soort:'base',pH:11,notatie:'NH₃(aq)',deeltjes:{nh3:6},geleidt:true,actief:'nh3',zwak:true},
  {id:'kalkwater',naam:'kalkwater',uit:'oplossing van calciumhydroxide',soort:'base',pH:12.4,notatie:'Ca²⁺(aq) + 2 OH⁻(aq)',deeltjes:{ca:3,oh:6},geleidt:true,actief:'oh'},
  {id:'natronloog',naam:'natronloog',uit:'oplossing van natriumhydroxide',soort:'base',pH:13,notatie:'Na⁺(aq) + OH⁻(aq)',deeltjes:{na:6,oh:6},geleidt:true,actief:'oh'},
];
export const stof=id=>{const s=STOFFEN.find(x=>x.id===id);if(!s)throw new RangeError('Onbekende stof '+id);return s;};
export const ZUREN=STOFFEN.filter(s=>s.soort==='zuur'),BASEN=STOFFEN.filter(s=>s.soort==='base');

/* ---------- de vier zuren en vier basen die je moet kennen ---------- */
export const ZUURLIJST=[
  {naam:'azijnzuur',f:'HAc',fl:'HAc(l)',in:'azijn',rest:'Ac⁻',restnaam:'acetaat-ion',nh:1,opl:'HAc(l) → H⁺(aq) + Ac⁻(aq)'},
  {naam:'salpeterzuur',f:'HNO₃',fl:'HNO₃(l)',in:'zure regen',rest:'NO₃⁻',restnaam:'nitraat-ion',nh:1,opl:'HNO₃(l) → H⁺(aq) + NO₃⁻(aq)'},
  {naam:'waterstofchloride',f:'HCl',fl:'HCl(g)',in:'maagsap',rest:'Cl⁻',restnaam:'chloride-ion',nh:1,opl:'HCl(g) → H⁺(aq) + Cl⁻(aq)'},
  {naam:'zwavelzuur',f:'H₂SO₄',fl:'H₂SO₄(l)',in:'accuzuur',rest:'SO₄²⁻',restnaam:'sulfaat-ion',nh:2,opl:'H₂SO₄(l) → 2 H⁺(aq) + SO₄²⁻(aq)'},
];
export const BASELIJST=[
  {naam:'hydroxide-ion',f:'OH⁻',in:'gootsteenontstopper (natriumhydroxide)',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)'},
  {naam:'oxide-ion',f:'O²⁻',in:'ongebluste kalk (calciumoxide) en ijzerroest',reactie:'2 H⁺(aq) + O²⁻ → H₂O(l)'},
  {naam:'carbonaat-ion',f:'CO₃²⁻',in:'soda, kalksteen en ketelsteen',reactie:'2 H⁺(aq) + CO₃²⁻ → H₂O(l) + CO₂(g)'},
  {naam:'ammoniak',f:'NH₃',in:'ammonia (oplossing van ammoniak)',reactie:'H⁺(aq) + NH₃ → NH₄⁺(aq)'},
];
export const TRIVIAAL=[
  {naam:'natronloog',rationeel:'oplossing van natriumhydroxide',notatie:'Na⁺(aq) + OH⁻(aq)'},
  {naam:'kalkwater',rationeel:'oplossing van calciumhydroxide',notatie:'Ca²⁺(aq) + 2 OH⁻(aq)'},
  {naam:'ammonia',rationeel:'oplossing van ammoniak',notatie:'NH₃(aq)'},
  {naam:'zoutzuur',rationeel:'oplossing van waterstofchloride',notatie:'H⁺(aq) + Cl⁻(aq)'},
];
// zouten: is het een base, en zo ja welk deeltje?
export const ZOUTEN=[
  {naam:'natriumhydroxide',f:'NaOH',base:'OH⁻'},{naam:'calciumhydroxide',f:'Ca(OH)₂',base:'OH⁻'},
  {naam:'calciumoxide',f:'CaO',base:'O²⁻'},{naam:'magnesiumoxide',f:'MgO',base:'O²⁻'},
  {naam:'natriumcarbonaat',f:'Na₂CO₃',base:'CO₃²⁻'},{naam:'calciumcarbonaat',f:'CaCO₃',base:'CO₃²⁻'},{naam:'kaliumcarbonaat',f:'K₂CO₃',base:'CO₃²⁻'},
  {naam:'natriumchloride',f:'NaCl',base:null},{naam:'kaliumnitraat',f:'KNO₃',base:null},{naam:'natriumsulfaat',f:'Na₂SO₄',base:null},{naam:'calciumchloride',f:'CaCl₂',base:null},
];
const POSITIEF={'NaOH':'Na⁺','Ca(OH)₂':'Ca²⁺','CaO':'Ca²⁺','MgO':'Mg²⁺','Na₂CO₃':'Na⁺','CaCO₃':'Ca²⁺','K₂CO₃':'K⁺','NaCl':'Na⁺','KNO₃':'K⁺','Na₂SO₄':'Na⁺','CaCl₂':'Ca²⁺'};

export const METALEN=[
  {naam:'magnesium',sym:'Mg',ion:'Mg²⁺',edel:false},{naam:'zink',sym:'Zn',ion:'Zn²⁺',edel:false},{naam:'ijzer',sym:'Fe',ion:'Fe²⁺',edel:false},
  {naam:'koper',sym:'Cu',edel:true},{naam:'zilver',sym:'Ag',edel:true},{naam:'goud',sym:'Au',edel:true},
];

/* ---------- zuur-basereacties (stappenplan) ---------- */
// zuur/base: id uit STOFFEN of een vaste stof. basedeeltje, reactie, tribune, neerslag.
export const REACTIES=[
  {id:'hcl-naoh',zuur:'zoutzuur',base:'natronloog',bdeel:'OH⁻',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)',tribune:['Na⁺','Cl⁻'],neerslag:null,vat:'oh'},
  {id:'hno3-caoh',zuur:'salpeterzuur',base:'kalkwater',bdeel:'OH⁻',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)',tribune:['Ca²⁺','NO₃⁻'],neerslag:null,vat:'oh'},
  {id:'h2so4-naoh',zuur:'zwavelzuur',base:'natronloog',bdeel:'OH⁻',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)',tribune:['Na⁺','SO₄²⁻'],neerslag:null,vat:'oh'},
  {id:'hac-naoh',zuur:'azijn',base:'natronloog',bdeel:'OH⁻',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)',tribune:['Na⁺','Ac⁻'],neerslag:null,vat:'oh'},
  {id:'hcl-nh3',zuur:'zoutzuur',base:'ammonia',bdeel:'NH₃',reactie:'H⁺(aq) + NH₃(aq) → NH₄⁺(aq)',tribune:['NH₄⁺','Cl⁻'],neerslag:null,vat:'nh3'},
  {id:'hno3-nh3',zuur:'salpeterzuur',base:'ammonia',bdeel:'NH₃',reactie:'H⁺(aq) + NH₃(aq) → NH₄⁺(aq)',tribune:['NH₄⁺','NO₃⁻'],neerslag:null,vat:'nh3'},
  {id:'hcl-soda',zuur:'zoutzuur',base:'soda',bdeel:'CO₃²⁻',reactie:'2 H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)',tribune:['Na⁺','Cl⁻'],neerslag:null,vat:'co3'},
  {id:'h2so4-ba',zuur:'zwavelzuur',base:'barietwater',basenaam:'barietwater',basenot:'Ba²⁺(aq) + 2 OH⁻(aq)',mixDeeltjes:{ba:3,oh:6},bdeel:'OH⁻',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)',tribune:['Ba²⁺','SO₄²⁻'],neerslag:'BaSO₄(s)',vat:'oh'},
  {id:'h2so4-caoh',zuur:'zwavelzuur',base:'kalkwater',bdeel:'OH⁻',reactie:'H⁺(aq) + OH⁻(aq) → H₂O(l)',tribune:['Ca²⁺','SO₄²⁻'],neerslag:null,matig:true,vat:'oh'},
  {id:'hcl-cao',zuur:'zoutzuur',base:'ongebluste kalk',basenaam:'ongebluste kalk',basenot:'CaO(s)',vast:true,bdeel:'CaO',reactie:'2 H⁺(aq) + CaO(s) → H₂O(l) + Ca²⁺(aq)',tribune:['Ca²⁺','Cl⁻'],neerslag:null,vat:null},
  {id:'hac-caco3',zuur:'azijn',base:'kalksteen',basenaam:'kalksteen',basenot:'CaCO₃(s)',vast:true,bdeel:'CaCO₃',reactie:'2 H⁺(aq) + CaCO₃(s) → H₂O(l) + CO₂(g) + Ca²⁺(aq)',tribune:['Ca²⁺','Ac⁻'],neerslag:null,vat:null},
].filter(r=>!r.matig); // calciumsulfaat is matig oplosbaar: niet gebruiken in vragen
export const baseNaam=r=>r.basenaam||stof(r.base).naam;
export const baseNotatie=r=>r.basenot||stof(r.base).notatie;

/* ---------- toepassingen ---------- */
export const TOEPASSINGEN=[
  {id:'ontzuren',titel:'Gemorst zoutzuur ontzuren',ctx:'Op de vloer van een werkplaats is zoutzuur gemorst. De conciërge giet er natronloog over tot het neutraal is.',zuur:'zoutzuur',base:'natronloog',bdeel:'OH⁻',product:'water (H₂O)'},
  {id:'ontkalken',titel:'Waterkoker ontkalken',ctx:'In een waterkoker zit een witte laag kalkaanslag (calciumcarbonaat). Je kookt er schoonmaakazijn in. Er ontstaan belletjes.',zuur:'schoonmaakazijn',base:'kalkaanslag (CaCO₃)',bdeel:'CO₃²⁻',product:'koolstofdioxide (CO₂) en water'},
  {id:'bekalken',titel:'Verzuurde bosgrond bekalken',ctx:'De grond in een bos is verzuurd door zure regen (salpeterzuur). Een boswachter strooit ongebluste kalk (calciumoxide).',zuur:'zure regen (salpeterzuur)',base:'ongebluste kalk (CaO)',bdeel:'O²⁻',product:'water (H₂O) en Ca²⁺-ionen'},
  {id:'stal',titel:'Ammoniak uit de stallucht halen',ctx:'Uit de mest in een koeienstal komt ammoniak. De stallucht wordt door een bak met verdund zwavelzuur geblazen.',zuur:'zwavelzuur',base:'ammoniak (NH₃)',bdeel:'NH₃',product:'ammonium-ionen (NH₄⁺)'},
  {id:'maag',titel:'Maagzuurtablet',ctx:'Sanne heeft last van maagzuur (zoutzuur). Ze kauwt een maagtablet met calciumcarbonaat.',zuur:'maagzuur (zoutzuur)',base:'calciumcarbonaat (CaCO₃)',bdeel:'CO₃²⁻',product:'koolstofdioxide (CO₂) en water'},
  {id:'kunstmest',titel:'Kunstmest maken',ctx:'Een fabriek laat ammoniak reageren met salpeterzuur. Zo ontstaat ammoniumnitraat, een kunstmest.',zuur:'salpeterzuur',base:'ammoniak (NH₃)',bdeel:'NH₃',product:'ammonium-ionen (NH₄⁺)'},
];

/* ---------- pH-model van het vat (Vrij proberen) ---------- */
// Deeltjestelling → pH. Eén getekend deeltje is een vaste hoeveelheid (model).
// f = verdunningsfactor (1, 10, 100 …). Sterk: 1 pH-eenheid per ×10. Zwak: een halve.
export function phVanVat(t,{f=1,zuurRef=null}={}){
  const n=k=>t[k]||0,lg=Math.log10,klem=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const h=n('h');
  if(h>0){const zwak=zuurRef?.zwak,p0=zuurRef?.pH??1,n0=zuurRef?.deeltjes?.h??6;
    const p=p0+(zwak?.5:1)*(lg(n0/h)+lg(f));return Math.round(klem(p,0,6.8)*10)/10;}
  const oh=n('oh'),nh3=n('nh3'),co3=n('co3');
  if(oh>0)return Math.round(klem(13-lg(6/oh)-lg(f),7.2,14)*10)/10;
  if(co3>0)return Math.round(klem(11.5-.5*(lg(3/co3)+lg(f)),7.2,14)*10)/10;
  if(nh3>0)return Math.round(klem(11-.5*(lg(6/nh3)+lg(f)),7.2,14)*10)/10;
  return 7;
}
// Verdunnen: pH schuift richting 7 en komt er nooit voorbij.
export function verdund(ph,keer10=1,zwak=false){
  const d=(zwak?.5:1)*keer10;
  if(ph<7)return Math.min(6.8,Math.round((ph+d)*10)/10);
  if(ph>7)return Math.max(7.2,Math.round((ph-d)*10)/10);
  return 7;
}

/* ---------- getallen ---------- */
export const komma=(x,d=1)=>Number(x).toFixed(d).replace('.',',');
export function leesGetal(s){
  if(typeof s!=='string')s=String(s??'');
  const t=s.trim().replace(/\s+/g,'').replace(',','.').replace(/[a-zA-Z/]+$/,'');
  if(!/^-?\d+(\.\d+)?$/.test(t))return NaN;return Number(t);
}
export const ongeveer=(v,a,rel=.02,abs=0)=>Number.isFinite(v)&&Math.abs(v-a)<=Math.max(abs,Math.abs(a)*rel)+1e-9;

/* ---------- vraaggenerators ---------- */
// Een vraag: {ask, big, tag, beeld:{…}, stappen:[{titel, hint, type:'keuze'|'getal', opties, goed, fb, tol, eenheid, kern, na:{…}, uitleg}]}
// kern:true = deze stap blijft ook bij Zelfstandig. na = wat het beeld laat zien als de stap goed is.
let RNG=Math.random;
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const tussen=(a,b,stap=1)=>a+Math.floor(RNG()*((b-a)/stap+1))*stap;
// meerkeuze: goed eerst, dan afleiders; geeft opties in willekeurige volgorde + index van goed.
function mk(goed,afl,fb={}){
  const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);
  return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};
}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null,uitleg=''}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na,uitleg});
const getal=(titel,goed,{hint='',tol=.02,abs=0,eenheid='',kern=false,na=null,uitleg='',fouten=[]}={})=>({titel,type:'getal',goed,tol,abs,eenheid,hint,kern,na,uitleg,fouten});

const INDVRAAG=['rodekoolsap','lakmoes-blauw','lakmoes-rood','fenolftaleine','broomthymolblauw'];
const KLEUREN=['rood','paars','blauw','groen','geel','kleurloos'];

export const LEVELS=[
  {id:1,title:'pH en indicatoren',ex:'pH < 7 zuur · pH = 7 neutraal · pH > 7 basisch',desc:'Lees de pH en voorspel de kleur van een indicator.'},
  {id:2,title:'Zure oplossingen',ex:'HCl(g) → H⁺(aq) + Cl⁻(aq)',desc:'Formules, oplossen, stroomgeleiding, elektrolyse en etsen.'},
  {id:3,title:'Basische oplossingen',ex:'OH⁻ · O²⁻ · CO₃²⁻ · NH₃',desc:'Herken de base, triviale namen en ammonia tegenover ammoniak.'},
  {id:4,title:'Zuur-basereacties',ex:'H⁺(aq) + OH⁻(aq) → H₂O(l)',desc:'Gebruik het stappenplan: deeltjes, zuur en base, reactie, neerslag?'},
  {id:5,title:'Toepassingen',ex:'ontzuren · ontkalken · bekalken',desc:'Welk zuur, welke base en wat ontstaat er?'},
  {id:6,title:'Titreren',ex:'verbruik × mg per mL',desc:'Voer een titratie uit en reken de concentratie uit.'},
  {id:7,title:'Alles door elkaar',ex:'zuur of base?',desc:'Vragen uit alle onderdelen.'},
];

/* L1 pH en indicatoren */
function l1(){
  const v=kies(['kleur','kleur','terug','kiezen','vergelijk']);
  if(v==='kleur'){
    let s,ind,k;do{s=kies(STOFFEN);ind=kies(INDVRAAG);k=kleurNaam(ind,s.pH);}while(k.includes(' tot '));
    const I=vindIndicator(ind),soort=soortBijPH(s.pH);
    return {tag:'kleur voorspellen',ask:`${s.naam[0].toUpperCase()+s.naam.slice(1)} heeft pH ${komma(s.pH)}. Je doet er ${I.naam} bij.`,big:'Welke kleur zie je?',
      beeld:{stof:s.id,meter:true},
      stappen:[
        keuze('Is de oplossing zuur, neutraal of basisch?',soort,['zuur','neutraal','basisch'],{hint:'Onder 7 is zuur, 7 is neutraal, boven 7 is basisch.',fb:{zuur:'Kijk of de pH onder 7 ligt.',basisch:'Basisch is boven 7.',neutraal:'Neutraal is precies 7.'}}),
        keuze(`Welke kleur krijgt ${I.naam}?`,k,KLEUREN.filter(x=>x!==k).slice(0,4),{kern:true,hint:I.soort==='papier'&&I.papier?`Het papiertje is al ${I.papier}. Het verandert alleen als de oplossing ${I.papier==='blauw'?'zuur':'basisch'} is.`:'Zoek de indicator op in de tabel bij Uitleg. Bij welke pH verandert de kleur?',na:{indicator:ind}}),
      ]};
  }
  if(v==='terug'){
    const opts=[['lakmoes-blauw','rood','zuur'],['lakmoes-blauw','blauw','neutraal of basisch'],['lakmoes-rood','rood','zuur of neutraal'],['lakmoes-rood','blauw','basisch'],
      ['fenolftaleine','kleurloos','zuur of neutraal'],['fenolftaleine','paars','basisch'],['rodekoolsap','rood','zuur'],['rodekoolsap','groen','basisch'],['broomthymolblauw','geel','zuur']];
    const [ind,k,goed]=kies(opts),I=vindIndicator(ind);
    const s=kies(STOFFEN.filter(x=>kleurNaam(ind,x.pH)===k));
    return {tag:'kleur → zuurgraad',ask:`Je doet ${I.naam} in een oplossing. ${I.soort==='papier'?'Het papiertje wordt':'De oplossing wordt'} ${k}.`,big:'Wat weet je nu?',
      beeld:{stof:s.id,indicator:ind,verberg:true},
      stappen:[keuze('Wat weet je over de oplossing?',goed,['zuur','neutraal','basisch','zuur of neutraal','neutraal of basisch'],{kern:true,hint:'Zoek in de tabel bij welke pH de indicator deze kleur heeft. Valt neutraal (pH 7) daar ook onder?',fb:{zuur:'Kan het ook neutraal zijn? Kijk of de kleur bij pH 7 hetzelfde is.',basisch:'Kijk welke kleur deze indicator bij een base heeft.'},na:{onthul:true}})]};
  }
  if(v==='kiezen'){
    const c=kies([
      ['Je wilt weten of een oplossing pH 3 of pH 5 heeft.','universeel indicatorpapier','Lakmoes en fenolftaleïne laten alleen zien óf iets zuur of basisch is, niet hoe zuur.'],
      ['Je wilt een titratie van azijn met natronloog doen.','fenolftaleïne','Bij titreren gebruik je een indicator met een duidelijke kleuromslag, zoals fenolftaleïne of broomthymolblauw.'],
      ['Je wilt alleen weten of een oplossing zuur is.','blauw lakmoespapier','Blauw lakmoespapier wordt rood in een zure oplossing. Rood lakmoes blijft rood bij zuur én neutraal.'],
      ['Je wilt alleen weten of een oplossing basisch is.','rood lakmoespapier','Rood lakmoespapier wordt blauw in een basische oplossing.'],
    ]);
    return {tag:'indicator kiezen',ask:c[0],big:'Welke indicator kies je?',beeld:{stof:'water'},
      stappen:[keuze('Welke indicator is het meest geschikt?',c[1],['universeel indicatorpapier','fenolftaleïne','blauw lakmoespapier','rood lakmoespapier'],{kern:true,hint:c[2],fb:{}})]};
  }
  const [a,b]=hussel(STOFFEN.filter(s=>s.pH!==7)).slice(0,2),zuurst=a.pH<=b.pH?a:b;
  if(a.pH===b.pH)return l1();
  return {tag:'pH vergelijken',ask:`${a.naam[0].toUpperCase()+a.naam.slice(1)} heeft pH ${komma(a.pH)}. ${b.naam[0].toUpperCase()+b.naam.slice(1)} heeft pH ${komma(b.pH)}.`,big:'Welke is het zuurst?',beeld:{stof:a.id,meter:true},
    stappen:[keuze('Welke oplossing is het zuurst (of het minst basisch)?',zuurst.naam,[a.naam,b.naam],{kern:true,hint:'Hoe lager de pH, hoe zuurder.',na:{stof:zuurst.id,meter:true}})]};
}

/* L2 zure oplossingen */
function l2(){
  const v=kies(['formule','oplossen','oplossen','geleiding','elektrolyse','etsen','verdunnen']);
  if(v==='formule'){
    const z=kies(ZUURLIJST),richting=RNG()<.5;
    return {tag:richting?'naam → formule':'formule → naam',ask:richting?`Het zuur ${z.naam} komt voor in ${z.in}.`:`Een zuur heeft de formule ${z.f}.`,big:richting?'Wat is de formule?':'Hoe heet dit zuur?',
      beeld:{deeltjes:true,vat:{[{azijnzuur:'hac',salpeterzuur:'hno3',waterstofchloride:'hcl',zwavelzuur:'h2so4'}[z.naam]]:5},verberg:true},
      stappen:[richting?keuze('Kies de formule.',z.f,ZUURLIJST.map(x=>x.f).concat(['NH₃','H₂O']),{kern:true,hint:'Alle zuren beginnen met H. Zoek de naam op in de tabel bij Uitleg.',na:{onthul:true}})
                       :keuze('Kies de naam.',z.naam,ZUURLIJST.map(x=>x.naam).concat(['ammoniak']),{kern:true,hint:'HAc azijnzuur · HNO₃ salpeterzuur · HCl waterstofchloride · H₂SO₄ zwavelzuur.',na:{onthul:true}}),
        keuze('Welk zuurrest-ion blijft over als het zuur zijn H⁺ heeft afgestaan?',z.rest,['Ac⁻','NO₃⁻','Cl⁻','SO₄²⁻','OH⁻'],{hint:'Haal de H’s van de formule af. Elke H⁺ die weggaat laat een min-lading achter.'})]};
  }
  if(v==='oplossen'){
    const z=kies(ZUURLIJST),[l,r]=z.opl.split(' → ');
    const fout=[`${l} → ${z.f}(aq)`,`${l} → ${z.nh===2?'H⁺(aq)':'2 H⁺(aq)'} + ${z.rest}(aq)`,`${l} → H₂(g) + ${z.rest.replace(/[⁻²]/g,'')}(aq)`];
    const id={azijnzuur:'hac',salpeterzuur:'hno3',waterstofchloride:'hcl',zwavelzuur:'h2so4'}[z.naam];
    return {tag:'oplosvergelijking',ask:`Je lost ${z.naam} (${z.fl}) op in water.`,big:'Wat ontstaat er?',beeld:{deeltjes:true,vat:{[id]:5}},
      stappen:[keuze('Wat gebeurt er met de zuurmoleculen in water?','Ze splitsen in H⁺-ionen en zuurrest-ionen.',['Ze blijven hele moleculen.','Ze splitsen in H⁺-ionen en zuurrest-ionen.','Ze worden waterstofgas.'],{hint:'Een zuur staat H⁺ af. Dat gebeurt als het oplost in water.'}),
        keuze('Welke vergelijking klopt?',z.opl,fout,{kern:true,hint:`Tel de H’s in ${z.f}: zoveel H⁺-ionen ontstaan er. De rest krijgt evenveel min-ladingen.`,na:{splits:true}})]};
  }
  if(v==='geleiding'){
    const c=kies([['zoutzuur',true,'Er zijn vrij bewegende ionen: H⁺ en Cl⁻.'],['suikerwater',false,'Suiker vormt geen ionen; er zijn alleen ongeladen moleculen.'],['water',false,'Zuiver water bevat (bijna) geen ionen.'],['azijn',true,'Er zijn vrij bewegende ionen: H⁺ en Ac⁻.'],['zwavelzuur',true,'Er zijn vrij bewegende ionen: H⁺ en SO₄²⁻.'],['hcl-gas',false,'Zuiver waterstofchloride bestaat uit ongeladen moleculen. Pas in water ontstaan ionen.']]);
    const naam=c[0]==='hcl-gas'?'zuiver waterstofchloride (gas)':stof(c[0]).naam;
    const beeld=c[0]==='hcl-gas'?{deeltjes:true,vat:{hcl:6},water:false}:{stof:c[0],deeltjes:true};
    return {tag:'stroomgeleiding',ask:`Je steekt twee elektroden met een lampje in ${naam}.`,big:'Brandt het lampje?',beeld,
      stappen:[keuze('Brandt het lampje?',c[1]?'ja':'nee',['ja','nee'],{kern:true,hint:'Stroom geleiden kan alleen als er vrij bewegende geladen deeltjes (ionen) zijn.',na:{lamp:true}}),
        keuze('Waarom?',c[2],['Er zijn vrij bewegende ionen: H⁺ en Cl⁻.','Suiker vormt geen ionen; er zijn alleen ongeladen moleculen.','Zuiver waterstofchloride bestaat uit ongeladen moleculen. Pas in water ontstaan ionen.','Water geleidt altijd stroom.'],{hint:'Kijk naar de deeltjes in het vat: zijn ze geladen?'})]};
  }
  if(v==='elektrolyse'){
    const s=kies(['zoutzuur','zwavelzuur','salpeterzuur']);
    return {tag:'elektrolyse',ask:`Je elektrolyseert ${stof(s).naam}.`,big:'Wat ontstaat aan de negatieve elektrode?',beeld:{stof:s,deeltjes:true},
      stappen:[keuze('Welke ionen bewegen naar de negatieve elektrode?','H⁺-ionen (positief)',['H⁺-ionen (positief)','de zuurrest-ionen (negatief)','watermoleculen'],{hint:'Plus en min trekken elkaar aan.'}),
        keuze('Welk gas ontstaat daar?','waterstof (H₂)',['waterstof (H₂)','zuurstof (O₂)','chloor (Cl₂)','koolstofdioxide (CO₂)'],{kern:true,hint:'Twee H⁺-ionen worden samen één H₂-molecuul.',na:{elektrolyse:true}})]};
  }
  if(v==='etsen'){
    const m=kies(METALEN);
    return {tag:'etsen',ask:`Je legt een stukje ${m.naam} in verdund zoutzuur.`,big:'Reageert het metaal?',beeld:{stof:'zoutzuur',deeltjes:true},
      stappen:[keuze(`Wordt ${m.naam} aangetast door het zuur?`,m.edel?'nee, het is een edel metaal':'ja, het is een onedel metaal',['ja, het is een onedel metaal','nee, het is een edel metaal'],{kern:true,hint:'Zure oplossingen tasten onedele metalen aan, zoals magnesium, zink en ijzer. Koper, zilver en goud zijn edel.',na:m.edel?null:{metaal:true}}),
        ...(m.edel?[]:[keuze('Welk gas ontstaat?','waterstof',['waterstof','zuurstof','koolstofdioxide'],{hint:`${m.sym}(s) + 2 H⁺(aq) → ${m.ion}(aq) + H₂(g)`})])]};
  }
  const z=kies(ZUREN),nieuw=verdund(z.pH,1,z.zwak);
  return {tag:'verdunnen',ask:`${z.naam[0].toUpperCase()+z.naam.slice(1)} heeft pH ${komma(z.pH)}. Je verdunt de oplossing tien keer met water.`,big:'Wat gebeurt er met de pH?',beeld:{stof:z.id,meter:true},
    stappen:[keuze('Wordt de oplossing zuurder of minder zuur?','minder zuur',['zuurder','minder zuur','even zuur'],{hint:'Bij verdunnen worden de H⁺-ionen over meer water verdeeld.'}),
      keuze('Welke pH kan de oplossing nu hebben?',`pH ${komma(nieuw)}`,[`pH ${komma(Math.max(0,z.pH-1))}`,`pH ${komma(Math.min(14,nieuw+5))}`,`pH ${komma(z.pH)}`],{kern:true,hint:'De pH stijgt richting 7, maar komt er niet boven: water maakt een zuur niet basisch.',na:{verdun:true}})]};
}

/* L3 basische oplossingen */
function l3(){
  const v=kies(['zout','zout','triviaal','ammonia','verdunnen','eigenschap']);
  if(v==='zout'){
    const z=kies(ZOUTEN),pos=POSITIEF[z.f];
    const st=[keuze(`Werkt ${z.naam} als een base?`,z.base?'ja':'nee',['ja','nee'],{kern:!z.base,hint:'Een zout werkt als base als er OH⁻, O²⁻ of CO₃²⁻ in zit. Het positieve ion doet niet mee.'})];
    if(z.base)st.push(keuze('Welk deeltje is de base?',z.base,['OH⁻','O²⁻','CO₃²⁻',pos].filter(Boolean),{kern:true,hint:`${z.f} bestaat uit ${pos} en een negatief ion. Welk van de twee kan H⁺ opnemen?`,fb:{[pos]:'Het positieve ion bepaalt niet of een zout een base is.'}}));
    return {tag:'base herkennen',ask:`Het zout ${z.naam} heeft de formule ${z.f}.`,big:z.base?'Welk deeltje is de base?':'Is dit een base?',beeld:{stof:'water'},stappen:st};
  }
  if(v==='triviaal'){
    const t=kies(TRIVIAAL.slice(0,3)),r=RNG()<.5;
    return {tag:'triviale naam',ask:r?`Je hebt een fles ${t.naam}.`:`Je hebt een ${t.rationeel}.`,big:r?'Welke deeltjes zitten erin?':'Wat is de triviale naam?',beeld:{stof:{natronloog:'natronloog',kalkwater:'kalkwater',ammonia:'ammonia'}[t.naam],deeltjes:true,verberg:true},
      stappen:[r?keuze('Kies de notatie.',t.notatie,TRIVIAAL.map(x=>x.notatie).concat(['Ca²⁺(aq) + OH⁻(aq)','NH₄⁺(aq)']),{kern:true,hint:'Natronloog = natriumhydroxide-oplossing, kalkwater = calciumhydroxide-oplossing, ammonia = ammoniak in water.',na:{onthul:true}})
               :keuze('Kies de triviale naam.',t.naam,['natronloog','kalkwater','ammonia','zoutzuur','soda'],{kern:true,hint:'Natronloog = natriumhydroxide-oplossing, kalkwater = calciumhydroxide-oplossing, ammonia = ammoniak in water.',na:{onthul:true}})]};
  }
  if(v==='ammonia'){
    const r=RNG()<.5;
    return {tag:'ammonia of ammoniak',ask:r?'Ammonia is een schoonmaakmiddel uit de supermarkt.':'Ammoniak ontsnapt als gas uit mest.',big:r?'Welke formule hoort bij ammonia?':'Welke formule hoort bij ammoniak?',beeld:{stof:'ammonia',deeltjes:true},
      stappen:[keuze('Kies de formule met toestandsaanduiding.',r?'NH₃(aq)':'NH₃(g)',['NH₃(aq)','NH₃(g)','NH₄⁺(aq)','NH₄OH(s)'],{kern:true,hint:'Ammoniak is het gas. Ammonia is dat gas opgelost in water (aq).',fb:{'NH₄⁺(aq)':'NH₄⁺ ontstaat pas als ammoniak een H⁺ heeft opgenomen.'}})]};
  }
  if(v==='verdunnen'){
    const b=kies(BASEN),nieuw=verdund(b.pH,1,b.zwak);
    return {tag:'verdunnen',ask:`${b.naam[0].toUpperCase()+b.naam.slice(1)} heeft pH ${komma(b.pH)}. Je verdunt tien keer met water.`,big:'Welke pH kan het nu hebben?',beeld:{stof:b.id,meter:true},
      stappen:[keuze('Wordt de pH hoger of lager?','lager',['hoger','lager','gelijk'],{hint:'Er komt geen base bij, maar wel water: de concentratie base daalt.'}),
        keuze('Welke pH kan de oplossing nu hebben?',`pH ${komma(nieuw)}`,[`pH ${komma(Math.min(14,b.pH+1))}`,`pH ${komma(Math.max(1,nieuw-5))}`,`pH ${komma(b.pH)}`],{kern:true,hint:'De pH daalt richting 7, maar komt er niet onder: water maakt een base niet zuur.',na:{verdun:true}})]};
  }
  const e=kies([['Ze voelen zeepachtig aan en lossen vet op.',['Ze smaken zuur.','Ze reageren met magnesium tot waterstof.','Ze kleuren blauw lakmoes rood.']],
                ['Ze hebben een pH hoger dan 7.',['Ze hebben een pH lager dan 7.','Ze hebben altijd pH 7.','Ze kleuren fenolftaleïne nooit.']],
                ['Ze bevatten deeltjes die H⁺ kunnen opnemen.',['Ze bevatten deeltjes die H⁺ kunnen afstaan.','Ze bevatten geen ionen.','Ze geleiden geen stroom.']]]);
  return {tag:'eigenschappen',ask:'Natronloog, kalkwater, soda en ammonia zijn basische oplossingen.',big:'Wat geldt voor alle basische oplossingen?',beeld:{stof:'natronloog',deeltjes:true},
    stappen:[keuze('Kies de eigenschap van basische oplossingen.',e[0],e[1],{kern:true,hint:'Basen nemen H⁺ op, hebben een pH boven 7, reageren met vet en met zuren en geleiden stroom.'})]};
}

/* L4 zuur-basereacties met het stappenplan */
function l4(){
  const r=kies(REACTIES),z=stof(r.zuur),bn=baseNaam(r),bnot=baseNotatie(r);
  const deeltjesAfl=['Na⁺(aq) + OH⁻(aq)','Ca²⁺(aq) + 2 OH⁻(aq)','NH₃(aq)','2 Na⁺(aq) + CO₃²⁻(aq)','Ba²⁺(aq) + 2 OH⁻(aq)','NH₄⁺(aq)','CaO(s)','CaCO₃(s)'];
  const reactieAfl=['H⁺(aq) + OH⁻(aq) → H₂O(l)','H⁺(aq) + NH₃(aq) → NH₄⁺(aq)','2 H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)','H⁺(aq) + Na⁺(aq) → NaH(s)','2 H⁺(aq) + CaO(s) → H₂O(l) + Ca²⁺(aq)','2 H⁺(aq) + CaCO₃(s) → H₂O(l) + CO₂(g) + Ca²⁺(aq)'];
  const kandidaten=[r.bdeel,'H⁺',...(r.tribune||[]).filter(x=>x!=='NH₄⁺')];
  const st=[
    keuze(`Welke deeltjes zitten in ${bn}?`,bnot,deeltjesAfl,{hint:r.vast?`${bn[0].toUpperCase()+bn.slice(1)} is een vaste stof. Dan noteer je de formule van het zout met (s).`:'Kijk bij de triviale namen: natronloog, kalkwater, ammonia, soda, barietwater.'}),
    keuze('Welk deeltje is de base?',r.bdeel,[...new Set(kandidaten.concat(['OH⁻']))],{hint:'De base neemt H⁺ op: OH⁻, O²⁻, CO₃²⁻ of NH₃ (of een vast zout waarin die zitten). Na⁺, Ca²⁺, Cl⁻ en NO₃⁻ doen niet mee.',fb:{'H⁺':'H⁺ is het zuurdeeltje. Welk deeltje neemt hem op?'}}),
    keuze('Welke zuur-basereactie vindt plaats?',r.reactie,reactieAfl,{kern:true,hint:'Kies de reactie bij het basedeeltje. Bij een vaste base ontstaat ook het positieve ion.',na:r.vat?{mix:r.mixDeeltjes||r.base}:null}),
    keuze(`Vormen de ionen die overblijven (${r.tribune.join(' en ')}) samen een neerslag?`,r.neerslag?`ja: ${r.neerslag}`:'nee, ze lossen goed op',['nee, ze lossen goed op',r.neerslag?`ja: ${r.neerslag}`:'ja: er ontstaat een neerslag'],{kern:true,hint:'Zoek de combinatie op in de oplosbaarheidstabel (Binas). Bariumsulfaat lost slecht op; natrium-, ammonium- en nitraatzouten lossen altijd goed op.',na:r.neerslag?{neerslag:true}:null}),
  ];
  return {tag:'stappenplan',ask:`Je voegt ${z.naam} (${z.notatie}) en ${bn} bij elkaar.`,big:'Welke zuur-basereactie vindt plaats?',beeld:{stof:z.id,deeltjes:true},stappen:st};
}

/* L5 toepassingen */
function l5(){
  const t=kies(TOEPASSINGEN);
  const zuurAfl=['natronloog','ongebluste kalk (CaO)','ammoniak (NH₃)','kalkaanslag (CaCO₃)','water'];
  const baseAfl=['zoutzuur','schoonmaakazijn','zwavelzuur','salpeterzuur','water'];
  return {tag:t.titel.toLowerCase(),ask:t.ctx,big:'Welk zuur en welke base reageren?',beeld:{toepassing:t.id},
    stappen:[
      keuze('Wat is hier het zuur?',t.zuur,zuurAfl,{hint:'Het zuur bevat H⁺-ionen en heeft een pH onder 7.'}),
      keuze('Wat is hier de base?',t.base,baseAfl,{hint:'De base neemt de H⁺-ionen op.'}),
      keuze('Welk deeltje neemt de H⁺-ionen op?',t.bdeel,['OH⁻','O²⁻','CO₃²⁻','NH₃','Cl⁻','H₂O'],{kern:true,hint:'OH⁻ (hydroxide), O²⁻ (oxide), CO₃²⁻ (carbonaat) of NH₃ (ammoniak).'}),
      keuze('Wat ontstaat er bij deze reactie?',t.product,['water (H₂O)','koolstofdioxide (CO₂) en water','ammonium-ionen (NH₄⁺)','water (H₂O) en Ca²⁺-ionen','waterstof (H₂)'],{kern:true,hint:'H⁺ + OH⁻ → H₂O · 2 H⁺ + O²⁻ → H₂O · 2 H⁺ + CO₃²⁻ → H₂O + CO₂ · H⁺ + NH₃ → NH₄⁺',na:{toepassingKlaar:true}}),
    ]};
}

/* L6 titreren */
export const TITRATIESTAPPEN=['Pipetteer de oplossing die je onderzoekt in een erlenmeyer.','Doe een paar druppels indicator in de erlenmeyer.','Vul de buret en lees de beginstand af.','Laat de vloeistof uit de buret druppelen en zwenk de erlenmeyer.','Stop bij de kleuromslag en lees de eindstand af.'];
export function titratieSom(){
  const s=kies([
    {stof:'azijnzuur',in:'schoonmaakazijn',met:'natronloog',ind:'fenolftaleïne',medium:'zuur',mg:[40,70],v:[10,20,25],eis:'g100'},
    {stof:'azijnzuur',in:'keukenazijn',met:'natronloog',ind:'fenolftaleïne',medium:'zuur',mg:[30,60],v:[10,20,25],eis:'g100'},
    {stof:'ammoniak',in:'huishoudammonia',met:'zoutzuur',ind:'broomthymolblauw',medium:'base',mg:[20,40],v:[10,20],eis:'gL'},
    {stof:'natriumhydroxide',in:'ontstopper (verdund)',met:'zoutzuur',ind:'fenolftaleïne',medium:'base',mg:[30,45],v:[10,20],eis:'gL'},
  ]);
  const V=kies(s.v),mgml=tussen(s.mg[0],s.mg[1],5),verbr=Math.round((tussen(60,240)/10)*10)/10;
  const mg=Math.round(verbr*mgml*10)/10,conc=mg/V;
  return {...s,V,mgml,verbr,mg,conc,gL:conc,g100:conc*100/1000};
}
function l6(){
  const v=kies(['reken','reken','reken','volgorde','stand','omslag']);
  if(v==='reken'){
    const t=titratieSom();
    const ctx=`Je doet ${komma(t.V,1)} mL ${t.in} in een erlenmeyer met een paar druppels ${t.ind}. Je titreert met ${t.met}. Na ${komma(t.verbr,1)} mL slaat de kleur om. Gegeven: 1 mL ${t.met} komt overeen met ${t.mgml} mg ${t.stof}.`;
    const st=[
      getal(`Hoeveel mg ${t.stof} zat er in de erlenmeyer?`,t.mg,{eenheid:'mg',hint:`Verbruik × mg per mL = ${komma(t.verbr,1)} × ${t.mgml}.`,fouten:[[t.mgml,'Dat is het gegeven per mL. Vermenigvuldig met het verbruik.'],[t.verbr/t.mgml,'Je hebt gedeeld. Vermenigvuldig: verbruik × mg per mL.']],na:{titratie:'klaar'}}),
      getal(`Bereken de concentratie in mg per mL.`,t.conc,{kern:true,eenheid:'mg/mL',hint:`Deel het aantal mg door het volume in de erlenmeyer (${komma(t.V,1)} mL).`,fouten:[[t.mg,`Je bent vergeten te delen door ${komma(t.V,1)} mL.`],[t.mgml,'Dat is het gegeven per mL buretvloeistof, niet de concentratie in de erlenmeyer.']]}),
    ];
    if(t.eis==='g100')st.push(getal(`Hoeveel gram ${t.stof} zit er in 100 mL ${t.in}?`,t.g100,{kern:true,eenheid:'g',tol:.03,abs:.05,hint:'mg per mL × 100 = mg per 100 mL. Deel door 1000 voor gram.',fouten:[[t.conc*100,'Dat is in mg. Deel door 1000 voor gram.'],[t.conc,'Dat is per mL. Vermenigvuldig met 100.']]}));
    else st.push(getal(`Wat is de concentratie in gram per liter?`,t.gL,{kern:true,eenheid:'g/L',hint:'1 mg per mL is hetzelfde als 1 g per L (×1000 en :1000).',fouten:[[t.gL/1000,'Je hoeft niet nog eens te delen: mg/mL = g/L.'],[t.gL*1000,'Je hoeft niet te vermenigvuldigen: mg/mL = g/L.']]}));
    return {tag:'titratie berekenen',ask:ctx,big:`Hoeveel ${t.stof} zit erin?`,beeld:{titratie:'start',ind:t.ind,medium:t.medium},stappen:st,som:t};
  }
  if(v==='volgorde'){
    const i=tussen(0,3);
    return {tag:'titratie uitvoeren',ask:`Bij een titratie heb je net gedaan: “${TITRATIESTAPPEN[i]}”`,big:'Wat doe je daarna?',beeld:{titratie:'start',ind:'fenolftaleïne',medium:'zuur'},
      stappen:[keuze('Kies de volgende stap.',TITRATIESTAPPEN[i+1],TITRATIESTAPPEN.filter((_,k)=>k!==i),{kern:true,hint:'Volgorde: oplossing in de erlenmeyer → indicator → buret vullen → druppelen → stoppen bij de kleuromslag.'})]};
  }
  if(v==='stand'){
    const b=Math.round(tussen(0,50)/10*10)/10,e=Math.round((b+tussen(80,300)/10)*10)/10;
    return {tag:'buret aflezen',ask:`De beginstand van de buret is ${komma(b,1)} mL. Bij de kleuromslag is de stand ${komma(e,1)} mL.`,big:'Hoeveel mL heb je toegevoegd?',beeld:{titratie:'klaar',ind:'fenolftaleïne',medium:'zuur'},
      stappen:[getal('Bereken het verbruik.',Math.round((e-b)*10)/10,{kern:true,eenheid:'mL',abs:.05,tol:0,hint:'Verbruik = eindstand − beginstand.',fouten:[[e+b,'Je hebt opgeteld. Trek de beginstand van de eindstand af.'],[e,'Dat is de eindstand. Trek de beginstand er nog af.']]})]};
  }
  const c=kies([['azijn','natronloog','fenolftaleïne','van kleurloos naar (licht)roze',['van roze naar kleurloos','van blauw naar geel','van rood naar groen'],'zuur'],
                ['natronloog','zoutzuur','fenolftaleïne','van paars naar kleurloos',['van kleurloos naar paars','van geel naar blauw','van rood naar blauw'],'base'],
                ['zoutzuur','natronloog','broomthymolblauw','van geel naar groen (en dan blauw)',['van blauw naar geel','van kleurloos naar roze','van rood naar paars'],'zuur']]);
  return {tag:'kleuromslag',ask:`In de erlenmeyer zit ${c[0]} met ${c[2]}. In de buret zit ${c[1]}.`,big:'Welke kleuromslag zie je bij het eindpunt?',beeld:{titratie:'start',ind:c[2],medium:c[5]},
    stappen:[keuze('Welke kleuromslag zie je?',c[3],c[4],{kern:true,hint:`Welke kleur heeft ${c[2]} in ${c[0]}? En welke kleur net na het eindpunt?`,na:{titratie:'klaar'}})]};
}

const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6};
export function maakVraag(level){
  const id=level===7?kies([1,2,3,4,5,6]):level;
  const q=GEN[id]();q.level=id;return q;
}
// Bij welke hulpstand blijven welke stappen over? Zelfstandig = alleen kernstappen.
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}

export function controleerGetal(stap,invoer){
  const v=leesGetal(invoer);
  if(!Number.isFinite(v))return {ok:false,leeg:true,msg:'Vul een getal in. Gebruik een komma of een punt.'};
  if(ongeveer(v,stap.goed,stap.tol??.02,stap.abs??0))return {ok:true};
  for(const [w,m] of stap.fouten||[])if(ongeveer(v,w,.02,.05))return {ok:false,msg:m};
  return {ok:false,msg:'Dat klopt niet. Kijk nog eens naar de hint.'};
}
