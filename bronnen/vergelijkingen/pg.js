var DUO=[['Vivian','Gaby'],['Lars','Mafalda'],['Giel','Beril'],['Rana','Bella'],['Asha','Mette'],['Noud','Helin'],['Sem','Yara']];
var GCTX=[
 {id:'werk',xl:'t (uren)',yl:'inkomsten (€)',g:'inkomsten (€)',var:'de tijd in uren',un:'uur',zin:'hebben een bijbaantje. Bij hun inkomsten horen formules.',
  even:'Bij hoeveel uur werken verdienen ze evenveel?',hoeveel:'Hoeveel verdienen ze dan?',meer:function(q){return 'Wie verdient het meest bij '+q+' uur werken?'},inc:true,eur:true},
 {id:'huur',xl:'t (dagen)',yl:'huurprijs (€)',g:'huurprijs (€)',var:'de tijd in dagen',un:'dagen',zin:'huren een scooter bij verschillende bedrijven. Bij de huurprijs horen formules.',
  even:'Bij hoeveel dagen huren betalen ze evenveel?',hoeveel:'Hoeveel betalen ze dan?',meer:function(q){return 'Wie betaalt het meest bij '+q+' dagen huren?'},inc:true,eur:true,scale:10},
 {id:'pup',xl:'t (weken)',yl:'gewicht (kg)',g:'gewicht (kg)',var:'de tijd in weken',un:'weken',zin:'hebben allebei een pup. Bij het gewicht van de pups horen formules.',
  even:'Bij hoeveel weken zijn de pups even zwaar?',hoeveel:'Hoe zwaar zijn de pups dan?',meer:function(q){return 'Wiens pup is het zwaarst bij '+q+' weken?'},inc:true},
 {id:'kaars',xl:'t (uren)',yl:'lengte (cm)',g:'lengte (cm)',var:'de tijd in uren',un:'uur',zin:'steken allebei een kaars aan. Bij de lengte van de kaarsen horen formules.',
  even:'Bij hoeveel uur branden zijn de kaarsen even lang?',hoeveel:'Hoe lang zijn de kaarsen dan?',meer:function(q){return 'Wiens kaars is het langst bij '+q+' uur branden?'},inc:false}
];
function genPair(){
  return tryGen(function(){
    var c=pick(GCTX), s=c.scale||1, half=Math.random()<.3, tS=half?ri(1,5)+.5:ri(1,6), d=ri(1,4), a1,a2,b1,b2;
    if(half&&d%2) d++;
    if(c.inc){a1=ri(1,6)*s;a2=a1+d*s;b2=ri(0,8)*s;b1=b2+d*s*tS}
    else {a1=ri(2,6);a2=a1+d;b1=ri(15,30);b2=b1+d*tS; if(b2/a2<=tS+.5) return null}
    if(b1!==Math.round(b1)) return null;
    var X=Math.min(10,Math.max(5,Math.ceil(tS)+2)); if(!c.inc) X=Math.min(X,Math.floor(Math.min(b1/a1,b2/a2)));
    if(X<=tS) return null;
    var sg=c.inc?1:-1, fA=function(t){return b1+sg*a1*t}, fB=function(t){return b2+sg*a2*t};
    var ys=[fA(0),fA(X),fB(0),fB(X)]; if(Math.min.apply(null,ys)<0) return null;
    var choices=[]; for(var qi=1;qi<=X;qi++) if(Math.abs(qi-tS)>=.6) choices.push(qi);
    if(!choices.length) return null;
    var nm=pick(DUO), q=pick(choices);
    var m=Math.round(X/2); if(m===Math.round(tS)) m=Math.max(1,m-1);
    return {c:c,nm:nm,a1:sg*a1,a2:sg*a2,b1:b1,b2:b2,tS:tS,yS:fA(tS),X:X,q:q,fA:fA,fB:fB,xs:[0,m,X],rg:rangeFor(ys,1.06)};
  });
}
function fH(p,b,a){var F=p.c.eur?function(v){return v%1?v.toFixed(2).replace('.',','):nfmt(v)}:nfmt;return p.c.g+' = '+F(b)+(a<0?' − ':' + ')+F(Math.abs(a))+it('t')}
function headPair(p,extra){return '<span class="ctx">'+p.nm[0]+' en '+p.nm[1]+' '+p.c.zin+'<br>'+p.nm[0]+': '+fH(p,p.b1,p.a1)+'<br>'+p.nm[1]+': '+fH(p,p.b2,p.a2)+'<br>Hierin is '+it('t')+' '+p.c.var+'.'+(extra?' '+extra:'')+'</span>'}
function gopt(p){return {x0:0,x1:p.X,y0:p.rg.y0,y1:p.rg.y1,ys:p.rg.ys,xs:1,xl:p.c.xl,yl:p.c.yl}}
function readSteps(p){
  var w=p.fA(p.q)>p.fB(p.q)?0:1;
  return [{kind:'num',q:p.c.even+' Kijk naar het snijpunt.',pre:it('t')+' = ',ans:Q(Math.round(p.tS*2),2),hint:'Het snijpunt is het punt waar de twee grafieken elkaar raken. Lees af wat eronder op de horizontale as staat.'},
    {kind:'num',q:p.c.hoeveel,pre:(p.c.eur?'€ ':''),ans:Q(Math.round(p.yS*2),2),hint:'Lees bij het snijpunt de hoogte af op de verticale as. Je kunt ook '+nfmt(p.tS)+' invullen in een formule.'},
    {kind:'mc',q:p.c.meer(p.q)+' Kijk welke grafiek daar het hoogst is.',opts:[{h:p.nm[0],ok:w===0,fb:'Kijk bij '+p.q+' op de horizontale as. Welke grafiek ligt daar hoger?'},{h:p.nm[1],ok:w===1,fb:'Kijk bij '+p.q+' op de horizontale as. Welke grafiek ligt daar hoger?'}]}];
}
function graphStep(p,q){return {kind:'custom',q:q||'Bekijk de grafieken.',show:'',mount:function(box,done){box.innerHTML='<div class="gbox"></div><div class="bar"><button type="button" class="btn primary">Ik heb ze bekeken</button></div>';
  var Gr=Graph($('.gbox',box),gopt(p));Gr.line(p.a1,p.b1,'s1',true,p.nm[0]);Gr.line(p.a2,p.b2,'s2',true,p.nm[1]);$('button',box).onclick=function(){done('<span class="muted">bekeken</span>')}},auto:function(){$('#in button').click()}}}
