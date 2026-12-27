/* ================= 4 · parallellogram en ruit ================= */
var GF={x0:-1,x1:10,y0:-1,y1:8};
function inGrid(p){return p.x>=0&&p.x<=9&&p.y>=0&&p.y<=7}
function quadName(ps){var an=analyse(ps,{ta:0.5,tl:0.004});return an.cross?'geen vierhoek':(!an.convex&&an.name!=='gewone vierhoek'?'gewone vierhoek':an.name)}
function eqP(a,b){return Math.abs(a.x-b.x)<1e-9&&Math.abs(a.y-b.y)<1e-9}
function nameMsg(n){return n==='geen vierhoek'?'De zijden van ABCD kruisen elkaar nu.':'ABCD is nu '+een(n).toLowerCase()+'.'}
var P4={};
var EIG4=[['De overstaande zijden zijn evenwijdig.','b'],['De overstaande zijden zijn even lang.','b'],['Alle zijden zijn even lang.','r'],['De diagonalen delen elkaar middendoor.','b'],
 ['De diagonalen staan loodrecht op elkaar.','r'],['Beide diagonalen zijn symmetrieassen.','r'],['De overstaande hoeken zijn even groot.','b'],['De diagonalen delen de hoeken middendoor.','r'],
 ['Alle hoeken zijn 90°.','g'],['Er is maar één paar evenwijdige zijden.','g'],['Twee hoeken die naast elkaar liggen, zijn samen 180°.','b']];
