/* ================= 6 · hoeken in vierhoeken en veelhoeken ================= */
function quadAng(a,b,c,d,w,p){w=w||5;p=p||rf(2.6,3.4);var A=P(0,0),B=P(w,0),D=vmul(dv(a),p),C=interLines(B,dv(180-b),D,dv(a+180+d));
  if(!C)return null;var ps=[A,B,C,D],an=polyAngles(ps);if(!isConvex(ps))return null;
  if(Math.abs(an[2]-c)>0.5||dist(B,C)<1.5||dist(C,D)<1.5||C.y>4.6)return null;return ps}
function randQuad(){return tryGen(function(){var a,b,c;if(LVL==='k'){a=ri(11,27)*5;b=ri(11,27)*5;c=ri(11,27)*5}else{a=ri(55,135);b=ri(55,135);c=ri(55,135)}
  var d=360-a-b-c;if(d<55||d>135)return null;var ps=quadAng(a,b,c,d);return ps?{v:[a,b,c,d],ps:ps}:null})}
function quadFig(ps,L,labels,o){o=o||{};var fr=frameFor(ps,1.1),n=ps.length;
  return figHTML(fr,function(F){F.poly(ps,'s1');if(o.marks)F.marks(ps,analyse(ps,{ta:0.8,tl:0.01}),{right:false,par:o.par!==false});
    labels.forEach(function(t,i){if(t===null)return;if(t==='R')F.rightMark(ps[i],ps[(i+n-1)%n],ps[(i+1)%n]);else F.arc(ps[i],ps[(i+n-1)%n],ps[(i+1)%n],t,t==='?'?'ask':'',n>6?20:26)});
    if(o.diag)for(var i=2;i<n-1;i++)F.seg(ps[0],ps[i],'help');
    L.split('').forEach(function(l,i){F.label(ps,i,l)})},{w:o.w||360,title:o.title||'Vierhoek '+L});}
