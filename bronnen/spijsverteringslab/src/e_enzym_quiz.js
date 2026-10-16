<script>
/* ---------- enzymlab: slot en sleutel ---------- */
const EK={zetmeel:'Amy2',eiwit:'Prot',vet:'Lip'}, SUB={zetmeel:'Zetmeel',eiwit:'Eiwit',vet:'Vet'};
const PROD={zetmeel:'maltose en daarna glucose',eiwit:'aminozuren',vet:'vetzuren en glycerol'};
let kE='zetmeel',kS='zetmeel',made=0;
function seg(el,obj,get,set){el.innerHTML='';Object.keys(obj).forEach(k=>{const b=document.createElement('button');b.className='opt';b.textContent=typeof obj[k]==='function'?obj[k]():obj[k];b.setAttribute('aria-pressed',get()===k);b.onclick=()=>{set(k);el.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===b));};el.appendChild(b);});}
const ls=$('#lockSvg'); let lock={};
function buildLock(){
  ls.innerHTML=''; made=0; const S=2.2;
  lock.enz=E('g',{transform:`translate(270,110) scale(${S})`},ls); enzymeShape(lock.enz,kE);
  T(ls,270,190,en(EK[kE]),{'text-anchor':'middle','font-weight':700});
  T(ls,226,80,'actief centrum',{'text-anchor':'end','font-size':11,fill:'var(--soft)'});
  lock.sub=E('g',{},ls); const inner=E('g',{transform:`scale(${S})`},lock.sub);
  const col={zetmeel:'#e8cf6f',eiwit:'#e48a8a',vet:'#f2d64b'}[kS];
  lock.A=E('g',{transform:'translate(-40,0)'},inner);UNIT[kS](lock.A);
  lock.B=E('g',{transform:'translate(-22,0)'},inner);UNIT[kS](lock.B,kS==='eiwit'?'#8ec98e':null);
  const kp={zetmeel:'M-14,10 L-3,0 L-14,-10 Z',eiwit:'M-14,9 A9,9 0 0 0 -14,-9 Z',vet:'M-14,8 L-3,8 L-3,-8 L-14,-8 Z'}[kS];
  lock.key=E('path',{d:kp,fill:col,stroke:'var(--o-line)','stroke-width':.8},inner);
  lock.bond=E('line',{x1:-34,x2:-28,y1:0,y2:0,stroke:'var(--o-line)','stroke-width':1.5},inner);
  lock.cnt=T(ls,12,24,'',{'font-weight':700});
  const fit=kE===kS, m=$('#lockMsg'), N=en(EK[kE]), Nl=N, M2=en(EK[kS]);
  m.className='msg'+(fit?' good':' bad');
  m.innerHTML=fit?`<span aria-hidden="true">✓</span> <b>Past.</b> ${SUB[kS]} past precies in het actieve centrum van ${Nl}. Het enzym knipt de binding door, laat de stukjes los en pakt meteen het volgende molecuul. Het enzym zelf verandert niet. Eindproduct: ${PROD[kS]}.`
    :`<span aria-hidden="true">✗</span> <b>Past niet.</b> ${SUB[kS]} heeft een andere vorm dan het actieve centrum van ${Nl}. Er gebeurt niets. ${N} breekt alleen ${SUB[kE].toLowerCase()} af. Voor ${SUB[kS].toLowerCase()} heb je ${M2} nodig.`;
  lock.t0=performance.now(); lock.last=-1;
}
function tickLock(now){
  if(!lock.sub)return; const fit=kE===kS, t=(now-lock.t0)/1000, n=Math.floor(t/4), c=(t%4)/4;
  let x, sp=0;
  if(fit){x=c<.35?270-170*(1-c/.35):270; sp=c>.6?(c-.6)/.4:0;
    if(n!==lock.last&&c>.6){lock.last=n;made++;}
    lock.enz.children[0].setAttribute('stroke-width',c>.35&&c<.6?3:1.5);
  } else {x=c<.35?270-170*(1-c/.35)-26*(c/.35):c<.6?244-Math.sin((c-.35)/.25*Math.PI)*6:244-200*((c-.6)/.4);}
  lock.sub.setAttribute('transform',`translate(${x},110)`);
  lock.A.setAttribute('transform',`translate(${-40-sp*40},${-sp*30})`);
  lock.B.setAttribute('transform',`translate(${-22-sp*20},${sp*34})`);
  lock.key.style.opacity=1-sp; lock.bond.style.opacity=sp>0?0:1; lock.sub.style.opacity=fit&&sp>.85?1-(sp-.85)/.15:1;
  lock.cnt.textContent=fit?`Afgebroken moleculen: ${made} · enzym nog heel: 1`:'Afgebroken moleculen: 0';
}
function lockSegs(){
  seg($('#kEnz'),{zetmeel:()=>en(EK.zetmeel),eiwit:()=>en(EK.eiwit),vet:()=>en(EK.vet)},()=>kE,k=>{kE=k;buildLock();});
  seg($('#kSub'),SUB,()=>kS,k=>{kS=k;buildLock();});
}
lockSegs(); buildLock();

