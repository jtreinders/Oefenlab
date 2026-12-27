/* ================= 3 · driehoeken tekenen ================= */
function lenVal(lo,hi){return LVL==='k'?ri(lo*2,hi*2)/2:ri(lo*10,hi*10)/10}
function angVal(lo,hi){return LVL==='k'?ri(Math.ceil(lo/5),Math.floor(hi/5))*5:ri(lo,hi)}
function zzzPoint(c,b,a){/* AB=c langs de x-as, AC=b, BC=a */var x=(c*c+b*b-a*a)/(2*c),y2=b*b-x*x;return y2>0?P(x,Math.sqrt(y2)):null}
function tbTask(pts){return {B:{pts:pts,segs:[],rays:[],arcs:[]}}}
var P3={};
/* laat de afgemaakte tekening staan bij de laatste vraag en aan het eind */
function boardAfter(t){return function(){var cur=$('#stage .steps li.cur .q'),end=$('#stage .end');var host=cur||end;if(!host||!t.B.fill)return;
  var d=document.createElement('div');d.className='tbw';if(end&&!cur)end.insertBefore(d,end.firstChild);else host.appendChild(d);Bord(d,t.fr,{st:t.B,title:'Je tekening'}).draw()}}
P3.hzh=function(){
  var g=tryGen(function(){var L=lenVal(4,7),a=angVal(30,80),b=angVal(30,80);if(a+b>140)return null;var C=interLines(P(0,0),dv(a),P(L,0),dv(180-b));return C.y<=5.6?[L,a,b,C]:null});
  var L=g[0],a=g[1],b=g[2],C=g[3],t=tbTask({A:P(0,0)});t.fr=tbFrame([P(0,0),P(L,0),C]);
  return {label:'Opdracht',head:'<span class="ctx">Teken driehoek ABC met AB = '+cm(L)+', '+hoek('A')+' = '+a+'° en '+hoek('B')+' = '+b+'°.</span>',tag:'hoek-zijde-hoek',
    steps:[stepLijn(t,{from:'A',to:'B',deg:0,L:L}),stepHoek(t,{at:'A',ref:'B',a:a}),stepHoek(t,{at:'B',ref:'A',a:b}),
      stepSnij(t,{name:'C',p:C,sides:[['A','C'],['B','C']],fill:['A','B','C'],q:'De twee benen snijden elkaar. Tik op het snijpunt: dat is punt C.'}),
      numStep('Controleer je tekening met een berekening. Hoe groot moet '+hoek('C')+' zijn?',180-a-b,{pre:hoek('C')+' = ',hint:'De drie hoeken zijn samen 180°.'})],
    after:boardAfter(t),done:'Driehoek ABC staat op papier. Meet je '+hoek('C')+' na, dan moet je ongeveer '+(180-a-b)+'° vinden.'};
};
P3.zhz=function(){
  var g=tryGen(function(){var LM=lenVal(4,7),KL=lenVal(3,5.5),a=angVal(35,115);var K=vmul(dv(a),KL);return K.y<=5.6&&K.x>-2.5?[LM,KL,a,K]:null});
  var LM=g[0],KL=g[1],a=g[2],K=g[3],t=tbTask({L:P(0,0)});t.fr=tbFrame([P(0,0),P(LM,0),K]);
  return {label:'Opdracht',head:'<span class="ctx">Teken driehoek KLM met LM = '+cm(LM)+', KL = '+cm(KL)+' en '+hoek('L')+' = '+a+'°.</span>',tag:'zijde-hoek-zijde',
    steps:[stepLijn(t,{from:'L',to:'M',deg:0,L:LM,q:'Teken eerst zijde LM van '+cm(LM)+'. Sleep het blauwe rondje langs de liniaal.'}),
      stepHoek(t,{at:'L',ref:'M',a:a}),
      stepAfzet(t,{from:'L',to:'K',L:KL,close:[['K','M']],after:function(st){st.fill=['K','L','M'];st.rays=[]}})],
    after:boardAfter(t),done:'Driehoek KLM staat op papier.'};
};
P3.zzz=function(){
  var g=tryGen(function(){var c=lenVal(4.5,7),b=lenVal(3,6.5),a=lenVal(3,6.5);if(a+b<c+1||Math.abs(a-b)>c-1)return null;var C=zzzPoint(c,b,a);return C&&C.y>=1.8&&C.y<=5.6?[c,b,a,C]:null});
  var c=g[0],b=g[1],a=g[2],C=g[3],t=tbTask({A:P(0,0)});t.fr=tbFrame([P(0,0),P(c,0),C]);
  return {label:'Opdracht',head:'<span class="ctx">Teken driehoek ABC met AB = '+cm(c)+', AC = '+cm(b)+' en BC = '+cm(a)+'.</span>',tag:'zijde-zijde-zijde',
    steps:[stepLijn(t,{from:'A',to:'B',deg:0,L:c}),stepPasser(t,{at:'A',r:b,toward:C,q:'Punt C ligt '+cm(b)+' van A af. Zet de passer op A met een opening van '+cm(b)+' en teken een boog.'}),
      stepPasser(t,{at:'B',r:a,toward:C,q:'Punt C ligt '+cm(a)+' van B af. Zet de passer op B met een opening van '+cm(a)+' en teken een boog.'}),
      stepSnij(t,{name:'C',p:C,sides:[['A','C'],['B','C']],fill:['A','B','C'],q:'Waar de bogen elkaar snijden, ligt C. Tik op het snijpunt.'})],
    after:boardAfter(t),done:'Driehoek ABC staat op papier. Gum de bogen niet uit: zo ziet je docent hoe je hem getekend hebt.'};
};
function sketch(ps,L,sides,angs){
  var fr=frameFor(ps,1.2);
  return figHTML(fr,function(F){F.poly(ps,'s1 sk');var c=centroid(ps);
    L.split('').forEach(function(l,i){F.label(ps,i,l)});
    Object.keys(sides).forEach(function(i){i=+i;var a=ps[i],b=ps[(i+1)%3],m=vmul(vadd(a,b),.5),d=unit(vsub(F.S(m),F.S(c)));var s=F.S(m);var t=F.el('text',{x:s.x+d.x*20,y:s.y+d.y*20+5,'class':'skt'},F.T);t.textContent=sides[i]});
    Object.keys(angs).forEach(function(i){i=+i;F.arc(ps[i],ps[(i+2)%3],ps[(i+1)%3],angs[i],'',20)})},{w:190,pad:6,title:'Schets'});
}
P3.schets=function(){
  var type=pick(['hzh','zhz','zzz']), L=pick(['ABC','PQR','KLM']), X=L[0],Y=L[1],Z=L[2], ps=[P(0,0),P(5,0),P(rf(1.6,3.4),rf(2.6,3.2))], opts, txt, tool;
  if(type==='hzh'){var s=lenVal(4,7),a=angVal(30,70),b=angVal(30,70);
    txt=X+Y+' = '+cm(s)+', '+hoek(X)+' = '+a+'° en '+hoek(Y)+' = '+b+'°';tool='koershoekmeter';
    opts=[{h:sketch(ps,L,{0:cm(s)},{0:a+'°',1:b+'°'}),ok:true},
      {h:sketch(ps,L,{0:cm(s)},{0:a+'°',2:b+'°'}),fb:'In deze schets staat de hoek van '+b+'° bij '+Z+'. Die hoort bij '+Y+'.'},
      {h:sketch(ps,L,{1:cm(s)},{0:a+'°',1:b+'°'}),fb:'Hier staat '+cm(s)+' bij zijde '+Y+Z+'. Zijde '+X+Y+' ligt tussen '+X+' en '+Y+'.'}];}
  else if(type==='zhz'){var s1=lenVal(3,6),s2=lenVal(3,6),h=angVal(40,110);
    txt=X+Y+' = '+cm(s1)+', '+Y+Z+' = '+cm(s2)+' en '+hoek(Y)+' = '+h+'°';tool='koershoekmeter';
    opts=[{h:sketch(ps,L,{0:cm(s1),1:cm(s2)},{1:h+'°'}),ok:true},
      {h:sketch(ps,L,{0:cm(s1),1:cm(s2)},{0:h+'°'}),fb:'De hoek van '+h+'° hoort bij '+Y+', tussen de twee zijden in.'},
      {h:sketch(ps,L,{0:cm(s1),2:cm(s2)},{1:h+'°'}),fb:'Zijde '+Y+Z+' ligt tussen '+Y+' en '+Z+'. Kijk waar '+cm(s2)+' staat.'}];}
  else {var c=lenVal(4,7),d=lenVal(3,6),e=lenVal(3,6);
    txt=X+Y+' = '+cm(c)+', '+X+Z+' = '+cm(d)+' en '+Y+Z+' = '+cm(e);tool='passer';
    opts=[{h:sketch(ps,L,{0:cm(c),2:cm(d),1:cm(e)},{}),ok:true},
      {h:sketch(ps,L,{0:cm(c),1:cm(d),2:cm(e)},{}),fb:'Kijk bij welke zijde '+cm(d)+' staat. '+X+Z+' ligt tussen '+X+' en '+Z+'.'},
      {h:sketch(ps,L,{1:cm(c),2:cm(d),0:cm(e)},{}),fb:'Zijde '+X+Y+' ligt tussen '+X+' en '+Y+'. Daar hoort '+cm(c)+' bij.'}];}
  opts.forEach(function(o){if(!o.ok)o.ok=false});
  return {label:'Schets',head:'<span class="ctx">Je gaat driehoek '+L+' tekenen met '+txt+'. Eerst maak je een schets.</span>',
    steps:[{kind:'mc',q:'Welke schets is goed?',hint:'Een zijde heet naar de twee punten aan de uiteinden. Een hoek heet naar het hoekpunt.',opts:shuffle(opts),show:'de goede schets'},
      {kind:'mc',q:type==='zzz'?'Je kent alleen de drie zijden. Wat gebruik je om punt '+Z+' te vinden?':'Wat gebruik je om de hoeken te tekenen?',hint:type==='zzz'?'Je weet hoe ver '+Z+' van '+X+' en van '+Y+' af ligt.':'Met dit hulpmiddel teken je een hoek van een bepaald aantal graden.',
        opts:['koershoekmeter','passer','alleen een liniaal'].map(function(n){return {h:n,ok:n===tool,fb:n==='alleen een liniaal'?'Met een liniaal meet je lengtes, geen hoeken.':n==='passer'?'Een passer gebruik je als je de lengte van twee zijden kent maar geen hoek.':'Je kent geen enkele hoek. Daarom heb je de koershoekmeter niet nodig.'}})}],
    done:'Met een goede schets weet je waar elke maat hoort.'};
};
P3.kan=function(){
  var v=pick(['h','h','z','z','ok']),txt,ok,why;
  if(v==='h'){var a=angVal(60,120),b=Math.min(175,180-a+(LVL==='k'?ri(0,5)*5:ri(0,25)));txt='AB = '+cm(lenVal(4,7))+', '+hoek('A')+' = '+a+'° en '+hoek('B')+' = '+b+'°';ok=false;why=hoek('A')+' + '+hoek('B')+' = '+(a+b)+'°. Dat is 180° of meer. De benen snijden elkaar dan niet.'}
  else if(v==='z'){var c=lenVal(6,8),d=lenVal(1.5,3),e=Math.round((c-d-ri(1,15)/10)*10)/10;txt='AB = '+cm(c)+', AC = '+cm(d)+' en BC = '+cm(e);ok=false;why='AC + BC = '+cm(d+e)+'. Dat is korter dan AB. De bogen raken elkaar niet.'}
  else if(Math.random()<0.5){var a2=angVal(30,80),b2=angVal(30,80);txt='AB = '+cm(lenVal(4,7))+', '+hoek('A')+' = '+a2+'° en '+hoek('B')+' = '+b2+'°';ok=true;why='Samen zijn de hoeken '+(a2+b2)+'°. Dat is minder dan 180°, dus het kan.'}
  else {var c3=lenVal(4,6),d3=lenVal(3,5),e3=lenVal(3,5);if(d3+e3<=c3+0.5)e3=Math.round((c3-d3+1.5)*10)/10;txt='AB = '+cm(c3)+', AC = '+cm(d3)+' en BC = '+cm(e3);ok=true;why='AC + BC is langer dan AB. Dan snijden de bogen elkaar.'}
  return {label:'Kan het?',head:'<span class="ctx">Driehoek ABC met '+txt+'.</span>',steps:[{kind:'mc',q:'Kun je deze driehoek tekenen?',hint:'Tel de twee hoeken op. Of: zijn de twee kortste zijden samen langer dan de langste?',
    opts:[{h:'Ja',ok:ok,fb:'Kijk nog eens. Snijden de benen of bogen elkaar wel?'},{h:'Nee',ok:!ok,fb:'Probeer het in gedachten. Snijden de benen of bogen elkaar?'}]}],done:why};
};

