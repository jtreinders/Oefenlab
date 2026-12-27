/* Pythagoraslab: rechthoekige driehoeken, de stelling van Pythagoras en toepassingen. */
const G=OefenGrafiek;
/* ---------- Oefenen ---------- */
function vHerkennen(){
  const n=kies(LETTERS),a=rnd(3,9),b=rnd(3,9),rot=kies([0,90,180,270,30,135,215,320]);
  const sc=zn(n,2),r1n=zn(n,0),r2n=zn(n,1);
  const scene=fa=>rechth(a,b,rot,n,fa>=1?[r1n,r2n,sc+' (schuin)']:[null,null,null],{hl:fa>=1?2:null,alt:`Rechthoekige driehoek ${n.join('')} met de rechte hoek bij ${n[2]}`});
  return {tag:'schuine zijde',ask:`Driehoek ${n.join('')} heeft een rechte hoek bij ${n[2]}.`,big:'Welke zijde is de schuine zijde?',cap:['Rechthoekige driehoek','De schuine zijde ligt tegenover de rechte hoek.'],scene,
    steps:[{t:'Kies de schuine zijde',type:'keuze',hint:`Zoek het hokje van de rechte hoek bij ${n[2]}. De zijde die daar níet aan vastzit, is de schuine zijde.`,
        opts:hussel([{t:sc,ok:true},{t:r1n,f:`${r1n} zit vast aan de rechte hoek. Dat is een rechthoekszijde.`},{t:r2n,f:`${r2n} zit vast aan de rechte hoek. Dat is een rechthoekszijde.`}]),uit:`${sc} ligt tegenover de rechte hoek. Het is de langste zijde.`},
      {t:'Welke formule klopt?',type:'keuze',hint:'De twee rechthoekszijden in het kwadraat samen zijn de schuine zijde in het kwadraat.',
        opts:hussel([{t:`${r1n}² + ${r2n}² = ${sc}²`,ok:true},{t:`${r1n}² + ${sc}² = ${r2n}²`,f:`${sc} is de schuine zijde. Die staat alleen aan één kant.`},{t:`${r1n} + ${r2n} = ${sc}`,f:'Bij Pythagoras werk je met kwadraten.'}]),uit:`${r1n}² + ${r2n}² = ${sc}²`}],
    res:`${n.join('')}: schuine zijde ${sc}`};
}
function maten(){return Math.random()<.5?[rnd(2,15),rnd(2,15)]:[r1(rnd(15,120)/10),r1(rnd(15,120)/10)];}
function vSchuin(){
  const n=kies(LETTERS),[a,b]=maten(),rot=kies([0,90,180,270,20,200]),c2=a*a+b*b,c=Math.sqrt(c2),e=kies(['cm','m','dm']);
  const sc=zn(n,2),A=zn(n,0),B=zn(n,1);
  const scene=fa=>rechth(a,b,rot,n,[`${A} = ${nl(a)}`,`${B} = ${nl(b)}`,fa>=3?`${sc} ≈ ${rondaf(c)}`:`${sc} = ?`],fa>=1?{kwadraten:[nl(a*a),nl(b*b),fa>=2?nl(r2(c2)):'?']}:{});
  return {tag:'schuine zijde berekenen',ask:`In driehoek ${n.join('')} is hoek ${n[2]} recht. ${A} = ${nl(a)} ${e} en ${B} = ${nl(b)} ${e}.`,big:`Bereken ${sc}. Rond af op één decimaal.`,cap:['Schuine zijde berekenen','Kwadrateer, tel op en neem de wortel.'],scene,
    steps:[{t:'Kwadrateer de rechthoekszijden',tussen:true,type:'getal',hint:'Een getal in het kwadraat is dat getal keer zichzelf.',velden:[{l:`${A}²`,a:a*a,tol:.01},{l:`${B}²`,a:b*b,tol:.01}],tip:`Doe ${nl(a)} × ${nl(a)} en ${nl(b)} × ${nl(b)}.`,uit:`${A}² = ${nl(a*a)} en ${B}² = ${nl(b*b)}`},
      {t:'Tel op',tussen:true,type:'getal',hint:`${sc}² = ${A}² + ${B}²`,velden:[{l:`${sc}²`,a:c2,tol:.01}],diag:[[a*a-b*b,'Bij de schuine zijde tel je op.'],[b*b-a*a,'Bij de schuine zijde tel je op.']],tip:`${nl(a*a)} + ${nl(b*b)}`,uit:`${sc}² = ${nl(a*a)} + ${nl(b*b)} = ${nl(r2(c2))}`},
      {t:`Bereken ${sc}`,type:'getal',hint:`Neem de wortel van ${sc}². Rond af op één decimaal.`,velden:[{l:sc,a:c,tol:.051,e,toon:rondaf(c)}],
        diag:[[c2,'Dit is het kwadraat. Neem nog de wortel.',.051],[a+b,'Je hebt de zijden opgeteld. Tel de kwadraten op en neem dan de wortel.',.051],[Math.sqrt(Math.abs(b*b-a*a)),'Je hebt afgetrokken. Bij de schuine zijde tel je de kwadraten op.',.051]],
        tip:`${sc} = √${nl(r2(c2))}`,uit:`${sc} = √${nl(r2(c2))} ≈ ${rondaf(c)} ${e}`}],
    res:`${sc} = √(${nl(a)}² + ${nl(b)}²) ≈ ${rondaf(c)}`};
}
function vRechthoekszijde(){
  const n=kies(LETTERS),[a0,b]=maten(),rot=kies([0,90,180,270,45,250]);let c=r1(Math.sqrt(a0*a0+b*b)+rnd(0,15)/10);if(Number.isInteger(a0))c=Math.round(c);while(c*c-b*b<2)c+=1;
  const a2=c*c-b*b,a=Math.sqrt(a2),e=kies(['cm','m']),sc=zn(n,2),A=zn(n,0),B=zn(n,1);
  const scene=fa=>rechth(a,b,rot,n,[fa>=2?`${A} ≈ ${rondaf(a)}`:`${A} = ?`,`${B} = ${nl(b)}`,`${sc} = ${nl(c)}`],fa>=1?{kwadraten:[fa>=1?nl(r2(a2)):'?',nl(r2(b*b)),nl(r2(c*c))]}:{});
  return {tag:'rechthoekszijde berekenen',ask:`In driehoek ${n.join('')} is hoek ${n[2]} recht. ${sc} = ${nl(c)} ${e} en ${B} = ${nl(b)} ${e}.`,big:`Bereken ${A}. Rond af op één decimaal.`,cap:['Rechthoekszijde berekenen','Groot kwadraat min klein kwadraat, dan de wortel.'],scene,
    steps:[{t:`Bereken ${A}²`,tussen:true,type:'getal',hint:`${sc} is de schuine zijde. ${A}² = ${sc}² − ${B}².`,velden:[{l:`${A}²`,a:a2,tol:.01}],diag:[[c*c+b*b,`Je hebt opgeteld. ${sc} is de schuine zijde: trek af.`,.01]],tip:`${nl(r2(c*c))} − ${nl(r2(b*b))}`,uit:`${A}² = ${nl(r2(c*c))} − ${nl(r2(b*b))} = ${nl(r2(a2))}`},
      {t:`Bereken ${A}`,type:'getal',hint:'Neem de wortel. Rond af op één decimaal.',velden:[{l:A,a,tol:.051,e,toon:rondaf(a)}],
        diag:[[Math.sqrt(c*c+b*b),`Je hebt de kwadraten opgeteld. ${sc} is de langste zijde, dus trek af.`,.051],[a2,'Dit is het kwadraat. Neem nog de wortel.',.051],[c-b,'Je hebt de zijden afgetrokken. Trek de kwadraten af.',.051]],
        tip:`${A} = √${nl(r2(a2))}`,uit:`${A} = √${nl(r2(a2))} ≈ ${rondaf(a)} ${e}`}],
    res:`${A} = √(${nl(c)}² − ${nl(b)}²) ≈ ${rondaf(a)}`};
}
const TRIPELS=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[7,24,25],[9,12,15],[20,21,29],[12,16,20],[9,40,41]];
function hoekpunten(p,q,r){ // zijden p (tegenover 0), q (tegenover 1), r (tegenover 2): hoek 2 in de oorsprong
  const cos=(p*p+q*q-r*r)/(2*p*q),hk=Math.acos(klem(cos,-1,1));return [[q*Math.cos(hk),q*Math.sin(hk)],[p,0],[0,0]];}