/* ---------- enzymlab: temperatuur en pH ---------- */
const TE={amy:{k:'zetmeel',p:7,w:'in de mond'},pep:{k:'eiwit',p:2,w:'in de maag'},lip:{k:'vet',p:8,w:'in de dunne darm'}};
let tE='amy', broken=false, tt=0, lastNow=0;
const rs=$('#rateSvg');
function fT(T){return T<=37?Math.pow(2,(T-37)/10):Math.max(0,1-Math.pow((T-37)/18,2));}
function fP(P,o){return Math.exp(-((P-o)**2)/(2*1.3*1.3));}
let R={};
function buildRate(){
  rs.innerHTML='';const e=TE[tE];
  const chart=(x0,lab,xmin,xmax,fn,ticks,unit)=>{
    const g=E('g',{},rs),W=170,H=95,y0=112;
    E('line',{x1:x0,y1:y0,x2:x0+W,y2:y0,stroke:'var(--soft)'},g);E('line',{x1:x0,y1:y0,x2:x0,y2:y0-H,stroke:'var(--soft)'},g);
    let d='';for(let i=0;i<=60;i++){const v=xmin+(xmax-xmin)*i/60;d+=(i?'L':'M')+(x0+W*i/60).toFixed(1)+' '+(y0-H*fn(v)).toFixed(1);}
    E('path',{d,fill:'none',stroke:'var(--accent)','stroke-width':2.5},g);
    ticks.forEach(v=>{const x=x0+W*(v-xmin)/(xmax-xmin);E('line',{x1:x,x2:x,y1:y0,y2:y0+4,stroke:'var(--soft)'},g);T(g,x,y0+16,String(v),{'text-anchor':'middle','font-size':10,fill:'var(--soft)'});});
    T(g,x0,12,lab,{'font-size':11,'font-weight':700});T(g,x0+W,y0+30,unit,{'text-anchor':'end','font-size':10,fill:'var(--soft)'});
    const m=E('circle',{r:5,fill:'var(--warn)',stroke:'var(--paper)','stroke-width':1.5},g);
    return v=>{m.setAttribute('cx',x0+W*(v-xmin)/(xmax-xmin));m.setAttribute('cy',y0-H*(broken?0:fn(v)));};
  };
  R.mT=chart(20,'Snelheid bij pH '+e.p,0,80,fT,[0,20,37,60,80],'temperatuur (°C)');
  R.mP=chart(215,'Snelheid bij 37 °C',1,12,v=>fP(v,e.p),[2,4,7,10,12],'pH');
  E('rect',{x:10,y:150,width:380,height:140,rx:10,fill:'var(--card)',stroke:'var(--line)'},rs);
  R.mol=[];for(let i=0;i<14;i++)R.mol.push({e:E('circle',{r:3,fill:'var(--soft)',opacity:.5},rs),x:rnd(30,370),y:rnd(165,280),o:rnd(0,6)});
  R.ch=chain(rs,70,230,14,e.k,1,null,en(tE));
  R.bro=E('g',{},rs);enzymeShape(R.bro,e.k,null,true);R.bro.style.display='none';
  R.cnt=T(rs,22,172,'',{'font-size':12,'font-weight':700});
  updRate();
}
function act(){const T=+$('#tT').value,P=+$('#tP').value;return broken?0:fT(T)*fP(P,TE[tE].p);}
function updRate(){
  const T=+$('#tT').value,P=+$('#tP').value,e=TE[tE],N=en(tE),Nc=en(tE[0].toUpperCase()+tE.slice(1));
  if(T>=55)broken=true;
  $('#oT').textContent=T+' °C';$('#oP').textContent=String(P).replace('.',',');
  R.mT(T);R.mP(P);const a=act();
  const m=$('#rateMsg');m.className='msg'+(a<.3?' bad':'');
  m.innerHTML=broken?`<span aria-hidden="true">✗</span> <b>Kapot.</b> Boven ongeveer 55 °C verandert het enzym blijvend van vorm. Het actieve centrum past niet meer op ${e.k}. Afkoelen helpt niet.`
   :T<15?`<span aria-hidden="true">!</span> <b>Langzaam.</b> Bij ${T} °C bewegen de deeltjes langzaam. Ze botsen minder vaak op het enzym. Het enzym is niet kapot: maak het warmer en het werkt weer sneller.`
   :fP(P,e.p)<.3?`<span aria-hidden="true">✗</span> <b>Verkeerde pH.</b> Bij pH ${String(P).replace('.',',')} verandert de vorm van het actieve centrum. ${Nc} werkt het best bij pH ${e.p} (${e.w}).`
   :a>.85?`<span aria-hidden="true">✓</span> <b>Bijna optimaal.</b> ${Nc} werkt het snelst bij 37 °C en pH ${e.p}, precies zoals ${e.w}.`
   :`Het enzym werkt, maar niet op volle snelheid: ${Math.round(a*100)}% van het maximum.`;
}
$('#tT').oninput=updRate;$('#tP').oninput=updRate;
$('#fresh').onclick=()=>{broken=false;$('#tT').value=37;$('#tP').value=TE[tE].p;tt=0;buildRate();};
function rateSegs(){seg($('#tEnz'),{amy:()=>en('Amy'),pep:()=>en('Pep'),lip:()=>en('Lip')},()=>tE,k=>{tE=k;broken=false;$('#tT').value=37;$('#tP').value=TE[k].p;tt=0;buildRate();});}
rateSegs(); $('#tP').value=7; buildRate();
function tickRate(now){
  const dt=Math.min(.05,(now-lastNow)/1000);lastNow=now;const a=act(),T=+$('#tT').value;
  tt+=dt*a; R.ch(tt); R.ch.enz.style.display=broken?'none':''; R.bro.style.display=broken?'':'none';
  if(broken)R.bro.setAttribute('transform','translate(330,230)');
  const amp=.5+T/12;R.mol.forEach(m=>{m.e.setAttribute('cx',m.x+Math.sin(now/1000*(1+T/10)+m.o)*amp);m.e.setAttribute('cy',m.y+Math.cos(now/1000*(1.3+T/10)+m.o)*amp);});
  R.cnt.textContent=`Snelheid: ${Math.round(a*100)}%`+(T<15&&!broken?' · deeltjes traag':'');
}
let lockOn=!RM,rateOn=!RM,prevNow=0;
const lockPP=makePP($('.anim[data-anim="lock"]'),()=>{lockOn=!lockOn;lockPP.set(lockOn?'playing':'paused');});
const ratePP=makePP($('.anim[data-anim="rate"]'),()=>{rateOn=!rateOn;ratePP.set(rateOn?'playing':'paused');});
(function loop(now){const dt=now-(prevNow||now);prevNow=now;
  if($('#p-vrij').classList.contains('on')&&!$('#sub-enzym').hidden){
    if(lockOn)tickLock(now);else if(lock.t0)lock.t0+=dt;
    if(rateOn)tickRate(now);else lastNow=now;
  }else lastNow=now;requestAnimationFrame(loop);})(0);
