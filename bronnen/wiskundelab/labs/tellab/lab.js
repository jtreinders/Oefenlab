/* Tellab: rooster, boomdiagram, vermenigvuldigingsregel, somregel, met/zonder herhaling, kansen. */
const VB=560,VH=520,f1=n=>+n.toFixed(1);
const tk=(x,y,t,c,a='middle')=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" class="${c}">${esc(t)}</text>`;
const fac=(n,k)=>{let r=1;for(let i=0;i<k;i++)r*=n-i;return r;};
const breuk=(a,b)=>{const g=ggd(a,b)||1;return `${a/g}/${b/g}`;};
// Kans invullen als breuk, kommagetal of percentage.
function kansVeld(l,a,b){const w=a/b;return {l,tekst:true,toon:breuk(a,b),a:0,check:t=>{t=t.replace(/\s/g,'').replace(',','.');if(/%$/.test(t)){const p=parseFloat(t);return Math.abs(p/100-w)<=.0051;}const g=getal(t);return g!=null&&Math.abs(g-w)<=(t.includes('/')?1e-9:.0051);}};}

/* ---------- beelden ---------- */
// Rooster van twee dobbelstenen; aan(i,j) kleurt een vakje.
function rooster(aan,titel,toonGetal){
  const c=52,x0=(VB-6*c)/2+16,y0=110;let o=tk(VB/2,44,titel,'t-titel');
  for(let i=1;i<=6;i++){o+=tk(x0+(i-.5)*c,y0-12,String(i),'t-kop')+tk(x0-16,y0+(i-.5)*c+6,String(i),'t-kop');}
  for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const a=aan&&aan(i,j);o+=`<rect class="t-cel${a?' aan':''}" x="${x0+(i-1)*c}" y="${y0+(j-1)*c}" width="${c}" height="${c}"/>`;if(toonGetal)o+=tk(x0+(i-.5)*c,y0+(j-.5)*c+6,String(toonGetal(i,j)),'t-cijfer'+(a?' aan':''));}
  o+=tk(x0+3*c,y0+6*c+34,'eerste dobbelsteen','t-as')+`<text class="t-as" text-anchor="middle" transform="translate(${x0-40} ${y0+3*c}) rotate(-90)">tweede dobbelsteen</text>`;
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:titel};
}
// Boomdiagram met stappen = [[keuzes stap 1], [keuzes stap 2], …]; bij veel takken alleen een samenvatting.
function boom(stappen,titel,totaal=true){
  let o=tk(VB/2,40,titel,'t-titel');const n=stappen.length,tot=stappen.reduce((p,s)=>p*s.length,1);
  if(tot>27){stappen.forEach((s,i)=>o+=tk(VB/2,120+i*70,`stap ${i+1}: ${s.length} mogelijkheden (${s.slice(0,4).join(', ')}${s.length>4?', …':''})`,'t-tak'));
    if(totaal)o+=tk(VB/2,140+n*70,`samen: ${stappen.map(s=>s.length).join(' × ')} = ${tot}`,'t-titel');return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:titel};}
  const xs=i=>60+i*(VB-120)/n,H=VH-100;let lagen=[[{y:70+H/2,t:''}]];
  stappen.forEach((s,i)=>{const nw=[];lagen[i].forEach(p=>s.forEach((t,k)=>nw.push({y:0,t,ouder:p})));nw.forEach((q,k)=>q.y=70+(k+.5)*H/nw.length);lagen.push(nw);
    nw.forEach(q=>{o+=`<line class="t-lijn" x1="${f1(xs(i)+6)}" y1="${f1(q.ouder.y)}" x2="${f1(xs(i+1)-14)}" y2="${f1(q.y)}"/>`+tk(xs(i+1),q.y+5,q.t,'t-tak'+(nw.length>12?' klein':''),'start');});});
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:titel+': boomdiagram met '+tot+' uitkomsten'};
}
// Wegendiagram: van A via B of via C naar D, met aantallen wegen per stuk.
function wegen(w,titel,toonSom){
  const P={A:[70,260],B:[280,130],C:[280,390],D:[490,260]};let o=tk(VB/2,40,titel,'t-titel');
  const lijn=(a,b,n)=>{const [x1,y1]=P[a],[x2,y2]=P[b];for(let k=0;k<n;k++){const off=(k-(n-1)/2)*10;o+=`<path class="t-lijn" d="M${x1} ${y1} Q${(x1+x2)/2+off} ${(y1+y2)/2-off} ${x2} ${y2}"/>`;}o+=tk((x1+x2)/2+(y2<y1||b==='D'&&a==='C'?18:-18),(y1+y2)/2-10,`${n}`,'t-wegtxt');};
  lijn('A','B',w[0]);lijn('B','D',w[1]);lijn('A','C',w[2]);lijn('C','D',w[3]);
  Object.entries(P).forEach(([n,[x,y]])=>o+=`<circle class="t-stad" cx="${x}" cy="${y}" r="22"/>`+tk(x,y+7,n,'t-stadtxt'));
  if(toonSom)o+=tk(VB/2,480,`${w[0]} × ${w[1]} + ${w[2]} × ${w[3]} = ${w[0]*w[1]+w[2]*w[3]}`,'t-titel');
  return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:`${titel}: van A via B of via C naar D`};
}

