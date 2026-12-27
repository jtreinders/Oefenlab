/* ================= gedeeld voor de pagina's ================= */
function figHTML(fr,fn,o){
  o=o||{}; var d=document.createElement('div');d.style.width=(o.w||360)+'px';document.body.appendChild(d);
  var F=Fig(d,Object.assign({},fr,{maxW:o.w||360,pad:o.pad===undefined?10:o.pad,title:o.title||'Figuur'}));fn(F);
  var h='<div class="hfig">'+$('svg',d).outerHTML+'</div>';d.remove();return h;
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t}return a}
var LETS=['ABCD','KLMN','PQRS','DEFG','ABCD'];
function sideName(L,i,n){var a=L[i],b=L[(i+1)%n];return i===n-1?b+a:a+b}
var DEF={
 'vierkant':'heeft vier rechte hoeken én vier even lange zijden.',
 'rechthoek':'heeft vier rechte hoeken.',
 'parallellogram':'heeft twee paar evenwijdige zijden.',
 'ruit':'heeft vier even lange zijden.',
 'vlieger':'heeft twee paar even lange zijden die naast elkaar liggen.',
 'gelijkbenig trapezium':'heeft één paar evenwijdige zijden en twee even lange schuine zijden.',
 'trapezium':'heeft één paar evenwijdige zijden.',
 'rechthoekig trapezium':'heeft één paar evenwijdige zijden en twee rechte hoeken.',
 'gewone vierhoek':'heeft geen evenwijdige zijden en geen even lange zijden.',
 'gelijkzijdige driehoek':'heeft drie even lange zijden.',
 'gelijkbenige driehoek':'heeft twee even lange zijden.',
 'rechthoekige driehoek':'heeft een rechte hoek.',
 'gelijkbenige rechthoekige driehoek':'heeft een rechte hoek én twee even lange zijden.',
 'gewone driehoek':'heeft geen even lange zijden en geen rechte hoek.',
 'cirkel':'is overal even breed. Elk punt van de rand ligt even ver van het middelpunt.',
 'ellips':'is rond, maar in de ene richting breder dan in de andere.',
 'vijfhoek':'heeft vijf hoekpunten.','zeshoek':'heeft zes hoekpunten.','zevenhoek':'heeft zeven hoekpunten.','achthoek':'heeft acht hoekpunten.'
};
var SUPER={'vierkant':['rechthoek','ruit','parallellogram','vlieger'],'rechthoek':['parallellogram','gelijkbenig trapezium'],'ruit':['parallellogram','vlieger'],
  'gelijkzijdige driehoek':['gelijkbenige driehoek'],'gelijkbenige rechthoekige driehoek':['gelijkbenige driehoek','rechthoekige driehoek'],
  'gelijkbenig trapezium':['trapezium'],'rechthoekig trapezium':['trapezium'],'parallellogram':['trapezium']};
function een(n){return 'Een '+n}
function nameFb(chosen,actual){
  if((SUPER[actual]||[]).indexOf(chosen)>=0) return 'Dat is niet fout, maar er is een betere naam. Deze figuur heeft nog meer eigenschappen. Kies de naam die het best past.';
  return een(chosen)+' '+DEF[chosen]+' Klopt dat bij deze figuur? Kijk naar de tekens.';
}
function nameOpts(actual,list){return list.map(function(n){return {h:n,ok:n===actual,fb:nameFb(n,actual)}})}
var CONF={'vierkant':['ruit','rechthoek','parallellogram'],'rechthoek':['vierkant','parallellogram','gelijkbenig trapezium'],'parallellogram':['ruit','trapezium','rechthoek'],
 'ruit':['vierkant','vlieger','parallellogram'],'vlieger':['ruit','gewone vierhoek','gelijkbenig trapezium'],'gelijkbenig trapezium':['trapezium','parallellogram','vlieger'],
 'trapezium':['gelijkbenig trapezium','parallellogram','rechthoekig trapezium'],'rechthoekig trapezium':['trapezium','rechthoek','gelijkbenig trapezium'],'gewone vierhoek':['trapezium','vlieger','parallellogram']};
function deg(n){return n+'°'}
function hoek(L){return '∠'+L}
function numStep(q,ans,o){o=o||{};return Object.assign({kind:'num',q:q,ans:Q(ans),pre:o.pre||'',post:o.post===undefined?'°':o.post,ph:''},o,{ans:Q(ans)})}

