
(function(){
"use strict";
var U=32, GH=192;
var $=function(id){return document.getElementById(id)};
var svg=$('veld');
function nl(x,d){return (d==null?String(Math.round(x*1000)/1000):x.toFixed(d)).replace('.',',')}
function rad(d){return d*Math.PI/180}
function kies(a){return a[Math.floor(Math.random()*a.length)]}
function r1(x){return Math.round(x*10)/10}
function norm(a){return ((a%360)+360)%360}
function hoekverschil(a,b){return Math.abs(((a-b)%360+540)%360-180)}

var NIVEAUS={1:{getal:true,geo:false,punt:true},2:{getal:false,geo:true,punt:true},3:{getal:true,geo:false,punt:false},4:{getal:false,geo:true,punt:false},5:{getal:false,geo:true,punt:true,meet:true}};

/* ---------- tekeningen ---------- */
function sKrachtmeter(){
  var t='<rect class="f-staal rand" x="630" y="520" width="130" height="14" rx="3"/><rect class="f-staal rand" x="686" y="84" width="8" height="436"/>'+
  '<rect class="f-staal rand" x="594" y="98" width="104" height="8" rx="2"/>'+
  '<rect class="f-rood rand" x="590" y="106" width="20" height="112" rx="4"/><rect class="f-canvas" x="596" y="118" width="8" height="88"/>';
  for(var i=0;i<9;i++) t+='<line class="dun" x1="596" y1="'+(124+i*10)+'" x2="604" y2="'+(124+i*10)+'"/>';
  t+='<line class="lijn" x1="600" y1="218" x2="600" y2="252"/><circle class="lijn" cx="600" cy="256" r="4"/>'+
  '<rect class="f-staal rand" x="578" y="260" width="44" height="70" rx="4"/>';
  return t;
}
function sDoos(){
  return '<line class="lijn" x1="410" y1="534" x2="880" y2="534"/><rect class="f-hout rand" x="460" y="404" width="12" height="130"/><rect class="f-hout rand" x="728" y="404" width="12" height="130"/>'+
  '<rect class="f-hout rand" x="440" y="390" width="320" height="14" rx="2"/>'+
  '<rect class="f-karton rand" x="540" y="300" width="120" height="90"/><line class="dun" x1="540" y1="318" x2="660" y2="318"/>';
}
function sLamp(){
  var t='<rect class="f-grond rand" x="440" y="70" width="320" height="10"/>';
  for(var x=450;x<760;x+=18) t+='<line class="dun" x1="'+x+'" y1="70" x2="'+(x+8)+'" y2="62"/>';
  return t+'<line class="lijn" x1="600" y1="80" x2="600" y2="230"/><circle class="f-licht rand" cx="600" cy="290" r="13"/>'+
  '<path class="f-rood rand" d="M574,230 L626,230 L652,286 L548,286 Z"/>';
}
function sKar(){
  return '<line class="lijn" x1="410" y1="440" x2="880" y2="440"/><rect class="f-rood rand" x="430" y="345" width="180" height="65" rx="6"/>'+
  '<circle class="f-ink" cx="470" cy="418" r="22"/><circle class="f-staal" cx="470" cy="418" r="8"/><circle class="f-ink" cx="570" cy="418" r="22"/><circle class="f-staal" cx="570" cy="418" r="8"/>'+
  '<circle class="lijn" cx="616" cy="378" r="6"/>';
}
function sSlee(al){
  var a=rad(al),x2=610+Math.cos(a)*125,y2=411-Math.sin(a)*125;
  return '<line class="lijn" x1="410" y1="450" x2="880" y2="450"/>'+
  '<path class="lijn" style="stroke-width:4" d="M430,446 L596,446 Q626,446 626,420"/><line class="lijn" x1="470" y1="417" x2="470" y2="446"/><line class="lijn" x1="570" y1="417" x2="570" y2="446"/>'+
  '<rect class="f-hout rand" x="440" y="405" width="170" height="12" rx="3"/>'+
  '<line class="touw" x1="610" y1="411" x2="'+r1(x2)+'" y2="'+r1(y2)+'"/>'+
  '<line class="dun" x1="610" y1="411" x2="700" y2="411"/><text class="scenetekst" x="'+r1(610+62*Math.cos(a/2))+'" y="'+r1(416-62*Math.sin(a/2))+'">'+al+'°</text>';
}
function helling(al){
  var a=rad(al),u=[Math.cos(a),-Math.sin(a)],n=[-Math.sin(a),-Math.cos(a)];
  var Z={x:r1(420+u[0]*210+n[0]*32),y:r1(480+u[1]*210+n[1]*32)};
  return {Z:Z,P:{x:r1(Z.x+u[0]*52),y:r1(Z.y+u[1]*52)},u:u};
}
function sHelling(al){
  var h=helling(al),a=rad(al),top=r1(480-400*Math.tan(a));
  return '<polygon class="f-grond rand" points="420,480 820,480 820,'+top+'"/>'+
  '<rect class="f-karton rand" x="'+(h.Z.x-52)+'" y="'+(h.Z.y-32)+'" width="104" height="64" transform="rotate('+(-al)+' '+h.Z.x+' '+h.Z.y+')"/>'+
  '<line class="touw" x1="'+h.P.x+'" y1="'+h.P.y+'" x2="'+r1(h.P.x+h.u[0]*70)+'" y2="'+r1(h.P.y+h.u[1]*70)+'"/>'+
  '<text class="scenetekst" x="'+r1(420+78*Math.cos(a/2))+'" y="'+r1(485-78*Math.sin(a/2))+'">'+al+'°</text>';
}
function sBoot(){
  return '<rect class="f-rood rand" x="570" y="262" width="60" height="38"/><path class="f-hout rand" d="M500,300 L700,300 L672,362 L528,362 Z"/>'+
  '<rect class="f-water" x="400" y="340" width="500" height="240"/><path class="lijn" d="M400,340 q12,-7 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0"/>';
}

/* ---------- opgaven ---------- */
var ZW='De zwaartekracht grijpt aan in het zwaartepunt. In deze vereenvoudigde tekening ligt dat in het midden van ';
var OPGAVEN=[
 function(){return{scene:sKrachtmeter(),punt:{x:600,y:295},label:'Z',hoek:270,schalen:[0.1,0.2,0.5],maxL:5,soort:'zwaarte',
   intro:function(w){return 'Een gewichtje van '+w+' hangt stil aan een krachtmeter.'},kracht:'zwaartekracht op het gewichtje',puntHint:ZW+'het gewichtje.',richting:'recht omlaag'}},
 function(){return{scene:sKrachtmeter(),punt:{x:600,y:260},label:'P',hoek:90,schalen:[0.1,0.2,0.5],maxL:4.5,soort:'even',obj:'Het gewichtje',kort:'kracht van de haak',
   intro:function(w){return 'Een gewichtje van '+w+' hangt stil aan een krachtmeter.'},kracht:'kracht van de haak op het gewichtje',puntHint:'De haak trekt aan het gewichtje op de plek waar het gewichtje aan de haak hangt.',richting:'recht omhoog'}},
 function(){return{scene:sDoos(),punt:{x:600,y:345},label:'Z',hoek:270,schalen:[5,10,20],maxL:5,soort:'zwaarte',
   intro:function(w){return 'Een doos van '+w+' staat op een tafel.'},kracht:'zwaartekracht op de doos',puntHint:ZW+'de doos.',richting:'recht omlaag'}},
 function(){return{scene:sDoos(),punt:{x:600,y:390},label:'P',hoek:90,schalen:[5,10,20],maxL:5,soort:'even',obj:'De doos',kort:'normaalkracht',
   intro:function(w){return 'Een doos van '+w+' staat stil op een tafel.'},kracht:'normaalkracht van de tafel op de doos',puntHint:'De normaalkracht grijpt aan in het midden van het vlak waarmee de doos op de tafel staat.',richting:'recht omhoog'}},
 function(){return{scene:sLamp(),punt:{x:600,y:262},label:'Z',hoek:270,schalen:[1,2,5],maxL:5,soort:'zwaarte',
   intro:function(w){return 'Een lamp van '+w+' hangt aan het plafond.'},kracht:'zwaartekracht op de lamp',puntHint:ZW+'de lamp.',richting:'recht omlaag'}},
 function(){return{scene:sLamp(),punt:{x:600,y:230},label:'P',hoek:90,schalen:[1,2,5],maxL:4.5,soort:'even',obj:'De lamp',kort:'spankracht',
   intro:function(w){return 'Een lamp van '+w+' hangt stil aan het plafond.'},kracht:'spankracht van het snoer op de lamp',puntHint:'De spankracht grijpt aan op de plek waar het snoer aan de lamp vastzit.',richting:'recht omhoog'}},
 function(){return{scene:sKar(),punt:{x:610,y:378},label:'P',hoek:0,schalen:[20,50,100],maxL:5,soort:'gegeven',
   intro:function(w){return 'Een kar wordt naar rechts getrokken met een kracht van '+w+'.'},kracht:'trekkracht op de kar',puntHint:'De trekkracht grijpt aan bij het oog aan de voorkant van de kar.',richting:'naar rechts'}},
 function(){var al=kies([20,30,40]);return{scene:sSlee(al),punt:{x:610,y:411},label:'P',lo:[-10,-12],hoek:al,schalen:[20,40,50],maxL:5,soort:'gegeven',
   intro:function(w){return 'Een slee wordt voortgetrokken met een kracht van '+w+'. Het touw maakt een hoek van '+al+'° met de grond.'},kracht:'trekkracht op de slee',puntHint:'De trekkracht grijpt aan op de plek waar het touw aan de slee vastzit.',richting:'langs het touw, '+al+'° schuin omhoog'}},
 function(){var al=kies([20,25,30]),h=helling(al);return{scene:sHelling(al),punt:h.Z,label:'Z',hoek:270,schalen:[5,10,20],maxL:4.5,soort:'zwaarte',
   intro:function(w){return 'Een blok van '+w+' wordt aan een touw een helling op getrokken.'},kracht:'zwaartekracht op het blok',puntHint:ZW+'het blok.',richting:'recht omlaag, ook op een helling'}},
 function(){var al=kies([20,25,30]),h=helling(al);return{scene:sHelling(al),punt:h.P,label:'P',lo:[-8,-14],hoek:al,schalen:[5,10,20],maxL:5,soort:'gegeven',
   intro:function(w){return 'Een blok wordt een helling van '+al+'° op getrokken met een kracht van '+w+'.'},kracht:'trekkracht op het blok',puntHint:'De trekkracht grijpt aan op de plek waar het touw aan het blok vastzit.',richting:'langs de helling omhoog'}},
 function(){return{scene:sBoot(),punt:{x:600,y:331},label:'Z',hoek:270,schalen:[500,1000,2000],maxL:5,soort:'zwaarte',
   intro:function(w){return 'Een boot van '+w+' drijft op het water.'},kracht:'zwaartekracht op de boot',puntHint:ZW+'de boot.',richting:'recht omlaag'}},
 function(){return{scene:sBoot(),punt:{x:600,y:331},label:'Z',hoek:90,schalen:[500,1000,2000],maxL:4.5,soort:'even',obj:'De boot',kort:'opwaartse kracht',
   intro:function(w){return 'Een boot van '+w+' drijft stil op het water.'},kracht:'opwaartse kracht van het water op de boot',puntHint:'Teken de opwaartse kracht vanuit het midden van de boot.',richting:'recht omhoog'}}
];

function maak(i){
  var d=OPGAVEN[i](),Ls=[],l;
  for(l=15;l<=d.maxL*10;l+=(lvl().meet?1:5))Ls.push(l);
  d.mm=kies(Ls); d.schaal=kies(d.schalen);
  d.F=Math.round(d.mm*d.schaal*100)/1000;
  d.m=Math.round(d.F*100)/1000;
  d.mStr=d.m<1?nl(d.m*1000)+' g':nl(d.m)+' kg';
  d.tekst=d.intro(d.soort==='gegeven'?nl(d.F)+' N':d.mStr);
  return d;
}
function decimalen(schaal){var st=schaal/10;return st>=1?0:(st>=0.1?1:2)}

/* ---------- toestand ---------- */
var S={modus:'oefenen',vrijGetal:true,toonPunt:false,demo:null,voorbeeldGehad:false,geoAan:false,niveau:1,volgorde:[],pos:0,nr:1,taak:null,klaar:false,pogingen:0,goed:0,gemaakt:0};
var P={x:0,y:0,hoek:0,mm:30};
var G={x:126,y:316,r:0},lensZet=function(){},GEN=0;
function lvl(){if(S.modus==='vrij')return{getal:S.vrijGetal,geo:false,punt:false,vrij:true};if(S.modus==='uitleg')return{getal:true,geo:true,punt:true,uitleg:true};return NIVEAUS[S.niveau]}
function metGeo(){return lvl().geo||S.geoAan}
function x0(){return metGeo()?-140:300}

function schud(){var a=OPGAVEN.map(function(_,i){return i}),i,j,t;for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- geodriehoek ---------- */
/* Dezelfde geodriehoek als in "Geodriehoek oefenen": nul midden op de lange kant, punt naar beneden. 250 eenheden = 8 cm, geschaald naar 32 per cm. */
(function bouwGeo(){
  var H=250,CM=H/8,t='',d='',i,a,x,len;
  function pt(a,r){return{x:r*Math.cos(rad(a)),y:r*Math.sin(rad(a))}}
  function f(n){return n.toFixed(2)}
  for(i=-70;i<=70;i++){x=i*CM/10;len=i%10===0?11:(i%5===0?8:5);d+='M'+f(x)+' 0V'+len}
  t+='<path d="'+d+'" style="stroke:var(--g-ink)" stroke-width=".6" fill="none"/>';
  for(i=-7;i<=7;i++)t+='<text x="'+(i*CM)+'" y="19.5" text-anchor="middle" font-size="9" style="fill:var(--g-ink)">'+Math.abs(i)+'</text>';
  d='M0 30V124M0 178V'+(H-3);
  for(a=10;a<=170;a+=10){if(a===90)continue;var edge=H/(Math.abs(Math.cos(rad(a)))+Math.sin(rad(a)))-4;if(edge<186)continue;var s1=pt(a,178),e1=pt(a,edge);d+='M'+f(s1.x)+' '+f(s1.y)+'L'+f(e1.x)+' '+f(e1.y)}
  t+='<path d="'+d+'" style="stroke:var(--g-scale)" stroke-width=".8" fill="none" opacity=".8"/>';
  [45,135].forEach(function(a){var s1=pt(a,30),e1=pt(a,126);t+='<line x1="'+f(s1.x)+'" y1="'+f(s1.y)+'" x2="'+f(e1.x)+'" y2="'+f(e1.y)+'" style="stroke:var(--g-scale)" stroke-width=".8" stroke-dasharray="12 7" opacity=".8"/>'});
  var b1=pt(8.5,166),b2=pt(171.5,166);
  t+='<path d="M'+f(b1.x)+' '+f(b1.y)+'A166 166 0 0 1 '+f(b2.x)+' '+f(b2.y)+'" fill="none" style="stroke:var(--g-band)" stroke-width="15" opacity=".9"/>';
  d='';
  for(a=5;a<=175;a++){len=a%10===0?11:(a%5===0?8:5);var s2=pt(a,131),e2=pt(a,131+len);d+='M'+f(s2.x)+' '+f(s2.y)+'L'+f(e2.x)+' '+f(e2.y)}
  t+='<path d="'+d+'" style="stroke:var(--g-scale)" stroke-width=".7" fill="none"/>';
  for(a=10;a<=170;a+=10){var pi=pt(a,151),po=pt(a,166);
    t+='<text y="3.4" text-anchor="middle" font-size="9.5" font-weight="600" style="fill:var(--g-scale)" transform="translate('+f(pi.x)+' '+f(pi.y)+') rotate('+(a-90)+')">'+a+'</text>';
    t+='<text y="3.2" text-anchor="middle" font-size="9" font-weight="600" style="fill:var(--g-ink)" transform="translate('+f(po.x)+' '+f(po.y)+') rotate('+(a-90)+')">'+(180-a)+'</text>'}
  t+='<circle r="2.6" style="fill:var(--g-red)"/>';
  [[-H+34,13],[H-34,13],[0,H-36]].forEach(function(c){t+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="9" style="fill:var(--g-ink)" opacity=".85"/><text x="'+c[0]+'" y="'+(c[1]+4.5)+'" text-anchor="middle" font-size="13" style="fill:var(--g-disc)">↻</text>'});
  $('gScale').innerHTML=t;
})();
function tekenGeo(){$('geo').setAttribute('transform','translate('+r1(G.x)+' '+r1(G.y)+') rotate('+r1(G.r)+')')}

/* ---------- pijl ---------- */
function set(el,o){for(var k in o)el.setAttribute(k,o[k])}
function pijlvorm(x,y,hoek,mm){
  var a=rad(hoek),L=mm/10*U,dx=Math.cos(a),dy=-Math.sin(a),tx=x+dx*L,ty=y+dy*L,hl=Math.min(15,L*0.6),bx=tx-dx*hl,by=ty-dy*hl,w=6;
  return{tx:tx,ty:ty,bx:bx,by:by,dx:dx,dy:dy,kop:r1(tx)+','+r1(ty)+' '+r1(bx-dy*w)+','+r1(by+dx*w)+' '+r1(bx+dy*w)+','+r1(by-dx*w)};
}

function tekenPijl(){
  var v=pijlvorm(P.x,P.y,P.hoek,P.mm);
  set($('pLijn'),{x1:r1(P.x),y1:r1(P.y),x2:r1(v.bx),y2:r1(v.by)});
  $('pKop').setAttribute('points',v.kop);
  set($('pStaart'),{cx:r1(P.x),cy:r1(P.y)});
  set($('pRing'),{cx:r1(v.tx),cy:r1(v.ty)});
  set($('pHit'),{x1:r1(P.x),y1:r1(P.y),x2:r1(v.bx),y2:r1(v.by)});
  set($('pKopHit'),{cx:r1(v.tx),cy:r1(v.ty)});
  set($('pFocusKop'),{cx:r1(v.tx),cy:r1(v.ty)});
  var nx=-v.dy,ny=v.dx,a1={x:P.x-v.dx*12,y:P.y-v.dy*12},a2={x:v.tx+v.dx*10,y:v.ty+v.dy*10};
  $('pFocus').setAttribute('points',[[a1.x+nx*15,a1.y+ny*15],[a2.x+nx*15,a2.y+ny*15],[a2.x-nx*15,a2.y-ny*15],[a1.x-nx*15,a1.y-ny*15]].map(function(q){return r1(q[0])+','+r1(q[1])}).join(' '));
  var w=$('pWaarde');
  if(lvl().getal&&S.taak){
    if(ny>0.3||(Math.abs(ny)<=0.3&&nx<0)){nx=-nx;ny=-ny}
    var staand=Math.abs(ny)<0.3,af=staand?16:22;
    set(w,{x:r1((P.x+v.tx)/2+nx*af),y:r1((P.y+v.ty)/2+ny*af+6),'text-anchor':staand?'start':'middle'});
    w.textContent=nl(P.mm/10*S.taak.schaal,decimalen(S.taak.schaal))+' N';
  } else w.textContent='';
  $('pRing').style.display=(S.klaar||lvl().meet||S.demo)?'none':'';
  if(S.modus==='vrij')vrijMeting();
}
function parkeer(){P.x=x0()+34;P.y=32;P.hoek=0;P.mm=30;if(lvl().meet&&S.taak){P.x=S.taak.punt.x;P.y=S.taak.punt.y;P.hoek=S.taak.hoek;P.mm=S.taak.mm}G.x=126;G.y=316;G.r=0;tekenGeo();tekenPijl()}

/* ---------- slepen ---------- */
function pt(e){var p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return{x:p.x,y:p.y}}
function pijlVast(){return S.klaar||lvl().meet||!!S.demo}
function sleep(el,start,isPijl){
  el.addEventListener('pointerdown',function(e){
    if(isPijl&&pijlVast())return;
    e.preventDefault();
    var move=start(pt(e));if(!move)return;
    try{el.setPointerCapture(e.pointerId)}catch(x){}
    function mv(ev){move(pt(ev))}
    function up(){el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up)}
    el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  });
}
function grens(){P.x=Math.max(x0()+6,Math.min(894,P.x));P.y=Math.max(6,Math.min(574,P.y))}
function verplaats(x,y,klik){
  P.x=x;P.y=y;grens();
  if(klik&&lvl().punt&&S.taak&&S.taak.punt){var q=S.taak.punt;if(Math.hypot(P.x-q.x,P.y-q.y)<10){P.x=q.x;P.y=q.y}}
  tekenPijl();
}
function richt(hoek,mm){
  hoek=norm(hoek);
  var k=Math.round(hoek/90)*90; if(Math.abs(hoek-k)<2.5)hoek=k%360;
  P.hoek=hoek;P.mm=Math.max(5,Math.min(70,Math.round(mm)));tekenPijl();
}
sleep($('pHit'),function(p){var ox=P.x-p.x,oy=P.y-p.y;return function(q){verplaats(q.x+ox,q.y+oy,true)}},true);
sleep($('pKopHit'),function(){return function(q){var vx=q.x-P.x,vy=q.y-P.y;richt(Math.atan2(-vy,vx)*180/Math.PI,Math.hypot(vx,vy)/U*10)}},true);
sleep($('gMove'),function(p){var ox=G.x-p.x,oy=G.y-p.y;return function(q){
  G.x=Math.max(x0()+10,Math.min(890,q.x+ox));G.y=Math.max(10,Math.min(570,q.y+oy));
  if(Math.hypot(G.x-P.x,G.y-P.y)<7){G.x=P.x;G.y=P.y}
  tekenGeo()}});
sleep($('gBody'),function(p){var off=Math.atan2(p.y-G.y,p.x-G.x)*180/Math.PI-G.r;return function(q){
  var r=norm(Math.atan2(q.y-G.y,q.x-G.x)*180/Math.PI-off);
  var kand=[0,90,180,270,360,norm(-P.hoek),norm(180-P.hoek)],i;
  for(i=0;i<kand.length;i++)if(Math.abs(r-kand[i])<2){r=kand[i]%360;break}
  G.r=r;tekenGeo()}});

$('pHit').addEventListener('keydown',function(e){
  if(pijlVast())return;var s=e.shiftKey?8:1,d={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];
  if(d){e.preventDefault();verplaats(P.x+d[0],P.y+d[1],false)}
});
$('pKopHit').addEventListener('keydown',function(e){
  if(pijlVast())return;var s=e.shiftKey?5:1;
  if(e.key==='ArrowLeft'){e.preventDefault();P.hoek=(P.hoek+s)%360;tekenPijl()}
  else if(e.key==='ArrowRight'){e.preventDefault();P.hoek=(P.hoek-s+360)%360;tekenPijl()}
  else if(e.key==='ArrowUp'){e.preventDefault();P.mm=Math.min(70,P.mm+s);tekenPijl()}
  else if(e.key==='ArrowDown'){e.preventDefault();P.mm=Math.max(5,P.mm-s);tekenPijl()}
});
/* duidelijke focusring (3 px) rond de pijl of de pijlpunt bij bediening met het toetsenbord */
[['pHit','pFocus'],['pKopHit','pFocusKop']].forEach(function(p){
  var h=$(p[0]),f=$(p[1]);
  h.addEventListener('focus',function(){var zichtbaar=true;try{zichtbaar=h.matches(':focus-visible')}catch(e){}f.toggleAttribute('hidden',!zichtbaar)});
  h.addEventListener('blur',function(){f.setAttribute('hidden','')});
});

/* ---------- opgave tonen ---------- */
function tekenPunt(){
  var t=S.taak;if(!t||!t.punt){$('punten').innerHTML='';return}
  var lo=t.lo||[-12,6];
  $('punten').innerHTML=(lvl().punt||S.klaar||S.toonPunt)?'<circle class="punt" cx="'+t.punt.x+'" cy="'+t.punt.y+'" r="4.5"/><text class="puntlabel" text-anchor="end" x="'+(t.punt.x+lo[0])+'" y="'+(t.punt.y+lo[1])+'">'+t.label+'</text>':'';
}
function zetGeo(){
  var L=lvl(),k=$('geoknop');
  zetVB(volleBox());
  $('geo').toggleAttribute('hidden',!metGeo());lensZet();
  k.hidden=L.geo;k.setAttribute('aria-pressed',String(S.geoAan));k.textContent=S.geoAan?'Geodriehoek verbergen':'Geodriehoek tonen';
  $('traytekst').setAttribute('x',x0()+(L.meet?24:170));
  $('bediening').textContent=(L.meet?'':'Pijl verplaatsen: sleep de lijn. Draaien en langer of korter maken: sleep de pijlpunt. ')+(metGeo()?'Geodriehoek: sleep het midden om hem te verplaatsen en sleep een van de drie punten om hem te draaien. Hij draait om de nul.':'');
}
function demoKlaarzetten(){
  clearTimeout(S.wacht);S.afgespeeld=false;zetAfspeelKnop();
  $('doevoor').hidden=false;$('doevoor').disabled=false;$('doevoor').className=S.modus==='uitleg'?'knop':'knop stil';
  $('doevoor').textContent=S.modus==='uitleg'?'Stap voor stap':'Doe voor';
}
function toonOpgave(){
  var t=S.taak,L=lvl();
  GEN++;S.demo=null;S.toonPunt=false;wisNotities();
  zetGeo();
  $('traytekst').textContent=L.meet?'Meet de pijl met de geodriehoek':'Sleep de pijl naar de tekening';
  $('scene').innerHTML=t.scene;$('oplossing').innerHTML='';
  S.klaar=false;S.pogingen=0;
  tekenPunt();parkeer();
  $('opgavekop').textContent=S.modus==='uitleg'?'Voorbeeld':'Opgave '+S.nr;
  $('tekst').textContent=L.meet?'In de tekening is de '+t.kracht+' getekend.':t.tekst;
  $('opdracht').textContent=L.meet?'Meet de pijl en bereken hoe groot de kracht is.':'Teken de '+t.kracht+(L.punt?' vanuit '+t.label+'.':'. Kies zelf het aangrijpingspunt.');
  var g='<div><dt>Krachtenschaal</dt><dd>1,0 cm ≙ '+nl(t.schaal)+' N</dd></div>';
  if(t.soort!=='gegeven'&&!L.meet)g+='<div><dt>Zwaartekracht</dt><dd>g = 10 N/kg</dd></div>';
  $('gegevens').innerHTML=g;
  $('tip').textContent=L.meet?'Leg de geodriehoek langs de pijl, met de nul op het begin van de pijl. Lees de lengte af bij de pijlpunt.':L.geo?'Reken eerst uit hoe lang de pijl moet worden. Meet de lengte daarna met de geodriehoek.':'Het getal bij de pijl verandert mee als je de pijl langer of korter maakt.';
  $('invoer').hidden=!L.meet;$('inLengte').value='';$('inKracht').value='';
  $('feedback').innerHTML='';$('toon').hidden=true;demoKlaarzetten();
  $('controleer').disabled=false;$('controleer').className='knop hoofd';$('volgende').className='knop';
  score();
}
function score(){$('score').textContent='Goed: '+S.goed+' van '+S.gemaakt}
function nieuweOpgave(){
  if(S.pos>=S.volgorde.length){S.volgorde=schud();S.pos=0}
  S.taak=maak(S.volgorde[S.pos]);toonOpgave();
}
function berekening(){
  var t=S.taak,r=[],F=nl(t.F)+' N';
  if(t.soort==='gegeven')r.push('De kracht is '+F+'.');
  else{
    r.push((t.soort==='even'?'Zwaartekracht: ':'')+'F = m × g = '+nl(t.m)+' kg × 10 N/kg = '+F+'.');
    if(t.soort==='even')r.push(t.obj+' beweegt niet, dus de '+t.kort+' is even groot: '+F+'.');
  }
  return r;
}
function uitwerking(){
  var t=S.taak,r=berekening(),F=nl(t.F)+' N';
  r.push('Lengte van de pijl: '+F+' ÷ '+nl(t.schaal)+' N per cm = '+nl(t.mm/10,1)+' cm.');
  r.push('Richting: '+t.richting+'.');
  if(!lvl().punt)r.push(t.puntHint);
  return '<ul class="uitleg"><li>'+r.join('</li><li>')+'</li></ul>';
}
function sluitAf(){S.klaar=true;$('controleer').disabled=true;$('controleer').className='knop';$('volgende').className='knop hoofd';$('toon').hidden=true;$('doevoor').hidden=S.modus!=='uitleg';tekenPunt();tekenPijl();score()}

function getal(id){return parseFloat($(id).value.replace(',','.').trim())}
function uitwerkingMeet(){var t=S.taak;return '<ul class="uitleg"><li>De pijl is '+nl(t.mm/10,1)+' cm lang.</li><li>Kracht: '+nl(t.mm/10,1)+' cm × '+nl(t.schaal)+' N per cm = '+nl(t.F)+' N.</li></ul>'}
function chips(c){return '<div class="chips">'+c.map(function(x){return '<span class="chip'+(x[1]?' ok':'')+'">'+(x[1]?'✓ ':'✗ ')+x[0]+'</span>'}).join('')+'</div>'}
function controleerMeet(){
  var t=S.taak,fb=$('feedback'),l=getal('inLengte'),f=getal('inKracht');
  if(isNaN(l)||isNaN(f)){fb.innerHTML='<p class="melding">Vul de lengte en de kracht in.</p>';return}
  S.pogingen++;
  var okL=Math.abs(l-t.mm/10)<=0.1001,okF=Math.abs(f-t.F)<=t.schaal*0.1+1e-9,c=chips([['Lengte',okL],['Kracht',okF]]);
  if(okL&&okF){
    if(S.pogingen===1)S.goed++; S.gemaakt++;
    fb.innerHTML=c+'<p class="melding goed">'+(S.pogingen===1?'✓ Goed, in één keer!':'✓ Goed!')+'</p>'+uitwerkingMeet();
    sluitAf();return;
  }
  var tips=[];
  if(!okL)tips.push('De lengte klopt nog niet. Leg de nul van de geodriehoek precies op het begin van de pijl. Lees af bij de pijlpunt.');
  if(!okF)tips.push(okL?(S.pogingen>1?'Reken: lengte × '+nl(t.schaal)+' N per cm.':'De lengte is goed, maar de kracht klopt nog niet. Reken met de krachtenschaal.'):'Reken de kracht daarna opnieuw uit met de krachtenschaal.');
  fb.innerHTML=c+'<p class="melding"><b>✗ Nog niet goed.</b></p>'+tips.map(function(x){return '<p class="melding">'+x+'</p>'}).join('');
  $('toon').hidden=false;
}
function controleer(){
  if(S.klaar||S.demo||S.modus!=='oefenen')return;
  if(lvl().meet){controleerMeet();return}
  var t=S.taak,L=lvl(),fb=$('feedback');
  if(P.y<64){fb.innerHTML='<p class="melding">Sleep de pijl eerst naar de tekening.</p>';return}
  S.pogingen++;
  var okP=Math.hypot(P.x-t.punt.x,P.y-t.punt.y)<=(L.punt?6:14);
  var okR=hoekverschil(P.hoek,t.hoek)<=4;
  var okL=Math.abs(P.mm-t.mm)<=(L.geo?1:0);
  var c=chips([['Aangrijpingspunt',okP],['Richting',okR],['Grootte',okL]]);
  if(okP&&okR&&okL){
    if(S.pogingen===1)S.goed++; S.gemaakt++;
    fb.innerHTML=c+'<p class="melding goed">'+(S.pogingen===1?'✓ Goed, in één keer!':'✓ Goed!')+'</p>'+uitwerking();
    sluitAf();return;
  }
  var tips=[],twee=S.pogingen>1;
  if(!okP)tips.push(L.punt?'Zet het begin van de pijl precies op '+t.label+'.':(twee?t.puntHint:'Het aangrijpingspunt klopt nog niet. Op welke plek werkt deze kracht op het voorwerp?'));
  if(!okR)tips.push(twee?'De '+(t.kort||t.kracht.split(' op ')[0])+' wijst '+t.richting+'.':'De richting klopt nog niet.');
  if(!okL){
    if(L.geo)tips.push(twee?'De pijl is te '+(P.mm>t.mm?'lang':'kort')+'. Reken: kracht ÷ '+nl(t.schaal)+' N per cm = lengte in cm.':'De lengte klopt nog niet. Reken uit hoe lang de pijl moet zijn en meet opnieuw.');
    else tips.push('De pijl is nu '+nl(P.mm/10*t.schaal,decimalen(t.schaal))+' N. '+(t.soort==='gegeven'?'Hoe groot moet de kracht zijn?':'Reken eerst uit hoe groot de kracht is.'));
  }
  fb.innerHTML=c+'<p class="melding"><b>✗ Nog niet goed.</b></p>'+tips.map(function(x){return '<p class="melding">'+x+'</p>'}).join('');
  $('toon').hidden=false;
}
function toonUitwerking(){
  if(S.klaar||S.demo)return;var t=S.taak,v=pijlvorm(t.punt.x,t.punt.y,t.hoek,t.mm);
  if(lvl().meet){G.x=t.punt.x;G.y=t.punt.y;G.r=norm(-t.hoek);tekenGeo();S.gemaakt++;
    $('feedback').innerHTML='<p class="melding">De geodriehoek ligt nu goed langs de pijl.</p>'+uitwerkingMeet();sluitAf();return}
  $('oplossing').innerHTML='<line class="opl" x1="'+t.punt.x+'" y1="'+t.punt.y+'" x2="'+r1(v.bx)+'" y2="'+r1(v.by)+'"/><polygon class="oplkop" points="'+v.kop+'"/>';
  S.gemaakt++;
  $('feedback').innerHTML='<p class="melding">De groene stippelpijl is de goede pijl.</p>'+uitwerking();
  sluitAf();
}

/* ---------- vergrootglas (zoals in "Geodriehoek oefenen"): toont het tekenveld eronder 2,2 keer zo groot ---------- */
(function(){
  var lens=$('lens'),use=$('lensUse'),hit=$('lensHit'),btn=$('lensknop'),KL=2.2,Q={x:760,y:190};
  function put(){var vb=svg.viewBox.baseVal;Q.x=Math.max(vb.x,Math.min(vb.x+vb.width,Q.x));Q.y=Math.max(0,Math.min(vb.height,Q.y));
    lens.setAttribute('transform','translate('+r1(Q.x)+' '+r1(Q.y)+')');use.setAttribute('transform','scale('+KL+') translate('+r1(-Q.x)+' '+r1(-Q.y)+')')}
  sleep(hit,function(p){var ox=Q.x-p.x,oy=Q.y-p.y;return function(q){Q.x=q.x+ox;Q.y=q.y+oy;put()}});
  btn.addEventListener('click',function(){var aan=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',String(aan));lens.toggleAttribute('hidden',!aan);put()});
  lensZet=put;put();
})();

/* ---------- stap voor stap (Doe voor en Uitleg) ---------- */
function anim(ms,fn,klaar){
  var g=GEN,t0=null;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)ms=0;
  function f(ts){if(g!==GEN)return;if(t0===null)t0=ts;var k=ms?Math.min(1,(ts-t0)/ms):1,e=k<0.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;fn(e);if(k<1)requestAnimationFrame(f);else klaar()}
  requestAnimationFrame(f);
}
/* ---------- voordoen: ondertitel, handgeschreven notities en oplichtende markering ---------- */
var MINDER=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches),NOTA={regel:0};
function svgEl(n,a,p){var e=document.createElementNS('http://www.w3.org/2000/svg',n),k;for(k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function wisMarkering(){$('markering').innerHTML=''}
function wisNotities(){$('notities').innerHTML='';$('kladblok').innerHTML='';$('kladblok').hidden=true;wisMarkering();NOTA.regel=0;var o=$('ondertitel');o.textContent='';o.hidden=true}
function ondertitel(t){var o=$('ondertitel');o.hidden=false;o.classList.remove('in');void o.offsetWidth;o.textContent=t;o.classList.add('in')}
function markeer(x,y,r){var g=svgEl('g',{'class':'markeer'},$('markering'));svgEl('circle',{'class':'markeer-vlak',cx:r1(x),cy:r1(y),r:r||16},g);svgEl('circle',{'class':'markeer-ring',cx:r1(x),cy:r1(y),r:r||16},g)}
function schrijf(tekst,kl,pos){
  var t,i=0,g=GEN;
  if(pos)t=svgEl('text',{'class':'hand',x:r1(pos.x),y:r1(pos.y)},$('notities'));
  else{var kb=$('kladblok');kb.hidden=false;t=document.createElement('div');kb.appendChild(t)}
  if(MINDER){t.textContent=tekst;setTimeout(function(){if(g===GEN)kl()},150);return}
  (function volg(){if(g!==GEN)return;i++;t.textContent=tekst.slice(0,i);if(i<tekst.length)setTimeout(volg,38);else setTimeout(function(){if(g===GEN)kl()},250)})();
}
function na(){var f=[].slice.call(arguments);return function(kl){var i=0,g=GEN;(function volg(){if(g!==GEN)return;if(i>=f.length){kl();return}f[i++](volg)})()}}
function wacht(ms){return function(kl){var g=GEN;setTimeout(function(){if(g===GEN)kl()},MINDER?Math.min(ms,150):ms)}}
function doe(fn){return function(kl){fn();kl()}}
function schrijfF(t,pos){return function(kl){schrijf(t,kl,pos)}}

/* ---------- inzoomen tijdens het voordoen ---------- */
var CAM=null;
function zetVB(b){CAM=b;svg.setAttribute('viewBox',r1(b.x)+' '+r1(b.y)+' '+r1(b.w)+' '+r1(b.h));lensZet()}
function camNaar(b,ms,kl){var a=CAM||volleBox();anim(ms,function(e){zetVB({x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,w:a.w+(b.w-a.w)*e,h:a.h+(b.h-a.h)*e})},kl||function(){})}
function focusBox(pts,m){
  var F=volleBox(),asp=F.w/F.h,x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;
  pts.forEach(function(q){if(!q)return;x1=Math.min(x1,q.x);y1=Math.min(y1,q.y);x2=Math.max(x2,q.x);y2=Math.max(y2,q.y)});
  var w=Math.min(F.w,Math.max(420,F.w*0.45,(x2-x1)+2*m,((y2-y1)+2*m)*asp)),h=w/asp,cx=(x1+x2)/2,cy=(y1+y2)/2;
  return{x:Math.max(F.x,Math.min(F.x+F.w-w,cx-w/2)),y:Math.max(F.y,Math.min(F.y+F.h-h,cy-h/2)),w:w,h:h};
}
function zoom(pts,m){return function(kl){camNaar(focusBox(pts,m||110),1000,kl)}}
function volleBox(){return metGeo()?{x:-140,y:0,w:1040,h:580}:{x:300,y:0,w:600,h:580}}
function wachttijd(t){return Math.min(4500,1200+t.length*28)}
function stapGeo(naar,r){return function(kl){var a={x:G.x,y:G.y,r:G.r},dr=((r-a.r)%360+540)%360-180;
  anim(1200,function(e){G.x=a.x+(naar.x-a.x)*e;G.y=a.y+(naar.y-a.y)*e;G.r=norm(a.r+dr*e);tekenGeo()},kl)}}
function stapNaar(q){return function(kl){var a={x:P.x,y:P.y};anim(1100,function(e){P.x=a.x+(q.x-a.x)*e;P.y=a.y+(q.y-a.y)*e;tekenPijl()},kl)}}
function stapDraai(h){return function(kl){var a=P.hoek,d=((h-a)%360+540)%360-180;anim(1000,function(e){P.hoek=norm(a+d*e);tekenPijl()},function(){P.hoek=norm(h);tekenPijl();kl()})}}
function stapLengte(mm){return function(kl){var a=P.mm;anim(1500,function(e){P.mm=a+(mm-a)*e;tekenPijl()},function(){P.mm=mm;tekenPijl();kl()})}}
function bouwStappen(){
  var t=S.taak,L=lvl(),st=[],F=nl(t.F)+' N',cm=nl(t.mm/10,1),p=t.punt,a=rad(t.hoek),tip={x:p.x+Math.cos(a)*t.mm/10*U,y:p.y-Math.sin(a)*t.mm/10*U};
  function stap(x,doe){st.push({tekst:x,doe:doe||function(k){k()}})}
  function mk(q,r){return doe(function(){markeer(q.x,q.y,r)})}
  if(L.meet){
    stap('Leg de geodriehoek langs de pijl. De nul (het rode stipje) ligt op het begin van de pijl.',na(zoom([p,tip],100),mk(p,14),stapGeo(p,norm(-t.hoek))));
    stap('Lees de lengte af bij de pijlpunt: de pijl is '+cm+' cm lang.',na(mk(tip,14),wacht(500),schrijfF('lengte = '+cm+' cm'),doe(function(){$('inLengte').value=cm})));
    stap('Reken om met de krachtenschaal: '+cm+' cm × '+nl(t.schaal)+' N per cm = '+F+'.',na(schrijfF('F = '+cm+' cm × '+nl(t.schaal)+' N/cm'),schrijfF('F = '+F),doe(function(){$('inKracht').value=nl(t.F)})));
    return st;
  }
  var naam=t.kracht.split(' op ')[0];naam=naam.charAt(0).toUpperCase()+naam.slice(1);
  stap('Welke kracht teken je? De '+t.kracht+'.',na(zoom([p,tip],100),mk(p,46),wacht(600),schrijfF(naam)));
  stap('Zoek het aangrijpingspunt. '+t.puntHint,na(doe(function(){S.toonPunt=true;tekenPunt()}),mk(p,14),wacht(400),schrijfF('← aangrijpingspunt '+t.label,{x:p.x+24,y:p.y+8})));
  if(t.soort==='gegeven')stap('De kracht is gegeven: '+F+'.',schrijfF('F = '+F+' (gegeven)'));
  else{
    stap('Reken de zwaartekracht uit. F = m × g = '+nl(t.m)+' kg × 10 N/kg = '+F+'.',na(schrijfF('Fz = m × g'),schrijfF('Fz = '+nl(t.m)+' kg × 10 N/kg'),schrijfF('Fz = '+F)));
    if(t.soort==='even')stap(t.obj+' beweegt niet. Dan is de '+t.kort+' even groot als de zwaartekracht: '+F+'.',schrijfF(t.kort+' = Fz = '+F));
  }
  stap('Reken uit hoe lang de pijl wordt: '+F+' ÷ '+nl(t.schaal)+' N per cm = '+cm+' cm.',na(schrijfF('lengte = '+F+' ÷ '+nl(t.schaal)+' N/cm'),schrijfF('lengte = '+cm+' cm')));
  stap('Zet het begin van de pijl op het aangrijpingspunt '+t.label+'.',na(mk(p,14),stapNaar(p)));
  stap('Draai de pijl. De kracht wijst '+t.richting+'.',na(stapDraai(t.hoek),mk(tip,12)));
  stap('Leg de geodriehoek langs de pijl, met de nul op '+t.label+'.',na(mk(p,14),stapGeo(p,norm(-t.hoek))));
  stap('Maak de pijl '+cm+' cm lang. Lees de lengte af op de geodriehoek'+(L.getal?'. Het getal bij de pijl wordt '+F+'.':'.'),na(stapLengte(t.mm),mk(tip,14)));
  return st;
}
function volgendeStap(){
  var d=S.demo;if(!d||d.bezig)return;
  var s=d.st[d.i],li=document.createElement('li');li.textContent=s.tekst;$('stappenlijst').appendChild(li);wisMarkering();ondertitel(s.tekst);
  d.bezig=true;$('doevoor').disabled=true;
  s.doe(function(){
    d.bezig=false;d.i++;$('doevoor').disabled=false;
    if(d.i>=d.st.length){
      S.demo=null;wisMarkering();var p=document.createElement('p');p.className='melding goed';
      if(S.modus==='uitleg'){p.textContent='✓ Klaar. Kies Ander voorbeeld, of ga naar Oefenen.';$('doevoor').textContent='Stap voor stap';S.afgespeeld=true}
      else{p.textContent='✓ Klaar. Probeer de volgende opgave zelf.';S.gemaakt++}
      $('feedback').appendChild(p);sluitAf();zetAfspeelKnop();camNaar(volleBox(),1200);
    } else{$('doevoor').textContent='Volgende stap ('+(d.i+1)+' van '+d.st.length+')';if(d.auto)S.wacht=setTimeout(function(){if(S.demo===d&&d.auto)volgendeStap()},wachttijd(s.tekst))}
  });
}
function doeVoor(auto){
  if(S.demo){clearTimeout(S.wacht);volgendeStap();return}
  if(S.klaar&&S.modus!=='uitleg')return;
  if(!metGeo())S.geoAan=true;
  if(S.modus==='uitleg')$('samenvatting').open=false;
  toonOpgave();
  S.demo={st:bouwStappen(),i:0,bezig:false,auto:auto===true};zetAfspeelKnop();tekenPijl();
  $('controleer').disabled=true;$('controleer').className='knop';$('doevoor').className=S.modus==='uitleg'?'knop':'knop hoofd';
  $('feedback').innerHTML='<p class="melding">'+(S.modus==='uitleg'?'Zo teken je deze kracht.':'Zo los je deze opgave op.')+(S.demo.auto?' De uitleg speelt vanzelf af.':' Klik steeds op Volgende stap.')+'</p><ol class="uitleg" id="stappenlijst"></ol>';
  volgendeStap();
}

/* ---------- vrij proberen ---------- */
var VRIJ=[['Leeg vel',function(){return ''}],['Gewichtje aan een krachtmeter',sKrachtmeter],['Doos op een tafel',sDoos],['Lamp aan het plafond',sLamp],['Kar',sKar],['Slee aan een touw',function(){return sSlee(30)}],['Blok op een helling',function(){return sHelling(25)}],['Boot op het water',sBoot]];
var SCHALEN=[0.1,0.2,0.5,1,2,5,10,20,50,100,500,1000];
$('vrijScene').innerHTML=VRIJ.map(function(v,i){return '<option value="'+i+'"'+(i===1?' selected':'')+'>'+v[0]+'</option>'}).join('');
$('vrijSchaal').innerHTML=SCHALEN.map(function(v){return '<option value="'+v+'"'+(v===0.2?' selected':'')+'>'+nl(v)+' N</option>'}).join('');
function richtingWoord(h){var k=Math.round(h);if(k===0||k===360)return 'naar rechts';if(k===90)return 'omhoog';if(k===180)return 'naar links';if(k===270)return 'omlaag';return k+'° (schuin)'}
function vrijMeting(){
  if(!S.taak)return;var s=S.taak.schaal;
  $('vrijMeting').innerHTML='<div><dt>Lengte van de pijl</dt><dd>'+nl(P.mm/10,1)+' cm</dd></div><div><dt>Kracht</dt><dd>'+nl(P.mm/10*s,decimalen(s))+' N</dd></div><div><dt>Richting</dt><dd>'+richtingWoord(P.hoek)+'</dd></div><div><dt>Rekensom</dt><dd>'+nl(P.mm/10,1)+' cm × '+nl(s)+' N per cm</dd></div>';
}
function toonVrij(){
  GEN++;S.demo=null;S.klaar=false;wisNotities();zetAfspeelKnop();
  S.taak={scene:VRIJ[+$('vrijScene').value][1](),schaal:+$('vrijSchaal').value,punt:null};
  zetGeo();$('traytekst').textContent='Sleep de pijl naar de tekening';
  $('scene').innerHTML=S.taak.scene;$('oplossing').innerHTML='';$('punten').innerHTML='';
  parkeer();
}
$('vrijScene').addEventListener('change',function(){S.taak.scene=VRIJ[+this.value][1]();$('scene').innerHTML=S.taak.scene});
$('vrijSchaal').addEventListener('change',function(){S.taak.schaal=+this.value;tekenPijl()});
$('vrijGetal').addEventListener('change',function(){S.vrijGetal=this.checked;tekenPijl()});

/* ---------- tabbladen ---------- */
function maakVoorbeeld(eerste){
  var d=eerste?OPGAVEN[0]():OPGAVEN[Math.floor(Math.random()*OPGAVEN.length)]();
  d.mm=eerste?30:kies(d.maxL>=5?[20,25,30,35,40]:[20,25,30,35]);d.schaal=eerste?0.2:kies(d.schalen);
  d.F=Math.round(d.mm*d.schaal*100)/1000;d.m=Math.round(d.F*100)/1000;d.mStr=d.m<1?nl(d.m*1000)+' g':nl(d.m)+' kg';
  d.tekst=d.intro(d.soort==='gegeven'?nl(d.F)+' N':d.mStr);return d;
}
function zetModus(m,metHash){
  S.modus=m;GEN++;S.demo=null;
  [].forEach.call(document.querySelectorAll('.tab'),function(b){b.setAttribute('aria-selected',String(b.dataset.m===m))});
  var oef=m==='oefenen',uit=m==='uitleg',vrij=m==='vrij';
  $('niveaus').hidden=!oef;$('blokUitleg').hidden=!uit;$('blokVrij').hidden=!vrij;
  ['kop','tekst','opdracht','gegevens','knoppen','feedback'].forEach(function(id){$(id).hidden=vrij});
  ['tip','controleer','volgende','opnieuw','score'].forEach(function(id){$(id).hidden=!oef});
  $('ander').hidden=!uit;$('afspelen').hidden=!uit;$('invoer').hidden=true;
  if(metHash){try{history.replaceState(null,'',oef?'#niveau'+S.niveau:'#'+m)}catch(e){}}
  if(oef)nieuweOpgave();
  else if(uit){S.taak=maakVoorbeeld(!S.voorbeeldGehad);S.voorbeeldGehad=true;toonOpgave()}
  else toonVrij();
}
[].forEach.call(document.querySelectorAll('.tab'),function(b){b.addEventListener('click',function(){zetModus(b.dataset.m,true)})});

$('controleer').addEventListener('click',controleer);
$('toon').addEventListener('click',toonUitwerking);
$('doevoor').addEventListener('click',doeVoor);
/* ---------- afspelen: de hele uitleg vanzelf van begin tot eind ---------- */

var ICOON={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',pauze:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',replay:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1.5L7 6l5 4.5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>'};
function zetAfspeelKnop(){var b=$('afspelen'),o=$('speelknop'),st=S.demo?(S.demo.auto?'pauze':'play'):(S.afgespeeld?'replay':'play');
  b.textContent=st==='pauze'?'Pauzeer':(S.demo?'Verder afspelen':(S.afgespeeld?'Opnieuw afspelen':'Afspelen'));
  o.innerHTML=ICOON[st];o.setAttribute('aria-label',st==='pauze'?'Pauzeer de uitleg':(st==='replay'?'Speel de uitleg opnieuw af':'Speel de uitleg af'));o.title=o.getAttribute('aria-label');
  o.hidden=!(S.modus==='uitleg'||S.demo)}
function speelPauze(){
  if(S.demo){S.demo.auto=!S.demo.auto;clearTimeout(S.wacht);if(S.demo.auto&&!S.demo.bezig)volgendeStap();zetAfspeelKnop();return}
  doeVoor(true);
}
$('afspelen').addEventListener('click',speelPauze);$('speelknop').addEventListener('click',speelPauze);
(function(){var n=$('vervolg');if(n&&/claude/i.test(location.hostname))n.hidden=true})();

$('ander').addEventListener('click',function(){S.taak=maakVoorbeeld(false);toonOpgave()});
$('geoknop').addEventListener('click',function(){S.geoAan=!S.geoAan;zetGeo();if(P.y<64)parkeer();else{grens();tekenPijl()}});
['inLengte','inKracht'].forEach(function(id){$(id).addEventListener('keydown',function(e){if(e.key==='Enter')controleer()})});
$('opnieuw').addEventListener('click',function(){if(S.klaar){S.taak=maak(S.volgorde[S.pos]);toonOpgave()}else{parkeer();$('feedback').innerHTML=''}});
$('volgende').addEventListener('click',function(){S.pos++;S.nr++;nieuweOpgave()});
function kiesNiveau(n,metHash){
  S.niveau=n;
  [].forEach.call(document.querySelectorAll('.niveau'),function(b){b.setAttribute('aria-pressed',String(+b.dataset.n===n))});
  if(metHash){try{history.replaceState(null,'','#niveau'+n)}catch(e){}}
  if(S.taak&&S.modus==='oefenen')toonOpgave();
}
[].forEach.call(document.querySelectorAll('.niveau'),function(b){b.addEventListener('click',function(){kiesNiveau(+b.dataset.n,true)})});

var h=location.hash||'',m=/^#niveau([1-5])$/.exec(h);
kiesNiveau(m?+m[1]:1,false);
zetModus(h==='#vrij'?'vrij':(h==='#uitleg'?'uitleg':'oefenen'),false);
window.KT={S:S,P:P,G:G,toon:function(i){S.taak=maak(i);toonOpgave()},teken:function(){tekenPijl();tekenGeo()},controleer:controleer,modus:zetModus};
})();
