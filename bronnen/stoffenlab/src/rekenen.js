/* ============================================================
   MEETLAB: CHEMISCH REKENEN
   grootheden en eenheden · voorvoegsels omrekenen · machten van tien · significante cijfers
   ============================================================ */
LAD10.lengte={u:['km','hm','dam','m','dm','cm','mm'],main:['km','m','mm'],big:'× 1000'};
const LF={km:1e3,hm:1e2,dam:10,m:1,dm:.1,cm:.01,mm:.001};
const SUPS=n=>String(n).split('').map(c=>SUPN[c]).join('');
const tien=n=>`10${SUPS(n)}`;
/* getal voluit met spaties per duizend en komma: 1 000 000 · 0,001 */
function voluit(x){ if(!Number.isFinite(x)) return '?'; let s=String(+x.toPrecision(10)); if(/e/.test(s)) s=x.toFixed(12).replace(/0+$/,'');
  let [a,b]=s.split('.'); const neg=a.startsWith('-'); if(neg) a=a.slice(1); a=a.replace(/\B(?=(\d{3})+(?!\d))/g,' '); return (neg?'−':'')+a+(b?','+b:''); }
/* afronden op n significante cijfers, zoals in het boek: 4,8 · 10² als het anders niet kan */
function fmtSig(x,n){ if(x===0) return '0'; const e=Math.floor(Math.log10(Math.abs(x))+1e-12);
  if(e>=n||e<-4){ const m=(x/Math.pow(10,e)).toFixed(n-1).replace('.',','); return `${m} · ${tien(e)}`; }
  return x.toFixed(Math.max(0,n-1-e)).replace('.',','); }
/* hoeveel significante cijfers heeft een getal (als tekst)? Bij een geheel getal met nullen achteraan: [min,max] */
function sigRange(t){ t=String(t).trim().replace(/[−–]/g,'-').replace(/^[-+]/,'').replace(/\s/g,'');
  let m=t.split(/[·*x×]|e/i)[0]; m=m.replace('.',',');
  const hasComma=m.includes(','), digits=m.replace(',','').replace(/^0+/,'');
  if(!digits) return [1,1];
  if(hasComma) return [digits.length,digits.length];
  const core=digits.replace(/0+$/,''); return [core.length,digits.length]; }
const sigOK=(t,n)=>{ const [a,b]=sigRange(t); return n>=a&&n<=b; };
/* het getal groot, met de significante cijfers in groen en de voorloopnullen grijs doorgestreept */
function sigHTML(t){ const s=String(t); let lead=true, out=''; const m=s.split(/(\s?·\s?10.*)$/);
  for(const c of m[0]){ if(/\d/.test(c)){ if(lead&&c==='0'){ out+=`<span class="sg0">${c}</span>`; } else { lead=false; out+=`<span class="sg1">${c}</span>`; } } else out+=c; }
  return out+(m[1]||''); }
const sigView=(t,capt)=>({html:`<div class="sigbig">${sigHTML(t)}</div>`,cap:capt});

/* ---------- 1. GROOTHEDEN EN EENHEDEN ---------- */
const GROOT=[ // grootheid, symbool, eenheid, afkorting, basis?
 ['massa','m','kilogram','kg',1],['tijd','t','seconde','s',1],['afgelegde weg','s','meter','m',1],['temperatuur','T','kelvin','K',1],['activiteit (radioactiviteit)','A','becquerel','Bq',1],
 ['volume','V','kubieke meter','m³',0],['dichtheid','ρ','kilogram per kubieke meter','kg/m³',0],['atoommassa','m','atomaire massa-eenheid','u',0]];
const G_WOORD=[['massa','grootheid'],['tijd','grootheid'],['afstand','grootheid'],['lengte','grootheid'],['temperatuur','grootheid'],['volume','grootheid'],['dichtheid','grootheid'],['atoommassa','grootheid'],
 ['kilogram','eenheid'],['gram','eenheid'],['seconde','eenheid'],['minuut','eenheid'],['meter','eenheid'],['kelvin','eenheid'],['graden Celsius','eenheid'],['liter','eenheid'],['u','eenheid'],['milliliter','eenheid']];
function grootTabel(hl){ return `<div class="tablewrap"><table class="ctab"><thead><tr><th>grootheid</th><th>symbool</th><th>eenheid</th><th>afkorting</th></tr></thead><tbody>${GROOT.map(g=>`<tr class="${hl===g[0]?'hlrow':''}"><td>${g[0]}</td><td><i>${g[1]}</i></td><td>${g[2]}</td><td>${g[3]}</td></tr>`).join('')}</tbody></table></div>`; }
GEN.gr=(sup,niv)=>{ const v=pick(['rows','rows','eenh','symb']);
  if(v==='rows'){ const G=shuffle(G_WOORD.filter(w=>w[1]==='grootheid')).slice(0,2), E=shuffle(G_WOORD.filter(w=>w[1]==='eenheid')).slice(0,2), R=shuffle([...G,...E]);
    return {key:'gr'+R.map(r=>r[0]).join(),label:'Grootheid of eenheid?',prompt:`<div class="ask">Grootheid of eenheid?</div><div class="small" style="text-align:center">Een grootheid kun je meten. De eenheid is de maat waarin je die grootheid uitdrukt.</div>`,
      steps:[rw('Kies bij elk woord',R.map(r=>({l:esc(r[0]),right:r[1]})),['grootheid','eenheid'],{hint:'Vraag jezelf af: kan ik dit meten (grootheid)? Of is het de maat waarin ik iets meet (eenheid)?',why:R.map(r=>`${r[0]}: ${r[1]}`).join(' · ')})],
      view:()=>({html:grootTabel(),cap:cap('Een grootheid meet je. De eenheid is de maat.','Zie ook Binas: grootheden en eenheden.')})}; }
  const g=pick(GROOT.slice(0,5).concat(GROOT.slice(5)));
  if(v==='eenh'){ const opts=shuffle([...new Set([g[2],...shuffle(GROOT.map(x=>x[2]).filter(x=>x!==g[2])).slice(0,3)])]);
    return {key:'ge'+g[0],label:`Eenheid van ${g[0]}`,prompt:`<div class="ask">Welke eenheid hoort bij de grootheid</div><div class="big">${g[0]}</div>`,
      steps:[ch('Kies de eenheid',opts,g[2],{wide:1,hint:'Zoek de grootheid op in de tabel met grootheden en eenheden.',why:`${cap1(g[0])} druk je uit in ${g[2]} (${g[3]}).`})],view:Q=>({html:grootTabel(Q.done?g[0]:null),cap:cap('Grootheden en eenheden')})}; }
  const sy=shuffle([g[1],...shuffle(['m','t','s','T','V','ρ','A'].filter(x=>x!==g[1])).slice(0,3)]), af=shuffle([g[3],...shuffle(['kg','s','m','K','u','Bq','m³'].filter(x=>x!==g[3])).slice(0,3)]);
  return {key:'gs'+g[0],label:`Symbool van ${g[0]}`,prompt:`<div class="ask">Wat is het symbool van de grootheid</div><div class="big">${g[0]}</div>`,
    steps:[ch('Kies het symbool',sy.map(o=>({v:o,h:`<i>${o}</i>`})),g[1],{hint:'Let op hoofdletters: t is tijd, T is temperatuur.',why:`${cap1(g[0])}: symbool <i>${g[1]}</i>.`}),
      ch(`En de afkorting van de eenheid ${g[2]}?`,af,g[3],{why:`${g[2]} = ${g[3]}`})],
    view:Q=>({html:grootTabel(Q.done?g[0]:null),cap:cap('Symbolen van grootheden schrijf je schuin.')})}; };

