/* Groeilab: groeifactor, exponentiële groei, andere tijdseenheden, lineair of exponentieel. */
const G=OefenGrafiek,grafiek=G.grafiek;
const nlx=(x,d)=>String(Math.round(x*10**d)/10**d).replace('.',',').replace('-','−');
// Venster voor groei: t van 0 tot tmax, N van 0 tot boven het maximum.
function gv(tmax,vals){const mx=Math.max(...vals,1),st=G.stapVoor(mx*1.15);return {x0:0,x1:tmax,y0:0,y1:Math.ceil(mx*1.15/st)*st,xnaam:'t',ynaam:'N'};}
const CONTEXT=[
  {zin:(b,p)=>`Je zet € ${b} op een spaarrekening met ${p}% rente per jaar.`,e:'euro',per:'jaar',b:[500,5000],p:[1,6],afn:false},
  {zin:(b,p)=>`Een stad heeft ${b} inwoners. Het aantal groeit met ${p}% per jaar.`,e:'inwoners',per:'jaar',b:[20000,90000],p:[1,4],afn:false},
  {zin:(b,p)=>`Een auto kost nieuw € ${b}. De waarde daalt met ${p}% per jaar.`,e:'euro',per:'jaar',b:[12000,40000],p:[10,25],afn:true},
  {zin:(b,p)=>`Er zijn ${b} bacteriën. Het aantal groeit met ${p}% per uur.`,e:'bacteriën',per:'uur',b:[100,800],p:[10,40],afn:false},
  {zin:(b,p)=>`Iemand krijgt ${b} mg medicijn. Elk uur verdwijnt ${p}% uit het bloed.`,e:'mg',per:'uur',b:[200,600],p:[8,20],afn:true}];

