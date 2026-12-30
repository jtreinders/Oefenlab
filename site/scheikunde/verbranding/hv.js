/* Verbranden en blussen op havo/vwo: brandstoffen met zwavel, rekenen aan een verbranding, smog en zure depositie.
   Geen DOM. Getest met: node --test bronnen/tests/verbranding-hv.test.mjs
   Bron: syllabi scheikunde havo en vwo 2027: verbranding (R1), rekenen met mol en molair volume (Ch), zure depositie en smog (havo T3), emissies (T2/T5).
   Molair volume 24,5 dm³/mol bij 298 K en p₀ (Binas tabel 7A); molaire massa's volgens Binas tabel 99. */
const SUB='₀₁₂₃₄₅₆₇₈₉',sub=n=>n===1?'':String(n).split('').map(d=>SUB[d]).join('');
export const VM=24.5,O2=.21;
export const sig=x=>{const d=Math.max(0,2-Math.floor(Math.log10(Math.abs(x))+1e-9));return x.toFixed(d).replace('.',',');};
const ggd=(a,b)=>b?ggd(b,a%b):a,c1=n=>n===1?'':n+' ';
/* C_x H_y O_z S_s + O₂ → CO₂ + H₂O + SO₂, kloppend met hele getallen */
export function volledig({f,C:x=0,H:y=0,O:z=0,S:s=0}){for(let k=1;k<=4;k++){const o=k*(2*x+y/2+2*s-z);if(o%2||(k*y)%2)continue;const c=[k,o/2,k*x,k*y/2,k*s],g=c.reduce(ggd),[a,b,p,q,r]=c.map(v=>v/g);
  return {c:[a,b,p,q,r],vgl:`${c1(a)}${f} + ${c1(b)}O₂ → ${[[p,'CO₂'],[q,'H₂O'],[r,'SO₂']].filter(v=>v[0]).map(([n,t])=>c1(n)+t).join(' + ')}`};}}
export const MET_S=[
  {naam:'waterstofsulfide',f:'H₂S',H:2,S:1},{naam:'koolstofdisulfide',f:'CS₂',C:1,S:2},{naam:'methaanthiol (de geurstof in aardgas)',f:'CH₄S',C:1,H:4,S:1},
  {naam:'ethaanthiol',f:'C₂H₆S',C:2,H:6,S:1},{naam:'thiofeen (komt voor in aardolie)',f:'C₄H₄S',C:4,H:4,S:1},{naam:'zwavel',f:'S',S:1},
];
export const BRANDSTOF=[
  {id:'methaan',naam:'methaan',f:'CH₄',C:1,H:4,M:16.04,m:[2,4,8,10,20]},{id:'propaan',naam:'propaan',f:'C₃H₈',C:3,H:8,M:44.10,m:[5,10,22,50]},
  {id:'butaan',naam:'butaan',f:'C₄H₁₀',C:4,H:10,M:58.12,m:[5,10,25,50]},{id:'ethanol',naam:'ethanol',f:'C₂H₆O',C:2,H:6,O:1,M:46.07,m:[4,10,23,40]},
  {id:'octaan',naam:'octaan (benzine)',f:'C₈H₁₈',C:8,H:18,M:114.2,m:[10,25,50,100]},
];
export function reken(b,m){const v=volledig(b),n=m/b.M,o=n*v.c[1]/v.c[0],co2=n*v.c[2]/v.c[0];return {v,n,o,vO:o*VM,lucht:o*VM/O2,co2,mCO2:co2*44.01};}