/* ---------- 2. OMREKENEN MET VOORVOEGSELS ---------- */
const VVOEG=[['mega','M',6],['kilo','k',3],['hecto','h',2],['deca','da',1],['deci','d',-1],['centi','c',-2],['milli','m',-3],['micro','µ',-6]];
function vvTabel(hl){ return `<div class="tablewrap"><table class="ctab"><thead><tr><th>voorvoegsel</th><th>teken</th><th>factor</th></tr></thead><tbody>${VVOEG.map(v=>`<tr class="${hl===v[0]?'hlrow':''}"><td>${v[0]}</td><td>${v[1]}</td><td>${tien(v[2])} = ${voluit(Math.pow(10,v[2]))}</td></tr>`).join('')}</tbody></table></div>`; }
const LEN_OPG=[[2,'km','m'],[3,'mm','m'],[45,'cm','m'],[2.5,'dm','cm'],[750,'m','km'],[0.8,'m','mm'],[120,'mm','cm'],[1.6,'km','m'],[35,'mm','dm'],[0.25,'m','cm'],[4200,'m','km'],[6,'cm','mm'],[8.5,'dm','mm'],[0.03,'km','m'],[57,'cm','dm'],[1250,'mm','m']];
GEN.vv=(sup,niv)=>{
  if(Math.random()<.3){ const v=pick(VVOEG.filter(x=>x[0]!=='deca'&&(niv==='havo'||x[0]!=='mega'))), f=Math.pow(10,v[2]);
    const opts=shuffle([...new Set([v[2],-v[2],v[2]>0?v[2]-1:v[2]+1,v[2]*2].filter(e=>e!==0))].slice(0,4)).map(e=>({v:String(e),h:`× ${tien(e)} = × ${voluit(Math.pow(10,e))}`}));
    if(!opts.some(o=>o.v===String(v[2]))) opts[0]={v:String(v[2]),h:`× ${tien(v[2])} = × ${voluit(f)}`};
    return {key:'vm'+v[0],label:`Wat betekent ${v[0]}?`,prompt:`<div class="ask">Wat betekent het voorvoegsel</div><div class="big">${v[0]} (${v[1]})</div><div class="small" style="text-align:center">bijvoorbeeld 1 ${v[1]}g = … g</div>`,
      steps:[ch('Met welke factor vermenigvuldig je de eenheid?',shuffle(opts),String(v[2]),{wide:1,hint:'Kijk in de tabel met voorvoegsels (Binas).',why:`${v[0]} = ${tien(v[2])} = ${voluit(f)}. Dus 1 ${v[1]}g = ${voluit(f)} g.`})],view:Q=>({html:vvTabel(Q.done?v[0]:null),cap:cap('Voorvoegsels geven een factor aan.')})}; }
  const [x,from,to]=pick(LEN_OPG), f=LF[from]/LF[to], ans=+(x*f).toPrecision(8), U=LAD10.lengte.u, n=Math.abs(U.indexOf(to)-U.indexOf(from)), down=U.indexOf(to)>U.indexOf(from);
  const steps=[];
  if(sup==='full') steps.push(nf(`Hoeveel boogjes is het van ${from} naar ${to}?`,[{id:'n',want:n,tol:.1,unit:'boogjes',aria:'aantal boogjes'}],{hint:'Tel op de trap de stappen tussen de twee eenheden.',why:`Van ${from} naar ${to} zijn ${n} boogjes.`}));
  if(sup!=='none') steps.push(ch('Welke kant schuift de komma op?',[{v:'r',h:`naar rechts (× ${voluit(Math.pow(10,n))})`},{v:'l',h:`naar links (: ${voluit(Math.pow(10,n))})`}],down?'r':'l',{wide:1,hint:'Naar een kleinere eenheid (naar beneden op de trap) wordt het getal groter: de komma gaat naar rechts.',why:down?`Naar een kleinere eenheid: × ${voluit(Math.pow(10,n))}, de komma ${n} plaatsen naar rechts.`:`Naar een grotere eenheid: : ${voluit(Math.pow(10,n))}, de komma ${n} plaatsen naar links.`}));
  steps.push(nf(`Reken om: ${nl(x)} ${from} = … ${to}`,[{id:'a',want:ans,rel:.001,unit:to,w:'9em',aria:'antwoord',msg:v=>nearRel(v,x/f,.001)?'Andersom! Naar een kleinere eenheid wordt het getal groter.':nearRel(v,x,.001)?'Je hebt het getal niet omgerekend.':'Tel de boogjes nog eens: elk boogje is × 10 of : 10.'}],{why:`${nl(x)} ${from} = ${voluit(ans)} ${to} (${n} boogjes, ${down?'× ':': '}${voluit(Math.pow(10,n))})`}));
  return {key:'vv'+x+from+to,label:`${nl(x)} ${from} → ${to}`,prompt:`<div class="ask">Reken om</div><div class="big">${nl(x)} ${from} = … ${to}</div>`,steps,
    view:Q=>vSVG(ladder10SVG('lengte',{from,to}),cap(`Van <b style="color:var(--red)">${from}</b> naar <b style="color:var(--green)">${to}</b>: elk boogje is × 10.`,Q.done?`${nl(x)} ${from} = ${voluit(ans)} ${to}`:'Bij elk boogje schuift de komma één plaats.'))}; };

/* ---------- 3. MACHTEN VAN TIEN ---------- */
const machtBoard=e=>`<div class="bigformula"><div>${tien(e)} = ${voluit(Math.pow(10,e))}</div><div class="small2" style="font-size:1.05rem">${e>0?`een 1 met ${e} nul${e===1?'':'len'} erachter`:e===0?'10⁰ = 1':`een 1 met ${-e} nul${e===-1?'':'len'} ervoor (de 0 vóór de komma telt mee)`}</div></div>`;
GEN.mt=(sup,niv)=>{ const lo=niv==='havo'?-9:-6, hi=niv==='havo'?9:6; const v=pick(['naar','naar','voluit','wo','getal','terug']);
  const e=pick([...Array(hi-lo+1).keys()].map(k=>k+lo).filter(k=>k!==0&&k!==1));
  if(v==='naar'){ const x=Math.pow(10,e);
    return {key:'mn'+e,label:`${voluit(x)} als macht van 10`,prompt:`<div class="ask">Schrijf als macht van 10</div><div class="big">${voluit(x)}</div>`,
      steps:[nf('Welke macht van tien is het?',[{id:'e',pre:'10^',want:e,tol:.1,w:'4em',aria:'macht',msg:v=>v===-e?'Let op het teken: kleiner dan 1 geeft een negatieve macht.':e>0?'Tel de nullen achter de 1.':'Tel de nullen vóór de 1, ook de 0 vóór de komma.'}],{hint:e>0?'Tel de nullen achter de 1.':'Tel de nullen vóór de 1, ook de nul vóór de komma. De macht is negatief.',why:`${voluit(x)} = ${tien(e)}`})],
      view:Q=>({html:Q.done?machtBoard(e):`<div class="bigformula"><div>${voluit(x)} = 10<sup>?</sup></div></div>`,cap:cap(e>0?'Grote getallen: positieve macht.':'Getallen kleiner dan 1: negatieve macht.')})}; }
  if(v==='voluit'){ const x=Math.pow(10,e);
    return {key:'mv'+e,label:`${tien(e)} voluit`,prompt:`<div class="ask">Schrijf voluit</div><div class="big">${tien(e)}</div>`,
      steps:[nf('Schrijf het getal voluit',[{id:'x',want:x,rel:1e-6,w:'10em',aria:'getal',msg:v=>nearRel(v,1/x,1e-6)?'Let op het minteken.':'Tel de nullen nog eens.'}],{hint:e>0?`Een 1 met ${e} nullen erachter.`:`Een 1 met ${-e} nullen ervoor (de nul vóór de komma telt mee).`,why:`${tien(e)} = ${voluit(x)}`})],
      view:Q=>({html:Q.done?machtBoard(e):`<div class="bigformula"><div>${tien(e)} = ?</div></div>`,cap:cap('Tien tot de macht …')})}; }
  if(v==='wo'){ const ok=Math.random()<.5, x=Math.pow(10,ok?e:e+(Math.random()<.5?1:-1)||e+2);
    return {key:'mw'+e+ok,label:`Waar of onwaar: ${tien(e)}`,prompt:`<div class="ask">Waar of onwaar?</div><div class="big">${tien(e)} is voluit ${voluit(x)}</div>`,
      steps:[ch('Klopt dit?',['waar','onwaar'],ok?'waar':'onwaar',{why:`${tien(e)} = ${voluit(Math.pow(10,e))}`})],view:Q=>({html:Q.done?machtBoard(e):`<div class="bigformula"><div>${tien(e)} = ${voluit(x)} ?</div></div>`,cap:cap('Tel de nullen.')})}; }
  // getal × macht van tien
  const m=pick([1.2,2.5,3.2,4.5,6.8,7.5,1.27,9.1,5.04,2.08]), k=pick(niv==='havo'?[-5,-4,-3,-2,2,3,4,5,6]:[-3,-2,2,3,4,5]), x=+(m*Math.pow(10,k)).toPrecision(6), mtxt=String(m).replace('.',',');
  if(v==='terug') return {key:'mt'+m+k,label:`${mtxt} · ${tien(k)} voluit`,prompt:`<div class="ask">Schrijf voluit</div><div class="big">${mtxt} · ${tien(k)}</div>`,
    steps:[nf('Schrijf het getal voluit',[{id:'x',want:x,rel:1e-6,w:'10em',aria:'getal',msg:v=>nearRel(v,m*Math.pow(10,-k),1e-6)?'Let op het teken van de macht.':'Schuif de komma zoveel plaatsen als de macht aangeeft.'}],{hint:k>0?`× ${tien(k)}: de komma ${k} plaatsen naar rechts.`:`× ${tien(k)}: de komma ${-k} plaatsen naar links.`,why:`${mtxt} · ${tien(k)} = ${voluit(x)}`})],
    view:Q=>({html:`<div class="bigformula"><div>${mtxt} · ${tien(k)}${Q.done?' = '+voluit(x):''}</div></div>`,cap:cap(k>0?'Komma naar rechts.':'Komma naar links.')})};
  const steps=[]; if(sup==='full') steps.push(ch('Waar komt de komma?',[{v:'a',h:`${mtxt} · 10<sup>?</sup>`},{v:'b',h:`${String(m*10).replace('.',',')} · 10<sup>?</sup>`},{v:'c',h:`${String(m/10).replace('.',',')} · 10<sup>?</sup>`}],'a',{hint:'Eén cijfer (niet nul) vóór de komma.',why:`Eén cijfer vóór de komma: ${mtxt}`}));
  steps.push(nf('Schrijf met een macht van 10',[{id:'m',want:m,rel:1e-6,w:'5em',aria:'getal voor de macht'},{id:'k',pre:'· 10^',want:k,tol:.1,w:'4em',aria:'macht',msg:v=>v===-k?'Let op het teken van de macht.':'Tel hoeveel plaatsen de komma opschuift.'}],{hint:'Zet de komma achter het eerste cijfer. Tel hoeveel plaatsen hij is opgeschoven: dat is de macht.',why:`${voluit(x)} = ${mtxt} · ${tien(k)}`}));
  return {key:'mg'+m+k,label:`${voluit(x)} met een macht van 10`,prompt:`<div class="ask">Schrijf met een macht van 10</div><div class="big">${voluit(x)}</div><div class="kind">één cijfer vóór de komma</div>`,steps,
    view:Q=>({html:`<div class="bigformula"><div>${voluit(x)}${Q.done?` = ${mtxt} · ${tien(k)}`:''}</div></div>`,cap:cap('Eén cijfer vóór de komma, dan × 10 tot de macht …')})}; };