P4.eig=function(){
  var e=pick(EIG4), pp=place(baseShape('parallellogram'),{rot:rf(-10,10)}), rr=place(baseShape('ruit'),{rot:rf(-10,10)});
  var head='<div class="duo"><figure>'+shapeSVG('parallellogram',{ps:pp,w:200})+'<figcaption>parallellogram</figcaption></figure><figure>'+shapeSVG('ruit',{ps:rr,w:200})+'<figcaption>ruit</figcaption></figure></div><span class="ctx">'+e[0]+'</span>';
  var opts=[{h:'bij allebei',ok:e[1]==='b',fb:e[1]==='r'?'Bij een ruit klopt het. Maar ook bij het parallellogram? Teken het in gedachten.':'Kijk goed: klopt het echt bij een parallellogram?'},
    {h:'alleen bij de ruit',ok:e[1]==='r',fb:e[1]==='b'?'Een ruit is een bijzonder parallellogram. Dit geldt al voor elk parallellogram.':'Klopt het wel bij de ruit?'},
    {h:'bij geen van beide',ok:e[1]==='g',fb:'Kijk nog eens naar de tekens in de figuren.'}];
  return {label:'Eigenschap',head:head,steps:[{kind:'mc',q:'Bij welke figuur klopt deze zin?',hint:'Een ruit is een parallellogram met vier even lange zijden. Alles wat bij een parallellogram geldt, geldt ook bij een ruit.',opts:opts}],
    done:e[1]==='b'?'Dit geldt voor elk parallellogram, dus ook voor de ruit.':e[1]==='r'?'Dit geldt alleen voor de ruit.':'Dit geldt voor geen van beide.'};
};
P4.punt=function(){
  var g=tryGen(function(){var A=P(ri(0,4),ri(0,3)),u=P(ri(3,5),ri(-1,1)),v=P(ri(-2,2),ri(2,4));if(Math.abs(cross(u,v))<1e-9)return null;
    var B=vadd(A,u),C=vadd(B,v),D=vadd(A,v);if(![B,C,D].every(inGrid))return null;return quadName([A,B,C,D])==='parallellogram'?[A,B,C,D,v]:null});
  var A=g[0],B=g[1],C=g[2],D=g[3],v=g[4],pts={A:A,B:B,C:C},S=vmul(vadd(A,C),.5);
  var steps=[gridStep({fr:GF,pts:pts,name:'D',ans:D,q:'A, B en C zijn hoekpunten van parallellogram ABCD. Tik punt D aan.',
    hint:'Van B naar C ga je '+Math.abs(v.x)+(v.x<0?' naar links':' naar rechts')+' en '+v.y+' omhoog. Doe hetzelfde vanaf A.',
    check:function(X){if(eqP(X,D))return null;var n=quadName([A,B,C,X]);if(n==='parallellogram'||quadName([A,B,X,C])==='parallellogram'||quadName([A,X,B,C])==='parallellogram')return 'Dat is wel een parallellogram, maar dan heet hij niet ABCD. Loop rond: A, B, C en dan D. D ligt tegenover B.';
      return nameMsg(n)+' Bij een parallellogram is AD evenwijdig met BC en even lang.'}})];
  steps.push(gridStep({fr:GF,pts:{A:A,B:B,C:C,D:D},name:'S',ans:S,half:true,q:'Teken in gedachten de diagonalen AC en BD. Tik hun snijpunt S aan. Een halve stap mag ook.',
    hint:'De diagonalen van een parallellogram delen elkaar middendoor. S ligt precies in het midden van AC.',
    draw:function(f,X){f.poly([A,B,C,D],'s1');f.seg(A,C,'help');f.seg(B,D,'help')},
    check:function(X){return eqP(X,S)?null:'Dat is niet het snijpunt. Het midden van AC ligt halverwege A en C.'}}));
  return {label:'Rooster',head:'<span class="ctx">Parallellogram ABCD in een assenstelsel</span>',steps:steps,done:'S is het midden van AC én van BD.'};
};
P4.ruit=function(){
  var g=tryGen(function(){var c=pick([[pick([2,3,4]),0,0,pick([1,2,3])],[0,pick([1,2,3]),pick([2,3,4]),0],[2,2,-1,1],[1,1,-2,2],[2,1,-2,4],[1,-1,2,2]]),p=P(c[0],c[1]),q=P(c[2],c[3]);
    var M=P(ri(2,7),ri(2,5)),A=vsub(M,p),B=vadd(M,q),C=vadd(M,p),D=vsub(M,q);if(![A,B,C,D].every(inGrid))return null;return quadName([A,B,C,D])==='ruit'?[A,B,C,D,M]:null});
  var A=g[0],B=g[1],C=g[2],D=g[3];
  return {label:'Rooster',head:'<span class="ctx">Ruit ABCD in een assenstelsel</span>',steps:[gridStep({fr:GF,pts:{A:A,B:B,C:C},name:'D',ans:D,extra:[['A','C']],
    q:'A, B en C zijn hoekpunten van ruit ABCD. De stippellijn is diagonaal AC. Tik punt D aan.',
    hint:'De diagonalen van een ruit staan loodrecht op elkaar en delen elkaar middendoor. D ligt even ver van AC als B, aan de andere kant.',
    check:function(X){if(eqP(X,D))return null;var n=quadName([A,B,C,X]);return nameMsg(n)+(n==='vlieger'?' Bij een ruit zijn alle vier de zijden even lang.':' Spiegel B in diagonaal AC.')}})],done:'Alle vier de zijden van ABCD zijn even lang.'};
};
P4.maten=function(){
  var ruit=Math.random()<0.4, L=lenVal(3,5), a=angVal(55,125), s=ruit?L:lenVal(2.5,4.5);
  if(!ruit&&Math.abs(s-L)<0.5)s=Math.round((L-1)*10)/10;
  var D=P(0,0),E=P(L,0),G=vmul(dv(a),s),F=vadd(E,G),t=tbTask({D:D});t.fr=tbFrame([D,E,F,G]);
  var head=ruit?'Teken ruit DEFG met zijden van '+cm(L)+' en '+hoek('D')+' = '+a+'°.':'Teken parallellogram DEFG met DE = '+cm(L)+', DG = '+cm(s)+' en '+hoek('D')+' = '+a+'°.';
  return {label:'Opdracht',head:'<span class="ctx">'+head+'</span>',tag:ruit?'ruit':'parallellogram',steps:[
    stepLijn(t,{from:'D',to:'E',deg:0,L:L}),stepHoek(t,{at:'D',ref:'E',a:a}),stepAfzet(t,{from:'D',to:'G',L:s}),
    stepPasser(t,{at:'E',r:s,toward:F,q:'Overstaande zijden zijn even lang, dus EF = DG = '+cm(s)+'. Zet de passer op E met een opening van '+cm(s)+'. Teken een boog.'}),
    stepPasser(t,{at:'G',r:L,toward:F,q:'GF = DE = '+cm(L)+'. Zet de passer op G en teken een boog.'}),
    stepSnij(t,{name:'F',p:F,sides:[['E','F'],['G','F']],fill:['D','E','F','G'],q:'De bogen snijden elkaar in F. Tik op het snijpunt.'})],
    after:boardAfter(t),done:(ruit?'Ruit':'Parallellogram')+' DEFG staat op papier.'};
};
function parScript(box){
  var F,A=P(1,1),B=P(5,1),C=P(7,4),D=P(3,4),R=[P(2,3),P(5,1),P(8,3),P(5,5)],cur,stop=function(){};
  function base(){F.clear()}
  function lab(ps,names){var c=centroid(ps);ps.forEach(function(p,i){ptLabel(F,p,names[i],c,'pt')})}
  function stair(from,col){var m=vadd(from,P(2,0)),e=vadd(from,P(2,3));F.seg(from,m,'stair');F.seg(m,e,'stair');F.text(vmul(vadd(from,m),.5),'2','sttx',0,18);F.text(vmul(vadd(m,e),.5),'3','sttx',14,4)}
  Script(box,{delay:3800,setup:function(st){stop();st.innerHTML='<div class="fgbox"></div>';F=Fig($('.fgbox',st),{x0:-0.5,x1:9.5,y0:-0.5,y1:6.5,grid:true,maxW:520,title:'Parallellogram in een rooster'});
      F.seg(A,B,'side');F.seg(B,C,'side');lab([A,B,C],['A','B','C'])},
    steps:[{id:'vf-par-vraag',t:'A, B en C zijn gegeven. Waar ligt D, zodat ABCD een parallellogram is?'},
      {id:'vf-par-hokjes',t:'Van B naar C ga je 2 hokjes naar rechts en 3 hokjes omhoog.',run:function(){stair(B)}},
      {id:'vf-par-stap',t:'Doe hetzelfde vanaf A. Daar ligt D.',run:function(){stair(A);lab([A,B,C,D],['A','B','C','D'])}},
      {id:'vf-par-zijden',t:'Trek de zijden. De overstaande zijden zijn evenwijdig en even lang.',run:function(){base();var ps=[A,B,C,D];F.poly(ps,'s1');F.marks(ps,analyse(ps));lab(ps,['A','B','C','D'])}},
      {id:'vf-par-diagonalen',t:'Teken de diagonalen. Ze delen elkaar <b>middendoor</b>: S ligt in het midden van AC én van BD.',run:function(){var S=vmul(vadd(A,C),.5);F.seg(A,C,'help');F.seg(B,D,'help');F.ticks(A,S,1);F.ticks(S,C,1);F.ticks(B,S,2);F.ticks(S,D,2);ptLabel(F,S,'S',P(S.x,S.y+5),'pt')}},
      {id:'vf-par-ruit',t:'Maak alle zijden even lang: een <b>ruit</b>. Nu staan de diagonalen ook loodrecht op elkaar, en ze zijn symmetrieassen.',run:function(){var from=[A,B,C,D];stop();
        stop=tween(1300,function(e){var ps=from.map(function(p,i){return vadd(p,vmul(vsub(R[i],p),e))});F.clear();F.poly(ps,'s1');if(e>=1){var M=P(5,3);F.marks(ps,analyse(ps),{par:false});F.seg(ps[0],ps[2],'symax');F.seg(ps[1],ps[3],'symax');F.rightMark(M,ps[2],ps[3])}lab(ps,['A','B','C','D'])})}}]});
}