/* ---------- vragen: {type,tekst,scene,na,steps:[{vraag,opts,goed,hint,uitleg}]} ---------- */
let RNG=Math.random;export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)],hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const stap=(vraag,goed,afl,hint,uitleg)=>{const opts=hussel([...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,4));return {vraag,opts,goed:opts.indexOf(goed),hint,uitleg};};
export const LEVELS=[
  {id:7,type:'zwavel',title:'Brandstof met zwavel',ex:'2 H₂S + 3 O₂ → 2 H₂O + 2 SO₂',desc:'Welke stoffen ontstaan er, en welke vergelijking klopt?',hv:true},
  {id:8,type:'mol',title:'Rekenen aan een verbranding',ex:'10 g propaan → 132 dm³ lucht',desc:'Reken met mol en molair volume uit hoeveel zuurstof en lucht er nodig is.',hv:true},
  {id:9,type:'smog',title:'Smog en zure depositie',ex:'SO₂ · NOₓ · fijnstof',desc:'Leg uit hoe luchtvervuiling ontstaat, wat het gevolg is en wat helpt.',hv:true},
];
const R={NO:'N₂ + O₂ → 2 NO',NO2:'2 NO + O₂ → 2 NO₂',SO3:'2 SO₂ + O₂ → 2 SO₃',H2SO4:'SO₃ + H₂O → H₂SO₄',KAT:'2 NO + 2 CO → N₂ + 2 CO₂',GIPS:'2 CaCO₃ + 2 SO₂ + O₂ → 2 CaSO₄ + 2 CO₂'};
export const REACTIES=R;
export const SMOG=[
  ['In een automotor wordt het heel heet. Er ontstaan stikstofoxiden.','Waar komt de stikstof vandaan?','uit de lucht',['uit de benzine','uit het koelwater','uit de katalysator'],'Lucht bestaat voor 78% uit stikstof.','Bij hoge temperatuur reageren stikstof en zuurstof uit de lucht: '+R.NO+'.','auto'],
  ['Stikstofmonoxide (NO) uit de uitlaat reageert in de lucht met zuurstof tot stikstofdioxide (NO₂).','Welke vergelijking klopt?',R.NO2,['NO + O₂ → NO₂','2 NO + 2 O₂ → 2 NO₂','NO + O₂ → 2 NO₂'],'Tel de N- en de O-atomen links en rechts.',R.NO2+'. NO en NO₂ heten samen NOₓ.','auto'],
  ['Zwaveldioxide wordt in de lucht omgezet in SO₃. Dat reageert met water.','Welk zuur ontstaat er?','zwavelzuur (H₂SO₄)',['zoutzuur (HCl)','salpeterzuur (HNO₃)','azijnzuur (CH₃COOH)'],'Tel de atomen van SO₃ en H₂O bij elkaar op.',R.H2SO4+'. Zwavelzuur maakt de regen zuur.','fabriek'],
  ['Zure stoffen komen met regen op de bodem, maar ook als gas of stof bij droog weer.','Hoe heet dit samen?','zure depositie',['zure regen','smog','het broeikaseffect'],'Zure regen is maar een deel hiervan.','Depositie betekent: neerslaan op de bodem. Dat kan nat (regen) en droog (gas en stof).','bodem'],
  ['Een meer in Zweden is zuur geworden, terwijl er geen fabrieken in de buurt zijn.','Hoe kan dat?','De wind heeft SO₂ en NOₓ uit andere landen meegevoerd.',['Het meer is te diep.','CO₂ uit de lucht maakt zwavelzuur.','Vissen maken het water zuur.'],'Gassen blijven niet boven de fabriek hangen.','SO₂ en NOₓ kunnen honderden kilometers ver komen.','bodem'],
  ['Op een windstille winterdag hangt er een grauwe mist boven een stad met veel kachels.','Welke stoffen spelen de hoofdrol bij deze smog?','zwaveldioxide, roet en fijnstof',['zuurstof en stikstof','koolstofdioxide en waterdamp','helium en argon'],'Denk aan het verbranden van hout en steenkool met weinig zuurstof.','Wintersmog ontstaat vooral uit SO₂, roet en fijnstof bij weinig wind.','fabriek'],
  ['Op een warme, zonnige dag ontstaat er ozon vlak boven de grond.','Uit welke stoffen ontstaat deze zomersmog?','uit stikstofoxiden en onverbrande koolwaterstoffen, onder invloed van zonlicht',['uit koolstofdioxide en water','uit zwavelzuur en kalk','uit de ozonlaag die naar beneden zakt'],'Het gaat om stoffen uit het verkeer.','Zonlicht zet reacties in gang tussen NOₓ en onverbrande koolwaterstoffen. Daarbij ontstaat ozon.','auto'],
  ['Hoog in de dampkring is ozon nuttig. Vlak boven de grond niet.','Waarom is ozon in smog schadelijk?','Het tast je luchtwegen aan.',['Het houdt uv-straling tegen.','Het verdringt alle zuurstof uit de lucht.','Het is een zuur.'],'Denk aan de adviezen om bij smog niet hard te sporten.','Ozon irriteert de luchtwegen. De ozonlaag hoog in de lucht houdt juist uv-straling tegen.','auto'],
  ['In de uitlaat van een benzineauto zit een katalysator. NO en CO reageren daar met elkaar.','Welke vergelijking klopt?',R.KAT,['NO + CO → N₂ + CO₂','2 NO + CO → N₂ + CO₂','2 NO + 2 CO → 2 N₂ + 2 CO₂'],'Er ontstaan stikstof en koolstofdioxide. Tel N, C en O.',R.KAT+'. Twee giftige gassen verdwijnen tegelijk.','auto'],
  ['Een katalysator zit jarenlang in de uitlaat van een auto.','Waarom hoeft hij niet steeds te worden bijgevuld?','Een katalysator wordt niet verbruikt.',['Hij wordt gevoed door de benzine.','Hij reageert maar met één molecuul.','Hij maakt zichzelf uit CO₂.'],'Wat is het kenmerk van een katalysator?','Een katalysator versnelt de reactie, maar wordt niet verbruikt.','auto'],
  ['Een kolencentrale leidt de rookgassen door een mengsel van kalk (CaCO₃) en water. Er ontstaat gips.','Welke stof wordt zo uit het rookgas gehaald?','zwaveldioxide',['stikstof','koolstofdioxide','waterdamp'],'Gips is CaSO₄. Welk atoom komt uit het rookgas?',R.GIPS+'. De zwavel zit nu in het gips.','fabriek'],
  ['Een schip vaart op stookolie met veel zwavel. De rederij wil minder zure depositie veroorzaken.','Wat helpt het best?','brandstof gebruiken waar de zwavel uit is gehaald',['het schip langzamer laden','de schoorsteen hoger maken','meer lucht bij de brandstof laten'],'Haal de oorzaak weg. Een hogere schoorsteen verplaatst het probleem.','Zonder zwavel in de brandstof ontstaat er geen SO₂.','fabriek'],
];
export function maakVraag(type){
  if(type==='zwavel'){const b=kies(MET_S),v=volledig(b),pr=[b.C&&'CO₂',b.H&&'H₂O','SO₂'].filter(Boolean),t=pr.join(' + '),c=v.c,P=[['CO₂',c[2]],['H₂O',c[3]],['SO₂',c[4]]].filter(x=>x[1]),mk=(a,o,p)=>`${c1(a)}${b.f} + ${c1(o)}O₂ → ${p.map(([n,k])=>c1(k)+n).join(' + ')}`;
    const fout=[mk(c[0],c[1]+1,P),mk(1,1,P.map(([n])=>[n,1])),mk(c[0],c[1]*2,P),mk(c[0]*2,c[1],P)].filter(x=>x!==v.vgl);
    return {sleutel:b.f,type,tekst:`${b.naam[0].toUpperCase()+b.naam.slice(1)} (${b.f}) verbrandt volledig.`,scene:['atomen',b.f,v.c,false],na:['atomen',b.f,v.c,true],
      steps:[stap('Welke stoffen ontstaan er?',t,['CO₂ + H₂O','CO₂ + H₂O + SO₂','H₂O + SO₂','CO₂ + SO₂','CO₂ + H₂O + S','SO₂','SO₂ + H₂'].filter(x=>x!==t),'Elk soort atoom krijgt zijn eigen oxide. C wordt CO₂, H wordt H₂O en S wordt SO₂.',`${b.f} + O₂ → ${t}`),
        stap('Welke vergelijking klopt?',v.vgl,fout,'Zorg eerst dat C, H en S kloppen. Tel daarna de O-atomen rechts en deel door 2.',v.vgl)]};}
  if(type==='smog'){const s=kies(SMOG);return {sleutel:s[0],type,tekst:s[0],scene:['lucht',s[6]],na:null,steps:[stap(s[1],s[2],s[3],s[4],s[5])]};}
  const b=kies(BRANDSTOF),m=kies(b.m),x=reken(b,m),[k,o]=x.v.c,doel=kies(['lucht','lucht','co2']);
  const s1=stap(`Hoeveel mol ${b.naam.split(' ')[0]} is ${m} g?`,`${sig(x.n)} mol`,[`${sig(m*b.M)} mol`,`${sig(b.M/m)} mol`,`${sig(x.n*2)} mol`],`n = m : M. Dus ${m} : ${b.M.toFixed(2).replace('.',',')}.`,`n = ${m} : ${b.M.toFixed(2).replace('.',',')} = ${sig(x.n)} mol`);
  if(doel==='co2'){const p=x.v.c[2];return {sleutel:b.f+m+'c',type,tekst:`Je verbrandt ${m} g ${b.naam} volledig: ${x.v.vgl}. M(${b.f}) = ${b.M.toFixed(2).replace('.',',')} g/mol, M(CO₂) = 44,01 g/mol.`,scene:['reken',b.id,m,0,'co2'],na:['reken',b.id,m,3,'co2'],
    steps:[s1,stap('Hoeveel mol CO₂ ontstaat er?',`${sig(x.co2)} mol`,[`${sig(x.n*k/p)} mol`,`${sig(x.o)} mol`,`${sig(x.n)} mol`,`${sig(x.n*2*p)} mol`,`${sig(m/44.01)} mol`],`Gebruik de molverhouding ${b.f} : CO₂ = ${k} : ${p}.`,`${sig(x.n)} × ${p}${k>1?' : '+k:''} = ${sig(x.co2)} mol`),
      stap('Hoeveel gram CO₂ is dat?',`${sig(x.mCO2)} g`,[`${sig(x.co2/44.01)} g`,`${sig(x.n*44.01)} g`,`${sig(x.co2*VM)} g`,`${sig(x.mCO2*2)} g`],'m = n × M. Reken door met het getal dat nog niet is afgerond.',`${sig(x.co2)} × 44,01 = ${sig(x.mCO2)} g`)]};}
  return {sleutel:b.f+m,type,tekst:`Je verbrandt ${m} g ${b.naam} volledig: ${x.v.vgl}. M(${b.f}) = ${b.M.toFixed(2).replace('.',',')} g/mol. Eén mol gas is 24,5 dm³ (298 K). Lucht bevat 21 volume% zuurstof.`,scene:['reken',b.id,m,0,'lucht'],na:['reken',b.id,m,3,'lucht'],
    steps:[s1,stap('Hoeveel mol O₂ is er nodig?',`${sig(x.o)} mol`,[`${sig(x.n*k/o)} mol`,`${sig(x.n)} mol`,`${sig(x.co2)} mol`,`${sig(x.o*2)} mol`],`Gebruik de molverhouding ${b.f} : O₂ = ${k} : ${o}.`,`${sig(x.n)} × ${o}${k>1?' : '+k:''} = ${sig(x.o)} mol`),
      stap('Hoeveel dm³ lucht is dat?',`${sig(x.lucht)} dm³`,[`${sig(x.vO)} dm³`,`${sig(x.vO*O2)} dm³`,`${sig(x.o/VM/O2)} dm³`],'Reken eerst het volume O₂ uit: mol × 24,5. Dat is 21% van de lucht. Deel dus door 0,21. Reken door met getallen die nog niet zijn afgerond.',`${sig(x.o)} × 24,5 : 0,21 = ${sig(x.lucht)} dm³`)]};
}