function vRechthoekig(){
  const n=kies(LETTERS),t=kies(TRIPELS),k=kies([1,1,2]),recht=Math.random()<.5;
  let [p,q,r]=t.map(x=>x*k);if(!recht)r+=kies([-1,1,2]);
  const zijden=hussel([p,q,r]),grootste=Math.max(...zijden),kl=zijden.filter((x,i)=>i!==zijden.indexOf(grootste));
  const som=kl[0]**2+kl[1]**2,gi=zijden.indexOf(grootste),pts=hoekpunten(zijden[0],zijden[1],zijden[2]);
  const label=i=>`${zn(n,i)} = ${zijden[i]}`;
  return {tag:'is hij rechthoekig?',ask:`Driehoek ${n.join('')} heeft zijden ${[0,1,2].map(label).join(', ')}.`,big:'Is de driehoek rechthoekig?',cap:['Controleren met Pythagoras','Vergelijk de twee kleine kwadraten samen met het grootste kwadraat.'],
    scene:fa=>driehoek({pts,namen:n,zijden:[0,1,2].map(label),recht:fa>=3&&recht?gi:null,alt:`Driehoek ${n.join('')}`}),
    steps:[{t:'Welke zijde is het langst?',tussen:true,type:'keuze',hint:'Als hij rechthoekig is, dan is de langste zijde de schuine zijde.',opts:[0,1,2].map(i=>({t:zn(n,i),ok:i===gi,f:'Kijk naar de getallen: welke is het grootst?'})),uit:`${zn(n,gi)} = ${grootste} is het langst.`},
      {t:'Reken de kwadraten uit',type:'getal',hint:'Tel de kwadraten van de twee kortste zijden op. Bereken ook het kwadraat van de langste.',velden:[{l:'twee kleinste kwadraten samen',a:som},{l:'grootste kwadraat',a:grootste**2}],
        tip:`${kl[0]}² + ${kl[1]}² en ${grootste}²`,uit:`${kl[0]}² + ${kl[1]}² = ${som} en ${grootste}² = ${grootste**2}`},
      {t:'Conclusie',type:'keuze',hint:'Zijn de twee uitkomsten gelijk?',opts:[{t:'ja, rechthoekig',ok:recht,f:`${som} is niet gelijk aan ${grootste**2}. Dan is hij niet rechthoekig.`},{t:'nee, niet rechthoekig',ok:!recht,f:`${som} = ${grootste**2}. Dan is hij wel rechthoekig.`}],
        uit:recht?`${som} = ${grootste**2}: de hoek tegenover ${zn(n,gi)} is recht.`:`${som} ≠ ${grootste**2}: de driehoek is niet rechthoekig.`}],
    res:`${zijden.join(', ')}: ${recht?'rechthoekig':'niet rechthoekig'}`};
}
function vToepassen(){
  const soort=kies(['ladder','scherm','punten','punten']);
  if(soort==='punten'){
    let x1=rnd(-6,3),y1=rnd(-6,3),x2=x1+kies([1,-1])*rnd(2,8),y2=y1+kies([1,-1])*rnd(2,8);x2=klem(x2,-9,9);y2=klem(y2,-9,9);if(x2===x1)x2=x1+3;if(y2===y1)y2=y1+4;
    const dx=Math.abs(x2-x1),dy=Math.abs(y2-y1),d=Math.hypot(dx,dy),v=G.venster([[x1,y1],[x2,y2]],5);
    const basis={v,punten:[{x:x1,y:y1,t:'A'+pt(x1,y1)},{x:x2,y:y2,t:'B'+pt(x2,y2)}],segment:[{x1,y1,x2,y2}]};
    return {tag:'afstand tussen twee punten',ask:`Gegeven zijn A${pt(x1,y1)} en B${pt(x2,y2)}.`,big:'Bereken de lengte van AB. Rond af op één decimaal.',cap:['Afstand in het assenstelsel','Teken een rechthoekige driehoek met AB als schuine zijde.'],
      scene:fa=>G.grafiek(fa>=1?{...basis,segment:[...basis.segment,{x1,y1,x2,y2:y1,cls:'g-seg2',t:String(dx)},{x1:x2,y1,x2,y2,cls:'g-seg2',t:String(dy)}]}:basis),
      steps:[{t:'Hoe ver horizontaal en verticaal?',tussen:true,type:'getal',hint:'Tel de hokjes, of trek de x-coördinaten en de y-coördinaten van elkaar af.',velden:[{l:'horizontaal',a:dx},{l:'verticaal',a:dy}],tip:`${x2} − ${x1} en ${y2} − ${y1}, zonder min.`.replace(/− −/g,'+ '),uit:`horizontaal ${dx}, verticaal ${dy}`},
        {t:'Bereken AB',type:'getal',hint:'AB is de schuine zijde: AB² = horizontaal² + verticaal².',velden:[{l:'AB',a:d,tol:.051,toon:rondaf(d)}],diag:[[dx+dy,'Je hebt opgeteld. Tel de kwadraten op en neem de wortel.',.051],[dx*dx+dy*dy,'Neem nog de wortel.',.051]],
          tip:`√(${dx}² + ${dy}²)`,uit:`AB = √(${dx*dx} + ${dy*dy}) = √${dx*dx+dy*dy} ≈ ${rondaf(d)}`}],
      res:`AB ≈ ${rondaf(d)}`};}
  if(soort==='ladder'){
    const L=r1(rnd(35,70)/10),voet=r1(rnd(8,18)/10),h=Math.sqrt(L*L-voet*voet);
    return {tag:'ladder tegen een muur',ask:`Een ladder van ${nl(L)} m staat tegen een muur. De voet staat ${nl(voet)} m van de muur.`,big:'Hoe hoog komt de ladder? Rond af op één decimaal.',cap:['Ladder tegen de muur','De muur en de grond maken een rechte hoek.'],
      scene:fa=>driehoek({pts:[[0,h],[voet,0],[0,0]],namen:['top','voet','muur'],zijden:[`${nl(voet)} m`,fa>=2?`≈ ${rondaf(h)} m`:'hoogte?',`ladder ${nl(L)} m`],recht:2,alt:'Ladder tegen een muur'}),
      steps:[{t:'Welke zijde is de ladder?',tussen:true,type:'keuze',hint:'De ladder ligt tegenover de rechte hoek tussen muur en grond.',opts:hussel([{t:'de schuine zijde',ok:true},{t:'een rechthoekszijde',f:'De ladder zit niet vast aan de rechte hoek.'}]),uit:'De ladder is de schuine zijde: je trekt af.'},
        {t:'Bereken de hoogte',type:'getal',hint:`hoogte² = ${nl(L)}² − ${nl(voet)}²`,velden:[{l:'hoogte',a:h,tol:.051,e:'m',toon:rondaf(h)}],diag:[[Math.hypot(L,voet),'Je hebt opgeteld. De ladder is de langste zijde: trek af.',.051],[L-voet,'Trek de kwadraten af, niet de lengtes.',.051]],
          tip:`√(${nl(L)}² − ${nl(voet)}²)`,uit:`√(${nl(r2(L*L))} − ${nl(r2(voet*voet))}) ≈ ${rondaf(h)} m`}],
      res:`Ladder: hoogte ≈ ${rondaf(h)} m`};}
  const br=rnd(30,80),ho=rnd(20,50),d=Math.hypot(br,ho),inch=d/2.54;
  return {tag:'diagonaal van een scherm',ask:`Een scherm is ${br} cm breed en ${ho} cm hoog.`,big:'Bereken de diagonaal. Rond af op één decimaal.',cap:['Diagonaal van een rechthoek','De diagonaal is de schuine zijde van een rechthoekige driehoek.'],
    scene:fa=>driehoek({pts:[[0,ho],[br,0],[0,0]],namen:['','',''],zijden:[`${br} cm`,`${ho} cm`,fa>=1?`≈ ${rondaf(d)} cm`:'diagonaal?'],recht:2,alt:'Rechthoekige driehoek in een scherm'}),
    steps:[{t:'Bereken de diagonaal',type:'getal',hint:'diagonaal² = breedte² + hoogte²',velden:[{l:'diagonaal',a:d,tol:.051,e:'cm',toon:rondaf(d)}],diag:[[br+ho,'Tel de kwadraten op, niet de lengtes.',.051],[br*br+ho*ho,'Neem nog de wortel.',.051]],
      tip:`√(${br}² + ${ho}²)`,uit:`√(${br*br} + ${ho*ho}) = √${br*br+ho*ho} ≈ ${rondaf(d)} cm (dat is ${rondaf(inch)} inch)`}],
    res:`Diagonaal ≈ ${rondaf(d)} cm`};
}
function vRuimte(){
  const l=rnd(3,12),b=rnd(2,9),h=rnd(2,10),ac2=l*l+b*b,ac=Math.sqrt(ac2),ag=Math.sqrt(ac2+h*h);
  return {tag:'lichaamsdiagonaal',ask:`Balk ABCD.EFGH heeft AB = ${l}, BC = ${b} en BF = ${h}.`,big:'Bereken de lichaamsdiagonaal AG. Rond af op één decimaal.',cap:['Pythagoras in de ruimte','Eerst de diagonaal van het grondvlak, dan de lichaamsdiagonaal.'],
    scene:fa=>balk(l,b,h,fa,[`AB = ${l}`,`BC = ${b}`,`BF = ${h}`]),
    steps:[{t:'Bereken AC² in het grondvlak',type:'getal',hint:'Driehoek ABC is rechthoekig bij B: AC² = AB² + BC².',velden:[{l:'AC²',a:ac2}],diag:[[Math.round(ac*10)/10,'Laat AC² even staan; je hebt de wortel later niet nodig.',.051]],tip:`${l}² + ${b}²`,uit:`AC² = ${l*l} + ${b*b} = ${ac2}`},
      {t:'Bereken AG',type:'getal',hint:'Driehoek ACG is rechthoekig bij C: AG² = AC² + CG², en CG = BF.',velden:[{l:'AG',a:ag,tol:.051,toon:rondaf(ag)}],
        diag:[[Math.sqrt(l*l+h*h),'Je hebt BC overgeslagen. Gebruik AC² uit stap 1.',.051],[ac,'Dit is AC. Ga nog een stap verder naar G.',.051],[ac2+h*h,'Neem nog de wortel.',.051]],
        tip:`√(${ac2} + ${h}²)`,uit:`AG = √(${ac2} + ${h*h}) = √${ac2+h*h} ≈ ${rondaf(ag)}`}],
    res:`AG ≈ ${rondaf(ag)}`};
}
/* ---------- Over drie ribben (4 TL: 3.6, 8L) ---------- */
function vDrieRibben(){
  const l=rnd(3,10),b=rnd(2,8),h=rnd(2,9),P=kies([
    {n:'AG',pad:[[0,1],[1,2],[2,6]],w:['AB','BC','CG']},{n:'BH',pad:[[1,2],[2,6],[6,7]],w:['BC','CG','GH']},
    {n:'CE',pad:[[2,3],[3,7],[7,4]],w:['CD','DH','HE']},{n:'DF',pad:[[3,0],[0,4],[4,5]],w:['DA','AE','EF']}]);
  const L={AB:l,CD:l,GH:l,EF:l,BC:b,DA:b,HE:b,CG:h,DH:h,AE:h},som=l*l+b*b+h*h,d=Math.sqrt(som),[i0]=P.pad[0],j0=P.pad[2][1];
  return {tag:'over drie ribben',ask:`Balk ABCD.EFGH heeft AB = ${l}, BC = ${b} en BF = ${h}.`,big:`Bereken ${P.n} door over drie ribben te gaan. Rond af op één decimaal.`,cap:['Over drie ribben',`Van ${P.n[0]} naar ${P.n[1]} ga je ${P.w.join(' → ')}. Tel de drie kwadraten op en neem de wortel.`],
    scene:fa=>balk(l,b,h,fa,[`AB = ${l}`,`BC = ${b}`,`BF = ${h}`],{lijnen:P.pad.map(([i,j])=>[i,j,'p-diag']).concat(fa>=1?[[i0,j0,'p-diag2']]:[])}),
    steps:[{t:'Som van de kwadraten',type:'getal',hint:`${P.w.map(r=>r+'²').join(' + ')}. Gebruik ${P.w.map(r=>`${r} = ${L[r]}`).join(', ')}.`,velden:[{l:`${P.n}²`,a:som}],diag:[[l+b+h,'Tel de kwadraten op, niet de lengtes.']],tip:P.w.map(r=>`${L[r]}²`).join(' + '),uit:`${P.n}² = ${P.w.map(r=>L[r]*L[r]).join(' + ')} = ${som}`},
      {t:`Bereken ${P.n}`,type:'getal',hint:'Neem de wortel.',velden:[{l:P.n,a:d,tol:.051,toon:rondaf(d)}],diag:[[som,'Neem nog de wortel.',.051]],uit:`${P.n} = √${som} ≈ ${rondaf(d)}`}],
    res:`${P.n} ≈ ${rondaf(d)}`};
}