/* ---------- Oefenen ---------- */
const GEBEURTENIS=[
  {t:k=>`de som is ${k}`,k:()=>rnd(3,11),f:(i,j,k)=>i+j===k},
  {t:k=>`de som is minder dan ${k}`,k:()=>rnd(4,9),f:(i,j,k)=>i+j<k},
  {t:()=>'je gooit dubbel',k:()=>0,f:(i,j)=>i===j},
  {t:k=>`het verschil is ${k}`,k:()=>rnd(1,4),f:(i,j,k)=>Math.abs(i-j)===k},
  {t:k=>`minstens één dobbelsteen is ${k}`,k:()=>rnd(1,6),f:(i,j,k)=>i===k||j===k},
  {t:()=>'het product is even',k:()=>0,f:(i,j)=>(i*j)%2===0}];
function vRooster(){
  const g=kies(GEBEURTENIS),k=g.k(),n=[1,2,3,4,5,6].flatMap(i=>[1,2,3,4,5,6].map(j=>g.f(i,j,k)?1:0)).reduce((a,b)=>a+b,0),som=g.t(k).includes('som');
  return {tag:'rooster',ask:'Je gooit met twee dobbelstenen.',big:`Op hoeveel manieren geldt: ${g.t(k)}?`,cap:['Rooster','Elk vakje is één uitkomst: 6 × 6 = 36 uitkomsten.'],
    scene:fa=>rooster(fa>=2?(i,j)=>g.f(i,j,k):null,'Twee dobbelstenen',som||g.t(k).includes('product')?(i,j)=>g.t(k).includes('product')?i*j:i+j:null),
    steps:[{t:'Hoeveel uitkomsten zijn er?',tussen:true,type:'getal',hint:'Elke uitkomst van de eerste dobbelsteen kan samen met elke uitkomst van de tweede.',velden:[{l:'uitkomsten',a:36}],diag:[[12,'Niet optellen: 6 keer 6.']],tip:'6 × 6',uit:'6 × 6 = 36 uitkomsten'},
      {t:'Tel de gunstige vakjes',type:'getal',hint:`Kleur in gedachten de vakjes waar ${g.t(k)}.`,velden:[{l:'aantal',a:n}],tip:'Tel rij voor rij.',uit:`${n} van de 36 vakjes`}],
    res:`${g.t(k)}: ${n} manieren`};
}
function vVermenigvuldig(){
  const soort=kies(['menu','code','kleding']);
  if(soort==='code'){const k=rnd(2,4),tekens=kies([[10,'cijfers'],[26,'letters']]),tot=tekens[0]**k;
    return {tag:'vermenigvuldigingsregel',ask:`Een code bestaat uit ${k} ${tekens[1]}. Een ${tekens[1].slice(0,-1)} mag vaker voorkomen.`,big:'Hoeveel codes zijn er mogelijk?',cap:['Vermenigvuldigingsregel','Per plek een aantal keuzes: vermenigvuldig.'],
      scene:fa=>boom(Array.from({length:k},()=>tekens[0]===10?['0','1','2','3','4','5','6','7','8','9']:['A','B','C','D','…']),`Code met ${k} ${tekens[1]}`,fa>=1),
      steps:[{t:'Aantal codes',type:'getal',hint:`Op elke plek ${tekens[0]} mogelijkheden. ${k} plekken.`,velden:[{l:'codes',a:tot}],diag:[[tekens[0]*k,'Niet keer het aantal plekken, maar per plek vermenigvuldigen.'],[fac(tekens[0],k),'Er staat dat een teken vaker mag voorkomen: met herhaling.']],tip:`${Array(k).fill(tekens[0]).join(' × ')}`,uit:`${Array(k).fill(tekens[0]).join(' × ')} = ${tot}`}],
      res:`${tot} codes`};}
  const a=rnd(2,4),b=rnd(2,4),c=rnd(2,3),grp=soort==='menu'?[['soep','salade','pasta','toast'].slice(0,a),['vis','vlees','vega','pizza'].slice(0,b),['ijs','fruit','taart'].slice(0,c)]:[['shirt','trui','hemd','polo'].slice(0,a),['jeans','short','rok','chino'].slice(0,b),['sneakers','laarzen','sandalen'].slice(0,c)];
  const tot=a*b*c,naam=soort==='menu'?['voorgerechten','hoofdgerechten','nagerechten']:['bovenstukken','broeken','paar schoenen'];
  return {tag:'vermenigvuldigingsregel',ask:`Je kiest uit ${a} ${naam[0]}, ${b} ${naam[1]} en ${c} ${naam[2]}.`,big:soort==='menu'?'Hoeveel verschillende menu’s zijn er?':'Hoeveel verschillende outfits zijn er?',cap:['Vermenigvuldigingsregel','Eerst een keuze, dan nog een keuze: vermenigvuldig.'],
    scene:fa=>boom(fa>=1?grp:grp.slice(0,1),'Boomdiagram'),
    steps:[{t:'Aantal mogelijkheden',type:'getal',hint:'Bij elke eerste keuze horen alle tweede keuzes, en daarbij weer alle derde.',velden:[{l:'aantal',a:tot}],diag:[[a+b+c,'Niet optellen: elke keuze kan met elke andere. Vermenigvuldig.']],tip:`${a} × ${b} × ${c}`,uit:`${a} × ${b} × ${c} = ${tot}`}],
    res:`${a} × ${b} × ${c} = ${tot}`};
}
function vHerhaling(){
  const soort=kies(['rang','rang','pin','woord']);let n,k,met,ask,big;
  if(soort==='rang'){n=rnd(5,12);k=rnd(2,3);met=false;ask=`Bij een wedstrijd doen ${n} leerlingen mee. Er zijn prijzen voor plaats 1${k===3?', 2 en 3':' en 2'}.`;big='Op hoeveel manieren kunnen de prijzen verdeeld worden?';}
  else if(soort==='pin'){n=10;k=4;met=Math.random()<.5;ask=`Een pincode heeft 4 cijfers${met?'':', allemaal verschillend'}.`;big='Hoeveel pincodes zijn er?';}
  else{n=kies([4,5,6]);k=n===4?4:3;met=false;const l=['A','E','K','L','M','R'].slice(0,n);ask=`Je maakt "woorden" van ${k} letters uit ${l.join(', ')}. Elke letter mag maar één keer.`;big='Hoeveel "woorden" kun je maken?';}
  const tot=met?n**k:fac(n,k),reeks=met?Array(k).fill(n):Array.from({length:k},(_,i)=>n-i);
  return {tag:met?'met herhaling':'zonder herhaling',ask,big,cap:['Met of zonder herhaling','Zonder herhaling wordt het aantal keuzes elke stap één kleiner.'],
    scene:fa=>{const st=reeks.map(m=>Array.from({length:m},(_,j)=>String(j+1)));return fa>=2?boom(st,reeks.join(' × ')):fa>=1?boom(st,'Keuzes per stap',false):boom(st.slice(0,1),'Hoeveel keuzes per stap?',false);},
    steps:[{t:'Met of zonder herhaling?',tussen:true,type:'keuze',hint:'Mag hetzelfde (dezelfde persoon, hetzelfde cijfer) nog een keer gekozen worden?',opts:[{t:'met herhaling',ok:met,f:'Iemand die al gekozen is, kan niet nog eens: zonder herhaling.'},{t:'zonder herhaling',ok:!met,f:'Een cijfer mag vaker voorkomen: met herhaling.'}],uit:met?'met herhaling':'zonder herhaling'},
      {t:'Aantal',type:'getal',hint:met?`Elke stap ${n} keuzes.`:`Eerste stap ${n} keuzes, daarna ${n-1}, …`,velden:[{l:'aantal',a:tot}],diag:[[met?fac(n,k):n**k,met?'Er mag herhaald worden: elke stap evenveel keuzes.':'Zonder herhaling: elke stap één keuze minder.'],[n*k,'Vermenigvuldig de keuzes per stap.']].filter(d=>d[0]!==tot),tip:reeks.join(' × '),uit:`${reeks.join(' × ')} = ${tot}`}],
    res:`${reeks.join(' × ')} = ${tot}`};
}
function vSomregel(){
  const w=[rnd(2,4),rnd(1,4),rnd(1,3),rnd(2,4)],tot=w[0]*w[1]+w[2]*w[3];
  return {tag:'somregel',ask:`Van A naar D ga je via B of via C. Van A naar B zijn ${w[0]} wegen, van B naar D ${w[1]}, van A naar C ${w[2]} en van C naar D ${w[3]}.`,big:'Hoeveel routes zijn er van A naar D?',cap:['Somregel','Via B óf via C: tel de aantallen routes op.'],
    scene:fa=>wegen(w,'Wegendiagram',fa>=2),
    steps:[{t:'Routes via B en via C',tussen:true,type:'getal',hint:'Via B: vermenigvuldig A→B met B→D. Via C net zo.',velden:[{l:'via B',a:w[0]*w[1]},{l:'via C',a:w[2]*w[3]}],tip:`${w[0]} × ${w[1]} en ${w[2]} × ${w[3]}`,uit:`via B ${w[0]*w[1]}, via C ${w[2]*w[3]}`},
      {t:'Alle routes',type:'getal',hint:'Je gaat via B óf via C: tel op.',velden:[{l:'routes',a:tot}],diag:[[w[0]*w[1]*w[2]*w[3],'Via B of via C: dan tel je op, niet vermenigvuldigen.'],[w.reduce((a,b)=>a+b,0),'Per route vermenigvuldig je, de twee routes tel je op.']],tip:`${w[0]*w[1]} + ${w[2]*w[3]}`,uit:`${w[0]} × ${w[1]} + ${w[2]} × ${w[3]} = ${tot}`}],
    res:`${tot} routes`};
}
function vKans(){
  const soort=kies(['dobbel','dobbel','code','vaas']);
  if(soort==='dobbel'){const g=kies(GEBEURTENIS),k=g.k(),n=[1,2,3,4,5,6].flatMap(i=>[1,2,3,4,5,6].map(j=>g.f(i,j,k)?1:0)).reduce((a,b)=>a+b,0);
    return {tag:'kans met een rooster',ask:'Je gooit met twee dobbelstenen.',big:`Bereken de kans dat ${g.t(k)}.`,cap:['Kans','kans = aantal gunstige uitkomsten : aantal mogelijke uitkomsten'],
      scene:fa=>rooster(fa>=1?(i,j)=>g.f(i,j,k):null,'Twee dobbelstenen',null),
      steps:[{t:'Gunstige uitkomsten',tussen:true,type:'getal',hint:`Tel in het rooster de vakjes waar ${g.t(k)}.`,velden:[{l:'gunstig',a:n}],tip:'Tel de vakjes.',uit:`${n} gunstige uitkomsten`},
        {t:'Kans',type:'getal',hint:'Deel door 36. Je mag een breuk invullen, zoals 5/36.',velden:[kansVeld('kans',n,36)],diagFn:(w,inv)=>{const g2=getal(inv[0]);return g2!=null&&Math.abs(g2-n)<1e-9?'Dat is het aantal. Deel nog door het aantal mogelijke uitkomsten.':g2!=null&&Math.abs(g2-36/n)<1e-6?'Je hebt omgekeerd gedeeld.':null;},tip:`${n}/36`,uit:`kans = ${n}/36 = ${breuk(n,36)} ≈ ${nl(r2(n/36))}`}],
      res:`P = ${breuk(n,36)}`};}
  if(soort==='code'){const k=3,tot=1000,g=kies([{t:'alle cijfers verschillend',n:720},{t:'het eerste cijfer is een 0',n:100},{t:'alle cijfers gelijk',n:10}]);
    return {tag:'kans met telregels',ask:'Iemand kiest willekeurig een code van 3 cijfers (0–9).',big:`Bereken de kans dat ${g.t}.`,cap:['Kans met telregels','Tel eerst alle mogelijkheden en dan de gunstige.'],
      scene:fa=>boom([['0','1','…','9'],['0','1','…','9'],['0','1','…','9']],'Code van 3 cijfers',false),
      steps:[{t:'Aantal mogelijke codes',tussen:true,type:'getal',hint:'10 × 10 × 10',velden:[{l:'mogelijk',a:tot}],tip:'10 × 10 × 10',uit:'1000 codes'},
        {t:'Aantal gunstige codes',tussen:true,type:'getal',hint:{720:'10 × 9 × 8',100:'1 × 10 × 10',10:'Een code met drie dezelfde cijfers: 000, 111, …'}[g.n],velden:[{l:'gunstig',a:g.n}],tip:{720:'10 × 9 × 8',100:'1 × 10 × 10',10:'000 t/m 999'}[g.n],uit:`${g.n} gunstige codes`},
        {t:'Kans',type:'getal',hint:'gunstig : mogelijk',velden:[kansVeld('kans',g.n,tot)],tip:`${g.n}/${tot}`,uit:`kans = ${g.n}/${tot} = ${nl(g.n/tot)}`}],
      res:`P = ${nl(g.n/tot)}`};}
  const r=rnd(2,6),b=rnd(2,6),gr=rnd(1,4),tot=r+b+gr,kleur=kies([['rode',r],['blauwe',b],['groene',gr]]);
  return {tag:'kans bij een vaas',ask:`In een vaas zitten ${r} rode, ${b} blauwe en ${gr} groene knikkers. Je pakt zonder te kijken één knikker.`,big:`Bereken de kans op een ${kleur[0]} knikker.`,cap:['Kans','Elke knikker heeft evenveel kans.'],
    scene:()=>{let o=tk(VB/2,44,'Vaas met knikkers','t-titel');const kl=[...Array(r).fill('#dc2626'),...Array(b).fill('#2563eb'),...Array(gr).fill('#16a34a')];kl.forEach((c,i)=>o+=`<circle cx="${150+(i%6)*52}" cy="${180+Math.floor(i/6)*52}" r="20" fill="${c}" stroke="#fff" stroke-width="3"/>`);
      o+=`<path class="t-lijn" d="M110 130 L110 ${210+Math.ceil(tot/6)*52} L${450} ${210+Math.ceil(tot/6)*52} L450 130"/>`;return {svg:o,vb:`0 0 ${VB} ${VH}`,alt:`Vaas met ${r} rode, ${b} blauwe en ${gr} groene knikkers`};},
    steps:[{t:'Kans',type:'getal',hint:`Er zijn ${tot} knikkers, waarvan ${kleur[1]} ${kleur[0]}.`,velden:[kansVeld('kans',kleur[1],tot)],diagFn:(w,inv)=>{const g2=getal(inv[0]);return g2!=null&&Math.abs(g2-kleur[1]/(tot-kleur[1]))<1e-6?'Deel door alle knikkers, niet door de andere kleuren.':null;},tip:`${kleur[1]}/${tot}`,uit:`kans = ${kleur[1]}/${tot}${ggd(kleur[1],tot)>1?' = '+breuk(kleur[1],tot):''}`}],
    res:`P = ${breuk(kleur[1],tot)}`};
}
const LEVELS=[
  {id:1,title:'Rooster',ex:'6 × 6 = 36 uitkomsten',desc:'Tel uitkomsten bij twee dobbelstenen.',maak:vRooster},
  {id:2,title:'Vermenigvuldigingsregel',ex:'3 × 4 × 2',desc:'Tel mogelijkheden met een boomdiagram of door te vermenigvuldigen.',maak:vVermenigvuldig},
  {id:3,title:'Met en zonder herhaling',ex:'10 × 9 × 8 of 10 × 10 × 10',desc:'Mag iets vaker gekozen worden of niet?',maak:vHerhaling},
  {id:4,title:'Somregel',ex:'via B of via C: optellen',desc:'Tel routes in een wegendiagram.',maak:vSomregel},
  {id:5,title:'Kansen berekenen',ex:'gunstig : mogelijk',desc:'Bereken kansen met een rooster, telregels of een vaas.',maak:vKans},
  {id:6,title:'Alles door elkaar',ex:'welke telregel past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vRooster,vVermenigvuldig,vHerhaling,vSomregel,vKans])()},
];
const startBeeld=()=>rooster((i,j)=>i+j===7,'Som is 7: 6 van de 36',(i,j)=>i+j);

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'rooster',g:0,k:7,a:3,b:2,c:2},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Bij <i>Rooster</i> kies je een gebeurtenis bij twee dobbelstenen en zie je de gunstige vakjes en de kans. Bij <i>Boomdiagram</i> kies je hoeveel keuzes er per stap zijn.</p>','Kies een gebeurtenis of verander het aantal keuzes.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['rooster','Rooster'],['boom','Boomdiagram']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='rooster'?`<div class="actions">${GEBEURTENIS.map((g,i)=>`<button type="button" class="chipbtn" data-g="${i}" aria-pressed="${V.g===i}">${esc(g.t('k'))}</button>`).join('')}</div>`+schuif('k','k',1,12,1,V.k)
      :schuif('a','stap 1',1,4,1,V.a)+schuif('b','stap 2',1,4,1,V.b)+schuif('c','stap 3',0,4,1,V.c)}
    <p class="formule" id="vform" aria-live="polite"></p></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{V.g=+b.dataset.g;$('#left').querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.g===V.g)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);
  if(V.modus==='rooster'){const g=GEBEURTENIS[V.g],n=[1,2,3,4,5,6].flatMap(i=>[1,2,3,4,5,6].map(j=>g.f(i,j,V.k)?1:0)).reduce((a,b)=>a+b,0),tt=g.t(V.k);
    toon(rooster((i,j)=>g.f(i,j,V.k),tt,tt.includes('product')?(i,j)=>i*j:(i,j)=>i+j));$('#vform').textContent=`${n} van de 36: kans = ${n?breuk(n,36):'0'} ≈ ${nl(r2(n/36))}`;caption('Rooster',tt);return;}
  const st=[V.a,V.b,V.c].filter(x=>x>0).map((m,i)=>Array.from({length:m},(_,j)=>String.fromCharCode(65+j)+(i+1)));
  toon(boom(st,'Boomdiagram'));const tot=st.reduce((p,s)=>p*s.length,1);$('#vform').textContent=`${st.map(s=>s.length).join(' × ')} = ${tot} uitkomsten`;caption('Boomdiagram','Elke tak aan het eind is één uitkomst.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Rooster',s:[
    {t:'Alle uitkomsten',p:'Gooi je met twee dobbelstenen, dan zet je alle uitkomsten in een <b>rooster</b>: 6 × 6 = <b>36</b> vakjes.',sc:()=>rooster(null,'Twee dobbelstenen',(i,j)=>i+j)},
    {t:'Tellen',p:'Som 7 komt voor in <b>6</b> vakjes: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1.',sc:()=>startBeeld()}]},
  {n:'Vermenigvuldigen',s:[
    {t:'Boomdiagram',p:'Je kiest een voorgerecht (2) en een hoofdgerecht (3). In een <b>boomdiagram</b> zie je 2 × 3 = 6 menu’s.',sc:()=>boom([['soep','salade'],['vis','vlees','vega']],'2 × 3 = 6')},
    {t:'Vermenigvuldigingsregel',p:'Eerst een keuze en dan nog een keuze: <b>vermenigvuldig</b> de aantallen. Een code van 3 cijfers: 10 × 10 × 10 = 1000.',sc:()=>boom([['0','1','…','9'],['0','1','…','9'],['0','1','…','9']],'10 × 10 × 10 = 1000')}]},
  {n:'Herhaling',s:[
    {t:'Zonder herhaling',p:'8 lopers, prijzen voor 1, 2 en 3. Wie eerste is, kan niet ook tweede worden: 8 × 7 × 6 = <b>336</b>.',sc:()=>boom([['8'],['7'],['6']].map(x=>Array.from({length:+x[0]},(_,j)=>String(j+1))),'8 × 7 × 6')},
    {t:'Met herhaling',p:'Een pincode van 4 cijfers waarin cijfers vaker mogen: 10 × 10 × 10 × 10 = <b>10 000</b>.',sc:()=>boom([0,1,2,3].map(()=>['0','1','…','9']),'10 × 10 × 10 × 10')}]},
  {n:'Somregel',s:[
    {t:'Via B of via C',p:'Via B: 3 × 2 = 6 routes. Via C: 2 × 3 = 6 routes. Je gaat via B <b>óf</b> via C: tel op. 6 + 6 = <b>12</b> routes.',sc:()=>wegen([3,2,2,3],'Wegendiagram',true)}]},
  {n:'Kans',s:[
    {t:'Gunstig : mogelijk',p:'De kans op som 7 is <b>6/36 = 1/6</b>. Kans = aantal gunstige uitkomsten : aantal mogelijke uitkomsten. Een kans ligt altijd tussen 0 en 1.',sc:()=>startBeeld()}]},
];
const LAB={id:'tellab',titel:'Tellab',LEVELS,startBeeld,startCap:'Tellen en kansen',WALKS,renderVrij,
  leerpadNoot:'Kansen met simulaties en experimenten vind je in het <a href="kanslab/index.html">Kanslab</a>.',
  uitlegInfo:['Wat is een telprobleem?','Bij een telprobleem tel je op hoeveel manieren iets kan gebeuren, zonder alles op te schrijven. Daarvoor gebruik je een rooster, een boomdiagram of een telregel.'],
  doelen:['Je kunt uitkomsten tellen met een rooster.','Je kunt een boomdiagram en de vermenigvuldigingsregel gebruiken.','Je kunt het verschil zien tussen met en zonder herhaling.','Je kunt de somregel gebruiken.','Je kunt kansen berekenen.'],
  opRij:`<table><thead><tr><th>Situatie</th><th>Regel</th></tr></thead><tbody>
    <tr><td>eerst … en dan …</td><td>vermenigvuldigen</td></tr>
    <tr><td>… of …</td><td>optellen (somregel)</td></tr>
    <tr><td>met herhaling, k keer uit n</td><td>n × n × … = nᵏ</td></tr>
    <tr><td>zonder herhaling</td><td>n × (n − 1) × (n − 2) × …</td></tr>
    <tr><td>kans</td><td>gunstig : mogelijk</td></tr></tbody></table>`};
