/* =====================================================================
   Zuren-en-basenlab – kern: stoffen, reacties, pH-model en vraaggenerators.
   Geen DOM. Getest met node --test bronnen/tests/zuren-basen.test.mjs.
   Inhoud volgt de leerdoelen van NaSk2 4 vmbo-TL over zuren en basen.
   ===================================================================== */
import {getalGoed,leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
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
  {id:'ammonia',naam:'ammonia',uit:'oplossing van het gas ammoniak',soort:'base',pH:11,notatie:'NH₃(aq)',deeltjes:{nh3:6,nh4:1,oh:1},geleidt:true,actief:'nh3',zwak:true},
  {id:'kalkwater',naam:'kalkwater',uit:'oplossing van calciumhydroxide',soort:'base',pH:12.4,notatie:'Ca²⁺(aq) + 2 OH⁻(aq)',deeltjes:{ca:3,oh:6},geleidt:true,actief:'oh'},
  {id:'natronloog',naam:'natronloog',uit:'oplossing van natriumhydroxide',soort:'base',pH:13,notatie:'Na⁺(aq) + OH⁻(aq)',deeltjes:{na:6,oh:6},geleidt:true,actief:'oh'},
];
/* oplossingen uit huis en keuken (niveau 3TL en Vrij proberen). Staan los van STOFFEN, zodat de 4TL-vragen gelijk blijven.
   Zonder deeltjes ({}) toont het lab de pH van de oplossing zelf; het deeltjesbeeld laat dan alleen water zien. */
export const HUIS=[
  {id:'maagsap',naam:'maagsap',uit:'bevat zoutzuur',soort:'zuur',pH:1.5,notatie:null,deeltjes:{h:5,cl:5},geleidt:true,actief:'h',huis:true},
  {id:'antikalk',naam:'antikalkmiddel',uit:'zuur schoonmaakmiddel, bijvoorbeeld met citroenzuur',soort:'zuur',pH:2,notatie:null,deeltjes:{h:5,z:5},geleidt:true,actief:'h',zwak:true,huis:true},
  {id:'appelsap',naam:'appelsap',uit:'vruchtensap',soort:'zuur',pH:3.3,notatie:null,deeltjes:{h:2,z:2,suiker:2},geleidt:true,actief:'h',zwak:true,huis:true},
  {id:'prikwater',naam:'koolzuurhoudend water',uit:'water met opgelost koolstofdioxide',soort:'zuur',pH:4.5,notatie:null,deeltjes:{h:1,z:1,co2:4},geleidt:true,actief:'h',zwak:true,huis:true},
  {id:'shampoo',naam:'shampoo',uit:'licht zuur, zo zacht voor je haar en huid',soort:'zuur',pH:5.5,notatie:null,deeltjes:{h:1,z:1},geleidt:true,actief:'h',zwak:true,huis:true},
  {id:'alcohol',naam:'alcoholoplossing',uit:'alcohol opgelost in water',soort:'neutraal',pH:7,notatie:null,deeltjes:{},geleidt:false,huis:true},
  {id:'zeepsop',naam:'zeepsop',uit:'zeep opgelost in water',soort:'base',pH:9.5,notatie:null,deeltjes:{na:2,z:2},geleidt:true,huis:true},
  {id:'allesreiniger',naam:'allesreiniger met soda',uit:'basisch schoonmaakmiddel',soort:'base',pH:11.3,notatie:null,deeltjes:{na:2,co3:1},geleidt:true,actief:'co3',zwak:true,huis:true},
  {id:'chloorbleek',naam:'chloorbleekmiddel',uit:'basisch, vaak in wc-reinigers. Nooit mengen met een zuur!',soort:'base',pH:12.7,notatie:null,deeltjes:{na:3,oh:3},geleidt:true,actief:'oh',huis:true},
  {id:'ontstopper',naam:'gootsteenontstopper',uit:'natronloog: zeer basisch en bijtend',soort:'base',pH:13,notatie:null,deeltjes:{na:6,oh:6},geleidt:true,actief:'oh',huis:true},
];
HUIS.forEach(s=>{for(const [k,n] of Object.entries(s.deeltjes))if(!n)delete s.deeltjes[k];});
export const ALLE=STOFFEN.concat(HUIS);
export const stof=id=>{const s=ALLE.find(x=>x.id===id);if(!s)throw new RangeError('Onbekende stof '+id);return s;};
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
  // zwakke base: ammonia bevat vooral NH₃ en maar een klein beetje NH₄⁺ en OH⁻; dan bepaalt NH₃ de pH
  if(oh>0&&!(nh3>0&&oh<=n('nh4')))return Math.round(klem(13-lg(6/oh)-lg(f),7.2,14)*10)/10;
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
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal=s=>leesGedeeld(s);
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
    // doel: geloofwaardig gehalte in g per 100 mL (keukenazijn ongeveer 4, schoonmaakazijn ongeveer 8)
    {stof:'azijnzuur',in:'schoonmaakazijn',met:'natronloog',ind:'fenolftaleïne',medium:'zuur',mg:[40,70],v:[10,20,25],eis:'g100',doel:[7,9]},
    {stof:'azijnzuur',in:'keukenazijn',met:'natronloog',ind:'fenolftaleïne',medium:'zuur',mg:[30,60],v:[10,20,25],eis:'g100',doel:[3.8,4.5]},
    {stof:'ammoniak',in:'huishoudammonia',met:'zoutzuur',ind:'broomthymolblauw',medium:'base',mg:[20,40],v:[10,20],eis:'gL'},
    {stof:'natriumhydroxide',in:'ontstopper (verdund)',met:'zoutzuur',ind:'fenolftaleïne',medium:'base',mg:[30,45],v:[10,20],eis:'gL'},
  ]);
  let V=kies(s.v),mgml=tussen(s.mg[0],s.mg[1],5),verbr=Math.round((tussen(60,240)/10)*10)/10;
  if(s.doel)for(let i=0;i<200;i++){                      // verbruik zo kiezen dat het gehalte bij het product past
    V=kies(s.v);mgml=tussen(s.mg[0],s.mg[1],5);
    const g100=s.doel[0]+RNG()*(s.doel[1]-s.doel[0]);
    verbr=Math.round(g100*10*V/mgml*10)/10;
    if(verbr>=6&&verbr<=24)break;
  }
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