const LEVELS=[
  {id:1,title:'De schuine zijde',ex:'tegenover de rechte hoek',desc:'Herken de schuine zijde en schrijf de stelling op.',maak:vHerkennen},
  {id:2,title:'Schuine zijde berekenen',ex:'c² = a² + b²',desc:'Kwadrateer, tel op en neem de wortel.',maak:vSchuin},
  {id:3,title:'Rechthoekszijde berekenen',ex:'a² = c² − b²',desc:'Groot kwadraat min klein kwadraat.',maak:vRechthoekszijde},
  {id:4,title:'Is hij rechthoekig?',ex:'klopt a² + b² = c²?',desc:'Controleer met de stelling of een driehoek rechthoekig is.',maak:vRechthoekig},
  {id:5,title:'Toepassen',ex:'ladder, scherm, assenstelsel',desc:'Zoek de rechthoekige driehoek in een situatie.',maak:vToepassen},
  {id:6,title:'In de ruimte',ex:'eerst het grondvlak',desc:'Bereken de lichaamsdiagonaal van een balk.',maak:vRuimte},
  {id:8,title:'Over drie ribben',ex:'AG² = AB² + BC² + CG²',desc:'Bereken een lichaamsdiagonaal in één keer met drie ribben.',maak:vDrieRibben},
  {id:7,title:'Alles door elkaar',ex:'welke aanpak past?',desc:'Alle onderdelen door elkaar.',maak:()=>kies([vHerkennen,vSchuin,vRechthoekszijde,vRechthoekig,vToepassen,vRuimte,vDrieRibben])()},
];
const startBeeld=()=>rechth(4,3,0,['A','B','C'],['BC = 4','AC = 3','AB = 5'],{kwadraten:['16','9','25']});