var P6={};
P6.som=function(){
  var q=randQuad(),L=pick(['ABCD','KLMN','PQRS']),m=ri(0,3),ps=place(q.ps,{rot:rf(-15,15)}),g=q.v.filter(function(v,i){return i!==m});
  return {label:'Vierhoek',head:quadFig(ps,L,q.v.map(function(v,i){return i===m?'?':deg(v)})),steps:[numStep('Bereken '+hoek(L[m])+'.',q.v[m],{pre:hoek(L[m])+' = ',
    hint:'De vier hoeken van een vierhoek zijn samen 360°. Reken 360 − '+g.join(' − ')+'.',fb:function(n){var v=num(n);if(v===180-g[0]-g[1]-g[2]||v===q.v[m]-180)return 'Bij een vierhoek zijn de hoeken samen 360°, niet 180°.';return null}})],
    done:L.split('').map(hoek).join(' + ')+' = '+q.v.join(' + ')+' = 360°.'};
};
P6.eig=function(){
  var t=pick(['par','ruit','vlieger','gbt','rht']),L='ABCD',ps,lab,steps=[],name;
  if(t==='par'||t==='ruit'){name=t==='par'?'parallellogram':'ruit';var a=LVL==='k'?pick([50,55,60,65,70,75,80,100,105,110,115,120,125]):pick([ri(48,84),ri(96,132)]);
    var s1=t==='ruit'?3:4.2,s2=3;ps=[P(0,0),P(s1,0),vadd(P(s1,0),vmul(dv(a),s2)),vmul(dv(a),s2)];lab=[deg(a),'?','?','?'];
    steps=[numStep('Bereken '+hoek('C')+'.',a,{pre:hoek('C')+' = ',hint:'In een '+name+' zijn de overstaande hoeken even groot.'}),
      numStep('Bereken '+hoek('B')+'.',180-a,{pre:hoek('B')+' = ',hint:hoek('B')+' en '+hoek('D')+' zijn samen 360 − '+a+' − '+a+' = '+(360-2*a)+'°. Ze zijn even groot, dus deel door 2.'}),
      numStep('Bereken '+hoek('D')+'.',180-a,{pre:hoek('D')+' = ',hint:hoek('D')+' ligt tegenover '+hoek('B')+'.'})];}
  else if(t==='vlieger'){name='vlieger';var g=tryGen(function(){var a=LVL==='k'?ri(10,22)*5:ri(50,110),b=LVL==='k'?ri(14,24)*5:ri(70,120),c=360-a-2*b;if(c<40||c>130)return null;
      var A=P(0,0),C0=P(6,0),Bp=interLines(A,dv(-a/2),C0,dv(180+c/2));if(!Bp||Bp.x<=0.4||Bp.x>=5.6)return null;return [a,b,c,Bp]});
    var a2=g[0],b2=g[1],c2=g[2],B=g[3];ps=[P(0,0),B,P(6,0),P(B.x,-B.y)];lab=[deg(a2),deg(b2),'?','?'];
    steps=[numStep('Bereken '+hoek('D')+'.',b2,{pre:hoek('D')+' = ',hint:'Diagonaal AC is de symmetrieas. '+hoek('D')+' is het spiegelbeeld van '+hoek('B')+'.'}),
      numStep('Bereken '+hoek('C')+'.',c2,{pre:hoek('C')+' = ',hint:'Alle hoeken samen zijn 360°. Reken 360 − '+a2+' − '+b2+' − '+b2+'.'})];}
  else if(t==='gbt'){name='gelijkbenig trapezium';var a3=LVL==='k'?ri(10,16)*5:ri(48,80),h=rf(2,2.6),dx=h/Math.tan(a3*Math.PI/180);ps=[P(0,0),P(5.4,0),P(5.4-dx,h),P(dx,h)];lab=[deg(a3),'?','?','?'];
    steps=[numStep('Bereken '+hoek('B')+'.',a3,{pre:hoek('B')+' = ',hint:'Een gelijkbenig trapezium is symmetrisch. '+hoek('B')+' is het spiegelbeeld van '+hoek('A')+'.'}),
      numStep('Bereken '+hoek('C')+'.',180-a3,{pre:hoek('C')+' = ',hint:hoek('C')+' en '+hoek('D')+' zijn samen 360 − '+a3+' − '+a3+' = '+(360-2*a3)+'°. Deel door 2.'})];}
  else {name='rechthoekig trapezium';var b4=LVL==='k'?ri(10,16)*5:ri(48,80),h4=rf(2,2.6),w=5.4;ps=[P(0,0),P(w,0),P(w-h4/Math.tan(b4*Math.PI/180),h4),P(0,h4)];lab=['R',deg(b4),'?','R'];
    steps=[numStep('Bereken '+hoek('C')+'.',180-b4,{pre:hoek('C')+' = ',hint:hoek('A')+' en '+hoek('D')+' zijn allebei 90°. Dan blijft er 360 − 90 − 90 = 180° over voor '+hoek('B')+' en '+hoek('C')+'.'})];}
  ps=place(ps,{rot:rf(-12,12)});
  return {label:cap(name),head:quadFig(ps,L,lab,{marks:true,par:t!=='ruit'}),steps:steps,done:'Gebruik altijd eerst de eigenschappen van de figuur. Daarna de hoekensom van 360°.'};
};
P6.veel=function(){
  var reg=LVL==='t'&&Math.random()<0.4, n=reg?pick([5,6,8]):(LVL==='k'?pick([5,6]):pick([5,6,7,8])), L='ABCDEFGH'.slice(0,n), ps=[];
  for(var i=0;i<n;i++){var w=(i+(reg?0:rf(-0.18,0.18)))/n*2*Math.PI-Math.PI/2-Math.PI/n,r=reg?2.4:2.4*rf(0.85,1.1);ps.push(P(r*Math.cos(w),r*Math.sin(w)))}
  var tot=(n-2)*180, an=roundSum(polyAngles(ps),tot), m=ri(1,n-1), steps=[];
  steps.push(numStep('Teken in gedachten alle diagonalen vanuit A. In hoeveel driehoeken is de '+VEEL[n-5]+' dan verdeeld?',n-2,{post:'',hint:'Tel de driehoeken in de figuur. Je ziet ze aan de stippellijnen.'}));
  steps.push(numStep('Hoeveel graden zijn alle hoeken van de '+VEEL[n-5]+' samen?',tot,{hint:'Elke driehoek heeft een hoekensom van 180°. Reken '+(n-2)+' × 180.'}));
  if(reg) steps.push(numStep('Alle hoeken zijn even groot. Hoe groot is één hoek?',tot/n,{hint:'Deel '+tot+'° door '+n+'.'}));
  else steps.push(numStep('Bereken '+hoek(L[m])+'.',an[m],{pre:hoek(L[m])+' = ',hint:'Trek de andere hoeken af van '+tot+'°.'}));
  var lab=reg?ps.map(function(){return null}):an.map(function(v,i){return i===m?'?':deg(v)});
  return {label:reg?'Regelmatige '+VEEL[n-5]:cap(VEEL[n-5]),head:quadFig(ps,L,lab,{diag:true,w:n>6?400:360,title:VEEL[n-5]}),steps:steps,done:'Een '+VEEL[n-5]+' bestaat uit '+(n-2)+' driehoeken: '+(n-2)+' × 180 = '+tot+'°.'};
};
function vierScript(box){
  var F,ps=[P(0.5,0.5),P(6,0.2),P(5.2,3.6),P(1.2,3)],L='ABCD',an=roundSum(polyAngles(ps),360);
  function base(){F.clear();F.poly(ps,'s1');L.split('').forEach(function(l,i){F.label(ps,i,l)})}
  Script(box,{delay:3800,setup:function(st){st.innerHTML='<div class="fgbox"></div>';F=Fig($('.fgbox',st),{x0:-0.5,x1:7,y0:-0.6,y1:4.6,maxW:520,title:'Vierhoek verdeeld in twee driehoeken'});base();
      ps.forEach(function(p,i){F.arc(p,ps[(i+3)%4],ps[(i+1)%4],deg(an[i]))})},
    steps:[{id:'vf-vier-vraag',t:'Hoeveel graden zijn de vier hoeken van een vierhoek samen?'},
      {id:'vf-vier-diagonaal',t:'Trek diagonaal AC. Nu heb je twee driehoeken.',run:function(){base();F.poly([ps[0],ps[1],ps[2]],'tri1');F.poly([ps[0],ps[2],ps[3]],'tri2');F.seg(ps[0],ps[2],'help');L.split('').forEach(function(l,i){F.label(ps,i,l)})}},
      {id:'vf-vier-180',t:'De hoeken van elke driehoek zijn samen 180°.',run:function(){var c1=centroid([ps[0],ps[1],ps[2]]),c2=centroid([ps[0],ps[2],ps[3]]);F.text(c1,'180°','fname',0,6);F.text(c2,'180°','fname',0,6)}},
      {id:'vf-vier-samen',t:'Samen vormen de hoeken van de twee driehoeken precies de hoeken van de vierhoek. Dus: 180 + 180 = <b>360°</b>.',run:function(){ps.forEach(function(p,i){F.arc(p,ps[(i+3)%4],ps[(i+1)%4],deg(an[i]))});var t=F.el('text',{x:F.W/2,y:22,'class':'fname'},F.T);t.textContent=an.join('° + ')+'° = 360°'}},
      {id:'vf-vier-veelhoek',t:'Bij een vijfhoek passen er drie driehoeken in: 3 × 180 = 540°. Bij een zeshoek vier: 4 × 180 = 720°.',run:function(){F.clear();var q=[];for(var i=0;i<5;i++){var w=i/5*2*Math.PI-Math.PI/2-Math.PI/5;q.push(P(3.2+2.1*Math.cos(w),2+2.1*Math.sin(w)))}
        F.poly(q,'s1');F.poly([q[0],q[1],q[2]],'tri1');F.poly([q[0],q[2],q[3]],'tri2');F.poly([q[0],q[3],q[4]],'tri1');F.seg(q[0],q[2],'help');F.seg(q[0],q[3],'help');'ABCDE'.split('').forEach(function(l,i){F.label(q,i,l)});
        var t=F.el('text',{x:F.W/2,y:22,'class':'fname'},F.T);t.textContent='3 × 180° = 540°'}}]});
}