const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6,31:t1,32:t2,33:t3,34:t4,35:t5,36:t6};
function maakEen(level){
  const id=level===7?kies([1,2,3,4,5,6]):level===37?kies([31,32,33,34,35,36]):level;
  const q=GEN[id]();q.level=id;return q;
}
// Bij welke hulpstand blijven welke stappen over? Zelfstandig = alleen kernstappen.
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}

export function controleerGetal(stap,invoer){
  const v=leesGetal(invoer);
  if(!Number.isFinite(v))return {ok:false,leeg:true,msg:'Vul een getal in. Gebruik een komma of een punt.'};
  // tol 0 met abs (een afgelezen verbruik) blijft streng; de rest krijgt de vmbo-marge van 5 %.
  if(ongeveer(v,stap.goed,stap.tol??.02,stap.abs??0)||(stap.tol??.02)>0&&getalGoed({antwoord:stap.goed,tol:stap.tol??.02,niveau:'vmbo'},v))return {ok:true};
  for(const [w,m] of stap.fouten||[])if(ongeveer(v,w,.02,.05))return {ok:false,msg:m};
  return {ok:false,msg:stap.hint||'Reken de som nog een keer na.'};   // de hint zelf, niet een verwijzing ernaar (audit Vakinhoud, V7)
}

/* =====================================================================
   NIVEAU 3TL (NaSk leerjaar 3 vmbo-TL: zure en basische oplossingen, zuur-basereacties)
   Zonder ionen en formules: reacties als reactieschema in woorden (zuur + base → reactieproducten).
   Eigen onderdelen 31–37, met eigen voortgang. De 4TL-onderdelen 1–7 blijven precies zoals ze waren.
   ===================================================================== */
export const LEVELS_3TL=[
  {id:31,title:'pH en indicatoren',ex:'rodekoolsap: rood = zuur · groen = basisch',desc:'Lees de pH-schaal en voorspel de kleur van rodekoolsap, lakmoes en fenolftaleïne.'},
  {id:32,title:'Zuur, neutraal of basisch',ex:'azijn zuur · alcohol neutraal · zeepsop basisch',desc:'Deel bekende oplossingen in. Herken ze aan hun eigenschappen en toepassingen.'},
  {id:33,title:'Veilig werken',ex:'‘niet mengen’: chloor + zuur → giftig chloorgas',desc:'Gevarensymbolen op schoonmaakmiddelen, niet mengen, en wat je doet als het misgaat.'},
  {id:34,title:'Concentratie en pH',ex:'verdunnen → pH dichter bij 7',desc:'Hoe agressief is een oplossing? Het opgeloste zuur of de base, de concentratie en verdunnen.'},
  {id:35,title:'Zuur-basereacties',ex:'zuur + base → reactieproducten',desc:'Neutraliseren en ontkalken. Een reactieschema in woorden.'},
  {id:36,title:'Titreren',ex:'verbruik × mg per mL',desc:'Bepaal de concentratie met een titratie en een verhoudingstabel.'},
  {id:37,title:'Alles door elkaar',ex:'zuur, base of reactie?',desc:'Vragen uit alle onderdelen van 3TL.'},
];
export const ALLE_LEVELS=LEVELS.concat(LEVELS_3TL);
const IND3=['rodekoolsap','lakmoes-blauw','lakmoes-rood','fenolftaleine'];
const groot1=s=>s[0].toUpperCase()+s.slice(1);
const soortWoord=s=>s.soort==='base'?'basisch':s.soort;

