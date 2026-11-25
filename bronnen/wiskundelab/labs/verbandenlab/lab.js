/* Verbandenlab: periodieke verbanden, machtsfuncties en hogeremachtsvergelijkingen. */
const G=OefenGrafiek,grafiek=G.grafiek,venster=G.venster;
const SUP={2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶'};
const macht=(a,p,q,n,naam='f(x)')=>{const kern=p===0?`x${SUP[n]}`:`(x ${p>0?'−':'+'} ${nl(Math.abs(p))})${SUP[n]}`;return `${naam} = ${a===1?'':a===-1?'−':nl(a)}${kern}${q===0?'':(q<0?' − ':' + ')+nl(Math.abs(q))}`;};
// Een periodieke grafiek: golf (sinus), zaagtand of blok, met periode P, evenwichtsstand e en amplitude A.
function golf(soort,P,e,A,fase=0){return t=>{const u=(((t-fase)/P)%1+1)%1;
  if(soort==='zaag')return e-A+2*A*u;if(soort==='blok')return u<.5?e+A:e-A;if(soort==='driehoek')return e+A*(u<.5?4*u-1:3-4*u);return e+A*Math.sin(2*Math.PI*u);};}

/* ---------- Oefenen ---------- */
function vPeriodiek(){
  const soort=kies(['golf','golf','driehoek','zaag']),P=kies([2,3,4,5,6,8,10,12]),A=kies([1,2,3,4,5,10,15,20]),e=kies([0,2,5,10,20,50])+A,t1=P*3.2;
  const f=golf(soort,P,e,A),st=G.stapVoor(e+A*1.3),v={x0:0,x1:Math.ceil(t1),y0:0,y1:Math.ceil((e+A)*1.25/st)*st,xnaam:'t',ynaam:'y'};
  const max=e+A,min=e-A,tp={golf:P/4,driehoek:P/2,zaag:P*.999}[soort];
  return {tag:'periode en amplitude',ask:'In de figuur zie je een periodieke grafiek.',big:'Bepaal de periode, de evenwichtsstand en de amplitude.',cap:['Periodiek verband','Hetzelfde stuk grafiek herhaalt zich steeds.'],
    scene:fa=>grafiek({v,f:[{f}],hlijn:fa>=2?[{y:e,t:`evenwichtsstand ${nl(e)}`}]:[],vlijn:fa>=1?[{x:tp},{x:tp+P,t:`periode ${nl(P)}`}]:[],alt:'Periodieke grafiek'}),
    steps:[{t:'Periode',type:'getal',hint:'Hoe lang duurt het voordat de grafiek zich herhaalt? Meet van top tot top.',velden:[{l:'periode',a:P}],diag:[[P/2,'Dat is een halve periode: meet van top tot de volgende top.'],[2*P,'Dat zijn twee perioden.']],tip:'Afstand tussen twee toppen',uit:`periode = ${nl(P)}`},
      {t:'Evenwichtsstand',type:'getal',hint:'De evenwichtsstand ligt midden tussen het hoogste en het laagste punt.',velden:[{l:'evenwichtsstand',a:e}],diag:[[max-min,'Dat is het verschil. Tel hoogste en laagste op en deel door 2.']],tip:`(${nl(max)} + ${nl(min)}) : 2`,uit:`evenwichtsstand = (${nl(max)} + ${nl(min)}) : 2 = ${nl(e)}`},
      {t:'Amplitude',type:'getal',hint:'De amplitude is de afstand van de evenwichtsstand tot het hoogste punt.',velden:[{l:'amplitude',a:A}],diag:[[2*A,'Dat is het verschil tussen hoogste en laagste punt. De amplitude is de helft.'],[max,'Dat is het hoogste punt. Trek de evenwichtsstand eraf.']],tip:`${nl(max)} − ${nl(e)}`,uit:`amplitude = ${nl(max)} − ${nl(e)} = ${nl(A)}`}],
    res:`P = ${nl(P)}, evenwicht ${nl(e)}, A = ${nl(A)}`};
}
function vVooruit(){
  const P=kies([4,5,6,8]),vals=Array.from({length:P},()=>rnd(1,9));const f=t=>{const i=((Math.round(t)%P)+P)%P;return vals[i];};
  const T=rnd(20,90),r=T%P,v={x0:0,x1:2*P,y0:0,y1:10,xnaam:'t',ynaam:'N'};
  const pts=Array.from({length:2*P+1},(_,t)=>({x:t,y:f(t),t:t<P?String(f(t)):''}));
  return {tag:'vooruit rekenen',ask:`Het patroon in de figuur herhaalt zich steeds. De periode is ${P}.`,big:`Wat is N bij t = ${T}?`,cap:['Periodiek vooruit','Haal er hele perioden af: je komt uit op een t die je in de figuur kunt aflezen.'],
    scene:fa=>grafiek({v,segment:pts.slice(1).map((p,i)=>({x1:pts[i].x,y1:pts[i].y,x2:p.x,y2:p.y})),punten:pts.concat(fa>=1?[{x:r,y:f(r),t:`t = ${r}`,cls:'top'}]:[]),alt:'Periodiek patroon'}),
    steps:[{t:'Hele perioden eraf',tussen:true,type:'getal',hint:`Deel ${T} door ${P}. Wat blijft er over (de rest)?`,velden:[{l:'rest',a:r}],tip:`${T} = ${Math.floor(T/P)} × ${P} + ${r}`,uit:`${T} = ${Math.floor(T/P)} × ${P} + ${r}: N(${T}) = N(${r})`},
      {t:'Lees af',type:'getal',hint:`Lees N af bij t = ${r}.`,velden:[{l:`N(${T})`,a:f(r)}],tip:`N(${r})`,uit:`N(${T}) = N(${r}) = ${f(r)}`}],
    res:`N(${T}) = ${f(r)}`};
}
function vVorm(){
  const n=kies([2,3,4,5]),a=kies([1,-1,0.5,-0.5,2]),fx=macht(a,0,0,n),even=n%2===0;
  const KL=['var(--green)','#b45309','#7c3aed'],CL=['g-f','g-f2','g-f3'],L=['A','B','C'];
  const kand=hussel([{n,a,ok:true},{n:even?n+1:n+1,a,f:`Dat is een ${(n+1)%2===0?'even':'oneven'} macht: de vorm klopt niet.`},{n,a:-a,f:`Het teken van a klopt niet: bij a ${a>0?'<':'>'} 0 klapt de grafiek om.`}]);
  const v={x0:-3,x1:3,y0:-8,y1:8};
  return {tag:'vorm van een machtsfunctie',ask:`Gegeven is ${fx}.`,big:'Welke grafiek hoort erbij?',cap:['Machtsfuncties','Even macht: dal of berg. Oneven macht: een S-vorm.'],
    scene:()=>grafiek({v,f:kand.map((k,i)=>({f:x=>k.a*x**k.n,cls:CL[i]})),letters:kand.map((k,i)=>({x:[-2.2,0.6,2.2][i],y:klem(k.a*[-2.2,0.6,2.2][i]**k.n+(i===1?1.2:0),-7,7),t:L[i],kleur:KL[i]})),alt:'Drie grafieken A, B en C'}),
    steps:[{t:'Even of oneven macht?',tussen:true,type:'keuze',hint:`De macht is ${n}.`,opts:[{t:'even: dal- of bergvorm',ok:even,f:'Bij een oneven macht gaat de grafiek aan één kant omhoog en aan de andere kant omlaag.'},{t:'oneven: S-vorm',ok:!even,f:'Bij een even macht gaan beide kanten dezelfde kant op.'}],uit:even?'Even macht: dal- of bergvorm.':'Oneven macht: S-vorm.'},
      {t:'Kies de grafiek',type:'keuze',hint:`Let ook op het teken van a = ${nl(a)}.`,opts:kand.map((k,i)=>({t:'grafiek '+L[i],ok:!!k.ok,f:k.f})),uit:`${fx}: grafiek ${L[kand.findIndex(k=>k.ok)]}`}],
    res:`${fx}: grafiek ${L[kand.findIndex(k=>k.ok)]}`};
}
function vTop(){
  const n=kies([3,4,5,6]),a=kies([1,-1,2,-2,0.5]),p=rnd(-5,5),q=rnd(-6,6),fx=macht(a,p,q,n),even=n%2===0,v=venster([[p,q],[p+1.5,q+a*1.5**n],[p-1.5,q+a*(-1.5)**n]],6);
  const naam=even?'top':'symmetriepunt';
  return {tag:even?'top':'symmetriepunt',ask:`Gegeven is ${fx}.`,big:`Geef het soort punt en de coördinaten.`,cap:['Verschoven machtsfunctie','y = a(x − p)ⁿ + q heeft (p, q) als top (n even) of symmetriepunt (n oneven).'],
    scene:fa=>fa>=2?grafiek({v,titel:fx,f:[{f:x=>a*(x-p)**n+q}],punten:[{x:p,y:q,t:`${naam} ${pt(p,q)}`,cls:'top'}]}):leegBeeld(v,fx),
    steps:[{t:'Top of symmetriepunt?',type:'keuze',hint:`De macht is ${n}: ${even?'even':'oneven'}.`,opts:[{t:'top',ok:even,f:'Bij een oneven macht heeft de grafiek geen top maar een symmetriepunt.'},{t:'symmetriepunt',ok:!even,f:'Bij een even macht heeft de grafiek een top.'}],uit:`${naam}`},
      {t:'Coördinaten',type:'getal',hint:'Bij a(x − p)ⁿ + q is het punt (p, q). Let op het teken van p.',velden:[{l:'x',a:p},{l:'y',a:q}],diagFn:w=>Math.abs(w[0]+p)<1e-9&&p!==0?`Let op het teken: (x ${p>0?'−':'+'} ${Math.abs(p)}) is 0 bij x = ${nl(p)}.`:null,tip:'Het haakje is 0 bij x = p.',uit:`${naam} ${pt(p,q)}`}],
    res:`${fx}: ${naam} ${pt(p,q)}`};
}
function vVergelijking(){
  const n=kies([3,4,5,6]),even=n%2===0,mooi=Math.random()<.5,neg=even&&Math.random()<.2;
  let c,opl;if(mooi){const r=rnd(2,4);c=r**n*(even?1:kies([1,-1]));opl=even?[r,-r]:[Math.sign(c)*r];}else{c=rnd(5,90)*(even?1:kies([1,-1]));opl=even?[c**(1/n),-(c**(1/n))]:[Math.sign(c)*Math.abs(c)**(1/n)];}
  const k=kies([1,1,2,3]),b=rnd(-9,9),rechts=k*c+b;if(neg){c=-rnd(2,40);opl=[];}
  const R=neg?k*c+b:rechts,opg=`${k===1?'':k}x${SUP[n]} ${b<0?'−':'+'} ${Math.abs(b)} = ${R}`.replace(' + 0',''),v={x0:-4,x1:4,y0:Math.min(-10,c-5),y1:Math.max(10,c+5)};
  const tol=mooi?.005:.0051,steps=[];
  if(k!==1||b!==0)steps.push({t:`Maak x${SUP[n]} vrij`,tussen:true,type:'getal',hint:`${b?`Haal ${b} van beide kanten af`:''}${b&&k!==1?', dan ':''}${k!==1?`deel door ${k}`:''}.`,velden:[{l:`x${SUP[n]} =`,a:c}],tip:`(${R} − ${b}) : ${k}`.replace('− −','+ '),uit:`x${SUP[n]} = ${nl(c)}`});
  steps.push({t:'Hoeveel oplossingen?',tussen:!neg,type:'keuze',hint:even?'Even macht: een kwadraat-achtige grafiek. Is de rechterkant positief of negatief?':'Oneven macht: elke uitkomst komt precies één keer voor.',
    opts:[{t:'geen',ok:opl.length===0,f:opl.length?'Er zijn wel oplossingen.':''},{t:'één',ok:opl.length===1,f:even?'Bij een even macht is −x net zo goed een oplossing.':''},{t:'twee',ok:opl.length===2,f:even?`x${SUP[n]} is nooit negatief.`:'Bij een oneven macht is er precies één oplossing.'}],uit:opl.length===0?`Geen oplossing: x${SUP[n]} is nooit negatief.`:`${opl.length} oplossing${opl.length>1?'en':''}`});
  if(opl.length)steps.push({t:'Los op',type:'getal',paar:opl.length===2,hint:`Neem de ${n}e-machtswortel: ${nl(Math.abs(c))} ^ (1/${n}).${even?' Vergeet de negatieve oplossing niet.':''}`,velden:opl.map((x,i)=>({l:i?'of x =':'x =',a:x,tol,toon:nl(r2(x))})),
    diagFn:w=>opl.length===2&&w.every(x=>x>0)?'Ook een negatief getal tot een even macht geeft een positief getal.':Math.abs(w[0]-Math.abs(c)/n)<.01?`Je hebt gedeeld door ${n}. Neem de ${n}e-machtswortel.`:null,tip:`${nl(Math.abs(c))} ^ (1 ÷ ${n})`,uit:opl.map(x=>`x = ${mooi?nl(x):'≈ '+nl(r2(x))}`).join(' of ')});
  return {tag:'hogeremachtsvergelijking',ask:'Los op. Rond zo nodig af op twee decimalen.',big:opg,cap:['xⁿ = c','Even n: twee oplossingen of geen. Oneven n: één oplossing.'],
    scene:fa=>fa>=steps.length?grafiek({v,f:[{f:x=>x**n},{f:()=>c,cls:'g-f2'}],punten:opl.map(x=>({x,y:c,t:`x ≈ ${nl(r2(x))}`})),alt:`Grafiek van y = x${SUP[n]} en y = ${nl(c)}`}):leegBeeld(v,opg),
    steps,res:`${opg}: ${opl.length?opl.map(x=>nl(r2(x))).join(' of '):'geen oplossing'}`};
}
const LEVELS=[
  {id:1,title:'Periode en amplitude',ex:'periode · evenwichtsstand · amplitude',desc:'Lees de kenmerken af van een periodieke grafiek.',maak:vPeriodiek},
  {id:2,title:'Periodiek vooruit',ex:'t = 47, periode 5: rest 2',desc:'Gebruik de periode om ver vooruit te rekenen.',maak:vVooruit},
  {id:3,niv:['havo', 'vwo'],title:'Vorm van machtsfuncties',ex:'even: dal · oneven: S',desc:'Herken de grafiek van y = axⁿ.',maak:vVorm},
  {id:4,niv:['havo', 'vwo'],title:'Top of symmetriepunt',ex:'a(x − p)ⁿ + q → (p, q)',desc:'Bepaal het bijzondere punt van een verschoven machtsfunctie.',maak:vTop},
  {id:5,niv:['havo', 'vwo'],title:'Hogeremachtsvergelijkingen',ex:'x⁴ = 81 → x = 3 of x = −3',desc:'Los xⁿ = c op, ook na eerst vrijmaken.',maak:vVergelijking},
  {id:6,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vPeriodiek,vVooruit,vVorm,vTop,vVergelijking])()},
  {id:7,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Periode, amplitude en vooruit rekenen door elkaar.',maak:()=>kies([vPeriodiek,vVooruit])()},
];
const startBeeld=()=>grafiek({v:{x0:0,x1:24,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],hlijn:[{y:6,t:'evenwichtsstand'}],alt:'Periodieke grafiek'});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'macht',n:3,a:1,p:0,q:0,soort:'golf',P:6,A:3,e:5},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Bij <i>Machtsfunctie</i> verander je n, a, p en q van y = a(x − p)ⁿ + q. Bij <i>Periodiek</i> kies je een vorm en verander je periode, amplitude en evenwichtsstand.</p>','Verander de getallen en kijk wat er met de grafiek gebeurt.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['macht','Machtsfunctie'],['per','Periodiek']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='macht'?schuif('n','n',1,6,1,V.n)+schuif('a','a',-3,3,.5,V.a)+schuif('p','p',-6,6,1,V.p)+schuif('q','q',-6,6,1,V.q)
      :`<div class="pick"><span class="seg" role="group" aria-label="Vorm">${[['golf','Golf'],['driehoek','Driehoek'],['zaag','Zaagtand'],['blok','Blok']].map(([k,t])=>`<button type="button" data-soort="${k}" aria-pressed="${V.soort===k}">${t}</button>`).join('')}</span></div>`+schuif('P','periode',1,12,1,V.P)+schuif('A','amplitude',0,6,.5,V.A)+schuif('e','evenwicht',0,10,.5,V.e)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#left').querySelectorAll('[data-soort]').forEach(b=>b.onclick=()=>{V.soort=b.dataset.soort;$('#left').querySelectorAll('[data-soort]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.soort===V.soort)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.modus==='per'){const f=golf(V.soort,V.P,V.e,V.A);
    toon(grafiek({v:{x0:0,x1:30,y0:0,y1:18,xnaam:'t',ynaam:'y'},f:[{f}],hlijn:[{y:V.e,t:'evenwichtsstand'}],alt:'Periodieke grafiek'}));
    $('#vform').textContent=`periode ${V.P} · amplitude ${nl(V.A)} · evenwichtsstand ${nl(V.e)}`;
    $('#vtab').innerHTML=rw('hoogste punt',nl(V.e+V.A))+rw('laagste punt',nl(V.e-V.A))+rw('herhaalt zich na',`${V.P}`);
    caption('Periodiek verband','De evenwichtsstand ligt midden tussen hoogste en laagste punt.');return;}
  const {n,a,p,q}=V,f=x=>a*(x-p)**n+q,even=n%2===0,soort=n===1?'lijn':even?'top':'symmetriepunt';
  toon(grafiek({v:G.VAST,titel:macht(a,p,q,n).replace('x¹','x').replace('¹',''),f:[{f:x=>x**n,cls:'g-spook'},{f}],punten:a&&n>1?[{x:p,y:q,t:`${soort} ${pt(p,q)}`,cls:'top'}]:[],alt:'Machtsfunctie'}));
  $('#vform').textContent=n===1?'n = 1: een rechte lijn':`${even?'even':'oneven'} macht: ${soort} ${pt(p,q)}`;
  $('#vtab').innerHTML=rw('vorm',n===1?'lijn':even?(a>0?'dalvorm':'bergvorm'):'S-vorm')+rw('a',a>0?'positief':a<0?'negatief: omgeklapt':'0: horizontale lijn')+rw('verschoven',`${Math.abs(p)} naar ${p>=0?'rechts':'links'}, ${Math.abs(q)} ${q>=0?'omhoog':'omlaag'}`);
  caption(macht(a,p,q,Math.max(n,2)).replace(/[²³⁴⁵⁶]/,SUP[n]||''),'De stippellijn is y = xⁿ.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'Periodiek',s:[
    {t:'Herhaling',p:'Bij een <b>periodiek verband</b> herhaalt de grafiek zich steeds. Een stuk dat één keer helemaal voorkomt, heet een <b>periode</b>. De lengte daarvan is ook de periode: hier 8.',sc:()=>grafiek({v:{x0:0,x1:24,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],vlijn:[{x:2},{x:10,t:'periode 8'}]})},
    {t:'Evenwichtsstand en amplitude',p:'Hoogste punt 10, laagste punt 2. De <b>evenwichtsstand</b> ligt midden: (10 + 2) : 2 = 6. De <b>amplitude</b> is de afstand van de evenwichtsstand tot het hoogste punt: 10 − 6 = 4.',sc:()=>startBeeld()},
    {t:'Ver vooruit',p:'Periode 8. Wat is y bij t = 50? 50 = 6 × 8 + 2. Dus y(50) = y(2): lees af bij t = 2.',sc:()=>grafiek({v:{x0:0,x1:24,y0:0,y1:12,xnaam:'t',ynaam:'y'},f:[{f:golf('golf',8,6,4)}],punten:[{x:2,y:10,t:'t = 2'}]})}]},
  {n:'Machtsfuncties',s:[
    {t:'Even macht',p:'y = x², y = x⁴, y = x⁶: een <b>dalvorm</b>, met een top in (0, 0). Hoe hoger de macht, hoe platter bij 0 en hoe steiler daarbuiten.',sc:()=>grafiek({v:{x0:-3,x1:3,y0:-2,y1:8},f:[{f:x=>x*x,cls:'g-spook'},{f:x=>x**4}],punten:[{x:0,y:0,t:'top (0, 0)',cls:'top'}]})},
    {t:'Oneven macht',p:'y = x³, y = x⁵: een <b>S-vorm</b>. De grafiek is puntsymmetrisch in (0, 0): dat heet het <b>symmetriepunt</b>.',sc:()=>grafiek({v:{x0:-3,x1:3,y0:-8,y1:8},f:[{f:x=>x**3}],punten:[{x:0,y:0,t:'symmetriepunt (0, 0)',cls:'top'}]})},
    {t:'Verschuiven',p:'y = 2(x − 3)⁴ + 1 is y = 2x⁴, 3 naar rechts en 1 omhoog. De top is <b>(3, 1)</b>. Bij een oneven macht is (p, q) het symmetriepunt.',sc:()=>grafiek({v:G.VAST,titel:'y = 2(x − 3)⁴ + 1',f:[{f:x=>2*x**4,cls:'g-spook'},{f:x=>2*(x-3)**4+1}],punten:[{x:3,y:1,t:'top (3, 1)',cls:'top'}]})}]},
  {n:'xⁿ = c',s:[
    {t:'Even macht',p:'x⁴ = 81. Zowel 3⁴ als (−3)⁴ is 81. Dus <b>x = 3 of x = −3</b>. En x⁴ = −16 heeft <b>geen</b> oplossing.',sc:()=>grafiek({v:{x0:-4,x1:4,y0:-20,y1:100},f:[{f:x=>x**4},{f:()=>81,cls:'g-f2'}],punten:[{x:3,y:81,t:'x = 3'},{x:-3,y:81,t:'x = −3'}]})},
    {t:'Oneven macht',p:'x³ = −64 heeft precies één oplossing: <b>x = −4</b>. Bij een oneven macht kan c ook negatief zijn.',sc:()=>grafiek({v:{x0:-5,x1:5,y0:-80,y1:80},f:[{f:x=>x**3},{f:()=>-64,cls:'g-f2'}],punten:[{x:-4,y:-64,t:'x = −4'}]})},
    {t:'Eerst vrijmaken',p:'2x⁵ + 3 = 67. Eerst x⁵ vrijmaken: 2x⁵ = 64, x⁵ = 32. Dan x = 32^(1/5) = <b>2</b>.',sc:()=>leegBeeld({x0:-3,x1:3,y0:-40,y1:40},'2x⁵ + 3 = 67')}]},
];
const LAB={id:'verbandenlab',NIVEAUS:[['vmbo','vmbo-TL'],['havo','havo'],['vwo','vwo']],standaardNiveau:'havo',titel:'Verbandenlab',LEVELS,startBeeld,startCap:'Allerlei verbanden',WALKS,renderVrij,
  leerpadNoot:'Lineaire en exponentiële groei oefen je in het <a href="groeilab.html">Groeilab</a>, parabolen in het <a href="parabolenlab.html">Parabolenlab</a>.',
  uitlegInfo:['Wat is een verband?','Een verband beschrijft hoe twee grootheden van elkaar afhangen, bijvoorbeeld met een formule, een tabel of een grafiek.'],
  doelen:['Je kunt bij een periodiek verband de periode, de evenwichtsstand en de amplitude bepalen.','Je kunt met de periode ver vooruit rekenen.','Je kunt de grafiek van een machtsfunctie herkennen.','Je kunt de top of het symmetriepunt van y = a(x − p)ⁿ + q geven.','Je kunt vergelijkingen van de vorm xⁿ = c oplossen.'],
  opRij:`<table><thead><tr><th></th><th>n even</th><th>n oneven</th></tr></thead><tbody>
    <tr><td>vorm van y = axⁿ</td><td>dal (a &gt; 0) of berg (a &lt; 0)</td><td>S-vorm</td></tr>
    <tr><td>bijzonder punt van a(x − p)ⁿ + q</td><td>top (p, q)</td><td>symmetriepunt (p, q)</td></tr>
    <tr><td>xⁿ = c</td><td>c &gt; 0: twee oplossingen · c &lt; 0: geen</td><td>altijd één oplossing</td></tr></tbody></table>
    <p class="hand">Periodiek: evenwichtsstand = (hoogste + laagste) : 2 · amplitude = hoogste − evenwichtsstand.</p>`};