/* ---------- Vrij proberen ---------- */
let V=Object.assign({modus:'recht',a:4,b:3,p:5,q:6,r:7,vk:true},lees('vrij',{}));
function renderVrij(){
  const m=V.modus;
  $('#left').innerHTML=`<section class="card">${vrijKop('<p>Verschuif de schuifjes. Bij <i>Drie zijden</i> kies je zelf drie lengtes en zie je of de driehoek rechthoekig, scherphoekig of stomphoekig is.</p>','Verander de zijden en kijk naar de vierkanten op de zijden.')}
    <div class="pick"><h3>Kies wat je onderzoekt</h3><span class="seg" role="group" aria-label="Wat onderzoek je">${[['recht','Rechthoekige driehoek'],['drie','Drie zijden']].map(([k,t])=>`<button type="button" data-modus="${k}" aria-pressed="${m===k}">${t}</button>`).join('')}</span></div>
    ${m==='recht'?schuif('a','a',1,12,.5,V.a)+schuif('b','b',1,12,.5,V.b):schuif('p','p',1,15,.5,V.p)+schuif('q','q',1,15,.5,V.q)+schuif('r','r',1,15,.5,V.r)}
    <div class="actions"><button type="button" class="chipbtn" id="vvk" aria-pressed="${V.vk}">Vierkanten op de zijden</button></div>
    <p class="formule" id="vform" aria-live="polite"></p><table class="telling"><tbody id="vtab"></tbody></table></section>`;
  $('#left').querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{V.modus=b.dataset.modus;renderVrij();$(`[data-modus="${V.modus}"]`).focus();});
  $('#vvk').onclick=()=>{V.vk=!V.vk;$('#vvk').setAttribute('aria-pressed',String(V.vk));vrijBeeld();};
  $('#left').querySelectorAll('input[type=range]').forEach(s=>s.oninput=()=>{V[s.id.slice(2)]=+s.value;$('#o_'+s.id.slice(2)).textContent=nl(+s.value);vrijBeeld();});
  vrijBeeld();
}
function vrijBeeld(){
  bewaar('vrij',V);const rw=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
  if(V.modus==='recht'){
    const a=V.a,b=V.b,c=Math.hypot(a,b);
    toon(rechth(a,b,0,['A','B','C'],[`a = ${nl(a)}`,`b = ${nl(b)}`,`c ≈ ${nl(r2(c))}`],V.vk?{kwadraten:[nl(a*a),nl(b*b),nl(r2(c*c))]}:{}));
    $('#vform').textContent=`${nl(a*a)} + ${nl(b*b)} = ${nl(r2(c*c))}`;
    $('#vtab').innerHTML=rw('a² + b²',`${nl(a)}² + ${nl(b)}² = ${nl(r2(a*a+b*b))}`)+rw('c',`√${nl(r2(a*a+b*b))} ≈ ${nl(r2(c))}`)+rw('a + b',`${nl(a+b)}: langer dan c, want de omweg is langer`);
    caption('a² + b² = c²',V.vk?'De twee kleine vierkanten zijn samen even groot als het grote vierkant.':'c is de schuine zijde, tegenover de rechte hoek.');
    return;}
  const z=[V.p,V.q,V.r],s=z.slice().sort((x,y)=>x-y);
  if(s[0]+s[1]<=s[2]){toon({svg:`<text x="280" y="250" text-anchor="middle" class="p-zijde">Met deze lengtes kun je geen driehoek maken.</text><text x="280" y="285" text-anchor="middle" class="p-vktxt">${nl(s[0])} + ${nl(s[1])} is niet langer dan ${nl(s[2])}.</text>`,alt:'Geen driehoek mogelijk'});
    $('#vform').textContent='geen driehoek';$('#vtab').innerHTML=rw('let op','de twee kortste zijden samen moeten langer zijn dan de langste');caption('Geen driehoek','Maak een zijde korter of langer.');return;}
  const gi=z.indexOf(s[2]),pts=hoekpunten(...z),k=s[0]**2+s[1]**2,g=s[2]**2,soort=Math.abs(k-g)<1e-9?'rechthoekig':k>g?'scherphoekig':'stomphoekig';
  const hoek=Math.acos((s[0]**2+s[1]**2-s[2]**2)/(2*s[0]*s[1]))*180/Math.PI;
  toon(driehoek({pts,namen:['P','Q','R'],zijden:z.map(x=>nl(x)),recht:soort==='rechthoekig'?gi:null,kwadraten:V.vk?z.map(x=>nl(r2(x*x))):null}));
  $('#vform').textContent=`${nl(r2(k))} ${soort==='rechthoekig'?'=':k>g?'>':'<'} ${nl(r2(g))}: ${soort}`;
  $('#vtab').innerHTML=rw('twee kleinste kwadraten',`${nl(s[0])}² + ${nl(s[1])}² = ${nl(r2(k))}`)+rw('grootste kwadraat',`${nl(s[2])}² = ${nl(r2(g))}`)+rw('grootste hoek',`${nl(r1(hoek))}°`);
  caption(soort[0].toUpperCase()+soort.slice(1),soort==='rechthoekig'?'De kwadraten kloppen: er is een rechte hoek.':k>g?'De twee kleine kwadraten zijn samen groter: alle hoeken zijn scherp.':'De twee kleine kwadraten zijn samen kleiner: er is een stompe hoek.');
}

