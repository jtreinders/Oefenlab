/* Ongelijkhedenlab: lineaire en kwadratische ongelijkheden, intervalnotatie, aflezen bij grafieken. */
const G=OefenGrafiek,grafiek=G.grafiek,venster=G.venster;
const OM={'<':'>','>':'<','≤':'≥','≥':'≤'},STRENG=t=>t==='<'||t==='>';
const lin=(a,b)=>{const d=[];if(a)d.push([a<0,(Math.abs(a)===1?'':nl(Math.abs(a)))+'x']);if(b||!a)d.push([b<0,nl(Math.abs(b))]);return d.map(([n,t],i)=>i===0?(n?'−':'')+t:(n?' − ':' + ')+t).join('');};
const kw=(a,b,c)=>{const d=[[a,'x²'],[b,'x'],[c,'']].filter(t=>t[0]!==0);if(!d.length)return '0';return d.map(([k,v],i)=>{const abs=Math.abs(k),t=(v&&abs===1)?v:nl(abs)+v;return i===0?(k<0?'−':'')+t:(k<0?' − ':' + ')+t;}).join('');};
// Een oplossing als tekst en als intervallen op de x-as. o = {soort:'links'|'rechts'|'tussen'|'buiten'|'alle'|'geen'|'niet'|'punt', a, b, open}
function oplTekst(o){const A=nl(o.a),B=nl(o.b??0),l=o.open?'<':'≤';
  return {links:`x ${l} ${A}`,rechts:`x ${o.open?'>':'≥'} ${A}`,tussen:`${A} ${l} x ${l} ${B}`,buiten:`x ${l} ${A} ∨ x ${o.open?'>':'≥'} ${B}`,alle:'elke x',geen:'geen enkele x',niet:`x ≠ ${A}`,punt:`x = ${A}`}[o.soort];}
function oplInt(o){const op=!!o.open;
  return {links:[{tot:o.a,openR:op}],rechts:[{van:o.a,openL:op}],tussen:[{van:o.a,tot:o.b,openL:op,openR:op}],buiten:[{tot:o.a,openR:op},{van:o.b,openL:op}],alle:[{}],geen:[],niet:[{tot:o.a,openR:true},{van:o.a,openL:true}],punt:[{van:o.a,tot:o.a}]}[o.soort];}
function oplBand(o){return {links:[{tot:o.a}],rechts:[{van:o.a}],tussen:[{van:o.a,tot:o.b}],buiten:[{tot:o.a},{van:o.b}],alle:[{}],geen:[],niet:[{}],punt:[]}[o.soort];}
function intervalNot(o){const A=nl(o.a),B=nl(o.b??0),L=o.open?'⟨':'[',Rr=o.open?'⟩':']';
  return {links:`⟨←, ${A}${Rr}`,rechts:`${L}${A}, →⟩`,tussen:`${L}${A}, ${B}${Rr}`}[o.soort];}