/* ================= 1 · namen van vlakke figuren ================= */
var P1={};
P1.tekens=function(){
  var name=pick(['rechthoek','parallellogram','vlieger','gelijkbenig trapezium','trapezium','rechthoekig trapezium','ruit','vierkant','gelijkbenige driehoek','rechthoekige driehoek']);
  var ps=makeShape(name,{rot:rf(-25,25)}), n=ps.length, L=pick(LETS).slice(0,n), an=analyse(ps,{ta:3,tl:0.06}), steps=[];
  /* vraag 1: even lang of evenwijdig */
  var cands=[];
  an.grp.forEach(function(g,i){if(!g)return;var part=[];an.grp.forEach(function(h,j){if(h===g&&j!==i)part.push(j)});if(part.length===1)cands.push({t:'even',i:i,j:part[0]})});
  an.pars.forEach(function(p){if(n>3)cands.push({t:'evw',i:p[0],j:p[1]})});
  if(cands.length){
    var c=pick(cands), others=[];for(var k=0;k<n;k++)if(k!==c.i)others.push(k);
    steps.push({kind:'mc',q:c.t==='even'?'Welke zijde is even lang als '+sideName(L,c.i,n)+'?':'Welke zijde is evenwijdig met '+sideName(L,c.i,n)+'?',
      hint:c.t==='even'?'Zijden met evenveel streepjes zijn even lang.':'Zijden met dezelfde pijltjes zijn evenwijdig.',
      opts:others.map(function(k){return {h:sideName(L,k,n),ok:k===c.j,fb:c.t==='even'?'Kijk naar de streepjes op de zijden.':'Kijk naar de pijltjes op de zijden.'}})});
  }
  var nr=an.right.filter(Boolean).length;
  if(Math.random()<0.5||!steps.length) steps.push(numStep('Hoeveel rechte hoeken heeft de figuur?',nr,{post:'',hint:'Een rechte hoek zie je aan het vierkantje in de hoek.',fb:function(){return 'Tel de vierkantjes in de hoeken.'}}));
  else steps.push(numStep('Hoeveel symmetrieassen heeft de figuur?',an.sym.length,{post:'',hint:'Een symmetrieas verdeelt de figuur in twee helften die precies op elkaar passen als je vouwt.',fb:function(){return 'Stel je voor dat je de figuur dubbelvouwt. Langs welke lijnen passen de helften precies op elkaar?'}}));
  return {label:'Figuur',head:shapeSVG(name,{ps:ps,letters:L.split(''),w:300}),steps:steps,done:'Dit is '+een(name).toLowerCase()+'.'};
};
P1.drie=function(){
  var name=pick(DRIE), ps=makeShape(name,{flip:true});
  return {label:'Figuur',head:shapeSVG(name,{ps:ps,w:280}),steps:[{kind:'mc',q:'Hoe heet deze driehoek?',hint:'Kijk naar de streepjes (even lange zijden) en het vierkantje (rechte hoek).',opts:nameOpts(name,DRIE)}],done:een(name)+' '+DEF[name]};
};
P1.vier=function(){
  var name=pick(VIER), ps=makeShape(name,{flip:true}), list=VIER.filter(function(n){return n===name||CONF[name].indexOf(n)>=0});
  return {label:'Figuur',head:shapeSVG(name,{ps:ps,w:300}),steps:[{kind:'mc',q:'Hoe heet deze vierhoek?',hint:'Begin bij de pijltjes: zijn er evenwijdige zijden? Kijk dan naar de streepjes en de rechte hoeken.',opts:nameOpts(name,list)}],done:een(name)+' '+DEF[name]};
};
P1.veel=function(){
  var name=pick(['cirkel','ellips','vijfhoek','zeshoek','zevenhoek','achthoek','zeshoek','vijfhoek']), steps=[];
  var ps=VEEL.indexOf(name)>=0?makeShape(name):null, n=ps?ps.length:0;
  if(ps) steps.push(numStep('Hoeveel hoekpunten heeft de figuur?',n,{post:'',hint:'Tel de punten waar twee zijden samenkomen. Zet in gedachten een stip bij elk punt.'}));
  var list=ps?shuffle(VEEL.filter(function(x){return x!==name})).slice(0,2).concat([name,'cirkel']):['cirkel','ellips','zeshoek','achthoek'];
  list=['cirkel','ellips'].concat(VEEL).filter(function(x){return list.indexOf(x)>=0});
  steps.push({kind:'mc',q:'Hoe heet deze figuur?',hint:ps?'De naam zegt hoeveel hoekpunten de figuur heeft.':'Is de figuur overal even breed?',opts:nameOpts(name,list)});
  return {label:'Figuur',head:shapeSVG(name,{ps:ps,w:260,marks:false}),steps:steps,done:een(name)+' '+DEF[name]};
};
var RAAD=[
 ['vierkant','Ik ben een vierhoek met vier even lange zijden en vier rechte hoeken.'],['vierkant','Ik ben een vierhoek met vier symmetrieassen.'],
 ['rechthoek','Ik heb vier rechte hoeken. Niet al mijn zijden zijn even lang.'],['rechthoek','Ik ben een vierhoek met twee symmetrieassen en vier rechte hoeken.'],
 ['ruit','Al mijn vier zijden zijn even lang, maar ik heb geen rechte hoeken.'],['ruit','Mijn diagonalen staan loodrecht op elkaar en delen elkaar middendoor. Ik heb geen rechte hoeken.'],
 ['parallellogram','Mijn overstaande zijden zijn evenwijdig. Ik heb geen rechte hoeken en geen symmetrieas.'],
 ['vlieger','Ik heb twee paar even lange zijden die naast elkaar liggen. Eén diagonaal is mijn symmetrieas.'],
 ['trapezium','Ik heb precies één paar evenwijdige zijden. Ik heb geen rechte hoek en geen symmetrieas.'],
 ['gelijkbenig trapezium','Ik heb precies één paar evenwijdige zijden en één symmetrieas.'],
 ['rechthoekig trapezium','Ik heb precies één paar evenwijdige zijden en twee rechte hoeken.'],
 ['gelijkzijdige driehoek','Ik ben een driehoek met drie even lange zijden.'],
 ['gelijkbenige driehoek','Ik ben een driehoek met precies twee even lange zijden. Ik heb geen rechte hoek.'],
 ['rechthoekige driehoek','Ik ben een driehoek met een rechte hoek. Mijn zijden zijn allemaal verschillend.'],
 ['gelijkbenige rechthoekige driehoek','Ik ben een driehoek met een rechte hoek en twee even lange zijden.'],
 ['cirkel','Ik heb geen hoekpunten. Elk punt van mijn rand ligt even ver van mijn middelpunt.'],
 ['ellips','Ik heb geen hoekpunten. Ik ben rond, maar niet overal even breed.'],
 ['zeshoek','Ik heb zes zijden en zes hoekpunten.'],['achthoek','Ik heb acht hoekpunten.']
];
P1.raadsel=function(){
  var r=pick(RAAD), name=r[0], pool;
  if(VIER.indexOf(name)>=0) pool=CONF[name]; else if(DRIE.indexOf(name)>=0) pool=shuffle(DRIE.filter(function(x){return x!==name})).slice(0,3);
  else pool=shuffle(['cirkel','ellips','zeshoek','achthoek','vijfhoek'].filter(function(x){return x!==name})).slice(0,3);
  var list=shuffle(pool.concat([name]));
  return {label:'Raadsel',head:'<span class="ctx">'+r[1]+' Wie ben ik?</span>',steps:[{kind:'mc',q:'Welke figuur is dit?',hint:'Lees elke zin apart. Streep de figuren weg die niet passen.',opts:nameOpts(name,list)}],
    done:een(name)+' '+DEF[name],after:null};
};
/* uitleg: van gewone vierhoek naar vierkant */
var FAM=[
 ['gewone vierhoek',[[0,0],[6,0],[5.2,3.4],[0.6,2.4]],'Een <b>gewone vierhoek</b>: vier zijden, geen bijzondere eigenschappen.','vf-fam-gewoon'],
 ['trapezium',[[0,0],[6,0],[4.6,3],[1.4,3]],'Maak de bovenkant evenwijdig met de onderkant. Nu heb je een <b>trapezium</b>: één paar evenwijdige zijden (pijltjes).','vf-fam-trapezium'],
 ['gelijkbenig trapezium',[[0,0],[6,0],[4.5,3],[1.5,3]],'Maak de schuine zijden even lang. Dit is een <b>gelijkbenig trapezium</b>. Het heeft een symmetrieas.','vf-fam-gelijkbenig'],
 ['rechthoekig trapezium',[[0,0],[6,0],[3.5,3],[0,3]],'Zet een schuine zijde rechtop. Twee rechte hoeken: een <b>rechthoekig trapezium</b>.','vf-fam-rechthoekig'],
 ['parallellogram',[[0,0],[4.5,0],[6,3],[1.5,3]],'Maak ook de schuine zijden evenwijdig. Twee paar evenwijdige zijden: een <b>parallellogram</b>.','vf-fam-parallellogram'],
 ['rechthoek',[[0,0],[5,0],[5,3],[0,3]],'Zet het parallellogram rechtop. Vier rechte hoeken: een <b>rechthoek</b>.','vf-fam-rechthoek'],
 ['vierkant',[[0.5,0],[4.5,0],[4.5,4],[0.5,4]],'Maak alle zijden even lang. Een <b>vierkant</b>: vier rechte hoeken én vier even lange zijden.','vf-fam-vierkant'],
 ['ruit',[[0,0],[4,0],[6,3.4641],[2,3.4641]],'Duw het vierkant scheef, maar houd de zijden even lang. Dat is een <b>ruit</b>.','vf-fam-ruit'],
 ['vlieger',[[0,1.7],[1.6,0],[6,1.7],[1.6,3.4]],'Twee paar even lange zijden die naast elkaar liggen: een <b>vlieger</b>. Eén diagonaal is de symmetrieas.','vf-fam-vlieger']
];
function famScript(box){
  var F,cur=null,stop=function(){};
  function show(ps,name){F.clear();F.poly(ps,'s1');var an=analyse(ps,{ta:2,tl:0.03});
    if(name){an.sym.forEach(function(s){F.seg(vadd(s.c,vmul(s.d,-4)),vadd(s.c,vmul(s.d,4)),'symax')});
      F.marks(ps,an,{par:!(an.right.filter(Boolean).length===4||an.grp.every(function(g){return g&&g===an.grp[0]}))});
      var t=F.el('text',{x:F.W/2,y:24,'class':'fname'},F.T);t.textContent=name}}
  function go(k){stop();var to=FAM[k][1].map(function(q){return P(q[0],q[1])}),from=cur||to;
    stop=tween(1100,function(e){var ps=from.map(function(p,i){return vadd(p,vmul(vsub(to[i],p),e))});show(ps,e>=1?FAM[k][0]:null);if(e>=1)cur=to})}
  Script(box,{delay:4200,setup:function(st){st.innerHTML='<div class="fgbox"></div>';F=Fig($('.fgbox',st),{x0:-0.6,x1:6.6,y0:-0.8,y1:4.6,maxW:520,title:'Vierhoek die van vorm verandert'});cur=null;stop();go(0)},
    steps:FAM.map(function(f,k){return {id:f[3],t:f[2],run:function(){go(k)}}})});
}
function galerij(box){
  function card(name,o){return '<figure class="gal">'+shapeSVG(name,Object.assign({w:150,rot:0},o||{}))+'<figcaption><b>'+name+'</b><span>'+DEF[name]+'</span></figcaption></figure>'}
  var h='<div class="panel"><h2>Alle figuren op een rij</h2><h3 class="gh">Driehoeken</h3><div class="gals">'+DRIE.map(function(n){return card(n)}).join('')+'</div>'+
    '<h3 class="gh">Vierhoeken</h3><div class="gals">'+VIER.map(function(n){return card(n)}).join('')+'</div>'+
    '<h3 class="gh">Andere figuren</h3><div class="gals">'+['cirkel','ellips'].concat(VEEL).map(function(n){return card(n,{marks:false})}).join('')+'</div></div>';
  box.innerHTML=h;
}