/* ---------- 4. SIGNIFICANTE CIJFERS ---------- */
const SIGLIST=[['23',2],['0,10',2],['7,0',2],['0,07',1],['2,30',3],['1,850',4],['0,0032',2],['12,0',3],['100,5',4],['0,0450',3],['4,0 · 10³',2],['3,20 · 10⁻²',3],['5',1],['60,0',3],['0,600',3],['2,005',4],['0,25',2],['31,0',3]];
function genSigVal(nsig,lo=1,hi=99){ // een meetwaarde tussen lo en hi, als tekst met precies nsig significante cijfers
  for(let k=0;k<200;k++){ const x0=lo*Math.pow(hi/lo,Math.random()), e=Math.floor(Math.log10(x0)); const digs=Math.round(x0/Math.pow(10,e-(nsig-1)));
    if(digs<Math.pow(10,nsig-1)||digs>=Math.pow(10,nsig)) continue; const x=digs*Math.pow(10,e-(nsig-1)); const dec=Math.max(0,(nsig-1)-e);
    if(dec===0&&digs%10===0) continue; return [x.toFixed(dec).replace('.',','),+x.toFixed(dec)]; } return ['2,5',2.5]; }
const SIGCTX=[['ρ = m : V','g','cm³','g/cm³',':','dichtheid',[5,200],[2,80]],['oppervlakte = l × b','cm','cm','cm²','×','oppervlakte',[1.2,30],[1.2,30]],['m = ρ × V','g/cm³','cm³','g','×','massa',[0.7,11],[2,100]],['v = s : t','m','s','m/s',':','snelheid',[10,500],[2,60]]];
GEN.sc=(sup,niv)=>{ const v=pick(['tel','tel','keer','keer','plus','regel']);
  if(v==='tel'){ const [t,n]=pick(SIGLIST);
    return {key:'st'+t,label:`Significante cijfers in ${t}`,prompt:`<div class="ask">Hoeveel significante cijfers heeft</div><div class="big">${t}</div>`,
      steps:[nf('Aantal significante cijfers',[{id:'n',want:n,tol:.1,w:'4em',aria:'aantal',msg:x=>/^0/.test(t)&&near(x,t.replace(/\D/g,'').length,.1)?'Nullen vóóraan tellen niet mee.':/0$/.test(t.split(' ')[0])&&near(x,n-1,.1)?'Een nul achteraan (achter de komma) telt wél mee: die zegt iets over de nauwkeurigheid.':'Begin te tellen bij het eerste cijfer dat geen nul is.'}],{hint:'Nullen vóóraan tellen niet mee. Nullen achteraan na de komma tellen wél mee. Bij een macht van 10 tel je alleen het getal ervoor.',why:`${t} heeft ${n} significante cijfer${n===1?'':'s'}.`})],
      view:Q=>Q.done?sigView(t,cap('Groen: significante cijfers. Grijs: voorloopnullen tellen niet mee.')):sigView(t.replace(/\d/g,c=>c),cap('Tel de cijfers die iets zeggen over de nauwkeurigheid.'))}; }
  if(v==='keer'){ const C=pick(SIGCTX), na=pick([2,3,4]), nb=pick([2,3].filter(x=>x!==na)); let [ta,a]=genSigVal(na,...C[6]), [tb,b]=genSigVal(nb,...C[7]); let r=C[4]==='×'?a*b:a/b, n=Math.min(na,nb);
    for(let k=0;k<30&&(Math.abs((r/Math.pow(10,Math.floor(Math.log10(r))-n))%10-5)<.6);k++){ [ta,a]=genSigVal(na,...C[6]); r=C[4]==='×'?a*b:a/b; }
    const good=fmtSig(r,n), raw=String(+r.toPrecision(7)).replace('.',','), more=fmtSig(r,Math.max(na,nb)), less=n>1?fmtSig(r,n-1):fmtSig(r,n+2);
    let opts=[...new Set([good,raw,more,less])]; const plain=String(+r.toPrecision(n)).replace('.',','); if(good.includes('·')&&!opts.includes(plain)) opts.push(plain);
    opts=shuffle(opts.slice(0,4).includes(good)?opts.slice(0,4):[good,...opts.slice(0,3)]);
    const steps=[]; if(sup==='full') steps.push(nf('Hoeveel significante cijfers hebben de meetwaarden?',[{id:'a',pre:ta+':',want:na,tol:.1,w:'3.5em',aria:'cijfers eerste waarde'},{id:'b',pre:tb+':',want:nb,tol:.1,w:'3.5em',aria:'cijfers tweede waarde'}],{hint:'Nullen vóóraan tellen niet mee.',why:`${ta} heeft ${na}, ${tb} heeft ${nb} significante cijfers.`}));
    if(sup!=='none') steps.push(ch('Hoeveel significante cijfers krijgt het antwoord?',['1','2','3','4'],String(n),{hint:'Bij × en : krijgt het antwoord evenveel significante cijfers als de meetwaarde met het kleinste aantal.',why:`Het kleinste aantal is ${n}, dus het antwoord krijgt ${n} significante cijfers.`}));
    const why=`${ta} ${C[4]} ${tb} = ${raw} (rekenmachine) → ${n} significante cijfers: <b>${good} ${C[3]}</b>${good.includes('·')?'. Met een macht van 10, anders klopt het aantal cijfers niet.':''}`;
    steps.push(ch('Kies het goede antwoord',opts.map(o=>({v:o,h:`${o} ${C[3]}`})),good,{wide:1,why,wrong:o=>o===raw?'Dat is het getal van je rekenmachine. Rond af op het goede aantal significante cijfers.':o===plain?`${plain} heeft niet duidelijk ${n} significante cijfers. Schrijf het met een macht van 10.`:o===more?'Te veel cijfers: het antwoord kan niet nauwkeuriger zijn dan de minst nauwkeurige meting.':'Te weinig cijfers. Kijk naar de meetwaarde met het kleinste aantal.'}));
    return {key:'sk'+ta+tb,label:`${C[5]}: ${ta} ${C[4]} ${tb}`,prompt:`<div class="ask">Bereken de ${C[5]} en rond goed af.</div><div class="big">${ta} ${C[1]} ${C[4]} ${tb} ${C[2]}</div><div class="small" style="text-align:center">${C[0]}</div>`,steps,
      view:Q=>({html:`<div class="bigformula"><div>${sigHTML(ta)} ${C[4]} ${sigHTML(tb)}</div><div>= ${Q.done?`<b>${good}</b> ${C[3]}`:raw}</div></div>`,cap:cap(Q.done?`Kleinste aantal significante cijfers: ${n}.`:'Op je rekenmachine staan te veel cijfers.')})}; }
  if(v==='plus'){ const d1=pick([1,2]), d2=d1===1?2:pick([1,3]); const a=+(ri(10,999)/Math.pow(10,d1)), b=+(ri(10,999)/Math.pow(10,d2)); const op=Math.random()<.6?'+':'−'; let [x,y]=op==='−'&&b>a?[b,a]:[a,b]; const dx=x===a?d1:d2, dy=x===a?d2:d1;
    const r=op==='+'?x+y:x-y, d=Math.min(d1,d2), good=r.toFixed(d).replace('.',','), raw=String(+r.toFixed(Math.max(d1,d2))).replace('.',','), tx=x.toFixed(dx).replace('.',','), ty=y.toFixed(dy).replace('.',',');
    const opts=shuffle([...new Set([good,raw,r.toFixed(Math.max(d1,d2)).replace('.',','),fmtSig(r,Math.min(sigRange(tx)[0],sigRange(ty)[0]))])]).slice(0,4); if(!opts.includes(good)) opts[0]=good;
    const steps=[]; if(sup!=='none') steps.push(ch('Hoeveel cijfers achter de komma krijgt het antwoord?',['0','1','2','3'],String(d),{hint:'Bij + en − kijk je naar het aantal decimalen (cijfers achter de komma), niet naar significante cijfers.',why:`${tx} heeft ${dx}, ${ty} heeft ${dy} decimalen. Het kleinste aantal is ${d}.`}));
    steps.push(ch('Kies het goede antwoord',shuffle(opts).map(o=>({v:o,h:o+' g'})),good,{wide:1,why:`${tx} ${op} ${ty} = ${raw} → ${d} decimaal${d===1?'':'en'}: <b>${good} g</b>`,wrong:o=>o===raw||o===r.toFixed(Math.max(d1,d2)).replace('.',',')?'Te veel cijfers achter de komma. Kijk naar de meting met de minste decimalen.':'Bij optellen en aftrekken tel je de cijfers achter de komma, niet de significante cijfers.'}));
    return {key:'sp'+tx+ty+op,label:`${tx} ${op} ${ty}`,prompt:`<div class="ask">${op==='+'?'Je weegt twee stoffen en telt de massa’s op.':'Je haalt een massa van een andere af.'}</div><div class="big">${tx} g ${op} ${ty} g = …</div>`,steps,
      view:Q=>({html:`<div class="bigformula"><div>${tx} ${op} ${ty}</div><div>= ${Q.done?`<b>${good}</b> g`:raw}</div></div>`,cap:cap('Bij + en −: het kleinste aantal cijfers achter de komma.')})}; }
  const R=pick([['×','vermenigvuldigen'],[':','delen'],['+','optellen'],['−','aftrekken']]), keer=R[0]==='×'||R[0]===':';
  const O=['Het antwoord krijgt evenveel significante cijfers als de meetwaarde met het kleinste aantal significante cijfers.','Het antwoord krijgt evenveel significante cijfers als de meetwaarde met het grootste aantal significante cijfers.','Het antwoord krijgt evenveel cijfers achter de komma als de meetwaarde met de minste cijfers achter de komma.','Het antwoord krijgt evenveel cijfers achter de komma als de meetwaarde met de meeste cijfers achter de komma.'];
  return {key:'sr'+R[1],label:`De regel bij ${R[1]}`,prompt:`<div class="ask">Welke regel gebruik je bij</div><div class="big">${R[1]} (${R[0]})</div>`,
    steps:[ch('Kies de regel',O.map(o=>({v:o})),keer?O[0]:O[2],{wide:1,why:keer?'Bij × en : tel je significante cijfers: het kleinste aantal wint.':'Bij + en − tel je cijfers achter de komma: het kleinste aantal wint.'})],
    view:()=>({html:`<div class="bigformula small2"><div>× en : → kleinste aantal <b>significante cijfers</b></div><div>+ en − → kleinste aantal <b>cijfers achter de komma</b></div></div>`,cap:cap('Twee regels: let goed op welke je nodig hebt.')})}; };