/* ---------- Oefenen ---------- */
function vLineair(){
  // a·x + b  teken  c·x + d, met een mooie grens
  let a,c,g;do{a=kies([-5,-4,-3,-2,2,3,4,5,6]);c=kies([-3,-2,-1,1,2,3]);}while(a===c);
  g=rnd(-6,6);const b=rnd(-9,9),d=(a-c)*g+b,t=kies(['<','>','≤','≥']),k=a-c,teken=k<0?OM[t]:t;
  const opg=`${lin(a,b)} ${t} ${lin(c,d)}`;
  const o={soort:(teken==='<'||teken==='≤')?'links':'rechts',a:g,open:STRENG(t)},ant=oplTekst(o),fout=oplTekst({...o,soort:o.soort==='links'?'rechts':'links'});
  const v={x0:g-7,x1:g+7,y0:-3,y1:3};
  return {tag:'lineaire ongelijkheid',ask:'Los op.',big:opg,cap:['Lineaire ongelijkheid','Net als een vergelijking. Deel je door een negatief getal, dan klapt het teken om.'],
    scene:fa=>grafiek({v,xinterval:fa>=2?oplInt(o):[],punten:fa>=1?[{x:g,y:0,t:`x = ${nl(g)}`,open:STRENG(t)}]:[],alt:'Getallenlijn'}),
    steps:[{t:'Los eerst de vergelijking op',tussen:true,type:'getal',hint:`Los op: ${lin(a,b)} = ${lin(c,d)}. Breng de x'en naar links en de getallen naar rechts.`,velden:[{l:'x =',a:g}],tip:`${nl(k)}x = ${nl(d-b)}`,uit:`${nl(k)}x = ${nl(d-b)}, dus x = ${nl(g)}`},
      {t:'Schrijf de oplossing',type:'keuze',hint:k<0?`Je deelt door ${nl(k)}, een negatief getal.`:`Je deelt door ${nl(k)}, een positief getal.`,
        opts:hussel([{t:ant,ok:true},{t:fout,f:k<0?'Je deelt door een negatief getal: dan klapt het teken om.':'Je deelt door een positief getal: het teken blijft hetzelfde.'},{t:oplTekst({...o,open:!o.open}),f:STRENG(t)?'Bij < of > hoort de grens er niet bij.':'Bij ≤ of ≥ hoort de grens er wel bij.'}]),uit:`${nl(k)}x ${t} ${nl(d-b)} geeft ${ant}`}],
    res:`${opg}: ${ant}`};
}
function vInterval(){
  const soort=kies(['links','rechts','tussen','tussen']),a=rnd(-6,3),b=a+rnd(2,6),open=Math.random()<.5,gemengd=soort==='tussen'&&Math.random()<.4;
  const o={soort,a,b,open},v={x0:-9,x1:9,y0:-3,y1:3};
  let tekstOpl=oplTekst(o),juist=intervalNot(o),ints=oplInt(o);
  if(gemengd){tekstOpl=`${nl(a)} < x ≤ ${nl(b)}`;juist=`⟨${nl(a)}, ${nl(b)}]`;ints=[{van:a,tot:b,openL:true,openR:false}];}
  const andere=[intervalNot({...o,open:!open}),soort==='tussen'?`[${nl(a)}, ${nl(b)}⟩`:intervalNot({...o,soort:soort==='links'?'rechts':'links'}),soort==='tussen'?`⟨${nl(a)}, ${nl(b)}]`:intervalNot({...o,soort:soort==='links'?'rechts':'links',open:!open})].filter((x,i,arr)=>x!==juist&&arr.indexOf(x)===i);
  const vanPlaatje=Math.random()<.5;
  return {tag:'intervalnotatie',ask:vanPlaatje?'Bekijk de getallenlijn.':`Schrijf ${tekstOpl} in de intervalnotatie.`,big:vanPlaatje?'Welk interval zie je?':tekstOpl,cap:['Intervalnotatie','Rondje dicht en [ ]: grens doet mee. Rondje open en ⟨ ⟩: grens doet niet mee.'],
    scene:fa=>grafiek({v,xinterval:vanPlaatje||fa>=1?ints:[],alt:'Getallenlijn met een interval'}),
    steps:[{t:'Kies het interval',type:'keuze',hint:'Kijk naar de grenzen: doet de grens mee (dicht rondje, ≤, [ ]) of niet (open rondje, <, ⟨ ⟩)?',
      opts:hussel([{t:juist,ok:true},...andere.slice(0,3).map(x=>({t:x,f:'Kijk nog eens welke grenzen meedoen en naar welke kant het interval loopt.'}))]),uit:`${tekstOpl} is ${juist}`}],
    res:`${tekstOpl} = ${juist}`};
}
function vAflezen(){
  // f is een parabool, g een lijn; twee snijpunten op hele getallen
  const a=kies([1,-1,0.5,-0.5]),s1=rnd(-6,1),s2=s1+rnd(2,6),m=rnd(-2,2),c=rnd(-3,3);
  const g=x=>m*x+c,f=x=>a*(x-s1)*(x-s2)+g(x),t=kies(['<','>','≤','≥']),open=STRENG(t);
  const fGroter=t==='>'||t==='≥',buiten=(a>0)===fGroter,o={soort:buiten?'buiten':'tussen',a:s1,b:s2,open},ant=oplTekst(o);
  const v=venster([[s1,g(s1)],[s2,g(s2)],[(s1+s2)/2,f((s1+s2)/2)]],6);
  const basis={v,f:[{f},{f:g,cls:'g-f2'}],letters:[{x:s2+1.5,y:f(s2+1.5),t:'f',kleur:'var(--green)'},{x:s1-1.5,y:g(s1-1.5)+1,t:'g',kleur:'#b45309'}],punten:[{x:s1,y:g(s1),t:pt(s1,g(s1))},{x:s2,y:g(s2),t:pt(s2,g(s2))}]};
  return {tag:'aflezen bij grafieken',ask:'In de figuur staan de grafieken van f en g.',big:`Los op: f(x) ${t} g(x)`,cap:['Aflezen bij grafieken',`f(x) ${t} g(x): waar ligt de grafiek van f ${fGroter?'boven':'onder'} die van g?`],
    scene:fa=>grafiek(fa>=2?{...basis,band:oplBand(o),xinterval:oplInt(o)}:basis),
    steps:[{t:'Lees de snijpunten af',tussen:true,type:'getal',paar:true,hint:'Bij welke x snijden de grafieken elkaar?',velden:[{l:'x =',a:s1},{l:'en x =',a:s2}],tip:'Kijk naar de gemarkeerde punten.',uit:`De grafieken snijden elkaar bij x = ${nl(s1)} en x = ${nl(s2)}.`},
      {t:'Kies de oplossing',type:'keuze',hint:`Waar ligt f ${fGroter?'boven':'onder'} g? Daar is f(x) ${fGroter?'groter':'kleiner'} dan g(x).`,
        opts:hussel([{t:ant,ok:true},{t:oplTekst({...o,soort:buiten?'tussen':'buiten'}),f:`Daar ligt f ${fGroter?'onder':'boven'} g.`},{t:oplTekst({...o,open:!open}),f:open?'Bij < of > doen de snijpunten niet mee.':'Bij ≤ of ≥ doen de snijpunten mee.'}]),uit:`f(x) ${t} g(x) geeft ${ant}`}],
    res:`f ${t} g: ${ant}`};
}
function vKwadratisch(){
  const s1=rnd(-6,2),s2=s1+rnd(1,6),a=kies([1,1,-1]),t=kies(['<','>','≤','≥']);
  // a(x − s1)(x − s2) t 0, herschreven als lx² + ... t rechterlid
  const B=-a*(s1+s2),C=a*s1*s2,m=rnd(-3,3),k=rnd(-5,5);
  const links=kw(a,B+m,C+k),rechts=lin(m,k)||'0',opg=`${links} ${t} ${rechts}`;
  const nul=`${kw(a,B,C)} = 0`,o={soort:((a>0)===(t==='>'||t==='≥'))?'buiten':'tussen',a:s1,b:s2,open:STRENG(t)},ant=oplTekst(o);
  const h=x=>a*(x-s1)*(x-s2),v=venster([[s1,0],[s2,0],[(s1+s2)/2,h((s1+s2)/2)]],6);
  return {tag:'kwadratische ongelijkheid',ask:'Los op.',big:opg,cap:['Kwadratische ongelijkheid','1. Maak rechts 0. 2. Los de vergelijking op. 3. Schets. 4. Lees af.'],
    scene:fa=>fa>=2?grafiek({v,titel:`y = ${kw(a,B,C)}`,f:[{f:h}],band:fa>=3?oplBand(o):[],xinterval:fa>=3?oplInt(o):[],punten:[{x:s1,y:0,t:`x = ${nl(s1)}`,plaats:'onder'},{x:s2,y:0,t:`x = ${nl(s2)}`,plaats:'onder'}]}):leegBeeld(v,opg),
    steps:[{t:'Maak de rechterkant 0',tussen:true,type:'keuze',hint:`Trek ${rechts} van beide kanten af.`,opts:hussel([{t:`${kw(a,B,C)} ${t} 0`,ok:true},{t:`${kw(a,B+2*m,C+2*k)} ${t} 0`,f:'Je hebt opgeteld in plaats van afgetrokken.'}].filter((x,i,arr)=>arr.findIndex(y=>y.t===x.t)===i)),uit:`${kw(a,B,C)} ${t} 0`},
      {t:'Los de vergelijking op',type:'getal',paar:true,hint:`Los op: ${nul}. Ontbind in factoren of gebruik de abc-formule.`,velden:[{l:'x =',a:s1},{l:'of x =',a:s2}],tip:`${nul} geeft ${a<0?'−':''}(x ${s1<0?'+':'−'} ${Math.abs(s1)})(x ${s2<0?'+':'−'} ${Math.abs(s2)}) = 0`,uit:`x = ${nl(s1)} of x = ${nl(s2)}`},
      {t:'Lees af in de schets',type:'keuze',hint:`Het is een ${a>0?'dal':'berg'}parabool. Waar ligt hij ${t==='>'||t==='≥'?'boven':'onder'} de x-as?`,
        opts:hussel([{t:ant,ok:true},{t:oplTekst({...o,soort:o.soort==='buiten'?'tussen':'buiten'}),f:`Kijk in de schets: daar ligt de parabool ${t==='>'||t==='≥'?'onder':'boven'} de x-as.`},{t:oplTekst({...o,open:!o.open}),f:STRENG(t)?'Bij < of > doen de nulpunten niet mee.':'Bij ≤ of ≥ doen de nulpunten mee.'}]),uit:ant}],
    res:`${opg}: ${ant}`};
}
function vBijzonder(){
  const soort=kies(['som','som','kwadraat','kwadraat','exact']);
  if(soort==='exact'){const c=kies([2,3,5,6,7,8,10,12,18,20]),t=kies(['<','>']),r=Math.sqrt(c),[A,B]=(()=>{let a=1,b=c;for(let k=Math.floor(Math.sqrt(c));k>1;k--)if(c%(k*k)===0){a=k;b=c/(k*k);break;}return [a,b];})();
    const w=(A>1?A:'')+'√'+B,ant=t==='<'?`−${w} < x < ${w}`:`x < −${w} ∨ x > ${w}`,v=venster([[-r-1,0],[r+1,0]],6);
    return {tag:'x² < c exact',ask:'Los exact op, zonder grafiek.',big:`x² ${t} ${c}`,cap:['Exact oplossen',`x² = ${c} geeft x = √${c} of x = −√${c}.`],
      scene:fa=>grafiek({v,f:[{f:x=>x*x},{f:()=>c,cls:'g-f2'}],band:fa>=1?(t==='<'?[{van:-r,tot:r}]:[{tot:-r},{van:r}]):[],xinterval:fa>=1?(t==='<'?[{van:-r,tot:r,openL:true,openR:true}]:[{tot:-r,openR:true},{van:r,openL:true}]):[]}),
      steps:[{t:'Kies de oplossing',type:'keuze',hint:`x² = ${c} heeft twee oplossingen: ${w} en −${w}. Waar is x² ${t==='<'?'kleiner':'groter'} dan ${c}?`,
        opts:hussel([{t:ant,ok:true},{t:t==='<'?`x < ${w}`:`x > ${w}`,f:`Vergeet de negatieve kant niet: ook (−${w})² = ${c}.`},{t:t==='<'?`x < −${w} ∨ x > ${w}`:`−${w} < x < ${w}`,f:'Kijk in de grafiek: waar ligt de parabool '+(t==='<'?'onder':'boven')+' de lijn?'}]),uit:ant}],
      res:`x² ${t} ${c}: ${ant}`};}
  if(soort==='som'){const c=rnd(1,9),t=kies(['<','>','≤','≥']),pos=t==='>'||t==='≥',ant=pos?'elke x':'geen enkele x',v={x0:-6,x1:6,y0:-4,y1:14};
    return {tag:'bijzondere ongelijkheid',ask:'Los op.',big:`x² + ${c} ${t} 0`,cap:['Bijzondere ongelijkheid',`x² is nooit negatief, dus x² + ${c} is altijd minstens ${c}.`],
      scene:fa=>grafiek({v,f:[{f:x=>x*x+c}],band:fa>=1&&pos?[{}]:[],xinterval:fa>=1&&pos?[{}]:[]}),
      steps:[{t:'Kies de oplossing',type:'keuze',hint:`Kan x² + ${c} ooit kleiner dan 0 zijn? Hoe laag is het laagste punt?`,
        opts:[{t:'elke x',ok:pos,f:`x² + ${c} is altijd positief. Dan is hij nooit ${t} 0.`},{t:'geen enkele x',ok:!pos,f:`x² + ${c} is altijd positief, dus altijd ${t} 0.`},{t:`x > ${c}`,f:`De top ligt in (0, ${c}). De parabool komt nooit onder de x-as.`}],uit:ant}],
      res:`x² + ${c} ${t} 0: ${ant}`};}
  const p=nz(),t=kies(['<','>','≤','≥']),ant={'>':oplTekst({soort:'niet',a:p}),'≥':'elke x','<':'geen enkele x','≤':oplTekst({soort:'punt',a:p})}[t],v={x0:p-6,x1:p+6,y0:-3,y1:12};
  const o={'>':{soort:'niet',a:p},'≥':{soort:'alle'},'<':{soort:'geen'},'≤':{soort:'punt',a:p}}[t];
  const opg=`(x ${p<0?'+':'−'} ${Math.abs(p)})² ${t} 0`;
  return {tag:'bijzondere ongelijkheid',ask:'Los op.',big:opg,cap:['Bijzondere ongelijkheid','Een kwadraat is nul of positief. Het is alleen 0 als wat tussen de haakjes staat 0 is.'],
    scene:fa=>grafiek({v,f:[{f:x=>(x-p)**2}],punten:[{x:p,y:0,t:`x = ${nl(p)}`}],xinterval:fa>=1?oplInt(o):[]}),
    steps:[{t:'Kies de oplossing',type:'keuze',hint:`(x ${p<0?'+':'−'} ${Math.abs(p)})² is 0 bij x = ${nl(p)} en verder positief.`,
      opts:hussel([...new Set(['elke x','geen enkele x',oplTekst({soort:'niet',a:p}),oplTekst({soort:'punt',a:p})])].map(x=>({t:x,ok:x===ant,f:'Kijk naar de grafiek: hij raakt de x-as bij x = '+nl(p)+' en ligt verder erboven.'}))),uit:ant}],
    res:`${opg}: ${ant}`};
}
function nz(){return kies([-1,1])*rnd(1,6);}
const LEVELS=[
  {id:1,title:'Lineaire ongelijkheden',ex:'delen door negatief: teken om',desc:'Los op zoals een vergelijking. Let op het omklappen.',maak:vLineair},
  {id:2,niv:['havo', 'vwo'],title:'Intervalnotatie',ex:'−2 < x ≤ 5 is ⟨−2, 5]',desc:'Schrijf een oplossing als interval en lees een getallenlijn af.',maak:vInterval},
  {id:3,title:'Aflezen bij grafieken',ex:'f(x) > g(x): f boven g',desc:'Lees de oplossing af bij twee grafieken.',maak:vAflezen},
  {id:4,niv:['havo', 'vwo'],title:'Kwadratische ongelijkheden',ex:'vergelijking → schets → aflezen',desc:'Los een kwadratische ongelijkheid op met een schets.',maak:vKwadratisch},
  {id:5,niv:['havo', 'vwo'],title:'Bijzondere ongelijkheden',ex:'elke x · geen x · x ≠ p',desc:'Ongelijkheden zonder gewone grenzen en x² < c exact.',maak:vBijzonder},
  {id:6,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vLineair,vInterval,vAflezen,vKwadratisch,vBijzonder])()},
  {id:7,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Ongelijkheden oplossen en aflezen bij grafieken door elkaar.',maak:()=>kies([vLineair,vAflezen])()},
];
const startBeeld=()=>grafiek({v:{x0:-5,x1:6,y0:-8,y1:8},titel:'x² − x − 6 < 0',f:[{f:x=>x*x-x-6}],band:[{van:-2,tot:3}],xinterval:[{van:-2,tot:3,openL:true,openR:true}],punten:[{x:-2,y:0,t:'−2',plaats:'onder',zonderStip:true},{x:3,y:0,t:'3',plaats:'onder',zonderStip:true}]});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({a:1,p:1,q:-4,m:1,c:-1,t:'<'},lees('vrij',{}));
function snij(){ // a(x−p)² + q = m x + c
  const A=V.a,B=-2*V.a*V.p-V.m,C=V.a*V.p*V.p+V.q-V.c;if(!A){if(!B)return [];return [-C/B];}
  const D=B*B-4*A*C;if(D<-1e-9)return [];if(Math.abs(D)<1e-9)return [-B/(2*A)];const w=Math.sqrt(D);return [(-B-w)/(2*A),(-B+w)/(2*A)].sort((x,y)=>x-y);}