/* ================= 2 · hoeken in driehoeken ================= */
function triAngles(a,b,base){base=base||5;var A=P(0,0),B=P(base,0);var C=interLines(A,dv(a),B,dv(180-b));return [A,B,C]}
function angVals(k){return LVL==='k'?k*5:k}
function randTri(min){min=min||25;return tryGen(function(){var a,b;if(LVL==='k'){a=ri(5,20)*5;b=ri(5,20)*5}else{a=ri(25,110);b=ri(25,110)}var c=180-a-b;return c>=min&&a+b<=155?[a,b,c]:null})}
function triFig(ps,L,labels,o){o=o||{};var fr=frameFor(ps,1.1);
  return figHTML(fr,function(F){F.poly(ps,'s1');var n=3;
    if(o.ticks)o.ticks.forEach(function(t){F.ticks(ps[t[0]],ps[t[1]],1)});
    labels.forEach(function(t,i){if(t===null)return;if(t==='R')F.rightMark(ps[i],ps[(i+2)%3],ps[(i+1)%3]);else F.arc(ps[i],ps[(i+2)%3],ps[(i+1)%3],t,t==='?'?'ask':'')});
    L.split('').forEach(function(l,i){F.label(ps,i,l)});if(o.more)o.more(F)},{w:o.w||340,title:'Driehoek '+L});}