/* ---------- VRIJ PROBEREN ---------- */
let vvSt={v:2.5,from:'km',to:'m'};
function labVoorvoegsel(ui){ const U=LAD10.lengte.u;
  ui.innerHTML=`<div class="inrow2"><label class="nf"><input class="nin" id="lv" inputmode="decimal" value="${nl(vvSt.v)}" style="width:7em" aria-label="getal"></label>
   <select id="lfrom" aria-label="van">${U.map(u=>`<option ${u===vvSt.from?'selected':''}>${u}</option>`).join('')}</select><span>→</span>
   <select id="lto" aria-label="naar">${U.map(u=>`<option ${u===vvSt.to?'selected':''}>${u}</option>`).join('')}</select></div><div class="fb good" id="lfb"></div>${vvTabel()}`;
  const upd=()=>{ const v=num($('#lv').value), f=LF[vvSt.from]/LF[vvSt.to], n=Math.abs(U.indexOf(vvSt.to)-U.indexOf(vvSt.from)), r=v*f;
    const txt=Number.isFinite(v)?`${nl(v)} ${vvSt.from} = <b>${voluit(+r.toPrecision(8))} ${vvSt.to}</b>`:'Typ een getal.';
    showView({html:`<div class="svgwrap">${ladder10SVG('lengte',{from:vvSt.from,to:vvSt.to})}</div>`,cap:`<div class="vboard"><div class="cline new">${txt}</div></div>${cap(n===0?'Dezelfde eenheid.':`${n} boogje${n===1?'':'s'}: de komma schuift ${n} plaats${n===1?'':'en'} naar ${f>1?'rechts':'links'} (${f>1?'×':':'} ${voluit(Math.pow(10,n))}).`)}`});
    $('#lfb').innerHTML=txt; if(Number.isFinite(v)) vvSt.v=v; };
  $('#lv').oninput=upd; $('#lfrom').onchange=e=>{ vvSt.from=e.target.value; upd(); }; $('#lto').onchange=e=>{ vvSt.to=e.target.value; upd(); }; upd(); }
let mtSt={e:3,m:'4,5'};
function labMacht(ui){
  ui.innerHTML=`<div class="sliders"><label>macht: <b id="me"></b><input type="range" id="mei" min="-9" max="9" step="1" value="${mtSt.e}"></label></div>
   <div class="inrow2"><label class="nf"><span>getal</span><input class="nin" id="mm" inputmode="decimal" value="${esc(mtSt.m)}" style="width:6em" aria-label="getal voor de macht"></label><span>· 10 tot de macht</span><b id="me2"></b></div><div class="fb good" id="mfb"></div>`;
  const upd=()=>{ const e=+$('#mei').value, m=num($('#mm').value); mtSt.e=e; mtSt.m=$('#mm').value; $('#me').textContent=e; $('#me2').textContent=e;
    const x=(Number.isFinite(m)?m:1)*Math.pow(10,e);
    showView({html:`${machtBoard(e)}<div class="bigformula small2" style="margin-top:14px"><div>${Number.isFinite(m)?esc(mtSt.m):'1'} · ${tien(e)} = <b>${voluit(+x.toPrecision(8))}</b></div></div>`,cap:cap(e>=0?`× ${tien(e)}: de komma schuift ${e} plaats${e===1?'':'en'} naar rechts.`:`× ${tien(e)}: de komma schuift ${-e} plaats${e===-1?'':'en'} naar links.`)});
    $('#mfb').innerHTML=`${Number.isFinite(m)?esc(mtSt.m):'1'} · ${tien(e)} = <b>${voluit(+x.toPrecision(8))}</b>`; };
  $('#mei').oninput=upd; $('#mm').oninput=upd; upd(); }
let scSt={t:'0,0450',a:'2,30',b:'2,1',op:'×'};
function labSig(ui){
  ui.innerHTML=`<label class="nf"><span>Typ een meetwaarde</span><input class="nin" id="st" value="${esc(scSt.t)}" style="width:8em" aria-label="meetwaarde"></label><div class="fb good" id="sfb"></div>
   <h3 style="margin:6px 0 0">Rekenen met meetwaarden</h3><div class="inrow2"><input class="nin" id="sa" value="${esc(scSt.a)}" style="width:6em" aria-label="eerste meetwaarde"><select id="sop" aria-label="bewerking">${['×',':','+','−'].map(o=>`<option ${o===scSt.op?'selected':''}>${o}</option>`).join('')}</select><input class="nin" id="sb" value="${esc(scSt.b)}" style="width:6em" aria-label="tweede meetwaarde"></div><div class="fb good" id="sfb2"></div>`;
  const dec=t=>{ const m=String(t).split(/[·x×]/)[0]; return m.includes(',')?m.split(',')[1].trim().length:0; };
  const upd=()=>{ scSt.t=$('#st').value; scSt.a=$('#sa').value; scSt.b=$('#sb').value; scSt.op=$('#sop').value;
    const [lo,hi]=sigRange(scSt.t), ok=Number.isFinite(num(scSt.t));
    $('#sfb').innerHTML=ok?(lo===hi?`${esc(scSt.t)} heeft <b>${lo}</b> significante cijfer${lo===1?'':'s'}.`:`${esc(scSt.t)}: <b>${lo} of ${hi}</b> significante cijfers. Nullen achteraan zonder komma zijn onduidelijk. Schrijf het met een macht van 10 als je het zeker wilt weten.`):'Typ een getal.';
    const a=num(scSt.a), b=num(scSt.b); let line='Typ twee getallen.';
    if(Number.isFinite(a)&&Number.isFinite(b)){ const op=scSt.op, r=op==='×'?a*b:op===':'?a/b:op==='+'?a+b:a-b, raw=String(+r.toPrecision(8)).replace('.',',');
      if(op==='×'||op===':'){ const n=Math.min(sigRange(scSt.a)[0],sigRange(scSt.b)[0]); line=`rekenmachine: ${raw} → kleinste aantal significante cijfers is ${n} → <b>${fmtSig(r,n)}</b>`; }
      else { const d=Math.min(dec(scSt.a),dec(scSt.b)); line=`rekenmachine: ${raw} → kleinste aantal cijfers achter de komma is ${d} → <b>${r.toFixed(d).replace('.',',')}</b>`; } }
    $('#sfb2').innerHTML=line;
    showView({html:`<div class="sigbig">${ok?sigHTML(scSt.t):'?'}</div>`,cap:`<div class="vboard"><div class="cline new">${line}</div></div>${cap('Groen: significante cijfers. Grijs: voorloopnullen.')}`}); };
  ['st','sa','sb'].forEach(id=>$('#'+id).oninput=upd); $('#sop').onchange=upd; upd(); }