/* ================= 8 · hoeken bij snijdende en evenwijdige lijnen =================
   Bij elk snijpunt liggen vier hoeken: 1 rechtsboven, 2 linksboven, 3 linksonder, 4 rechtsonder. Hoek 1 en 3 zijn h, hoek 2 en 4 zijn 180 − h. */
var SUB='₁₂₃₄', P8={};
function hNaam(L,i){return hoek(L)+SUB[i]}
function hMaat(h,i){return i%2?180-h:h}
function hRand(h,i){return [[0,h],[h,180],[180,180+h],[180+h,360]][i]}
function lijnHoek(){return LVL==='k'?pick([50,55,60,65,70,75,105,110,115,120,125,130]):pick([ri(48,77),ri(103,132)])}
/* figuur: één snijpunt (n=1) of twee evenwijdige lijnen met een snijlijn (n=2). labs: [[letter, hoeknummer, tekst, klasse]] */
function lijnFig(h,n,labs,o){
  o=o||{}; var w=rf(-14,14), g=1.5, d=dv(h), t=g/d.y, S={A:n===1?P(0,0):vmul(d,t),B:vmul(d,-t)};
  function r(p){return rot(p,w)}
  return figHTML({x0:-3.4,x1:3.4,y0:n===1?-2.1:-3.3,y1:n===1?2.1:3.3},function(F){
    (n===1?['A']:['A','B']).forEach(function(l){var c=S[l];F.seg(r(vadd(c,P(-9,0))),r(vadd(c,P(9,0))),'side');if(n===2){var q=c.x>0?-2.6:2.2;F.parArrow(r(P(q,c.y)),r(P(q+0.4,c.y)),1)}});
    F.seg(r(vmul(d,-9)),r(vmul(d,9)),'side');
    labs.forEach(function(q){var c=S[q[0]],a=hRand(h,q[1]);F.arc(r(c),r(vadd(c,dv(a[0]))),r(vadd(c,dv(a[1]))),q[2],q[3]||'')});
  },{w:o.w||360,title:o.title||(n===1?'Twee lijnen snijden elkaar':'Twee evenwijdige lijnen en een snijlijn')});
}
function foutSom(ans,tekst){return function(n){var v=num(n);return v===180-ans?tekst:v>=180?'Een hoek tussen twee lijnen is hier kleiner dan 180°.':null}}
P8.kruis=function(){
  var h=lijnHoek(), g=ri(0,3), v=hMaat(h,g), o=(g+2)%4, b=[(g+1)%4,(g+3)%4], x=b[ri(0,1)], y=(x+2)%4;
  return {label:'Snijdende lijnen',head:lijnFig(h,1,[0,1,2,3].map(function(i){return i===g?['A',i,deg(v)]:['A',i,'A'+SUB[i],'ask']})),steps:[
    numStep('Bereken '+hNaam('A',x)+'.',180-v,{pre:hNaam('A',x)+' = ',hint:hNaam('A',x)+' en de hoek van '+v+'° liggen naast elkaar op een rechte lijn. Samen zijn ze 180°. Reken 180 − '+v+'.',fb:foutSom(180-v,'Deze hoek ligt naast de hoek van '+v+'°, niet ertegenover. Samen zijn ze 180°.')}),
    numStep('Bereken '+hNaam('A',o)+'.',v,{pre:hNaam('A',o)+' = ',hint:hNaam('A',o)+' ligt recht tegenover de hoek van '+v+'°. Overstaande hoeken zijn even groot.',fb:foutSom(v,'Deze hoek ligt tegenover de hoek van '+v+'°, niet ernaast.')}),
    numStep('Bereken '+hNaam('A',y)+'.',180-v,{pre:hNaam('A',y)+' = ',hint:hNaam('A',y)+' ligt tegenover '+hNaam('A',x)+'.',fb:foutSom(180-v,'Welke hoek ligt recht tegenover '+hNaam('A',y)+'?')})],
    done:'Controle: '+v+' + '+(180-v)+' + '+v+' + '+(180-v)+' = 360°. Dat is een hele draai.'};
};
var SOORT=['overstaande hoeken','F-hoeken','Z-hoeken','samen een gestrekte hoek'],
  SOORTFB=['Overstaande hoeken liggen tegenover elkaar bij hetzelfde snijpunt.','F-hoeken liggen op dezelfde plek, elk bij een ander snijpunt.','Z-hoeken liggen tussen de evenwijdige lijnen, elk aan een andere kant van de snijlijn.','Samen een gestrekte hoek? Dan liggen ze naast elkaar bij hetzelfde snijpunt.'];