var P2={};
P2.som=function(){
  var t=randTri(), L=pick(['ABC','KLM','PQR','DEF']), miss=ri(0,2), ps=place(triAngles(t[0],t[1]),{rot:rf(-20,20)});
  var an=polyAngles(ps); /* volgorde van de hoeken na draaien blijft gelijk */
  var lab=t.map(function(v,i){return i===miss?'?':deg(v)}), g=t.filter(function(v,i){return i!==miss});
  return {label:'Driehoek',head:triFig(ps,L,lab),steps:[numStep('Bereken '+hoek(L[miss])+'.',t[miss],{pre:hoek(L[miss])+' = ',hint:'De drie hoeken van een driehoek zijn samen 180°. Reken 180 − '+g[0]+' − '+g[1]+'.',
    fb:function(n){var v=num(n);if(v===180-g[0]||v===180-g[1])return 'Je hebt maar één hoek van 180° afgetrokken. Trek ze allebei af.';if(v===g[0]+g[1])return 'Dat zijn de twee hoeken samen. Hoeveel blijft er over van 180°?';return null}})],
    done:hoek(L[0])+' + '+hoek(L[1])+' + '+hoek(L[2])+' = '+t.join(' + ')+' = 180°.'};
};
P2.bijz=function(){
  var v=pick(['top','top','basis','basis','recht','recht','zijdig']), L=pick(['ABC','KLM','PQR']), A=L[0],B=L[1],C=L[2], steps=[], ps, lab;
  if(v==='top'){var top=LVL==='k'?ri(3,14)*10:ri(15,70)*2, bs=(180-top)/2; ps=place(triAngles(bs,bs),{rot:rf(-15,15)});lab=['?',null,deg(top)];
    steps.push(numStep('Hoeveel graden zijn '+hoek(A)+' en '+hoek(B)+' samen?',180-top,{pre:hoek(A)+' + '+hoek(B)+' = ',hint:'Alle hoeken samen zijn 180°.'}));
    steps.push(numStep('Bereken '+hoek(A)+'.',bs,{pre:hoek(A)+' = ',hint:'De driehoek is gelijkbenig. '+hoek(A)+' en '+hoek(B)+' zijn even groot. Deel door 2.'}));
    return {label:'Gelijkbenige driehoek',head:triFig(ps,L,lab,{ticks:[[0,2],[1,2]]}),steps:steps,done:hoek(A)+' = '+hoek(B)+' = '+bs+'°.'}}
  if(v==='basis'){var bs2=LVL==='k'?ri(5,16)*5:ri(25,80);ps=place(triAngles(bs2,bs2),{rot:rf(-15,15)});lab=[deg(bs2),'?','?'];
    steps.push(numStep('Hoe groot is '+hoek(B)+'?',bs2,{pre:hoek(B)+' = ',hint:'De driehoek is gelijkbenig: de hoeken bij de basis zijn even groot.'}));
    steps.push(numStep('Bereken '+hoek(C)+'.',180-2*bs2,{pre:hoek(C)+' = ',hint:'Reken 180 − '+bs2+' − '+bs2+'.'}));
    return {label:'Gelijkbenige driehoek',head:triFig(ps,L,lab,{ticks:[[0,2],[1,2]]}),steps:steps,done:hoek(C)+' = '+(180-2*bs2)+'°.'}}
  if(v==='recht'){var a=LVL==='k'?ri(4,13)*5:ri(20,70);ps=place(triAngles(a,90-a).map(function(p){return p}),{rot:rf(-15,15)});
    /* rechte hoek bij C */ lab=[deg(a),'?','R'];
    steps.push(numStep('Bereken '+hoek(B)+'.',90-a,{pre:hoek(B)+' = ',hint:hoek(C)+' is 90°. Er blijft 180 − 90 = 90° over voor '+hoek(A)+' en '+hoek(B)+' samen.'}));
    return {label:'Rechthoekige driehoek',head:triFig(ps,L,lab),steps:steps,done:hoek(A)+' + '+hoek(B)+' = 90°.'}}
  ps=place(triAngles(60,60),{rot:rf(-30,30)});
  steps.push(numStep('Alle zijden zijn even lang. Hoe groot is '+hoek(A)+'?',60,{pre:hoek(A)+' = ',hint:'Alle hoeken zijn even groot. Deel 180° door 3.'}));
  return {label:'Gelijkzijdige driehoek',head:triFig(ps,L,['?',null,null],{ticks:[[0,1],[1,2],[2,0]]}),steps:steps,done:'In een gelijkzijdige driehoek is elke hoek 60°.'};
};
P2.lijnen=function(){
  /* Bijzondere lijnen in een driehoek: hoogtelijn, zwaartelijn, deellijn en middelloodlijn (4 TL) */
  var L=pick(['ABC','KLM','PQR']),A=L[0],B=L[1],C=L[2],a=ri(40,75),b=2*ri(20,37)-(a%2),ps=place(triAngles(a,b,6),{rot:rf(-10,10)}),pA=ps[0],pB=ps[1],pC=ps[2];
  var ab=vsub(pB,pA),t=dot(vsub(pC,pA),ab)/dot(ab,ab),H=vadd(pA,vmul(ab,t)),M=vmul(vadd(pA,pB),.5);
  var ca=dist(pC,pA),cb=dist(pC,pB),Dd=vadd(pA,vmul(ab,ca/(ca+cb)));
  var NAMEN=['hoogtelijn','zwaartelijn','deellijn','middelloodlijn'],UIT={hoogtelijn:'loopt vanuit een hoekpunt loodrecht naar de overstaande zijde.',zwaartelijn:'loopt vanuit een hoekpunt naar het midden van de overstaande zijde.',
    deellijn:'deelt een hoek in twee gelijke hoeken.',middelloodlijn:'staat loodrecht op een zijde, precies in het midden.'};
  function teken(soort){return triFig(ps,L,[null,null,null],{w:360,more:function(F){var D;
    if(soort==='hoogtelijn'){D=H;F.seg(pC,D,'help');F.rightMark(D,pA,pC)}
    else if(soort==='zwaartelijn'){D=M;F.seg(pC,D,'help');F.ticks(pA,M,1);F.ticks(M,pB,1)}
    else if(soort==='deellijn'){D=Dd;F.seg(pC,D,'help');F.arc(pC,pB,D,'x','',34);F.arc(pC,D,pA,'x','',34)}
    else {D=M;var n=unit(P(-ab.y,ab.x));if(dot(n,vsub(pC,M))<0)n=vmul(n,-1);var E=vadd(M,vmul(n,dist(pC,H)*0.55));F.seg(vadd(M,vmul(n,-0.5)),E,'help');F.rightMark(M,pA,E);F.ticks(pA,M,1);F.ticks(M,pB,1)}
    F.dot(D,'pt',3.5);F.text(D,'D','fl',0,26)}})}
  var v=pick(['herken','herken','deel','hoogte','zwaarte']);
  if(v==='herken'){var soort=pick(NAMEN);
    return {label:'Bijzondere lijnen',head:teken(soort),steps:[{kind:'mc',q:'Welke bijzondere lijn is de stippellijn?',hint:'Kijk naar de tekens: een rechte hoek, streepjes voor even lange stukken of twee gelijke hoeken.',
      opts:NAMEN.map(function(n){return {h:n,ok:n===soort,fb:'Een '+n+' '+UIT[n]+' Klopt dat met de tekens?'}})}],done:'Een '+soort+' '+UIT[soort]};}
  var c=180-a-b;
  if(v==='deel'){var ps2=ps;return {label:'Deellijn',head:triFig(ps2,L,[deg(a),deg(b),null],{w:360,more:function(F){F.seg(pC,Dd,'help');F.arc(pC,pB,Dd,'','',34);F.arc(pC,Dd,pA,'?','ask',34);F.dot(Dd,'pt',3.5);F.text(Dd,'D','fl',0,26)}}),
    steps:[numStep('Bereken '+hoek(C)+'.',c,{pre:hoek(C)+' = ',hint:'De hoeken van een driehoek zijn samen 180°.'}),
      numStep(C+'D is de deellijn van '+hoek(C)+'. Bereken '+hoek(A+C+'D')+'.',c/2,{pre:hoek(A+C+'D')+' = ',hint:'Een deellijn deelt de hoek in twee gelijke stukken. Deel '+c+'° door 2.'})],
    done:hoek(A+C+'D')+' = '+c+' : 2 = '+(c/2)+'°.'};}
  if(v==='hoogte') return {label:'Hoogtelijn',head:triFig(ps,L,[deg(a),null,null],{w:360,more:function(F){F.seg(pC,H,'help');F.rightMark(H,pA,pC);F.arc(pC,H,pA,'?','ask',34);F.dot(H,'pt',3.5);F.text(H,'D','fl',0,26)}}),
    steps:[numStep(C+'D is de hoogtelijn. Hoe groot is '+hoek(A+'D'+C)+'?',90,{pre:hoek(A+'D'+C)+' = ',hint:'Een hoogtelijn staat loodrecht op de zijde.'}),
      numStep('Bereken '+hoek(A+C+'D')+'. Kijk in driehoek '+A+'D'+C+'.',90-a,{pre:hoek(A+C+'D')+' = ',hint:'Reken 180 − 90 − '+a+'.'})],
    done:hoek(A+C+'D')+' = 180 − 90 − '+a+' = '+(90-a)+'°.'};
  var z=2*ri(3,9);
  return {label:'Zwaartelijn',head:triFig(ps,L,[null,null,null],{w:360,more:function(F){F.seg(pC,M,'help');F.ticks(pA,M,1);F.ticks(M,pB,1);F.dot(M,'pt',3.5);F.text(M,'D','fl',0,26)}}),
    steps:[numStep(C+'D is een zwaartelijn en '+A+B+' = '+z+' cm. Hoe lang is '+A+'D?',z/2,{pre:A+'D = ',post:' cm',hint:'Een zwaartelijn gaat naar het midden van de overstaande zijde.'})],
    done:A+'D = '+z+' : 2 = '+z/2+' cm.'};
};
P2.gestrekt=function(){
  var t=randTri(30), a=t[0], b=t[1], e=180-b, L=pick(['ABC','PQR','KLM']), A=L[0],B=L[1],C=L[2];
  var ps=triAngles(a,b), D=P(ps[1].x+2.6,0);
  var all=place(ps.concat([D]),{rot:rf(-12,12)}); ps=all.slice(0,3); D=all[3];
  var fr=frameFor(all,1.1);
  var head=figHTML(fr,function(F){F.poly(ps,'s1');F.seg(ps[1],D,'side');F.arc(ps[0],ps[1],ps[2],deg(a));F.arc(ps[1],D,ps[2],deg(e));F.arc(ps[1],ps[2],ps[0],B+'₁','ask');
    L.split('').forEach(function(l,i){F.label(ps,i,l)});},{w:380,title:'Driehoek met een verlengde zijde'});
  var B1=hoek(B)+'₁';
  return {label:'Gestrekte hoek',head:head,steps:[
    numStep('Bereken '+B1+'.',b,{pre:B1+' = ',hint:B1+' en de hoek van '+e+'° liggen samen op een rechte lijn. Samen zijn ze 180°: een gestrekte hoek.',
      fb:function(n){return num(n)===e?'Dat is de hoek ernaast. Samen met '+B1+' is die 180°.':null}}),
    numStep('Bereken '+hoek(C)+'.',180-a-b,{pre:hoek(C)+' = ',hint:'Reken 180 − '+a+' − '+b+'.'})],done:hoek(C)+' = '+(180-a-b)+'°.'};
};
P2.puzzel=function(){
  var g=tryGen(function(){var a=LVL==='k'?ri(7,16)*5:ri(35,80),b=LVL==='k'?ri(7,16)*5:ri(35,80),c=180-a-b;if(c<50)return null;var c1=LVL==='k'?ri(3,Math.floor(c/5)-3)*5:ri(15,c-15);
    var d1=180-a-c1;if(d1<35||d1>145)return null;return [a,b,c,c1,d1]});
  var a=g[0],b=g[1],c1=g[3],d1=g[4],d2=180-d1,c2=180-d2-b;
  var ps=triAngles(a,b,6),A=ps[0],B=ps[1],C=ps[2];
  var dCA=dirOf(C,A),dCB=dirOf(C,B),s=adiff(dCB,dCA)>0?1:-1,rayD=dv(dCA+s*c1),D=interLines(C,rayD,A,P(1,0));
  var fr=frameFor([A,B,C,D],1.1);
  var head=figHTML(fr,function(F){F.poly([A,B,C],'s1');F.seg(C,D,'side');
    F.arc(A,B,C,deg(a));F.arc(B,C,A,deg(b));F.arc(C,A,D,deg(c1),'',30);F.arc(C,D,B,'C₂','ask',30);F.arc(D,C,A,'D₁','ask');F.arc(D,B,C,'D₂','ask');
    F.label([A,B,C],0,'A');F.label([A,B,C],1,'B');F.label([A,B,C],2,'C');F.text(D,'D','fl',0,26);F.dot(D,'pt',3.5)},{w:400,title:'Driehoek ABC met lijnstuk CD'});
  return {label:'Puzzel',head:head,intro:'',steps:[
    numStep('Bereken '+hoek('D')+'₁. Kijk in driehoek ADC.',d1,{pre:hoek('D')+'₁ = ',hint:'In driehoek ADC ken je '+hoek('A')+' = '+a+'° en '+hoek('C')+'₁ = '+c1+'°.'}),
    numStep('Bereken '+hoek('D')+'₂.',d2,{pre:hoek('D')+'₂ = ',hint:hoek('D')+'₁ en '+hoek('D')+'₂ vormen samen een gestrekte hoek van 180°.'}),
    numStep('Bereken '+hoek('C')+'₂. Kijk in driehoek DBC.',c2,{pre:hoek('C')+'₂ = ',hint:'In driehoek DBC ken je nu '+hoek('D')+'₂ = '+d2+'° en '+hoek('B')+' = '+b+'°.'})],
    done:'Controle: '+hoek('C')+'₁ + '+hoek('C')+'₂ = '+c1+' + '+c2+' = '+(c1+c2)+'° en '+a+' + '+b+' + '+(c1+c2)+' = 180°.'};
};
/* uitleg: hoeken afscheuren */
function scheurScript(box){
  var F, A, B, C, cols=['#1d4fd8','#c2410c','#15803d'], ps, angs, grp=[];
  function sector(V,U,W,col,txt){var r=0.95,u=unit(vsub(U,V)),w=unit(vsub(W,V));var a0=dirDeg(u),sw=adiff(dirDeg(w),a0);var pts=[V];
    for(var k=0;k<=24;k++)pts.push(vadd(V,vmul(dv(a0+sw*k/24),r)));
    var g=F.el('g',{'class':'sect'});F.el('polygon',{points:pts.map(function(p){var s=F.S(p);return s.x+','+s.y}).join(' '),fill:col,'fill-opacity':'.85',stroke:'#16233b','stroke-width':1.2},g);
    var m=F.S(vadd(V,vmul(dv(a0+sw/2),r*0.62)));var t=F.el('text',{x:m.x,y:m.y+5,'class':'sect-t'},g);t.textContent=txt;return {g:g,V:V,a0:a0,sw:sw}}
  function move(s,to,rotDeg,ms){var Vs=F.S(s.V),Ts=F.S(to);s.g.style.transition=still()?'none':'transform '+(ms||1200)+'ms ease-in-out';
    s.g.style.transform='translate('+(Ts.x-Vs.x)+'px,'+(Ts.y-Vs.y)+'px) rotate('+(-rotDeg)+'deg)';s.g.style.transformOrigin=Vs.x+'px '+Vs.y+'px'}
  Script(box,{delay:3600,setup:function(st){st.innerHTML='<div class="fgbox"></div>';
      F=Fig($('.fgbox',st),{x0:-0.5,x1:7.5,y0:-2.6,y1:4.8,maxW:540,title:'Driehoek waarvan de hoeken worden afgescheurd'});
      ps=triAngles(62,48,6);ps=ps.map(function(p){return vadd(p,P(0.5,0))});A=ps[0];B=ps[1];C=ps[2];angs=polyAngles(ps).map(Math.round);
      F.poly(ps,'s1 papier');F.label(ps,0,'A');F.label(ps,1,'B');F.label(ps,2,'C');
      grp=[sector(A,B,C,cols[0],deg(angs[0])),sector(B,C,A,cols[1],deg(angs[1])),sector(C,A,B,cols[2],deg(angs[2]))];},
    steps:[
      {id:'vf-scheur-knip',t:'Knip een driehoek uit papier. Kleur de drie hoeken.'},
      {id:'vf-scheur-scheur',t:'Scheur de drie hoeken eraf.',run:function(){grp.forEach(function(s,i){var c=centroid(ps),o=vmul(unit(vsub(s.V,c)),0.6);move(s,vadd(s.V,o),0,800)})}},
      {id:'vf-scheur-leg',t:'Leg de hoeken tegen elkaar, met de punten op één plek.',run:function(){
        var O=P(3.5,-1.9), base=0; F.seg(P(0.6,-1.9),P(6.4,-1.9),'help');
        grp.forEach(function(s){var sw=Math.abs(s.sw), start=s.sw>0?s.a0:s.a0+s.sw;move(s,O,base-start,1400);base+=sw})}},
      {id:'vf-scheur-lijn',t:'Samen vormen ze een rechte lijn: een <b>gestrekte hoek</b> van 180°. Dat geldt voor élke driehoek.',run:function(){var t=F.el('text',{x:F.X(3.5),y:F.Y(-2.45),'class':'fname'},F.T);t.textContent=angs.join('° + ')+'° = 180°'}}
    ]});
}