let grSt='massa';
function labGrootheid(ui){
  ui.innerHTML=`<label class="partsel"><span class="small">Kies een grootheid</span><select id="gsel">${GROOT.map(g=>`<option ${g[0]===grSt?'selected':''}>${g[0]}</option>`).join('')}</select></label><div class="fb good" id="gfb"></div>`;
  const upd=()=>{ grSt=$('#gsel').value; const g=GROOT.find(x=>x[0]===grSt);
    $('#gfb').innerHTML=`Grootheid <b>${g[0]}</b>, symbool <i>${g[1]}</i>. Eenheid: <b>${g[2]}</b> (${g[3]}).${g[4]?' Dit is een basisgrootheid.':''}`;
    showView({html:grootTabel(g[0]),cap:cap('Grootheid: wat je meet. Eenheid: de maat.','Ook goed in de scheikunde: massa in gram (g), volume in mL of cm³, temperatuur in °C.')}); };
  $('#gsel').onchange=upd; upd(); }
Object.assign(LABFN,{gr:[labGrootheid,'Kies een grootheid en bekijk symbool en eenheid.'],vv:[labVoorvoegsel,'Typ een lengte en kies de eenheden.'],mt:[labMacht,'Schuif de macht en typ een getal.'],sc:[labSig,'Typ een meetwaarde, of reken met twee meetwaarden.']});

/* ---------- UITLEG ---------- */
Object.assign(SAMV,{
 gr:()=>`<p>Een <b>grootheid</b> is iets wat je kunt meten, zoals massa of tijd. De <b>eenheid</b> is de maat waarin je de grootheid uitdrukt, zoals kilogram of seconde.</p>${grootTabel()}<p>Symbolen van grootheden schrijf je schuin. Let op hoofdletters: <i>t</i> = tijd, <i>T</i> = temperatuur.</p>`,
 vv:()=>`<p>Voorvoegsels geven aan met welke factor je de eenheid vermenigvuldigt: kilo = × 1000, milli = : 1000.</p>${vvTabel()}<p><b>Manier 1</b>: tel de boogjes op de trap km · hm · dam · m · dm · cm · mm. Elk boogje naar rechts is × 10, naar links : 10.<br><b>Manier 2</b>: bij elk boogje naar rechts schuift de komma één plaats naar rechts; naar links schuift hij naar links. Vul aan met nullen.</p><p>2 km = 2000 m · 3 mm = 0,003 m</p>`,
 mt:()=>`<p>Grote en kleine getallen schrijf je met <b>machten van tien</b>: 10⁶ = 1 000 000 (een 1 met zes nullen erachter) en 10⁻⁶ = 0,000001 (een 1 met zes nullen ervoor).</p><p>Getal × macht van tien: één cijfer vóór de komma. 12 700 g = 1,27 · 10⁴ g. De macht is het aantal plaatsen dat de komma opschuift.</p>`,
 sc:()=>`<p><b>Significante cijfers</b> zeggen iets over de nauwkeurigheid. Nullen vóóraan tellen niet mee (0,010 kg heeft twee significante cijfers), nullen achteraan na de komma wel.</p><p><b>× en :</b> het antwoord krijgt evenveel significante cijfers als de meetwaarde met het <b>kleinste aantal significante cijfers</b>. 2,30 × 2,1 = 4,8 (niet 4,83). 25,0 × 18 = 4,5 · 10² (niet 450).</p><p><b>+ en −</b>: het antwoord krijgt niet meer <b>cijfers achter de komma</b> dan de meting met de minste cijfers achter de komma. 3,2 + 0,37 = 3,6.</p>`,
});
const _bwMeet=buildWalks;
buildWalks=function(){ const W=_bwMeet(); return Object.assign(W,{
 gr:[
  {uid:'gr-meten',h:'Meten',p:'Bij een proef meet je van alles: de massa van een stof, de tijd, de temperatuur. Wat je meet heet een <b>grootheid</b>.',c:'grootheid = wat je meet',v:()=>({html:grootTabel(),cap:cap('Grootheden en eenheden')})},
  {uid:'gr-eenheid',h:'De eenheid',p:'Het resultaat van je meting druk je uit in een maat: de <b>eenheid</b>. Massa meet je bijvoorbeeld in milligram, gram of kilogram.',c:'eenheid = de maat: g, kg, s, m …',v:()=>({html:grootTabel('massa'),cap:cap('Massa: eenheid kilogram (kg).')})},
  {uid:'gr-symbolen',h:'Symbolen',p:'Elke grootheid heeft een symbool. Massa is <i>m</i>, tijd is <i>t</i>, temperatuur is <i>T</i>. Let op de hoofdletters: <i>t</i> en <i>T</i> zijn verschillende grootheden.',c:'m = massa · t = tijd · T = temperatuur',v:()=>({html:grootTabel('temperatuur'),cap:cap('Temperatuur: symbool T, eenheid kelvin (K).')})},
  {uid:'gr-binas',h:'In Binas',p:'In Binas staat een tabel met grootheden en eenheden. Daar zie je de vijf basisgrootheden uit het boek, met hun symbool en eenheid.',c:'opzoeken in Binas',v:()=>({html:grootTabel('tijd'),cap:cap('Tijd: symbool t, eenheid seconde (s).')})}],
 vv:[
  {uid:'vv-wat',h:'Voorvoegsels',p:'Vóór een eenheid kan een <b>voorvoegsel</b> staan: kilo, milli, micro … Het voorvoegsel zegt met welke factor je vermenigvuldigt. Kilo is × 1000 = × 10³.',c:'kilo = × 1000 = 10³',v:()=>({html:vvTabel('kilo'),cap:cap('1 kg = 1000 g')})},
  {uid:'vv-milli',h:'Milli en micro',p:'Milli betekent een duizendste: 1 mg = 0,001 g = 10⁻³ g. Micro (µ) betekent een miljoenste: 1 µg = 10⁻⁶ g.',c:'milli = 10⁻³ · micro = 10⁻⁶',v:()=>({html:vvTabel('micro'),cap:cap('1 µg = 0,000001 g')})},
  {uid:'vv-boogjes',h:'Manier 1: boogjes tellen',p:'Zet de eenheden op een trap: km, hm, dam, m, dm, cm, mm. Elk boogje naar beneden is × 10. Van km naar m zijn drie boogjes: × 10 × 10 × 10 = × 1000.',clr:1,c:'2 km = 2 × 1000 = 2000 m',v:()=>vSVG(ladder10SVG('lengte',{from:'km',to:'m'}),cap('Drie boogjes: × 1000'))},
  {uid:'vv-omhoog',h:'Naar boven: delen',p:'Van mm naar m ga je drie boogjes omhoog. Dan deel je: : 10 : 10 : 10 = : 1000.',c:'3 mm = 3 : 1000 = 0,003 m',v:()=>vSVG(ladder10SVG('lengte',{from:'mm',to:'m'}),cap('Omhoog: : 1000'))},
  {uid:'vv-komma',h:'Manier 2: de komma schuiven',p:'Bij elk boogje naar rechts schuift de komma één plaats naar rechts. Naar links schuift hij één plaats naar links. Zijn er geen cijfers meer, vul dan aan met nullen.',clr:1,c:['2,0 km → 3 plaatsen naar rechts → 2000 m','3 mm → 3 plaatsen naar links → 0,003 m'],v:()=>({html:`<div class="bigformula small2"><div>2<span class="sg1">,</span>0 km → 2 0 0 0<span class="sg1">,</span> m</div><div>0 0 0 3<span class="sg1">,</span> mm → 0<span class="sg1">,</span>003 m</div></div>`,cap:cap('Elk boogje: de komma één plaats verder.')})}],
 mt:[
  {uid:'mt-groot',h:'Grote getallen',p:'In de scheikunde kom je heel grote en heel kleine getallen tegen. Schrijf je ze voluit, dan maak je snel een fout met de nullen. Daarom schrijf je ze als <b>macht van tien</b>.',c:'1 000 000 = 10⁶',v:()=>({html:machtBoard(6),cap:cap('Spreek uit: tien tot de macht zes.')})},
  {uid:'mt-nullen',h:'Tellen van de nullen',p:'Bij een positieve macht tel je de nullen achter de 1. 10³ = 1000, 10² = 100, 10¹ = 10 en 10⁰ = 1.',c:'10³ = 1000 · 10⁰ = 1',v:()=>({html:machtBoard(3),cap:cap('Drie nullen achter de 1.')})},
  {uid:'mt-klein',h:'Kleine getallen',p:'Getallen kleiner dan 1 hebben een negatieve macht. 10⁻³ = 0,001: een 1 met drie nullen ervoor (de nul vóór de komma telt mee).',c:'0,001 = 10⁻³',v:()=>({html:machtBoard(-3),cap:cap('Drie nullen vóór de 1.')})},
  {uid:'mt-macht',h:'Een getal met een macht',p:'12,7 kg is 12,7 × 1000 g = 12 700 g. Met een macht van tien zet je één cijfer vóór de komma: 1,27 · 10⁴ g. De komma is vier plaatsen opgeschoven.',clr:1,c:['12,7 kg = 12,7 · 10³ g','= 1,27 · 10⁴ g'],v:()=>({html:`<div class="bigformula"><div>12 700 g</div><div>= 1,27 · 10⁴ g</div></div>`,cap:cap('Eén cijfer vóór de komma.')})}],
 sc:[
  {h:'Hoe nauwkeurig meet je?',p:'Elk meetinstrument heeft een nauwkeurigheid. Met een geodriehoek meet je op 1 mm nauwkeurig: 30 mm, maar nooit 30,2 mm. Beide cijfers in 30 betekenen iets: het zijn <b>significante cijfers</b>.',c:'30 mm: 2 significante cijfers',v:()=>sigView('30',cap('Twee cijfers die iets betekenen.'))},
  {h:'Nullen vooraan tellen niet',p:'0,010 kg kun je ook schrijven als 10 g. Dat zijn twee significante cijfers. De nullen vóóraan tellen dus niet mee.',c:'0,010 kg: 2 significante cijfers',v:()=>sigView('0,010',cap('Grijs: voorloopnullen tellen niet mee.'))},
  {uid:'sc-keer',h:'Keer en delen',p:'Bij vermenigvuldigen en delen krijgt het antwoord evenveel significante cijfers als de meetwaarde met het <b>kleinste aantal</b> significante cijfers.',clr:1,c:['2,30 × 2,1 = 4,83 → 4,8','2,30: 3 cijfers · 2,1: 2 cijfers → 2'],v:()=>({html:`<div class="bigformula"><div>${sigHTML('2,30')} × ${sigHTML('2,1')}</div><div>= 4,83 → <b>4,8</b></div></div>`,cap:cap('Het kleinste aantal wint.')})},
  {uid:'sc-macht',h:'Soms een macht van tien',p:'25,0 × 18 = 450. Maar het antwoord moet twee significante cijfers hebben. Bij 450 weet je niet of de 0 meetelt. Daarom schrijf je 4,5 · 10².',c:'25,0 × 18 = 450 → 4,5 · 10²',v:()=>({html:`<div class="bigformula"><div>${sigHTML('25,0')} × ${sigHTML('18')}</div><div>= 450 → <b>4,5 · 10²</b></div></div>`,cap:cap('Zo staan er precies twee cijfers.')})},
  {uid:'sc-plus',h:'Optellen en aftrekken',p:'Bij optellen en aftrekken kijk je naar de <b>cijfers achter de komma</b>. Het antwoord krijgt er niet meer dan de meting met de minste cijfers achter de komma.',clr:1,c:['3,2 + 0,37 = 3,57 → 3,6','3,2: 1 decimaal · 0,37: 2 decimalen → 1'],v:()=>({html:`<div class="bigformula"><div>3,<b>2</b> + 0,<b>37</b></div><div>= 3,57 → <b>3,6</b></div></div>`,cap:cap('Het kleinste aantal decimalen wint.')})},
  {uid:'sc-regels',h:'Twee regels',p:'Onthoud dus twee regels. Bij × en : tel je significante cijfers. Bij + en − tel je cijfers achter de komma.',c:'× en : → significante cijfers · + en − → decimalen',v:()=>({html:`<div class="bigformula small2"><div>× en : → kleinste aantal <b>significante cijfers</b></div><div>+ en − → kleinste aantal <b>cijfers achter de komma</b></div></div>`,cap:cap('Let goed op welke regel je nodig hebt.')})}],
}); };