P8.herken=function(){
  var h=lijnHoek(), s=ri(0,3), i=ri(0,3), L=pick(['A','B']), a, b;
  if(s===0){a=[L,i];b=[L,(i+2)%4]} else if(s===1){a=['A',i];b=['B',i]} else if(s===2){i=ri(2,3);a=['A',i];b=['B',i-2]} else {a=[L,i];b=[L,(i+1)%4]}
  var na=hNaam(a[0],a[1]), nb=hNaam(b[0],b[1]), v=hMaat(h,a[1]), w=hMaat(h,b[1]);
  return {label:'Welke hoeken?',head:lijnFig(h,2,[[a[0],a[1],a[0]+SUB[a[1]],'ask'],[b[0],b[1],b[0]+SUB[b[1]],'ask']]),steps:[
    {kind:'mc',q:'Wat zijn '+na+' en '+nb+'?',hint:'Liggen ze bij hetzelfde snijpunt? Dan is het overstaand of gestrekt. Anders zijn het F-hoeken of Z-hoeken.',opts:SOORT.map(function(t,k){return {h:t,ok:k===s,fb:SOORTFB[k]+' Klopt dat hier?'}})},
    numStep(na+' = '+v+'°. Hoe groot is '+nb+'?',w,{pre:nb+' = ',hint:s===3?'Samen zijn ze 180°. Reken 180 − '+v+'.':cap(SOORT[s])+' zijn even groot'+(s?', als de lijnen evenwijdig zijn.':'.'),fb:foutSom(w,s===3?'Deze hoeken zijn niet even groot. Samen zijn ze 180°.':'Deze hoeken zijn even groot. Je hoeft niet te rekenen.')})],
    done:na+' en '+nb+' zijn '+SOORT[s]+(s===3?': '+v+' + '+w+' = 180°.':'. Ze zijn allebei '+v+'°.')};
};
P8.fz=function(){
  var h=lijnHoek(), z=Math.random()<0.5, van=pick(['A','B']), naar=van==='A'?'B':'A', i=z?(van==='A'?ri(2,3):ri(0,1)):ri(0,3), j=z?(i+2)%4:i, v=hMaat(h,i), k=(j+pick([1,3]))%4, w=180-v;
  var n1=hNaam(naar,j), n2=hNaam(naar,k), r=z?'Z-hoeken':'F-hoeken';
  return {label:'Evenwijdige lijnen',head:lijnFig(h,2,[[van,i,deg(v)],[naar,j,naar+SUB[j],'ask'],[naar,k,naar+SUB[k],'ask']]),steps:[
    numStep('De twee lijnen met een pijltje zijn evenwijdig. Bereken '+n1+'.',v,{pre:n1+' = ',hint:'De hoek van '+v+'° en '+n1+' zijn '+r+'. '+r+' zijn even groot.',fb:foutSom(v,'Kijk of '+n1+' scherp of stomp is. Zoek dan de '+(z?'Z':'F')+' in de tekening.')}),
    numStep('Bereken '+n2+'.',w,{pre:n2+' = ',hint:n2+' ligt naast '+n1+' op een rechte lijn. Reken 180 − '+v+'.',fb:foutSom(w,n1+' en '+n2+' zijn niet even groot. Samen zijn ze 180°.')})],
    done:n1+' = '+v+'° ('+r+') en '+n2+' = 180 − '+v+' = '+w+'° (gestrekte hoek).'};
};
P8.combi=function(){
  var g=tryGen(function(){var a=LVL==='k'?ri(8,15)*5:ri(40,76),b=LVL==='k'?ri(8,15)*5:ri(40,76),c=180-a-b;return c>=40&&c<=95&&a!==b?[a,b,c]:null}), a=g[0], b=g[1], c=g[2];
  var ps=triAngles(a,b,6), w=rf(-10,10), m=centroid(ps), A=ps[0], B=ps[1], C=ps[2];
  function r(p){return rot(p,w,m)}
  function maak(pts,fn,t){return figHTML(frameFor(pts.map(r),0.9),fn,{w:400,title:t})}
  var soort=pick(['top','dwars','zandloper']);
  if(soort==='top'){var l=vadd(C,P(-3.2,0)),q=vadd(C,P(3.2,0));
    return {label:'Driehoek en lijn',head:maak([A,B,vadd(C,P(-2.8,0)),vadd(C,P(2.8,0))],function(F){var T=[A,B,C].map(r);F.poly(T,'s1');F.seg(r(l),r(q),'side');F.parArrow(r(vadd(C,P(1.7,0))),r(vadd(C,P(2.5,0))),1);F.parArrow(T[0],T[1],1);
        F.arc(T[0],T[1],T[2],deg(a));F.arc(T[1],T[2],T[0],'B','ask');F.arc(T[2],r(l),T[0],'C₁','ask');F.arc(T[2],T[0],T[1],'C₂','ask',34);F.arc(T[2],T[1],r(q),deg(b));F.label(T,0,'A')},'Driehoek ABC met een lijn door C, evenwijdig aan AB'),
      steps:[numStep('De lijn door C is evenwijdig aan AB. Bereken '+hoek('C')+'₁.',a,{pre:hoek('C')+'₁ = ',hint:hoek('C')+'₁ en '+hoek('A')+' zijn Z-hoeken. Ze zijn even groot.'}),
        numStep('Bereken '+hoek('C')+'₂.',c,{pre:hoek('C')+'₂ = ',hint:'De drie hoeken bij C vormen samen een gestrekte hoek. Reken 180 − '+a+' − '+b+'.',fb:function(n){return num(n)===180-a?'Er liggen drie hoeken bij C. Haal ook de hoek van '+b+'° eraf.':null}}),
        numStep('Bereken '+hoek('B')+'.',b,{pre:hoek('B')+' = ',hint:'Zoek de Z. Of gebruik de hoekensom: 180 − '+a+' − '+c+'.'})],
      done:'Controle met de hoekensom: '+a+' + '+b+' + '+c+' = 180°.'};}
  if(soort==='dwars'){var D=vadd(C,vmul(vsub(A,C),0.52)),E=vadd(C,vmul(vsub(B,C),0.52));
    return {label:'Lijn door een driehoek',head:maak([A,B,C],function(F){var T=[A,B,C].map(r),d=r(D),e=r(E);F.poly(T,'s1');F.seg(d,e,'side');F.parArrow(d,e,1);F.parArrow(T[0],T[1],1);
        F.arc(T[0],T[1],T[2],deg(a));F.arc(T[1],T[2],T[0],deg(b));F.arc(T[2],T[0],T[1],'C','ask');F.arc(d,e,T[2],'D₁','ask',22);F.arc(d,T[0],e,'D₂','ask',22);
        F.label(T,0,'A');F.label(T,1,'B')},'Driehoek ABC met lijnstuk DE, evenwijdig aan AB'),
      steps:[numStep('DE is evenwijdig aan AB. Bereken '+hoek('D')+'₁.',a,{pre:hoek('D')+'₁ = ',hint:hoek('D')+'₁ en '+hoek('A')+' zijn F-hoeken. Ze zijn even groot.',fb:foutSom(a,'Dat is '+hoek('D')+'₂. '+hoek('D')+'₁ ligt boven lijn DE.')}),
        numStep('Bereken '+hoek('D')+'₂.',180-a,{pre:hoek('D')+'₂ = ',hint:hoek('D')+'₁ en '+hoek('D')+'₂ zijn samen een gestrekte hoek. Reken 180 − '+a+'.'}),
        numStep('Bereken '+hoek('C')+'.',c,{pre:hoek('C')+' = ',hint:'Gebruik de hoekensom van driehoek ABC. Reken 180 − '+a+' − '+b+'.'})],
      done:hoek('D')+'₁ = '+a+'°, '+hoek('D')+'₂ = '+(180-a)+'° en '+hoek('C')+' = '+c+'°.'};}
  var k=0.72, D2=vadd(C,vmul(vsub(C,A),k)), E2=vadd(C,vmul(vsub(C,B),k)); m=C;
  return {label:'Zandloper',head:maak([A,B,D2,E2],function(F){var T=[A,B,C].map(r),d=r(D2),e=r(E2);F.poly(T,'s1');F.poly([T[2],d,e],'s1');F.parArrow(T[0],T[1],1);F.parArrow(e,d,1);
      F.arc(T[0],T[1],T[2],deg(a));F.arc(T[1],T[2],T[0],'B','ask');F.arc(T[2],T[0],T[1],'S₁','ask');F.arc(T[2],d,e,deg(c));F.arc(d,e,T[2],'D','ask');F.label(T,0,'A');F.label([T[2],d,e],2,'E')},'Twee driehoeken met evenwijdige zijden AB en ED'),
    steps:[numStep('AB en ED zijn evenwijdig. Bereken '+hoek('S')+'₁.',c,{pre:hoek('S')+'₁ = ',hint:hoek('S')+'₁ ligt tegenover de hoek van '+c+'°. Overstaande hoeken zijn even groot.'}),
      numStep('Bereken '+hoek('D')+'.',a,{pre:hoek('D')+' = ',hint:hoek('D')+' en '+hoek('A')+' zijn Z-hoeken. De snijlijn is AD.'}),
      numStep('Bereken '+hoek('B')+'.',b,{pre:hoek('B')+' = ',hint:'Gebruik de hoekensom van driehoek ABS. Reken 180 − '+a+' − '+c+'.'})],
    done:'Je gebruikte overstaande hoeken, Z-hoeken en de hoekensom: '+a+' + '+b+' + '+c+' = 180°.'};
};
/* gevulde hoek met tekst */
function hoekVlak(F,c,a0,a1,cls,txt,r){var pts=[c],r0=r||0.75;for(var k=0;k<=20;k++)pts.push(vadd(c,vmul(dv(a0+(a1-a0)*k/20),r0)));F.poly(pts,cls);
  if(txt)F.text(vadd(c,vmul(dv((a0+a1)/2),r0+0.42)),txt,'fl',0,6)}