/* T1 pH en indicatoren (3TL) */
function t1(){
  const v=kies(['kleur','kleur','terug','schaal','vergelijk']);
  if(v==='kleur'){
    let s,ind,k;do{s=kies(ALLE);ind=kies(IND3);k=kleurNaam(ind,s.pH);}while(k.includes(' tot '));
    const I=vindIndicator(ind),soort=soortBijPH(s.pH);
    return {tag:'kleur voorspellen',ask:`${groot1(s.naam)} heeft pH ${komma(s.pH)}. Je onderzoekt het met ${I.naam}.`,big:'Welke kleur zie je?',beeld:{stof:s.id,meter:true},
      stappen:[keuze('Is de oplossing zuur, neutraal of basisch?',soort,['zuur','neutraal','basisch'],{hint:'Onder 7 is zuur, 7 is neutraal, boven 7 is basisch.'}),
        keuze(`Welke kleur krijgt ${I.naam}?`,k,KLEUREN.filter(x=>x!==k).slice(0,4),{kern:true,hint:I.soort==='papier'&&I.papier?`Het papiertje is al ${I.papier}. Het verandert alleen als de oplossing ${I.papier==='blauw'?'zuur':'basisch'} is.`:'Kijk in de tabel met indicatoren bij Uitleg.',na:{indicator:ind}})]};
  }
  if(v==='terug'){
    const opts=[['lakmoes-blauw','rood','zuur'],['lakmoes-blauw','blauw','neutraal of basisch'],['lakmoes-rood','rood','zuur of neutraal'],['lakmoes-rood','blauw','basisch'],
      ['fenolftaleine','kleurloos','zuur of neutraal'],['fenolftaleine','paars','basisch'],['rodekoolsap','rood','zuur'],['rodekoolsap','groen','basisch']];
    const [ind,k,goed]=kies(opts),I=vindIndicator(ind),s=kies(ALLE.filter(x=>kleurNaam(ind,x.pH)===k));
    return {tag:'kleur → zuurgraad',ask:`Je doet ${I.naam} in een oplossing. ${I.soort==='papier'?'Het papiertje wordt':'De oplossing wordt'} ${k}.`,big:'Wat weet je nu?',beeld:{stof:s.id,indicator:ind,verberg:true},
      stappen:[keuze('Wat weet je over de oplossing?',goed,['zuur','neutraal','basisch','zuur of neutraal','neutraal of basisch'],{kern:true,hint:'Zoek in de tabel welke kleur de indicator heeft bij zuur, neutraal en basisch. Is de kleur bij neutraal hetzelfde?',na:{onthul:true}})]};
  }
  if(v==='schaal'){
    const ph=kies([0.5,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),goed=ph<7?'zuur':ph>7?'basisch':'neutraal';
    const sterk=ph<=2?'zeer zuur':ph>=12?'zeer basisch':null;
    const st=[keuze(`Een oplossing heeft pH ${komma(ph,ph%1?1:0)}. Is die zuur, neutraal of basisch?`,goed,['zuur','neutraal','basisch'],{kern:true,hint:'De pH-schaal loopt van 0 tot 14. 7 is neutraal.'})];
    if(sterk)st.push(keuze('Hoe sterk is de oplossing?',sterk,['zeer zuur','zwak zuur','zwak basisch','zeer basisch'].filter(x=>x!==sterk),{hint:'Hoe verder van 7, hoe zuurder of basischer.'}));
    return {tag:'pH-schaal',ask:`Op de verpakking staat: pH ${komma(ph,ph%1?1:0)}.`,big:'Zuur, neutraal of basisch?',beeld:{stof:(ALLE.slice().sort((a,b)=>Math.abs(a.pH-ph)-Math.abs(b.pH-ph))[0]).id,meter:true},stappen:st};
  }
  const [a,b]=hussel(ALLE.filter(s=>s.pH!==7)).slice(0,2);if(a.pH===b.pH)return t1();
  const zuurst=a.pH<b.pH?a:b;
  return {tag:'pH vergelijken',ask:`${groot1(a.naam)} heeft pH ${komma(a.pH)}. ${groot1(b.naam)} heeft pH ${komma(b.pH)}.`,big:'Welke is het zuurst?',beeld:{stof:a.id,meter:true},
    stappen:[keuze('Welke oplossing is het zuurst (of het minst basisch)?',zuurst.naam,[a.naam,b.naam],{kern:true,hint:'Hoe lager de pH, hoe zuurder.',na:{stof:zuurst.id,meter:true}})]};
}

/* T2 zuur, neutraal of basisch (3TL) */
const EIG3=[['tast metalen aan (etsend)','zuur'],['tast kalk aan, zoals een eierschaal of marmer','zuur'],['smaakt zuur','zuur'],['kleurt blauw lakmoespapier rood','zuur'],
  ['voelt zeepachtig aan','basisch'],['werkt ontvettend','basisch'],['kleurt rood lakmoespapier blauw','basisch'],['kleurt fenolftaleïne paars','basisch'],['heeft pH 7','neutraal']];
const TOEP3=[['Je wilt kalkaanslag uit een waterkoker halen.','een zuur middel'],['Je wilt kalkvlekken van een douchewand halen.','een zuur middel'],
  ['Je wilt een vette ovenplaat schoonmaken.','een basisch middel'],['Je wilt een afvoer met vet en haar vrijmaken.','een basisch middel'],['Je wilt de vloer ontvetten.','een basisch middel']];
function t2(){
  const v=kies(['soort','soort','eigenschap','toepassing','welke']);
  if(v==='soort'){const s=kies(ALLE);
    return {tag:'oplossing indelen',ask:`Je onderzoekt ${s.naam}.`,big:'Zuur, neutraal of basisch?',beeld:{stof:s.id},
      stappen:[keuze(`Is ${s.naam} zuur, neutraal of basisch?`,soortWoord(s),['zuur','neutraal','basisch'],{kern:true,hint:'Zuur: azijn, vruchtensap, maagsap, zoutzuur, antikalk. Basisch: zeepsop, ammonia, soda, natronloog, chloorbleekmiddel. Neutraal: zuiver water, zout-, suiker- en alcoholoplossing.',na:{meter:true},uitleg:`${groot1(s.naam)}: pH ${komma(s.pH)}.`})]};}
  if(v==='eigenschap'){const [e,g]=kies(EIG3);
    return {tag:'eigenschap',ask:`Een oplossing ${e}.`,big:'Is de oplossing zuur, neutraal of basisch?',beeld:{stof:g==='zuur'?'azijn':g==='basisch'?'zeepsop':'water'},
      stappen:[keuze('Wat is de oplossing?',g,['zuur','neutraal','basisch'],{kern:true,hint:'Zuur: etsend, tast kalk aan, smaakt zuur. Basisch: zeepachtig, ontvettend, irriterend voor je huid.',na:{onthul:true}})]};}
  if(v==='toepassing'){const [c,g]=kies(TOEP3);
    return {tag:'toepassing',ask:c,big:'Welk schoonmaakmiddel kies je?',beeld:{stof:g==='een zuur middel'?'antikalk':'allesreiniger'},
      stappen:[keuze('Wat voor middel gebruik je?',g,['een zuur middel','een basisch middel','een neutraal middel'],{kern:true,hint:'Een zuur tast kalk aan. Een base lost vet op.'})]};}
  const doel=kies(['zuur','basisch']),goed=kies(ALLE.filter(s=>soortWoord(s)===doel&&s.id!=='shampoo'));
  const afl=hussel(ALLE.filter(s=>soortWoord(s)!==doel)).slice(0,3).map(s=>s.naam);
  return {tag:`welke is ${doel}?`,ask:'Je hebt vier oplossingen.',big:`Welke oplossing is ${doel}?`,beeld:{stof:'water'},
    stappen:[keuze(`Welke oplossing is ${doel}?`,goed.naam,afl,{kern:true,hint:doel==='zuur'?'Zure oplossingen: pH onder 7.':'Basische oplossingen: pH boven 7.',na:{stof:goed.id,meter:true}})]};
}

/* T3 veilig werken (3TL) */
function t3(){
  const v=kies(['nietmengen','chloor','bijtend','gemorst','bescherming']);
  if(v==='nietmengen')return {tag:'symbool niet mengen',ask:'Op een fles wc-reiniger staat een symbool met twee flessen en een kruis: ‘niet mengen’.',big:'Wat betekent dit symbool?',beeld:{stof:'chloorbleek'},
    stappen:[keuze('Wat betekent ‘niet mengen’?','Je mag dit middel niet mengen met andere schoonmaakmiddelen.',['Je moet het middel eerst mengen met water.','Het middel is brandbaar.','Het middel is slecht voor het milieu.'],{kern:true,hint:'Kijk naar het kruis tussen de twee flessen.'}),
      keuze('Waarom mag je het niet mengen?','Er kunnen giftige stoffen of veel warmte ontstaan.',['Dan werkt het middel minder goed.','Dan wordt het middel neutraal.','Dan gaat het middel stinken.'],{hint:'Sommige schoonmaakmiddelen reageren met elkaar.'})]};
  if(v==='chloor')return {tag:'chloor en zuur',ask:'Iemand giet een wc-reiniger met chloorbleekmiddel en een zuur antikalkmiddel samen in de wc.',big:'Wat gebeurt er?',beeld:{stof:'chloorbleek'},
    stappen:[keuze('Wat ontstaat er?','giftig chloorgas',['giftig chloorgas','zuurstof','alleen water','niets, ze neutraliseren elkaar'],{kern:true,hint:'Chloorbleekmiddel en een zuur mag je nooit mengen.',fb:{'niets, ze neutraliseren elkaar':'Er ontstaat juist een giftig gas. Daarom staat er ‘niet mengen’ op.'}}),
      keuze('Wat doe je na het schoonmaken met een wc-reiniger met chloor?','Doorspoelen voordat iemand het toilet gebruikt.',['Een nachtje laten inwerken en dan het toilet gebruiken.','Er azijn bij doen.','Niets, het is veilig.'],{hint:'Chloorbleekmiddel reageert ook met urine.'})]};
  if(v==='bijtend')return {tag:'symbool bijtend',ask:'Op een fles gootsteenontstopper staat het symbool ‘corrosief’ (bijtend).',big:'Wat betekent dit?',beeld:{stof:'ontstopper',meter:true},
    stappen:[keuze('Wat betekent ‘corrosief’?','Het tast je huid, je ogen en materialen aan.',['Het is giftig als je het inademt.','Het ontploft bij verwarmen.','Het is slecht voor vissen.'],{kern:true,hint:'Corrosief = bijtend. Kijk naar de hand en het metaal op het symbool.'}),
      keuze('Is gootsteenontstopper zuur of basisch?','basisch',['zuur','neutraal','basisch'],{hint:'Ontstopper is natronloog. Het lost vet en haar op.'})]};
  if(v==='gemorst')return {tag:'gemorst op je huid',ask:'Je morst een paar druppels schoonmaakmiddel op je hand.',big:'Wat doe je?',beeld:{stof:kies(['ontstopper','antikalk','chloorbleek'])},
    stappen:[keuze('Wat doe je meteen?','Spoel je hand met veel water.',['Veeg het af met een droge doek en ga door.','Doe er een ander schoonmaakmiddel op om het te neutraliseren.','Wacht tot het opdroogt.'],{kern:true,hint:'Verdunnen maakt een zuur of base minder agressief.',fb:{'Doe er een ander schoonmaakmiddel op om het te neutraliseren.':'Doe nooit andere chemicaliën op je huid. Spoel met veel water.'}})]};
  return {tag:'jezelf beschermen',ask:'Je gaat bij scheikunde werken met verdund zoutzuur.',big:'Hoe bescherm je jezelf?',beeld:{stof:'zoutzuur'},
    stappen:[keuze('Wat draag je?','een gesloten labjas en een veiligheidsbril',['een gesloten labjas en een veiligheidsbril','alleen handschoenen','niets, verdund zoutzuur is veilig'],{kern:true,hint:'Zuren en basen kunnen je ogen en huid aantasten.'}),
      keuze('Mag je ruiken aan de oplossing?','alleen als je docent het zegt, en dan wuif je de geur naar je toe',['ja, ruik er goed aan','alleen als je docent het zegt, en dan wuif je de geur naar je toe','ja, maar alleen kort'],{hint:'Veel stoffen zijn giftig of bijtend.'})]};
}

/* T4 concentratie en pH (3TL) */
function t4(){
  const v=kies(['verdunnen','verdunnen','vergelijk','agressief','naar7']);
  if(v==='verdunnen'){
    const s=kies(ALLE.filter(x=>x.pH!==7&&Object.keys(x.deeltjes).length)),nieuw=verdund(s.pH,1,s.zwak),zuur=s.pH<7;
    return {tag:'verdunnen',ask:`${groot1(s.naam)} heeft pH ${komma(s.pH)}. Je verdunt het tien keer met water.`,big:'Wat gebeurt er met de pH?',beeld:{stof:s.id,meter:true},
      stappen:[keuze('Wordt de oplossing meer of minder agressief?','minder agressief',['meer agressief','minder agressief','even agressief'],{hint:'Door verdunnen is de concentratie van het zuur of de base lager.'}),
        keuze('Welke pH kan de oplossing nu hebben?',`pH ${komma(nieuw)}`,[`pH ${komma(zuur?Math.max(0,s.pH-1):Math.min(14,s.pH+1))}`,`pH ${komma(zuur?Math.min(14,nieuw+5):Math.max(0,nieuw-5))}`,`pH ${komma(s.pH)}`],{kern:true,hint:`De pH schuift richting 7, maar komt er niet ${zuur?'boven':'onder'}.`,na:{verdun:true}})]};
  }
  if(v==='vergelijk'){
    const c=kies([['schoonmaakazijn','slaazijn','azijnzuur',2.4,3.0,'zuur'],['zoutzuur uit de fles','zoutzuur na verdunnen','zoutzuur',1,2,'zuur'],['ontstopper','verdunde ontstopper','natronloog',13,12,'base'],['sterke ammonia','huishoudammonia','ammoniak',11.5,11,'base']]);
    const [a,b,stofnaam,pa,pb,soort]=c,[x,y]=RNG()<.5?[[a,pa],[b,pb]]:[[b,pb],[a,pa]];
    const goed=soort==='zuur'?(pa<pb?a:b):(pa>pb?a:b);
    return {tag:'concentratie vergelijken',ask:`Allebei bevatten ze ${stofnaam}. ${groot1(x[0])} heeft pH ${komma(x[1])}. ${groot1(y[0])} heeft pH ${komma(y[1])}.`,big:`In welke is de concentratie ${stofnaam} het hoogst?`,beeld:{stof:soort==='zuur'?'azijn':'ammonia',meter:true},
      stappen:[keuze(`Welke is het meest ${soort==='zuur'?'zuur':'basisch'}?`,goed,[a,b],{hint:soort==='zuur'?'Hoe lager de pH, hoe zuurder.':'Hoe hoger de pH, hoe basischer.'}),
        keuze(`In welke is de concentratie ${stofnaam} het hoogst?`,goed,[a,b],{kern:true,hint:'Meer opgelost zuur of base = hogere concentratie = verder van pH 7.'})]};
  }
  if(v==='agressief')return {tag:'hoe agressief?',ask:'Zoutzuur en azijn hebben dezelfde concentratie.',big:'Welke is het agressiefst?',beeld:{stof:'zoutzuur',meter:true},
    stappen:[keuze('Welke oplossing is het agressiefst?','zoutzuur',['zoutzuur','azijn','ze zijn even agressief'],{kern:true,hint:'Het hangt ook af van wélk zuur is opgelost.',na:{stof:'zoutzuur',meter:true}}),
      keuze('Waarvan hangt af hoe agressief een zure oplossing is?','van het opgeloste zuur en van de concentratie',['alleen van de kleur','alleen van het volume','van het opgeloste zuur en van de concentratie'],{hint:'Twee dingen: welk zuur, en hoeveel per liter.'})]};
  const zuur=RNG()<.5;
  return {tag:'heel vaak verdunnen',ask:`Je verdunt ${zuur?'zoutzuur':'natronloog'} heel vaak met water.`,big:'Welke pH krijg je uiteindelijk?',beeld:{stof:zuur?'zoutzuur':'natronloog',meter:true},
    stappen:[keuze('Welke pH krijg je uiteindelijk?',`bijna 7, maar nooit ${zuur?'hoger':'lager'} dan 7`,[`bijna 7, maar nooit ${zuur?'hoger':'lager'} dan 7`,zuur?'boven 7: het wordt basisch':'onder 7: het wordt zuur','precies 0','het blijft gelijk'],{kern:true,hint:'Water maakt een zuur niet basisch en een base niet zuur.',na:{verdun:true}})]};
}

/* T5 zuur-basereacties (3TL): reactieschema in woorden */
const SCHEMA3=[
  {ctx:'Je giet natronloog bij zoutzuur tot de oplossing neutraal is. Er ontstaat een keukenzoutoplossing.',zuur:'zoutzuur',base:'natronloog',prod:'keukenzoutoplossing',beeld:{stof:'zoutzuur',indicator:'fenolftaleine'},na:{mix:'natronloog'}},
  {ctx:'Je kookt azijn in een waterkoker met kalkaanslag. De kalk verdwijnt en er ontstaan belletjes koolstofdioxide.',zuur:'azijn',base:'kalk',prod:'heldere oplossing + koolstofdioxide',beeld:{toepassing:'ontkalken'},na:{toepassingKlaar:true}},
  {ctx:'Sanne heeft last van maagzuur. Ze kauwt een maagtablet. Daarin zit een base. Er ontstaat een beetje koolstofdioxide.',zuur:'maagzuur',base:'maagtablet',prod:'zoutoplossing + koolstofdioxide',niet:['zoutzuur','kalk'],beeld:{toepassing:'maag'},na:{toepassingKlaar:true}},
  {ctx:'Je giet een sodaoplossing bij citroensap. Het bruist: er ontstaat koolstofdioxide.',zuur:'citroensap',base:'soda',prod:'zoutoplossing + koolstofdioxide',beeld:{stof:'citroensap'},na:{mix:'soda'}},
  {ctx:'Een melkfabriek heeft basisch afvalwater. Ze voegen zoutzuur toe tot het afvalwater neutraal is.',zuur:'zoutzuur',base:'basisch afvalwater',prod:'neutraal afvalwater',beeld:{stof:'natronloog',indicator:'fenolftaleine'},na:{mix:'zoutzuur'}},
  {ctx:'Een boer strooit kalk op zure grond. De grond wordt minder zuur.',zuur:'zure grond',base:'kalk',prod:'minder zure grond',beeld:{stof:'azijn'}},
];
// niet: afleiders die bij deze context ook goed zouden zijn (maagzuur bevat zoutzuur, een maagtablet bevat calciumcarbonaat)
const BASEN3=['natronloog','kalk','ammonia','maagtablet','basisch afvalwater','soda'],ZUREN3=['zoutzuur','azijn','maagzuur','zure grond','citroensap'];
function t5(){
  const v=kies(['schema','schema','invullen','isreactie','neutraliseren','betekenis']);
  if(v==='schema'||v==='invullen'){
    const r=kies(SCHEMA3),past=x=>!(r.niet||[]).includes(x),juist=`${r.zuur} + ${r.base} → ${r.prod}`;
    const st=[];
    if(v==='schema'){
      st.push(keuze('Wat is hier het zuur?',r.zuur,ZUREN3.concat([r.base]).filter((x,i,a)=>past(x)&&a.indexOf(x)===i),{hint:'Het zuur heeft een pH onder 7.'}));
      st.push(keuze('Wat is hier de base?',r.base,BASEN3.concat([r.zuur]).filter((x,i,a)=>past(x)&&a.indexOf(x)===i).slice(0,5),{hint:'De base heeft een pH boven 7. Kalk is ook een base.'}));
      st.push(keuze('Welk reactieschema klopt?',juist,[`${r.prod} → ${r.zuur} + ${r.base}`,`${r.zuur} → ${r.base} + ${r.prod}`,`${r.zuur} + ${r.prod} → ${r.base}`],{kern:true,hint:'Links van de pijl de beginstoffen (zuur + base), rechts de reactieproducten.',na:r.na||null}));
    }else{
      const vraagZuur=RNG()<.5,goed=vraagZuur?r.zuur:r.base;
      st.push(keuze(`Wat hoort op de lege plek? ${vraagZuur?`… + ${r.base} → ${r.prod}`:`${r.zuur} + … → ${r.prod}`}`,goed,(vraagZuur?ZUREN3:BASEN3).filter(x=>x!==goed&&past(x)).slice(0,3).concat(['water']),{kern:true,hint:vraagZuur?'Op de lege plek komt het zuur.':'Op de lege plek komt de base. Wat neutraliseert het zuur?',na:r.na||null}));
    }
    // bij invullen mag het beeld het antwoord niet verraden: toon de andere stof (of water)
    const ID3={zoutzuur:'zoutzuur',azijn:'azijn',natronloog:'natronloog',ammonia:'ammonia'};
    const beeld=v==='schema'?r.beeld:{stof:ID3[st[0].opties[st[0].goed]===r.zuur?r.base:r.zuur]||'water'};
    return {tag:'reactieschema',ask:r.ctx,big:v==='schema'?'Geef het reactieschema.':'Vul het reactieschema aan.',beeld,stappen:st};
  }
  if(v==='isreactie'){
    const c=kies([['Je ontkalkt een koffiezetapparaat met azijn.','ja'],['Je neutraliseert gemorst zoutzuur met natronloog.','ja'],['Je strooit kalk op verzuurde grond.','ja'],
      ['Je lost suiker op in thee.','nee'],['Je verbrandt een kaars.','nee'],['Je dampt zout water in.','nee'],['Je verdunt azijn met water.','nee']]);
    return {tag:'zuur-basereactie?',ask:c[0],big:'Is dit een zuur-basereactie?',beeld:{stof:c[1]==='ja'?'azijn':'suikerwater'},
      stappen:[keuze('Is dit een zuur-basereactie?',c[1],['ja','nee'],{kern:true,hint:'Een zuur-basereactie is een reactie tussen een zuur en een base. Reageren er een zuur én een base?'})]};
  }
  if(v==='neutraliseren')return {tag:'neutraliseren',ask:'Je hebt een zure oplossing met een paar druppels fenolftaleïne. Je wilt hem neutraliseren.',big:'Hoe doe je dat?',beeld:{stof:'zoutzuur',indicator:'fenolftaleine',meter:true},
    stappen:[keuze('Wat voeg je toe?','een basische oplossing',['een zure oplossing','een basische oplossing','gedestilleerd water'],{hint:'Een zuur neutraliseer je met een base.',fb:{'gedestilleerd water':'Water verdunt alleen. Dan blijft het zuur.'}}),
      keuze('Wanneer stop je met toevoegen?','als de oplossing net roze kleurt',['als de oplossing net roze kleurt','als de oplossing kleurloos blijft','als er belletjes komen'],{kern:true,hint:'Fenolftaleïne is kleurloos in zuur en neutraal, en paars in basisch.',na:{mix:'natronloog'}}),
      keuze('Welke pH heeft de oplossing dan ongeveer?','ongeveer 7',['ongeveer 1','ongeveer 7','ongeveer 14'],{hint:'Geneutraliseerd = neutraal.'})]};
  return {tag:'wat is neutraliseren?',ask:'In het dagelijks leven betekent neutraliseren iets onschadelijk maken.',big:'Wat betekent neutraliseren bij scheikunde?',beeld:{stof:'zoutzuur',indicator:'fenolftaleine'},
    stappen:[keuze('Wat betekent neutraliseren bij scheikunde?','Precies zoveel base (of zuur) toevoegen dat de oplossing neutraal wordt.',['Een oplossing verdunnen met water.','Een oplossing koken tot alles verdampt is.','Precies zoveel base (of zuur) toevoegen dat de oplossing neutraal wordt.'],{kern:true,hint:'Neutraal = pH 7.',na:{mix:'natronloog'}})]};
}

/* T6 titreren (3TL): het rekenen zoals bij 4TL, plus controleren of een product aan de norm voldoet */
function t6(){
  if(RNG()<.7)return l6();
  const s=kies([{stof:'azijnzuur',in:'keukenazijn',met:'natronloog',V:25,eis:[900,1000,1100],mg:[45,50,55,60]},{stof:'citroenzuur',in:'antikalkmiddel',met:'natronloog',V:10,eis:[500,600],mg:[30,40,50]}]);
  const eis=kies(s.eis),mgml=kies(s.mg),doel=eis/mgml,verbr=Math.round((doel*(RNG()<.5?tussen(80,96,2)/100:tussen(104,120,2)/100))*10)/10,mg=Math.round(verbr*mgml*10)/10,ok=mg>=eis;
  return {tag:'voldoet het?',ask:`Volgens de regels moet er minstens ${eis} mg ${s.stof} in ${s.V} mL ${s.in} zitten. Een laborant titreert ${s.V} mL ${s.in} met ${s.met}. Bij het eindpunt is ${komma(verbr,1)} mL toegevoegd. Gegeven: 1 mL ${s.met} komt overeen met ${mgml} mg ${s.stof}.`,big:'Voldoet het product?',beeld:{titratie:'start',ind:'fenolftaleïne',medium:'zuur'},
    stappen:[getal(`Hoeveel mg ${s.stof} zat er in de ${s.V} mL?`,mg,{kern:true,eenheid:'mg',hint:`Verhoudingstabel: 1 mL ↔ ${mgml} mg, dus ${komma(verbr,1)} mL ↔ ${komma(verbr,1)} × ${mgml} mg.`,fouten:[[verbr/mgml,'Je hebt gedeeld. Vermenigvuldig: verbruik × mg per mL.'],[mgml,'Dat is het gegeven voor 1 mL.']],na:{titratie:'klaar'}}),
      keuze('Voldoet het product aan de regels?',ok?'ja':'nee',['ja','nee'],{kern:true,hint:`Vergelijk met de eis: minstens ${eis} mg.`,uitleg:`${komma(mg,1)} mg is ${ok?'meer':'minder'} dan ${eis} mg.`})]};
}
