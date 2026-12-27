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

/* ================= 7 · alles door elkaar ================= */
var POOL=[[P1.tekens,'Namen'],[P1.drie,'Namen'],[P1.vier,'Namen'],[P1.raadsel,'Namen'],[P2.som,'Hoeken in driehoeken'],[P2.bijz,'Hoeken in driehoeken'],[P2.gestrekt,'Hoeken in driehoeken'],[P2.lijnen,'Hoeken in driehoeken'],
  [P3.schets,'Driehoeken tekenen'],[P4.eig,'Parallellogram en ruit'],[P4.punt,'Parallellogram en ruit'],[P5.eig,'Vlieger en trapezium'],[P5.welke,'Vlieger en trapezium'],[P5.trap,'Vlieger en trapezium'],
  [P6.som,'Hoeken in vierhoeken'],[P6.eig,'Hoeken in vierhoeken'],[P6.veel,'Hoeken in vierhoeken']];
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
 p7:{id:'p7',parts:[{id:'mix',title:'Door elkaar',goal:8,make:mixMake},{id:'teken',title:'Tekenen',goal:2,make:tekenMix}],
   player:welkeScript,vrij:function(b){Speelveld(b,{n:[3,4,5,6],diag:true})}}
};
initPage(PDEF[THIS]);
