/* Niveau 6 van Krachten tekenen. Geen afhankelijkheden of tweede animatieklok. */
(function(root){
'use strict';
const U=32,rad=a=>a*Math.PI/180,norm=a=>(a%360+360)%360;
const nl=(n,d=1)=>Number(n.toFixed(d)).toLocaleString('nl-NL',{maximumFractionDigits:d}).replace(/\./g,'\u00a0');
const pick=(a,r)=>a[Math.floor(r()*a.length)],dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function vector(F,hoek){return {x:F*Math.cos(rad(hoek)),y:F*Math.sin(rad(hoek))};}
function sum(vectors){
  let x=0,y=0;vectors.forEach(v=>{const q=vector(v.F,v.hoek);x+=q.x;y+=q.y;});
  if(Math.abs(x)<1e-9)x=0;if(Math.abs(y)<1e-9)y=0;
  const F=Math.hypot(x,y);return {x,y,F,zero:F<1e-9,hoek:F<1e-9?0:norm(Math.atan2(y,x)*180/Math.PI)};
}
function tip(p,hoek,mm){return {x:p.x+Math.cos(rad(hoek))*mm*U/10,y:p.y-Math.sin(rad(hoek))*mm*U/10};}
function make(index=0,mode='mix',random=Math.random){
  const cycle=mode==='lijn'?[0,2,4,1,3]:mode==='schuin'?[5,6,7]:[0,5,2,6,4,7,1,5,3,6];
  const kind=cycle[index%cycle.length],base=pick([0,90,180,270],random),scale=pick([2,5,10,20,50],random),p={x:600,y:330};
  let a,b;
  if(kind===0)a=b=pick([0,180],random);
  else if(kind===1)a=b=pick([90,270],random);
  else if(kind===2){a=pick([0,180],random);b=norm(a+180);}
  else if(kind===3){a=pick([90,270],random);b=norm(a+180);}
  else if(kind===4){a=base;b=norm(base+180);}
  else if(kind===5){a=base;b=norm(base+90);}
  else {const opening=pick(kind===6?[20,30,40]:[50,60,70],random);a=norm(base+opening);b=norm(base-opening);}
  const choices=[];
  for(let m1=10;m1<=30;m1++)for(let m2=10;m2<=30;m2++){
    if(kind===4&&m1!==m2)continue;
    const res=sum([{F:m1,hoek:a},{F:m2,hoek:b}]);
    if(kind===4||!res.zero&&res.F>=8&&res.F<=55)choices.push([m1,m2]);
  }
  const ms=pick(choices,random),vectors=ms.map((mm,i)=>({mm,F:mm/10*scale,hoek:i?b:a,name:i?'F₂':'F₁'}));
  vectors.forEach(v=>v.tip=tip(p,v.hoek,v.mm));
  const result=sum(vectors);result.mm=result.F/scale*10;result.tip=tip(p,result.hoek,result.mm);
  const schuin=kind>=5;
  return {som:{kind,schuin,vectors,result,lijnen:[]},punt:p,label:'P',hoek:result.hoek,mm:result.mm,F:result.F,schaal:scale,soort:'som',kracht:'resultante van de twee krachten',scene:'<circle class="f-canvas rand" cx="600" cy="330" r="16"/>',
    tekst:'Op knooppunt P werken twee krachten in hetzelfde vlak. We zoeken de resultante van alleen deze twee krachten. '+(schuin?'Gebruik de parallellogrammethode.':'De twee krachten liggen op dezelfde werklijn.'),
    puntHint:'Beide krachten werken in P. De resultante begint daarom ook in P. Bij 0 N teken je geen resultantepijl.'};
}
function expectedLines(t){const s=t.som;return s.schuin?s.vectors.map((v,i)=>({a:v.tip,b:s.result.tip,hoek:s.vectors[1-i].hoek})):[];}
function segmentDistance(p,l){const dx=l.b.x-l.a.x,dy=l.b.y-l.a.y,L=dx*dx+dy*dy;if(!L)return dist(p,l.a);const u=Math.max(0,Math.min(1,((p.x-l.a.x)*dx+(p.y-l.a.y)*dy)/L));return dist(p,{x:l.a.x+u*dx,y:l.a.y+u*dy});}
function linesGood(t){
  const used=new Set();return expectedLines(t).every(sp=>{
    const i=t.som.lijnen.findIndex((l,j)=>{
      if(used.has(j))return false;
      const dx=l.b.x-l.a.x,dy=l.b.y-l.a.y,L=Math.hypot(dx,dy);
      if(!Number.isFinite(L)||L<8)return false;
      const ux=Math.cos(rad(sp.hoek)),uy=-Math.sin(rad(sp.hoek));
      return Math.abs((dx*ux+dy*uy)/L)>=Math.cos(rad(2.5))&&Math.abs((sp.a.x-l.a.x)*dy-(sp.a.y-l.a.y)*dx)/L<=6&&segmentDistance(sp.a,l)<=8&&segmentDistance(sp.b,l)<=10;
    });
    if(i<0)return false;used.add(i);return true;
  });
}
function assess(t,p,F,zero){
  const s=t.som,r=s.result,angle=Math.abs(((p.hoek-r.hoek)%360+540)%360-180);
  return [['Hulplijnen',!s.schuin||linesGood(t)],['Grootte in N',Number.isFinite(F)&&Math.abs(F-r.F)<=(s.schuin?t.schaal*.1:.01)+1e-9],
    ['Resultantepijl',r.zero?zero:!zero&&dist(p,t.punt)<=6&&angle<=4&&Math.abs(p.mm-r.mm)<=1+1e-9]];
}
function explanation(t){
  const s=t.som,r=s.result;
  if(s.schuin)return ['Trek door de punt van F₁ een lijn evenwijdig aan F₂. Trek door de punt van F₂ een lijn evenwijdig aan F₁.','De resultante loopt van P naar het snijpunt van de hulplijnen.',
    'Meet de diagonaal: ongeveer '+nl(r.mm/10)+' cm. Met de krachtenschaal: '+nl(r.mm/10,2)+' cm × '+nl(t.schaal)+' N/cm ≈ '+nl(r.F)+' N.'];
  const same=s.kind<2,v=s.vectors;
  return ['Krachten met dezelfde zin tel je op. Bij tegengestelde zin trek je de kleinste grootte van de grootste af.',
    nl(same?v[0].F:Math.max(v[0].F,v[1].F))+' N '+(same?'+':'−')+' '+nl(same?v[1].F:Math.min(v[0].F,v[1].F))+' N = '+nl(r.F)+' N.',
    r.zero?'De resultante is 0 N. Je tekent geen pijl; 0 N heeft geen zin. Dit geldt voor de twee getoonde krachten.':'De resultante heeft de zin van de grootste krachtgroep. Lengte: '+nl(r.F)+' N ÷ '+nl(t.schaal)+' N/cm = '+nl(r.mm/10)+' cm.'];
}
/* Zelfde pijlvorm als de krachtpijl van de leerling: lijn 3,5 breed, punt 15 lang en 12 breed. */
function arrow(p,v,role,side,shift){
  const r=n=>Math.round(n*10)/10,dx=v.tip.x-p.x,dy=v.tip.y-p.y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,ox=-uy*(shift||0),oy=ux*(shift||0);
  const s={x:p.x+ox,y:p.y+oy},q={x:v.tip.x+ox,y:v.tip.y+oy},hl=Math.min(15,L*.6),bx=q.x-ux*hl,by=q.y-uy*hl;
  const x=(s.x+q.x)/2-uy*22*side,y=(s.y+q.y)/2+ux*22*side+5;
  const lijn=' x1="'+r(s.x)+'" y1="'+r(s.y)+'" x2="'+r(bx)+'" y2="'+r(by)+'"';
  return '<g data-krachtrol="'+role+'"><line class="som-pijlrand"'+lijn+'/><line'+lijn+' stroke="currentColor" stroke-width="3.5"/><polygon class="som-pijlkoprand" fill="currentColor" points="'+r(q.x)+','+r(q.y)+' '+r(bx-uy*6)+','+r(by+ux*6)+' '+r(bx+uy*6)+','+r(by-ux*6)+'"/><text class="som-label" x="'+r(x)+'" y="'+r(y)+'" text-anchor="middle">'+v.name+' = '+nl(v.F)+' N</text></g>';
}
function drawing(t){
  const s=t.som;let text='';
  // Langste eerst. Bij gelijke zin liggen de pijlen een paar millimeter naast elkaar, zodat je beide ziet.
  const naast=s.kind<2?12:0;
  [0,1].sort((a,b)=>s.vectors[b].mm-s.vectors[a].mm).forEach(i=>text+=arrow(t.punt,s.vectors[i],i?'f2':'f1',i?-1:1,i?-naast:naast));
  s.lijnen.forEach(l=>text+='<line class="som-lijn" x1="'+l.a.x+'" y1="'+l.a.y+'" x2="'+l.b.x+'" y2="'+l.b.y+'"/>');
  return text;
}
function mount(api){
  const $=id=>document.getElementById(id),svg=$('veld'),region=$('somTools'),hit=$('somVang');
  let drawingOn=false,first=null,drag=null,cursor={x:600,y:330},preview=null;
  const task=()=>{const t=api.task();return t&&t.som?t:null;},locked=()=>api.locked();
  const pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return {x:Math.max(300,Math.min(900,q.x)),y:Math.max(80,Math.min(570,q.y))};};
  function render(){
    const t=task();$('somHulp').innerHTML=t?drawing(t):'';
    let h='';if(drawingOn){h='<path d="M'+(cursor.x-9)+' '+cursor.y+'H'+(cursor.x+9)+' M'+cursor.x+' '+(cursor.y-9)+'V'+(cursor.y+9)+'" stroke="var(--ink)" stroke-width="2"/>';if(first&&preview)h+='<line class="som-lijn" x1="'+first.x+'" y1="'+first.y+'" x2="'+preview.x+'" y2="'+preview.y+'"/>';}
    $('somCursor').innerHTML=h;
  }
  function cancel(){
    const d=drag;drag=null;if(d&&hit.hasPointerCapture(d.id))hit.releasePointerCapture(d.id);
    drawingOn=false;first=null;preview=null;hit.setAttribute('hidden','');$('somLijn').setAttribute('aria-pressed','false');render();
  }
  function refresh(){
    const t=task(),show=!!t&&api.mode()!=='vrij';region.hidden=!show;
    if(!show){if(drawingOn)cancel();$('somHulp').innerHTML='';return;}
    $('somConstructie').hidden=!t.som.schuin;
    $('somUitleg').textContent=t.som.schuin?'Teken twee hulplijnen: door elke pijlpunt een lijn evenwijdig aan de andere kracht. Meet daarna de diagonaal met de geodriehoek.':'Bereken de somkracht. Dezelfde zin: optellen. Tegengestelde zin: aftrekken. Bij 0 N teken je geen pijl.';
    ['somNul','somKracht','somSoort','somLijn','somWis'].forEach(id=>$(id).disabled=locked());
    if(locked()&&drawingOn)cancel();render();
  }
  function reset(){cancel();const t=task();if(t)t.som.lijnen=[];$('somNul').checked=false;$('somKracht').value='';$('somStatus').textContent='';refresh();}
  function status(){const x=(cursor.x-600)/U,y=(330-cursor.y)/U;$('somStatus').textContent=(first?'Kies het tweede punt. ':'Kies het eerste punt. ')+'Tekenpunt: '+nl(Math.abs(x))+' cm '+(x<0?'links':'rechts')+' en '+nl(Math.abs(y))+' cm '+(y<0?'onder':'boven')+' P. Enter kiest; Escape stopt.';}
  function focusCursor(center=false){
    const q=new DOMPoint(cursor.x,cursor.y).matrixTransform(svg.getScreenCTM()),vp=$('tekenvenster'),b=vp.getBoundingClientRect();
    if(center||q.x<b.left+30||q.x>b.right-30)vp.scrollLeft+=q.x-b.left-vp.clientWidth/2;
    if(center||q.y<60||q.y>innerHeight-60)window.scrollBy(0,q.y-innerHeight/2);
  }
  function add(q){
    const t=task();if(!t||locked())return;
    if(!first){first={...q};preview={...q};status();render();return;}
    if(dist(first,q)<8){$('somStatus').textContent='Kies een tweede punt verder van het eerste punt.';return;}
    t.som.lijnen.push({a:{...first},b:{...q}});cancel();$('somLijn').focus({preventScroll:true});$('somStatus').textContent='Hulplijn getekend. Teken zo nodig de andere lijn. Je kunt de laatste lijn wissen.';
  }
  $('somLijn').onclick=()=>{
    const t=task();if(!t||locked())return;
    if(drawingOn){cancel();return;}
    if(t.som.lijnen.length>=8){$('somStatus').textContent='Wis eerst een hulplijn: maximaal acht lijnen.';return;}
    api.stopDrag();drawingOn=true;first=null;preview=null;cursor={...t.punt};hit.removeAttribute('hidden');$('somLijn').setAttribute('aria-pressed','true');status();render();focusCursor(true);hit.focus({preventScroll:true});
  };
  $('somWis').onclick=()=>{const t=task();if(t&&!locked()){cancel();t.som.lijnen.pop();render();$('somStatus').textContent='De laatste hulplijn is gewist.';}};
  $('somNul').onchange=()=>{cancel();api.sync();};
  $('somKracht').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();api.check();}};
  $('somSoort').onchange=()=>{cancel();api.newTask();};
  hit.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary||drag||!drawingOn||locked())return;
    e.preventDefault();const q=pt(e);cursor=q;
    if(first){add(q);return;}
    add(q);drag={id:e.pointerId,start:q};hit.setPointerCapture(e.pointerId);
  });
  hit.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;e.preventDefault();cursor=pt(e);preview=cursor;render();});
  const end=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const d=drag;drag=null;if(hit.hasPointerCapture(e.pointerId))hit.releasePointerCapture(e.pointerId);
    if(e.type==='pointerup'){const q=pt(e);if(dist(d.start,q)>=8)add(q);}
    else{first=null;preview=null;render();}
  };
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>hit.addEventListener(type,end));
  svg.addEventListener('touchstart',e=>{if(drawingOn&&e.target===hit)e.preventDefault();},{passive:false});
  hit.addEventListener('keydown',e=>{
    if(!drawingOn||locked())return;
    const step=e.shiftKey?10:1,d={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
    if(d){e.preventDefault();cursor={x:Math.max(300,Math.min(900,cursor.x+d[0])),y:Math.max(80,Math.min(570,cursor.y+d[1]))};preview=first?cursor:null;render();status();focusCursor();}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();add(cursor);}
    else if(e.key==='Escape'){e.preventDefault();cancel();$('somLijn').focus();}
  });
  window.addEventListener('blur',cancel);
  return {reset,refresh,cancel,render,
    demoLine(i,k=1){const t=task(),l=expectedLines(t)[i];if(!l)return;t.som.lijnen[i]={a:{...l.a},b:{x:l.a.x+(l.b.x-l.a.x)*k,y:l.a.y+(l.b.y-l.a.y)*k}};render();},
    reveal(){const t=task();if(!t)return;t.som.lijnen=expectedLines(t).map(l=>({a:{...l.a},b:{...l.b}}));$('somNul').checked=t.som.result.zero;render();api.sync();}
  };
}
const api={make,vector,sum,expectedLines,linesGood,assess,explanation,drawing,mount};
if(typeof module==='object'&&module.exports)module.exports=api;else root.KrachtenOptellen=api;
})(typeof window==='object'?window:globalThis);