onLevel.push(()=>{lockSegs();buildLock();rateSegs();buildRate();});

/* ---------- oefenen ---------- */
const KLIK=[['Klik op de lever.','lever'],['Klik op de maag.','maag'],['Klik op de alvleesklier.','alvleesklier'],['Klik op de galblaas.','galblaas'],
 ['Klik op de slokdarm.','slokdarm'],['Klik op de twaalfvingerige darm.','twaalf'],['Klik op de dikke darm.','dikke'],['Klik op de dunne darm.','dunne'],
 ['Klik op het orgaan dat gal maakt.','lever'],['Klik op het orgaan dat gal bewaart.','galblaas'],['Klik op het orgaan waar de vertering van eiwit begint.','maag'],
 ['Klik op het orgaan waar de vertering van zetmeel begint.','mond'],['Klik op het orgaan waar het laatste water wordt opgenomen.','dikke'],
 ['Klik op het orgaan waar de meeste voedingsstoffen het bloed in gaan.','dunne'],['Klik op het orgaan dat alvleessap maakt.','alvleesklier'],
 ['Klik op de plek waar gal en alvleessap bij het voedsel komen.','twaalf'],['Klik op het orgaan dat de ontlasting opslaat.','endel']];
const MC=[
 ['Wat is chemische vertering?','Grote moleculen afbreken tot kleine, met enzymen','Voedsel kleiner kauwen','Voedsel verplaatsen door de darm','Water opnemen in het bloed','Bij chemische vertering verandert de stof: enzymen knippen grote moleculen in kleine.'],
 ['Wat is mechanische vertering?','Voedsel kleiner maken zonder dat de stof verandert','Zetmeel afbreken tot glucose','Voedingsstoffen opnemen in het bloed','Vet afbreken met {lip}','Kauwen en kneden maken stukjes kleiner. De stof blijft dezelfde.'],
 ['Gal is ...','geen enzym: het maakt vet in kleine druppeltjes','een enzym dat vet afbreekt','een enzym dat eiwit afbreekt','het zuur uit de maag','Gal emulgeert vet. Daardoor kan {lip} meer vet tegelijk afbreken.'],
 ['Welk enzym begint in de maag met de vertering van eiwit?','{Pep}','{Amy}','{Lip}','Gal','{Pep} werkt het best in het zure maagsap (pH ongeveer 2).'],
 ['Welk enzym in speeksel breekt zetmeel af?','{Amy}','{Pep}','{Lip}','Zoutzuur','Daarom wordt brood zoet als je er lang op kauwt: er ontstaat maltose.'],
 ['Welk enzym breekt vet af?','{Lip}','{Amy2}','{Prot}','Gal','Vet wordt afgebroken tot vetzuren en glycerol.'],
 ['Wat gebeurt er met een enzym na de reactie?','Het blijft heel en kan opnieuw gebruikt worden','Het wordt ook afgebroken','Het wordt opgenomen in het bloed','Het verandert in glucose','Een enzym helpt alleen. Het wordt zelf niet verbruikt.'],
 ['Waarom breekt {amy2} geen eiwit af?','Het actieve centrum past alleen op zetmeel','Eiwit is te klein','Het werkt alleen in de maag','Eiwit lost niet op','Slot-sleutelmodel: elk enzym past op één soort stof.'],
 ['Wat gebeurt er met een enzym bij 70 °C?','Het verandert van vorm en werkt niet meer, ook niet na afkoelen','Het werkt extra snel','Het werkt weer zodra het 37 °C is','Er gebeurt niets','Hoge temperatuur verandert de vorm van het enzym blijvend.'],
 ['Waarom werkt een enzym langzaam bij 5 °C?','De deeltjes bewegen langzaam en botsen minder vaak','Het enzym is kapot','Het enzym is opgelost','Er is te weinig zuur','Bij kou is het enzym niet kapot. Opwarmen maakt het weer sneller.'],
 ['Bij welke pH werkt {pep} het best?','Ongeveer 2','Ongeveer 7','Ongeveer 8','Ongeveer 12','De maag is erg zuur door zoutzuur.'],
 ['Zetmeel wordt uiteindelijk afgebroken tot ...','glucose','aminozuren','vetzuren','glycerol','Zetmeel is een lange keten van glucose.'],
 ['Eiwitten worden afgebroken tot ...','aminozuren','glucose','vetzuren en glycerol','maltose','Een eiwit is een keten van aminozuren.'],
 ['Vetten worden afgebroken tot ...','vetzuren en glycerol','aminozuren','glucose','maltose','{Lip} knipt de vetzuren los van het glycerol.'],
 ['Door welk orgaan gaat geen voedsel?','Lever','Maag','Slokdarm','Dunne darm','De lever is een hulporgaan: hij maakt gal.'],
 ['Waar worden de meeste voedingsstoffen opgenomen?','Dunne darm','Maag','Dikke darm','Slokdarm','De dunne darm is lang en heeft darmvlokken: een enorm groot oppervlak.'],
 ['Wat zijn darmvlokken?','Uitstulpingen die het oppervlak van de darm groot maken','Bacteriën in de dikke darm','Stukjes onverteerd voedsel','Klieren die gal maken','Hoe groter het oppervlak, hoe sneller de opname in het bloed.'],
 ['Wat is peristaltiek?','Knijpbewegingen van de darmwand die voedsel verder duwen','Het afbreken van eiwit','Het opnemen van water','Het maken van speeksel','Kringspieren knijpen achter het voedsel samen.'],
 ['Wat doet het zoutzuur in de maag?','Het doodt bacteriën en laat {pep} werken','Het breekt vet af','Het neemt water op','Het maakt het voedsel minder zuur','Zoutzuur maakt de maag zuur (pH ongeveer 2).'],
 ['Wat doet alvleessap behalve enzymen leveren?','Het maakt de zure maagbrij minder zuur','Het maakt vet in druppeltjes','Het neemt water op','Het doodt bacteriën','De enzymen in de dunne darm werken het best bij pH ongeveer 8.'],
 ['Waarvoor dient het strotklepje?','Het sluit de luchtpijp af bij het slikken','Het houdt de maag dicht','Het maakt speeksel','Het knijpt de slokdarm samen','Zo komt eten niet in je longen.'],
 ['Welke stof hoeft niet verteerd te worden?','Water','Zetmeel','Eiwit','Vet','Water is al een klein molecuul en wordt direct opgenomen.'],
 ['Hoe lang blijft voedsel ongeveer in de maag?','2 tot 4 uur','10 seconden','2 tot 3 dagen','10 minuten','Daarna laat de maagportier de maagbrij beetje bij beetje door.'],
 ['Waar ligt de lever?','Rechts in de buik, direct onder het middenrif','Links onder de maag','Midden in de buik, onder de navel','Achter het hart','Een groot deel van de lever zit achter de onderste ribben.'],
 ['Waar komen gal en alvleessap bij het voedsel?','In de twaalfvingerige darm','In de maag','In de dikke darm','In de slokdarm','Ze komen samen binnen via een kleine opening in de darmwand.'],
 ['Waaruit bestaat ontlasting vooral?','Onverteerbare resten, bacteriën en water','Alleen water','Glucose en aminozuren','Gal en speeksel','Vezels kunnen we niet verteren. Ze houden de darm wel in beweging.']];