function lijnScript(box){
  var F,h=65,d=dv(h),t=1.5/d.y,A=vmul(d,t),B=vmul(d,-t);
  function lijnen(n){F.clear();F.seg(P(-9,A.y),P(9,A.y),'side');F.seg(vmul(d,-9),vmul(d,9),'side');if(n>1){F.seg(P(-9,B.y),P(9,B.y),'side');F.parArrow(P(2.4,A.y),P(2.8,A.y),1);F.parArrow(P(2.4,B.y),P(2.8,B.y),1)}}
  function vlak(c,i,cls){var g=hRand(h,i);hoekVlak(F,c,g[0],g[1],cls,deg(hMaat(h,i)))}
  function kop(s){var x=F.el('text',{x:F.W*0.27,y:20,'class':'fname'},F.T);x.textContent=s}
  Script(box,{delay:4200,setup:function(st){st.innerHTML='<div class="fgbox"></div>';F=Fig($('.fgbox',st),{x0:-3.6,x1:3.6,y0:-3.1,y1:3.3,maxW:460,title:'Hoeken bij snijdende en evenwijdige lijnen'});lijnen(1);vlak(A,0,'tri1')},
    steps:[{id:'vf-snij-start',t:'Twee lijnen snijden elkaar. Er ontstaan vier hoeken. Eén hoek is 65°.'},
      {id:'vf-snij-gestrekt',t:'De hoek ernaast ligt op dezelfde rechte lijn. Samen zijn ze een <b>gestrekte hoek</b> van 180°. Dus 180 − 65 = 115°.',run:function(){lijnen(1);vlak(A,0,'tri1');vlak(A,1,'tri2');kop('65° + 115° = 180°')}},
      {id:'vf-snij-overstaand',t:'De hoeken tegenover elkaar heten <b>overstaande hoeken</b>. Ze zijn even groot.',run:function(){lijnen(1);vlak(A,0,'tri1');vlak(A,2,'tri1');kop('overstaande hoeken')}},
      {id:'vf-snij-f',t:'Trek een tweede lijn, evenwijdig aan de eerste. Dezelfde hoek zit op dezelfde plek bij het andere snijpunt. Dit zijn <b>F-hoeken</b>. Ze zijn even groot.',run:function(){lijnen(2);F.seg(A,vadd(B,vmul(d,-1.2)),'ltr');F.seg(A,vadd(A,P(2,0)),'ltr');F.seg(B,vadd(B,P(2,0)),'ltr');vlak(A,3,'tri1');vlak(B,3,'tri1');kop('F-hoeken')}},
      {id:'vf-snij-z',t:'Deze twee hoeken liggen in de knikken van een Z. Dit zijn <b>Z-hoeken</b>. Ze zijn ook even groot.',run:function(){lijnen(2);F.seg(A,B,'ltr');F.seg(A,vadd(A,P(-2,0)),'ltr');F.seg(B,vadd(B,P(2,0)),'ltr');vlak(A,2,'tri1');vlak(B,0,'tri1');kop('Z-hoeken')}},
      {id:'vf-snij-combi',t:'Combineer de regels. De lijn door C is evenwijdig aan AB. Met twee keer Z-hoeken komen ∠A en ∠B bij C te liggen. Samen met ∠C vormen ze een gestrekte hoek: 60 + 50 + 70 = <b>180°</b>.',run:function(){
        F.clear();var p=triAngles(60,50,5.4),m=P((p[0].x+p[1].x)/2,p[2].y/2);p=p.map(function(q){return vsub(q,m)});F.poly(p,'s1');var C=p[2];F.seg(P(-9,C.y),P(9,C.y),'side');F.parArrow(P(2.5,C.y),P(2.9,C.y),1);F.parArrow(p[0],p[1],1);
        hoekVlak(F,p[0],0,60,'tri1','60°');hoekVlak(F,p[1],130,180,'tri2','50°');hoekVlak(F,C,180,240,'tri1','60°');hoekVlak(F,C,310,360,'tri2','50°');F.text(C,'70°','fl',4,46);
        F.label(p,0,'A');F.label(p,1,'B');F.text(C,'C','fl',0,-10);kop('60° + 70° + 50° = 180°')}}]});
}
/* Vrij proberen: draai de snijlijn en één van de twee lijnen */
function lijnVrij(box){
  var KEUS=[['overstaand','Overstaande hoeken'],['gestrekt','Gestrekte hoek'],['f','F-hoeken'],['z','Z-hoeken']], k='f', i=0;
  box.innerHTML='<p class="intro">Draai de snijlijn. Draai daarna de onderste lijn. Welke hoeken blijven even groot?</p>'+
    '<div class="dpick" role="group" aria-label="Welke hoeken">'+KEUS.map(function(q){return '<button type="button" data-k="'+q[0]+'" aria-pressed="false">'+q[1]+'</button>'}).join('')+'</div>'+
    '<div class="sv"><div class="svf"></div><div class="svi" aria-live="polite"></div></div>'+
    '<div class="lv-rg"><label for="lvh">Hoek van de snijlijn: <output id="lvho"></output></label><input id="lvh" type="range" min="40" max="140" step="1" value="65">'+
    '<label for="lvd">Onderste lijn draaien: <output id="lvdo"></output></label><input id="lvd" type="range" min="-20" max="20" step="1" value="0"></div>'+
    '<div class="bar"><button type="button" class="btn lv-ander">Ander paar hoeken</button><button type="button" class="btn lv-par">Maak evenwijdig</button></div>';
  var F=Fig($('.svf',box),{x0:-3.6,x1:3.6,y0:-3.2,y1:3.2,maxW:480,title:'Twee lijnen met een snijlijn. De hoeken staan in de tekst ernaast.'});
  function draw(){
    var h=+$('#lvh',box).value, q=+$('#lvd',box).value, d=dv(h), t=1.4/d.y, S={A:vmul(d,t),B:vmul(d,-t)}, e=dv(q);
    $('#lvho',box).textContent=h+'°'; $('#lvdo',box).textContent=(q<0?'−':'')+Math.abs(q)+'°';
    $$('.dpick button',box).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});
    /* paar: [letter, hoeknummer] */
    var a,b; if(k==='overstaand'){a=['A',i];b=['A',(i+2)%4]} else if(k==='gestrekt'){a=['A',i];b=['A',(i+1)%4]} else if(k==='f'){a=['A',i];b=['B',i]} else {a=['A',2+i%2];b=['B',i%2]}
    function rand(l,j){if(l==='A')return hRand(h,j);return [[q,h],[h,180+q],[180+q,180+h],[180+h,360+q]][j]}
    F.clear();F.seg(P(-9,S.A.y),P(9,S.A.y),'side');F.seg(vsub(S.B,vmul(e,9)),vadd(S.B,vmul(e,9)),'side');F.seg(vmul(d,-9),vmul(d,9),'side');
    if(!q){[S.A,S.B].forEach(function(c){F.parArrow(P(-3,c.y),P(-2.6,c.y),1)})}
    var m=[a,b].map(function(z,n){var g=rand(z[0],z[1]);hoekVlak(F,S[z[0]],g[0],g[1],k==='gestrekt'&&n?'tri2':'tri1',z[0]+SUB[z[1]]);return g[1]-g[0]});
    var na=hNaam(a[0],a[1]),nb=hNaam(b[0],b[1]),gelijk=m[0]===m[1],naam=KEUS.filter(function(x){return x[0]===k})[0][1];
    var zin=k==='overstaand'?'Overstaande hoeken zijn altijd even groot.':k==='gestrekt'?'Samen zijn ze altijd 180°.':!q?'De lijnen zijn evenwijdig. '+naam+' zijn dan even groot.':'De lijnen zijn <b>niet</b> evenwijdig. Nu zijn deze hoeken niet even groot.';
    $('.svi',box).innerHTML='<p class="svn"><b>'+naam+'</b></p><ul><li class="math">'+na+' = '+m[0]+'°</li><li class="math">'+nb+' = '+m[1]+'°</li>'+(k==='gestrekt'?'<li class="math">'+m[0]+' + '+m[1]+' = 180°</li>':'<li>'+(gelijk?'even groot':'niet even groot')+'</li>')+'</ul><p>'+zin+'</p>';
  }
  $('.dpick',box).onclick=function(e){var b=e.target.closest('button');if(b){k=b.dataset.k;i=0;draw()}};
  $('.lv-rg',box).addEventListener('input',draw);
  $('.lv-ander',box).onclick=function(){i=(i+1)%4;draw()};
  $('.lv-par',box).onclick=function(){$('#lvd',box).value=0;draw()};
  draw();
}