/* ---------- Uitleg ---------- */
const WALKS=[
  {n:'De stelling',s:[
    {id:'zijden',t:'Rechthoekige driehoek',p:'Driehoek ABC heeft een <b>rechte hoek</b> bij C. De zijden aan de rechte hoek heten <b>rechthoekszijden</b>. De zijde tegenover de rechte hoek is de <b>schuine zijde</b>; dat is altijd de langste.',sc:()=>rechth(4,3,0,['A','B','C'],['BC = 4','AC = 3','AB = 5'],{hl:2})},
    {id:'vierkanten',t:'Vierkanten op de zijden',p:'Zet op elke zijde een vierkant. De oppervlakten zijn 4² = 16, 3² = 9 en 5² = 25.',sc:()=>rechth(4,3,0,['A','B','C'],[null,null,null],{kwadraten:['16','9','25']})},
    {id:'stelling',t:'De stelling van Pythagoras',p:'De twee kleine vierkanten zijn samen even groot als het grote: 16 + 9 = 25. Dus <b>BC² + AC² = AB²</b>. Dit geldt alleen in een rechthoekige driehoek.',sc:()=>rechth(4,3,0,['A','B','C'],[null,null,null],{kwadraten:['16','9','25'],hl:2})}]},
  {n:'Schuine zijde',s:[
    {id:'schuin-weten',t:'Wat weet je?',p:'Hoek C is recht. BC = 6 en AC = 8. Gevraagd: AB, de schuine zijde.',sc:()=>rechth(6,8,0,['A','B','C'],['BC = 6','AC = 8','AB = ?'])},
    {id:'schuin-kwadraat',t:'Kwadrateer en tel op',p:'AB² = 6² + 8² = 36 + 64 = <b>100</b>.',sc:()=>rechth(6,8,0,['A','B','C'],[null,null,null],{kwadraten:['36','64','100']})},
    {id:'schuin-wortel',t:'Neem de wortel',p:'AB = √100 = <b>10</b>. Komt er geen mooi getal uit, rond dan af, meestal op één decimaal.',sc:()=>rechth(6,8,0,['A','B','C'],['BC = 6','AC = 8','AB = 10'])}]},
  {n:'Rechthoekszijde',s:[
    {id:'recht-weten',t:'Wat weet je?',p:'Hoek C is recht. AB = 13 (de schuine zijde) en BC = 5. Gevraagd: AC.',sc:()=>rechth(5,12,0,['A','B','C'],['BC = 5','AC = ?','AB = 13'])},
    {id:'recht-aftrekken',t:'Groot min klein',p:'Nu trek je af: AC² = 13² − 5² = 169 − 25 = <b>144</b>. Je trekt af omdat AC níet de schuine zijde is.',sc:()=>rechth(5,12,0,['A','B','C'],[null,null,null],{kwadraten:['25','144','169']})},
    {id:'recht-wortel',t:'Neem de wortel',p:'AC = √144 = <b>12</b>.',sc:()=>rechth(5,12,0,['A','B','C'],['BC = 5','AC = 12','AB = 13'])}]},
  {n:'Is hij rechthoekig?',s:[
    {id:'controle-zijden',t:'Drie zijden',p:'Een driehoek heeft zijden 7, 9 en 12. Is hij rechthoekig? Als dat zo is, dan ligt de rechte hoek tegenover de langste zijde, 12.',sc:()=>driehoek({pts:hoekpunten(7,9,12),namen:['P','Q','R'],zijden:['7','9','12']})},
    {id:'controle-kwadraten',t:'Vergelijk de kwadraten',p:'7² + 9² = 49 + 81 = <b>130</b>. 12² = <b>144</b>. Dat is niet gelijk. De driehoek is dus <b>niet rechthoekig</b>. 130 is kleiner, dus de grootste hoek is stomp.',sc:()=>driehoek({pts:hoekpunten(7,9,12),namen:['P','Q','R'],zijden:['7','9','12'],kwadraten:['49','81','144']})}]},
  {n:'In het assenstelsel',s:[
    {id:'assen-punten',t:'Twee punten',p:'Hoe ver liggen A(1, 2) en B(7, 10) uit elkaar?',sc:()=>G.grafiek({v:G.venster([[1,2],[7,10]],5),punten:[{x:1,y:2,t:'A(1, 2)'},{x:7,y:10,t:'B(7, 10)'}],segment:[{x1:1,y1:2,x2:7,y2:10}]})},
    {id:'assen-driehoek',t:'Maak een driehoek',p:'Ga van A eerst 6 naar rechts en dan 8 omhoog. AB is de schuine zijde. AB = √(6² + 8²) = √100 = <b>10</b>.',sc:()=>G.grafiek({v:G.venster([[1,2],[7,10]],5),punten:[{x:1,y:2,t:'A(1, 2)'},{x:7,y:10,t:'B(7, 10)'}],segment:[{x1:1,y1:2,x2:7,y2:10},{x1:1,y1:2,x2:7,y2:2,cls:'g-seg2',t:'6'},{x1:7,y1:2,x2:7,y2:10,cls:'g-seg2',t:'8'}]})}]},
  {n:'In de ruimte',s:[
    {id:'ruimte-grondvlak',t:'Diagonaal van het grondvlak',p:'Balk ABCD.EFGH met AB = 4, BC = 3 en BF = 12. In het grondvlak: AC² = 4² + 3² = 25.',sc:()=>balk(4,3,12,1,['AB = 4','BC = 3','BF = 12'])},
    {id:'ruimte-lichaam',t:'Lichaamsdiagonaal',p:'Driehoek ACG is rechthoekig bij C. AG² = AC² + CG² = 25 + 144 = 169, dus AG = √169 = <b>13</b>.',sc:()=>balk(4,3,12,2,['AB = 4','BC = 3','BF = 12'])}]},
  {n:'Veelgemaakte fouten',s:[
    {id:'fout-aftrekken',t:"Rechthoekszijde",p:"Is de schuine zijde gegeven, dan <b>trek je af</b>: AB² = 13² − 5² = 144, dus AB = 12.",sc:()=>foutBeeld("AB² = 13² + 5² = 194","AB² = 13² − 5² = 144\nAB = 12")},
    {id:'fout-wortel',t:"Wortel vergeten",p:"AC² = 25 is nog niet het antwoord. Neem de wortel: AC = <b>5</b>.",sc:()=>foutBeeld("AC² = 25\nAC = 25","AC² = 25\nAC = √25 = 5")},
    {id:'fout-optellen',t:"Niet zomaar optellen",p:"De schuine zijde is korter dan de twee andere samen: bij 3 en 4 is die <b>5</b>, niet 7.",sc:()=>foutBeeld("schuin = 3 + 4 = 7","schuin = √(3² + 4²) = 5")}]},
];
const LAB={id:'pythagoraslab',titel:'Stelling van Pythagoras',LEVELS,startBeeld,startCap:'De stelling van Pythagoras',WALKS,HULP,renderVrij,
  leerpadNoot:'Oppervlakte van figuren oefen je bij <a href="oppervlaktelab.html">Oppervlakte</a>. Exact rekenen met wortels (vwo) oefen je bij <a href="herleidlab.html?niveau=vwo">Herleiden</a>.',
  uitlegInfo:['Wie was Pythagoras?','Pythagoras was een Griekse wiskundige (ongeveer 570 tot 495 voor Christus). De stelling is naar hem genoemd, maar was al eerder bekend in Babylonië en India.'],
  doelen:['Je kunt in een rechthoekige driehoek de schuine zijde en de rechthoekszijden aanwijzen.','Je kunt met de stelling van Pythagoras de schuine zijde berekenen.','Je kunt met de stelling van Pythagoras een rechthoekszijde berekenen.','Je kunt controleren of een driehoek rechthoekig is.','Je kunt de stelling toepassen in een situatie en in een assenstelsel.','Je kunt de lichaamsdiagonaal van een balk berekenen.'],
  opRij:`<table><thead><tr><th>Gevraagd</th><th>Zo reken je</th></tr></thead><tbody>
    <tr><td>schuine zijde c</td><td>c² = a² + b², dan c = √(a² + b²)</td></tr>
    <tr><td>rechthoekszijde a</td><td>a² = c² − b², dan a = √(c² − b²)</td></tr>
    <tr><td>rechthoekig?</td><td>klopt kleinste² + middelste² = grootste²?</td></tr></tbody></table>
    <p class="hand">Schuine zijde gevraagd: optellen. Rechthoekszijde gevraagd: aftrekken.</p>`};
