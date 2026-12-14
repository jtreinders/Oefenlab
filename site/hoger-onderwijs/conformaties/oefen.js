/* =====================================================================
   Conformaties – vragen voor Oefenen. Geen DOM.
   Opzet zoals bij Stereochemie: stappen met keuzeopties, precies één goed
   antwoord in de eindvraag, foute opties zijn denkfouten met uitleg.
   hulp: bij welke hulpstand een stap meedoet (0 Met hulp, 1 Minder hulp,
   2 Zelfstandig); de laatste stap doet altijd mee.
   ===================================================================== */
import * as K from './kern.js';

export const NIVEAUS=[
  {id:'stand',titel:'Standen herkennen',zin:'Gestaffeld of verduisterd? Anti of gauche?',vb:'Newman-projectie van butaan'},
  {id:'energie',titel:'Spanning uitrekenen',zin:'Tel de interacties en gebruik tabel 3.5.',vb:'2 × H↔CH₃ + H↔H = 16 kJ/mol'},
  {id:'axiaal',titel:'Axiaal of equatoriaal',zin:'Herken de posities in de stoel, ook na omklappen.',vb:'Axiaal omhoog wordt equatoriaal omhoog.'},
  {id:'mono',titel:'Eén groep aan de ring',zin:'Hoeveel stabieler is equatoriaal? Hoeveel procent?',vb:'Methyl: 2 × 3,8 = 7,6 kJ/mol'},
  {id:'di',titel:'Twee groepen: cis en trans',zin:'Welke stoel heeft de voorkeur?',vb:'trans-1,2-dimethyl: beide equatoriaal'},
  {id:'mix',titel:'Alles door elkaar',zin:'Vragen uit alle niveaus.',vb:'De eindtoets van dit onderdeel.'},
];
export const RONDE=10,BEHEERST=8;

