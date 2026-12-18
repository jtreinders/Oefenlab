/* =====================================================================
   Additie aan alkenen – vragen voor Oefenen. Geen DOM.
   Opzet zoals bij Reactiemechanismen en Spectroscopie.
   ===================================================================== */
import * as K from './kern.js';

export const NIVEAUS=[
  {id:'kation',titel:'Het carbokation',zin:'Welk carbokation ontstaat er bij HBr of H₂O met zuur?',vb:'2-methylpropeen → (CH₃)₃C⁺'},
  {id:'product',titel:'Het product',zin:'Welk product ontstaat er?',vb:'propeen + HBr → 2-broompropaan'},
  {id:'wijze',titel:'Regel en kant',zin:'Markovnikov of niet? Syn of anti?',vb:'BH₃: anti-Markovnikov, syn'},
  {id:'stereo',titel:'Stereochemie van het product',zin:'Racemisch, meso, trans of geen stereocentrum?',vb:'(E)-but-2-een + Br₂ → meso'},
  {id:'reagens',titel:'Welk reagens?',zin:'Van alkeen naar product: kies het reagens.',vb:'propeen → propaan-1-ol: BH₃'},
  {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle niveaus.',vb:'De eindtoets van dit onderdeel.'},
];
export const RONDE=10,BEHEERST=8;

const kies=(r,l)=>l[Math.floor(r()*l.length)];
function schud(r,l){const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const opt=(t,goed,uitleg='')=>({t,goed,uitleg});
function uniek(r,goed,fout,n=4){const z=new Set([goed.t]),uit=[goed];for(const f of schud(r,fout)){if(uit.length>=n)break;if(!z.has(f.t)){z.add(f.t);uit.push(f);}}return schud(r,uit);}
const COMBI=K.ALKENEN.flatMap(a=>K.REAGENTIA.map(r=>({a:a.id,r:r.id})));
const kop=c=>`${K.alkeen(c.a).naam} + ${K.reagens(c.r).naam}`;
const stapToevoegen=(r,re)=>({id:'wat',hulp:[0],vraag:`Wat voegt ${re.naam} toe aan de dubbele binding?`,hint:'Kijk naar het reagens. Bij BH₃ gevolgd door H₂O₂ komt er uiteindelijk H en OH bij.',
  opties:uniek(r,opt(K.toevoeging(re),true,'Klopt.'),K.REAGENTIA.filter(x=>K.toevoeging(x)!==K.toevoeging(re)).map(x=>opt(K.toevoeging(x),false,`${re.naam} voegt ${K.toevoeging(re)} toe.`)))});

function vraagKation(r){
  const a=kies(r,K.ALKENEN.filter(x=>x.anti)),re=K.reagens(kies(r,['hbr','water']));
  const andere=K.ALKENEN.filter(x=>x.id!==a.id).flatMap(x=>[x.kation,x.anti]).filter(Boolean);
  return {niveau:'kation',a:a.id,r:re.id,titel:`${a.naam} + ${re.naam}`,stappen:[
    {id:'waar',hulp:[0,1],vraag:`Op welk C-atoom van de dubbele binding komt de H⁺?`,hint:'H⁺ gaat naar het C-atoom dat al de meeste H-atomen heeft. Dan blijft de positieve lading op het C-atoom met de meeste C-buren.',
      opties:schud(r,[opt('op het C-atoom met de meeste H-atomen',true,'Klopt.'),opt('op het C-atoom met de minste H-atomen',false,'Dan ontstaat het minder stabiele kation. H⁺ gaat naar het C-atoom met de meeste H-atomen.')])},
    {id:'kation',vraag:`Welk carbokation ontstaat bij ${a.naam} (${a.cond}) + ${re.naam}?`,hint:'Stabiliteit: tertiair > secundair > primair. Alkylgroepen stabiliseren de positieve lading.',
      opties:uniek(r,opt(a.kation,true,'Klopt.'),[opt(a.anti,false,`Dit kation is minder stabiel. Het meest stabiele is ${a.kation}.`),...andere.map(x=>opt(x,false,`Dit kation hoort bij een ander alkeen. Bij ${a.naam} ontstaat ${a.kation}.`)),opt('er ontstaat geen carbokation',false,`Bij ${re.naam} ontstaat wel een carbokation.`)])},
  ],uitleg:`Markovnikov: H⁺ gaat naar het C-atoom met de meeste H-atomen; zo ontstaat het stabielste carbokation, ${a.kation}.`};
}
function vraagProduct(r){
  const c=kies(r,COMBI),a=K.alkeen(c.a),re=K.reagens(c.r),p=K.PRODUCT[c.a][c.r];
  const fout=[...Object.values(K.PRODUCT[c.a]).map(x=>x.naam),K.VERKEERD[c.a]?.[c.r]].filter(x=>x&&x!==p.naam);
  return {niveau:'product',a:c.a,r:c.r,titel:kop(c),stappen:[stapToevoegen(r,re),
    {id:'product',vraag:`Welk product ontstaat uit ${a.naam} (${a.cond}) en ${re.naam}?`,hint:re.regel==='anti-Markovnikov'?'Hydroborering: OH komt op het minst gesubstitueerde C-atoom.':re.regel?'Markovnikov: H (of bij Br₂/H₂O: Br) komt op het C-atoom met de meeste H-atomen.':'Er komen twee dezelfde groepen bij.',
      opties:uniek(r,opt(p.naam,true,'Klopt.'),fout.map(x=>opt(x,false,x===K.VERKEERD[c.a]?.[c.r]?`Dat is de verkeerde regiochemie. ${re.regel==='anti-Markovnikov'?'BH₃ zet B (later OH) op het minst gesubstitueerde C.':'Markovnikov: de nieuwe groep komt op het meest gesubstitueerde C.'}`:`Dat product hoort bij een ander reagens. ${re.naam} voegt ${K.toevoeging(re)} toe.`)))},
  ],uitleg:`${a.naam} + ${re.naam} → ${p.naam} (${p.cond}).`};
}
function vraagWijze(r){
  const c=kies(r,COMBI),a=K.alkeen(c.a),re=K.reagens(c.r);
  const regel=re.regel&&!a.sym;
  const st=[];
  if(regel)st.push({id:'regel',vraag:`${re.naam} bij ${a.naam}: welke regiochemie?`,hint:'Bij HBr, zure hydratatie en vorming van een bromohydrine volgt de regiochemie Markovnikov. Bij hydroborering gevolgd door oxidatie komt OH op het minst gesubstitueerde C-atoom.',
    opties:uniek(r,opt(re.regel,true,'Klopt.'),['Markovnikov','anti-Markovnikov'].filter(x=>x!==re.regel).map(x=>opt(x,false,`${re.naam}: ${re.regel}.`)))});
  st.push({id:'kant',vraag:`Hoe komen de twee groepen erbij bij ${re.naam}?`,hint:'Carbokation: vlak, dus van beide kanten. Bromoniumion: de bovenkant is bezet, dus anti. Metaaloppervlak en BH₃: alles van één kant, dus syn.',
    opties:uniek(r,opt(K.WIJZE_TEKST[re.wijze],true,'Klopt.'),Object.entries(K.WIJZE_TEKST).filter(([k])=>k!==re.wijze).map(([k,t])=>opt(t,false,`${re.naam} verloopt via ${re.via}: ${K.WIJZE_TEKST[re.wijze]}.`)))});
  return {niveau:'wijze',a:c.a,r:c.r,titel:kop(c),stappen:st,uitleg:`${re.naam} verloopt via ${re.via}. ${regel?re.regel+'. ':''}${K.WIJZE_TEKST[re.wijze][0].toUpperCase()+K.WIJZE_TEKST[re.wijze].slice(1)}.`};
}
function vraagStereo(r){
  const zwaar=COMBI.filter(c=>K.PRODUCT[c.a][c.r].st!=='geen'),licht=COMBI.filter(c=>K.PRODUCT[c.a][c.r].st==='geen');
  const c=r()<.8?kies(r,zwaar):kies(r,licht),a=K.alkeen(c.a),re=K.reagens(c.r),p=K.PRODUCT[c.a][c.r];
  const opties=a.ring?['geen','trans','cis']:['geen','racemisch','meso'];
  return {niveau:'stereo',a:c.a,r:c.r,titel:kop(c),stappen:[
    {id:'kant',hulp:[0],vraag:`Hoe komen de groepen erbij bij ${re.naam}?`,hint:'Carbokation: van beide kanten. Bromoniumion: anti. H₂/Pd en BH₃: syn.',
      opties:uniek(r,opt(K.WIJZE_TEKST[re.wijze],true,'Klopt.'),Object.entries(K.WIJZE_TEKST).filter(([k])=>k!==re.wijze).map(([k,t])=>opt(t,false,`${re.naam}: ${K.WIJZE_TEKST[re.wijze]}.`)))},
    {id:'stereo',vraag:`${a.naam} + ${re.naam} geeft ${p.naam.replace(/^(meso-|trans-)/,'')}. Wat geldt voor de stereochemie?`,hint:a.ring?'In de ring: zitten de twee nieuwe groepen aan dezelfde kant (cis) of aan verschillende kanten (trans)? Let op: bij 1-methylcyclohexeen + BH₃ telt de CH₃ mee.':'Ontstaat er een stereocentrum? Twee stereocentra en een spiegelvlak: meso.',
      opties:uniek(r,opt(K.ST_TEKST[p.st],true,'Klopt.'),opties.filter(x=>x!==p.st).map(x=>opt(K.ST_TEKST[x],false,`Het product is: ${K.ST_TEKST[p.st]}${p.extra}.`)))},
  ],uitleg:`${p.naam}${p.extra}: ${K.ST_TEKST[p.st]}.`};
}
function vraagReagens(r){
  const naamTel={};for(const c of COMBI){const k=c.a+'|'+K.PRODUCT[c.a][c.r].naam;naamTel[k]=(naamTel[k]||0)+1;}
  const c=kies(r,COMBI.filter(c=>naamTel[c.a+'|'+K.PRODUCT[c.a][c.r].naam]===1)),a=K.alkeen(c.a),re=K.reagens(c.r),p=K.PRODUCT[c.a][c.r];
  return {niveau:'reagens',a:c.a,r:c.r,titel:`${a.naam} → ${p.naam}`,stappen:[
    {id:'wat',hulp:[0],vraag:`Wat is er bij ${a.naam} toegevoegd om ${p.naam} te krijgen?`,hint:'Vergelijk de formules: welke atomen zijn er bijgekomen?',
      opties:uniek(r,opt(K.toevoeging(re),true,'Klopt.'),K.REAGENTIA.filter(x=>K.toevoeging(x)!==K.toevoeging(re)).map(x=>opt(K.toevoeging(x),false,`Er zijn ${K.toevoeging(re)} bijgekomen.`)))},
    {id:'reagens',vraag:`Met welk reagens maak je ${p.naam} (${p.cond}) uit ${a.naam}?`,hint:'H en OH: Markovnikov (H₂O met zuur) of anti-Markovnikov (BH₃)? Br en OH: Br₂ met water.',
      opties:uniek(r,opt(re.naam,true,'Klopt.'),K.REAGENTIA.filter(x=>x.id!==re.id).map(x=>opt(x.naam,false,`Met ${x.naam} krijg je ${K.PRODUCT[c.a][x.id].naam}.`)))},
  ],uitleg:`${a.naam} + ${re.naam} → ${p.naam}.`};
}
const MAKER={kation:vraagKation,product:vraagProduct,wijze:vraagWijze,stereo:vraagStereo,reagens:vraagReagens};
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