/* ============================================================
   WAAROM SIGNIFICANTE CIJFERS · TELWAARDE EN MEETWAARDE · WETENSCHAPPELIJKE NOTATIE · VERHOUDINGSTABEL
   (naar de uitleg van JT: 35 mL in een maatcilinder, en dan 1000 keer)
   ============================================================ */
/* ingezoomd op de schaal van een maatcilinder: 30 tot 37 mL, met de onzekerheid rond 35 mL */
function meniscusZoomSVG(lev=35,{band=true}={}){ const y=v=>200-(v-30)*24; let tk='';
  for(let v=30;v<=37.01;v+=.5){ const big=Math.abs(v-Math.round(v))<.01; tk+=`<line x1="200" x2="${big?178:188}" y1="${y(v)}" y2="${y(v)}" stroke="var(--ink)" stroke-width="${big?1.8:1}"/>${big&&v%5===0?`<text x="208" y="${y(v)+5}" font-size="15" font-weight="700" fill="var(--ink)">${v}</text>`:''}`; }
  return `<svg viewBox="0 0 300 240" role="img" aria-label="ingezoomd op de maatcilinder">
   <rect x="60" y="${y(lev)}" width="140" height="${240-y(lev)}" fill="rgba(110,170,230,.4)"/>
   <path d="M60 ${y(lev)-7} Q130 ${y(lev)+8} 200 ${y(lev)-7}" fill="none" stroke="#2f6fb0" stroke-width="4"/>
   ${band?`<rect x="56" y="${y(35.5)}" width="148" height="${y(34.5)-y(35.5)}" fill="rgba(194,65,12,.12)" stroke="#c2410c" stroke-dasharray="4 3"/><text x="130" y="${y(32)}" text-anchor="middle" font-size="13" font-weight="700" fill="#c2410c" paint-order="stroke" stroke="#fff" stroke-width="4">34,5 of 35,49 mL?</text><path d="M130 ${y(32)-14} L130 ${y(34.5)+4}" stroke="#c2410c" stroke-width="1.5"/>`:''}
   <path d="M60 10 L60 240 M200 10 L200 240" stroke="var(--ink)" stroke-width="3"/>${tk}</svg>`; }
const thousandSVG=()=>`<svg viewBox="0 0 300 240" role="img" aria-label="duizend keer meten">${[0,1,2,3].map(i=>`<g transform="translate(${30+i*52},40)">${'<path d="M10 0 L10 110 M34 0 L34 110" stroke="var(--ink)" stroke-width="2.5"/><rect x="10" y="45" width="24" height="65" fill="rgba(110,170,230,.45)"/><path d="M0 116 L44 116" stroke="var(--ink)" stroke-width="5"/>'}</g>`).join('')}<text x="250" y="105" font-size="22" font-weight="700" fill="var(--ink)">…</text><text x="150" y="196" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">1000 × 35 mL</text><text x="150" y="222" text-anchor="middle" font-size="13" fill="var(--muted)">telwaarde × meetwaarde</text></svg>`;
const SC_WHY=[
 {uid:'sc-precies',h:'Je meet nooit helemaal precies',p:'Stel: je meet 35 mL met een maatcilinder. Kijk goed: het kan ook 34,5 mL zijn, of 35,49 mL. Je meet eigenlijk nooit heel precies. Een meting heeft altijd een onzekerheid.',clr:1,c:'35 mL kan ook 34,5 mL of 35,49 mL zijn',v:()=>vSVG(meniscusZoomSVG(35),cap('Ingezoomd op de maatcilinder.'))},
 {uid:'sc-duizend',h:'En dan 1000 keer',p:'Stel dat je dit 1000 keer doet. Hoeveel mL heb je dan? Is het 35 000 mL? Of toch 34 500 mL? Of misschien 35 490 mL? Dat weet je niet zo precies als het getal 35 000 doet denken.',c:['1000 × 35 mL = 35 000 mL?','of 34 500 mL? of 35 490 mL?'],v:()=>vSVG(thousandSVG(),cap('Elke meting heeft een kleine fout. Die tellen op.'))},
 {uid:'sc-telwaarde',h:'Telwaarde en meetwaarde',p:'1000 keer is een <b>telwaarde</b>: je telt het, dus het is precies. 35 mL is een <b>meetwaarde</b>: die heeft 2 significante cijfers. Een telwaarde telt niet mee bij het aantal significante cijfers.',c:'1000 × = telwaarde (precies) · 35 mL = meetwaarde (2 cijfers)',v:()=>vSVG(thousandSVG(),cap('Telwaarde: geteld. Meetwaarde: gemeten.'))},
 {uid:'sc-twee',h:'Het antwoord in 2 significante cijfers',p:'Het antwoord mag dus ook maar 2 significante cijfers hebben. 35 000 lijkt op 5 cijfers. Schrijf het daarom in de <b>wetenschappelijke notatie</b>: 3,5 · 10⁴ mL.',c:'1000 × 35 mL = 3,5 · 10⁴ mL',v:()=>({html:`<div class="bigformula"><div>1000 × ${sigHTML('35')} mL</div><div>= <b>3,5 · 10⁴ mL</b></div></div>`,cap:cap('Rekenen met significante cijfers: zo laat je zien hoe nauwkeurig je antwoord is.')})},
 {uid:'sc-tellen',h:'Significante cijfers tellen',p:'Tel de cijfers van links naar rechts. Begin te tellen bij het eerste cijfer dat <b>geen 0</b> is. 12 heeft 2 significante cijfers. 0,0540 heeft er 3: de nullen vooraan tellen niet, de 0 achteraan wel.',clr:1,c:['12 → 2 significante cijfers','0,0540 → 3 significante cijfers'],v:()=>({html:`<div class="duo2"><div class="sigbig">${sigHTML('12')}</div><div class="sigbig">${sigHTML('0,0540')}</div></div>`,cap:cap('Grijs: telt niet mee. Groen: significant.')})}];