/* ---------- Oefenen ---------- */
function vFactor(){
  const toename=Math.random()<.55,p=kies([2,3,4,5,8,12,15,20,25,30,35,2.5,1.5,0.5]),g=toename?1+p/100:1-p/100,heen=Math.random()<.55;
  const v={x0:0,x1:4,y0:0,y1:Math.ceil(100*Math.max(g,1)**4/20)*20+20,xnaam:'t',ynaam:'N'};
  const sc=fa=>grafiek({v,f:fa>=1||!heen?[{f:t=>100*g**t}]:[],punten:[{x:0,y:100,t:'100'},...(fa>=1?[{x:1,y:100*g,t:nlx(100*g,1)}]:[])]});
  if(heen)return {tag:'groeifactor',ask:`Iets ${toename?'neemt toe':'neemt af'} met ${nl(p)}% per periode.`,big:'Wat is de groeifactor?',cap:['Groeifactor','100% + of − het percentage, gedeeld door 100.'],scene:sc,
    steps:[{t:'Groeifactor',type:'getal',hint:`${toename?'Toename':'Afname'}: 100% ${toename?'+':'−'} ${nl(p)}% = ${nl(100+(toename?p:-p))}%. Deel door 100.`,velden:[{l:'groeifactor',a:g,tol:.00051}],
      diag:[[toename?1-p/100:1+p/100,`Bij ${toename?'toename':'afname'} is de groeifactor ${toename?'groter':'kleiner'} dan 1.`],[p/100,'Dat is alleen het percentage. Tel het op bij 1 of trek het af van 1.'],[1+p/10,'Deel het percentage door 100, niet door 10.']],
      tip:`1 ${toename?'+':'−'} ${nl(p/100)}`,uit:`groeifactor = ${nl(g)}`}],res:`${toename?'+':'−'}${nl(p)}% → g = ${nl(g)}`};
  return {tag:'procent bij een groeifactor',ask:`De groeifactor is ${nl(g)}.`,big:'Hoeveel procent verandert het per periode?',cap:['Van groeifactor naar procent','Groeifactor groter dan 1: toename. Kleiner dan 1: afname.'],scene:sc,
    steps:[{t:'Toename of afname?',tussen:true,type:'keuze',hint:'Vergelijk de groeifactor met 1.',opts:[{t:'toename',ok:toename,f:`${nl(g)} is kleiner dan 1: het wordt minder.`},{t:'afname',ok:!toename,f:`${nl(g)} is groter dan 1: het wordt meer.`}],uit:toename?'toename':'afname'},
      {t:'Hoeveel procent?',type:'getal',hint:`${nl(g)} is ${nl(g*100)}%. Vergelijk met 100%.`,velden:[{l:toename?'toename':'afname',a:p,tol:.051,e:'%'}],diag:[[g*100,'Dat is het nieuwe percentage. Hoeveel is het verschil met 100%?',.051],[100-g*100,'',.051]].filter(d=>d[1]&&Math.abs(d[0]-p)>.06),tip:`|${nl(g*100)} − 100|`,uit:`${nl(g*100)}% − 100% = ${toename?'+':'−'}${nl(p)}%`}],
    res:`g = ${nl(g)} → ${toename?'+':'−'}${nl(p)}%`};
}
function vFormule(){
  const c=kies(CONTEXT),b=Math.round(rnd(c.b[0],c.b[1])/100)*100||c.b[0],p=rnd(c.p[0],c.p[1]),g=c.afn?1-p/100:1+p/100,t=rnd(3,12),N=b*g**t,afr=c.e==='euro'?2:0;
  const v=gv(t+2,[b,b*g**(t+2)]),F=`N = ${nl(b)} · ${nl(g)}^t`;
  return {tag:'formule opstellen',ask:c.zin(nl(b),p),big:`Stel de formule op en bereken N na ${t} ${c.per==='jaar'?'jaar':'uur'}.`,cap:['N = b · g^t','b is de beginwaarde, g de groeifactor, t de tijd.'],
    scene:fa=>grafiek({v,f:fa>=1?[{f:x=>b*g**x}]:[],punten:[{x:0,y:b,t:`b = ${nl(b)}`},...(fa>=2?[{x:t,y:N,t:`t = ${t}: ${nlx(N,afr)}`}]:[])],titel:fa>=1?F:'',alt:'Exponentiële groei'}),
    steps:[{t:'Beginwaarde en groeifactor',type:'getal',hint:`De beginwaarde is de hoeveelheid bij t = 0. De groeifactor is 1 ${c.afn?'−':'+'} ${nl(p/100)}.`,velden:[{l:'b',a:b},{l:'g',a:g,tol:.00051}],
        diagFn:w=>Math.abs(w[1]-(c.afn?1+p/100:1-p/100))<1e-6?`Bij ${c.afn?'afname':'toename'} is de groeifactor ${c.afn?'kleiner':'groter'} dan 1.`:Math.abs(w[1]-p)<1e-6||Math.abs(w[1]-p/100)<1e-6?'Dat is het percentage, niet de groeifactor.':null,tip:`g = 1 ${c.afn?'−':'+'} ${nl(p/100)}`,uit:F},
      {t:`Bereken N bij t = ${t}`,type:'getal',hint:`Vul t = ${t} in: ${nl(b)} · ${nl(g)}^${t}.`,velden:[{l:'N',a:N,tol:afr?.0051:.51,e:c.e,toon:nlx(N,afr)}],
        diag:[[b*g*t,'Je hebt keer t gedaan. Bij exponentiële groei is het tot de macht t.',.51],[b+b*(g-1)*t,'Dat is lineaire groei. Hier groeit het percentage over het nieuwe bedrag.',.51],[(b*g)**t,`Alleen ${nl(g)} gaat tot de macht ${t}, niet ${nl(b)}.`,.51]],
        tip:`${nl(b)} × ${nl(g)} ^ ${t}`,uit:`N = ${nl(b)} · ${nl(g)}^${t} ≈ ${nlx(N,afr)} ${c.e}`}],
    res:`${F}; N(${t}) ≈ ${nlx(N,afr)}`};
}
const EENHEDEN=[{van:'jaar',naar:'10 jaar',k:10},{van:'dag',naar:'week',k:7},{van:'maand',naar:'jaar',k:12},{van:'week',naar:'dag',k:1/7},{van:'jaar',naar:'maand',k:1/12},{van:'uur',naar:'dag',k:24}];
function vEenheid(){
  const e=kies(EENHEDEN),groot=e.k>1;let p=groot?kies([1,1.5,2,3,4,5]):kies([5,10,20,40,50,60]);if(e.naar==='dag'&&e.van==='uur')p=kies([1,2,3]);
  const afn=Math.random()<.3&&groot,g=afn?1-p/100:1+p/100,gn=g**e.k,dec=groot?3:4,pn=(gn-1)*100;
  return {tag:'andere tijdseenheid',ask:`De groeifactor per ${e.van} is ${nl(g)}.`,big:`Bereken de groeifactor per ${e.naar} (${dec} decimalen) en het percentage per ${e.naar}.`,cap:['Andere tijdseenheid',groot?`Een ${e.naar} is ${e.k} keer een ${e.van}: doe g^${e.k}.`:`Een ${e.naar} is 1/${Math.round(1/e.k)} ${e.van}: doe g^(1/${Math.round(1/e.k)}).`],
    scene:fa=>{const tm=groot?e.k:1,v=gv(tm,[100,100*g**tm]);return grafiek({v:{...v,xnaam:`t (${e.van})`},f:[{f:t=>100*g**t}],punten:[{x:0,y:100,t:'100'},...(fa>=1?[{x:tm,y:100*g**tm,t:nlx(100*g**tm,1)}]:[])]});},
    steps:[{t:`Groeifactor per ${e.naar}`,type:'getal',hint:groot?`Je vermenigvuldigt ${e.k} keer met ${nl(g)}: ${nl(g)}^${e.k}.`:`Neem de ${Math.round(1/e.k)}e-machtswortel: ${nl(g)}^(1/${Math.round(1/e.k)}).`,velden:[{l:`g per ${e.naar}`,a:gn,tol:0.6*10**-dec,toon:nlx(gn,dec)}],
        diag:[[g*e.k,`Je hebt ${nl(g)} keer ${groot?e.k:'1/'+Math.round(1/e.k)} gedaan. Het moet tot de macht.`,.0006],[1+(g-1)*e.k,'Je hebt het percentage vermenigvuldigd. Bij groei werk je met machten.',.0006]],
        tip:groot?`${nl(g)} ^ ${e.k}`:`${nl(g)} ^ (1 ÷ ${Math.round(1/e.k)})`,uit:`g per ${e.naar} = ${nl(g)}^${groot?e.k:`(1/${Math.round(1/e.k)})`} ≈ ${nlx(gn,dec)}`},
      {t:'Percentage',type:'getal',hint:'Groeifactor − 1, keer 100.',velden:[{l:pn>=0?'toename':'afname',a:Math.abs(pn),tol:.06,e:'%',toon:nlx(Math.abs(pn),1)}],tip:`(${nlx(gn,dec)} − 1) × 100`,uit:`${pn>=0?'+':'−'}${nlx(Math.abs(pn),1)}% per ${e.naar}`}],
    res:`per ${e.naar}: g ≈ ${nlx(gn,dec)}`};
}
function vTabel(){
  const exp=Math.random()<.55,b=rnd(2,20)*10,ts=[0,1,2,3,4];let vals,g,a;
  if(exp){g=kies([1.5,2,0.5,1.2,0.8,3]);vals=ts.map(t=>Math.round(b*g**t*100)/100);}else{a=kies([-1,1])*rnd(2,9)*5;vals=ts.map(t=>b+a*t);}
  const v=gv(5,vals.map(Math.abs)),f=exp?t=>b*g**t:t=>b+a*t,tabel=ts.map((t,i)=>`t = ${t}: ${nl(vals[i])}`).join(' · ');
  const verschil=vals[1]-vals[0],quot=vals[1]/vals[0];
  return {tag:'lineair of exponentieel',ask:`Tabel: ${tabel}.`,big:'Is de groei lineair of exponentieel? Stel de formule op.',cap:['Tabel onderzoeken','Lineair: steeds hetzelfde erbij. Exponentieel: steeds met hetzelfde getal vermenigvuldigen.'],
    scene:fa=>grafiek({v,f:fa>=2?[{f}]:[],punten:ts.map((t,i)=>({x:t,y:vals[i],t:nl(vals[i])})),alt:'Punten uit de tabel'}),
    steps:[{t:'Lineair of exponentieel?',type:'keuze',hint:`Bereken de verschillen (${nl(vals[1])} − ${nl(vals[0])}, …) en de quotiënten (${nl(vals[1])} : ${nl(vals[0])}, …). Wat is steeds gelijk?`,
        opts:[{t:'lineair: de verschillen zijn gelijk',ok:!exp,f:`De verschillen zijn niet gelijk: ${nl(verschil)} en ${nl(vals[2]-vals[1])}. Kijk naar de quotiënten.`},{t:'exponentieel: de quotiënten zijn gelijk',ok:exp,f:`De quotiënten zijn niet gelijk, de verschillen wel (steeds ${nl(verschil)}).`}],uit:exp?`Steeds × ${nl(g)}: exponentieel.`:`Steeds ${verschil>0?'+':'−'} ${nl(Math.abs(verschil))}: lineair.`},
      {t:'Stel de formule op',type:'getal',hint:exp?'N = b · g^t. b is de waarde bij t = 0, g het quotiënt.':'N = b + a · t. b is de waarde bij t = 0, a het verschil per stap.',
        velden:exp?[{l:'b',a:b},{l:'g',a:g,tol:.0051}]:[{l:'b',a:b},{l:'a',a}],tip:exp?`b = ${nl(b)}, g = ${nl(vals[1])} : ${nl(vals[0])}`:`b = ${nl(b)}, a = ${nl(vals[1])} − ${nl(vals[0])}`,
        uit:exp?`N = ${nl(b)} · ${nl(g)}^t`:`N = ${nl(b)} ${a<0?'−':'+'} ${nl(Math.abs(a))}t`}],
    res:exp?`exponentieel: N = ${nl(b)} · ${nl(g)}^t`:`lineair: N = ${nl(b)} ${a<0?'−':'+'} ${nl(Math.abs(a))}t`};
}
function vWanneer(){
  const c=kies(CONTEXT),b=Math.round(rnd(c.b[0],c.b[1])/100)*100||c.b[0],p=rnd(c.p[0],c.p[1]),g=c.afn?1-p/100:1+p/100;
  const k=rnd(3,12),grens=Math.round(b*g**(k-0.5)/10)*10;let t=0;while(c.afn?b*g**t>=grens:b*g**t<=grens)t++;
  const v=gv(t+3,[b,b*g**(t+3),grens]);
  return {tag:'wanneer?',ask:c.zin(nl(b),p),big:`Na hoeveel ${c.per==='jaar'?'jaar':'uur'} is het voor het eerst ${c.afn?'minder':'meer'} dan ${nl(grens)} ${c.e}?`,cap:['Wanneer?','Maak een tabel met de formule, of zoek het snijpunt in de grafiek.'],
    scene:fa=>grafiek({v,f:[{f:x=>b*g**x}],hlijn:[{y:grens,t:nl(grens)}],punten:fa>=2?[{x:t-1,y:b*g**(t-1),t:`t = ${t-1}: ${nlx(b*g**(t-1),0)}`},{x:t,y:b*g**t,t:`t = ${t}: ${nlx(b*g**t,0)}`}]:[],alt:'Grafiek met een grenslijn'}),
    steps:[{t:'De formule',tussen:true,type:'getal',hint:'N = b · g^t',velden:[{l:'b',a:b},{l:'g',a:g,tol:.00051}],tip:`g = 1 ${c.afn?'−':'+'} ${nl(p/100)}`,uit:`N = ${nl(b)} · ${nl(g)}^t`},
      {t:'Zoek t',type:'getal',hint:`Reken N uit voor t = ${Math.max(0,t-2)}, ${t-1}, ${t}, … Wanneer kom je voor het eerst ${c.afn?'onder':'boven'} ${nl(grens)}?`,velden:[{l:'t',a:t}],diag:[[t-1,`Bij t = ${t-1} is N ≈ ${nlx(b*g**(t-1),0)}. Dat is nog niet ${c.afn?'minder':'meer'} dan ${nl(grens)}.`]],
        tip:`t = ${t-1}: ${nlx(b*g**(t-1),0)} · t = ${t}: ${nlx(b*g**t,0)}`,uit:`t = ${t-1}: N ≈ ${nlx(b*g**(t-1),0)} en t = ${t}: N ≈ ${nlx(b*g**t,0)}. Dus na ${t} ${c.per==='jaar'?'jaar':'uur'}.`}],
    res:`na ${t} ${c.per==='jaar'?'jaar':'uur'}`};
}
/* ---------- Verdubbelings- en halveringstijd (4 TL: 2.5, 7Z) ---------- */
function vVerdubbeling(){
  const op=Math.random()<.5,g=op?kies([1.05,1.08,1.1,1.15,1.2,1.25]):kies([0.95,0.9,0.85,0.8,0.75,0.7]),b=kies([100,200,500,1000,2400]),doel=op?2:0.5;
  let best=0,bd=1e9;for(let t=0;t<=40;t=Math.round((t+.1)*10)/10){const d=Math.abs(g**t-doel);if(d<bd){bd=d;best=t;}}
  const lo=Math.floor(best),wat=op?'verdubbelingstijd':'halveringstijd',v={x0:0,x1:Math.ceil(best*1.6)+1,y0:0,y1:b*(op?2.6:1.15),xnaam:'t (jaar)',ynaam:'N'};
  return {tag:wat,ask:`Bij een hoeveelheid hoort de formule N = ${nl(b)} · ${nl(g)}ᵗ (t in jaren).`,big:`Bereken de ${wat} in één decimaal.`,cap:[op?'Verdubbelingstijd':'Halveringstijd',`De tijd tot de hoeveelheid ${op?'twee keer zo groot':'de helft'} is. Het begingetal maakt niet uit: los ${nl(g)}ᵗ = ${op?'2':'0,5'} op met inklemmen.`],
    scene:fa=>grafiek({v,f:[{f:t=>b*g**t,van:0}],hlijn:[{y:b*doel,t:`${op?'2':'½'} × ${nl(b)}`}],punten:fa>=2?[{x:best,y:b*g**best,t:`t ≈ ${nl(best)}`,cls:'top'}]:[],alt:'Exponentiële grafiek'}),
    steps:[{t:'Welke waarde zoek je?',tussen:true,type:'getal',hint:`${op?'Twee keer':'De helft van'} het begingetal ${nl(b)}.`,velden:[{l:'N =',a:b*doel}],uit:`N = ${nl(b*doel)}`},
      {t:'Inklemmen',type:'getal',hint:`Probeer t = ${lo}, ${lo+1}, … en dan in stappen van 0,1. Kies de t waarbij N het dichtst bij ${nl(b*doel)} ligt.`,velden:[{l:'t =',a:best,tol:.049,toon:nl(best)}],
        diag:[[Math.round((best-.1)*10)/10,'Bijna: kijk welke waarde het dichtst bij uitkomt.'],[Math.round((best+.1)*10)/10,'Bijna: kijk welke waarde het dichtst bij uitkomt.']],
        tip:`t = ${nl(best)} geeft N = ${nl(Math.round(b*g**best*10)/10)}.`,uit:`De ${wat} is ongeveer ${nl(best)} jaar.`}],
    res:`${wat} ≈ ${nl(best)} jaar`};
}

