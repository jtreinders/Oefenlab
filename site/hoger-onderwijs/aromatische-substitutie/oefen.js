/* =====================================================================
   Aromatische substitutie – vragen voor Oefenen. Geen DOM.
   Alleen vragen die eenduidig uit H16 volgen (geen Friedel-Crafts op
   fenol, anisool of acetanilide; geen rangorde binnen een klasse).
   ===================================================================== */
import * as K from './kern.js';

export const NIVEAUS=[
  {id:'elektrofiel',titel:'Het elektrofiel',zin:'Welk deeltje valt de ring aan?',vb:'HNO₃ + H₂SO₄ → NO₂⁺'},
  {id:'klasse',titel:'Soort substituent',zin:'Activerend of deactiverend? Ortho/para of meta?',vb:'–OH: ortho/para, activerend'},
  {id:'plaats',titel:'Waar komt de nieuwe groep?',zin:'Voorspel de plaats van de substitutie.',vb:'nitrobenzeen + Br₂ → meta'},
  {id:'snelheid',titel:'Sneller of langzamer?',zin:'Vergelijk de reactiesnelheid met benzeen.',vb:'tolueen reageert sneller'},
  {id:'fc',titel:'Friedel-Crafts',zin:'Lukt de reactie? Wat gaat er mis?',vb:'nitrobenzeen: geen reactie'},
  {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle niveaus.',vb:'De eindtoets van dit onderdeel.'},
];
export const RONDE=10,BEHEERST=8;
const kies=(r,l)=>l[Math.floor(r()*l.length)];
function schud(r,l){const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const opt=(t,goed,uitleg='')=>({t,goed,uitleg});
function uniek(r,goed,fout,n=4){const z=new Set([goed.t]),uit=[goed];for(const f of schud(r,fout)){if(uit.length>=n)break;if(!z.has(f.t)){z.add(f.t);uit.push(f);}}return schud(r,uit);}
const MET=K.SUBSTRATEN.filter(s=>s.klasse);

function vraagElektrofiel(r){
  const re=kies(r,K.REACTIES);
  return {niveau:'elektrofiel',s:'benzeen',r:re.id,titel:`benzeen + ${re.reagens}`,stappen:[
    {id:'e',vraag:`Welk elektrofiel valt de ring aan bij ${re.naam} (${re.reagens})?`,hint:'Het reagens met de katalysator levert een deeltje dat elektronen zoekt (een elektrofiel). Kijk welke groep er straks aan de ring zit.',
      opties:uniek(r,opt(re.eNaam,true,'Klopt.'),K.REACTIES.filter(x=>x.id!==re.id).map(x=>opt(x.eNaam,false,`Dat hoort bij ${x.naam}. Bij ${re.reagens}: ${re.eNaam}.`)))},
  ],uitleg:re.vorming};
}
function vraagKlasse(r){
  const s=kies(r,MET);
  const vp=s.vp?'ja':'nee';
  return {niveau:'klasse',s:s.id,titel:`${s.naam} (${s.y})`,stappen:[
    {id:'vp',hulp:[0],vraag:`Heeft het atoom van ${s.y} dat aan de ring zit een vrij elektronenpaar?`,hint:'O, N en halogenen aan de ring hebben een vrij elektronenpaar. Bij C=O, C≡N en NO₂ zit er een positief gepolariseerd atoom aan de ring.',
      opties:schud(r,[opt('ja',s.vp,s.vp?'Klopt.':`Nee: het atoom aan de ring heeft geen vrij elektronenpaar.`),opt('nee',!s.vp,!s.vp?'Klopt.':`Wel: ${s.y} heeft een vrij elektronenpaar aan de ring.`)])},
    {id:'klasse',vraag:`Wat voor substituent is ${s.y}?`,hint:'Figuur 16.12: alle activerende groepen zijn ortho/para-sturend. Halogenen zijn de uitzondering: ortho/para, maar deactiverend. Alle andere deactiverende groepen sturen naar meta.',
      opties:schud(r,Object.entries(K.KLASSE_TEKST).map(([k,t])=>opt(t,k===s.klasse,k===s.klasse?'Klopt.':`${s.y} is ${K.KLASSE_TEKST[s.klasse]}.`)))},
  ],uitleg:`${s.y} is ${K.KLASSE_TEKST[s.klasse]}.`};
}
const PLEK=['ortho en para','meta','overal gelijk (alle zes posities zijn gelijk)'];
function vraagPlaats(r){
  const s=kies(r,[...MET,...MET,K.substraat('benzeen')]),re=kies(r,K.REACTIES.filter(x=>!x.fc));
  const v=K.voorspel(s.id,re.id);
  return {niveau:'plaats',s:s.id,r:re.id,titel:`${s.naam} + ${re.reagens}`,stappen:[
    {id:'klasse',hulp:[0,1],vraag:s.y?`Wat voor substituent is ${s.y}?`:'Heeft benzeen al een substituent?',hint:'Ortho/para-sturend: alkyl, OH, OR, NHCOR en de halogenen. Meta-sturend: C=O-groepen, CN, NO₂.',
      opties:s.y?schud(r,Object.entries(K.KLASSE_TEKST).map(([k,t])=>opt(t,k===s.klasse,k===s.klasse?'Klopt.':`${s.y} is ${K.KLASSE_TEKST[s.klasse]}.`))):schud(r,[opt('nee',true,'Klopt.'),opt('ja',false,'Benzeen heeft alleen H-atomen.')])},
    {id:'plek',vraag:`Waar komt ${re.e} terecht bij ${s.naam}?`,hint:'Kijk naar het σ-complex: waar staat de positieve lading, en helpt of hindert de substituent daar?',
      opties:schud(r,PLEK.map(p=>opt(p,p===v.plek,p===v.plek?'Klopt.':`Bij ${s.naam}: ${v.plek}.`)))},
  ],uitleg:`${v.reden.split('.')[0]}. Plaats: ${v.plek}.${v.tabel?` Bij nitrering (tabel 16.1): ortho ${v.tabel.o}%, meta ${v.tabel.m}%, para ${v.tabel.p}%.`:''}`};
}
function vraagSnelheid(r){
  if(r()<.5){const s=kies(r,MET),snel=s.klasse==='op-act';
    return {niveau:'snelheid',s:s.id,r:'nitr',titel:`${s.naam} + HNO₃/H₂SO₄`,stappen:[
      {id:'snel',vraag:`Reageert ${s.naam} sneller of langzamer dan benzeen?`,hint:'Activerende groepen geven elektronen aan de ring; deactiverende groepen (ook halogenen) trekken elektronen weg.',
        opties:schud(r,[opt('sneller dan benzeen',snel,snel?'Klopt.':`${s.y} is deactiverend: langzamer.`),opt('langzamer dan benzeen',!snel,!snel?'Klopt.':`${s.y} is activerend: sneller.`)])}],
      uitleg:`${s.y} is ${K.KLASSE_TEKST[s.klasse]}. (Bij nitrering: –OH ongeveer 1000 keer sneller, –NO₂ meer dan 10 miljoen keer langzamer dan benzeen.)`};}
  const a=kies(r,MET.filter(x=>x.klasse==='op-act')),b=kies(r,MET.filter(x=>x.klasse!=='op-act'));
  const [x,y]=schud(r,[a,b]);
  return {niveau:'snelheid',s:a.id,r:'nitr',titel:`${x.naam} of ${y.naam}?`,stappen:[
    {id:'welke',vraag:`Welke stof reageert sneller bij nitrering?`,hint:'Een activerende groep maakt de ring rijker aan elektronen.',
      opties:schud(r,[opt(`${a.naam} (${a.y})`,true,'Klopt.'),opt(`${b.naam} (${b.y})`,false,`${b.y} is deactiverend, ${a.y} is activerend.`)])}],
    uitleg:`${a.y} is activerend, ${b.y} is deactiverend.`};
}
function vraagFC(r){
  const mogelijk=K.SUBSTRATEN.filter(s=>K.voorspel(s.id,'alk').reactie!==null);
  const s=kies(r,mogelijk),re=K.reactie(kies(r,['alk','acyl'])),v=K.voorspel(s.id,re.id),lukt=v.reactie;
  const st=[{id:'lukt',vraag:`Treedt ${re.naam} (${re.reagens}) op bij ${s.naam}?`,hint:'Figuur 16.9: geen Friedel-Crafts als de ring een sterk elektronenzuigende groep heeft (C=O, CN, NO₂, SO₃H).',
    opties:schud(r,[opt('ja',lukt,lukt?'Klopt.':v.reden),opt('nee, geen reactie',!lukt,!lukt?'Klopt.':`Wel: ${s.y||'benzeen'} maakt de ring niet te elektronenarm.`)])}];
  if(lukt&&r()<.6)st.push(re.id==='alk'
    ?{id:'probleem',vraag:'Wat is een bekend probleem van Friedel-Crafts-alkylering?',hint:'Een alkylgroep is activerend. Wat betekent dat voor het product?',
      opties:schud(r,[opt('het product reageert verder: polyalkylering',true,'Klopt.'),opt('de reactie is omkeerbaar',false,'Dat geldt voor sulfonering.'),opt('er komt maar één groep op',false,'Dat geldt voor acylering.'),opt('er ontstaat altijd meta-product',false,'Alkyl is ortho/para-sturend.')])}
    :{id:'probleem',vraag:'Waarom komt er bij acylering maar één acylgroep op de ring?',hint:'Is de acylgroep (een keton) activerend of deactiverend?',
      opties:schud(r,[opt('de acylgroep is deactiverend',true,'Klopt.'),opt('AlCl₃ is op na één stap',false,'Nee: de acylgroep (C=O) maakt de ring elektronenarm.'),opt('het acyliumion legt zich om',false,'Een acyliumion legt zich juist níet om.'),opt('de reactie is omkeerbaar',false,'Dat geldt voor sulfonering.')])});
  return {niveau:'fc',s:s.id,r:re.id,titel:`${s.naam} + ${re.reagens}`,stappen:st,uitleg:v.reden};
}
const MAKER={elektrofiel:vraagElektrofiel,klasse:vraagKlasse,plaats:vraagPlaats,snelheid:vraagSnelheid,fc:vraagFC};
function maakEen(niveau,r){return MAKER[niveau==='mix'?kies(r,Object.keys(MAKER)):niveau](r);}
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