const MT_EXTRA=[
 {uid:'mt-notatie',h:'Wetenschappelijke notatie',p:'In de wetenschappelijke notatie schrijf je elk getal zo dat het <b>basisgetal tussen 1 en 10</b> ligt. Moet het groter of kleiner, dan vermenigvuldig je met een <b>macht van 10</b>.',clr:1,c:['224,45 = 2,2445 · 10²','0,043 = 4,3 · 10⁻²'],v:()=>({html:`<div class="bigformula small2"><div>224,45 → <b>2,2445</b> · 10²</div><div>0,043 → <b>4,3</b> · 10⁻²</div></div>`,cap:cap('Het basisgetal ligt tussen 1 en 10.')})},
 {uid:'mt-rij',h:'Alle machten op een rij',p:'Zo horen de machten van 10 bij de gewone getallen. Een negatieve macht betekent: 1 gedeeld door die macht. 10⁻¹ = 1 : 10¹ = 0,1.',c:'10⁻² = 1 : 10² = 0,01',v:()=>({html:`<div class="tablewrap">${smallTable(['macht','voluit'],[[5,'100 000'],[4,'10 000'],[3,'1000'],[2,'100'],[1,'10'],[0,'1'],[-1,'1/10¹ = 0,1'],[-2,'1/10² = 0,01']].map(([e,v])=>[tien(e),v]))}</div>`,cap:cap('Van 10⁵ tot 10⁻²')})}];
/* nieuwe opgaven bij significante cijfers */
const MEETTEL=[['1000 keer','telwaarde'],['35 mL','meetwaarde'],['12 leerlingen','telwaarde'],['2,5 g','meetwaarde'],['4 bekerglazen','telwaarde'],['20,0 °C','meetwaarde'],['3 proeven','telwaarde'],['14,8 cm','meetwaarde'],['250 moleculen in een tekening','telwaarde'],['0,75 L','meetwaarde']];
const GEN_SC0=GEN.sc;
GEN.sc=(sup,niv)=>{ const r=Math.random(); if(r>.4) return GEN_SC0(sup,niv);
  if(r<.13){ const x=pick([35,48,12,250,7.5,63]), d=Number.isInteger(x)?.5:.05, lo=x-d, hi=x+d, f=v=>String(+v.toFixed(2)).replace('.',',');
    const good=`tussen ${f(lo)} en ${f(hi)} mL`, opts=[good,`precies ${f(x)} mL`,`tussen ${f(x-1)} en ${f(x+1)} mL`,`tussen ${f(x-5)} en ${f(x+5)} mL`];
    return {key:'si'+x,label:`Hoe precies is ${f(x)} mL?`,prompt:`<div class="ask">Je meet met een maatcilinder</div><div class="big">${f(x)} mL</div><div class="small" style="text-align:center">Het laatste cijfer is het cijfer dat je nog net kunt aflezen.</div>`,
      steps:[ch('Waar ligt het echte volume?',shuffle(opts),good,{wide:1,hint:'Je rondt af op het laatste cijfer. Wat zou je allemaal als dit getal aflezen?',why:`Alles van ${f(lo)} tot ${f(hi)} lees je af als ${f(x)}. Je meet nooit helemaal precies.`})],
      view:()=>vSVG(meniscusZoomSVG(35,{band:x===35}),cap('Je meet nooit helemaal precies.'))}; }
  if(r<.26){ const R=shuffle(MEETTEL).slice(0,4);
    return {key:'sw'+R.map(x=>x[0]).join(),label:'Telwaarde of meetwaarde?',prompt:`<div class="ask">Telwaarde of meetwaarde?</div><div class="small" style="text-align:center">Een telwaarde tel je: die is precies. Een meetwaarde meet je: die heeft een onzekerheid.</div>`,
      steps:[rw('Kies bij elk getal',R.map(x=>({l:esc(x[0]),right:x[1]})),['telwaarde','meetwaarde'],{hint:'Kun je het tellen (stuks, keren)? Dan is het een telwaarde.',why:'Een telwaarde telt niet mee bij het aantal significante cijfers.'})],view:()=>vSVG(thousandSVG(),cap('Telwaarde × meetwaarde'))}; }
  const n=pick([10,100,1000,20,50]), [tm,m]=pick([['35','35'],['2,5','2.5'],['12,0','12.0'],['0,48','0.48'],['7,25','7.25']]), mv=+m, sig=sigRange(tm)[0], u=pick(['mL','g']), res=n*mv, good=fmtSig(res,sig);
  const raw=String(+res.toPrecision(8)).replace('.',','); const opts=[...new Set([good,raw,fmtSig(res,sig+1),fmtSig(res,Math.max(1,sig-1))])];
  return {key:'sk'+n+tm,label:`${n} × ${tm} ${u}`,prompt:`<div class="ask">Je doet ${n} keer een meting van ${tm} ${u}. Hoeveel ${u} is dat samen?</div><div class="big">${n} × ${tm} ${u}</div>`,
    steps:[ch(`Hoeveel significante cijfers telt ${n} keer mee?`,['geen: het is een telwaarde',`${sigRange(String(n))[0]}`],'geen: het is een telwaarde',{why:`${n} keer is geteld: een telwaarde. Alleen ${tm} ${u} (${sig} significante cijfer${sig>1?'s':''}) telt.`}),
      ch('Kies het antwoord',shuffle(opts).map(o=>({v:o,h:`${o} ${u}`})),good,{wide:1,why:`${raw} → ${sig} significante cijfer${sig>1?'s':''} (zoals ${tm}): <b>${good} ${u}</b>`,wrong:o=>o===raw?'Dat getal heeft te veel significante cijfers.':'Het aantal significante cijfers komt van de meetwaarde.'})],
    view:Q=>({html:`<div class="bigformula"><div>${n} × ${sigHTML(tm)} ${u}</div><div>= ${Q.done?`<b>${good}</b>`:raw} ${u}</div></div>`,cap:cap('De telwaarde is precies. De meetwaarde bepaalt het aantal cijfers.')})}; };
/* wetenschappelijke notatie: welke schrijfwijze is goed? */
const GEN_MT0=GEN.mt;
GEN.mt=(sup,niv)=>{ if(Math.random()>.25) return GEN_MT0(sup,niv);
  const [x,good,bad]=pick([['224,45','2,2445 · 10²',['22,445 · 10¹','0,22445 · 10³']],['0,043','4,3 · 10⁻²',['43 · 10⁻³','0,43 · 10⁻¹']],['35 000','3,5 · 10⁴',['35 · 10³','0,35 · 10⁵']],['0,00072','7,2 · 10⁻⁴',['72 · 10⁻⁵','0,72 · 10⁻³']],['6020','6,02 · 10³',['60,2 · 10²','602 · 10¹']]]);
  return {key:'mw'+x,label:`${x} in wetenschappelijke notatie`,prompt:`<div class="ask">Welke schrijfwijze is de wetenschappelijke notatie van</div><div class="big">${x}</div>`,
    steps:[ch('Kies',shuffle([good,...bad]),good,{wide:1,hint:'Het basisgetal moet tussen 1 en 10 liggen.',why:`${x} = ${good}: het basisgetal ligt tussen 1 en 10. De andere schrijfwijzen zijn even groot, maar niet de wetenschappelijke notatie.`})],
    view:()=>({html:`<div class="bigformula small2"><div>basisgetal tussen 1 en 10</div><div>× macht van 10</div></div>`,cap:cap('Wetenschappelijke notatie')})}; };

