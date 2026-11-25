/* Lijnenlab: lineaire functies, formules van lijnen, snijpunten, px + qy = r en stelsels. */
const G=OefenGrafiek,grafiek=G.grafiek,venster=G.venster;
const lin=(a,b,naam='y')=>{const d=[];if(a)d.push([a<0,(Math.abs(a)===1?'':nl(Math.abs(a)))+'x']);if(b||!a)d.push([b<0,nl(Math.abs(b))]);return `${naam} = `+d.map(([n,t],i)=>i===0?(n?'−':'')+t:(n?' − ':' + ')+t).join('');};
const pqr=(p,q,r)=>{const d=[];if(p)d.push([p<0,(Math.abs(p)===1?'':nl(Math.abs(p)))+'x']);if(q)d.push([q<0,(Math.abs(q)===1?'':nl(Math.abs(q)))+'y']);return d.map(([n,t],i)=>i===0?(n?'−':'')+t:(n?' − ':' + ')+t).join('')+' = '+nl(r);};
const nzi=(m=6)=>kies([-1,1])*rnd(1,m);
const A_LIJN=[1,-1,2,-2,3,-3,0.5,-0.5,1.5];

function vFunctiewaarde(){
  const a=kies([2,-2,3,-3,4,-4,5,-1]),b=rnd(-9,9),x=nzi(5),y=a*x+b,F=lin(a,b,'f(x)'),v=venster([[x,y],[0,b]]);
  return {tag:'functiewaarde',ask:`Gegeven is ${F}.`,big:`Bereken f(${nl(x)}).`,cap:[F,'Vul de x in en reken uit.'],
    scene:fa=>fa>=1?grafiek({v,titel:F,f:[{f:t=>a*t+b}],punten:[{x,y,t:pt(x,y)}]}):leegBeeld(v,F),
    steps:[{t:`Bereken f(${nl(x)})`,type:'getal',hint:`Vervang x door ${nl(x)}: ${nl(a)} · ${nl(x)} ${b<0?'−':'+'} ${nl(Math.abs(b))}.`,velden:[{l:`f(${nl(x)})`,a:y}],diag:[[-a*x+b,'Let op het teken: min keer min is plus.'],[a+x+b,'Je hebt opgeteld. ax betekent a keer x.']].filter(d=>d[0]!==y),tip:`${nl(a)} × ${nl(x)} ${b<0?'−':'+'} ${nl(Math.abs(b))}`,uit:`f(${nl(x)}) = ${nl(y)}`}],
    res:`${F}: f(${nl(x)}) = ${nl(y)}`};
}
function vOpstellen(){
  const a=kies(A_LIJN),b=rnd(-6,6);let x1=rnd(-6,2);if(a%1)x1=2*Math.round(x1/2);const x2=x1+(a%1?kies([2,4]):rnd(1,4)),y1=a*x1+b,y2=a*x2+b,F=lin(a,b),v=venster([[x1,y1],[x2,y2],[0,b]]);
  const opGrafiek=Math.random()<.5;
  return {tag:'formule van een lijn',ask:opGrafiek?'De lijn gaat door de punten A en B in de figuur.':`De lijn gaat door A${pt(x1,y1)} en B${pt(x2,y2)}.`,big:'Stel de formule op.',cap:['Formule van een lijn','a = verschil y : verschil x. Vul dan een punt in voor b.'],
    scene:fa=>grafiek({v,f:opGrafiek||fa>=2?[{f:t=>a*t+b}]:[],titel:fa>=2?F:'',punten:[{x:x1,y:y1,t:'A'+pt(x1,y1)},{x:x2,y:y2,t:'B'+pt(x2,y2)}],segment:fa>=1?[{x1,y1,x2,y2:y1,cls:'g-seg2',t:nl(x2-x1)},{x1:x2,y1,x2,y2,cls:'g-seg2',t:nl(y2-y1)}]:[]}),
    steps:[{t:'Richtingscoëfficiënt',type:'getal',hint:`a = (${nl(y2)} − ${nl(y1)}) : (${nl(x2)} − ${nl(x1)})`.replace(/− −/g,'+ '),velden:[{l:'a',a}],diag:[[1/a,'Je hebt omgekeerd gedeeld: verschil y gedeeld door verschil x.'],[-a,'Let op het teken. Stijgt of daalt de lijn?']].filter(d=>Math.abs(d[0]-a)>1e-9),tip:'verschil y : verschil x',uit:`a = ${nl(y2-y1)} : ${nl(x2-x1)} = ${nl(a)}`},
      {t:'Het getal b',type:'getal',hint:`Vul A in: ${nl(y1)} = ${nl(a)} · ${x1<0?'('+nl(x1)+')':nl(x1)} + b.`,velden:[{l:'b',a:b}],diag:[[y1+a*x1,'Let op het teken als je naar de andere kant brengt.']].filter(d=>Math.abs(d[0]-b)>1e-9),tip:`b = ${nl(y1)} − ${nl(a)} · ${x1<0?'('+nl(x1)+')':nl(x1)}`,uit:F}],
    res:F};
}
function vAssen(){
  const a=kies([2,-2,3,-3,4,-4,0.5,-0.5,1,-1]),x0=nzi(6),b=-a*x0,F=lin(a,b,'f(x)'),v=venster([[x0,0],[0,b]]);
  return {tag:'snijpunten met de assen',ask:`Gegeven is ${F}.`,big:'Bereken de snijpunten met de x-as en de y-as.',cap:['Snijpunten met de assen','y-as: x = 0. x-as: f(x) = 0.'],
    scene:fa=>fa>=2?grafiek({v,titel:F,f:[{f:t=>a*t+b}],punten:[{x:0,y:b,t:pt(0,b)},{x:x0,y:0,t:pt(x0,0),plaats:'onder'}]}):leegBeeld(v,F),
    steps:[{t:'Snijpunt met de y-as',type:'getal',hint:'Op de y-as is x = 0. Vul x = 0 in.',velden:[{l:'y',a:b}],tip:'f(0) = b',uit:`(0, ${nl(b)})`},
      {t:'Snijpunt met de x-as',type:'getal',hint:`Op de x-as is y = 0. Los op: ${lin(a,b,'0').replace('0 = ','')} = 0.`,velden:[{l:'x',a:x0}],diag:[[-x0,'Let op het teken als je b naar de andere kant brengt.'],[b/a,'Let op het teken: −b : a.']].filter(d=>Math.abs(d[0]-x0)>1e-9),tip:`${nl(a)}x = ${nl(-b)}`,uit:`(${nl(x0)}, 0)`}],
    res:`${F}: (0, ${nl(b)}) en (${nl(x0)}, 0)`};
}
function vSnijpunt(){
  let a,c;do{a=kies([2,-2,3,-1,1,4,-3]);c=kies([1,-1,2,-2,-4,3]);}while(a===c);const x=nzi(5),y0=rnd(-6,6),b=y0-a*x,d=y0-c*x;
  const F=lin(a,b,'f(x)'),Gf=lin(c,d,'g(x)'),v=venster([[x,y0],[0,b],[0,d]]);
  return {tag:'snijpunt van twee grafieken',ask:`Gegeven zijn ${F} en ${Gf}.`,big:'Bereken de coördinaten van het snijpunt.',cap:['Snijpunt','Stel f(x) = g(x) en los op.'],
    scene:fa=>fa>=1?grafiek({v,f:[{f:t=>a*t+b},{f:t=>c*t+d,cls:'g-f2'}],punten:fa>=2?[{x,y:y0,t:'S'+pt(x,y0)}]:[]}):leegBeeld(v,''),
    steps:[{t:'Stel gelijk en los op',type:'getal',hint:`${lin(a,b,'').replace('= ','')} = ${lin(c,d,'').replace('= ','')}. Breng de x'en naar links.`,velden:[{l:'x =',a:x}],diag:[[-x,'Let op de tekens bij het overbrengen.']],tip:`${nl(a-c)}x = ${nl(d-b)}`,uit:`${nl(a-c)}x = ${nl(d-b)}, dus x = ${nl(x)}`},
      {t:'Bereken y',type:'getal',hint:`Vul x = ${nl(x)} in f of g in.`,velden:[{l:'y =',a:y0}],tip:`f(${nl(x)})`,uit:`S${pt(x,y0)}`}],
    res:`S${pt(x,y0)}`};
}
function vOmzetten(){
  const q=kies([1,2,3,-1,-2,4]),a=kies([1,-1,2,-2,0.5,-0.5,3,-3]),b=rnd(-6,6);
  // y = ax + b  ⇔  −qa·x + q·y = q·b
  const p=-q*a,r=q*b;if(!Number.isInteger(p))return vOmzetten();const v=venster([[0,b],[b?-b/a:0,0]]);
  return {tag:'px + qy = r',ask:`Gegeven is de lijn ${pqr(p,q,r)}.`,big:'Schrijf in de vorm y = ax + b.',cap:['Omzetten','Maak y vrij: x-term naar rechts, dan delen door het getal voor y.'],
    scene:fa=>fa>=2?grafiek({v,titel:lin(a,b),f:[{f:t=>a*t+b}],punten:[{x:0,y:b,t:pt(0,b)}]}):leegBeeld(v,pqr(p,q,r)),
    steps:[{t:'Breng de x-term naar rechts',tussen:true,type:'keuze',hint:`Trek ${pqr(p,0,0).replace(' = 0','')} van beide kanten af.`,opts:hussel([{t:`${q===1?'':q===-1?'−':nl(q)}y = ${nl(-p)}x ${r<0?'−':'+'} ${nl(Math.abs(r))}`.replace('+ −','− '),ok:true},{t:`${q===1?'':q===-1?'−':nl(q)}y = ${nl(p)}x ${r<0?'−':'+'} ${nl(Math.abs(r))}`.replace('+ −','− '),f:'Als je de x-term naar de andere kant brengt, verandert het teken.'}].filter((o,i,arr)=>arr.findIndex(x=>x.t===o.t)===i)),uit:'x-term naar rechts'},
      {t:'Maak y vrij',type:'getal',hint:`Deel alles door ${nl(q)}.`,velden:[{l:'a',a},{l:'b',a:b}],diagFn:w=>Math.abs(w[0]+a)<1e-9&&a?'Het teken van de x-term verandert als je hem naar rechts brengt.':Math.abs(w[0]-p)<1e-9&&q!==1?`Deel ook de x-term door ${nl(q)}.`:null,tip:`a = ${nl(-p)} : ${nl(q)} en b = ${nl(r)} : ${nl(q)}`,uit:lin(a,b)}],
    res:`${pqr(p,q,r)} → ${lin(a,b)}`};
}
function vStelsel(){
  const x=nzi(5),y=nzi(5);let p1,q1,p2,q2;do{p1=nzi(4);q1=nzi(4);p2=nzi(4);q2=nzi(4);}while(p1*q2-p2*q1===0);
  const r1=p1*x+q1*y,r2=p2*x+q2*y,E1=pqr(p1,q1,r1),E2=pqr(p2,q2,r2),v=venster([[x,y],[0,r1/q1],[0,r2/q2]]);
  return {tag:'stelsel oplossen',ask:`Los het stelsel op: ${E1} en ${E2}.`,big:'Bereken x en y.',cap:['Stelsel van twee vergelijkingen','De oplossing is het snijpunt van de twee lijnen.'],
    scene:fa=>fa>=1?grafiek({v,f:[{f:t=>(r1-p1*t)/q1},{f:t=>(r2-p2*t)/q2,cls:'g-f2'}],punten:[{x,y,t:pt(x,y)}],alt:'Twee lijnen met hun snijpunt'}):leegBeeld(v,''),
    steps:[{t:'Los op',type:'getal',hint:`Maak bij één vergelijking het getal voor x of y gelijk aan dat in de andere, en trek af of tel op. Of maak y vrij en stel gelijk.`,velden:[{l:'x =',a:x},{l:'y =',a:y}],
        diagFn:w=>Math.abs(w[0]-y)<1e-9&&Math.abs(w[1]-x)<1e-9&&x!==y?'Je hebt x en y omgewisseld.':(Math.abs(p1*w[0]+q1*w[1]-r1)<1e-9?'Dat klopt voor de eerste vergelijking, maar niet voor de tweede.':Math.abs(p2*w[0]+q2*w[1]-r2)<1e-9?'Dat klopt voor de tweede vergelijking, maar niet voor de eerste.':null),
        tip:'Controleer door je antwoord in beide vergelijkingen in te vullen.',uit:`x = ${nl(x)} en y = ${nl(y)}. Controle: ${nl(p1*x+q1*y)} = ${nl(r1)} en ${nl(p2*x+q2*y)} = ${nl(r2)}.`}],
    res:`x = ${nl(x)}, y = ${nl(y)}`};
}
const LEVELS=[
  {id:1,title:'Functiewaarden',ex:'f(x) = 3x − 2 · f(−4)',desc:'Vul een x in en bereken f(x).',maak:vFunctiewaarde},
  {id:2,title:'Formule van een lijn',ex:'a = Δy : Δx, dan b',desc:'Stel de formule op met twee punten.',maak:vOpstellen},
  {id:3,title:'Snijpunten met de assen',ex:'x = 0 · y = 0',desc:'Bereken waar de lijn de assen snijdt.',maak:vAssen},
  {id:4,title:'Snijpunt van twee lijnen',ex:'f(x) = g(x)',desc:'Stel gelijk en bereken het snijpunt.',maak:vSnijpunt},
  {id:5,niv:['havo', 'vwo'],title:'px + qy = r',ex:'maak y vrij',desc:'Schrijf een lijn in de vorm y = ax + b.',maak:vOmzetten},
  {id:6,niv:['havo', 'vwo'],title:'Stelsels oplossen',ex:'twee vergelijkingen, één snijpunt',desc:'Los een stelsel van twee vergelijkingen op.',maak:vStelsel},
  {id:7,niv:['havo', 'vwo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vFunctiewaarde,vOpstellen,vAssen,vSnijpunt,vOmzetten,vStelsel])()},
  {id:8,niv:['vmbo'],title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Functiewaarden, formules en snijpunten door elkaar.',maak:()=>kies([vFunctiewaarde,vOpstellen,vAssen,vSnijpunt])()},
];
const startBeeld=()=>grafiek({v:G.VAST,f:[{f:x=>2*x-3},{f:x=>-x+3,cls:'g-f2'}],punten:[{x:2,y:1,t:'S(2, 1)'}],letters:[{x:5.5,y:9,t:'f',kleur:'var(--green)'},{x:-6,y:8,t:'g',kleur:'#b45309'}],alt:'Twee lijnen met snijpunt'});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({a:2,b:-3,c:-1,d:3,twee:true},lees('vrij',{}));
function renderVrij(){
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Verander a en b, of sleep de punten in de grafiek: het groene punt is het snijpunt met de y-as, het tweede punt ligt bij x = 1. a is hoeveel de lijn stijgt als x één groter wordt.</p>','Verander de lijnen en kijk naar de richtingscoëfficiënt en het snijpunt.')}
    ${schuif('a','a',-5,5,.5,V.a)+schuif('b','b',-9,9,1,V.b)}
    <div class="actions"><button type="button" class="chipbtn" id="vtwee" aria-pressed="${V.twee}">Tweede lijn erbij</button></div>
    ${V.twee?schuif('c','c',-5,5,.5,V.c)+schuif('d','d',-9,9,1,V.d):''}
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#vtwee').onclick=()=>{V.twee=!V.twee;renderVrij();$('#vtwee').focus();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`,f=x=>V.a*x+V.b,g=x=>V.c*x+V.d;
  const sn=V.twee&&V.a!==V.c?(V.d-V.b)/(V.a-V.c):null;
  toon(grafiek({v:G.VAST,f:[{f},...(V.twee?[{f:g,cls:'g-f2'}]:[])],segment:[{x1:0,y1:V.b,x2:1,y2:V.b,cls:'g-seg2',t:'1'},{x1:1,y1:V.b,x2:1,y2:V.b+V.a,cls:'g-seg2',t:nl(V.a)}],
    punten:sn!=null?[{x:sn,y:f(sn),t:'S'+pt(r2(sn),r2(f(sn)))}]:[],handles:[{k:'b',x:0,y:V.b,naam:'Snijpunt met de y-as'},{k:'p',x:1,y:V.a+V.b,naam:'Punt bij x = 1'}],alt:'Lijnen'}));
  TK={get:k=>k==='b'?[0,V.b]:[1,V.a+V.b],alleenY:{b:true,p:true},zet:(k,x,y)=>{if(k==='b')V.b=klem(y,-9,9);else V.a=klem(y-V.b,-5,5);['a','b'].forEach(n=>{const s=$('#s_'+n);if(s){s.value=V[n];$('#o_'+n).textContent=nl(V[n]);}});vrijBeeld();}};
  $('#vform').textContent=lin(V.a,V.b,'f(x)')+(V.twee?'  ·  '+lin(V.c,V.d,'g(x)'):'');
  $('#vtab').innerHTML=rw('richtingscoëfficiënt',`${nl(V.a)}: ${V.a>0?'stijgend':V.a<0?'dalend':'horizontaal'}`)+rw('snijpunt y-as',pt(0,V.b))+rw('snijpunt x-as',V.a?pt(r2(-V.b/V.a),0):(V.b?'geen':'de hele x-as'))
    +(V.twee?rw('snijpunt f en g',sn!=null?pt(r2(sn),r2(f(sn))):(V.b===V.d?'de lijnen vallen samen':'evenwijdig: geen snijpunt')):'');
  caption('Lineaire functies',V.twee&&sn==null?'Gelijke richtingscoëfficiënt: de lijnen zijn evenwijdig.':'Het stippeltrapje: 1 naar rechts, a omhoog.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'y = ax + b',s:[
    {t:'b: snijpunt met de y-as',p:'Bij y = 2x − 3 snijdt de lijn de y-as in <b>(0, −3)</b>. Bij x = 0 blijft alleen b over.',sc:()=>grafiek({v:G.VAST,titel:'y = 2x − 3',f:[{f:x=>2*x-3}],punten:[{x:0,y:-3,t:'(0, −3)'}]})},
    {t:'a: richtingscoëfficiënt',p:'Ga 1 naar rechts: de lijn gaat <b>2 omhoog</b>. a heet de <b>richtingscoëfficiënt</b>. Is a negatief, dan daalt de lijn.',sc:()=>grafiek({v:G.VAST,titel:'y = 2x − 3',f:[{f:x=>2*x-3}],segment:[{x1:0,y1:-3,x2:1,y2:-3,cls:'g-seg2',t:'1'},{x1:1,y1:-3,x2:1,y2:-1,cls:'g-seg2',t:'2'}],punten:[{x:0,y:-3}]})}]},
  {n:'Formule opstellen',s:[
    {t:'a uitrekenen',p:'De lijn gaat door A(1, 3) en B(4, 9). a = verschil y : verschil x = (9 − 3) : (4 − 1) = 6 : 3 = <b>2</b>.',sc:()=>grafiek({v:venster([[1,3],[4,9]]),punten:[{x:1,y:3,t:'A(1, 3)'},{x:4,y:9,t:'B(4, 9)'}],segment:[{x1:1,y1:3,x2:4,y2:3,cls:'g-seg2',t:'3'},{x1:4,y1:3,x2:4,y2:9,cls:'g-seg2',t:'6'}]})},
    {t:'b uitrekenen',p:'y = 2x + b. Vul A(1, 3) in: 3 = 2 · 1 + b, dus b = 1. De formule is <b>y = 2x + 1</b>.',sc:()=>grafiek({v:venster([[1,3],[4,9]]),titel:'y = 2x + 1',f:[{f:x=>2*x+1}],punten:[{x:1,y:3,t:'A(1, 3)'},{x:4,y:9,t:'B(4, 9)'}]})}]},
  {n:'Snijpunten',s:[
    {t:'Met de assen',p:'f(x) = −2x + 6. y-as: f(0) = 6, dus (0, 6). x-as: −2x + 6 = 0 geeft x = 3, dus <b>(3, 0)</b>.',sc:()=>grafiek({v:G.VAST,titel:'f(x) = −2x + 6',f:[{f:x=>-2*x+6}],punten:[{x:0,y:6,t:'(0, 6)'},{x:3,y:0,t:'(3, 0)',plaats:'onder'}]})},
    {t:'Van twee lijnen',p:'f(x) = 2x − 3 en g(x) = −x + 3. Stel gelijk: 2x − 3 = −x + 3, dus 3x = 6 en x = 2. y = f(2) = 1. Snijpunt <b>S(2, 1)</b>.',sc:()=>startBeeld()}]},
  {n:'Stelsels',s:[
    {t:'Twee vergelijkingen',p:'x + y = 5 en 2x − y = 4. Elke vergelijking is een lijn. Een oplossing van allebei is het <b>snijpunt</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>5-x},{f:x=>2*x-4,cls:'g-f2'}],letters:[{x:-6,y:9,t:'x + y = 5',kleur:'var(--green)'},{x:6,y:9,t:'2x − y = 4',kleur:'#b45309'}]})},
    {t:'Optellen',p:'Tel de vergelijkingen op: y valt weg. 3x = 9, dus x = 3. Vul in: 3 + y = 5, dus y = 2. Oplossing <b>x = 3, y = 2</b>.',sc:()=>grafiek({v:G.VAST,f:[{f:x=>5-x},{f:x=>2*x-4,cls:'g-f2'}],punten:[{x:3,y:2,t:'(3, 2)'}]})}]},
];
const LAB={id:'lijnenlab',NIVEAUS:[['vmbo','vmbo-TL'],['havo','havo'],['vwo','vwo']],standaardNiveau:'havo',titel:'Lijnenlab',LEVELS,startBeeld,startCap:'Lineaire functies',WALKS,renderVrij,
  leerpadNoot:'Lineaire vergelijkingen oplossen oefen je in <a href="vergelijkingen/index.html">Vergelijkingen</a>.',
  uitlegInfo:['Wat is een lineaire functie?','Bij een lineaire functie hoort een rechte lijn. Het functievoorschrift heeft de vorm f(x) = ax + b.'],
  doelen:['Je kunt functiewaarden berekenen.','Je kunt de formule van een lijn opstellen.','Je kunt de coördinaten van de snijpunten met de assen berekenen.','Je kunt het snijpunt van twee lijnen berekenen.','Je kunt de vormen px + qy = r en y = ax + b in elkaar omzetten.','Je kunt een stelsel van twee vergelijkingen oplossen.'],
  opRij:`<table><thead><tr><th>Gevraagd</th><th>Zo doe je het</th></tr></thead><tbody>
    <tr><td>richtingscoëfficiënt a</td><td>verschil y : verschil x</td></tr>
    <tr><td>b</td><td>vul een punt in</td></tr>
    <tr><td>snijpunt y-as</td><td>x = 0, dus (0, b)</td></tr>
    <tr><td>snijpunt x-as</td><td>los ax + b = 0 op</td></tr>
    <tr><td>snijpunt twee lijnen</td><td>stel f(x) = g(x)</td></tr></tbody></table>`};
