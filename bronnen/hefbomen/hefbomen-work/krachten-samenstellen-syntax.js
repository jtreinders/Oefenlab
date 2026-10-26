
(function(){
"use strict";
var U=32,NS='http://www.w3.org/2000/svg',SUB=['','₁','₂','₃'];
var $=function(id){return document.getElementById(id)};
var svg=$('veld');
function el(n,a,p){var e=document.createElementNS(NS,n),k;for(k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function set(e,o){for(var k in o)e.setAttribute(k,o[k])}
function nl(x,d){return (d==null?String(Math.round(x*1000)/1000):x.toFixed(d)).replace('.',',')}
function rad(d){return d*Math.PI/180}
function kies(a){return a[Math.floor(Math.random()*a.length)]}
function reeks(a,b,s){var r=[];for(var i=a;i<=b;i+=s)r.push(i);return r}
function r1(x){return Math.round(x*10)/10}
function norm(a){return ((a%360)+360)%360}
function hv(a,b){return Math.abs(((a-b)%360+540)%360-180)}
function pol(o,a,len){return{x:o.x+len*Math.cos(rad(a)),y:o.y-len*Math.sin(rad(a))}}
function afst(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function hoekVan(a,b){return norm(Math.atan2(-(b.y-a.y),b.x-a.x)*180/Math.PI)}
function dLijn(p,l){var dx=l.x2-l.x1,dy=l.y2-l.y1,n=Math.hypot(dx,dy)||1;return Math.abs((p.x-l.x1)*dy-(p.y-l.y1)*dx)/n}
function dSeg(p,l){var dx=l.x2-l.x1,dy=l.y2-l.y1,n=dx*dx+dy*dy||1,k=Math.max(0,Math.min(1,((p.x-l.x1)*dx+(p.y-l.y1)*dy)/n));return Math.hypot(p.x-l.x1-k*dx,p.y-l.y1-k*dy)}

/* ---------- toestand ---------- */
var S={modus:'oefenen',schat:null,vrij:{para:true,kop:false,derde:false,ahoek:20},sec:'lijn',sub:'reken',hulp:'auto',ctx:false,geoAan:false,taak:null,klaar:false,pogingen:0,goed:0,gemaakt:0,nr:1,richting:null,lijnAan:false};
var R=[],L=[],K=null,G={x:126,y:330,r:0},GEN=0,lensZet=function(){};
function tweeD(){return S.sec!=='lijn'}
function metLijnen(){return S.sec==='para'||S.sec==='ontbind'}
function metGeo(){return S.geoAan||(metLijnen()&&S.hulp==='geo')}
function x0(){return metGeo()?-140:300}

/* ---------- pijlvormen ---------- */
function pijlvorm(x,y,hoek,mm){
  var a=rad(hoek),len=mm/10*U,dx=Math.cos(a),dy=-Math.sin(a),tx=x+dx*len,ty=y+dy*len,hl=Math.min(15,len*0.6),bx=tx-dx*hl,by=ty-dy*hl,w=6;
  return{tx:tx,ty:ty,bx:bx,by:by,dx:dx,dy:dy,kop:r1(tx)+','+r1(ty)+' '+r1(bx-dy*w)+','+r1(by+dx*w)+' '+r1(bx+dy*w)+','+r1(by-dx*w)};
}
function vastePijl(a){
  var v=pijlvorm(a.x,a.y,a.hoek,a.mm),t='<g style="--c:var(--'+a.kl+')"><line class="p-lijn" x1="'+r1(a.x)+'" y1="'+r1(a.y)+'" x2="'+r1(v.bx)+'" y2="'+r1(v.by)+'"/><polygon class="p-kop" points="'+v.kop+'"/>';
  if(a.lab)t+='<text class="p-label" text-anchor="'+(v.dx>0?'start':'end')+'" x="'+r1(a.x)+'" y="'+r1(a.y+(a.lab>0?-11:24))+'">'+a.label+'</text>';
  else if(a.zij&&Math.abs(v.dx)<=0.3)t+='<text class="p-label" text-anchor="'+(a.zij>0?'start':'end')+'" x="'+r1(v.tx+a.zij*10)+'" y="'+r1((a.y+v.ty)/2+5)+'">'+a.label+'</text>';
  else t+='<text class="p-label" text-anchor="'+(v.dx>0.3?'start':(v.dx<-0.3?'end':'middle'))+'" x="'+r1(v.tx+v.dx*12)+'" y="'+r1(v.ty+v.dy*14+5)+'">'+a.label+'</text>';
  return t+'</g>';
}
function groenePijl(o,d){var h=hoekVan(o,d),v=pijlvorm(o.x,o.y,h,afst(o,d)/U*10);
  return '<line class="opl" x1="'+r1(o.x)+'" y1="'+r1(o.y)+'" x2="'+r1(v.bx)+'" y2="'+r1(v.by)+'"/><polygon class="oplkop" points="'+v.kop+'"/>'}

/* ---------- opgaven ---------- */
function L4(a,b,c,d,k){return '<line class="'+(k||'lijn')+'" x1="'+r1(a)+'" y1="'+r1(b)+'" x2="'+r1(c)+'" y2="'+r1(d)+'"/>'}
function poppetje(x,y,s,hx,hy){ /* voeten op (x,y), leunt naar kant s, handen naar (hx,hy) */
  var sx=x+s*12,sy=y-54;
  return L4(x,y-24,sx,sy)+L4(x,y-24,x-s*14,y)+L4(x,y-24,x+s*6,y)+L4(sx,sy+4,hx,hy)+'<circle class="f-karton rand" cx="'+(x+s*15)+'" cy="'+(y-65)+'" r="9"/>';
}
function blok(O){return '<rect class="f-staal rand" x="'+(O.x-22)+'" y="'+(O.y-32)+'" width="44" height="64" rx="4"/>'}
function kar(O){return L4(O.x-250,O.y+62,O.x+250,O.y+62)+'<rect class="f-rood rand" x="'+(O.x-48)+'" y="'+(O.y-34)+'" width="96" height="68" rx="6"/>'+
  '<circle class="f-ink" cx="'+(O.x-26)+'" cy="'+(O.y+44)+'" r="18"/><circle class="f-staal" cx="'+(O.x-26)+'" cy="'+(O.y+44)+'" r="6"/><circle class="f-ink" cx="'+(O.x+26)+'" cy="'+(O.y+44)+'" r="18"/><circle class="f-staal" cx="'+(O.x+26)+'" cy="'+(O.y+44)+'" r="6"/>'}
function touw(nl_,nr){return function(O){var t=L4(O.x-280,O.y+54,O.x+280,O.y+54)+L4(O.x-262,O.y,O.x+262,O.y,'lijn dik')+'<path class="f-rood rand" d="M'+O.x+','+O.y+' L'+(O.x-9)+','+(O.y+26)+' L'+(O.x+9)+','+(O.y+26)+' Z"/>',k;
  for(k=0;k<nl_;k++)t+=poppetje(O.x-170-k*46,O.y+54,-1,O.x-150-k*46,O.y);
  for(k=0;k<nr;k++)t+=poppetje(O.x+170+k*46,O.y+54,1,O.x+150+k*46,O.y);
  return t}}
function fiets(O){var x=O.x,y=O.y,t=L4(x-250,y+66,x+250,y+66);
  t+='<circle class="lijn dik" cx="'+(x-45)+'" cy="'+(y+36)+'" r="30"/><circle class="lijn dik" cx="'+(x+45)+'" cy="'+(y+36)+'" r="30"/>';
  t+=L4(x-45,y+36,x-15,y-12,'lijn dik')+L4(x-15,y-12,x+30,y-12,'lijn dik')+L4(x+30,y-12,x+45,y+36,'lijn dik')+L4(x-15,y-12,x,y+36,'lijn dik')+L4(x,y+36,x-45,y+36,'lijn dik')+L4(x,y+36,x+30,y-12,'lijn dik')+L4(x+30,y-12,x+27,y-24,'lijn dik')+L4(x+20,y-24,x+36,y-24,'lijn dik');
  t+=L4(x-22,y-16,x-6,y-16,'lijn dik')+L4(x-15,y-20,x+12,y-58)+L4(x+12,y-54,x+32,y-24)+L4(x-15,y-20,x+10,y+6)+L4(x+10,y+6,x+2,y+36)+'<circle class="f-karton rand" cx="'+(x+18)+'" cy="'+(y-70)+'" r="9"/>';
  return t}
function para(O){var x=O.x,y=O.y,t='<path class="f-rood rand" d="M'+(x-84)+','+(y-100)+' A84 62 0 0 1 '+(x+84)+','+(y-100)+' Q'+(x+56)+','+(y-112)+' '+(x+28)+','+(y-100)+' Q'+x+','+(y-112)+' '+(x-28)+','+(y-100)+' Q'+(x-56)+','+(y-112)+' '+(x-84)+','+(y-100)+' Z"/>';
  [-84,-28,28,84].forEach(function(d){t+=L4(x+d,y-100,x,y-12,'dun')});
  t+=L4(x-28,y-100,x-18,y-160,'dun')+L4(x+28,y-100,x+18,y-160,'dun');
  return t+L4(x,y-12,x,y+16)+L4(x,y+16,x-8,y+38)+L4(x,y+16,x+8,y+38)+L4(x,y-8,x-10,y-26)+L4(x,y-8,x+10,y-26)+'<circle class="f-karton rand" cx="'+x+'" cy="'+(y-20)+'" r="8"/>'}
function lift(O){var x=O.x,y=O.y,t=L4(x-70,66,x-70,596,'dun')+L4(x+70,66,x+70,596,'dun')+L4(x-90,70,x+90,70)+'<circle class="f-staal rand" cx="'+x+'" cy="82" r="11"/>'+L4(x,93,x,y-50);
  for(var k=120;k<590;k+=60)t+=L4(x-70,k,x-62,k,'dun')+L4(x+62,k,x+70,k,'dun');
  return t+'<rect class="f-staal rand" x="'+(x-44)+'" y="'+(y-50)+'" width="88" height="100" rx="3"/><rect class="f-karton rand" x="'+(x-32)+'" y="'+(y-36)+'" width="64" height="78"/>'+L4(x,y-36,x,y+42)+L4(x-44,y-44,x+44,y-44,'dun')}
function raket(O){var x=O.x,y=O.y;
  return '<path class="f-licht rand" d="M'+(x-13)+','+(y+52)+' Q'+(x-16)+','+(y+80)+' '+x+','+(y+104)+' Q'+(x+16)+','+(y+80)+' '+(x+13)+','+(y+52)+' Z"/>'+
  '<path class="f-rood rand" d="M'+(x-18)+','+(y+14)+' L'+(x-38)+','+(y+52)+' L'+(x-18)+','+(y+46)+' Z"/><path class="f-rood rand" d="M'+(x+18)+','+(y+14)+' L'+(x+38)+','+(y+52)+' L'+(x+18)+','+(y+46)+' Z"/>'+
  '<path class="f-staal rand" d="M'+(x-18)+','+(y+52)+' L'+(x-18)+','+(y-30)+' Q'+(x-18)+','+(y-62)+' '+x+','+(y-82)+' Q'+(x+18)+','+(y-62)+' '+(x+18)+','+(y-30)+' L'+(x+18)+','+(y+52)+' Z"/>'+
  '<circle class="f-karton rand" cx="'+x+'" cy="'+(y-28)+'" r="8"/>'+L4(x-18,y+30,x+18,y+30,'dun')+L4(x-18,y-46,x+18,y-46,'dun')}
function ballon(O){var x=O.x,y=O.y;
  return L4(x-34,y-74,x-16,y-18,'dun')+L4(x+34,y-74,x+16,y-18,'dun')+L4(x-12,y-66,x-6,y-18,'dun')+L4(x+12,y-66,x+6,y-18,'dun')+
  '<path class="f-rood rand" d="M'+(x-34)+','+(y-74)+' Q'+(x-86)+','+(y-120)+' '+(x-70)+','+(y-170)+' A72 62 0 0 1 '+(x+70)+','+(y-170)+' Q'+(x+86)+','+(y-120)+' '+(x+34)+','+(y-74)+' Z"/>'+
  '<path class="dun" d="M'+(x-12)+','+(y-74)+' Q'+(x-40)+','+(y-150)+' '+(x-14)+','+(y-222)+'"/><path class="dun" d="M'+(x+12)+','+(y-74)+' Q'+(x+40)+','+(y-150)+' '+(x+14)+','+(y-222)+'"/>'+
  '<rect class="f-hout rand" x="'+(x-16)+'" y="'+(y-18)+'" width="32" height="36" rx="3"/>'+L4(x-16,y-6,x+16,y-6,'dun')+L4(x-16,y+6,x+16,y+6,'dun')}
var LIJN=[
 {af:48,schalen:[10,20,50],r:[1,1],pos:1,scene:kar,tekst:function(f){return 'Sem trekt een kar naar rechts met '+f(0)+'. Noor duwt de kar in dezelfde richting met '+f(1)+'.'}},
 {af:48,schalen:[10,20,50],r:[1,-1],pos:1,scene:kar,tekst:function(f){return 'Sem trekt een kar naar rechts met '+f(0)+'. De wrijvingskracht '+f(1)+' werkt naar links.'}},
 {af:48,schalen:[10,20,50],r:[1,1,-1],pos:1,scene:kar,tekst:function(f){return 'Sem trekt een kar naar rechts met '+f(0)+' en Noor duwt mee met '+f(1)+'. De wrijvingskracht '+f(2)+' werkt naar links.'}},
 {af:8,schalen:[200,500],r:[-1,1],scene:touw(1,1),tekst:function(f){return 'Twee leerlingen doen aan touwtrekken. Mila trekt naar links met '+f(0)+', Daan trekt naar rechts met '+f(1)+'.'}},
 {af:8,schalen:[200,500],r:[-1,-1,1],scene:touw(2,1),tekst:function(f){return 'Bij het touwtrekken trekken Lars en Emma samen naar links met '+f(0)+' en '+f(1)+'. Daan trekt in zijn eentje naar rechts met '+f(2)+'.'}},
 {af:8,schalen:[200,500],r:[-1,1,1],scene:touw(1,2),tekst:function(f){return 'Bij het touwtrekken trekt Mila naar links met '+f(0)+'. Sem en Noor trekken samen naar rechts met '+f(1)+' en '+f(2)+'.'}},
 {af:82,schalen:[10,20],r:[1,-1,-1],pos:1,scene:fiets,tekst:function(f){return 'Een fietser trapt stevig door. De voorwaartse kracht is '+f(0)+'. De luchtweerstand '+f(1)+' en de rolweerstand '+f(2)+' werken tegen.'}},
 {as:'v',af:42,schalen:[200],r:[-1,1],scene:para,tekst:function(f){return 'Een parachutist is onderweg naar beneden. De zwaartekracht is '+f(0)+', de luchtweerstand is '+f(1)+'.'}},
 {as:'v',af:52,schalen:[2000,5000],r:[1,-1],scene:lift,tekst:function(f){return 'Een lift hangt aan een kabel. De kabel trekt de lift omhoog met '+f(0)+'. De zwaartekracht op de lift is '+f(1)+'.'}},
 {as:'v',af:84,schalen:[10000,20000],r:[1,-1,-1],pos:1,scene:raket,tekst:function(f){return 'Een raket stijgt op. De stuwkracht is '+f(0)+'. De zwaartekracht '+f(1)+' en de luchtweerstand '+f(2)+' werken omlaag.'}},
 {as:'v',af:20,schalen:[1000,2000],r:[1,-1],scene:ballon,tekst:function(f){return 'Een heteluchtballon zweeft boven het land. De opwaartse kracht is '+f(0)+', de zwaartekracht is '+f(1)+'.'}}
];
function maakLijn(){
  var O={x:600,y:300},c=S.ctx?kies(LIJN):null,schaal=kies(c?c.schalen:[10,20,50]),v=!!c&&c.as==='v',af=c?c.af:22,hp=v?90:0,kr,res;
  do{
    var rs=c?c.r:(Math.random()<0.3?[kies([1,-1]),kies([1,-1]),kies([1,-1])]:[kies([1,-1]),kies([1,-1])]);
    kr=rs.map(function(r){return{mm:kies(reeks(10,35,5)),r:r}});
    res=kr.reduce(function(s,k){return s+k.r*k.mm},0);
  }while(res===0||Math.abs(res)>55||(c&&c.pos&&res<=0));
  var t={O:O,schaal:schaal,res:res,vast:[],doel:[pol(O,hp,res/10*U)],tol:2,label:'Z',krachten:kr,hoekPos:hp,rw:v?{r:'omhoog',l:'omlaag'}:{r:'naar rechts',l:'naar links'}};
  [1,-1].forEach(function(r){var g=kr.filter(function(k){return k.r===r});g.forEach(function(k,j){k.d=(j-(g.length-1)/2)*30;k.zij=g.length===1?1:(j===0?-1:1)})});
  kr.forEach(function(k,j){k.F=k.mm/10*schaal;var s=pol(O,hp,k.r*af);if(v)s.x+=k.d;else s.y+=k.d;
    t.vast.push({x:s.x,y:s.y,hoek:k.r>0?hp:hp+180,mm:k.mm,kl:'k'+(j+1),zij:k.zij,lab:(c&&c.af<=8)?(k.d>0?-1:1):0,label:'F'+SUB[j+1]+' = '+nl(k.F)+' N'})});
  var f=function(j){return 'F'+SUB[j+1]+' = '+nl(kr[j].F)+' N'};
  t.tekst=c?c.tekst(f):'Op een voorwerp werken '+(kr.length===2?'twee':'drie')+' krachten: '+kr.map(function(k,j){return f(j)+' '+(k.r>0?t.rw.r:t.rw.l)}).join(', ').replace(/, ([^,]*)$/,' en $1')+'.';
  t.scene=c?c.scene(O):blok(O);
  t.Fres=Math.abs(res)/10*schaal;t.richting=res>0?'r':'l';
  t.invoer=[{label:'Resulterende kracht',waarde:t.Fres,tol:0.01}];
  return t;
}
/* 2D: trekkers aan het eind van een touw */
function trekkers(O,as,kl){return as.map(function(a){var p=pol(O,a,222);return L4(O.x,O.y,p.x,p.y,'dun')+'<g transform="translate('+r1(p.x)+' '+r1(p.y)+') rotate('+(-a)+')"><path class="'+kl+' rand" d="M0,-11 L30,-11 Q46,0 30,11 L0,11 Z"/><circle class="f-ink" cx="16" cy="0" r="4"/></g>'}).join('')}
var TWEED={
 schip:{b:0,O:[520,330],scene:function(O,as){return trekkers(O,as,'f-rood')+'<path class="f-hout rand" d="M'+O.x+','+O.y+' L'+(O.x-55)+','+(O.y-30)+' L'+(O.x-175)+','+(O.y-30)+' Q'+(O.x-200)+','+O.y+' '+(O.x-175)+','+(O.y+30)+' L'+(O.x-55)+','+(O.y+30)+' Z"/><rect class="f-karton rand" x="'+(O.x-150)+'" y="'+(O.y-14)+'" width="60" height="28" rx="3"/><circle class="f-staal rand" cx="'+(O.x-70)+'" cy="'+O.y+'" r="8"/>'},
   tekst:function(w){return 'Twee sleepboten trekken aan een schip (van boven gezien). De krachten zijn '+w+'.'}},
 stam:{b:0,O:[520,330],scene:function(O,as){return trekkers(O,as,'f-karton')+'<rect class="f-hout rand" x="'+(O.x-190)+'" y="'+(O.y-20)+'" width="186" height="40" rx="20"/><ellipse class="f-karton rand" cx="'+(O.x-16)+'" cy="'+O.y+'" rx="10" ry="19"/><ellipse class="dun" cx="'+(O.x-16)+'" cy="'+O.y+'" rx="5" ry="10"/>'+L4(O.x-170,O.y-8,O.x-60,O.y-8,'dun')+L4(O.x-150,O.y+7,O.x-40,O.y+7,'dun')+'<circle class="lijn" cx="'+O.x+'" cy="'+O.y+'" r="5"/>'},
   tekst:function(w){return 'Twee paarden slepen samen een boomstam (van boven gezien). Ze trekken met '+w+'.'}},
 slee:{b:0,O:[520,330],scene:function(O,as){return trekkers(O,as,'f-karton')+'<rect class="f-karton rand" x="'+(O.x-170)+'" y="'+(O.y-30)+'" width="160" height="60" rx="6"/>'+L4(O.x-160,O.y-12,O.x-20,O.y-12,'dun')+L4(O.x-160,O.y+12,O.x-20,O.y+12,'dun')+L4(O.x-180,O.y-34,O.x-4,O.y-34,'lijn dik')+L4(O.x-180,O.y+34,O.x-4,O.y+34,'lijn dik')+L4(O.x-10,O.y,O.x,O.y)},
   tekst:function(w){return 'Twee honden trekken een slee (van boven gezien). Ze trekken met '+w+'.'}},
 auto:{b:180,O:[690,330],scene:function(O,as){var x=O.x,y=O.y;return trekkers(O,as,'f-staal')+'<rect class="f-ink" x="'+(x+22)+'" y="'+(y-42)+'" width="28" height="10" rx="3"/><rect class="f-ink" x="'+(x+22)+'" y="'+(y+32)+'" width="28" height="10" rx="3"/><rect class="f-ink" x="'+(x+112)+'" y="'+(y-42)+'" width="28" height="10" rx="3"/><rect class="f-ink" x="'+(x+112)+'" y="'+(y+32)+'" width="28" height="10" rx="3"/>'+
     '<rect class="f-rood rand" x="'+(x+6)+'" y="'+(y-36)+'" width="150" height="72" rx="14"/><path class="f-staal rand" d="M'+(x+48)+','+(y-28)+' L'+(x+66)+','+(y-22)+' L'+(x+66)+','+(y+22)+' L'+(x+48)+','+(y+28)+' Z"/><rect class="f-staal rand" x="'+(x+118)+'" y="'+(y-24)+'" width="12" height="48" rx="3"/>'+L4(x+66,y-22,x+118,y-24,'dun')+L4(x+66,y+22,x+118,y+24,'dun')+L4(x,y,x+6,y)},
   tekst:function(w){return 'Een auto zit vast in de modder. Twee tractoren trekken hem los (van boven gezien) met '+w+'.'}},
 lamp:{b:90,O:[600,400],scene:function(O,as){var t='<rect class="f-grond rand" x="320" y="80" width="560" height="10"/>',x;for(x=330;x<880;x+=20)t+=L4(x,80,x+8,72,'dun');
     as.forEach(function(a){var p=pol(O,a,(O.y-90)/Math.sin(rad(a)));t+=L4(O.x,O.y,p.x,p.y)+'<circle class="f-ink" cx="'+r1(p.x)+'" cy="90" r="4"/>'});
     return t+L4(O.x,O.y,O.x,O.y+34)+'<circle class="f-licht rand" cx="'+O.x+'" cy="'+(O.y+92)+'" r="13"/><path class="f-rood rand" d="M'+(O.x-24)+','+(O.y+34)+' L'+(O.x+24)+','+(O.y+34)+' L'+(O.x+48)+','+(O.y+88)+' L'+(O.x-48)+','+(O.y+88)+' Z"/>'},
   tekst:function(w){return 'Een zware lamp hangt aan twee kabels aan het plafond. De spankrachten in de kabels zijn '+w+'.'}},
 mast:{b:270,O:[600,150],scene:function(O,as){var t='<rect class="f-grond rand" x="320" y="524" width="560" height="10"/>',y;
     as.forEach(function(a){var p=pol(O,a,(524-O.y)/Math.abs(Math.sin(rad(a))));t+=L4(O.x,O.y,p.x,p.y)+'<path class="f-ink" d="M'+r1(p.x-8)+',524 L'+r1(p.x+8)+',524 L'+r1(p.x)+',510 Z"/>'});
     t+='<rect class="f-staal rand" x="'+(O.x-6)+'" y="'+O.y+'" width="12" height="'+(524-O.y)+'"/>';for(y=O.y+30;y<510;y+=40)t+=L4(O.x-6,y,O.x+6,y+20,'dun')+L4(O.x+6,y,O.x-6,y+20,'dun');
     return t+L4(O.x,O.y,O.x,O.y-50)+L4(O.x-16,O.y-30,O.x+16,O.y-30)+L4(O.x-10,O.y-42,O.x+10,O.y-42)},
   tekst:function(w){return 'Een zendmast staat vast met twee tuidraden. De tuidraden trekken aan de top van de mast met '+w+'.'}},
 boog:{b:0,O:[470,330],sym:1,scene:function(O,as){var a=pol(O,as[0],235),b=pol(O,as[1],235);
     return '<path d="M'+r1(a.x)+','+r1(a.y)+' Q'+(O.x+330)+','+O.y+' '+r1(b.x)+','+r1(b.y)+'" style="stroke:var(--hout);stroke-width:9;fill:none;stroke-linecap:round"/><path class="lijn" d="M'+r1(a.x)+','+r1(a.y)+' Q'+(O.x+330)+','+O.y+' '+r1(b.x)+','+r1(b.y)+'" style="opacity:.5"/>'+L4(O.x,O.y,a.x,a.y,'dun')+L4(O.x,O.y,b.x,b.y,'dun')+
     L4(O.x-34,O.y,O.x+300,O.y,'lijn dik')+'<path class="f-ink" d="M'+(O.x+316)+','+O.y+' L'+(O.x+296)+','+(O.y-7)+' L'+(O.x+296)+','+(O.y+7)+' Z"/>'+L4(O.x-34,O.y,O.x-44,O.y-8)+L4(O.x-34,O.y,O.x-44,O.y+8)+L4(O.x-24,O.y,O.x-34,O.y-8)+L4(O.x-24,O.y,O.x-34,O.y+8)},
   tekst:function(w){return 'Een boogschutter heeft de boog gespannen. De pees trekt aan beide kanten even hard aan de pijl: '+w+'.'}}
};
function maak2D(){
  var id=S.ctx?kies(Object.keys(TWEED)):null,c=id?TWEED[id]:{b:0,O:[520,330]},O={x:c.O[0],y:c.O[1]},schaal=kies([10,20,50,100]),a1,a2,m1,m2,T1,T2,V,tussen;
  do{var d1=kies(reeks(15,70,5)),d2=kies(reeks(15,70,5));m1=kies(reeks(20,45,5));m2=kies(reeks(20,45,5));
    if(c.sym){d2=d1;m2=m1}
    if(id==='lamp')m2=m1*Math.sin(rad(d1))/Math.sin(rad(d2));
    a1=norm(c.b+d1);a2=norm(c.b-d2);
    if(Math.random()<0.5){var q=a1;a1=a2;a2=q;q=m1;m1=m2;m2=q}
    T1=pol(O,a1,m1/10*U);T2=pol(O,a2,m2/10*U);V={x:T1.x+T2.x-O.x,y:T1.y+T2.y-O.y};tussen=hv(a1,a2);
  }while(tussen<40||tussen>120||afst(O,V)>85/10*U||afst(O,V)<25/10*U||Math.min(m1,m2)<15||Math.max(m1,m2)>50);
  var F1=Math.round(m1/10*schaal),F2=Math.round(m2/10*schaal);
  var t={O:O,schaal:schaal,label:'P',tol:8,tips:[T1,T2],doel:[V],richtingen:[a1,a2],
    vast:[{x:O.x,y:O.y,hoek:a1,mm:m1,kl:'k1',label:'F₁ = '+nl(F1)+' N'},{x:O.x,y:O.y,hoek:a2,mm:m2,kl:'k2',label:'F₂ = '+nl(F2)+' N'}],
    lijnen:[{hoek:a1,door:T2,tot:V},{hoek:a2,door:T1,tot:V}],
    Fres:afst(O,V)/U*schaal,scene:''};
  t.invoer=[{label:'Grootte van de resultante',waarde:t.Fres,tol:0.2*schaal}];
  var w='F₁ = '+nl(F1)+' N en F₂ = '+nl(F2)+' N';
  if(!id)t.tekst='Op punt P werken twee krachten: '+w+'.';
  else{t.scene=c.scene(O,[a1,a2]);t.tekst=c.tekst(w)}
  return t;
}
function hellingScene(O,al,auto){
  var u=[Math.cos(rad(al)),-Math.sin(rad(al))],n=[-Math.sin(rad(al)),-Math.cos(rad(al))],A={x:O.x-u[0]*210-n[0]*32,y:O.y-u[1]*210-n[1]*32},x=O.x,y=O.y;
  var t='<polygon class="f-grond rand" points="'+r1(A.x)+','+r1(A.y)+' '+r1(A.x+400)+','+r1(A.y)+' '+r1(A.x+400)+','+r1(A.y-400*Math.tan(rad(al)))+'"/>'+
    '<text class="scenetekst" x="'+r1(A.x+78*Math.cos(rad(al/2)))+'" y="'+r1(A.y+5-78*Math.sin(rad(al/2)))+'">'+al+'°</text><g transform="rotate('+(-al)+' '+x+' '+y+')">';
  if(auto)t+='<path class="f-staal rand" d="M'+(x-32)+','+(y-12)+' L'+(x-20)+','+(y-34)+' L'+(x+16)+','+(y-34)+' L'+(x+34)+','+(y-12)+' Z"/>'+L4(x-2,y-34,x-2,y-12,'dun')+'<rect class="f-rood rand" x="'+(x-58)+'" y="'+(y-12)+'" width="116" height="28" rx="7"/><circle class="f-ink" cx="'+(x-34)+'" cy="'+(y+19)+'" r="13"/><circle class="f-staal" cx="'+(x-34)+'" cy="'+(y+19)+'" r="5"/><circle class="f-ink" cx="'+(x+34)+'" cy="'+(y+19)+'" r="13"/><circle class="f-staal" cx="'+(x+34)+'" cy="'+(y+19)+'" r="5"/>';
  else t+='<rect class="f-karton rand" x="'+(x-52)+'" y="'+(y-32)+'" width="104" height="64"/>'+L4(x-52,y-14,x+52,y-14,'dun');
  return t+'</g>';
}
function maakOntbind(){
  var id=S.ctx?kies(['blok','auto','slee','maaier','vlieger','schommel']):null,schaal=kies([10,20,50]),O,a,b,ma,mb,F,fh,mm,ph,x,y,t={label:'P',tol:8,scene:'',naam:'F'};
  var HV='Ontbind de kracht in een horizontale kracht (a) en een verticale kracht (b).';
  if(!id){
    O={x:520,y:340};a=kies([0,0,20,30,340]);b=norm(a+90);ma=kies(reeks(20,45,5));mb=kies(reeks(20,45,5));
    var T0=pol(pol(O,a,ma/10*U),b,mb/10*U);mm=afst(O,T0)/U*10;fh=hoekVan(O,T0);F=Math.round(mm/10*schaal);
    t.tekst='Op punt P werkt een kracht F = '+nl(F)+' N. De stippellijnen a en b geven de twee richtingen.';
    t.opdracht='Ontbind F in een kracht langs a en een kracht langs b.';
  } else {
    mm=kies(reeks(30,45,5));
    if(id==='blok'||id==='auto'){ph=kies([20,25,30,35]);O={x:560,y:290};fh=270;a=180+ph;b=270+ph;if(id==='auto')schaal=kies([2000,5000]);
      t.scene=hellingScene(O,ph,id==='auto');t.naam='Fz';
      t.tekst=(id==='auto'?'Een auto staat geparkeerd op een helling van '+ph+'°. De zwaartekracht op de auto is ':'Een blok ligt op een helling van '+ph+'°. De zwaartekracht op het blok is ')+nl(mm/10*schaal)+' N.';
      t.opdracht='Ontbind de zwaartekracht in een kracht langs de helling (a) en een kracht loodrecht op de helling (b).';
    } else if(id==='slee'){ph=kies([20,25,30,35,40]);O={x:500,y:400};x=O.x;y=O.y;fh=ph;a=0;b=90;
      t.scene=L4(250,y+39,880,y+39)+'<path class="lijn dik" d="M'+(x-180)+','+(y+35)+' L'+(x-14)+','+(y+35)+' Q'+(x+16)+','+(y+35)+' '+(x+16)+','+(y+9)+'"/>'+L4(x-140,y+6,x-140,y+35)+L4(x-40,y+6,x-40,y+35)+'<rect class="f-hout rand" x="'+(x-170)+'" y="'+(y-6)+'" width="170" height="12" rx="3"/><rect class="f-karton rand" x="'+(x-150)+'" y="'+(y-40)+'" width="70" height="34" rx="4"/>'+L4(x-150,y-24,x-80,y-24,'dun');
      var hnd=pol(O,ph,330);t.scene+=L4(x,y,hnd.x,hnd.y,'touw');
      t.tekst='Een slee met een kist wordt aan een touw schuin omhoog getrokken met een kracht van '+nl(mm/10*schaal)+' N.';t.opdracht=HV.replace('de kracht','de trekkracht');
    } else if(id==='maaier'){ph=kies([30,35,40,45,50]);O={x:500,y:350};x=O.x;y=O.y;fh=360-ph;a=0;b=270;
      var e=pol(O,180-ph,150),gy=y+64;
      t.scene=L4(250,gy,880,gy)+poppetje(e.x-34,gy,1,e.x,e.y)+L4(x+16,y+26,e.x,e.y,'lijn dik')+L4(e.x-6,e.y-8,e.x+6,e.y+8,'lijn dik')+
        '<rect class="f-staal rand" x="'+(x+42)+'" y="'+(y+4)+'" width="46" height="20" rx="3"/><rect class="f-ink" x="'+(x+58)+'" y="'+(y-4)+'" width="14" height="8"/>'+
        '<path class="f-rood rand" d="M'+(x+8)+','+(y+48)+' L'+(x+14)+','+(y+24)+' L'+(x+112)+','+(y+24)+' L'+(x+122)+','+(y+48)+' Z"/><circle class="f-ink" cx="'+(x+28)+'" cy="'+(gy-13)+'" r="13"/><circle class="f-staal" cx="'+(x+28)+'" cy="'+(gy-13)+'" r="5"/><circle class="f-ink" cx="'+(x+102)+'" cy="'+(gy-13)+'" r="13"/><circle class="f-staal" cx="'+(x+102)+'" cy="'+(gy-13)+'" r="5"/>';
      for(var k=x+140;k<860;k+=14)t.scene+=L4(k,gy,k+3,gy-12,'dun');
      t.tekst='Je duwt een grasmaaier vooruit. De duwkracht van '+nl(mm/10*schaal)+' N werkt schuin omlaag langs de duwstang.';t.opdracht=HV.replace('de kracht','de duwkracht');
    } else if(id==='vlieger'){ph=kies([35,40,45,50,55,60]);O={x:660,y:200};x=O.x;y=O.y;fh=180+ph;a=180;b=270;
      var h2=pol(O,fh,420);
      t.scene=L4(x,y,h2.x,h2.y,'touw')+'<polygon class="f-rood rand" points="'+(x+52)+','+(y-84)+' '+(x+64)+','+(y+6)+' '+(x-30)+','+(y+44)+' '+(x-22)+','+(y-34)+'"/>'+L4(x+52,y-84,x-30,y+44,'dun')+L4(x+64,y+6,x-22,y-34,'dun')+
        '<path class="lijn" d="M'+(x+64)+','+(y+6)+' q18,6 14,22 t16,22 t10,24"/><path class="f-licht rand" d="M'+(x+74)+','+(y+24)+' l10,-6 l2,12 Z"/><path class="f-licht rand" d="M'+(x+88)+','+(y+48)+' l11,-5 l0,12 Z"/>';
      t.tekst='Een vlieger staat hoog in de lucht. Het touw trekt met '+nl(mm/10*schaal)+' N schuin omlaag aan de vlieger.';t.opdracht=HV.replace('de kracht','de kracht van het touw');
    } else {ph=kies([20,25,30,35,40]);O={x:620,y:330};x=O.x;y=O.y;fh=270;a=270+ph;b=180+ph;t.naam='Fz';
      var pv={x:x-220*Math.sin(rad(ph)),y:y-220*Math.cos(rad(ph))};
      t.scene=L4(pv.x-130,pv.y,pv.x+170,pv.y,'lijn dik')+L4(pv.x-130,pv.y,pv.x-170,560)+L4(pv.x+170,pv.y,pv.x+210,560)+L4(pv.x,pv.y,pv.x,pv.y+250,'richtlijn')+
        '<text class="scenetekst" x="'+r1(pv.x+8)+'" y="'+r1(pv.y+74)+'">'+ph+'°</text>'+
        '<g transform="rotate('+(-ph)+' '+x+' '+y+')">'+L4(x-18,y+22,x,y-220)+L4(x+18,y+22,x,y-220)+'<rect class="f-hout rand" x="'+(x-24)+'" y="'+(y+20)+'" width="48" height="7" rx="2"/>'+L4(x,y+20,x,y-22)+L4(x,y+20,x+26,y+24)+L4(x+26,y+24,x+30,y+48)+L4(x,y-14,x+14,y+2)+'<circle class="f-karton rand" cx="'+x+'" cy="'+(y-32)+'" r="10"/></g>';
      t.tekst='Een kind zit op een schommel. De touwen maken een hoek van '+ph+'° met de verticaal. De zwaartekracht is '+nl(mm/10*schaal)+' N.';
      t.opdracht='Ontbind de zwaartekracht in een kracht in het verlengde van de touwen (a) en een kracht loodrecht op de touwen (b).';
    }
    a=norm(a);b=norm(b);fh=norm(fh);F=mm/10*schaal;ma=mm*Math.cos(rad(fh-a));mb=mm*Math.cos(rad(fh-b));
  }
  t.vast=[{x:O.x,y:O.y,hoek:fh,mm:mm,kl:'k1',label:t.naam+' = '+nl(F)+' N'}];
  var T=pol(O,fh,mm/10*U),Ca=pol(O,a,ma/10*U),Cb=pol(O,b,mb/10*U);
  t.O=O;t.schaal=schaal;t.tips=[T];t.doel=[Ca,Cb];t.richtingen=[norm(a),norm(b)];
  t.richtlijnen=[{hoek:norm(a),label:'a'},{hoek:norm(b),label:'b'}];
  t.lijnen=[{hoek:norm(a),door:T,tot:Cb},{hoek:norm(b),door:T,tot:Ca}];
  t.Fa=ma/10*schaal;t.Fb=mb/10*schaal;
  t.invoer=[{label:'Kracht langs a',waarde:t.Fa,tol:0.2*schaal},{label:'Kracht langs b',waarde:t.Fb,tol:0.2*schaal}];
  return t;
}
function maak(){return S.sec==='lijn'?maakLijn():(S.sec==='ontbind'?maakOntbind():maak2D())}

/* ---------- geodriehoek (dezelfde als in "Geodriehoek oefenen") ---------- */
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
function geoPunt(lx,ly){var c=Math.cos(rad(G.r)),s=Math.sin(rad(G.r));return{x:G.x+lx*c-ly*s,y:G.y+lx*s+ly*c}}
function geoRand(p){
  var h=[geoPunt(-256,0),geoPunt(256,0),geoPunt(0,256)],i,best=null;
  for(i=0;i<3;i++){var a=h[i],b=h[(i+1)%3],dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy),k=((p.x-a.x)*dx+(p.y-a.y)*dy)/(n*n);
    if(k<0||k>1)continue;var q={x:a.x+k*dx,y:a.y+k*dy},d=afst(p,q);if(d<=9&&(!best||d<best.d))best={d:d,p:q,dx:dx/n,dy:dy/n}}
  return best;
}
function sleutelpunten(){
  var t=S.taak,p=[t.O];
  t.vast.forEach(function(a){p.push({x:a.x,y:a.y});p.push(pol(a,a.hoek,a.mm/10*U))});
  R.forEach(function(a){if(a.y>64){p.push({x:a.x,y:a.y});p.push(a.tip())}});
  if(K){var v=t.vast[K.i];p.push({x:K.x,y:K.y});p.push(pol(K,v.hoek,v.mm/10*U))}
  return p;
}

/* ---------- slepen ---------- */
function pt(e){var p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return{x:p.x,y:p.y}}
function sleep(elm,start,blok,einde){
  elm.addEventListener('pointerdown',function(e){
    if(blok&&blok())return;
    e.preventDefault();
    var move=start(pt(e));if(!move)return;
    try{elm.setPointerCapture(e.pointerId)}catch(x){}
    function mv(ev){move(pt(ev))}
    function up(){elm.removeEventListener('pointermove',mv);elm.removeEventListener('pointerup',up);elm.removeEventListener('pointercancel',up);if(einde)einde()}
    elm.addEventListener('pointermove',mv);elm.addEventListener('pointerup',up);elm.addEventListener('pointercancel',up);
  });
}
function vast(){return S.klaar||!!S.demo||!!(S.schat&&!S.schat.klaar)}
function begrens(o){o.x=Math.max(x0()+6,Math.min(894,o.x));o.y=Math.max(6,Math.min(594,o.y))}

function Pijl(opt){
  opt=opt||{};
  var g=el('g',opt.kl?{style:'--c:var(--'+opt.kl+')'}:{},$('pijlen')),o={x:0,y:0,hoek:0,mm:30,naam:opt.naam,staartVast:opt.staartVast,horizontaal:opt.horizontaal,na:opt.na};
  o.lijn=el('line',{'class':'p-lijn'},g);o.kop=el('polygon',{'class':'p-kop'},g);o.st=el('circle',{'class':'p-staart',r:5},g);o.ring=el('circle',{'class':'p-ring',r:12},g);o.txt=el('text',{'class':'p-waarde'},g);
  o.fr=el('polygon',{'class':'p-focus',hidden:''},g);o.fk=el('circle',{'class':'p-focus',r:17,hidden:''},g);
  o.hit=el('line',{'class':'p-hit',tabindex:o.staartVast?-1:0,role:'button','aria-label':'Pijl verplaatsen. Gebruik de pijltjestoetsen.'},g);
  o.hk=el('circle',{'class':'p-hit p-hitkop',r:15,tabindex:0,role:'button','aria-label':(o.naam?o.naam+': ':'')+'pijlpunt. Draaien met links en rechts, langer of korter met omhoog en omlaag.'},g);
  if(o.staartVast)o.hit.style.cursor='default';
  o.tip=function(){return pol(o,o.hoek,o.mm/10*U)};
  o.teken=function(){
    var v=pijlvorm(o.x,o.y,o.hoek,o.mm);
    set(o.lijn,{x1:r1(o.x),y1:r1(o.y),x2:r1(v.bx),y2:r1(v.by)});o.kop.setAttribute('points',v.kop);
    set(o.st,{cx:r1(o.x),cy:r1(o.y)});set(o.ring,{cx:r1(v.tx),cy:r1(v.ty)});
    set(o.hit,{x1:r1(o.x),y1:r1(o.y),x2:r1(v.bx),y2:r1(v.by)});set(o.hk,{cx:r1(v.tx),cy:r1(v.ty)});set(o.fk,{cx:r1(v.tx),cy:r1(v.ty)});
    var nx=-v.dy,ny=v.dx,a1={x:o.x-v.dx*12,y:o.y-v.dy*12},a2={x:v.tx+v.dx*10,y:v.ty+v.dy*10};
    o.fr.setAttribute('points',[[a1.x+nx*15,a1.y+ny*15],[a2.x+nx*15,a2.y+ny*15],[a2.x-nx*15,a2.y-ny*15],[a1.x-nx*15,a1.y-ny*15]].map(function(q){return r1(q[0])+','+r1(q[1])}).join(' '));
    o.ring.style.display=S.klaar?'none':'';
    if(S.modus==='vrij'&&o.naam){set(o.txt,{x:r1(v.tx+v.dx*12),y:r1(v.ty+v.dy*14+5),'text-anchor':v.dx>0.3?'start':(v.dx<-0.3?'end':'middle')});o.txt.textContent=o.naam+' = '+nl(Math.round(o.mm/10*S.taak.schaal))+' N'}
    else if(S.sec==='lijn'&&S.taak){var st=Math.abs(v.dx)<0.5;set(o.txt,{x:r1((o.x+v.tx)/2+(st?14:0)),y:r1((o.y+v.ty)/2+(st?5:26)),'text-anchor':st?'start':'middle'});o.txt.textContent=nl(o.mm/10*S.taak.schaal)+' N'}
    else o.txt.textContent='';
    if(o.na)o.na();
  };
  function zet(x,y,klik){if(o.staartVast)return;o.x=x;o.y=y;begrens(o);var O=S.taak.O;if(klik&&afst(o,O)<10){o.x=O.x;o.y=O.y}o.teken()}
  function richt(h,mm){h=norm(h);if(o.horizontaal){h=Math.cos(rad(h))>=0?0:180;mm=Math.round(mm)}else if(S.sec==='lijn'&&S.modus!=='vrij'){var k=Math.round(h/90)*90;if(hv(h,k)<2.5)h=norm(k);mm=Math.round(mm)}o.hoek=h;o.mm=Math.max(o.staartVast?2:5,Math.min(100,mm));o.teken()}
  sleep(o.hit,function(p){if(o.staartVast)return null;var ox=o.x-p.x,oy=o.y-p.y;return function(q){zet(q.x+ox,q.y+oy,true)}},vast);
  sleep(o.hk,function(){return function(q){richt(hoekVan(o,q),afst(o,q)/U*10)}},vast);
  o.hit.addEventListener('keydown',function(e){if(vast()||o.staartVast)return;var s=e.shiftKey?8:1,d={ArrowLeft:[-s,0],ArrowRight:[s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];if(d){e.preventDefault();zet(o.x+d[0],o.y+d[1],false)}});
  o.hk.addEventListener('keydown',function(e){if(vast())return;var s=e.shiftKey?5:1,d={ArrowLeft:[s,0],ArrowRight:[-s,0],ArrowUp:[0,s],ArrowDown:[0,-s]}[e.key];if(o.horizontaal&&d){d=e.key==='ArrowRight'?[0,o.hoek===0?s:-s]:(e.key==='ArrowLeft'?[0,o.hoek===0?-s:s]:d)}if(d){e.preventDefault();richt(o.hoek+d[0],o.mm+d[1])}});
  [[o.hit,o.fr],[o.hk,o.fk]].forEach(function(q){q[0].addEventListener('focus',function(){var z=true;try{z=q[0].matches(':focus-visible')}catch(e){}q[1].toggleAttribute('hidden',!z)});q[0].addEventListener('blur',function(){q[1].setAttribute('hidden','')})});
  return o;
}

/* kloon */
function tekenKloon(){
  $('kloon').toggleAttribute('hidden',!K);if(!K)return;
  var a=S.taak.vast[K.i],v=pijlvorm(K.x,K.y,a.hoek,a.mm);
  $('kloon').setAttribute('style','--c:var(--'+a.kl+')');
  set($('kLijn'),{x1:r1(K.x),y1:r1(K.y),x2:r1(v.bx),y2:r1(v.by)});$('kKop').setAttribute('points',v.kop);
  set($('kHit'),{x1:r1(K.x),y1:r1(K.y),x2:r1(v.tx),y2:r1(v.ty)});
}
sleep($('kHit'),function(p){var ox=K.x-p.x,oy=K.y-p.y;return function(q){
  K.x=q.x+ox;K.y=q.y+oy;begrens(K);
  var t=S.taak,pp=t.tips.concat([t.O]),i;for(i=0;i<pp.length;i++)if(afst(K,pp[i])<10){K.x=pp[i].x;K.y=pp[i].y;break}
  tekenKloon()}},vast);
function kloon(i){if(S.klaar)return;var a=S.taak.vast[i];K={i:i,x:a.x+20,y:a.y+26};tekenKloon()}
$('kloon0').addEventListener('click',function(){if(!vast())kloon(0)});$('kloon1').addEventListener('click',function(){if(!vast())kloon(1)});

/* geodriehoek slepen */
function geoRichtingen(){var t=S.taak,k=[0,90,180,270,360];
  (t.richtingen||[]).concat(t.vast.map(function(a){return a.hoek}),R.map(function(a){return a.hoek})).forEach(function(a){k.push(norm(-a));k.push(norm(180-a))});return k}
sleep($('gMove'),function(p){var ox=G.x-p.x,oy=G.y-p.y;return function(q){
  G.x=Math.max(x0()+10,Math.min(890,q.x+ox));G.y=Math.max(10,Math.min(590,q.y+oy));
  var pp=sleutelpunten(),i,klaar=false;
  for(i=0;i<pp.length;i++)if(afst(G,pp[i])<7){G.x=pp[i].x;G.y=pp[i].y;klaar=true;break}
  if(!klaar){var c=Math.cos(rad(G.r)),s=Math.sin(rad(G.r)),best=null;
    for(i=0;i<pp.length;i++){var dx=pp[i].x-G.x,dy=pp[i].y-G.y,lx=dx*c+dy*s,ly=-dx*s+dy*c;if(Math.abs(lx)<250&&Math.abs(ly)<5&&(best===null||Math.abs(ly)<Math.abs(best)))best=ly}
    if(best!==null){G.x+=-s*best;G.y+=c*best}}
  tekenGeo()}});
sleep($('gBody'),function(p){var off=Math.atan2(p.y-G.y,p.x-G.x)*180/Math.PI-G.r;return function(q){
  var r=norm(Math.atan2(q.y-G.y,q.x-G.x)*180/Math.PI-off),kand=geoRichtingen(),i;
  for(i=0;i<kand.length;i++)if(hv(r,kand[i])<2){r=norm(kand[i]);break}
  G.r=r;tekenGeo()}});

/* lijn trekken */
function lijnZet(aan){S.lijnAan=aan;$('lijnvang').toggleAttribute('hidden',!aan);$('lijnknop').setAttribute('aria-pressed',String(aan));$('lijnknop').textContent=aan?'Trek nu een lijn in de tekening':'Lijn trekken'}
var bezig=null;
sleep($('lijnvang'),function(p){
  var pp=sleutelpunten(),s={x:p.x,y:p.y},i,rand=null,t=S.taak;
  for(i=0;i<pp.length;i++)if(afst(p,pp[i])<12){s={x:pp[i].x,y:pp[i].y};break}
  if(S.hulp==='geo'&&metGeo()){rand=geoRand(s);if(rand)s=rand.p}
  bezig={x1:s.x,y1:s.y,x2:s.x,y2:s.y,el:el('line',{'class':'werklijn'},$('lijnen'))};
  return function(q){
    var vx=q.x-s.x,vy=q.y-s.y,k;
    if(rand){k=vx*rand.dx+vy*rand.dy;bezig.x2=s.x+k*rand.dx;bezig.y2=s.y+k*rand.dy}
    else if(S.hulp==='auto'&&t.richtingen){var best=null;t.richtingen.forEach(function(a){var dx=Math.cos(rad(a)),dy=-Math.sin(rad(a)),d=vx*dx+vy*dy;if(!best||Math.abs(d)>Math.abs(best.d))best={d:d,dx:dx,dy:dy}});
      bezig.x2=s.x+best.d*best.dx;bezig.y2=s.y+best.d*best.dy}
    else{bezig.x2=q.x;bezig.y2=q.y}
    set(bezig.el,{x1:r1(bezig.x1),y1:r1(bezig.y1),x2:r1(bezig.x2),y2:r1(bezig.y2)});
  };
},vast,function(){
  if(bezig){if(Math.hypot(bezig.x2-bezig.x1,bezig.y2-bezig.y1)<12)bezig.el.remove();else L.push(bezig)}
  bezig=null;lijnZet(false);
});
$('lijnknop').addEventListener('click',function(){if(!vast())lijnZet(!S.lijnAan)});
$('lijnweg').addEventListener('click',function(){if(S.klaar||S.demo)return;var l=L.pop();if(l)l.el.remove()});

/* ---------- beeld en opgave ---------- */
function parkeer(){
  R.forEach(function(p,i){p.x=x0()+34+i*150;p.y=32;p.hoek=0;p.mm=30;p.teken()});
  set($('traytekst'),{x:x0()+34+R.length*150});
  G.x=126;G.y=330;G.r=0;tekenGeo();
}
function zetBeeld(){
  var gev=metLijnen()&&S.hulp==='geo',k=$('geoknop');
  zetVB(volleBox());
  $('geo').toggleAttribute('hidden',!metGeo());
  k.hidden=gev;k.setAttribute('aria-pressed',String(S.geoAan));k.textContent=S.geoAan?'Geodriehoek verbergen':'Geodriehoek tonen';
  $('kloon0').hidden=$('kloon1').hidden=S.sec!=='kopstaart';
  $('lijnknop').hidden=$('lijnweg').hidden=!metLijnen();
  $('optSub').hidden=S.sec!=='lijn';$('optHulp').hidden=!metLijnen();
  var b=[];
  if(R.length)b.push('Pijl: sleep de lijn om te verplaatsen en de pijlpunt om te draaien en de lengte te veranderen.');
  if(S.sec==='kopstaart')b.push('Kloon: sleep hem naar de goede plek.');
  if(metGeo())b.push('Geodriehoek: sleep het midden om te verplaatsen en een punt om te draaien.');
  $('bediening').textContent=b.join(' ');
  set($('traytekst'),{x:x0()+34+R.length*150});
  lensZet();
}
var STAPPEN={
  kopstaart:['Kies een kracht en maak er een kloon van.','Sleep de kloon met zijn staart naar de kop van de andere kracht.','Teken de resultante van P naar de kop van de kloon.','Meet de resultante en reken om met de krachtenschaal.'],
  para:['Trek door de punt van F₁ een lijn evenwijdig aan F₂.','Trek door de punt van F₂ een lijn evenwijdig aan F₁.','Teken de resultante van P naar het snijpunt.','Meet de resultante en reken om met de krachtenschaal.'],
  ontbind:['Trek door de punt van de kracht een lijn evenwijdig aan a.','Trek door de punt van de kracht een lijn evenwijdig aan b.','Teken de twee krachten vanuit P tot de snijpunten met a en b.','Meet de twee krachten en reken om met de krachtenschaal.']
};
function toon(){
  var t=S.taak,i;GEN++;S.demo=null;wisNotities();document.querySelector('#alles .tray').style.display='';
  $('scene').innerHTML=t.scene;$('oplossing').innerHTML='';$('lijnen').innerHTML='';$('pijlen').innerHTML='';
  var rl='';(t.richtlijnen||[]).forEach(function(d){var a=pol(t.O,d.hoek,-30),b=pol(t.O,d.hoek,215),c=pol(t.O,d.hoek,232);
    rl+='<line class="richtlijn" x1="'+r1(a.x)+'" y1="'+r1(a.y)+'" x2="'+r1(b.x)+'" y2="'+r1(b.y)+'"/><text class="richtlabel" x="'+r1(c.x)+'" y="'+r1(c.y+6)+'">'+d.label+'</text>'});
  $('richt').innerHTML=rl;
  $('vast').innerHTML=t.vast.map(vastePijl).join('');
  $('punten').innerHTML='<circle class="punt" cx="'+t.O.x+'" cy="'+t.O.y+'" r="4.5"/><text class="puntlabel" text-anchor="end" x="'+(t.O.x-10)+'" y="'+(t.O.y+(S.sec==='lijn'?24:-9))+'">'+t.label+'</text>';
  R=[];L=[];K=null;S.klaar=false;S.pogingen=0;S.richting=null;
  var n=(S.sec==='lijn'&&S.sub==='reken')?0:t.doel.length;for(i=0;i<n;i++)R.push(Pijl());
  tekenKloon();lijnZet(false);zetBeeld();parkeer();
  $('traytekst').textContent=n===0?'':(n===1?'Sleep de pijl naar de tekening':'Sleep de pijlen naar de tekening');
  $('opgavekop').textContent=S.modus==='uitleg'?'Voorbeeld':'Opgave '+S.nr;$('tekst').textContent=t.tekst;
  var meth=S.sec==='kopstaart'?'de kop-staartmethode':'de parallellogrammethode';
  $('opdracht').textContent=S.sec==='lijn'?(S.sub==='reken'?'Bereken de resulterende kracht.':'Teken de resulterende kracht vanuit Z.'):(S.sec==='ontbind'?t.opdracht:'Teken de resulterende kracht met '+meth+' en bepaal hoe groot hij is.');
  $('gegevens').innerHTML='<div><dt>Krachtenschaal</dt><dd>1,0 cm ≙ '+nl(t.schaal)+' N</dd></div>';
  var st=STAPPEN[S.sec]||[];$('stappen').innerHTML=st.map(function(x){return '<li>'+x+'</li>'}).join('');$('stappen').hidden=!st.length;
  var h='';
  if(S.sec!=='lijn'||S.sub==='reken'){
    t.invoer.forEach(function(f,j){h+='<label for="in'+j+'">'+f.label+' <span class="veld"><input id="in'+j+'" type="text" inputmode="decimal" autocomplete="off"> N</span></label>'});
    if(S.sec==='lijn')h+='<div class="rij"><span>Richting</span><div class="seg" id="richting"><button type="button" data-v="l" aria-pressed="false">'+t.rw.l+'</button><button type="button" data-v="r" aria-pressed="false">'+t.rw.r+'</button></div></div>';
  }
  $('invoer').innerHTML=h;$('invoer').hidden=!h;
  [].forEach.call($('invoer').querySelectorAll('input'),function(inp){inp.addEventListener('keydown',function(e){if(e.key==='Enter')controleer()})});
  [].forEach.call($('invoer').querySelectorAll('#richting button'),function(b){b.addEventListener('click',function(){if(S.klaar)return;S.richting=b.dataset.v;[].forEach.call($('richting').children,function(c){c.setAttribute('aria-pressed',String(c===b))})})});
  clearTimeout(S.wacht);S.afgespeeld=false;zetAfspeelKnop();
  $('feedback').innerHTML='';$('toon').hidden=true;$('doevoor').hidden=false;$('doevoor').disabled=false;$('doevoor').textContent=S.modus==='uitleg'?'Stap voor stap':'Doe voor';$('doevoor').className=S.modus==='uitleg'?'knop':'knop stil';
  $('controleer').disabled=false;$('controleer').className='knop hoofd';$('volgende').className='knop';
  maakSchat();zichtbaarheid();
  score();
}
function score(){$('score').textContent='Goed: '+S.goed+' van '+S.gemaakt}
function nieuw(){if(S.modus==='vrij'){toonVrij();return}S.taak=maak();toon()}

/* ---------- nakijken ---------- */
function getal(id){var e=$(id);return e?parseFloat(e.value.replace(',','.').trim()):NaN}
function lijnGoed(sp){return L.some(function(l){var d=hv(hoekVan({x:l.x1,y:l.y1},{x:l.x2,y:l.y2}),sp.hoek);d=Math.min(d,180-d);return d<=2.5&&dLijn(sp.door,l)<=6&&dSeg(sp.tot,l)<=12})}
function pijlenGoed(){var t=S.taak,ge=[],ok=true;
  t.doel.forEach(function(d){var f=-1;R.forEach(function(p,i){if(f<0&&ge.indexOf(i)<0&&afst(p,t.O)<=8&&afst(p.tip(),d)<=t.tol)f=i});if(f<0)ok=false;else ge.push(f)});return ok}
function invoerGoed(){return S.taak.invoer.every(function(f,j){var v=getal('in'+j);return !isNaN(v)&&Math.abs(v-f.waarde)<=f.tol+1e-9})}
function kloonGoed(){return !!K&&afst(K,S.taak.tips[1-K.i])<=8}
function cm(a,b){return nl(afst(a,b)/U,1)}
function uitwerking(){
  var t=S.taak,r=[];
  if(S.sec==='lijn'){
    var re=t.krachten.filter(function(k){return k.r>0}).map(function(k){return nl(k.F)}),li=t.krachten.filter(function(k){return k.r<0}).map(function(k){return nl(k.F)});
    var sr=t.krachten.reduce(function(s,k){return s+(k.r>0?k.F:0)},0),sl=t.krachten.reduce(function(s,k){return s+(k.r<0?k.F:0)},0);
    var cap=function(x){return x.charAt(0).toUpperCase()+x.slice(1)};
    if(re.length)r.push(cap(t.rw.r)+': '+re.join(' N + ')+' N'+(re.length>1?' = '+nl(sr)+' N':'')+'.');
    if(li.length)r.push(cap(t.rw.l)+': '+li.join(' N + ')+' N'+(li.length>1?' = '+nl(sl)+' N':'')+'.');
    r.push(re.length&&li.length?'Tegengestelde richtingen trek je van elkaar af: '+nl(Math.max(sr,sl))+' N − '+nl(Math.min(sr,sl))+' N = '+nl(t.Fres)+' N '+(t.res>0?t.rw.r:t.rw.l)+'.':'Krachten in dezelfde richting tel je op: de resultante is '+nl(t.Fres)+' N '+(t.res>0?t.rw.r:t.rw.l)+'.');
    if(S.sub==='teken')r.push('Lengte van de pijl: '+nl(t.Fres)+' N ÷ '+nl(t.schaal)+' N per cm = '+nl(Math.abs(t.res)/10,1)+' cm.');
  } else if(S.sec==='ontbind'){
    r.push('Trek door de punt van '+t.naam+' een lijn evenwijdig aan a en een lijn evenwijdig aan b.');
    r.push('De twee krachten lopen van P tot de snijpunten met a en b.');
    r.push('Langs a: '+cm(t.O,t.doel[0])+' cm × '+nl(t.schaal)+' N per cm = '+nl(t.Fa)+' N.');
    r.push('Langs b: '+cm(t.O,t.doel[1])+' cm × '+nl(t.schaal)+' N per cm = '+nl(t.Fb)+' N.');
  } else {
    r.push(S.sec==='kopstaart'?'Zet de kloon van de ene kracht met zijn staart op de kop van de andere kracht.':'Trek door de punt van elke kracht een lijn evenwijdig aan de andere kracht.');
    r.push('De resultante loopt van P naar '+(S.sec==='kopstaart'?'de kop van de kloon.':'het snijpunt van de hulplijnen.'));
    r.push('De resultante is '+cm(t.O,t.doel[0])+' cm lang: '+cm(t.O,t.doel[0])+' cm × '+nl(t.schaal)+' N per cm ≈ '+nl(Math.round(t.Fres))+' N.');
  }
  return '<ul class="uitleg"><li>'+r.join('</li><li>')+'</li></ul>';
}
function sluitAf(){S.klaar=true;lijnZet(false);$('controleer').disabled=true;$('controleer').className='knop';$('volgende').className='knop hoofd';$('toon').hidden=true;$('doevoor').hidden=S.modus!=='uitleg';R.forEach(function(p){p.teken()});score()}
function meld(x){$('feedback').innerHTML='<p class="melding">'+x+'</p>'}
function controleer(){
  if(S.klaar||S.demo||S.modus!=='oefenen')return;
  if(S.schat&&!S.schat.klaar){meld('Beantwoord eerst de schatvraag.');return}
  var t=S.taak,c,tips=[],twee=S.pogingen>=1,i;
  if(S.sec==='lijn'&&S.sub==='reken'){
    var v=getal('in0');if(isNaN(v)||!S.richting){meld('Vul de grootte in en kies de richting.');return}
    c=[['Grootte',Math.abs(v-t.Fres)<=0.01],['Richting',S.richting===t.richting]];
    tips=['Tel krachten in dezelfde richting bij elkaar op. Krachten in tegengestelde richting trek je van elkaar af.','De resultante wijst naar de kant waar de krachten samen het grootst zijn.'];
  } else if(S.sec==='lijn'){
    var p=R[0];if(p.y<64){meld('Sleep de pijl eerst naar de tekening.');return}
    c=[['Aangrijpingspunt',afst(p,t.O)<=6],['Richting',hv(p.hoek,t.res>0?t.hoekPos:t.hoekPos+180)<=4],['Grootte',Math.round(p.mm)===Math.abs(t.res)]];
    tips=['Zet het begin van de pijl precies op Z.','De resultante wijst naar de kant waar de krachten samen het grootst zijn.','De pijl stelt nu '+nl(p.mm/10*t.schaal)+' N voor. '+(twee?'Tel krachten in dezelfde richting op en trek tegengestelde krachten af.':'Reken eerst uit hoe groot de resulterende kracht is.')];
  } else {
    var geoTip=S.hulp==='geo'?' Leg de lange kant van de geodriehoek langs de ene kracht, schuif hem naar de punt van de andere kracht en trek de lijn langs de lange kant.':'';
    if(S.sec==='kopstaart'){c=[['Kloon',kloonGoed()]];tips=[K?'Zet de staart van de kloon precies op de kop van de andere kracht.':'Maak eerst een kloon van een van de krachten.','De resultante loopt van P naar de kop van de kloon.']}
    else if(S.sec==='para'){c=[['Hulplijnen',t.lijnen.every(lijnGoed)]];tips=['De hulplijnen kloppen nog niet. Trek door de punt van elke kracht een lijn evenwijdig aan de andere kracht, tot voorbij het snijpunt.'+geoTip,'De resultante loopt van P naar het snijpunt van de hulplijnen.']}
    else{c=[['Hulplijnen',t.lijnen.every(lijnGoed)]];tips=['De hulplijnen kloppen nog niet. Trek door de punt van '+t.naam+' een lijn evenwijdig aan a en een lijn evenwijdig aan b, tot ze de stippellijnen snijden.'+(S.hulp==='geo'?' Leg de lange kant van de geodriehoek langs een stippellijn, schuif hem naar de punt van de kracht en trek de lijn langs de lange kant.':''),'Teken beide krachten vanuit P tot waar de hulplijnen de stippellijnen a en b snijden.']}
    c.push([S.sec==='ontbind'?'Krachten':'Resultante',pijlenGoed()]);c.push(['Grootte',invoerGoed()]);
    tips.push((isNaN(getal('in0'))?'Vul ook de grootte in. ':'')+'Meet de lengte met de geodriehoek en reken om: lengte in cm × '+nl(t.schaal)+' N per cm.');
  }
  S.pogingen++;
  var chips='<div class="chips">'+c.map(function(x){return '<span class="chip'+(x[1]?' ok':'')+'">'+(x[1]?'✓ ':'✗ ')+x[0]+'</span>'}).join('')+'</div>';
  if(c.every(function(x){return x[1]})){
    if(S.pogingen===1)S.goed++;S.gemaakt++;
    $('feedback').innerHTML=chips+'<p class="melding goed">'+(S.pogingen===1?'Goed, in één keer!':'Goed!')+'</p>'+uitwerking();
    sluitAf();return;
  }
  var h=chips;for(i=0;i<c.length;i++)if(!c[i][1]){h+='<p class="melding">'+tips[i]+'</p>';if(tweeD())break}
  $('feedback').innerHTML=h;$('toon').hidden=false;
}
function toonUitwerking(){
  if(S.klaar||S.demo)return;var t=S.taak,h='';
  if(S.sec==='para'||S.sec==='ontbind')t.lijnen.forEach(function(l){h+='<line class="opl dunner" x1="'+r1(l.door.x)+'" y1="'+r1(l.door.y)+'" x2="'+r1(l.tot.x)+'" y2="'+r1(l.tot.y)+'"/>'});
  if(S.sec==='kopstaart')h+='<line class="opl dunner" x1="'+r1(t.tips[0].x)+'" y1="'+r1(t.tips[0].y)+'" x2="'+r1(t.doel[0].x)+'" y2="'+r1(t.doel[0].y)+'"/>';
  if(!(S.sec==='lijn'&&S.sub==='reken'))t.doel.forEach(function(d){h+=groenePijl(t.O,d)});
  $('oplossing').innerHTML=h;
  S.gemaakt++;
  $('feedback').innerHTML='<p class="melding">'+(h?'De groene stippellijnen laten de goede tekening zien.':'Zo reken je het uit:')+'</p>'+uitwerking();
  sluitAf();
}

/* ---------- vergrootglas (zoals in "Geodriehoek oefenen"): toont het tekenveld eronder 2,2 keer zo groot ---------- */
(function(){
  var lens=$('lens'),use=$('lensUse'),hit=$('lensHit'),btn=$('lensknop'),KL=2.2,P={x:760,y:190};
  function put(){var vb=svg.viewBox.baseVal;P.x=Math.max(vb.x,Math.min(vb.x+vb.width,P.x));P.y=Math.max(0,Math.min(vb.height,P.y));
    lens.setAttribute('transform','translate('+r1(P.x)+' '+r1(P.y)+')');use.setAttribute('transform','scale('+KL+') translate('+r1(-P.x)+' '+r1(-P.y)+')')}
  sleep(hit,function(p){var ox=P.x-p.x,oy=P.y-p.y;return function(q){P.x=q.x+ox;P.y=q.y+oy;put()}});
  btn.addEventListener('click',function(){var aan=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',String(aan));lens.toggleAttribute('hidden',!aan);put()});
  lensZet=put;put();
})();

/* ---------- doe voor: de opgave stap voor stap oplossen ---------- */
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
function volleBox(){return metGeo()?{x:-140,y:0,w:1040,h:600}:{x:300,y:0,w:600,h:600}}
function wachttijd(t){return Math.min(4500,1200+t.length*28)}
function stapGeo(naar,r){return function(kl){var a={x:G.x,y:G.y,r:G.r},dr=((r-a.r)%360+540)%360-180;
  anim(1200,function(e){G.x=a.x+(naar.x-a.x)*e;G.y=a.y+(naar.y-a.y)*e;G.r=norm(a.r+dr*e);tekenGeo()},kl)}}
function stapLijn(sp){return function(kl){var dx=sp.tot.x-sp.door.x,dy=sp.tot.y-sp.door.y,s={x:sp.door.x-dx*0.1,y:sp.door.y-dy*0.1},e2={x:sp.door.x+dx*1.2,y:sp.door.y+dy*1.2};
  var l={x1:s.x,y1:s.y,x2:s.x,y2:s.y,el:el('line',{'class':'werklijn'},$('lijnen'))};L.push(l);
  anim(1300,function(e){l.x2=s.x+(e2.x-s.x)*e;l.y2=s.y+(e2.y-s.y)*e;set(l.el,{x1:r1(l.x1),y1:r1(l.y1),x2:r1(l.x2),y2:r1(l.y2)})},kl)}}
function stapPijl(i,doel){return function(kl){var p=R[i],O=S.taak.O,a={x:p.x,y:p.y};
  anim(1000,function(e){p.x=a.x+(O.x-a.x)*e;p.y=a.y+(O.y-a.y)*e;p.teken()},function(){var t0=p.tip();
    anim(1200,function(e){var q={x:t0.x+(doel.x-t0.x)*e,y:t0.y+(doel.y-t0.y)*e};p.hoek=hoekVan(p,q);p.mm=afst(p,q)/U*10;p.teken()},function(){if(S.sec==='lijn'){p.mm=Math.round(p.mm);p.hoek=norm(Math.round(p.hoek/90)*90);p.teken()}kl()})})}}
function lijnRegels(){
  var t=S.taak,r=[];
  var re=t.krachten.filter(function(k){return k.r>0}).map(function(k){return nl(k.F)}),li=t.krachten.filter(function(k){return k.r<0}).map(function(k){return nl(k.F)});
  var sr=t.krachten.reduce(function(s,k){return s+(k.r>0?k.F:0)},0),sl=t.krachten.reduce(function(s,k){return s+(k.r<0?k.F:0)},0);
  if(re.length)r.push('Kijk eerst welke krachten '+t.rw.r+' werken: '+re.join(' N + ')+' N'+(re.length>1?' = '+nl(sr)+' N':'')+'.');
  if(li.length)r.push((re.length?'Dan de krachten '+t.rw.l:'Kijk welke krachten '+t.rw.l+' werken')+': '+li.join(' N + ')+' N'+(li.length>1?' = '+nl(sl)+' N':'')+'.');
  r.push(re.length&&li.length?'De richtingen zijn tegengesteld, dus trek je af: '+nl(Math.max(sr,sl))+' N − '+nl(Math.min(sr,sl))+' N = '+nl(t.Fres)+' N. De grootste kant wint: '+(t.res>0?t.rw.r:t.rw.l)+'.':'Alle krachten werken in dezelfde richting, dus tel je op: de resultante is '+nl(t.Fres)+' N '+(t.res>0?t.rw.r:t.rw.l)+'.');
  return r;
}
function lijnNotities(){
  var t=S.taak,r=[],kr=t.krachten;
  var re=kr.filter(function(k){return k.r>0}).map(function(k){return nl(k.F)}),li=kr.filter(function(k){return k.r<0}).map(function(k){return nl(k.F)});
  var sr=kr.reduce(function(s,k){return s+(k.r>0?k.F:0)},0),sl=kr.reduce(function(s,k){return s+(k.r<0?k.F:0)},0);
  if(re.length)r.push({r:1,nota:t.rw.r+': '+re.join(' N + ')+' N'+(re.length>1?' = '+nl(sr)+' N':'')});
  if(li.length)r.push({r:-1,nota:t.rw.l+': '+li.join(' N + ')+' N'+(li.length>1?' = '+nl(sl)+' N':'')});
  r.push({r:0,nota:'Fres = '+(re.length&&li.length?nl(Math.max(sr,sl))+' N − '+nl(Math.min(sr,sl))+' N = ':'')+nl(t.Fres)+' N '+(t.res>0?t.rw.r:t.rw.l)});
  return r;
}
function bouwDemo(){
  var t=S.taak,O=t.O,st=[],geo=S.hulp==='geo';
  function stap(tekst,doe){st.push({tekst:tekst,doe:doe||function(kl){kl()}})}
  function vul(j,w){return function(){var e=$('in'+j);if(e)e.value=w}}
  function mk(q,r){return doe(function(){markeer(q.x,q.y,r)})}
  function tipVan(a){return pol(a,a.hoek,a.mm/10*U)}
  var fpts=[O].concat(t.tips||[],t.doel||[],t.vast.map(tipVan));(t.lijnen||[]).forEach(function(l){fpts.push(l.tot)});
  function metZoom(st){if(st.length){var d0=st[0].doe;st[0].doe=na(zoom(fpts,110),d0)}return st}
  function meet(j,d,naam,kort){var c=cm(O,d),F=nl(Math.round(t.invoer[j].waarde));
    stap('Meet '+naam+' met de geodriehoek: leg de nul op P en de lange kant langs de pijl. De pijl is '+c+' cm lang, dus '+c+' cm × '+nl(t.schaal)+' N per cm ≈ '+F+' N.',
      na(mk(O,14),stapGeo(O,norm(-hoekVan(O,d))),mk(d,14),wacht(400),schrijfF(kort+' = '+c+' cm × '+nl(t.schaal)+' N/cm ≈ '+F+' N'),doe(vul(j,F))))}
  if(S.sec==='lijn'){
    var rg=lijnRegels(),nt=lijnNotities(),last=rg.length-1;
    rg.forEach(function(x,i){
      var m=doe(function(){t.vast.forEach(function(a,j){if(nt[i].r===0||t.krachten[j].r===nt[i].r){var q=tipVan(a);markeer(q.x,q.y,13)}})});
      if(i<last||S.sub==='teken')stap(x,na(m,wacht(500),schrijfF(nt[i].nota)));
      else stap(x,na(m,wacht(500),schrijfF(nt[i].nota),doe(function(){vul(0,nl(t.Fres))();S.richting=t.richting;[].forEach.call($('richting').children,function(c){c.setAttribute('aria-pressed',String(c.dataset.v===t.richting))});$('oplossing').innerHTML=groenePijl(O,t.doel[0])}),mk(t.doel[0],14)));
    });
    if(S.sub==='teken'){
      stap('Reken de lengte van de pijl uit met de krachtenschaal: '+nl(t.Fres)+' N ÷ '+nl(t.schaal)+' N per cm = '+nl(Math.abs(t.res)/10,1)+' cm.',schrijfF('lengte = '+nl(t.Fres)+' N ÷ '+nl(t.schaal)+' N/cm = '+nl(Math.abs(t.res)/10,1)+' cm'));
      stap('Teken de pijl vanuit Z, '+(t.res>0?t.rw.r:t.rw.l)+', tot het getal bij de pijl '+nl(t.Fres)+' N is.',na(mk(O,14),stapPijl(0,t.doel[0]),mk(t.doel[0],14)));
    }
    return metZoom(st);
  }
  if(S.sec==='kopstaart'){
    stap('Kies een kracht om te klonen. Hier klonen we F₂; met F₁ kom je op hetzelfde punt uit.',na(mk(t.tips[1],16),wacht(700),doe(function(){kloon(1)}),wacht(400)));
    stap('Schuif de kloon zonder hem te draaien met zijn staart naar de kop van F₁.',na(mk(t.tips[0],16),function(kl){var a={x:K.x,y:K.y},d=t.tips[0];anim(1400,function(e){K.x=a.x+(d.x-a.x)*e;K.y=a.y+(d.y-a.y)*e;tekenKloon()},kl)}));
    stap('Teken de resultante van P (de staart van F₁) naar de kop van de kloon.',na(mk(O,14),mk(t.doel[0],14),wacht(500),stapPijl(0,t.doel[0])));
  } else {
    var ont=S.sec==='ontbind',namen=ont?[['de stippellijn a','de punt van '+t.naam],['de stippellijn b','de punt van '+t.naam]]:[['F₁','de punt van F₂'],['F₂','de punt van F₁']];
    t.lijnen.forEach(function(sp,j){
      if(geo){
        stap('Leg de lange kant van de geodriehoek langs '+namen[j][0]+'.',stapGeo(O,norm(-sp.hoek)));
        stap('Schuif de geodriehoek zonder hem te draaien tot de lange kant door '+namen[j][1]+' gaat.',na(mk(sp.door,14),stapGeo({x:(sp.door.x+sp.tot.x)/2,y:(sp.door.y+sp.tot.y)/2},norm(-sp.hoek))));
        stap('Trek de hulplijn langs de lange kant.',na(mk(sp.door,14),stapLijn(sp)));
      } else stap('Trek door '+namen[j][1]+' een hulplijn evenwijdig aan '+namen[j][0]+'.',na(mk(sp.door,14),wacht(500),stapLijn(sp)));
    });
    if(ont){stap('Teken de kracht langs a: van P tot het punt waar de hulplijn de stippellijn a snijdt.',na(mk(t.doel[0],14),wacht(500),stapPijl(0,t.doel[0])));
      stap('Teken de kracht langs b: van P tot het punt waar de andere hulplijn de stippellijn b snijdt.',na(mk(t.doel[1],14),wacht(500),stapPijl(1,t.doel[1])))}
    else stap('De hulplijnen snijden elkaar. Teken de resultante van P naar dat snijpunt.',na(mk(t.doel[0],14),wacht(500),stapPijl(0,t.doel[0])));
  }
  if(S.sec==='ontbind'){meet(0,t.doel[0],'de kracht langs a','Fa');meet(1,t.doel[1],'de kracht langs b','Fb')}
  else meet(0,t.doel[0],'de resultante','Fres');
  return metZoom(st);
}
function volgendeStap(){
  var d=S.demo;if(!d||d.bezig)return;
  var s=d.st[d.i],li=document.createElement('li');li.textContent=s.tekst;$('demolijst').appendChild(li);wisMarkering();ondertitel(s.tekst);
  d.bezig=true;$('doevoor').disabled=true;
  s.doe(function(){
    d.bezig=false;d.i++;$('doevoor').disabled=false;
    if(d.i>=d.st.length){S.demo=null;wisMarkering();var p=document.createElement('p');p.className='melding goed';if(S.modus==='uitleg'){p.textContent='✓ Klaar. Kies Ander voorbeeld, of ga naar Oefenen.';$('doevoor').textContent='Stap voor stap';S.afgespeeld=true}else{S.gemaakt++;p.textContent='✓ Klaar. Probeer de volgende opgave zelf.'}$('feedback').appendChild(p);sluitAf();zetAfspeelKnop();camNaar(volleBox(),1200)}
    else{$('doevoor').textContent='Volgende stap ('+(d.i+1)+' van '+d.st.length+')';if(d.auto)S.wacht=setTimeout(function(){if(S.demo===d&&d.auto)volgendeStap()},wachttijd(s.tekst))}
  });
}
function doeVoor(auto){
  if(S.demo){clearTimeout(S.wacht);volgendeStap();return}
  if(S.klaar&&S.modus!=='uitleg')return;
  if(tweeD())S.geoAan=true;
  if(S.modus==='uitleg')$('samenvatting').open=false;
  toon();S.schat=null;$('schat').hidden=true;
  S.demo={st:bouwDemo(),i:0,bezig:false,auto:auto===true};zetAfspeelKnop();
  R.forEach(function(p){p.teken()});
  $('controleer').disabled=true;$('controleer').className='knop';$('doevoor').className=S.modus==='uitleg'?'knop':'knop hoofd';$('stappen').hidden=true;
  $('feedback').innerHTML='<p class="melding">'+(S.modus==='uitleg'?'Zo werkt het bij dit voorbeeld.':'Zo los je deze opgave op.')+(S.demo.auto?' De uitleg speelt vanzelf af.':' Klik steeds op Volgende stap.')+'</p><ol class="uitleg" id="demolijst"></ol>';
  volgendeStap();
}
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


/* ---------- uitleg: korte theorie per onderdeel ---------- */
var THEORIE={
 lijn:['Krachten op één lijn','<ul><li>Werken de krachten dezelfde kant op? Dan tel je ze op.</li><li>Werken ze tegen elkaar in? Dan trek je de kleinste af van de grootste.</li><li>De resulterende kracht wijst naar de kant die het sterkst trekt of duwt.</li><li>Zijn de krachten even groot en tegengesteld? Dan is de resulterende kracht 0 N.</li><li>Somkracht 0 betekent niet altijd draaievenwicht. Twee tegengestelde krachten op verschillende werklijnen kunnen samen een draaiend effect hebben. Onderzoek dit bij <a href="../hefbomen-katrollen.html">Hefboom in evenwicht</a>, onder Vrij proberen.</li></ul>'],
 kopstaart:['Kop-staartmethode','<ul><li>Verschuif voor de vectorsom een kopie van de ene kracht. Draai hem niet en maak hem niet langer of korter. Dit is een rekenconstructie: in de echte situatie verplaats je het aangrijpingspunt niet zomaar, want het moment kan dan veranderen.</li><li>Zet de staart van de kopie op de kop (de punt) van de andere kracht.</li><li>De resulterende kracht loopt van het begin van de eerste kracht naar de kop van de kopie.</li><li>Meet de lengte en reken om met de krachtenschaal.</li></ul>'],
 para:['Parallellogrammethode','<ul><li>Beide krachten beginnen in hetzelfde punt P.</li><li>Trek door de punt van F₁ een lijn evenwijdig aan F₂.</li><li>Trek door de punt van F₂ een lijn evenwijdig aan F₁.</li><li>Zo ontstaat een parallellogram. De resulterende kracht loopt van P naar het snijpunt van de lijnen.</li></ul>'],
 ontbind:['Ontbinden','<ul><li>Bij ontbinden splits je één kracht in twee krachten, langs twee richtingen a en b.</li><li>Trek door de punt van de kracht een lijn evenwijdig aan a en een lijn evenwijdig aan b.</li><li>De twee krachten lopen van P tot waar die lijnen a en b snijden.</li><li>Samen hebben ze hetzelfde effect als de oorspronkelijke kracht.</li></ul>']
};
var VRAGEN={
 lijn:['Maak de resulterende kracht precies 0 N. Hoe lang zijn de pijlen dan?','Wanneer wijst de resulterende kracht naar links?','Zet de derde kracht aan. Verandert de manier van rekenen?'],
 kopstaart:['Maak de hoek tussen F₁ en F₂ steeds groter. Wat gebeurt er met de resultante?','Wanneer is de resultante precies F₁ + F₂?','Kun je de resultante kleiner maken dan F₁?'],
 para:['Maak de hoek tussen F₁ en F₂ steeds groter. Wat gebeurt er met de resultante?','Wanneer is de resultante precies F₁ + F₂?','Zet ook de kop-staartmethode aan. Komen beide methodes op hetzelfde punt uit?'],
 ontbind:['Draai de kracht F. Wanneer is de kracht langs b 0 N?','Wanneer zijn de twee krachten even groot?','Is Fa + Fb gelijk aan F? Waarom wel of niet?']
};

/* ---------- eerst schatten ---------- */
function maakSchat(){
  var t=S.taak,box=$('schat'),v,opts,goed,uitleg;S.schat=null;box.innerHTML='';box.hidden=true;
  if(S.modus!=='oefenen'||S.sec==='lijn')return;
  if(S.sec==='ontbind'){
    v='Schat eerst: welke van de twee krachten wordt het grootst?';opts=['De kracht langs a','De kracht langs b','Ze zijn ongeveer even groot'];
    goed=Math.abs(t.Fa-t.Fb)<0.08*Math.max(t.Fa,t.Fb)?2:(t.Fa>t.Fb?0:1);
    uitleg='Kijk bij welke stippellijn de kracht het dichtst ligt. In die richting is het deel het grootst.';
  } else {
    var F1=t.vast[0].mm,F2=t.vast[1].mm,Rm=afst(t.O,t.doel[0])/U*10;
    v='Schat eerst: hoe groot wordt de resulterende kracht?';opts=['Kleiner dan de grootste kracht','Groter dan de grootste kracht, maar kleiner dan F₁ + F₂','Precies F₁ + F₂'];
    goed=Rm<Math.max(F1,F2)?0:1;
    uitleg='De krachten werken schuin op elkaar. Ze helpen elkaar maar voor een deel, dus de resultante is kleiner dan F₁ + F₂. Is de hoek tussen de krachten groot, dan kan hij zelfs kleiner zijn dan de grootste kracht.';
  }
  S.schat={goed:goed,klaar:false};
  box.innerHTML='<p><b>'+v+'</b></p><div class="schatknoppen">'+opts.map(function(o,i){return '<button type="button" class="knop stil" data-i="'+i+'" aria-pressed="false">'+o+'</button>'}).join('')+'</div><p class="melding" id="schatUit" aria-live="polite">Daarna kun je tekenen.</p>';
  box.hidden=false;
  [].forEach.call(box.querySelectorAll('button'),function(b){b.addEventListener('click',function(){
    if(!S.schat||S.schat.klaar)return;S.schat.klaar=true;var i=+b.dataset.i;
    b.setAttribute('aria-pressed','true');[].forEach.call(box.querySelectorAll('button'),function(c){c.disabled=true});
    $('schatUit').innerHTML=(i===goed?'<b>✓ Goed geschat.</b> ':'<b>✗ Niet helemaal.</b> ')+uitleg+' Teken nu, dan zie je het precies.';
  })});
}

/* ---------- vrij proberen ---------- */
function rij(a,b){return '<div><dt>'+a+'</dt><dd>'+b+'</dd></div>'}
function vrijTeken(){
  if(S.modus!=='vrij'||!S.taak)return;
  var t=S.taak,O=t.O,s=t.schaal,h='',m=rij('Krachtenschaal','1 cm ≙ '+nl(s)+' N');
  function F(p){return Math.round(p.mm/10*s)}
  if(S.sec==='lijn'){
    var som=0,delen='';R.forEach(function(p,i){var f=F(p)*(p.hoek===0?1:-1);som+=f;delen+=(i?(f<0?' − ':' + '):(f<0?'−':''))+Math.abs(f)+' N'});
    h+='<line class="dun" x1="'+O.x+'" y1="170" x2="'+O.x+'" y2="430"/><text class="scenetekst" x="'+(O.x-14)+'" y="405" text-anchor="end">resultante</text>';
    if(som!==0)h+=vastePijl({x:O.x,y:400,hoek:som>0?0:180,mm:Math.abs(som)/s*10,kl:'res',label:'Fres = '+Math.abs(som)+' N'});
    else h+='<g style="--c:var(--res)"><text class="p-label" x="'+(O.x+12)+'" y="405">Fres = 0 N</text></g>';
    m+=rij('Som',delen+' = '+som+' N')+rij('Resulterende kracht',Math.abs(som)+' N'+(som>0?' naar rechts':(som<0?' naar links':'')));
  } else if(S.sec==='ontbind'){
    var a=S.vrij.ahoek,b=a+90,p=R[0],T=p.tip(),fa=p.mm*Math.cos(rad(p.hoek-a)),fb=p.mm*Math.cos(rad(p.hoek-b)),Ca=pol(O,a,fa/10*U),Cb=pol(O,b,fb/10*U);
    [[a,'a'],[b,'b']].forEach(function(d){var q1=pol(O,d[0],-215),q2=pol(O,d[0],215),c=pol(O,d[0],232);h+='<line class="richtlijn" x1="'+r1(q1.x)+'" y1="'+r1(q1.y)+'" x2="'+r1(q2.x)+'" y2="'+r1(q2.y)+'"/><text class="richtlabel" x="'+r1(c.x)+'" y="'+r1(c.y+6)+'">'+d[1]+'</text>'});
    h+='<line class="werklijn" x1="'+r1(T.x)+'" y1="'+r1(T.y)+'" x2="'+r1(Ca.x)+'" y2="'+r1(Ca.y)+'"/><line class="werklijn" x1="'+r1(T.x)+'" y1="'+r1(T.y)+'" x2="'+r1(Cb.x)+'" y2="'+r1(Cb.y)+'"/>';
    if(Math.abs(fa)>=1)h+=vastePijl({x:O.x,y:O.y,hoek:fa>=0?a:a+180,mm:Math.abs(fa),kl:'res',label:'Fa = '+Math.round(Math.abs(fa)/10*s)+' N'});
    if(Math.abs(fb)>=1)h+=vastePijl({x:O.x,y:O.y,hoek:fb>=0?b:b+180,mm:Math.abs(fb),kl:'res',label:'Fb = '+Math.round(Math.abs(fb)/10*s)+' N'});
    m+=rij('Kracht F',F(p)+' N')+rij('Hoek tussen F en a',Math.round(hv(p.hoek,a))+'°')+rij('Kracht langs a',Math.round(Math.abs(fa)/10*s)+' N')+rij('Kracht langs b',Math.round(Math.abs(fb)/10*s)+' N');
  } else {
    var p1=R[0],p2=R[1],T1=p1.tip(),T2=p2.tip(),V={x:T1.x+T2.x-O.x,y:T1.y+T2.y-O.y},len=afst(O,V)/U*10;
    if(S.vrij.para)h+='<line class="werklijn" x1="'+r1(T1.x)+'" y1="'+r1(T1.y)+'" x2="'+r1(V.x)+'" y2="'+r1(V.y)+'"/><line class="werklijn" x1="'+r1(T2.x)+'" y1="'+r1(T2.y)+'" x2="'+r1(V.x)+'" y2="'+r1(V.y)+'"/>';
    if(S.vrij.kop)h+='<g class="kloonvrij">'+vastePijl({x:T1.x,y:T1.y,hoek:p2.hoek,mm:p2.mm,kl:'k2',label:''})+'</g>';
    if(len>0.5)h+=vastePijl({x:O.x,y:O.y,hoek:hoekVan(O,V),mm:len,kl:'res',label:'Fres = '+Math.round(len/10*s)+' N'});
    m+=rij('F₁',F(p1)+' N')+rij('F₂',F(p2)+' N')+rij('Hoek tussen F₁ en F₂',Math.round(hv(p1.hoek,p2.hoek))+'°')+rij('F₁ + F₂',(F(p1)+F(p2))+' N')+rij('Resulterende kracht',Math.round(len/10*s)+' N');
  }
  $('oplossing').innerHTML=h;$('vrijMeting').innerHTML=m;
}
function vrijPaneel(){
  var h='';
  if(S.sec==='lijn')h='<label class="vink" for="vrijDerde"><input type="checkbox" id="vrijDerde"'+(S.vrij.derde?' checked':'')+'> Derde kracht</label>';
  else if(S.sec==='ontbind')h='<label class="rij" for="vrijA"><span>Richting van a: <b id="vrijAw">'+S.vrij.ahoek+'°</b></span><input type="range" id="vrijA" min="0" max="80" step="5" value="'+S.vrij.ahoek+'"></label>';
  else h='<label class="vink" for="vrijPara"><input type="checkbox" id="vrijPara"'+(S.vrij.para?' checked':'')+'> Parallellogram tonen</label><label class="vink" for="vrijKop"><input type="checkbox" id="vrijKop"'+(S.vrij.kop?' checked':'')+'> Kop-staart tonen</label>';
  $('vrijOpties').innerHTML=h;
  $('vrijUitleg').textContent=S.sec==='lijn'?'Sleep de pijlpunten naar links of rechts. Onderaan zie je de resulterende kracht.':(S.sec==='ontbind'?'Sleep de punt van F en verander de richting van a. De twee krachten langs a en b rekent de app voor je uit.':'Sleep de punten van F₁ en F₂. De resulterende kracht tekent de app voor je.');
  $('vrijVragen').innerHTML=VRAGEN[S.sec].map(function(x){return '<li>'+x+'</li>'}).join('');
  if($('vrijDerde'))$('vrijDerde').addEventListener('change',function(){S.vrij.derde=this.checked;toonVrij()});
  if($('vrijPara'))$('vrijPara').addEventListener('change',function(){S.vrij.para=this.checked;vrijTeken()});
  if($('vrijKop'))$('vrijKop').addEventListener('change',function(){S.vrij.kop=this.checked;vrijTeken()});
  if($('vrijA'))$('vrijA').addEventListener('input',function(){S.vrij.ahoek=+this.value;$('vrijAw').textContent=this.value+'°';vrijTeken()});
}
function toonVrij(){
  GEN++;S.demo=null;S.klaar=false;S.schat=null;wisNotities();zetAfspeelKnop();
  var sec=S.sec,O=sec==='lijn'?{x:560,y:0}:(sec==='ontbind'?{x:520,y:330}:{x:470,y:330}),i,p;
  S.taak={O:O,vast:[],tips:[],doel:[],richtingen:[],schaal:10,scene:'',invoer:[]};
  ['scene','richt','lijnen','vast','punten','oplossing','pijlen'].forEach(function(id){$(id).innerHTML=''});
  R=[];L=[];K=null;tekenKloon();lijnZet(false);
  if(sec==='kopstaart'){S.vrij.kop=true;S.vrij.para=false}else if(sec==='para'){S.vrij.para=true;S.vrij.kop=false}
  function maakP(kl,naam,x,y,h,mm,hor){p=Pijl({kl:kl,naam:naam,staartVast:true,horizontaal:hor,na:vrijTeken});p.x=x;p.y=y;p.hoek=h;p.mm=mm;R.push(p)}
  if(sec==='lijn'){var init=[[0,40],[180,25],[0,15]],n=S.vrij.derde?3:2;for(i=0;i<n;i++)maakP('k'+(i+1),'F'+SUB[i+1],O.x,[200,260,320][i],init[i][0],init[i][1],true)}
  else if(sec==='ontbind'){maakP('k1','F',O.x,O.y,50,45,false);$('punten').innerHTML='<circle class="punt" cx="'+O.x+'" cy="'+O.y+'" r="4.5"/><text class="puntlabel" text-anchor="end" x="'+(O.x-10)+'" y="'+(O.y-9)+'">P</text>'}
  else{maakP('k1','F₁',O.x,O.y,35,35,false);maakP('k2','F₂',O.x,O.y,330,45,false);$('punten').innerHTML='<circle class="punt" cx="'+O.x+'" cy="'+O.y+'" r="4.5"/><text class="puntlabel" text-anchor="end" x="'+(O.x-10)+'" y="'+(O.y-9)+'">P</text>'}
  zetBeeld();$('traytekst').textContent='';document.querySelector('#alles .tray').style.display='none';
  $('bediening').textContent='Sleep een pijlpunt om de kracht te draaien en langer of korter te maken.'+(metGeo()?' Geodriehoek: sleep het midden om te verplaatsen en een punt om te draaien.':'');
  G.x=126;G.y=330;G.r=0;tekenGeo();
  R.forEach(function(q){q.teken()});
  vrijPaneel();vrijTeken();zichtbaarheid();
}

/* ---------- tabbladen ---------- */
function zichtbaarheid(){
  var m=S.modus,oef=m==='oefenen',uit=m==='uitleg',vrij=m==='vrij';
  $('blokUitleg').hidden=!uit;$('blokVrij').hidden=!vrij;$('opties').hidden=vrij;
  ['kop','tekst','opdracht','gegevens','knoppen','feedback'].forEach(function(id){$(id).hidden=vrij});
  if(vrij){$('invoer').hidden=true;$('schat').hidden=true}
  if(!oef)$('stappen').hidden=true;
  ['score','controleer','volgende','opnieuw'].forEach(function(id){$(id).hidden=!oef});
  $('ander').hidden=!uit;$('afspelen').hidden=!uit;
  if(vrij)['kloon0','kloon1','lijnknop','lijnweg'].forEach(function(id){$(id).hidden=true});
  if(uit){$('uitlegKop').textContent=THEORIE[S.sec][0];$('uitlegTekst').innerHTML=THEORIE[S.sec][1]}
}
function zetModus(m,metHash){
  S.modus=m;GEN++;S.demo=null;
  [].forEach.call(document.querySelectorAll('.tab'),function(b){b.setAttribute('aria-selected',String(b.dataset.m===m))});
  if(m==='uitleg')$('samenvatting').open=true;
  if(metHash){try{history.replaceState(null,'','#'+m)}catch(e){}}
  nieuw();
}
[].forEach.call(document.querySelectorAll('.tab'),function(b){b.addEventListener('click',function(){zetModus(b.dataset.m,true)})});
$('ander').addEventListener('click',function(){nieuw()});

/* ---------- knoppen ---------- */
$('controleer').addEventListener('click',controleer);
$('toon').addEventListener('click',toonUitwerking);
$('opnieuw').addEventListener('click',function(){if(S.klaar)nieuw();else toon()});
$('volgende').addEventListener('click',function(){S.nr++;nieuw()});
$('geoknop').addEventListener('click',function(){S.geoAan=!S.geoAan;zetBeeld();var inTray=R.every(function(p){return p.y<64});if(inTray)parkeer();else R.forEach(function(p){begrens(p);p.teken()})});
function segment(id,fn){[].forEach.call($(id).children,function(b){b.addEventListener('click',function(){[].forEach.call($(id).children,function(c){c.setAttribute('aria-pressed',String(c===b))});fn(b.dataset.v)})})}
segment('optSub',function(v){S.sub=v;nieuw()});
segment('optHulp',function(v){S.hulp=v;toon()});
segment('optCtx',function(v){S.ctx=v==='1';nieuw()});
function kiesSec(s,metHash){
  S.sec=s;
  [].forEach.call(document.querySelectorAll('.niveau'),function(b){b.setAttribute('aria-pressed',String(b.dataset.s===s));if(metHash&&b.dataset.s===s&&S.modus==='oefenen'){try{history.replaceState(null,'','#'+b.id)}catch(e){}}});
  if(S.modus==='uitleg')$('samenvatting').open=true;
  nieuw();
}
[].forEach.call(document.querySelectorAll('.niveau'),function(b){b.addEventListener('click',function(){kiesSec(b.dataset.s,true)})});
var hs=(location.hash||'').slice(1),start=document.getElementById(hs);
kiesSec(start&&start.dataset&&start.dataset.s?start.dataset.s:'lijn',false);
if(hs==='vrij'||hs==='uitleg')zetModus(hs,false);
window.KS={S:S,G:G,get R(){return R},get L(){return L},get K(){return K},set K(v){K=v;tekenKloon()},lijn:function(a,b){L.push({x1:a.x,y1:a.y,x2:b.x,y2:b.y,el:el('line',{'class':'werklijn',x1:a.x,y1:a.y,x2:b.x,y2:b.y},$('lijnen'))})},controleer:controleer,nieuw:nieuw,modus:zetModus,klopt:function(){var t=S.taak;if(S.sec==='lijn')return S.sub==='reken'?(invoerGoed()&&S.richting===t.richting):(afst(R[0],t.O)<=6&&afst(R[0].tip(),t.doel[0])<=2);return (S.sec==='kopstaart'?kloonGoed():t.lijnen.every(lijnGoed))&&pijlenGoed()&&invoerGoed()},tekenGeo:tekenGeo};
})();
