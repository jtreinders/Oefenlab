/* ================= meetkunde ================= */
var NS='http://www.w3.org/2000/svg';
function P(x,y){return {x:x,y:y}}
function vsub(a,b){return P(a.x-b.x,a.y-b.y)} function vadd(a,b){return P(a.x+b.x,a.y+b.y)} function vmul(a,k){return P(a.x*k,a.y*k)}
function dot(a,b){return a.x*b.x+a.y*b.y} function cross(a,b){return a.x*b.y-a.y*b.x}
function len(a){return Math.hypot(a.x,a.y)} function dist(a,b){return len(vsub(a,b))}
function unit(a){var l=len(a)||1;return P(a.x/l,a.y/l)}
function rot(p,deg,c){c=c||P(0,0);var r=deg*Math.PI/180,s=Math.sin(r),co=Math.cos(r),d=vsub(p,c);return P(c.x+d.x*co-d.y*s,c.y+d.x*s+d.y*co)}
function angAt(v,a,b){var u=vsub(a,v),w=vsub(b,v);return Math.acos(Math.max(-1,Math.min(1,dot(u,w)/(len(u)*len(w)))))*180/Math.PI}
function dirDeg(a){return Math.atan2(a.y,a.x)*180/Math.PI}
function centroid(ps){var x=0,y=0;ps.forEach(function(p){x+=p.x;y+=p.y});return P(x/ps.length,y/ps.length)}
function interLines(p1,d1,p2,d2){var c=cross(d1,d2);if(Math.abs(c)<1e-9)return null;var t=cross(vsub(p2,p1),d2)/c;return vadd(p1,vmul(d1,t))}
function reflect(p,a,b){var d=unit(vsub(b,a)),v=vsub(p,a),pr=vadd(a,vmul(d,dot(v,d)));return vsub(vmul(pr,2),p)}
function polyAngles(ps){var n=ps.length;return ps.map(function(p,i){return angAt(p,ps[(i+n-1)%n],ps[(i+1)%n])})}
function isConvex(ps){var n=ps.length,s=0;for(var i=0;i<n;i++){var c=cross(vsub(ps[(i+1)%n],ps[i]),vsub(ps[(i+2)%n],ps[(i+1)%n]));if(Math.abs(c)<1e-9)return false;if(!s)s=Math.sign(c);else if(Math.sign(c)!==s)return false}return true}
function selfCross(ps){if(ps.length<4)return false;function x(a,b,c,d){var d1=cross(vsub(b,a),vsub(c,a)),d2=cross(vsub(b,a),vsub(d,a)),d3=cross(vsub(d,c),vsub(a,c)),d4=cross(vsub(d,c),vsub(b,c));return d1*d2<0&&d3*d4<0}
  var n=ps.length;for(var i=0;i<n;i++)for(var j=i+2;j<n;j++){if(i===0&&j===n-1)continue;if(x(ps[i],ps[(i+1)%n],ps[j],ps[(j+1)%n]))return true}return false}