/* ================= 7 · alles door elkaar ================= */
var POOL=[[P1.tekens,'Namen'],[P1.drie,'Namen'],[P1.vier,'Namen'],[P1.raadsel,'Namen'],[P2.som,'Hoeken in driehoeken'],[P2.bijz,'Hoeken in driehoeken'],[P2.gestrekt,'Hoeken in driehoeken'],[P2.lijnen,'Hoeken in driehoeken'],
  [P3.schets,'Driehoeken tekenen'],[P4.eig,'Parallellogram en ruit'],[P4.punt,'Parallellogram en ruit'],[P5.eig,'Vlieger en trapezium'],[P5.welke,'Vlieger en trapezium'],[P5.trap,'Vlieger en trapezium'],
  [P6.som,'Hoeken in vierhoeken'],[P6.eig,'Hoeken in vierhoeken'],[P6.veel,'Hoeken in vierhoeken'],
  [P8.kruis,'Hoeken bij lijnen'],[P8.fz,'Hoeken bij lijnen'],[P8.combi,'Hoeken bij lijnen']];
function mixMake(){var p=pick(POOL.filter(function(q){return LVL==='t'||q[0]!==P2.lijnen})),r=p[0]();r.tag=p[1];return r}
function tekenMix(){var f=pick([P3.hzh,P3.zhz,P3.zzz,P4.maten]);return f()}
function welkeScript(box){
  var F,EX=[['ruit',[[0,0],[3,0],[4.6,2.6],[1.6,2.6]]],['gelijkbenig trapezium',[[0,0],[5,0],[3.8,2.4],[1.2,2.4]]],['vlieger',[[0,1.4],[1.4,0],[5,1.4],[1.4,2.8]]]];
  function show(k,stage){var ps=EX[k][1].map(function(q){return P(q[0],q[1])}),an=analyse(ps,{ta:1,tl:0.02});F.clear();F.poly(ps,'s1');
    if(stage>=1)an.pars.forEach(function(pr,j){F.parArrow(ps[pr[0]],ps[(pr[0]+1)%4],j+1);var a=ps[pr[1]],b=ps[(pr[1]+1)%4];if(dot(vsub(ps[(pr[0]+1)%4],ps[pr[0]]),vsub(b,a))<0)F.parArrow(b,a,j+1);else F.parArrow(a,b,j+1)});
    if(stage>=2)an.right.forEach(function(r,i){if(r)F.rightMark(ps[i],ps[(i+3)%4],ps[(i+1)%4])});
    if(stage>=3)an.grp.forEach(function(g,i){if(g)F.ticks(ps[i],ps[(i+1)%4],g)});
    if(stage>=4){var t=F.el('text',{x:F.W/2,y:22,'class':'fname'},F.T);t.textContent=EX[k][0]}}
  var ID=[['vf-herken-ruit-paren','vf-herken-ruit-recht','vf-herken-ruit-lang','vf-herken-ruit-naam'],['vf-herken-trapezium-paren','vf-herken-trapezium-recht','vf-herken-trapezium-lang','vf-herken-trapezium-naam'],['vf-herken-vlieger-paren','vf-herken-vlieger-recht','vf-herken-vlieger-lang','vf-herken-vlieger-naam']];
  var steps=[];EX.forEach(function(e,k){var an=analyse(e[1].map(function(q){return P(q[0],q[1])}),{ta:1,tl:0.02}),np=an.pars.length,nr=an.right.filter(Boolean).length,eq=an.grp.filter(Boolean).length,ng=new Set(an.grp.filter(Boolean)).size;
    steps.push({id:ID[k][0],t:'<b>Vraag 1.</b> Hoeveel paar evenwijdige zijden zie je? Hier: '+(np===0?'geen.':np===1?'één paar.':'twee paar.'),run:function(){show(k,1)}});
    steps.push({id:ID[k][1],t:'<b>Vraag 2.</b> Zijn er rechte hoeken? Hier: '+(nr?nr+'.':'nee.'),run:function(){show(k,2)}});
    steps.push({id:ID[k][2],t:'<b>Vraag 3.</b> Welke zijden zijn even lang? Hier: '+(eq===4&&ng===1?'alle vier.':eq===4?'twee paar.':eq===2?'twee zijden.':eq===0?'geen.':'twee paar.'),run:function(){show(k,3)}});
    steps.push({id:ID[k][3],t:'Dus dit is '+een(e[0]).toLowerCase()+'. '+een(e[0])+' '+DEF[e[0]],run:function(){show(k,4)}});});
  Script(box,{delay:3600,setup:function(st){st.innerHTML='<div class="fgbox"></div>';F=Fig($('.fgbox',st),{x0:-0.8,x1:5.8,y0:-0.8,y1:3.6,maxW:480,title:'Vierhoek die je stap voor stap herkent'});show(0,0)},
    steps:[{id:'vf-herken-start',t:'Hoe heet deze vierhoek? Stel jezelf drie vragen.'}].concat(steps.slice(0,4),[{id:'vf-herken-nieuw-1',t:'Een nieuwe vierhoek. Begin weer bij vraag 1.',run:function(){show(1,0)}}],steps.slice(4,8),[{id:'vf-herken-nieuw-2',t:'En nog een.',run:function(){show(2,0)}}],steps.slice(8))});
}