function vrijOpl(){
  const s=snij(),f=x=>V.a*(x-V.p)**2+V.q-(V.m*x+V.c),groter=V.t==='>'||V.t==='≥',open=STRENG(V.t),ok=x=>groter?f(x)>0:f(x)<0;
  if(s.length<2){const proef=s.length?s[0]+1:0,altijd=ok(proef);
    if(s.length===1&&!altijd&&!ok(s[0]-1))return {txt:open?'geen enkele x':`x = ${nl(r2(s[0]))}`,band:[],int:open?[]:[{van:s[0],tot:s[0]}]};
    if(s.length===1&&altijd&&ok(s[0]-1))return {txt:open?`x ≠ ${nl(r2(s[0]))}`:'elke x',band:[{}],int:open?[{tot:s[0],openR:true},{van:s[0],openL:true}]:[{}]};
    if(s.length===1)return ok(s[0]+1)?{txt:`x ${open?'>':'≥'} ${nl(r2(s[0]))}`,band:[{van:s[0]}],int:[{van:s[0],openL:open}]}:{txt:`x ${open?'<':'≤'} ${nl(r2(s[0]))}`,band:[{tot:s[0]}],int:[{tot:s[0],openR:open}]};
    return altijd?{txt:'elke x',band:[{}],int:[{}]}:{txt:'geen enkele x',band:[],int:[]};}
  const [a,b]=s.map(r2),mid=ok((s[0]+s[1])/2);
  return mid?{txt:oplTekst({soort:'tussen',a,b,open}),band:[{van:s[0],tot:s[1]}],int:[{van:s[0],tot:s[1],openL:open,openR:open}]}:{txt:oplTekst({soort:'buiten',a,b,open}),band:[{tot:s[0]},{van:s[1]}],int:[{tot:s[0],openR:open},{van:s[1],openL:open}]};
}
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>f is een parabool f(x) = a(x − p)² + q en g is een lijn g(x) = mx + c. Kies het teken. De band laat zien waar de ongelijkheid klopt.</p>','Verander de parabool en de lijn, en kies het teken.')}
    <div class="pick"><h3>Kies het teken</h3><span class="seg" role="group" aria-label="Teken">${['<','≤','>','≥'].map(t=>`<button type="button" data-t="${t}" aria-pressed="${V.t===t}">f(x) ${t} g(x)</button>`).join('')}</span></div>
    ${schuif('a','a',-2,2,.5,V.a)+schuif('p','p',-6,6,1,V.p)+schuif('q','q',-8,8,1,V.q)+schuif('m','m',-3,3,.5,V.m)+schuif('c','c',-8,8,1,V.c)}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{V.t=b.dataset.t;$('#left').querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.t===V.t)));vrijBeeld();});
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const s=snij(),o=vrijOpl(),rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  toon(grafiek({v:G.VAST,f:[{f:x=>V.a*(x-V.p)**2+V.q},{f:x=>V.m*x+V.c,cls:'g-f2'}],band:o.band,xinterval:o.int,punten:s.map(x=>({x,y:V.m*x+V.c,t:pt(r2(x),r2(V.m*x+V.c))})),
    letters:[{x:8,y:klem(V.a*(8-V.p)**2+V.q,-9,9),t:'f',kleur:'var(--green)'},{x:-8,y:klem(V.m*-8+V.c,-9,9),t:'g',kleur:'#b45309'}],alt:'Parabool f en lijn g'}));
  $('#vform').textContent=`f(x) ${V.t} g(x): ${o.txt}`;
  $('#vtab').innerHTML=rw('f(x)',`${nl(V.a)}(x − ${nl(V.p)})² + ${nl(V.q)}`.replace(/− −/g,'+ ').replace(/\+ −/g,'− '))+rw('g(x)',lin(V.m,V.c))+rw('snijpunten',s.length?s.map(x=>'x ≈ '+nl(r2(x))).join(' en '):'geen')+rw('oplossing',o.txt);
  caption(`f(x) ${V.t} g(x)`,`Waar ligt f ${V.t==='>'||V.t==='≥'?'boven':'onder'} g?`);
}