/* ---------- REKENEN MET EEN VERHOUDINGSTABEL ---------- */
function vtHTML(rows,head,known,ask,fill){ // rows: [label,[k1,k2,...]] — fill: aantal ingevulde kolommen
  return `<div class="tablewrap"><table class="ctab vtab"><tbody>${rows.map(([l,cells],ri)=>`<tr><th>${l}</th>${cells.map((c,ci)=>`<td class="${ci===0?'vtk':ci===cells.length-1?'vta':''}">${ci<fill||(ci===cells.length-1&&ri===0)?c:'…'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="small" style="margin:6px 0 0"><span class="vtk">1e kolom</span>: de bekende verhouding. <span class="vta">laatste kolom</span>: het getal waarvoor je het rekent.</p>`; }
const VT_AT=[['H2O','H',[['H',2,1.0],['O',1,16.0]]],['CO2','O',[['C',1,12.0],['O',2,16.0]]],['CH4','C',[['C',1,12.0],['H',4,1.0]]],['NH3','N',[['N',1,14.0],['H',3,1.0]]],['FeO','Fe',[['Fe',1,55.8],['O',1,16.0]]],['MgO','Mg',[['Mg',1,24.3],['O',1,16.0]]],['NaCl','Na',[['Na',1,23.0],['Cl',1,35.5]]]];
const VT_MG=[['energiedrank','suiker',250,27,'g'],['zeewater','zout',2000,70,'g'],['wijn','alcohol',750,90,'mL'],['pindakaas','vet',350,175,'g'],['bier','alcohol',330,16.5,'mL']];
GEN.vt=(sup,niv)=>{ const v=pick(['at','at','mg','terug']);
  if(v==='at'){ const [f,el,parts]=pick(VT_AT), tot=+parts.reduce((s,p)=>s+p[1]*p[2],0).toFixed(1), part=+(parts.find(p=>p[0]===el)[1]*parts.find(p=>p[0]===el)[2]).toFixed(1), pct=part/tot*100;
    const steps=[nf(`Bereken de massa's in ${f.replace(/(\d)/g,'$1')}`,[...parts.map(p=>({id:p[0],pre:`${p[0]}: ${p[1]} ×`,want:+(p[1]*p[2]).toFixed(1),tol:.06,unit:'u',w:'5em',aria:`massa ${p[0]}`})),{id:'t',pre:'totaal',want:tot,tol:.06,unit:'u',w:'5em',aria:'totaal'}],{hint:parts.map(p=>`${p[0]}: ${nl(p[2],1)} u`).join(' · '),why:parts.map(p=>`${p[0]}: ${p[1]} × ${nl(p[2],1)} = ${nl(p[1]*p[2],1)} u`).join(' · ')+` · totaal ${nl(tot,1)} u`})];
    if(sup!=='none') steps.push(ch('Wat zet je in de eerste kolom?',[{v:'a',h:`massa ${nl(tot,1)} ↔ 100%`},{v:'b',h:`massa ${nl(part,1)} ↔ 100%`},{v:'c',h:`massa 100 ↔ ${nl(tot,1)}%`}],'a',{hint:'De eerste kolom is de bekende verhouding: het hele molecuul is 100%.',why:`Het hele molecuul (${nl(tot,1)} u) is 100%.`}));
    steps.push(nf(`Massapercentage ${el} in ${f}`,[{id:'p',want:pct,tol:Math.max(.06,pct*.005),unit:'%',aria:'percentage',msg:x=>near(x,part,.2)?'Dat is de massa. Reken door naar procenten met de tabel.':near(x,100-pct,.3)?'Dat is het percentage van de andere atoomsoort(en).':'Deel eerst door het totaal, vermenigvuldig dan met de massa van '+el+'.'}],{hint:`: ${nl(tot,1)} en × ${nl(part,1)} in de tabel.`,why:`${nl(part,1)} : ${nl(tot,1)} × 100% = ${nl(pct,1)}%`}));
    return {key:'va'+f,label:`Massa% ${el} in ${f}`,prompt:`<div class="ask">Bereken met een verhoudingstabel het massapercentage ${el} in</div><div class="big">${fmlH(f)}</div><div class="small" style="text-align:center">${parts.map(p=>`${p[0]}: ${nl(p[2],1)} u`).join(' · ')}</div>`,steps,
      view:Q=>({html:vtHTML([['massa (u)',[nl(tot,1),'1',nl(part,1)]],['%',['100',nl(100/tot,3),nl(pct,1)]]],null,null,null,Q.done?3:Q.si>=1?1:0),cap:cap(Q.done?`${nl(part,1)} u van de ${nl(tot,1)} u is ${el}: ${nl(pct,1)}%`:'Vul de tabel van links naar rechts.')})}; }
  const [n,s,tot,part,u]=pick(VT_MG), pct=part/tot*100;
  if(v==='mg') return {key:'vm'+n,label:`% ${s} in ${n}`,prompt:`<div class="ask">${cap1(n)}: ${nl(tot)} ${u}, waarvan ${nl(part)} ${u} ${s}.</div><div class="big">Hoeveel procent is ${s}?</div>`,
    steps:[nf('Vul de eerste kolom in',[{id:'a',pre:`${u==='g'?'massa':'volume'} (${u})`,want:tot,tol:.01,w:'5em',aria:'totaal'},{id:'b',pre:'%',want:100,tol:.01,w:'4em',aria:'procent'}],{hint:'De eerste kolom is de bekende verhouding: het hele mengsel is 100%.',why:`${nl(tot)} ${u} = 100%`}),
      nf(`Hoeveel procent ${s}?`,[{id:'p',want:pct,tol:Math.max(.06,pct*.005),unit:'%',aria:'percentage'}],{why:`${nl(part)} : ${nl(tot)} × 100% = ${nl(pct,1)}%`})],
    view:Q=>({html:vtHTML([[`${u==='g'?'massa':'volume'} (${u})`,[nl(tot),'1',nl(part)]],['%',['100',nl(100/tot,4),nl(pct,1)]]],null,null,null,Q.done?3:Q.si>=1?1:0),cap:cap('Bekende verhouding links, je vraag rechts.')})};
  return {key:'vr'+n,label:`${s} in ${n}`,prompt:`<div class="ask">${cap1(n)}: ${nl(tot)} ${u}, met ${nl(pct,1)}% ${s}.</div><div class="big">Hoeveel ${u} ${s}?</div>`,
    steps:[nf(`Hoeveel ${u} ${s}?`,[{id:'a',want:part,tol:Math.max(.06,part*.006),unit:u,aria:'antwoord',msg:x=>near(x,pct*tot,1)?'Je bent vergeten door 100 te delen.':'100% hoort bij het hele mengsel. Reken naar 1% en dan naar het percentage.'}],{hint:`100% = ${nl(tot)} ${u}. Wat is 1%? En ${nl(pct,1)}%?`,why:`1% = ${nl(tot/100)} ${u}, dus ${nl(pct,1)}% = ${nl(part)} ${u}`})],
    view:Q=>({html:vtHTML([['%',['100','1',nl(pct,1)]],[`${u==='g'?'massa':'volume'} (${u})`,[nl(tot),nl(tot/100),nl(part)]]],null,null,null,Q.done?3:1),cap:cap('Hier is het percentage bekend: reken terug.')})}; };
Object.assign(SAMV,{vt:()=>`<p>Met een <b>verhoudingstabel</b> reken je percentages uit zonder formule. In de <b>eerste kolom</b> zet je de bekende verhouding (het geheel = 100%). In de <b>laatste kolom</b> zet je het getal waarvoor je het percentage wilt weten.</p>${vtHTML([['massa (u)',['18','1','2']],['%',['100','5,56','11,1']]],0,0,0,3)}<p>Massapercentage H in H₂O: H = 2 × 1 = 2 u, O = 1 × 16 = 16 u, totaal 18 u. 2 : 18 × 100% = 11,1%.</p>`});
LABFN.vt=[labProcent,'Meng zelf en kijk wat er met het percentage gebeurt.'];
const _bwMeet2=buildWalks;
buildWalks=function(){ const W=_bwMeet2(); W.sc=SC_WHY.concat(W.sc.filter(s=>s.h!=='Nullen vooraan tellen niet'&&s.h!=='Hoe nauwkeurig meet je?')); W.mt=W.mt.concat(MT_EXTRA);
 W.vt=[
  {uid:'vt-water',h:'Massapercentage H in water',p:'Hoeveel procent van de massa van water is waterstof? Zoek eerst de atoommassa’s op: H is 1 u, O is 16 u.',c:'H: 1 u · O: 16 u',v:()=>vSVG(molStick2D('H2O'),cap('H₂O: 2 waterstofatomen en 1 zuurstofatoom'))},
  {uid:'vt-massas',h:'De massa’s uitrekenen',p:'In H₂O zitten 2 H-atomen en 1 O-atoom. Massa H = 2 × 1 = 2 u. Massa O = 1 × 16 = 16 u. Samen: 18 u.',c:['massa H = 2 × 1 = 2 · massa O = 1 × 16 = 16','totaal = 18 u'],v:()=>vSVG(molStick2D('H2O'),cap('Totaal 18 u'))},
  {uid:'vt-tabel',h:'De verhoudingstabel',p:'Zet in de <b>eerste kolom</b> de bekende verhouding: het hele molecuul, 18 u, is 100%. Zet in de <b>laatste kolom</b> het getal waarvoor je het percentage wilt weten: 2 u waterstof.',clr:1,c:'18 u ↔ 100% · 2 u ↔ ?',v:()=>({html:vtHTML([['massa (u)',['18','1','2']],['%',['100','5,56','?']]],0,0,0,1),cap:cap('Eerst de bekende verhouding.')})},
  {uid:'vt-rekenen',h:'Uitrekenen',p:'Deel eerst door 18: dan heb je 1 u. Vermenigvuldig dan met 2. Zo vind je het percentage waterstof.',c:'100 : 18 × 2 = 11,1%',v:()=>({html:vtHTML([['massa (u)',['18','1','2']],['%',['100','5,56','11,1']]],0,0,0,3),cap:cap('Massapercentage H in H₂O = 11,1%')})},
  {uid:'vt-mengsel',h:'Ook bij mengsels',p:'Bij een mengsel werkt het net zo. 250 g energiedrank is 100%. Daarin zit 27 g suiker. 100 : 250 × 27 = 10,8%.',clr:1,c:'250 g ↔ 100% · 27 g ↔ 10,8%',v:()=>({html:vtHTML([['massa (g)',['250','1','27']],['%',['100','0,4','10,8']]],0,0,0,3),cap:cap('Massapercentage suiker: 10,8%')})}];
 return W; };
/* klein molecuulplaatje (2D) voor de uitleg */
function molStick2D(f){ const A={H2O:[['O',150,110],['H',100,150],['H',200,150]]}[f]; return `<svg viewBox="0 0 300 240" role="img" aria-label="${f}">${A.slice(1).map(a=>`<line x1="${A[0][1]}" y1="${A[0][2]}" x2="${a[1]}" y2="${a[2]}" stroke="#9aa3b2" stroke-width="8"/>`).join('')}${A.map(([s,x,y])=>`<circle cx="${x}" cy="${y}" r="${s==='H'?22:32}" fill="${s==='H'?'#f4f4f4':'#d83a3a'}" stroke="#16233b" stroke-width="1.5"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="700" fill="${s==='H'?'#16233b':'#fff'}">${s}</text>`).join('')}<text x="150" y="215" text-anchor="middle" font-size="14" fill="var(--muted)">H: 1 u · O: 16 u</text></svg>`; }