/* ================= 5 · vlieger en trapezium ================= */
var P5={};
var EIG5=[['Eén diagonaal is een symmetrieas.','vlieger'],['De diagonalen staan loodrecht op elkaar.','vlieger'],['Er zijn twee paar even lange zijden die naast elkaar liggen.','vlieger'],
 ['Twee zijden zijn evenwijdig en de twee andere zijden zijn even lang.','gelijkbenig trapezium'],['De symmetrieas gaat door het midden van de twee evenwijdige zijden.','gelijkbenig trapezium'],
 ['De hoeken zijn twee aan twee even groot: de twee onderste en de twee bovenste.','gelijkbenig trapezium'],['Twee zijden zijn evenwijdig en er zijn twee rechte hoeken.','rechthoekig trapezium'],
 ['Eén zijde staat loodrecht op de twee evenwijdige zijden.','rechthoekig trapezium']];
P5.eig=function(){
  var e=pick(EIG5), list=['vlieger','gelijkbenig trapezium','rechthoekig trapezium'];
  var head='<div class="trio">'+list.map(function(n){return '<figure>'+shapeSVG(n,{w:150,rot:0})+'<figcaption>'+n+'</figcaption></figure>'}).join('')+'</div><span class="ctx">'+e[0]+'</span>';
  return {label:'Eigenschap',head:head,steps:[{kind:'mc',q:'Bij welke figuur hoort deze eigenschap?',hint:'Kijk naar de tekens in de figuren: pijltjes, streepjes en rechte hoeken.',opts:list.map(function(n){return {h:n,ok:n===e[1],fb:een(n)+' '+DEF[n]}})}],done:'Dit hoort bij '+een(e[1]).toLowerCase()+'.'};
};
P5.vlieger=function(){
  var g=tryGen(function(){var t=pick(['h','v','d']),A,C,B;
    if(t==='h'){A=P(ri(0,2),ri(2,5));C=P(A.x+ri(5,8),A.y);B=P(ri(A.x+1,C.x-1),A.y-ri(1,2))}
    else if(t==='v'){A=P(ri(2,7),ri(0,1));C=P(A.x,A.y+ri(5,7));B=P(A.x+ri(1,2),ri(A.y+1,C.y-1))}
    else {A=P(ri(0,2),ri(0,2));var k=ri(4,6);C=P(A.x+k,A.y+k);var j=ri(1,k-1),o=ri(1,2);B=P(A.x+j+o,A.y+j-o)}
    if(Math.random()<0.5){var T=A;A=C;C=T}
    var D=reflect(B,A,C);D=P(Math.round(D.x*1e6)/1e6,Math.round(D.y*1e6)/1e6);if(!(Number.isInteger(D.x)&&Number.isInteger(D.y)))return null;
    if(![A,B,C,D].every(inGrid))return null;return quadName([A,B,C,D])==='vlieger'?[A,B,C,D]:null});
  var A=g[0],B=g[1],C=g[2],D=g[3];
  return {label:'Rooster',head:'<span class="ctx">Vlieger ABCD in een assenstelsel</span>',steps:[gridStep({fr:GF,pts:{A:A,B:B,C:C},name:'D',ans:D,extra:[['A','C']],
    q:'ABCD is een vlieger. Diagonaal AC (stippellijn) is de symmetrieas. Tik punt D aan.',
    hint:'Spiegel B in de lijn AC. D ligt even ver van AC als B, maar aan de andere kant. De lijn BD staat loodrecht op AC.',
    check:function(X){if(eqP(X,D))return null;var n=quadName([A,B,C,X]);return nameMsg(n)+(n==='vlieger'?' Maar dan is AC geen symmetrieas.':' Spiegel B in AC.')}})],done:'AB = AD en CB = CD.'};
};
function gridAll(A,B,C){var out={};for(var x=0;x<=9;x++)for(var y=0;y<=7;y++){var D=P(x,y);if(eqP(D,A)||eqP(D,B)||eqP(D,C))continue;var n=quadName([A,B,C,D]);(out[n]=out[n]||[]).push(D)}return out}
function acceptName(n,target){return n===target||(SUPER[n]||[]).indexOf(target)>=0}
P5.trap=function(){
  var targets=['gelijkbenig trapezium','rechthoekig trapezium','trapezium','vlieger','parallellogram'];
  var g=tryGen(function(){var A=P(ri(0,2),ri(0,2)),B=P(A.x+ri(4,6),A.y),C=P(B.x+ri(-3,1),B.y+ri(2,4));if(!inGrid(C))return null;
    var all=gridAll(A,B,C),tg=pick(targets);if(!all[tg])return null;return [A,B,C,tg,all[tg][0],all]});
  var A=g[0],B=g[1],C=g[2],tg=g[3];
  return {label:'Rooster',head:'<span class="ctx">Kies zelf punt D</span>',steps:[gridStep({fr:GF,pts:{A:A,B:B,C:C},name:'D',ans:g[4],
    q:'Kies punt D zo dat ABCD '+een(tg).toLowerCase()+' is.',hint:een(tg)+' '+DEF[tg],
    check:function(X){var n=quadName([A,B,C,X]);if(acceptName(n,tg))return null;return nameMsg(n)+' '+een(tg)+' '+DEF[tg]}})],
    done:'Er zijn soms meer punten D die goed zijn. Probeer er nog een te vinden.'};
};
P5.welke=function(){
  var g=tryGen(function(){var A=P(ri(0,3),ri(0,3)),B=P(A.x+ri(3,6),A.y+ri(-1,1)),C=P(B.x+ri(-3,1),B.y+ri(2,4));if(!inGrid(B)||!inGrid(C))return null;
    var all=gridAll(A,B,C),names=['parallellogram','vlieger','gelijkbenig trapezium','rechthoekig trapezium','ruit','rechthoek','vierkant','trapezium'].filter(function(n){return all[n]});
    if(names.length<3)return null;var ch=shuffle(names).slice(0,3);return [A,B,C,ch.map(function(n){return {n:n,p:pick(all[n])}})]});
  var A=g[0],B=g[1],C=g[2],c=g[3],tg=c[0].n,lab=['P','Q','R'],items=shuffle(c);
  items.forEach(function(it,i){it.l=lab[i]});
  var head;
  var d=document.createElement('div');d.style.width='420px';document.body.appendChild(d);
  var F=Fig(d,Object.assign({grid:true,axes:false,maxW:420,pad:10,title:'Rooster met A, B, C en de punten P, Q en R'},{x0:-0.5,x1:9.5,y0:-0.5,y1:7.5}));
  F.seg(A,B,'side');F.seg(B,C,'side');var cc=centroid([A,B,C]);ptLabel(F,A,'A',cc,'pt');ptLabel(F,B,'B',cc,'pt');ptLabel(F,C,'C',cc,'pt');
  items.forEach(function(it){F.dot(it.p,'cand',6);F.text(it.p,it.l,'fl cl',12,-10)});
  head='<div class="hfig">'+$('svg',d).outerHTML+'</div>';d.remove();
  return {label:'Rooster',head:head,steps:[{kind:'mc',q:'Met welk punt als D wordt ABCD '+een(tg).toLowerCase()+'?',hint:een(tg)+' '+DEF[tg]+' Teken elke mogelijkheid in gedachten.',
    opts:items.map(function(it){return {h:'punt '+it.l,ok:it.n===tg,fb:'Met punt '+it.l+' wordt ABCD '+een(it.n).toLowerCase()+'.'}})}],done:'Met de andere punten krijg je: '+items.filter(function(it){return it.n!==tg}).map(function(it){return it.l+' → '+it.n}).join(', ')+'.'};
};
function vliegScript(box){
  var F,A=P(1,3),C=P(8,3),B=P(3,1),D=P(3,5),stop=function(){};
  function lab(ps,names){var c=centroid(ps);ps.forEach(function(p,i){ptLabel(F,p,names[i],c,'pt')})}
  function morph(from,to,names,after){stop();stop=tween(1300,function(e){var ps=from.map(function(p,i){return vadd(p,vmul(vsub(to[i],p),e))});F.clear();F.poly(ps,'s1');if(e>=1&&after)after(ps);lab(ps,names)})}
  Script(box,{delay:3800,setup:function(st){stop();st.innerHTML='<div class="fgbox"></div>';F=Fig($('.fgbox',st),{x0:-0.5,x1:9.5,y0:-0.5,y1:6.5,grid:true,maxW:520,title:'Vlieger en trapezium in een rooster'});
      F.seg(A,C,'symax');F.seg(A,B,'side');F.seg(B,C,'side');lab([A,B,C],['A','B','C'])},
    steps:[{id:'vf-vlieger-gegeven',t:'AC is de symmetrieas van vlieger ABCD. A, B en C zijn gegeven.'},
      {id:'vf-vlieger-spiegel',t:'Spiegel B in AC. B ligt 2 hokjes onder AC, dus D ligt 2 hokjes erboven.',run:function(){F.seg(B,D,'help');F.rightMark(P(3,3),C,D);var g=F.dot(B,'pt new',6);var s0=F.S(B),s1=F.S(D);
        if(!still()){g.style.transition='transform 1.2s ease-in-out';requestAnimationFrame(function(){requestAnimationFrame(function(){g.style.transform='translate(0px,'+(s1.y-s0.y)+'px)'})})}else g.setAttribute('cy',s1.y);ptLabel(F,D,'D',P(3,3),'pt')}},
      {id:'vf-vlieger-zijden',t:'Trek de zijden. AB = AD en CB = CD: twee paar even lange zijden die naast elkaar liggen.',run:function(){F.clear();var ps=[A,B,C,D];F.poly(ps,'s1');F.marks(ps,analyse(ps));F.seg(A,C,'symax');lab(ps,['A','B','C','D'])}},
      {id:'vf-vlieger-diagonalen',t:'De diagonalen staan loodrecht op elkaar. Diagonaal AC deelt BD middendoor.',run:function(){F.seg(B,D,'help');F.rightMark(P(3,3),C,D);F.ticks(B,P(3,3),1);F.ticks(P(3,3),D,1)}},
      {id:'vf-vlieger-gbt',t:'Een <b>gelijkbenig trapezium</b> heeft ook een symmetrieas. Die gaat door het midden van de twee evenwijdige zijden.',run:function(){morph([A,B,C,D],[P(1,1),P(8,1),P(6,5),P(3,5)],['A','B','C','D'],function(ps){F.marks(ps,analyse(ps));F.seg(P(4.5,0),P(4.5,6),'symax')})}},
      {id:'vf-vlieger-rht',t:'Een <b>rechthoekig trapezium</b> heeft twee evenwijdige zijden en twee rechte hoeken.',run:function(){morph([P(1,1),P(8,1),P(6,5),P(3,5)],[P(1,1),P(8,1),P(5,5),P(1,5)],['A','B','C','D'],function(ps){F.marks(ps,analyse(ps))})}}]});
}