/* ---------- Uitleg ---------- */
const lijn=(o,v={x0:-8,x1:8,y0:-3,y1:3})=>grafiek({v,xinterval:oplInt(o),alt:'Getallenlijn'});
const WALKS=[
  {n:'Lineair',s:[
    {id:'lineair',t:'Net als een vergelijking',p:'Los op: 4x − 3 &lt; 2x + 5. Breng de x\'en naar links: 2x − 3 &lt; 5. Dan 2x &lt; 8, dus <b>x &lt; 4</b>.',sc:()=>lijn({soort:'links',a:4,open:true})},
    {id:'omklappen',t:'Teken omklappen',p:'Los op: −3x ≤ 12. Deel door −3. Delen of vermenigvuldigen met een <b>negatief</b> getal klapt het teken om: <b>x ≥ −4</b>. Controleer: x = 0 geeft 0 ≤ 12. Klopt.',sc:()=>lijn({soort:'rechts',a:-4,open:false})}]},
  {n:'Intervalnotatie',s:[
    {id:'grens',t:'Grens doet mee of niet',p:'Bij ≤ of ≥ doet de grens mee: dicht rondje en een rechte haak [ of ]. Bij &lt; of &gt; doet de grens niet mee: open rondje en een punthaak ⟨ of ⟩.',sc:()=>grafiek({v:{x0:-8,x1:8,y0:-3,y1:3},xinterval:[{van:-2,tot:5,openL:true,openR:false}],alt:'Interval van −2 tot 5'})},
    {id:'intervallen',t:'Voorbeelden',p:'−2 &lt; x ≤ 5 is <b>⟨−2, 5]</b>.<br>x ≥ 3 is <b>[3, →⟩</b>.<br>x &lt; 1 is <b>⟨←, 1⟩</b>.',sc:()=>lijn({soort:'rechts',a:3,open:false})}]},
  {n:'Aflezen',s:[
    {id:'snijpunten',t:'Snijpunten',p:'f(x) = x² − 2 en g(x) = x. De grafieken snijden elkaar bij x = −1 en x = 2.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>x*x-2},{f:x=>x,cls:'g-f2'}],punten:[{x:-1,y:-1,t:'(−1, −1)'},{x:2,y:2,t:'(2, 2)'}]})},
    {id:'boven-onder',t:'Boven of onder',p:'f(x) &lt; g(x): waar ligt f <b>onder</b> g? Tussen de snijpunten. Dus <b>−1 &lt; x &lt; 2</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>x*x-2},{f:x=>x,cls:'g-f2'}],band:[{van:-1,tot:2}],xinterval:[{van:-1,tot:2,openL:true,openR:true}],punten:[{x:-1,y:-1,t:'(−1, −1)'},{x:2,y:2,t:'(2, 2)'}]})}]},
  {n:'Kwadratisch',s:[
    {id:'rechts-nul',t:'Rechts 0',p:'Los op: x² − 5 &lt; x + 1. Maak rechts 0: <b>x² − x − 6 &lt; 0</b>.',sc:()=>leegBeeld({x0:-5,x1:6,y0:-8,y1:8},'x² − x − 6 < 0')},
    {id:'vergelijking',t:'De vergelijking',p:'Los op: x² − x − 6 = 0. Ontbinden: (x + 2)(x − 3) = 0, dus x = −2 of x = 3.',sc:()=>grafiek({v:{x0:-5,x1:6,y0:-8,y1:8},punten:[{x:-2,y:0,t:'x = −2',plaats:'onder'},{x:3,y:0,t:'x = 3',plaats:'onder'}]})},
    {id:'schets',t:'Schets en lees af',p:'Een dalparabool door −2 en 3. Hij ligt <b>onder</b> de x-as tussen de nulpunten. Oplossing: <b>−2 &lt; x &lt; 3</b>.',sc:()=>startBeeld()}]},
  {n:'Bijzonder',s:[
    {id:'altijd-positief',t:'Altijd positief',p:'x² + 4 &gt; 0 geldt voor <b>elke x</b>, want x² is nooit negatief. x² + 4 &lt; 0 geldt voor <b>geen enkele x</b>.',sc:()=>grafiek({v:{x0:-6,x1:6,y0:-4,y1:14},f:[{f:x=>x*x+4}],band:[{}],xinterval:[{}]})},
    {id:'kwadraat',t:'Een kwadraat',p:'(x − 3)² &gt; 0 geldt voor alle x behalve 3: <b>x ≠ 3</b>. Bij x = 3 is het kwadraat 0.',sc:()=>grafiek({v:{x0:-3,x1:9,y0:-3,y1:12},f:[{f:x=>(x-3)**2}],xinterval:[{tot:3,openR:true},{van:3,openL:true}]})},
    {id:'x2-kleiner',t:'x² < c exact',p:'Los op: x² &lt; 5. Los eerst x² = 5 op: x = √5 of x = −√5. De dalparabool y = x² ligt onder de lijn y = 5 <b>tussen</b> die waarden. Dus <b>−√5 &lt; x &lt; √5</b>.',sc:()=>grafiek({v:{x0:-4,x1:4,y0:-2,y1:12},f:[{f:x=>x*x},{f:x=>5,cls:'g-f2'}],xinterval:[{van:-Math.sqrt(5),tot:Math.sqrt(5),openL:true,openR:true}]})},
    {id:'x2-groter',t:'x² > c exact',p:'Los op: x² &gt; 5. Nu ligt de parabool <b>boven</b> de lijn: buiten de snijpunten. Dus <b>x &lt; −√5 of x &gt; √5</b>. Let op: x² &gt; −3 geldt voor elke x, en x² &lt; −3 voor geen enkele x.',sc:()=>grafiek({v:{x0:-4,x1:4,y0:-2,y1:12},f:[{f:x=>x*x},{f:x=>5,cls:'g-f2'}],xinterval:[{tot:-Math.sqrt(5),openR:true},{van:Math.sqrt(5),openL:true}]})}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-delen',t:"Delen door een negatief getal",p:"−2x < 6. Deel je door −2, dan <b>draait het teken om</b>: x > −3. Controleer met x = 0: −2 · 0 < 6 klopt.",sc:()=>foutBeeld("−2x < 6\nx < −3","−2x < 6\nx > −3")},
    {id:'fout-twee-kanten',t:"Twee kanten",p:"x² > 9 geldt voor x < −3 <b>of</b> x > 3. Vergeet de negatieve kant niet.",sc:()=>foutBeeld("x² > 9\nx > 3","x² > 9\nx < −3 ∨ x > 3")},
    {id:'fout-open-dicht',t:"Open of dicht",p:"Bij &lt; en &gt; hoort de grens er <b>niet</b> bij: open bolletje. Bij ≤ en ≥ wel: dicht bolletje.",sc:()=>foutBeeld("x < 4: 4 hoort erbij","x < 4: 4 hoort er niet bij\nx ≤ 4: 4 hoort erbij")}]},
];
const LAB={id:'ongelijkhedenlab',uitlegNiv:{havo:['intervallen','rechts-nul','vergelijking','schets','altijd-positief','kwadraat','x2-kleiner','x2-groter','fout-twee-kanten']},NIVEAUS:[['vmbo','vmbo'],['havo','havo'],['vwo','vwo']],titel:'Ongelijkheden',LEVELS,startBeeld,startCap:'Ongelijkheden',WALKS,HULP,renderVrij,
  leerpadNoot:'Vergelijkingen oplossen oefen je in <a href="vergelijkingen/index.html">Vergelijkingen</a> en <a href="kwadratische-vergelijkingen/index.html">Kwadratische vergelijkingen</a>.',
  uitlegInfo:['Wat is een ongelijkheid?','Een ongelijkheid is een uitspraak met <, >, ≤ of ≥, zoals 2x + 1 < 7. De oplossing is meestal een heel stuk van de getallenlijn, niet één getal.'],
  doelen:['Je kunt lineaire ongelijkheden oplossen.','Je kunt de intervalnotatie gebruiken.','Je kunt bij grafieken de oplossing van een ongelijkheid aflezen.','Je kunt kwadratische ongelijkheden oplossen.','Je kunt ongelijkheden oplossen waarvan elke x, geen enkele x of x ≠ p de oplossing is.','Je kunt x² < c en x² > c exact oplossen.'],
  opRij:`<table><thead><tr><th>Teken</th><th>Grens</th><th>Interval</th></tr></thead><tbody>
    <tr><td>&lt; of &gt;</td><td>doet niet mee, open rondje</td><td>⟨ ⟩</td></tr>
    <tr><td>≤ of ≥</td><td>doet mee, dicht rondje</td><td>[ ]</td></tr></tbody></table>
    <p class="hand">Delen of vermenigvuldigen met een negatief getal: teken omklappen. Kwadratisch: rechts 0 → vergelijking → schets → aflezen.</p>`};