const Q={started:false};
const qc=$('#qCard'), qs=$('#qStage');
let qsvg=null;
function makeQuizSvg(){
  qsvg=body.cloneNode(true); qsvg.removeAttribute('id'); qsvg.setAttribute('viewBox',BASE.join(' '));
  qsvg.classList.remove('dim','hidelab'); ['#labels','#routes','#flow','#bolus'].forEach(s=>{const x=qsvg.querySelector(s);if(x)x.remove();});
  qsvg.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  ['#routes','#flow','#bolus','#dimmer','#focus','defs'].forEach(s=>{const x=qsvg.querySelector(s);if(x)x.remove();});
  qsvg.querySelectorAll('.organ').forEach(o=>{o.classList.remove('sel','glow');o.style.opacity='';o.onclick=()=>Q.pick&&Q.pick(o.dataset.organ);o.onkeydown=e=>{if(e.key==='Enter'){Q.pick&&Q.pick(o.dataset.organ);}};});
  qs.appendChild(qsvg);
}
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const nm=k=>ORG[k].n.toLowerCase();
Q.start=function(){Q.started=true;if(!qsvg)makeQuizSvg();Q.intro();};
Q.intro=function(){
  const st=store.get('quiz',{rondes:0,best:0}); qs.hidden=true;
  qc.innerHTML=`<h2>Oefenen</h2><p>Een ronde heeft 10 vragen: organen aanwijzen, meerkeuzevragen over vertering en enzymen, en stappen in de goede volgorde zetten.</p>
  <p class="small">Niveau: <b>${LEVEL==='boven'?'bovenbouw':'onderbouw'}</b> (wissel bovenaan). Gemaakte rondes: ${st.rondes} · beste score: ${st.best} van 10. ${st.best>=8?'Gehaald!':'Gehaald bij 8 van 10 goed.'}</p>
  <div><button class="btn" id="qGo">Start een ronde</button></div>`;
  $('#qGo').onclick=Q.round;
};
Q.round=function(){
  const k=shuf(KLIK).slice(0,4).map(x=>({t:'klik',q:x[0],a:x[1]})), m=shuf(MC).slice(0,4).map(x=>({t:'mc',q:tx(x[0]),a:tx(x[1]),w:x.slice(2,5).map(tx),u:tx(x[5])}));
  Q.list=shuf([...k,...m,{t:'volg'},{t:'volg'}]); Q.i=0; Q.res=[]; Q.ask();
};
function dots(){return `<div class="dots">${Q.list.map((_,j)=>`<span class="dot ${Q.res[j]===true?'g':Q.res[j]===false?'f':j===Q.i?'n':''}"></span>`).join('')}</div>`;}
function done(ok,txt){
  Q.res[Q.i]=ok; Q.pick=null;
  const f=document.createElement('div');f.className='msg'+(ok?' good':' bad');f.setAttribute('role','status');f.innerHTML=(ok?'<span aria-hidden="true">✓</span> <b>Goed.</b> ':'<span aria-hidden="true">✗</span> <b>Niet goed.</b> ')+txt;
  const b=document.createElement('button');b.className='btn';b.textContent=Q.i<9?'Volgende vraag':'Bekijk je score';b.onclick=()=>{Q.i++;Q.i<10?Q.ask():Q.end();};
  qc.append(f,b); qc.querySelector('.dots').outerHTML=dots(); b.focus();
}
Q.ask=function(){
  const it=Q.list[Q.i]; qs.hidden=it.t!=='klik';
  qsvg.querySelectorAll('.organ').forEach(o=>{o.classList.remove('glow');o.style.opacity='';});
  if(it.t==='klik'){
    qc.innerHTML=`${dots()}<h3>Vraag ${Q.i+1}</h3><p style="font-size:1.15rem">${it.q}</p><p class="small">Klik op de tekening${innerWidth<860?' hieronder':' hiernaast'}.</p>`;
    Q.pick=k=>{const ok=k===it.a; qsvg.querySelectorAll('.organ').forEach(o=>{if(o.dataset.organ===it.a)o.classList.add('glow');else if(o.dataset.organ!==k)o.style.opacity=.35;});
      done(ok,ok?`Dat is de ${nm(it.a)}.`:`Je klikte op de ${nm(k)}. Het goede antwoord is de ${nm(it.a)} (geel omrand).`);};
  } else if(it.t==='mc'){
    const opts=shuf([it.a,...it.w]);
    qc.innerHTML=`${dots()}<h3>Vraag ${Q.i+1}</h3><p style="font-size:1.15rem">${it.q}</p><div class="qopts">${opts.map(o=>`<button class="opt">${o}</button>`).join('')}</div>`;
    qc.querySelectorAll('.qopts .opt').forEach(b=>b.onclick=()=>{qc.querySelectorAll('.qopts .opt').forEach(x=>{x.disabled=true;if(x.textContent===it.a)x.classList.add('right');});
      const ok=b.textContent===it.a;if(!ok)b.classList.add('wrong');done(ok,it.u);});
  } else {
    const pick=shuf(ORDER).slice(0,4), sol=ORDER.filter(k=>pick.includes(k)); let chosen=[];
    qc.innerHTML=`${dots()}<h3>Vraag ${Q.i+1}</h3><p style="font-size:1.15rem">Zet in de volgorde waarin het voedsel erdoorheen gaat.</p>
     <div class="seg" id="vPool">${pick.map(k=>`<button class="opt" data-k="${k}">${ORG[k].n}</button>`).join('')}</div>
     <div class="order" id="vOrd" aria-label="Jouw volgorde"></div><div><button class="btn ghost" id="vReset">Opnieuw</button></div>`;
    const draw=()=>{$('#vOrd').innerHTML=chosen.map((k,j)=>`<span class="chip c-tr" style="font-size:.95rem;text-transform:none">${j+1}. ${ORG[k].n}</span>`).join('');
      qc.querySelectorAll('#vPool .opt').forEach(b=>b.disabled=chosen.includes(b.dataset.k));
      if(chosen.length===4){$('#vReset').disabled=true;const ok=chosen.every((k,j)=>k===sol[j]);done(ok,'Goede volgorde: '+sol.map(k=>ORG[k].n).join(' → ')+'.');}};
    qc.querySelectorAll('#vPool .opt').forEach(b=>b.onclick=()=>{chosen.push(b.dataset.k);draw();});
    $('#vReset').onclick=()=>{chosen=[];draw();};
  }
};
Q.end=function(){
  const n=Q.res.filter(x=>x).length, st=store.get('quiz',{rondes:0,best:0});st.rondes++;st.best=Math.max(st.best,n);store.set('quiz',st);qs.hidden=true;
  qc.innerHTML=`${dots()}<h2>${n} van 10 goed</h2><p>${n>=8?'Gehaald! Je kent het spijsverteringsstelsel goed.':'Nog niet gehaald (8 van 10 nodig). Kijk bij Uitleg en Vrij proberen nog eens naar de onderdelen die fout gingen.'}</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="qAgain">Nog een ronde</button><button class="btn ghost" id="qHome">Overzicht</button></div>`;
  $('#qAgain').onclick=Q.round;$('#qHome').onclick=Q.intro;
};
onTab.push(n=>{if(n==='oefen'&&!Q.started)Q.start();});
onLevel.push(()=>{if(Q.started&&!Q.list)Q.intro();});
</script>
