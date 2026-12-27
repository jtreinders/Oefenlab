var LCTX=[
 {yl:'bedrag (€)',xl:'t (jaren)',v:'t',var:'de tijd in jaren',x1:5,b:function(){return pick([500,1000,1500,2000,2500])},a:function(){return pick([100,200,250,500])},up:true},
 {yl:'inhoud (liters)',xl:'t (uren)',v:'t',var:'de tijd in uren',x1:6,b:function(){return pick([40,50,60,70])},a:function(){return -pick([5,10])},up:false},
 {yl:'afstand (km)',xl:'t (uren)',v:'t',var:'de tijd in uren',x1:5,b:function(){return pick([0,50,100,200])},a:function(){return pick([40,60,80,100])},up:true},
 {yl:'gewicht (kg)',xl:'t (weken)',v:'t',var:'de tijd in weken',x1:6,b:function(){return pick([40,50,60])},a:function(){return pick([5,10,15])},up:true},
 {yl:'hoogte (m)',xl:'t (minuten)',v:'t',var:'de tijd in minuten',x1:6,b:function(){return pick([600,800,1200])},a:function(){return -pick([100,200])},up:false},
 {yl:'kosten (€)',xl:'a (lessen)',v:'a',var:'het aantal lessen',x1:8,b:function(){return pick([10,20,25,30])},a:function(){return pick([5,10,15])},up:true}
];
function genLine(){
  return tryGen(function(){var c=pick(LCTX),a=c.a(),b=c.b(); if(b+a*c.x1<0) return null; return {c:c,a:a,b:b,rg:rangeFor([b,b+a*c.x1],1.05)}});
}
function woordF(c,a,b){return c.yl+' = '+nfmt(b)+(a<0?' − ':' + ')+nfmt(Math.abs(a))+it(c.v)}
function lineAfter(L,pts){return function(){var bx=$('.som .gstatic');if(bx&&!bx.dataset.done){bx.dataset.done=1;var Gr=Graph(bx,{x0:0,x1:L.c.x1,y0:L.rg.y0,y1:L.rg.y1,ys:L.rg.ys,xs:1,xl:L.c.xl,yl:L.c.yl});Gr.line(L.a,L.b,'s1');(pts||[]).forEach(function(p){Gr.dot(p[0],p[1],'s1',nfmt(p[0])+'; '+nfmt(p[1]))})}}}
function formSteps(L,stijgQ,stijgAns){
  var c=L.c,up=L.a>0;
  return [{kind:'num',q:'Wat is het begingetal? Dat is de waarde bij '+it(c.v)+' = 0.',pre:'begingetal = ',ans:Q(L.b),hint:'Kijk waar de grafiek de verticale as raakt.'},
    {kind:'mc',q:'Is de grafiek stijgend of dalend?',opts:[{h:'stijgend',ok:up,fb:'Kijk of de lijn van links naar rechts omhoog of omlaag gaat.'},{h:'dalend',ok:!up,fb:'Kijk of de lijn van links naar rechts omhoog of omlaag gaat.'}]},
    {kind:'num',q:stijgQ||('Hoeveel komt er per stap van 1 '+(up?'bij':'af')+'? Dat is het '+(up?'stijggetal':'daalgetal')+'.'),pre:(up?'stijggetal':'daalgetal')+' = ',ans:Q(Math.abs(stijgAns===undefined?L.a:stijgAns)),hint:'Kijk hoeveel de grafiek omhoog of omlaag gaat als je 1 naar rechts gaat.'},
    {kind:'side',q:'Maak de formule. Schrijf het begingetal, dan + of −, dan het '+(up?'stijggetal':'daalgetal')+' met de letter erachter.',pre:c.yl+' = ',ans:S2(L.a,L.b),v:c.v,hint:'Bijvoorbeeld 2000 + 500'+c.v+'.'}];
}
G.lGrafiek=function(){var L=genLine(),c=L.c;var t={v:c.v,label:'Grafiek',head:'<span class="ctx">Maak de formule bij de grafiek. In de grafiek is '+it(c.v)+' '+c.var+'.</span><div class="gbox gstatic"></div>',after:lineAfter(L),steps:formSteps(L),done:woordF(c,L.a,L.b)+'. Hierin is '+it(c.v)+' '+c.var+'.'};return t};
G.lTabel=function(){
  var L=genLine(),c=L.c,st=pick([1,1,2]),xs=[0,1,2,3,4].map(function(i){return i*st}).filter(function(x){return x<=Math.max(c.x1,8)});
  var tb='<div class="tblw"><table class="tbl"><tr><th>'+it(c.v)+'</th>'+xs.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr><tr><th>'+c.yl+'</th>'+xs.map(function(x){return '<td>'+nfmt(L.b+L.a*x)+'</td>'}).join('')+'</tr></table></div>';
  var steps=formSteps(L,st===1?null:'In de tabel gaat '+it(c.v)+' steeds 2 omhoog. Hoeveel komt er per 1 '+(L.a>0?'bij':'af')+'?');
  steps[0].q='Wat is het begingetal? Het staat in de tabel onder de 0.'; steps[0].hint='Kijk in de tabel onder de 0.';
  steps[1].q='Wordt het getal onder in de tabel steeds groter of kleiner?'; steps[1].opts[0].h='groter (stijgend)'; steps[1].opts[1].h='kleiner (dalend)'; steps[1].opts.forEach(function(o){o.fb='Vergelijk de getallen onder in de tabel.'});
  steps[2].hint=st===2?'Deel wat er per 2 bij komt door 2.':'Kijk hoeveel er steeds bij komt of af gaat.';
  return {v:c.v,label:'Tabel',head:'<span class="ctx">Maak de formule bij de tabel. In de tabel is '+it(c.v)+' '+c.var+'.</span>'+tb,steps:steps,done:woordF(c,L.a,L.b)+'.'};
};
G.lStijg=function(){
  var L=genLine(),c=L.c,t2=ri(3,c.x1),t1=pick([0,1,2].filter(function(x){return x<t2-1})),y1=L.b+L.a*t1,y2=L.b+L.a*t2;
  var steps=formSteps(L,'Bereken het '+(L.a>0?'stijggetal':'daalgetal')+'. Van '+it(c.v)+' = '+t1+' naar '+it(c.v)+' = '+t2+' gaat de grafiek van '+nfmt(y1)+' naar '+nfmt(y2)+'.');
  steps[2].hint='Bereken eerst hoeveel er in totaal '+(L.a>0?'bij':'af')+' komt: '+nfmt(Math.abs(y2-y1))+'. Deel dat door '+(t2-t1)+'.';
  steps=[steps[2],steps[0],steps[3]];
  return {v:c.v,label:'Stijggetal berekenen',head:'<span class="ctx">In de grafiek is '+it(c.v)+' '+c.var+'. Je kunt het stijg- of daalgetal niet direct aflezen.</span><div class="gbox gstatic"></div>',after:lineAfter(L,[[t1,y1],[t2,y2]]),steps:steps,done:woordF(c,L.a,L.b)+'.'};
};
/* vmbo-T: y = ax + b */
function genAB(int){return tryGen(function(){var a=int?nz(-3,3):pick([-3,-2,-1.5,-1,-0.5,0.5,1,1.5,2,3]),b=ri(-5,5);return {a:a,b:b}})}
function fy(a,b){return '<i>y</i> = '+fmtSide(S2(Q(Math.round(a*2),2),Q(b)))}
G.lTeken=function(){
  var p=genAB(false), xs=[0,pick([2,4])];
  if(p.a%1!==0) xs=[0,pick([2,4,-2])];
  var f=function(x){return p.a*x+p.b}, ok=xs.every(function(x){return Math.abs(f(x))<=10});
  if(!ok) return G.lTeken();
  return {label:'Grafiek tekenen',head:'Teken de grafiek van '+fy(p.a,p.b)+'.',steps:[
    tableStep({q:'Maak een tabel met twee punten.',head:it('x'),lab:it('y'),xs:xs,f:function(x){return Q(Math.round(f(x)*2),2)},hint:'Vul de x in de formule in.'}),
    plotStep({q:'Zet de twee punten in het assenstelsel. De lijn wordt dan getekend.',gopt:{x0:-5,x1:5,y0:-10,y1:10,xs:1,ys:2,xl:'x',yl:'y'},series:[{name:fy(p.a,p.b).replace(/<[^>]+>/g,''),cls:'s1',xs:xs,f:f,a:p.a,b:p.b}]})],
    done:'Zo teken je de grafiek van '+fy(p.a,p.b)+': twee punten zijn genoeg voor een rechte lijn.'};
};
G.lPunt=function(){
  var p=genAB(true), x=nz(-20,30), y=p.a*x+p.b, on=Math.random()<.5, q=on?y:y+pick([-2,-1,1,2,3]);
  return {label:'Punt op de grafiek',head:'Ligt het punt ('+N(x)+'; '+N(q)+') op de grafiek van '+fy(p.a,p.b)+'?',steps:[
    {kind:'num',q:'Vul '+it('x')+' = '+N(x)+' in de formule in. Wat komt er uit?',pre:it('y')+' = ',ans:Q(y),hint:'Reken '+fmtSide(S2(p.a,p.b)).replace(/<[^>]+>/g,'')+' uit met x = '+N(x)+'.'},
    {kind:'mc',q:'Het punt heeft '+it('y')+' = '+N(q)+'. Ligt het punt op de grafiek?',opts:[{h:'Ja',ok:on,fb:'De uitkomst is '+N(y)+', niet '+N(q)+'.'},{h:'Nee',ok:!on,fb:'De uitkomst is precies '+N(q)+'.'}]}],
    done:on?'Het punt ligt op de grafiek, want x = '+N(x)+' geeft y = '+N(y)+'.':'Het punt ligt niet op de grafiek, want x = '+N(x)+' geeft y = '+N(y)+'.'};
};
G.lMissend=function(){
  var p=genAB(false), x=p.a%1?2*nz(-10,10):nz(-15,15), y=p.a*x+p.b, L=pick(['p','q']);
  return {label:'Ontbrekend getal',head:'Het punt A('+N(x)+'; '+it(L)+') ligt op de grafiek van '+fy(p.a,p.b)+'. Bereken '+it(L)+'.',steps:[
    {kind:'num',q:'Vul '+it('x')+' = '+N(x)+' in.',pre:it(L)+' = ',ans:Q(Math.round(y*2),2),hint:'Het punt ligt op de grafiek, dus y is de uitkomst van de formule.'}],done:it(L)+' = '+fmt(Q(Math.round(y*2),2))+'.'};
};
/* havo: richtingscoëfficiënt en formule opstellen */
G.lRc=function(){
  var p=genAB(true);
  return {label:'Grafiek',head:'<span class="ctx">Hieronder zie je een rechte lijn.</span><div class="gbox gstatic"></div>',
    after:function(){var bx=$('.som .gstatic');if(bx&&!bx.dataset.done){bx.dataset.done=1;var Gr=Graph(bx,{x0:-5,x1:5,y0:-10,y1:10,xs:1,ys:2,xl:'x',yl:'y'});Gr.line(p.a,p.b,'s1')}},
    steps:[{kind:'num',q:'Op welke hoogte snijdt de grafiek de y-as?',pre:it('b')+' = ',ans:Q(p.b),hint:'Kijk waar de lijn de verticale as raakt.'},
      {kind:'num',q:'Ga je 1 naar rechts, hoeveel ga je dan omhoog? (Omlaag is negatief.) Dat is de richtingscoëfficiënt.',pre:it('a')+' = ',ans:Q(p.a),hint:'Kies een punt op de lijn en ga 1 hokje naar rechts.'},
      {kind:'side',q:'Schrijf de formule van de lijn.',pre:it('y')+' = ',ans:S2(p.a,p.b),hint:'De vorm is y = ax + b.'}],done:fy(p.a,p.b)+'.'};
};
G.lOpstellen=function(){
  return tryGen(function(){
    var ctx=Math.random()<.5, a=ctx?pick([2,2.5,4,5,7.5,12]):nz(-4,5), b=ctx?pick([5,10,15,20,25,40]):ri(-8,8), x1=ctx?ri(1,4)*10:nz(-5,4), x2=x1+(ctx?ri(1,4)*10:ri(2,6)), y1=a*x1+b, y2=a*x2+b;
    if(y1%1||y2%1) return null;
    var Y=ctx?'K':'y', X=ctx?'q':'x', ql=ctx?'<span class="ctx">Bij de kosten K (euro) van een bestelling hoort een lineaire formule. Hierin is q het aantal pakketten. Bij '+x1+' pakketten zijn de kosten € '+y1+', bij '+x2+' pakketten € '+y2+'.</span>':
      '<span class="ctx">Een rechte lijn gaat door de punten A('+N(x1)+'; '+N(y1)+') en B('+N(x2)+'; '+N(y2)+').</span>';
    return {v:X,label:'Formule opstellen',head:ql,steps:[
      {kind:'num',q:'Bereken de richtingscoëfficiënt: hoeveel komt er bij per 1 naar rechts?',pre:it('a')+' = ',ans:Q(Math.round(a*2),2),hint:'Deel het verschil in '+Y+' ('+N(y2-y1)+') door het verschil in '+X+' ('+N(x2-x1)+').'},
      {kind:'num',q:'Bereken '+it('b')+'. Vul een punt in: '+N(y1)+' = '+fmt(Q(Math.round(a*2),2))+' · '+(x1<0?'('+N(x1)+')':N(x1))+' + '+it('b')+'.',pre:it('b')+' = ',ans:Q(b),hint:fmt(Q(Math.round(a*2),2))+' · '+N(x1)+' = '+nfmt(a*x1)+'. Wat moet je daarbij optellen om '+N(y1)+' te krijgen?'},
      {kind:'side',q:'Schrijf de formule.',pre:it(Y)+' = ',ans:S2(Q(Math.round(a*2),2),Q(b)),hint:'De vorm is '+Y+' = a'+X+' + b.'}],done:it(Y)+' = '+fmtSide(S2(Q(Math.round(a*2),2),Q(b)),X)+'.'};
  });
};
G.lEven=function(){
  var a=nz(-4,4), b1=ri(-6,6), b2; do{b2=ri(-6,6)}while(b2===b1);
  var others=[[nz(-4,4),b1],[nz(-4,4),ri(-6,6)]].filter(function(o){return o[0]!==a});
  if(others.length<2||others[0][0]===others[1][0]) return G.lEven();
  var F=[[a,b1],[a,b2],others[0],others[1]].map(function(f,i){return {a:f[0],b:f[1],i:i}});
  F.sort(function(){return Math.random()-.5});
  var lbl='ABCD', names=F.map(function(f,i){return lbl[i]+': '+fy(f.a,f.b)}), ix=F.filter(function(f){return f.i<2}).map(function(f){return F.indexOf(f)});
  var good=lbl[ix[0]]+' en '+lbl[ix[1]], opts=[{h:good,ok:true}];
  [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]].forEach(function(pq){var s=lbl[pq[0]]+' en '+lbl[pq[1]];if(s!==good&&opts.length<4)opts.push({h:s,ok:false,fb:'Evenwijdige lijnen hebben dezelfde richtingscoëfficiënt: het getal voor de x.'})});
  opts.sort(function(){return Math.random()-.5});
  return {label:'Evenwijdig',head:'<span class="ctx">'+names.join('<br>')+'</span>',steps:[{kind:'mc',q:'Van welke twee formules zijn de grafieken evenwijdig?',opts:opts}],done:good+' hebben allebei richtingscoëfficiënt '+N(a)+'.'};
};
/* Zelf tekenen gebruikt dezelfde getallen en hetzelfde niveau als begeleid tekenen. */
G.lZelf=function(){
  var p=genAB(false),gopt={x0:-5,x1:5,y0:-10,y1:10,xs:1,ys:2,xl:'x',yl:'y'},table={},xs=[];
  for(var x=-4;x<=4;x++)if(Math.abs(p.a*x+p.b)<=10)xs.push(x);
  var autoXs=[xs[0],xs[xs.length-1]],f=function(x){return add(mul(Q(Math.round(p.a*2),2),x),Q(p.b))};
  var series=[{name:fy(p.a,p.b).replace(/<[^>]+>/g,''),cls:'s1',a:p.a,b:p.b,table:table,autoPoints:autoXs.map(function(x){return [x,p.a*x+p.b]})}];
  var drawing={gopt:gopt,series:series};
  return {label:'Zelf tekenen',head:'Maak zelf een tabel en teken de grafiek van '+fy(p.a,p.b)+'.<div class="gbox draw-result" hidden></div>',drawing:drawing,after:drawResultAfter(drawing),steps:[
    ownTableStep({q:'Kies zelf twee horizontale waarden en maak de tabel.',head:it('x'),lab:it('y'),bounds:gopt,f:f,state:table,autoXs:autoXs}),
    drawLineStep({q:'Plaats je tabelpunten en teken daarna zelf de rechte lijn.',gopt:gopt,series:series,result:drawing})],done:'Je hebt zelf een tabel gemaakt, punten geplaatst en de rechte lijn getekend.'};
};
initPage({id:'pl',
 player:function(box){
   var Gr;
   if(LVL==='k'){
     Script(box,{delay:4200,setup:function(st){st.innerHTML='<div class="gbox"></div><div class="schema"><span class="sc-v">?</span> = <span class="sc-b">?</span> + <span class="sc-a">?</span><span class="sc-l">?</span></div>';
       Gr=Graph($('.gbox',st),{x0:0,x1:5,y0:0,y1:5000,xs:1,ys:1000,xl:'t (jaren)',yl:'bedrag (€)'});Gr.line(500,2000,'s1')},
      steps:[{hid:'plk-vraag',t:'Bij deze grafiek maak je een formule. In de grafiek is <i>t</i> de tijd in jaren.'},
       {hid:'plk-as',t:'Bij de verticale as staat bedrag (€). Daar begint de formule mee.',run:function(st){$('.sc-v',st).textContent='bedrag (€)';$('.sc-v',st).classList.add('on')}},
       {hid:'plk-begin',t:'Het begingetal is de hoogte bij <i>t</i> = 0: 2000.',run:function(st){Gr.dot(0,2000,'snij','2000');$('.sc-b',st).textContent='2000';$('.sc-b',st).classList.add('on')}},
       {hid:'plk-stijg',t:'De grafiek stijgt. Ga 1 jaar naar rechts: er komt 500 bij. Het stijggetal is 500.',run:function(st){Gr.stair(0,2000,1,500,'',true);Gr.stair(1,2500,1,500,'',true);$('.sc-a',st).textContent='500';$('.sc-a',st).classList.add('on')}},
       {hid:'plk-letter',t:'De letter van de horizontale as komt achter het stijggetal: bedrag (€) = 2000 + 500<i>t</i>.',run:function(st){$('.sc-l',st).innerHTML='<i>t</i>';$('.sc-l',st).classList.add('on')}}]});
   } else {
     Script(box,{delay:4200,setup:function(st){st.innerHTML='<div class="gbox"></div><div class="schema"><i>y</i> = <span class="sc-a">?</span><i>x</i> + <span class="sc-b">?</span></div>';
       Gr=Graph($('.gbox',st),{x0:-2,x1:4,y0:-2,y1:12,xs:1,ys:2,xl:'x',yl:'y'})},
      steps:[{hid:'plt-vraag',t:'De grafiek van <i>y</i> = 2<i>x</i> + 3 is een rechte lijn. Je kunt aflezen wat de getallen betekenen.'},
       {hid:'plt-b',t:'Het getal 3 is de hoogte waar de lijn de <i>y</i>-as snijdt: het punt (0; 3).',run:function(st){Gr.dot(0,3,'snij','(0; 3)');$('.sc-b',st).textContent='3';$('.sc-b',st).classList.add('on')}},
       {hid:'plt-a',t:'Ga je 1 naar rechts, dan ga je 2 omhoog. Het getal 2 heet de richtingscoëfficiënt.',run:function(st){Gr.stair(0,3,1,2,'',true);Gr.stair(1,5,1,2,'',true);Gr.stair(2,7,1,2,'',true);$('.sc-a',st).textContent='2';$('.sc-a',st).classList.add('on')}},
       {hid:'plt-lijn',t:'Trek de lijn door de punten.',run:function(){Gr.line(2,3,'s1',true,'y = 2x + 3')}},
       {hid:'plt-punt',t:'Ligt (4; 11) op de lijn? Vul <i>x</i> = 4 in: 2 · 4 + 3 = 11. Ja, het punt ligt op de lijn.',run:function(){Gr.dot(4,11,'s2','(4; 11)')}}]});
   }
 },
 vrij:function(box){
   var v={b:2,a:1};
   function st(id,l){return '<div class="stp"><span class="stp-l">'+l+'</span><button type="button" class="btn" data-s="'+id+'" data-d="-1" aria-label="'+l+' kleiner">−</button><output id="o'+id+'"></output><button type="button" class="btn" data-s="'+id+'" data-d="1" aria-label="'+l+' groter">+</button></div>'}
   var K=LVL==='k';
   box.innerHTML='<p class="intro">Verander de getallen en kijk wat er met de lijn gebeurt. Er is geen score.</p><div class="stps">'+st('b',K?'begingetal':'snijpunt met de y-as (b)')+st('a',K?'stijggetal (negatief = daalgetal)':'richtingscoëfficiënt (a)')+'</div>'+
     '<p class="math vF" aria-live="polite"></p><div class="gbox" id="vL"></div>';
   function draw(){$('#ob').textContent=nfmt(v.b);$('#oa').textContent=nfmt(v.a);
     $('.vF',box).innerHTML=K?'uitkomst = '+nfmt(v.b)+(v.a<0?' − ':' + ')+nfmt(Math.abs(v.a))+'<i>t</i>':fy(v.a,v.b);
     var Gr=Graph($('#vL'),K?{x0:0,x1:6,y0:-2,y1:20,xs:1,ys:2,xl:'t',yl:'uitkomst'}:{x0:-5,x1:5,y0:-10,y1:10,xs:1,ys:2,xl:'x',yl:'y'});
     Gr.line(v.a,v.b,'s1'); Gr.dot(0,v.b,'snij'); if(Math.abs(v.b+v.a)<=10) Gr.stair(0,v.b,1,v.a,'',false)}
   box.addEventListener('click',function(e){var b=e.target.closest('button[data-s]');if(!b)return;var k=b.dataset.s;v[k]=Math.max(k==='a'?-5:-8,Math.min(k==='a'?5:16,v[k]+ +b.dataset.d*(k==='a'?.5:1)));draw()});
   draw();
 },
 parts:[
  {id:'grafiek',title:'Formule bij een grafiek',goal:4,lv:'k',intro:'Maak de formule bij de grafiek met begingetal en stijg- of daalgetal.',make:G.lGrafiek},
  {id:'tabel',title:'Formule bij een tabel',goal:4,lv:'k',intro:'Maak de formule bij de tabel.',make:G.lTabel},
  {id:'stijg',title:'Stijggetal berekenen',goal:3,lv:'k',intro:'Bereken het stijg- of daalgetal uit twee punten en maak de formule.',make:G.lStijg},
  {id:'teken',title:'Grafiek tekenen',goal:3,lv:'th',intro:'Teken de grafiek van een lineaire formule met een tabel van twee punten.',make:G.lTeken},
  {id:'zelf',title:'Zelf tekenen',goal:3,lv:'th',intro:'Kies zelf tabelwaarden. Plaats je punten en teken de rechte lijn. Controleer elke stap.',make:G.lZelf},
  {id:'punt',title:'Ligt het punt erop?',goal:4,lv:'th',intro:'Controleer met een berekening of een punt op de grafiek ligt.',make:G.lPunt},
  {id:'missend',title:'Ontbrekend getal',goal:3,lv:'th',intro:'Het punt ligt op de grafiek. Bereken het ontbrekende getal.',make:G.lMissend},
  {id:'rc',title:'Richtingscoëfficiënt',goal:3,lv:'h',intro:'Lees het snijpunt met de y-as en de richtingscoëfficiënt af.',make:G.lRc},
  {id:'opstellen',title:'Formule opstellen',goal:3,lv:'h',intro:'Stel de formule op van een lijn door twee punten.',make:G.lOpstellen},
  {id:'even',title:'Evenwijdig',goal:3,lv:'h',intro:'Welke grafieken lopen evenwijdig?',make:G.lEven}]});