/* ---------- beelden (360 × 260): geeft [svg, omschrijving] ---------- */
const T=(x,y,t,{s=14,w=400,a='start',c='#1d211c'}={})=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}">${t}</text>`,S0='<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto"><rect width="360" height="260" fill="#fff"/>';
const AT={C:'#4a4a4a',H:'#f4f4f0',O:'#ef6a6a',S:'#f2cf2a'},bol=(x,y,e,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${AT[e]}" stroke="#1d211c" stroke-width="1.4"/>`+T(x,y+5,e,{a:'middle',w:700,s:13,c:e==='C'?'#fff':'#1d211c'});
function atomen(f,c,klaar){const b=MET_S.find(x=>x.f===f);let s=S0+T(180,24,'elk atoom krijgt zijn eigen oxide',{a:'middle',w:700});
  [['C','CO₂',b.C],['H','H₂O',b.H],['S','SO₂',b.S]].forEach(([e,p,n],i)=>{const y=62+i*58,aan=!!n;s+=`<rect x="20" y="${y-24}" width="320" height="50" rx="8" fill="${aan?'#fff':'#f1f2f4'}" stroke="${aan?'#1d211c':'#a5abb5'}" stroke-width="1.4"/>`;
    s+=aan?bol(52,y,e)+T(84,y+5,`${n} × ${e} in ${f}`)+`<path d="M196 ${y}H226M218 ${y-6}l8 6-8 6" fill="none" stroke="#1d211c" stroke-width="2"/>`+T(280,y+6,klaar?p:'?',{a:'middle',w:700,s:18}):T(40,y+5,`geen ${e} in ${f}`,{c:'#5b616b'});});
  return [s+T(180,246,klaar?volledig(b).vgl:`${f} + O₂ → …`,{a:'middle',w:700,s:15})+'</svg>',`Overzicht van de atomen in ${f}. ${klaar?volledig(b).vgl:''}`];}
export function rekenSVG(id,m,toon,doel='lucht'){const b=BRANDSTOF.find(x=>x.id===id),x=reken(b,m),rij=doel==='co2'?[[b.f,`${m} g`,'gegeven'],[b.f,`${sig(x.n)} mol`,': molaire massa'],['CO₂',`${sig(x.co2)} mol`,'molverhouding'],['CO₂',`${sig(x.mCO2)} g`,'× molaire massa']]:[[b.f,`${m} g`,'gegeven'],[b.f,`${sig(x.n)} mol`,': molaire massa'],['O₂',`${sig(x.o)} mol`,'molverhouding'],['lucht',`${sig(x.lucht)} dm³`,'× 24,5 : 0,21']];
  let s=S0;rij.forEach(([n,w,h],i)=>{const y=10+i*60,z=i<=toon;s+=`<rect x="150" y="${y}" width="196" height="38" rx="8" fill="${z&&i===toon?'#ede4fb':'#f5f7fa'}" stroke="#1d211c" stroke-width="1.4"/>`+T(162,y+25,n,{w:700})+T(334,y+25,z?w:'?',{a:'end',w:700});if(i)s+=`<path d="M248 ${y-22}V${y-3}M242 ${y-10}l6 8 6-8" fill="none" stroke="#1d211c" stroke-width="2"/>`+T(136,y-7,h,{a:'end',s:13});});
  return [s+T(180,254,x.v.vgl,{a:'middle',w:700,s:13})+'</svg>',`Rekenschema: ${rij.filter((_,i)=>i<=toon).map(r=>r[0]+' '+r[1]).join(', dan ')}.`];}
function lucht(plek){const h=p=>p===plek?'stroke="#6d28d9" stroke-width="4"':'stroke="#1d211c" stroke-width="1.6"';
  const wolk=(x,y,t)=>`<path d="M${x-44} ${y+14}q-14 -2 -10 -16q4 -14 20 -10q8 -16 26 -10q18 -8 28 8q20 -2 20 14q0 14 -16 14z" fill="#e3e6ea" stroke="#1d211c" stroke-width="1.4"/>`+T(x,y+8,t,{a:'middle',w:700});
  let s=S0+`<rect width="360" height="200" fill="#eaf3fb"/><rect y="200" width="360" height="60" fill="#d9c7a8"/>`;
  s+=`<path d="M16 200V136H44V96H62V136H104V200Z" fill="#b8aba2" ${h('fabriek')}/>`+wolk(82,58,'SO₂, roet')+`<path d="M130 198V180Q132 174 142 172L154 158H190L204 172Q216 174 216 184V198Z" fill="#8fb8e8" ${h('auto')}/><circle cx="148" cy="199" r="9" fill="#33383f"/><circle cx="198" cy="199" r="9" fill="#33383f"/>`+wolk(182,124,'NOₓ, CO');
  s+=wolk(304,50,'zuren')+[276,292,308,324].map(x=>`<path d="M${x} 74l-7 26" stroke="#2a6fd1" stroke-width="2.4"/>`).join('')+`<path d="M290 200V176M290 180l-20 0 20-58 20 58z" fill="#86a978" stroke="#1d211c" stroke-width="1.4"/><rect x="238" y="206" width="114" height="46" rx="8" fill="#c3ad88" ${h('bodem')}/>`+T(295,234,'zure bodem',{a:'middle',w:700});
  s+=`<path d="M128 44H232M223 37l9 7-9 7" fill="none" stroke="#5b616b" stroke-width="2" stroke-dasharray="6 4"/>`+T(180,34,'wind, uren tot dagen',{a:'middle',s:12});
  return [s+T(12,226,'fabriek en kachels',{s:13})+T(136,226,'verkeer',{s:13})+'</svg>','Een fabriek stoot zwaveldioxide en roet uit, een auto stikstofoxiden en koolstofmonoxide. De wind voert de gassen mee. Ze vormen zuren die met de regen op bos en bodem komen.'];}
export const beeld=([soort,...a])=>({atomen,reken:rekenSVG,lucht})[soort](...a);
