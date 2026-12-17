/* =====================================================================
   Reactiemechanismen – vragen voor Oefenen. Geen DOM.
   Alleen combinaties met zeker:true (het boek geeft daar een duidelijke
   voorspelling). Opzet zoals bij Stereochemie en Conformaties.
   ===================================================================== */
import * as K from './kern.js';

export const NIVEAUS=[
  {id:'klasse',titel:'Het substraat',zin:'Methyl, primair, secundair of tertiair?',vb:'2-broom-2-methylpropaan: tertiair'},
  {id:'reagens',titel:'Nucleofiel of base',zin:'Hoe gedraagt het reagens zich?',vb:'KOC(CH₃)₃: sterke, gehinderde base'},
  {id:'mech',titel:'Welk mechanisme?',zin:'Combineer substraat, reagens en oplosmiddel.',vb:'Secundair + sterke base: E2'},
  {id:'snelheid',titel:'Snelheidsvergelijking',zin:'Wat gebeurt er als je een concentratie verdubbelt?',vb:'SN1: v = k[RX]'},
  {id:'product',titel:'Product en stereochemie',zin:'Inversie, racemisatie en de regel van Zaitsev.',vb:'SN2 op (R): het product is omgeklapt'},
  {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle niveaus.',vb:'De eindtoets van dit onderdeel.'},
];
export const RONDE=10,BEHEERST=8;

const kies=(r,l)=>l[Math.floor(r()*l.length)];
function schud(r,l){const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const opt=(t,goed,uitleg='')=>({t,goed,uitleg});
const KLASSEN=['methyl','primair','secundair','tertiair'],AANTAL={methyl:0,primair:1,secundair:2,tertiair:3};
let zekerLijst=null;const stereoLijst={};/* één keer uitrekenen: voorspel() is duur */
const ZEKER=()=>zekerLijst??=K.COMBI.filter(c=>{const v=K.voorspel(c.s,c.r);return v.zeker&&v.mech.length;});
const mechTekst=m=>m[0]==='SN1'&&m.includes('E1')?'SN1 en E1 samen':m[0];
const naamVan=s=>s.kort||s.naam;

/* ---------- 1. klasse ---------- */
function vraagKlasse(r){
  const h=kies(r,K.HALOGENIDEN),n=AANTAL[h.klasse];
  return {niveau:'klasse',titel:h.naam,formule:h.formule,stappen:[
    {id:'aantal',hulp:[0],vraag:`Aan hoeveel andere C-atomen zit het C-atoom met het halogeen vast in ${h.formule}?`,hint:'Zoek het C-atoom met Br, Cl of I. Tel de C-atomen die eraan vastzitten.',
      opties:['0','1','2','3'].map(x=>opt(x,Number(x)===n,Number(x)===n?'Klopt.':'Tel nog eens de C-atomen die direct aan het C-atoom met het halogeen vastzitten.'))},
    {id:'klasse',vraag:`Wat voor alkylhalogenide is ${h.naam}?`,hint:'Methyl: 0 C-buren. Primair: 1. Secundair: 2. Tertiair: 3.',
      opties:KLASSEN.map(k=>opt(k,k===h.klasse,k===h.klasse?(h.extra?`Klopt. Het is bovendien ${h.extra}: naast een ${h.extra==='benzylisch'?'benzeenring':'dubbele binding'}.`:'Klopt.'):`Het C-atoom met het halogeen zit aan ${n} ander${n===1?'':'e'} C-atoom${n===1?'':'en'}: ${h.klasse}.`))},
  ],uitleg:`${h.naam} is ${h.klasse}${h.extra?' en '+h.extra:''}.`};
}
/* ---------- 2. reagens ---------- */
function vraagReagens(r){
  const g=kies(r,K.REAGENTIA),sterk=g.soort==='base'||g.soort==='gehinderd';
  const U={nucleofiel:`${g.deeltje} is een goed nucleofiel, maar een zwakke base.`,base:`${g.deeltje} is een sterke base en ook een goed nucleofiel.`,gehinderd:`${g.deeltje} is een sterke base, maar zo groot dat het slecht bij een C-atoom kan: een gehinderde base.`,neutraal:`${g.deeltje} is neutraal: een zwak nucleofiel en een zwakke base.`};
  return {niveau:'reagens',titel:g.naam,stappen:[
    {id:'sterk',hulp:[0,1],vraag:`Is ${g.deeltje} een sterke base?`,hint:'Sterke basen: OH⁻ en alkoxide-ionen (RO⁻). I⁻, CN⁻ en neutrale moleculen als water en ethanol zijn zwakke(re) basen.',
      opties:[opt('Ja',sterk,sterk?'Klopt.':U[g.soort]),opt('Nee',!sterk,!sterk?'Klopt.':U[g.soort])]},
    {id:'soort',vraag:`Hoe gedraagt ${g.naam} zich?`,hint:'Kijk naar lading, basesterkte en grootte.',
      opties:Object.entries(K.SOORT_TEKST).map(([k,t])=>opt(t,k===g.soort,k===g.soort?'Klopt.':U[g.soort]))},
  ],uitleg:U[g.soort]};
}
/* ---------- 3. mechanisme ---------- */
function vraagMech(r){
  const c=kies(r,ZEKER()),s=K.substraat(c.s),g=K.reagens(c.r),v=K.voorspel(c.s,c.r),goed=mechTekst(v.mech);
  const W={SN2:s.klasse==='tertiair'?'Een tertiair C-atoom is te gehinderd voor SN2.':g.soort==='gehinderd'&&s.klasse!=='methyl'?'Een gehinderde base kan slecht bij het C-atoom komen: eliminatie wint.':g.soort==='neutraal'?'Water en ethanol zijn zwakke nucleofielen; SN2 is dan heel traag.':'Kijk ook naar de basesterkte van het reagens.',
    SN1:s.klasse==='primair'||s.klasse==='methyl'?'Een primair of methylkation is te instabiel: geen SN1.':g.opl==='aprotisch'?'SN1 heeft een protisch oplosmiddel nodig om het kation te stabiliseren.':'Met een sterke base of goed nucleofiel gaat het bimoleculair (SN2 of E2).',
    E2:s.klasse==='methyl'?'Methyl heeft geen β-H: eliminatie kan niet.':g.soort==='neutraal'?'Voor E2 is een sterke base nodig.':g.soort==='nucleofiel'?'Dit reagens is een zwakke base: substitutie wint.':'Kijk nog eens naar het substraat.',
    E1:'E1 kan concurreren met SN1 via hetzelfde carbokation. Dit lab groepeert die concurrerende routes als "SN1 en E1 samen".',
    'SN1 en E1 samen':s.klasse==='primair'||s.klasse==='methyl'?'Een primair of methylkation is te instabiel.':g.soort==='neutraal'?'Kijk nog eens naar het substraat.':'Met een sterke base of goed nucleofiel gaat het niet via een carbokation.'};
  return {niveau:'mech',s,g,v,stappen:[
    {id:'klasse',hulp:[0],vraag:`Wat voor alkylhalogenide is ${naamVan(s)}?`,hint:'Tel de C-atomen aan het C-atoom met Br.',
      opties:KLASSEN.map(k=>opt(k+(k===s.klasse&&s.extra?` (${s.extra})`:''),k===s.klasse,k===s.klasse?'Klopt.':`Het is ${s.klasse}${s.extra?' en '+s.extra:''}.`))},
    {id:'soort',hulp:[0,1],vraag:`Hoe gedraagt ${g.naam} zich?`,hint:'Sterke base, gehinderde base, goed nucleofiel of neutraal?',
      opties:Object.entries(K.SOORT_TEKST).map(([k,t])=>opt(t,k===g.soort,k===g.soort?`Klopt. Oplosmiddel: ${K.OPL_TEKST[g.opl]}.`:`${g.deeltje}: ${K.SOORT_TEKST[g.soort]}.`))},
    {id:'mech',vraag:`Welk mechanisme verwacht je vooral bij ${naamVan(s)} + ${g.naam}?`,hint:'Samenvatting §11.12: primair → SN2 (gehinderde base: E2). Secundair → SN2 met zwak basisch nucleofiel in aprotisch oplosmiddel, E2 met sterke base. Tertiair → E2 met base, SN1 + E1 zonder base.',
      opties:['SN2','SN1','E2','E1','SN1 en E1 samen'].map(x=>opt(x,x===goed,x===goed?'Klopt.':W[x]))},
  ],uitleg:v.reden};
}
/* ---------- 4. snelheid ---------- */
function vraagSnelheid(r){
  const c=kies(r,ZEKER()),s=K.substraat(c.s),g=K.reagens(c.r),v=K.voorspel(c.s,c.r),m=v.mech[0],M=K.MECH[m];
  const wetten=['v = k[RX]',`v = k[RX][${m==='E2'?'B⁻':'Nu⁻'}]`,`v = k[${m==='E2'?'B⁻':'Nu⁻'}]`,'v = k[RX]²'];
  const wet={id:'wet',hulp:[0,1],vraag:`De reactie verloopt via ${m}. Welke snelheidsvergelijking hoort daarbij?`,hint:'In de langzaamste stap: welke deeltjes botsen? Bij SN1/E1 is dat alleen het substraat (het kation vormt zich).',
    opties:wetten.map(w=>opt(w,w===M.snelheid,w===M.snelheid?'Klopt.':M.orde===2?`${m} is één stap waarin substraat en ${m==='E2'?'base':'nucleofiel'} tegelijk reageren: beide concentraties tellen mee.`:`${m} begint met een langzame stap waarin alleen het substraat een kation vormt.`))};
  const opties=[['RX',`[${s.formule}]`],...(g.soort!=='neutraal'?[['Nu',`[${g.deeltje}]`],['beide','beide concentraties']]:[])];
  const [wat,tekst]=kies(r,opties),f=wat==='beide'?K.snelheidsFactor(m,'RX',2)*K.snelheidsFactor(m,'Nu',2):K.snelheidsFactor(m,wat,2);
  const T={1:'blijft gelijk',2:'wordt 2 keer zo groot',4:'wordt 4 keer zo groot'},alle=['blijft gelijk','wordt 2 keer zo groot','wordt 4 keer zo groot','wordt half zo groot'];
  return {niveau:'snelheid',s,g,v,stappen:[wet,
    {id:'factor',vraag:`${naamVan(s)} + ${g.naam} (${m}). Je verdubbelt ${tekst}. Wat doet de beginsnelheid?`,hint:`Gebruik ${M.snelheid}.`,
      opties:alle.map(x=>opt(x,x===T[f],x===T[f]?'Klopt.':`Volgens ${M.snelheid} ${M.orde===1&&wat==='Nu'?'telt de concentratie van het reagens niet mee.':'tellen de concentraties in de vergelijking één keer mee.'}`))},
  ],uitleg:`${M.snelheid}: ${T[f]}.`};
}
/* ---------- 5. product en stereochemie ---------- */
function vraagProduct(r){
  const soort=kies(r,['sn2','sn2','sn1','zaitsev','zaitsev']);
  if(soort==='zaitsev'){
    const z=kies(r,K.ZAITSEV);
    return {niveau:'product',titel:z.naam,stappen:[
      {id:'regel',hulp:[0,1],vraag:'Welk alkeen ontstaat volgens de regel van Zaitsev vooral?',hint:'Zaitsev: meestal ontstaat vooral het alkeen met de meeste alkylgroepen aan de C=C.',
        opties:[opt('Het meer gesubstitueerde alkeen',true,'Klopt.'),opt('Het minder gesubstitueerde alkeen',false,'Zaitsev: het stabielere, meer gesubstitueerde alkeen is meestal het hoofdproduct.')]},
      {id:'zaitsev',vraag:`${z.naam} (${z.formule}) reageert met NaOCH₂CH₃ in ethanol (E2). Wat is het hoofdproduct?`,hint:'Tel de alkylgroepen aan de dubbele binding.',
        opties:[opt(`${z.hoofd} (${z.hoofdF})`,true,'Klopt: dit alkeen heeft meer alkylgroepen aan de C=C.'),opt(`${z.neven} (${z.nevenF})`,false,'Dit alkeen ontstaat ook, maar minder: er zitten minder alkylgroepen aan de C=C.'),opt('Beide evenveel',false,'Eliminatie geeft meestal een mengsel, maar volgens Zaitsev overheerst het meer gesubstitueerde alkeen.')]},
    ],uitleg:`Hoofdproduct: ${z.hoofd}.`};
  }
  const lijst=(stereoLijst[soort]??=ZEKER().filter(c=>{const v=K.voorspel(c.s,c.r);return v.stereo&&(soort==='sn2'?v.mech[0]==='SN2':v.mech[0]==='SN1');}));
  const c=kies(r,lijst),s=K.substraat(c.s),g=K.reagens(c.r),v=K.voorspel(c.s,c.r),st=v.stereo,hoofd=v.p.find(p=>p.hoofd);
  const opties=soort==='sn2'?['R','S','racemisch (R en S)']:['R','S','racemisch (R en S)'];
  const juist=st.na==='racemisch'?'racemisch (R en S)':st.na;
  return {niveau:'product',s,g,v,stappen:[
    {id:'route',hulp:[0,1],vraag:`${s.naam} + ${g.naam} verloopt via ${v.mech[0]}. Wat gebeurt er met de ruimtelijke bouw?`,hint:'SN2: het nucleofiel komt van de achterkant. SN1: een vlak carbokation, aanval van twee kanten.',
      opties:[opt('Inversie',v.mech[0]==='SN2',v.mech[0]==='SN2'?'Klopt: het nucleofiel komt van de achterkant en de andere drie groepen klappen om.':'Bij SN1 is het carbokation vlak. Het nucleofiel kan van twee kanten komen.'),
              opt('Vooral racemisatie',v.mech[0]==='SN1',v.mech[0]==='SN1'?'Klopt: het vlakke kation wordt van twee kanten aangevallen (vaak met iets meer inversie).':'Bij SN2 is er geen kation: het nucleofiel komt van de achterkant. Dat geeft inversie.'),
              opt('Behoud van configuratie',false,v.mech[0]==='SN2'?'Bij SN2 komt het nucleofiel van de achterkant: inversie.':'Bij SN1 ontstaat een vlak kation: vooral racemisatie.')]},
    {id:'config',vraag:`Het substraat is ${st.voor}. Wat is de configuratie van het product ${hoofd.naam}?`,hint:'Inversie is een ruimtelijke omklap. Bepaal R/S daarna opnieuw: de prioriteiten kunnen veranderen.',
      opties:opties.map(x=>opt(x,x===juist,x===juist?(soort==='sn2'?`Klopt: inversie, en volgens de CIP-regels is dat hier ${st.na}.`:'Klopt (vooral; vaak iets meer inversie).'):soort==='sn2'?(x==='racemisch (R en S)'?'Bij SN2 ontstaat geen kation: er is één product, omgeklapt.':`Inversie is een ruimtelijke omklap; het label R/S bepaal je daarna opnieuw met de CIP-regels. Hier wordt het ${st.na}.`):'Via het vlakke kation ontstaan beide configuraties.'))},
  ],uitleg:`${s.naam} → ${hoofd.naam}: ${st.na==='racemisch'?'vooral racemisch':st.na+' (inversie)'}.`};
}
const MAKER={klasse:vraagKlasse,reagens:vraagReagens,mech:vraagMech,snelheid:vraagSnelheid,product:vraagProduct};
function maakEen(niveau,r){return MAKER[niveau==='mix'?kies(r,['mech','mech','snelheid','product','klasse','reagens']):niveau](r);}
/* Geen herhaling (zoals Stereochemie en #1566): de app geeft {vorige, gezien} mee.
   Dezelfde vraag komt nooit direct terug; binnen een ronde liefst ook niet. */
const sleutelDeel=x=>x==null?'':typeof x==='object'?(x.id??JSON.stringify(x)):String(x);
export function vraagSleutel(v){return [v.niveau,v.titel,v.m,v.phi,v.ring,v.markeer,v.a,v.r,v.antwoord,v.stappen.at(-1).vraag].map(sleutelDeel).join('|');}
export function maakVraag(niveau,r=Math.random,vermijd){
  if(!vermijd)return maakEen(niveau,r);
  let v,reserve=null;
  for(let k=0;k<40;k++){v=maakEen(niveau,r);const s=vraagSleutel(v);if(s===vermijd.vorige)continue;if(!vermijd.gezien||!vermijd.gezien.has(s))return v;reserve??=v;}
  return reserve||v;
}
export const stappenBij=(v,hulp)=>v.stappen.filter((s,i)=>i===v.stappen.length-1||!s.hulp||s.hulp.includes(hulp));
export function pasHulpAan(hulp,reeks,goed){
  if(!goed)return {hulp:Math.max(0,hulp-1),reeks:0};
  reeks++;if(hulp===0&&reeks>=2)return {hulp:1,reeks:0};if(hulp===1&&reeks>=3)return {hulp:2,reeks:0};return {hulp,reeks};
}