const kies=(r,l)=>l[Math.floor(r()*l.length)];
function schud(r,l){const a=[...l];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const opt=(t,goed,uitleg='')=>({t,goed,uitleg});
const kJ=x=>K.komma(x)+' kJ/mol';
const PAAR={HH:'H↔H',HCH3:'H↔CH₃',CH3CH3:'CH₃↔CH₃'};
function uniek(r,goed,fout,n=4){ // goed + afleiders zonder dubbele tekst
  const gezien=new Set([goed.t]),uit=[goed];
  for(const f of fout){if(uit.length>=n)break;if(gezien.has(f.t))continue;gezien.add(f.t);uit.push(f);}
  return schud(r,uit);
}

/* ---------- 1. standen ---------- */
function vraagStand(r){
  const id=kies(r,['butaan','butaan','butaan','ethaan','propaan']),m=K.keten(id),phi=kies(r,[0,60,120,180,240,300]);
  const n=K.standNaam(m,phi),stappen=[];
  const gv=opt('Gestaffeld',n.stand==='gestaffeld',n.stand==='gestaffeld'?'Klopt: de achterste bindingen liggen precies tussen de voorste in.':'De achterste bindingen liggen precies tussen de voorste in: dat is gestaffeld.');
  const vv=opt('Verduisterd',n.stand==='verduisterd',n.stand==='verduisterd'?'Klopt: de achterste bindingen liggen achter de voorste.':'Hier liggen de achterste bindingen achter de voorste: dat is verduisterd.');
  const st={id:'stand',vraag:'Is dit een gestaffelde of een verduisterde stand?',hint:'Liggen de achterste bindingen tussen de voorste in (gestaffeld) of erachter (verduisterd)?',opties:[gv,vv]};
  if(id==='butaan'){
    const NAMEN=['anti','gauche','verduisterd','volledig verduisterd'],U={anti:'Anti: de twee CH₃-groepen staan 180° uit elkaar.',gauche:'Gauche: de CH₃-groepen staan 60° uit elkaar, gestaffeld.',verduisterd:'Verduisterd: CH₃ staat achter H (120°).','volledig verduisterd':'Volledig verduisterd: CH₃ staat precies achter CH₃ (0°).'};
    stappen.push({...st,hulp:[0,1]});
    stappen.push({id:'naam',vraag:'Hoe heet deze stand van butaan?',hint:'Kijk naar de hoek tussen de twee CH₃-groepen: 0°, 60°, 120° of 180°.',
      opties:NAMEN.map(x=>opt(x,x===n.naam,x===n.naam?'Klopt.':U[n.naam]))});
  }else stappen.push(st);
  return {niveau:'stand',soort:'keten',m,phi,stappen};
}

/* ---------- 2. energie ---------- */
function beschrijf(lijst){
  const tel={};for(const x of lijst){const k=x.soort==='gauche'?'CH₃↔CH₃ gauche':PAAR[x.paar]+' verduisterd';tel[k]=(tel[k]||0)+1;}
  const s=Object.entries(tel).map(([k,n])=>`${n} × ${k}`).join(', ');return s||'geen';
}
function vraagEnergie(r){
  const id=kies(r,['propaan','butaan','butaan','2-methylbutaan','2,3-dimethylbutaan','2,2-dimethylbutaan']),m=K.keten(id);
  const phi=kies(r,[0,60,120,180,240,300]),ia=K.interacties(m,phi),E=K.tabelEnergie(m,phi);
  const ecl=ia.filter(x=>x.soort==='verduisterd'),g=ia.filter(x=>x.soort==='gauche');
  const fout=[];
  if(g.length)fout.push(opt(kJ(E-3.8*g.length),false,'Je vergat de gauche-interactie(s) tussen CH₃-groepen: 3,8 kJ/mol per stuk.'));
  if(ecl.length)fout.push(opt(kJ(4*ecl.length+3.8*g.length),false,'Elke verduisterde interactie telde je als H↔H (4,0). Gebruik de waarde per paar uit tabel 3.5.'));
  if(ecl.some(x=>x.paar==='CH3CH3'))fout.push(opt(kJ(E-11+3.8),false,'CH₃↔CH₃ verduisterd kost 11 kJ/mol, niet 3,8 (dat is gauche).'));
  if(ecl.some(x=>x.paar==='HCH3'))fout.push(opt(kJ(E-2*ecl.filter(x=>x.paar==='HCH3').length),false,'H↔CH₃ verduisterd kost 6,0 kJ/mol, niet 4,0.'));
  if(!ia.length)fout.push(opt(kJ(3.8),false,'Hier staan geen CH₃-groepen gauche en is niets verduisterd.'));
  fout.push(opt(kJ(E+3.8),false,'Tel de interacties nog eens precies na.'),opt(kJ(Math.max(0,E-4)),false,'Tel de interacties nog eens precies na.'),opt(kJ(E+6),false,'Tel de interacties nog eens precies na.'));
  // stap: welke interacties
  const goedB=beschrijf(ia),alt=[];
  if(g.length)alt.push(beschrijf(ia.filter(x=>x.soort!=='gauche')));
  if(ecl.length){alt.push(beschrijf(ecl.map(x=>({...x,paar:'HH'})).concat(g)));alt.push(beschrijf(ecl.slice(1).concat(g)));}
  else alt.push(beschrijf(g.concat([{soort:'gauche',paar:'CH3CH3'}])));
  alt.push('3 × H↔H verduisterd');
  return {niveau:'energie',soort:'keten',m,phi,stappen:[
    {id:'welk',hulp:[0],vraag:'Welke interacties zie je in deze stand?',hint:'Verduisterd: tel elk paar voor-achter dat precies achter elkaar staat. Gestaffeld: tel CH₃-groepen die 60° uit elkaar staan (gauche).',
      opties:uniek(r,opt(goedB,true,'Klopt.'),alt.map(t=>opt(t,false,'Kijk per voorste groep welke groep er precies achter (of 60° ernaast) staat.')))},
    {id:'E',vraag:'Hoeveel spanning heeft deze stand volgens tabel 3.5?',hint:'H↔H verduisterd 4,0 · H↔CH₃ verduisterd 6,0 · CH₃↔CH₃ verduisterd 11 · CH₃↔CH₃ gauche 3,8 kJ/mol.',
      opties:uniek(r,opt(kJ(E),true,'Klopt.'),fout)},
  ],uitleg:`${beschrijf(ia)}: ${kJ(E)}.`};
}

/* ---------- 3. axiaal ---------- */
function vraagAxiaal(r){
  const s=kies(r,[1,-1]),k=Math.floor(r()*6),kant=kies(r,['boven','onder']),ax=K.isAxiaal(s,k,kant);
  const na=r()<.4,goed=na?!ax:ax,woord=b=>b?'Axiaal':'Equatoriaal';
  const stappen=[];
  if(!na){
    stappen.push({id:'richting',hulp:[0],vraag:'Wijst de gekleurde binding (bijna) recht omhoog of omlaag?',hint:'Axiale bindingen staan evenwijdig aan de as van de ring.',
      opties:[opt('Ja',ax,ax?'Klopt.':'Kijk nog eens: deze binding wijst schuin naar buiten.'),opt('Nee',!ax,ax?'Deze binding staat juist evenwijdig aan de as.':'Klopt.')]});
    stappen.push({id:'ax',vraag:'Is de gekleurde positie axiaal of equatoriaal?',hint:'Axiaal = evenwijdig aan de as van de ring. Equatoriaal = schuin naar buiten, rond de "evenaar".',
      opties:[true,false].map(b=>opt(woord(b),b===ax,b===ax?'Klopt.':`Deze binding wijst ${ax?'recht omhoog of omlaag':'schuin naar buiten'}: ${woord(ax).toLowerCase()}.`))});
  }else{
    stappen.push({id:'kant',hulp:[0,1],vraag:'De ring klapt om. Blijft de gekleurde groep aan dezelfde kant (boven of onder) van de ring?',hint:'Bij omklappen breekt geen enkele binding.',
      opties:[opt('Ja',true,'Klopt: een groep die boven zit, blijft boven.'),opt('Nee',false,'Bij omklappen breekt geen binding. De groep blijft aan dezelfde kant; alleen axiaal en equatoriaal wisselen.')]});
    stappen.push({id:'na',vraag:`Deze positie is nu ${woord(ax).toLowerCase()}. Wat is hij na omklappen?`,hint:'Bij omklappen wordt elke axiale positie equatoriaal en omgekeerd.',
      opties:[true,false].map(b=>opt(woord(b),b===!ax,b===!ax?'Klopt.':'Bij omklappen wisselen axiaal en equatoriaal altijd.'))});
  }
  return {niveau:'axiaal',soort:'stoel',ring:K.ring('cyclohexaan'),s,markeer:{k,kant},stappen};
}

/* ---------- 4. één groep ---------- */
function vraagMono(r){
  const mono=K.RINGEN.filter(x=>x.sub.length===1),rg=kies(r,mono),g=rg.sub[0][1],a=K.DIAXIAAL[g],dE=2*a;
  const T=K.GROEP_TEKST[g],s=kies(r,[1,-1]);
  const pct=x=>`${Math.round(K.percentage(x))} %`;
  const wilPct=K.percentage(dE)<99.5&&Math.round(K.percentage(dE))!==Math.round(K.percentage(a))&&r()<.5;
  const stap1={id:'aantal',hulp:[0],vraag:`Met hoeveel axiale H-atomen heeft een axiale ${T}-groep een 1,3-diaxiale interactie?`,hint:'Kijk drie C-atomen verder, aan dezelfde kant van de ring.',
    opties:['1','2','3'].map(x=>opt(x,x==='2',x==='2'?'Klopt: met de axiale H-atomen op C3 en C5.':'Een axiale groep op C1 ziet de axiale H-atomen op C3 en C5: twee.'))};
  if(wilPct)return {niveau:'mono',soort:'stoel',ring:rg,s,stappen:[stap1,
    {id:'pct',vraag:`Hoeveel procent van de moleculen heeft ${T} equatoriaal bij 25 °C?`,hint:`ΔE = 2 × ${K.komma(a)} = ${K.komma(dE)} kJ/mol. Gebruik ΔE = −RT ln K, met R = 8,315 J/(K·mol) en T = 298 K.`,
      opties:uniek(r,opt(pct(dE),true,'Klopt.'),[opt(pct(a),false,'Je rekende met één 1,3-diaxiale interactie. Het zijn er twee: ΔE = 2 × '+K.komma(a)+' kJ/mol.'),opt('50 %',false,'Dan zouden beide stoelen even stabiel zijn. Equatoriaal is stabieler.'),opt(pct(dE*2),false,'Je telde vier interacties. Een axiale groep heeft er twee.')])}],uitleg:`ΔE = ${kJ(dE)}: K = e^(ΔE/RT), dus ${pct(dE)} equatoriaal.`};
  return {niveau:'mono',soort:'stoel',ring:rg,s,stappen:[stap1,
    {id:'dE',vraag:`Hoeveel kJ/mol is ${rg.naam} stabieler met ${T} equatoriaal dan axiaal?`,hint:`Tabel 4.1 geeft de spanning per interactie met één H: ${T} = ${K.komma(a)} kJ/mol.`,
      opties:uniek(r,opt(kJ(dE),true,'Klopt.'),[opt(kJ(a),false,'Tabel 4.1 geeft de waarde per interactie. Er zijn twee 1,3-diaxiale interacties: verdubbel.'),opt(kJ(3*a),false,'Een axiale groep heeft twee 1,3-diaxiale interacties, niet drie.'),opt(kJ(4*a),false,'Je telde dubbel. Twee interacties maal de waarde uit tabel 4.1.'),opt(kJ(0),false,'Axiaal en equatoriaal zijn niet even stabiel.')])}],uitleg:`2 × ${K.komma(a)} = ${kJ(dE)}.`};
}

/* ---------- 5. twee groepen ---------- */
function stoelTekst(r,stoel){return stoel.posities.map(p=>`${K.GROEP_TEKST[p.g]} ${p.axiaal?'axiaal':'equatoriaal'}`).join(', ');}
function vraagDi(r){
  const rg=K.ring(kies(r,['cis12','trans12','cis14','trans14','tbu4cl'])),v=K.vergelijk(rg),beste=v.beste===1?v.a:v.b,slecht=v.beste===1?v.b:v.a;
  const zelfde=v.a.posities.every(p=>p.axiaal===v.a.posities[0].axiaal);
  const patroon=zelfde?'a,a of e,e':'a,e of e,a';
  const goedT=v.dE===0?'Geen voorkeur: beide stoelen even stabiel':`${stoelTekst(rg,beste)} · ${kJ(v.dE)} stabieler`;
  const fout=[];
  if(v.dE===0){fout.push(opt(`${stoelTekst(rg,v.a)} · ${kJ(7.6)} stabieler`,false,'In beide stoelen staat één groep axiaal en één equatoriaal. Ze zijn even stabiel.'));}
  else{
    fout.push(opt(`${stoelTekst(rg,slecht)} · ${kJ(v.dE)} stabieler`,false,'Een groep staat liever equatoriaal: axiaal geeft 1,3-diaxiale spanning.'));
    fout.push(opt('Geen voorkeur: beide stoelen even stabiel',false,'De twee stoelen hebben niet dezelfde axiale groepen.'));
    if(rg.id==='trans12')fout.push(opt(`${stoelTekst(rg,beste)} · ${kJ(15.2)} stabieler`,false,'Vergeet de gauche-interactie (3,8) tussen de twee equatoriale CH₃-groepen niet: 15,2 − 3,8 = 11,4.'));
    fout.push(opt(`${stoelTekst(rg,beste)} · ${kJ(v.dE/2)} stabieler`,false,'Tabel 4.1 geeft de waarde per interactie met één H. Elke axiale groep heeft er twee.'));
  }
  return {niveau:'di',soort:'stoel',ring:rg,s:kies(r,[1,-1]),stappen:[
    {id:'patroon',hulp:[0,1],vraag:`Hoe staan de groepen van ${rg.naam} in de twee stoelen?`,hint:'Cis = aan dezelfde kant van de ring. Bij 1,2 en 1,4 is cis: één axiaal, één equatoriaal.',
      opties:['a,a of e,e','a,e of e,a'].map(x=>opt(x,x===patroon,x===patroon?'Klopt.':`Bij ${rg.naam} is het ${patroon}. Klap de ring in gedachten om.`))},
    {id:'voorkeur',vraag:'Welke stoel heeft de voorkeur, en hoeveel scheelt het?',hint:'Per axiale groep: 2 × de waarde uit tabel 4.1. Twee naburige CH₃-groepen die niet allebei axiaal staan: +3,8 (gauche).',
      opties:uniek(r,opt(goedT,true,'Klopt.'),fout)},
  ],uitleg:v.dE?`Stoel met ${stoelTekst(rg,beste)}: ${kJ(beste.E)}; de andere: ${kJ(slecht.E)}. Verschil ${kJ(v.dE)}.`:`Beide stoelen: ${kJ(v.a.E)}.`};
}

const MAKER={stand:vraagStand,energie:vraagEnergie,axiaal:vraagAxiaal,mono:vraagMono,di:vraagDi};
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