/* eigenschappen + naam van een veelhoek; tol in graden en relatief voor lengtes */
function analyse(ps,o){
  o=o||{}; var ta=o.ta||1.2, tl=o.tl||0.025, n=ps.length;
  var sides=[],i,j; for(i=0;i<n;i++) sides.push(vsub(ps[(i+1)%n],ps[i]));
  var L=sides.map(len), A=polyAngles(ps), mean=L.reduce(function(a,b){return a+b},0)/n;
  function eqL(a,b){return Math.abs(a-b)<=tl*mean}
  function par(a,b){return Math.abs(Math.asin(Math.max(-1,Math.min(1,cross(unit(a),unit(b))))))*180/Math.PI<ta}
  var right=A.map(function(a){return Math.abs(a-90)<ta});
  /* groepen gelijke zijden */
  var grp=new Array(n).fill(0),g=0; for(i=0;i<n;i++){if(grp[i])continue;var m=[i];for(j=i+1;j<n;j++)if(!grp[j]&&eqL(L[i],L[j]))m.push(j);if(m.length>1){g++;m.forEach(function(k){grp[k]=g})}}
  var pars=[]; for(i=0;i<n;i++)for(j=i+1;j<n;j++)if(par(sides[i],sides[j]))pars.push([i,j]);
  var r={n:n,L:L,A:A,right:right,grp:grp,pars:pars,convex:isConvex(ps),cross:selfCross(ps)};
  var nr=right.filter(Boolean).length, allEq=L.every(function(l){return eqL(l,L[0])});
  if(n===3){
    var e=[eqL(L[0],L[1]),eqL(L[1],L[2]),eqL(L[2],L[0])].filter(Boolean).length;
    r.name=e===3?'gelijkzijdige driehoek':(e>=1&&nr?'gelijkbenige rechthoekige driehoek':nr?'rechthoekige driehoek':e>=1?'gelijkbenige driehoek':'gewone driehoek');
  } else if(n===4){
    if(r.cross){r.name='geen vierhoek (de zijden kruisen)';}
    else {
      var p1=par(sides[0],sides[2]),p2=par(sides[1],sides[3]);
      if(p1&&p2) r.name=nr===4&&allEq?'vierkant':nr===4?'rechthoek':allEq?'ruit':'parallellogram';
      else if(p1||p2){var legs=p1?[1,3]:[0,2];
        r.name=nr>=2?'rechthoekig trapezium':eqL(L[legs[0]],L[legs[1]])?'gelijkbenig trapezium':'trapezium';}
      else if(r.convex&&((eqL(L[0],L[1])&&eqL(L[2],L[3]))||(eqL(L[1],L[2])&&eqL(L[3],L[0])))) r.name='vlieger';
      else r.name='gewone vierhoek';
    }
  } else r.name=['','','','','','vijfhoek','zeshoek','zevenhoek','achthoek'][n]||n+'-hoek';
  r.sum=A.reduce(function(a,b){return a+b},0);
  r.sym=r.cross?[]:symAxes(ps,tl*mean);
  return r;
}