const LEVELS=[
  {id:1,title:'Groeifactor en procent',ex:'+5% → × 1,05 · −20% → × 0,8',desc:'Van procent naar groeifactor en terug.',maak:vFactor},
  {id:2,title:'Formule opstellen',ex:'N = b · g^t',desc:'Stel de formule op en bereken N.',maak:vFormule},
  {id:3,niv:['havo', 'vwo'],title:'Andere tijdseenheid',ex:'per week: g^7',desc:'Bereken de groeifactor per week, per jaar of per dag.',maak:vEenheid},
  {id:4,title:'Lineair of exponentieel?',ex:'verschillen of quotiënten',desc:'Onderzoek een tabel en stel de formule op.',maak:vTabel},
  {id:5,title:'Wanneer?',ex:'voor het eerst meer dan …',desc:'Zoek met een tabel wanneer een grens wordt gehaald.',maak:vWanneer},
  {id:6,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vFactor,vFormule,vEenheid,vTabel,vWanneer])()},
  {id:8,title:'Verdubbelings- en halveringstijd',ex:'g^t = 2 of g^t = 0,5',desc:'Zoek met inklemmen hoe lang het duurt tot het dubbele of de helft.',maak:vVerdubbeling},
  {id:7,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Groeifactor, formules, tabellen en grenzen door elkaar.',maak:()=>kies([vFactor,vFormule,vTabel,vWanneer,vVerdubbeling])()},
];
const startBeeld=()=>grafiek({v:{x0:0,x1:8,y0:0,y1:500,xnaam:'t',ynaam:'N'},f:[{f:t=>100*1.2**t},{f:t=>100+40*t,cls:'g-f2'}],letters:[{x:7.2,y:430,t:'× 1,2',kleur:'var(--green)'},{x:7.2,y:330,t:'+ 40',kleur:'#b45309'}],alt:'Exponentiële en lineaire groei'});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({b:100,p:20,a:20,lin:true},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>De blauwe grafiek groeit exponentieel: elke stap × g. De stippellijn groeit lineair: elke stap + a. Vergelijk ze in de tabel.</p>','Verander de beginwaarde, het percentage en de toename per stap.')}
    ${schuif('b','b',10,500,10,V.b)+schuif('p','%',-50,100,1,V.p)+schuif('a','a',-50,100,5,V.a)}
    <div class="actions"><button type="button" class="chipbtn" id="vlin" aria-pressed="${V.lin}">Lineaire groei erbij</button></div>
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><thead><tr><th>t</th><th>× g</th><th>quotiënt</th>${V.lin?'<th>+ a</th><th>verschil</th>':''}</tr></thead><tbody id="vtab"></tbody></table></section>`;
  $('#vlin').onclick=()=>{V.lin=!V.lin;renderVrij();$('#vlin').focus();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const g=1+V.p/100,e=t=>V.b*g**t,l=t=>V.b+V.a*t,T=[0,1,2,3,4,5,6];
  const v=gv(8,[...T.map(e),...(V.lin?T.map(l):[])].map(Math.abs).concat([V.b*g**8]).filter(Number.isFinite).map(x=>Math.min(x,V.b*40)));
  toon(grafiek({v,f:[{f:e},...(V.lin?[{f:l,cls:'g-f2'}]:[])],punten:[{x:0,y:V.b,t:`b = ${V.b}`}],alt:'Lineaire en exponentiële groei'}));
  $('#vform').textContent=`N = ${V.b} · ${nl(g)}^t`+(V.lin?`  en  N = ${V.b} ${V.a<0?'−':'+'} ${Math.abs(V.a)}t`:'');
  $('#vtab').innerHTML=T.map(t=>`<tr><td>${t}</td><td>${nlx(e(t),1)}</td><td>${t?'× '+nl(g):''}</td>${V.lin?`<td>${nl(l(t))}</td><td>${t?(V.a<0?'− ':'+ ')+Math.abs(V.a):''}</td>`:''}</tr>`).join('');
  caption(V.p>0?'Exponentiële toename':V.p<0?'Exponentiële afname':'Geen groei',V.p>0?'Hoe langer je kijkt, hoe sneller de exponentiële grafiek stijgt.':V.p<0?'De grafiek komt steeds dichter bij 0, maar komt er nooit op.':'Groeifactor 1: alles blijft gelijk.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Groeifactor',s:[
    {id:'procent-erbij',t:'Procent erbij',p:'Een bedrag groeit met 5% per jaar. Na een jaar heb je 100% + 5% = 105%. Dat is keer <b>1,05</b>. Dat getal heet de <b>groeifactor</b>.',sc:()=>grafiek({v:{x0:0,x1:4,y0:0,y1:140,xnaam:'t',ynaam:'N'},f:[{f:t=>100*1.05**t}],punten:[{x:0,y:100,t:'100'},{x:1,y:105,t:'105'}]})},
    {id:'procent-eraf',t:'Procent eraf',p:'Een auto verliest 20% waarde per jaar. Er blijft 100% − 20% = 80% over. De groeifactor is <b>0,8</b>. Een groeifactor kleiner dan 1 betekent afname.',sc:()=>grafiek({v:{x0:0,x1:4,y0:0,y1:120,xnaam:'t',ynaam:'N'},f:[{f:t=>100*0.8**t}],punten:[{x:0,y:100,t:'100'},{x:1,y:80,t:'80'}]})}]},
  {n:'Formule',s:[
    {id:'elk-jaar',t:'Elk jaar keer g',p:'Je zet € 2000 op de bank tegen 3% rente. Na 1 jaar: 2000 · 1,03. Na 2 jaar: 2000 · 1,03 · 1,03 = 2000 · 1,03². Na t jaar: <b>2000 · 1,03<sup>t</sup></b>.',sc:()=>grafiek({v:{x0:0,x1:12,y0:0,y1:3000,xnaam:'t',ynaam:'N'},f:[{f:t=>2000*1.03**t}],punten:[{x:0,y:2000,t:'2000'}]})},
    {id:'formule',t:'N = b · g^t',p:'<b>b</b> is de beginwaarde (bij t = 0), <b>g</b> de groeifactor en <b>t</b> de tijd. Na 10 jaar: 2000 · 1,03<sup>10</sup> ≈ <b>€ 2687,83</b>.',sc:()=>grafiek({v:{x0:0,x1:12,y0:0,y1:3000,xnaam:'t',ynaam:'N'},titel:'N = 2000 · 1,03^t',f:[{f:t=>2000*1.03**t}],punten:[{x:0,y:2000,t:'2000'},{x:10,y:2687.83,t:'2687,83'}]})}]},
  {n:'Andere tijdseenheid',s:[
    {id:'groter',t:'Groter',p:'De groeifactor per dag is 1,1. Een week is 7 dagen: 7 keer × 1,1 = × 1,1<sup>7</sup> ≈ <b>1,949</b> per week. Dat is een toename van 94,9% per week.',sc:()=>grafiek({v:{x0:0,x1:7,y0:0,y1:220,xnaam:'t (dag)',ynaam:'N'},f:[{f:t=>100*1.1**t}],punten:[{x:0,y:100,t:'100'},{x:7,y:194.87,t:'194,9'}]})},
    {id:'kleiner',t:'Kleiner',p:'De groeifactor per jaar is 1,5. Per maand is g<sup>12</sup> = 1,5, dus g = 1,5<sup>1/12</sup> ≈ <b>1,0344</b>. Op de rekenmachine: 1,5 ^ (1 ÷ 12).',sc:()=>grafiek({v:{x0:0,x1:1,y0:0,y1:160,xnaam:'t (jaar)',ynaam:'N'},f:[{f:t=>100*1.5**t}],punten:[{x:0,y:100,t:'100'},{x:1,y:150,t:'150'}]})}]},
  {n:'Lineair of exponentieel',s:[
    {id:'verschillen',t:'Verschillen',p:'Tabel: 20, 26, 32, 38. Er komt steeds <b>6</b> bij. De verschillen zijn gelijk: <b>lineaire</b> groei. N = 20 + 6t.',sc:()=>grafiek({v:{x0:0,x1:5,y0:0,y1:60,xnaam:'t',ynaam:'N'},f:[{f:t=>20+6*t,cls:'g-f2'}],punten:[0,1,2,3].map(t=>({x:t,y:20+6*t,t:String(20+6*t)}))})},
    {id:'quotienten',t:'Quotiënten',p:'Tabel: 20, 30, 45, 67,5. Steeds <b>× 1,5</b>. De quotiënten zijn gelijk: <b>exponentiële</b> groei. N = 20 · 1,5<sup>t</sup>.',sc:()=>grafiek({v:{x0:0,x1:5,y0:0,y1:120,xnaam:'t',ynaam:'N'},f:[{f:t=>20*1.5**t}],punten:[0,1,2,3].map(t=>({x:t,y:20*1.5**t,t:nl(20*1.5**t)}))})}]},
  {n:'Wanneer?',s:[
    {id:'vraag',t:'De vraag',p:'Een bedrag van € 2000 groeit met 5% per jaar: N = 2000 · 1,05<sup>t</sup>. Na hoeveel jaar is het voor het eerst meer dan € 3000?',sc:()=>grafiek({v:{x0:0,x1:12,y0:0,y1:4000,xnaam:'t',ynaam:'N'},f:[{f:t=>2000*1.05**t}],hlijn:[{y:3000,t:'3000'}]})},
    {id:'probeer',t:'Probeer t-waarden',p:'Maak een tabel met de rekenmachine. t = 8: 2000 · 1,05⁸ ≈ 2955. t = 9: 2000 · 1,05⁹ ≈ 3103. Dit heet <b>inklemmen</b>.',sc:()=>grafiek({v:{x0:0,x1:12,y0:0,y1:4000,xnaam:'t',ynaam:'N'},f:[{f:t=>2000*1.05**t}],hlijn:[{y:3000,t:'3000'}],punten:[{x:8,y:2955,t:'≈ 2955'},{x:9,y:3103,t:'≈ 3103'}]})},
    {id:'conclusie',t:'Conclusie',p:'Bij t = 8 nog niet, bij t = 9 wel. Dus na <b>9 jaar</b> is het voor het eerst meer dan € 3000. Geef altijd beide waarden: zo zie je dat de grens ertussen ligt.',sc:()=>grafiek({v:{x0:0,x1:12,y0:0,y1:4000,xnaam:'t',ynaam:'N'},f:[{f:t=>2000*1.05**t}],hlijn:[{y:3000,t:'3000'}],punten:[{x:9,y:3103,t:'t = 9'}]})}]},
  {n:'Verdubbelen en halveren',s:[
    {id:'verdubbelingstijd',t:'Verdubbelingstijd',p:'De <b>verdubbelingstijd</b> is de tijd waarin een hoeveelheid twee keer zo groot wordt. Bij g = 1,2 per jaar: 1,2³ ≈ 1,73 en 1,2⁴ ≈ 2,07. De verdubbelingstijd is ongeveer <b>4 jaar</b>. De beginwaarde maakt niet uit.',sc:()=>grafiek({v:{x0:0,x1:10,y0:0,y1:700,xnaam:'t',ynaam:'N'},f:[{f:t=>100*1.2**t}],hlijn:[{y:200,t:'2 × 100'},{y:400,t:'4 × 100'}]})},
    {id:'halveringstijd',t:'Halveringstijd',p:'Bij afname gebruik je de <b>halveringstijd</b>. Een stof halveert elke 5 uur. Na 15 uur zijn dat 3 halveringen: 800 → 400 → 200 → <b>100 mg</b>.',sc:()=>grafiek({v:{x0:0,x1:20,y0:0,y1:900,xnaam:'t',ynaam:'mg'},f:[{f:t=>800*0.5**(t/5)}],punten:[0,5,10,15].map(t=>({x:t,y:800*0.5**(t/5),t:nl(800*0.5**(t/5))}))})},
    {id:'groeifactor-erbij',t:'Groeifactor erbij',p:'Halveert iets elke 5 uur, dan is de groeifactor per 5 uur 0,5. Per uur is dat 0,5<sup>1/5</sup> ≈ 0,87.',sc:()=>grafiek({v:{x0:0,x1:20,y0:0,y1:900,xnaam:'t',ynaam:'mg'},f:[{f:t=>800*0.5**(t/5)}]})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-groeifactor',t:"Groeifactor",p:"5% erbij: groeifactor <b>1,05</b>. 5% eraf: groeifactor <b>0,95</b>. Niet 5 en niet 0,05.",sc:()=>foutBeeld("5% groei: g = 0,05","5% groei: g = 1,05\n5% afname: g = 0,95")},
    {id:'fout-optellen',t:"Procenten niet optellen",p:"3 jaar lang 10% erbij is niet 30%. 1,1³ = 1,331, dus <b>33,1%</b> erbij.",sc:()=>foutBeeld("3 × 10% = 30%","1,1³ = 1,331 → 33,1%")},
    {id:'fout-maand',t:"Per maand",p:"Groeifactor 1,12 per jaar. Per maand is dat 1,12<sup>1/12</sup> ≈ <b>1,0095</b>, niet 1,12 : 12.",sc:()=>foutBeeld("g per maand = 1,12 : 12","g per maand = 1,12^(1/12) ≈ 1,0095")}]},
];
const LAB={id:'groeilab',uitlegNiv:{havo:['fout-maand']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Groei',LEVELS,startBeeld,startCap:'Groei',WALKS,HULP,renderVrij,
  leerpadNoot:'Procentuele veranderingen oefen je ook bij <a href="procentenlab/index.html">Procenten</a>.',
  uitlegInfo:['Wat is exponentiële groei?','Bij exponentiële groei vermenigvuldig je elke tijdstap met hetzelfde getal, de groeifactor. Bij lineaire groei tel je er elke stap hetzelfde getal bij op.'],
  doelen:['Je kunt bij een procentuele verandering de groeifactor bepalen, en omgekeerd.','Je kunt bij exponentiële groei de formule N = b · g^t opstellen en gebruiken.','Je kunt de groeifactor bij een andere tijdseenheid berekenen.','Je kunt aan een tabel zien of de groei lineair of exponentieel is, en de formule opstellen.','Je kunt berekenen wanneer een grens voor het eerst wordt gehaald.','Je kunt de verdubbelingstijd en de halveringstijd met inklemmen berekenen.'],
  opRij:`<table><thead><tr><th></th><th>Lineair</th><th>Exponentieel</th></tr></thead><tbody>
    <tr><td>elke stap</td><td>+ a</td><td>× g</td></tr>
    <tr><td>formule</td><td>N = b + a · t</td><td>N = b · g^t</td></tr>
    <tr><td>in een tabel</td><td>gelijke verschillen</td><td>gelijke quotiënten</td></tr></tbody></table>
    <p class="hand">+p% → g = 1 + p/100 · −p% → g = 1 − p/100 · andere tijdseenheid: g tot de macht.</p>`};