G.gLezen=function(){
  var p=genPair(), t={label:'Grafieken',head:headPair(p),steps:[]};
  t.head+='<div class="gbox gstatic"></div>';
  t.after=function(){var b=$('.som .gstatic');if(b&&!b.dataset.done){b.dataset.done=1;var Gr=Graph(b,gopt(p));Gr.line(p.a1,p.b1,'s1',false,p.nm[0]);Gr.line(p.a2,p.b2,'s2',false,p.nm[1])}};
  t.steps=readSteps(p); t.done='Het snijpunt is ('+nfmt(p.tS)+'; '+nfmt(p.yS)+'). Daar zijn de twee formules gelijk.'; return t;
};
G.gTeken=function(){
  var p=genPair();
  var steps=[tableStep({q:'Vul de tabel van '+p.nm[0]+' in.',head:it('t'),lab:p.c.g,xs:p.xs,f:function(t){return Q(Math.round(p.fA(t)*100),100)},hint:'Vul de waarde van '+it('t')+' in de formule in.'}),
    tableStep({q:'Vul de tabel van '+p.nm[1]+' in.',head:it('t'),lab:p.c.g,xs:p.xs,f:function(t){return Q(Math.round(p.fB(t)*100),100)},hint:'Vul de waarde van '+it('t')+' in de formule in.'}),
    plotStep({q:'Teken de grafieken. Tik op de plek van elk punt uit de tabellen.',gopt:gopt(p),series:[{name:p.nm[0],cls:'s1',xs:p.xs,f:p.fA,a:p.a1,b:p.b1},{name:p.nm[1],cls:'s2',xs:p.xs,f:p.fB,a:p.a2,b:p.b2}]})];
  var keep=function(){};
  var rs=readSteps(p); rs.forEach(function(s){steps.push(s)});
  return {label:'Grafieken',head:headPair(p),steps:steps,gp:p,done:'Het snijpunt is ('+nfmt(p.tS)+'; '+nfmt(p.yS)+').'};
};
G.gKaart=function(){
  return tryGen(function(){
    var los=pick([3,4,5,6]), kort=los-pick([1,1.5,2,2.5]), vast=pick([10,15,20,25,30]), tS=vast/(los-kort);
    if(tS!==Math.round(tS)&&tS*2!==Math.round(tS*2)) return null; if(tS<3||tS>20) return null;
    var X=Math.ceil(tS*1.5/5)*5, k=Math.floor(tS)+1, nm=pick(['De Fontein','De Kikker','Het Wed','De Golf']);
    var p={a1:los,b1:0,a2:kort,b2:vast,X:X,tS:tS};
    var rg=rangeFor([0,los*X,vast+kort*X],1.05);
    var head='<span class="ctx">Bij zwembad '+nm+' kost een los kaartje € '+nfmt(los)+'. Met een seizoenkaart van € '+vast+' betaal je per keer maar € '+nfmt(kort)+'.<br>los kaartje: kosten (€) = '+nfmt(los)+it('k')+
      '<br>seizoenkaart: kosten (€) = '+vast+' + '+nfmt(kort)+it('k')+'<br>Hierin is '+it('k')+' het aantal keer zwemmen.</span><div class="gbox gstatic"></div>';
    return {label:'Zwembad',head:head,after:function(){var b=$('.som .gstatic');if(b&&!b.dataset.done){b.dataset.done=1;var Gr=Graph(b,{x0:0,x1:X,y0:0,y1:rg.y1,ys:rg.ys,xl:'k (keer zwemmen)',yl:'kosten (€)'});Gr.line(los,0,'s1',false,'los');Gr.line(kort,vast,'s2',false,'seizoen')}},
      steps:[{kind:'num',q:'Bij hoeveel keer zwemmen zijn de kosten even hoog? Kijk naar het snijpunt.',pre:it('k')+' = ',ans:Q(Math.round(tS*2),2),hint:'Lees het snijpunt af op de horizontale as.'},
        {kind:'num',q:'Hoe vaak moet je minstens zwemmen zodat de seizoenkaart goedkoper is?',pre:'',ans:Q(k),hint:'Na het snijpunt ligt de grafiek van de seizoenkaart lager. Je kunt alleen hele keren zwemmen.'}],
      done:'Vanaf '+k+' keer zwemmen is de seizoenkaart goedkoper.'};
  });
};
G.gBereken=function(){
  return tryGen(function(){
    var x=nz(-4,6), a1=nz(-4,4), a2=nz(-4,4), b1=ri(-8,8), b2; if(a1===a2) return null; b2=(a1-a2)*x+b1; if(Math.abs(b2)>10) return null;
    var y=a1*x+b1; if(Math.abs(y)>12) return null;
    var f1='<i>y</i> = '+fmtSide(S2(a1,b1)), f2='<i>y</i> = '+fmtSide(S2(a2,b2));
    var head='<span class="ctx">Hieronder zie je de grafieken van '+f1+' en '+f2+'. Ze snijden elkaar in het punt S. Je berekent S met een vergelijking.</span><div class="gbox gstatic"></div>';
    return {label:'Snijpunt berekenen',head:head,after:function(){var b=$('.som .gstatic');if(b&&!b.dataset.done){b.dataset.done=1;var Gr=Graph(b,{x0:-6,x1:7,y0:-12,y1:12,xs:1,ys:2,xl:'x',yl:'y'});Gr.line(a1,b1,'s1',false,fmtSide(S2(a1,b1)).replace(/<[^>]+>/g,''));Gr.line(a2,b2,'s2',false,fmtSide(S2(a2,b2)).replace(/<[^>]+>/g,''))}},
      steps:[{kind:'eq',swapOK:true,q:'Bij het snijpunt zijn de twee formules gelijk. Welke vergelijking hoort daarbij?',L:S2(a1,b1),R:S2(a2,b2),hint:'Zet de rechterkanten van de twee formules aan elkaar gelijk.'},
        {kind:'num',q:'Los de vergelijking op met de balansmethode.',pre:it('x')+' = ',ans:Q(x),hint:'Zorg eerst dat de x uit het rechterlid verdwijnt.'},
        {kind:'num',q:'Vul '+it('x')+' = '+N(x)+' in één van de formules in. Wat is '+it('y')+'?',pre:it('y')+' = ',ans:Q(y),hint:'Reken '+fmtSide(S2(a1,b1)).replace(/<[^>]+>/g,'')+' uit met x = '+N(x)+'.'}],
      done:'S = ('+N(x)+'; '+N(y)+'). Controleer: in de grafiek ligt het snijpunt ook daar.'};
  });
};
G.gZelf=function(){
  var p=genPair(),bounds=gopt(p),tables=[{},{}],series=[
    {name:p.nm[0],cls:'s1',a:p.a1,b:p.b1,table:tables[0],autoPoints:[[0,p.b1],[p.X,p.fA(p.X)]]},
    {name:p.nm[1],cls:'s2',a:p.a2,b:p.b2,table:tables[1],autoPoints:[[0,p.b2],[p.X,p.fB(p.X)]]}];
  var drawing={gopt:bounds,series:series};
  var steps=series.map(function(s,i){return ownTableStep({q:'Maak zelf een tabel voor '+p.nm[i]+'.',head:it('t'),lab:p.c.g,bounds:bounds,state:tables[i],autoXs:[0,p.X],f:function(x){return add(mul(Q(s.a),x),Q(s.b))}})});
  steps.push(drawLineStep({q:'Plaats de tabelpunten en teken beide grafieken zelf.',gopt:bounds,series:series,result:drawing}));
  return {label:'Zelf tekenen',head:headPair(p)+'<div class="gbox draw-result" hidden></div>',gp:p,drawing:drawing,after:drawResultAfter(drawing),steps:steps.concat(readSteps(p)),done:'Je hebt beide grafieken zelf getekend. Het snijpunt is ('+nfmt(p.tS)+'; '+nfmt(p.yS)+').'};
};
var GRAF_EX={a1:2.5,b1:7.5,a2:5,b2:2.5};
initPage({id:'pg',
 player:function(box){
   var Gr, xs=[0,2,4];
   Script(box,{delay:4000,setup:function(st){st.innerHTML='<p class="math kd-eq">Vivian: inkomsten (€) = 7,50 + 2,50<i>t</i><br>Gaby: inkomsten (€) = 2,50 + 5<i>t</i></p><div class="gbox"></div><div class="gr-tabel"></div>';
      Gr=Graph($('.gbox',st),{x0:0,x1:5,y0:0,y1:25,xs:1,ys:5,xl:'t (uren)',yl:'inkomsten (€)'})},
    steps:[{hid:'pg-vraag',t:'Vivian en Gaby hebben een bijbaantje. Wanneer verdienen ze evenveel? Dat zie je met grafieken.'},
     {hid:'pg-tabel',t:'Maak een tabel voor Vivian. Vul <i>t</i> = 0, 2 en 4 in de formule in: 7,50, 12,50 en 17,50.',run:function(st){$('.gr-tabel',st).innerHTML='<table class="tbl"><tr><th><i>t</i></th><td>0</td><td>2</td><td>4</td></tr><tr><th>Vivian</th><td>7,50</td><td>12,50</td><td>17,50</td></tr></table>';xs.forEach(function(x){Gr.dot(x,7.5+2.5*x,'s1')})}},
     {hid:'pg-lijn',t:'Trek een rechte lijn door de punten. Schrijf de naam erbij.',run:function(){Gr.line(2.5,7.5,'s1',true,'Vivian')}},
     {hid:'pg-tweede',t:'Doe hetzelfde voor Gaby: 2,50, 12,50 en 22,50.',run:function(st){$('.gr-tabel table',st).insertAdjacentHTML('beforeend','<tr><th>Gaby</th><td>2,50</td><td>12,50</td><td>22,50</td></tr>');xs.forEach(function(x){Gr.dot(x,2.5+5*x,'s2')});Gr.line(5,2.5,'s2',true,'Gaby')}},
     {hid:'pg-snijpunt',t:'Zoek het snijpunt: daar zijn de grafieken even hoog. Het snijpunt is (2; 12,50).',run:function(){Gr.guide(2,12.5,'tgt');Gr.dot(2,12.5,'snij','(2; 12,50)')}},
     {hid:'pg-antwoord',t:'Bij 2 uur werken verdienen ze evenveel: € 12,50. Na 2 uur ligt de lijn van Gaby hoger: dan verdient Gaby meer.'}]});
 },
 uitlegExtra:function(box){
   if(LVL==='k') return;
   box.innerHTML='<div class="panel"><h2>Snijpunt berekenen</h2><p class="intro">Bij het snijpunt zijn de formules gelijk. Dan kun je het snijpunt ook berekenen met de balansmethode.</p><div id="vbS"></div></div>';
   Player($('#vbS'),{lines:[
    {hid:'pgs-gelijk',l:'2<i>x</i> − 2',r:'−<i>x</i> + 7',note:'De grafieken van <i>y</i> = 2<i>x</i> − 2 en <i>y</i> = −<i>x</i> + 7 snijden elkaar. Zet de formules gelijk.'},
    {hid:'pgs-x',l:'3<i>x</i> − 2',r:'7',op:'+ <i>x</i>',mark:{r:'<u class="hl">−<i>x</i></u> + 7'},note:'Zorg dat de <i>x</i> uit het rechterlid verdwijnt: tel links en rechts <i>x</i> op.'},
    {hid:'pgs-getal',l:'3<i>x</i>',r:'9',op:'+ 2',note:'Werk het losse getal weg.'},
    {hid:'pgs-deel',l:'<i>x</i>',r:'3',op:': 3',note:'Deel door 3.',fin:true},
    {hid:'pgs-y',l:'<i>y</i>',r:'2 · 3 − 2 = 4',note:'Vul <i>x</i> = 3 in. Het snijpunt is (3; 4).'}]});
 },
 vrij:function(box){
   var v={b1:7.5,a1:2.5,b2:2.5,a2:5};
   function st(id,l){return '<div class="stp"><span class="stp-l">'+l+'</span><button type="button" class="btn" data-s="'+id+'" data-d="-1" aria-label="'+l+' kleiner">−</button><output id="o'+id+'"></output><button type="button" class="btn" data-s="'+id+'" data-d="1" aria-label="'+l+' groter">+</button></div>'}
   box.innerHTML='<p class="intro">Verander de formules en kijk waar de grafieken elkaar snijden. Er is geen score.</p>'+
    '<div class="stps"><div class="stg s1"><b>A</b>: '+st('b1','begingetal')+st('a1','per uur erbij')+'</div><div class="stg s2"><b>B</b>: '+st('b2','begingetal')+st('a2','per uur erbij')+'</div></div><div class="gbox" id="vG"></div><p class="msg info" id="vM" aria-live="polite"></p>';
   function draw(){
     ['b1','a1','b2','a2'].forEach(function(k){$('#o'+k).textContent=nfmt(v[k])});
     var X=8, ys=[v.b1,v.b1+v.a1*X,v.b2,v.b2+v.a2*X], rg=rangeFor(ys,1.05), Gr=Graph($('#vG'),{x0:0,x1:X,y0:Math.min(0,rg.y0),y1:rg.y1,ys:rg.ys,xs:1,xl:'t (uren)',yl:'bedrag (€)'});
     Gr.line(v.a1,v.b1,'s1',false,'A'); Gr.line(v.a2,v.b2,'s2',false,'B');
     var m=$('#vM');
     if(v.a1===v.a2){m.innerHTML=v.b1===v.b2?'De lijnen liggen op elkaar: A en B zijn altijd gelijk.':'De lijnen lopen evenwijdig. Ze snijden elkaar niet: A en B zijn nooit gelijk.';return}
     var t=(v.b2-v.b1)/(v.a1-v.a2), y=v.b1+v.a1*t;
     if(t<0||t>X){m.innerHTML='Het snijpunt ligt buiten de grafiek, bij <i>t</i> = '+nfmt(Math.round(t*100)/100)+'.';return}
     Gr.guide(t,y,'tgt'); Gr.dot(t,y,'snij');
     m.innerHTML='Snijpunt bij <i>t</i> = <b>'+nfmt(Math.round(t*100)/100)+'</b>: dan zijn A en B allebei <b>'+nfmt(Math.round(y*100)/100)+'</b>.';
   }
   box.addEventListener('click',function(e){var b=e.target.closest('button[data-s]');if(!b)return;var k=b.dataset.s,d=+b.dataset.d*(k.charAt(0)==='a'?.5:1);v[k]=Math.max(k.charAt(0)==='a'?-5:0,Math.min(k.charAt(0)==='a'?10:30,v[k]+d));draw()});
   draw();
 },
 parts:[
  {id:'lezen',title:'Snijpunt aflezen',goal:3,intro:'Lees in de grafiek af waar de twee grafieken elkaar snijden.',make:G.gLezen},
  {id:'teken',title:'Tabellen en grafieken',goal:2,intro:'Vul de tabellen in, teken de grafieken en zoek het snijpunt.',make:G.gTeken},
  {id:'zelf',title:'Zelf tekenen',goal:2,intro:'Kies zelf tabelwaarden. Plaats de punten, teken beide lijnen en lees het snijpunt af.',make:G.gZelf},
  {id:'kaart',title:'Wanneer voordeliger?',goal:3,intro:'Vanaf wanneer is een seizoenkaart goedkoper dan losse kaartjes?',make:G.gKaart},
  {id:'bereken',title:'Snijpunt berekenen',goal:3,lv:'th',intro:'Bij het snijpunt zijn de formules gelijk. Bereken het snijpunt met de balansmethode.',make:G.gBereken}]});