/* symmetrieassen: lijnen door het zwaartepunt en een hoekpunt of het midden van een zijde */
function symAxes(ps,tol){
  var n=ps.length,c=centroid(ps),cand=[],out=[];tol=tol||0.05;
  ps.forEach(function(p,i){cand.push(p);cand.push(vmul(vadd(p,ps[(i+1)%n]),.5))});
  cand.forEach(function(q){ if(dist(q,c)<1e-6) return;
    var d=unit(vsub(q,c));
    if(out.some(function(o){return Math.abs(cross(o.d,d))<1e-3})) return;
    var b=vadd(c,d), ok=ps.every(function(p){var r=reflect(p,c,b);return ps.some(function(t){return dist(t,r)<=tol})});
    if(ok) out.push({c:c,d:d});
  });
  return out;
}
/* ================= tekenen ================= */
function Fig(box,o){
  o=o||{}; var f={};
  var pad=o.pad===undefined?28:o.pad, cw=box.clientWidth||520, W=o.sx?Math.round((o.x1-o.x0)*o.sx+2*pad):Math.max(300,Math.min(o.maxW||560,cw)), sx=o.sx||(W-2*pad)/(o.x1-o.x0), H=Math.round((o.y1-o.y0)*sx+2*pad);
  function X(x){return pad+(x-o.x0)*sx} function Y(y){return H-pad-(y-o.y0)*sx}
  function iX(px){return o.x0+(px-pad)/sx} function iY(py){return o.y0+(H-pad-py)/sx}
  var h='<svg class="fg" viewBox="0 0 '+W+' '+H+'" style="max-width:'+W+'px" role="img" aria-label="'+esc(o.title||'Figuur')+'">';var sid='fgs'+(Fig.n=(Fig.n||0)+1);h+='<g class="fg-scene" id="'+sid+'">';
  if(o.grid){h+='<g class="fg-grid">';for(var x=Math.ceil(o.x0);x<=o.x1;x++)h+='<line x1="'+X(x)+'" y1="'+Y(o.y0)+'" x2="'+X(x)+'" y2="'+Y(o.y1)+'"/>';for(var y=Math.ceil(o.y0);y<=o.y1;y++)h+='<line x1="'+X(o.x0)+'" y1="'+Y(y)+'" x2="'+X(o.x1)+'" y2="'+Y(y)+'"/>';h+='</g>'}
  if(o.axes){h+='<g class="fg-ax"><line x1="'+X(o.x0)+'" y1="'+Y(0)+'" x2="'+X(o.x1)+'" y2="'+Y(0)+'"/><line x1="'+X(0)+'" y1="'+Y(o.y0)+'" x2="'+X(0)+'" y2="'+Y(o.y1)+'"/>';
    for(x=Math.ceil(o.x0);x<=o.x1;x++)if(x)h+='<text x="'+X(x)+'" y="'+(Y(0)+17)+'" class="tx">'+String(x).replace('-','−')+'</text>';
    for(y=Math.ceil(o.y0);y<=o.y1;y++)if(y)h+='<text x="'+(X(0)-7)+'" y="'+(Y(y)+5)+'" class="ty">'+String(y).replace('-','−')+'</text>';
    h+='<text x="'+(X(0)-7)+'" y="'+(Y(0)+17)+'" class="ty">0</text></g>'}
  h+='<g class="fg-l"></g><g class="fg-t"></g></g><rect class="fg-hit" x="0" y="0" width="'+W+'" height="'+H+'"/></svg>';
  box.innerHTML='<div class="fgw">'+h+'</div>';
  var svg=$('svg',box), L=$('.fg-l',box), T=$('.fg-t',box);
  function el(t,a,par){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);(par||L).appendChild(n);return n}
  function S(p){return P(X(p.x),Y(p.y))}
  f.sid=sid; f.el=el; f.S=S; f.X=X; f.Y=Y; f.W=W; f.H=H; f.sx=sx; f.o=o; f.svg=svg; f.L=L; f.T=T;
  f.clear=function(){L.innerHTML='';T.innerHTML=''};
  f.wp=function(ev){var r=svg.getBoundingClientRect();return P(iX((ev.clientX-r.left)/r.width*W),iY((ev.clientY-r.top)/r.height*H))};
  f.sp=function(ev){var r=svg.getBoundingClientRect();return P((ev.clientX-r.left)/r.width*W,(ev.clientY-r.top)/r.height*H)};
  f.hit=$('.fg-hit',box);
  f.poly=function(ps,cls,close){return el(close===false?'polyline':'polygon',{points:ps.map(function(p){var s=S(p);return s.x.toFixed(1)+','+s.y.toFixed(1)}).join(' '),'class':'fp '+(cls||'')})};
  f.seg=function(a,b,cls){var A=S(a),B=S(b);return el('line',{x1:A.x,y1:A.y,x2:B.x,y2:B.y,'class':'fs '+(cls||'')})};
  f.dot=function(p,cls,r){var s=S(p);return el('circle',{cx:s.x,cy:s.y,r:r||5,'class':'fd '+(cls||'')},T)};
  f.text=function(p,t,cls,dx,dy){var s=S(p);var n=el('text',{x:s.x+(dx||0),y:s.y+(dy||0),'class':'ft '+(cls||'')},T);n.textContent=t;return n};
  /* letter bij een hoekpunt, naar buiten */
  f.label=function(ps,i,t,cls){var c=centroid(ps),p=ps[i],d=unit(vsub(S(p),S(c)));var s=S(p);var n=el('text',{x:s.x+d.x*16,y:s.y+d.y*16+6,'class':'fl '+(cls||'')},T);n.textContent=t;return n};
  /* hoekboog met tekst */
  f.arc=function(v,a,b,txt,cls,r){
    r=r||26; var V=S(v),A=S(a),B=S(b), u=unit(vsub(A,V)), w=unit(vsub(B,V));
    var ang=Math.acos(Math.max(-1,Math.min(1,dot(u,w)))), sweep=cross(u,w)>0?1:0;
    var p1=vadd(V,vmul(u,r)), p2=vadd(V,vmul(w,r));
    var g=el('g',{'class':'fa '+(cls||'')});
    el('path',{d:'M'+p1.x+' '+p1.y+' A'+r+' '+r+' 0 0 '+sweep+' '+p2.x+' '+p2.y},g);
    if(txt!==undefined&&txt!==null&&txt!==''){var m=unit(vadd(u,w)); if(len(vadd(u,w))<1e-6)m=P(-u.y,u.x); var rr=r+(ang<0.6?26:16), q=vadd(V,vmul(m,rr));
      var t=el('text',{x:q.x,y:q.y+5,'class':'fat'},g);t.textContent=txt}
    return g;
  };
  f.rightMark=function(v,a,b,cls){var V=S(v),u=unit(vsub(S(a),V)),w=unit(vsub(S(b),V)),k=12;
    var p1=vadd(V,vmul(u,k)),p2=vadd(p1,vmul(w,k)),p3=vadd(V,vmul(w,k));return el('path',{d:'M'+p1.x+' '+p1.y+' L'+p2.x+' '+p2.y+' L'+p3.x+' '+p3.y,'class':'fr '+(cls||'')})};
  f.ticks=function(a,b,n,cls){var A=S(a),B=S(b),m=vmul(vadd(A,B),.5),d=unit(vsub(B,A)),nn=P(-d.y,d.x);
    for(var i=0;i<n;i++){var c=vadd(m,vmul(d,(i-(n-1)/2)*6));el('line',{x1:c.x-nn.x*7,y1:c.y-nn.y*7,x2:c.x+nn.x*7,y2:c.y+nn.y*7,'class':'fk '+(cls||'')})}};
  f.parArrow=function(a,b,n,cls){var A=S(a),B=S(b),m=vmul(vadd(A,B),.5),d=unit(vsub(B,A)),nn=P(-d.y,d.x);
    for(var i=0;i<n;i++){var c=vadd(m,vmul(d,(i-(n-1)/2)*8+4)),t1=vadd(vsub(c,vmul(d,8)),vmul(nn,6)),t2=vsub(vsub(c,vmul(d,8)),vmul(nn,6));
      el('path',{d:'M'+t1.x+' '+t1.y+' L'+c.x+' '+c.y+' L'+t2.x+' '+t2.y,'class':'fpa '+(cls||'')})}};
  /* alle tekens van een veelhoek */
  f.marks=function(ps,an,opt){opt=opt||{};an=an||analyse(ps);var n=ps.length;
    if(opt.right!==false) an.right.forEach(function(r,i){if(r)f.rightMark(ps[i],ps[(i+n-1)%n],ps[(i+1)%n])});
    if(opt.ticks!==false) an.grp.forEach(function(g,i){if(g)f.ticks(ps[i],ps[(i+1)%n],g)});
    if(opt.par!==false&&n>3) an.pars.forEach(function(pr,k){if(k<2){f.parArrow(ps[pr[0]],ps[(pr[0]+1)%n],k+1);var a=ps[pr[1]],b=ps[(pr[1]+1)%n];
      var d0=vsub(ps[(pr[0]+1)%n],ps[pr[0]]),d1=vsub(b,a); if(dot(d0,d1)<0){f.parArrow(b,a,k+1)}else f.parArrow(a,b,k+1)}});
  };
  f.onPick=function(cb){$('.fg-hit',box).addEventListener('click',function(ev){var r=svg.getBoundingClientRect();cb(P(iX((ev.clientX-r.left)/r.width*W),iY((ev.clientY-r.top)/r.height*H)))})};
  f.pickAt=function(p){var r=svg.getBoundingClientRect();$('.fg-hit',box).dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+X(p.x)/W*r.width,clientY:r.top+Y(p.y)/H*r.height}))};
  /* slepen van punten: cb(index, wereldpunt) */
  f.draggable=function(getPts,cb,snap){
    var hit=$('.fg-hit',box), cur=-1;
    function wp(ev){var r=svg.getBoundingClientRect();return P(iX((ev.clientX-r.left)/r.width*W),iY((ev.clientY-r.top)/r.height*H))}
    hit.addEventListener('pointerdown',function(ev){var p=wp(ev),ps=getPts(),best=-1,bd=1e9;ps.forEach(function(q,i){var d=dist(S(q),S(p));if(d<bd){bd=d;best=i}});
      if(bd<34){cur=best;hit.setPointerCapture(ev.pointerId);ev.preventDefault()}});
    hit.addEventListener('pointermove',function(ev){if(cur<0)return;var p=wp(ev);p.x=Math.max(o.x0,Math.min(o.x1,p.x));p.y=Math.max(o.y0,Math.min(o.y1,p.y));if(snap)p=snap(p);cb(cur,p)});
    function up(){cur=-1} hit.addEventListener('pointerup',up); hit.addEventListener('pointercancel',up);
  };
  return f;
}
/* passend kader rond punten */
function frameFor(ps,m){m=m||0.9;var xs=ps.map(function(p){return p.x}),ys=ps.map(function(p){return p.y});return {x0:Math.min.apply(null,xs)-m,x1:Math.max.apply(null,xs)+m,y0:Math.min.apply(null,ys)-m,y1:Math.max.apply(null,ys)+m}}
function drawPoly(box,ps,opt){opt=opt||{};var fr=frameFor(ps,opt.margin||1);var F=Fig(box,Object.assign(fr,{maxW:opt.maxW||420,title:opt.title}));F.poly(ps,opt.cls||'s1');
  if(opt.marks!==false)F.marks(ps,null,opt.marksOpt);if(opt.letters)opt.letters.forEach(function(t,i){F.label(ps,i,t)});return F}