/* ================= pagina's ================= */
var PDEF={
 p1:{id:'p1',parts:[{id:'tekens',title:'Tekens lezen',goal:4,make:P1.tekens,intro:'Wat vertellen de streepjes, pijltjes en hoekjes?'},{id:'drie',title:'Driehoeken',goal:4,make:P1.drie},{id:'vier',title:'Vierhoeken',goal:5,make:P1.vier},
   {id:'veel',title:'Veelhoeken en ronde figuren',goal:3,make:P1.veel},{id:'raadsel',title:'Raadsels',goal:4,make:P1.raadsel}],
   player:famScript,uitlegExtra:galerij,vrij:function(b){Speelveld(b,{n:[3,4,5,6]})}},
 p2:{id:'p2',parts:[{id:'som',title:'Hoekensom 180°',goal:4,make:P2.som},{id:'bijz',title:'Bijzondere driehoeken',goal:4,make:P2.bijz},{id:'gestrekt',title:'Gestrekte hoek',goal:3,make:P2.gestrekt},{id:'lijnen',title:'Bijzondere lijnen',goal:4,lv:'t',make:P2.lijnen,intro:'Hoogtelijn, zwaartelijn, deellijn en middelloodlijn.'},{id:'puzzel',title:'Hoekenpuzzels',goal:3,make:P2.puzzel}],
   player:scheurScript,vrij:function(b){Speelveld(b,{n:[3],angles:true,intro:'Sleep de hoekpunten. Kijk wat er met de hoeken gebeurt. Hoe groot zijn ze samen?'})}},
 p3:{id:'p3',parts:[{id:'schets',title:'Eerst een schets',goal:3,make:P3.schets},{id:'hzh',title:'Hoek, zijde, hoek',goal:2,make:P3.hzh,intro:'Je tekent met een liniaal en een koershoekmeter. Sleep de koershoekmeter aan het midden. Draai hem aan de rand of aan de zwarte knop. Draai de rode lijn aan de rode knop.'},
   {id:'zhz',title:'Zijde, hoek, zijde',goal:2,make:P3.zhz,intro:'Je tekent met een liniaal en een koershoekmeter.'},{id:'zzz',title:'Drie zijden',goal:2,make:P3.zzz,intro:'Je tekent met een liniaal en een passer. Stel de opening van de passer in op de liniaal.'},
   {id:'kan',title:'Kan het?',goal:3,lv:'t',make:P3.kan}],player:consUitleg,vrij:consVrij},
 p4:{id:'p4',parts:[{id:'eig',title:'Eigenschappen',goal:4,make:P4.eig},{id:'punt',title:'Vierde punt',goal:3,make:P4.punt},{id:'ruit',title:'Ruit in een rooster',goal:3,make:P4.ruit},{id:'maten',title:'Tekenen met maten',goal:2,make:P4.maten,intro:'Je tekent met liniaal, koershoekmeter en passer.'}],
   player:parScript,vrij:function(b){Speelveld(b,{n:[4],diag:true,intro:'Sleep de hoekpunten. Maak een parallellogram, een ruit, een rechthoek en een vierkant. Zet de diagonalen aan.'})}},
 p5:{id:'p5',parts:[{id:'eig',title:'Eigenschappen',goal:4,make:P5.eig},{id:'vlieger',title:'Vlieger spiegelen',goal:3,make:P5.vlieger},{id:'welke',title:'Welk punt?',goal:3,make:P5.welke},{id:'trap',title:'Kies zelf D',goal:4,make:P5.trap}],
   player:vliegScript,vrij:function(b){Speelveld(b,{n:[4],diag:true,intro:'Sleep de hoekpunten. Maak een vlieger, een gelijkbenig trapezium en een rechthoekig trapezium. Zet de diagonalen aan.'})}},
 p6:{id:'p6',parts:[{id:'som',title:'Hoekensom 360°',goal:4,make:P6.som},{id:'eig',title:'Met eigenschappen',goal:4,make:P6.eig},{id:'veel',title:'Veelhoeken',goal:3,make:P6.veel}],
   player:vierScript,vrij:function(b){Speelveld(b,{n:[3,4,5,6],angles:true,tri:true,sym:false,intro:'Sleep de hoekpunten. De stippellijnen verdelen de figuur in driehoeken. Wat zie je aan de hoekensom?'})}},
 p8:{id:'p8',parts:[{id:'kruis',title:'Snijdende lijnen',goal:4,make:P8.kruis},{id:'herken',title:'F, Z of overstaand?',goal:4,make:P8.herken,intro:'De lijnen met een pijltje zijn evenwijdig.'},{id:'fz',title:'F- en Z-hoeken',goal:4,make:P8.fz},{id:'combi',title:'Combineren',goal:4,make:P8.combi,intro:'Gebruik alle regels: overstaand, gestrekt, F, Z en de hoekensom.'}],
   player:lijnScript,vrij:lijnVrij},
 p7:{id:'p7',parts:[{id:'mix',title:'Door elkaar',goal:8,make:mixMake},{id:'teken',title:'Tekenen',goal:2,make:tekenMix}],
   player:welkeScript,vrij:function(b){Speelveld(b,{n:[3,4,5,6],diag:true})}}
};
initPage(PDEF[THIS]);