/* ---------- geanimeerde constructie (uitleg en vrij proberen) ---------- */
function consScript(box,spec,ids){ /* ids: vaste stap-ID's, alleen bij de voorbeelden in Uitleg */
  var b,st,stopT=function(){},pend=null,fr,pts={};
  function flush(){stopT();if(pend){var p=pend;pend=null;p();b.draw()}}
  function anim(dur,fn,end){flush();pend=end||null;stopT=tween(still()?0:dur,function(e){fn(e);b.draw()},function(){if(pend){var p=pend;pend=null;p();b.draw()}})}
  var steps=[],t=spec.type;
  function ruler(from,deg,L,to,extra){return function(){st.ruler={s:st.pts[from],u:deg,len:Math.ceil(L+1),val:0,read:true};
    anim(1600,function(e){st.ruler.val=Math.round(L*e*10)/10},function(){delete st.ruler;st.pts[to]=vadd(st.pts[from],vmul(dv(deg),L));st.segs.push([from,to]);if(extra)extra()})}}
  function meter(at,rho,dir){return function(){var c0=vadd(st.pts[at],P(1.4,-1.1));st.koers={c:c0,rho:rho+35,dir:-1,line:0,R:Math.max(70,Math.min(125,2.2*b.f.sx)),read:true};
    anim(1500,function(e){if(!st.koers)return;st.koers.c=vadd(c0,vmul(vsub(st.pts[at],c0),Math.min(1,e*1.6)));st.koers.rho=rho+35*(1-e)},function(){if(!st.koers)return;st.koers.dir=dir;st.koers.c=st.pts[at];st.koers.rho=rho})}}
  function line(at,a,base){return function(){anim(1500,function(e){if(st.koers)st.koers.line=Math.round(a*e)},function(){if(!st.koers)return;var d=st.koers.rho+st.koers.dir*a;st.rays.push({p:st.pts[at],d:d,at:at});delete st.koers})}}
  function passOpen(r){return function(){st.passer={c:null,rest:P(fr.x0+0.6,fr.y0+0.35),r:0.6,max:Math.min(9,Math.floor(fr.x1-fr.x0-1.5)),phi:0,read:true};anim(1300,function(e){st.passer.r=Math.round((0.6+(r-0.6)*e)*10)/10})}}
  function passArc(at,r,ph){return function(){var c=st.pts[at];st.passer.c=c;st.passer.r=r;var arc={c:c,r:r,a0:ph-28,a1:ph-28};st.arcs.push(arc);
    anim(1500,function(e){arc.a1=ph-28+56*e;st.passer.phi=arc.a1},function(){arc.a1=ph+28;delete st.passer})}}
  function close(sides,fill,extra){return function(){flush();sides.forEach(function(s){st.segs.push(s)});st.fill=fill;st.rays=[];if(extra)extra();b.draw()}}
  if(t==='hzh'){var L=spec.L,a=spec.a,bb=spec.b,C=a+bb<180?interLines(P(0,0),dv(a),P(L,0),dv(180-bb)):null;
    pts.A=P(0,0);fr=tbFrame([P(0,0),P(L,0),C||P(L/2,3.5)]);
    steps=[{t:'Maak eerst een schets met de maten erbij. Teken dan zijde AB van '+cm(L)+'.',run:ruler('A',0,L,'B')},
      {t:'Zet het midden van de koershoekmeter op A. Draai hem tot de noordpijl precies over AB ligt.',run:meter('A',0,-1)},
      {t:'De schaal loopt met de klok mee. Dan kom je bij A onder AB uit. Draai de rode lijn daarom naar 360 − '+a+' = '+(360-a)+'°. Teken langs de rode lijn het been.',run:line('A',360-a)},
      {t:'Nu bij B. Leg de noordpijl over BA. Met de klok mee kom je nu wél boven de lijn uit.',run:meter('B',180,-1)},
      {t:'Draai de rode lijn naar '+bb+'° en teken het been.',run:line('B',bb)}];
    if(C) steps.push({t:'De benen snijden elkaar in C. Trek de zijden AC en BC en zet de letter C erbij.',run:function(){flush();st.pts.C=C;close([['A','C'],['B','C']],['A','B','C'])()}},
      {t:'Controle: meet '+hoek('C')+'. Die moet 180 − '+a+' − '+bb+' = '+(180-a-bb)+'° zijn.',run:function(){st.marks=[['C','A','B',(180-a-bb)+'°']];b.draw()}});
    else steps.push({t:'De benen gaan uit elkaar. '+hoek('A')+' + '+hoek('B')+' = '+(a+bb)+'°, en dat is 180° of meer. Deze driehoek bestaat niet.',run:function(){flush()}});
  } else if(t==='zhz'){var LM=spec.LM,KL=spec.KL,h=spec.a,K=vmul(dv(h),KL);
    pts.L=P(0,0);fr=tbFrame([P(0,0),P(LM,0),K]);
    steps=[{t:'Maak eerst een schets. Teken dan zijde LM van '+cm(LM)+'.',run:ruler('L',0,LM,'M')},
      {t:'Zet de koershoekmeter op L, met de noordpijl over LM.',run:meter('L',0,-1)},
      {t:'Met de klok mee kom je onder LM uit. Draai de rode lijn naar 360 − '+h+' = '+(360-h)+'° en teken het been.',run:line('L',360-h)},
      {t:'Leg de liniaal langs het been. Zet '+cm(KL)+' af vanaf L: dat is punt K.',run:ruler('L',h,KL,'K')},
      {t:'Trek zijde KM. Klaar!',run:close([['K','M']],['K','L','M'])}];
  } else {var c=spec.c,bq=spec.b,aq=spec.a,C2=zzzPoint(c,bq,aq);
    pts.A=P(0,0);fr=tbFrame([P(0,0),P(c,0),C2||P(c/2,Math.min(5,Math.max(bq,aq)))]);
    var phA=C2?dirOf(P(0,0),C2):60,phB=C2?dirOf(P(c,0),C2):120;
    steps=[{t:'Maak eerst een schets. Teken dan zijde AB van '+cm(c)+'.',run:ruler('A',0,c,'B')},
      {t:'Punt C ligt '+cm(bq)+' van A af. Zet de passer op de liniaal en maak de opening '+cm(bq)+'.',run:passOpen(bq)},
      {t:'Zet de punt van de passer op A en teken een boog boven AB.',run:passArc('A',bq,phA)},
      {t:'Punt C ligt '+cm(aq)+' van B af. Maak de opening van de passer '+cm(aq)+'.',run:passOpen(aq)},
      {t:'Zet de punt van de passer op B en teken weer een boog.',run:passArc('B',aq,phB)}];
    if(C2) steps.push({t:'De bogen snijden elkaar in C. Trek de zijden AC en BC. Gum de bogen niet uit.',run:function(){flush();st.pts.C=C2;close([['A','C'],['B','C']],['A','B','C'])();st.rays=[]}});
    else steps.push({t:'De bogen raken elkaar niet. '+(bq+aq<=c?'AC + BC is niet langer dan AB.':'Het verschil tussen AC en BC is te groot.')+' Deze driehoek bestaat niet.',run:function(){flush()}});
  }
  Script(box,{delay:3400,setup:function(stage){flush();stage.innerHTML='<div class="tbw"></div>';st={pts:clone(pts),segs:[],rays:[],arcs:[]};Object.keys(st.pts).forEach(function(k){st.pts[k]=P(st.pts[k].x,st.pts[k].y)});
      b=Bord($('.tbw',stage),fr,{st:st,title:'Tekenblad met een constructie'});b.draw()},
    steps:[{t:'Zo teken je de driehoek. Druk op afspelen of op volgende stap.'}].concat(steps).map(function(s,i){if(ids)s.id=ids[i];
      /* eerst de vorige stap afmaken: anders ruimt die het gereedschap van de nieuwe stap op */
      var doe=s.run;if(doe)s.run=function(){flush();doe()};return s})});
}
function consUitleg(box){
  var ex=[{n:'Twee hoeken en de zijde ertussen',s:{type:'hzh',L:4,a:51,b:43},ids:['vf-hzh-start','vf-hzh-zijde','vf-hzh-koers-a','vf-hzh-lijn-a','vf-hzh-koers-b','vf-hzh-lijn-b','vf-hzh-snijpunt','vf-hzh-controle']},{n:'Twee zijden en de hoek ertussen',
    s:{type:'zhz',LM:4,KL:3,a:72},ids:['vf-zhz-start','vf-zhz-zijde','vf-zhz-koers','vf-zhz-lijn','vf-zhz-afzetten','vf-zhz-klaar']},{n:'Drie zijden',
    s:{type:'zzz',c:3,b:2,a:1.5},ids:['vf-zzz-start','vf-zzz-zijde','vf-zzz-opening-a','vf-zzz-boog-a','vf-zzz-opening-b','vf-zzz-boog-b','vf-zzz-snijpunt']}];
  box.innerHTML='<div class="dpick" role="group" aria-label="Kies een voorbeeld">'+ex.map(function(e,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===0)+'">'+e.n+'</button>'}).join('')+'</div><div class="cs"></div>';
  function go(i){$$('.dpick button',box).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.i===i)});consScript($('.cs',box),ex[i].s,ex[i].ids)}
  $('.dpick',box).onclick=function(e){var b=e.target.closest('button');if(b)go(+b.dataset.i)};go(Math.max(0,ex.findIndex(function(e){return e.ids.indexOf(HERVAT)>=0})));
}
function stepper(id,label,val,step,min,max,unit){return '<div class="stp"><span class="stp-l" id="'+id+'l">'+label+'</span><button type="button" class="btn" data-s="'+id+'" data-d="-1" aria-label="'+label+' kleiner">−</button><output id="'+id+'" aria-labelledby="'+id+'l" data-v="'+val+'" data-step="'+step+'" data-min="'+min+'" data-max="'+max+'" data-u="'+unit+'"></output><button type="button" class="btn" data-s="'+id+'" data-d="1" aria-label="'+label+' groter">+</button></div>'}
function consVrij(box){
  var T={hzh:[['L','AB',5,0.5,2,8,'cm'],['a',hoek('A'),50,5,5,175,'°'],['b',hoek('B'),60,5,5,175,'°']],zhz:[['LM','LM',5,0.5,2,8,'cm'],['KL','KL',3.5,0.5,1,6,'cm'],['a',hoek('L'),70,5,10,170,'°']],zzz:[['c','AB',6,0.5,2,8,'cm'],['b','AC',4,0.5,1,8,'cm'],['a','BC',3.5,0.5,1,8,'cm']]};
  var N={hzh:'hoek-zijde-hoek',zhz:'zijde-hoek-zijde',zzz:'zijde-zijde-zijde'}, cur='hzh';
  box.innerHTML='<p class="intro">Kies zelf de maten. Kun je ook een driehoek bedenken die niet bestaat?</p><div class="dpick" role="group" aria-label="Soort opdracht">'+Object.keys(T).map(function(k){return '<button type="button" data-k="'+k+'">'+N[k]+'</button>'}).join('')+'</div><div class="stps"></div><div class="bar"><button type="button" class="btn primary" id="cvGo">Teken de driehoek</button></div><div class="cs"></div>';
  function fmtv(v,u){return (u==='cm'?String(v).replace('.',','):v)+(u==='cm'?' cm':'°')}
  function sel(k){cur=k;$$('.dpick button',box).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});
    $('.stps',box).innerHTML=T[k].map(function(r){return stepper('cv'+r[0],r[1],r[2],r[3],r[4],r[5],r[6])}).join('');
    $$('.stps output',box).forEach(function(o){o.textContent=fmtv(+o.dataset.v,o.dataset.u)});go()}
  function go(){var s={type:cur};$$('.stps output',box).forEach(function(o){s[o.id.slice(2)]=+o.dataset.v});consScript($('.cs',box),s)}
  box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.k){sel(b.dataset.k);return}
    if(b.dataset.s){var o=$('#'+b.dataset.s,box),v=Math.round((+o.dataset.v+(+b.dataset.d)*(+o.dataset.step))*10)/10;v=Math.max(+o.dataset.min,Math.min(+o.dataset.max,v));o.dataset.v=v;o.textContent=fmtv(v,o.dataset.u);return}
    if(b.id==='cvGo')go()});
  sel('hzh');
}
