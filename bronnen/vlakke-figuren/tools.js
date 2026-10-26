/* ================= tekenbord met liniaal, koershoekmeter en passer ================= */
function dv(deg){var r=deg*Math.PI/180;return P(Math.cos(r),Math.sin(r))}
function dirOf(a,b){return dirDeg(vsub(b,a))}
function adiff(a,b){var d=((a-b)%360+540)%360-180;return d}        /* verschil in graden, -180..180 */
function cm(v){return String(Math.round(v*10)/10).replace('.',',')+' cm'}
function gr(v){return Math.round(v)+'°'}
function svgEl(t,a,par){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);if(par)par.appendChild(n);return n}

/* Bord: tekent de toestand st op een Fig. Wereldmaat: cm. */
function Bord(box,fr,opt){
  opt=opt||{};
  var f=Fig(box,Object.assign({},fr,{maxW:opt.maxW||600,pad:8,title:opt.title||'Tekenblad'}));
  var b={f:f,st:opt.st||{pts:{},segs:[],rays:[],arcs:[]}};
  b.draw=function(){
    var st=b.st; f.clear();
    if(st.fill) f.poly(st.fill.map(function(n){return st.pts[n]}),'fill');
    (st.arcs||[]).forEach(function(a){var ps=[];for(var t=a.a0;t<=a.a1+0.01;t+=2)ps.push(vadd(a.c,vmul(dv(t),a.r)));f.poly(ps,'arcl',false)});
    (st.rays||[]).forEach(function(r){f.seg(r.p,vadd(r.p,vmul(dv(r.d),40)),'ray')});
    (st.segs||[]).forEach(function(s){f.seg(st.pts[s[0]],st.pts[s[1]],'side')});
    (st.marks||[]).forEach(function(m){f.arc(st.pts[m[0]],st.pts[m[1]],st.pts[m[2]],m[3],'small',22)});
    var names=Object.keys(st.pts), all=names.map(function(n){return st.pts[n]}), c=all.length>1?centroid(all):P(0,-1);
    if(st.center) c=st.center;
    names.forEach(function(n){var p=st.pts[n];f.dot(p,'pt',4.5);var s=f.S(p),d=unit(vsub(s,f.S(c)));if(len(vsub(s,f.S(c)))<1)d=P(0,1);
      var t=f.el('text',{x:s.x+d.x*17,y:s.y+d.y*17+6,'class':'fl'},f.T);t.textContent=n});
    if(st.ruler) drawRuler(b,st.ruler);
    if(st.passer) drawPasser(b,st.passer);
    if(st.koers) drawKoers(b,st.koers);
    if(st.pink){if(st.pinkFrom)f.seg(st.pinkFrom,st.pink,'pinkleg');var ps=f.S(st.pink);svgEl('circle',{cx:ps.x,cy:ps.y,r:8,'class':'pinkdot'},f.T);}
  };
  return b;
}
/* liniaal langs richting u (graden) vanaf punt s; val = getekende lengte */
function drawRuler(b,R){
  var f=b.f, g=svgEl('g',{'class':'ruler'},f.T), u=dv(R.u), n=P(u.y,-u.x), w=0.95, L=R.len;
  function S(p){return f.S(p)}
  var a=vadd(R.s,vmul(u,-0.35)), bb=vadd(R.s,vmul(u,L+0.35)), c=vadd(bb,vmul(n,w)), d=vadd(a,vmul(n,w));
  svgEl('polygon',{points:[a,bb,c,d].map(function(p){var q=S(p);return q.x+','+q.y}).join(' '),'class':'rl-body'},g);
  for(var k=0;k<=L*10+0.01;k++){var t=k%10===0?0.42:k%5===0?0.28:0.16, p=vadd(R.s,vmul(u,k/10)), q=vadd(p,vmul(n,t)), P1=S(p),Q1=S(q);
    svgEl('line',{x1:P1.x,y1:P1.y,x2:Q1.x,y2:Q1.y,'class':'rl-t'},g);
    if(k%10===0){var lp=S(vadd(p,vmul(n,0.66)));var tx=svgEl('text',{x:lp.x,y:lp.y+5,'class':'rl-n'},g);tx.textContent=k/10}}
  if(R.val!==undefined){
    var e=vadd(R.s,vmul(u,R.val));
    f.seg(R.s,e,'side draft'); var E=S(e);
    svgEl('circle',{cx:E.x,cy:E.y,r:11,'class':'handle'},g);
    if(R.read){var tp=S(vadd(e,vmul(n,-0.55)));var t2=svgEl('text',{x:tp.x,y:tp.y+5,'class':'readout'},g);t2.textContent=cm(R.val)}
  }
}
/* koershoekmeter, zoals in de app Koershoekmeter: schaal met de klok mee, noordpijl op 0, rode lijn met knop, zwarte draaiknop */
function drawKoers(b,K){
  var C=b.f.S(K.c), meter=OefenlabKoershoekmeter.maak(b.f.T);
  meter.g.setAttribute('transform','translate('+C.x+' '+C.y+') scale('+(K.R/170)+') rotate('+(90-K.rho)+')');
  meter.arm.setAttribute('transform','rotate('+(-K.dir*K.line)+')');
  if(K.read){var t=svgEl('text',{x:C.x,y:C.y+K.R+38,'class':'readout red','text-anchor':'middle'},b.f.T);t.textContent=Math.round(K.line)+'°'}
}
function gripPos(b,K){var r=-(K.rho+180)*Math.PI/180,C=b.f.S(K.c);return P(C.x+Math.cos(r)*(K.R*184/170),C.y+Math.sin(r)*(K.R*184/170))}
/* passer: punt op c, potlood op afstand r in richting phi. Zonder c staat hij op de liniaal onderaan. */
function drawPasser(b,Pa){
  var f=b.f, g=svgEl('g',{'class':'passer'},f.T), fr=f.o;
  var base=Pa.c||Pa.rest, phi=Pa.c?Pa.phi:0;
  if(!Pa.c){ drawRuler(b,{s:Pa.rest,u:0,len:Pa.max}); }
  var A=f.S(base), B=f.S(vadd(base,vmul(dv(phi),Pa.r))), m=vmul(vadd(A,B),.5), d=unit(vsub(B,A)), nrm=P(d.y,-d.x);
  if(nrm.y>0) nrm=vmul(nrm,-1);
  var hgt=Math.max(40,len(vsub(B,A))*0.55), H=vadd(m,vmul(nrm,hgt));
  svgEl('line',{x1:A.x,y1:A.y,x2:H.x,y2:H.y,'class':'p-leg'},g);
  svgEl('line',{x1:B.x,y1:B.y,x2:H.x,y2:H.y,'class':'p-leg pen'},g);
  svgEl('circle',{cx:H.x,cy:H.y,r:7,'class':'p-hinge'},g);
  svgEl('line',{x1:H.x,y1:H.y,x2:H.x+nrm.x*16,y2:H.y+nrm.y*16,'class':'p-leg'},g);
  svgEl('circle',{cx:A.x,cy:A.y,r:3.5,'class':'p-needle'},g);
  svgEl('circle',{cx:B.x,cy:B.y,r:11,'class':'handle'},g);
  if(Pa.read){var t=svgEl('text',{x:H.x,y:H.y-14,'class':'readout'},g);t.textContent=cm(Pa.r)}
}
function tween(dur,fn,done){
  if(still()||dur<=0){fn(1);if(done)done();return function(){}}
  var t0=0,stop=false;function fr(t){if(stop)return;if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur);fn(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2);if(k<1)requestAnimationFrame(fr);else if(done)done()}
  requestAnimationFrame(fr);return function(){stop=true};
}

/* ---------- interactie op het bord ---------- */
function bindDrag(b,handlers){
  var f=b.f, cur=null;
  f.hit.addEventListener('pointerdown',function(ev){var s=f.sp(ev);cur=null;
    for(var i=0;i<handlers.length;i++){var h=handlers[i];if(h.test(s,ev)){cur=h;break}}
    if(cur){f.hit.setPointerCapture(ev.pointerId);ev.preventDefault();cur.start&&cur.start(s,f.wp(ev))}});
  f.hit.addEventListener('pointermove',function(ev){if(!cur)return;cur.move(f.sp(ev),f.wp(ev));b.draw()});
  function up(){if(cur&&cur.end)cur.end();cur=null;b.draw()}
  f.hit.addEventListener('pointerup',up);f.hit.addEventListener('pointercancel',up);
}
function bar(box,html){var d=document.createElement('div');d.className='bar tb-bar';d.innerHTML=html;box.appendChild(d);return d}
function clone(o){return JSON.parse(JSON.stringify(o))}

/* Een constructieopdracht: task.B = toestand die over de stappen heen bewaard blijft. */
function tbMount(box,task,lab){
  box.innerHTML='<div class="tbw"></div>';
  var b=Bord($('.tbw',box),task.fr,{st:task.B,title:lab||'Tekenblad'});
  b.draw(); return b;
}
var READ=function(){return LVL==='k'};
/* stap: lijnstuk tekenen met de liniaal */
function stepLijn(task,o){
  /* o: {from:'A', to:'B', deg:0, L:5, q} */
  return {kind:'custom', q:o.q||('Teken lijnstuk '+o.from+o.to+' van '+cm(o.L)+'. Sleep het blauwe rondje langs de liniaal.'),
    mount:function(box,done,fail){
      var b=tbMount(box,task), Rl={s:task.B.pts[o.from],u:o.deg,len:Math.ceil(o.L+1.5),val:o.start||1,read:READ()};
      b.st.ruler=Rl; b.draw();
      bindDrag(b,[{test:function(s){return dist(s,b.f.S(vadd(Rl.s,vmul(dv(Rl.u),Rl.val))))<30},
        move:function(s,w){Rl.val=Math.max(0.1,Math.min(Rl.len,Math.round(dot(vsub(w,Rl.s),dv(Rl.u))*10)/10))}}]);
      var br=bar(box,'<button type="button" class="btn primary">Klaar</button><button type="button" class="btn" data-d="-1">− 1 mm</button><button type="button" class="btn" data-d="1">+ 1 mm</button>');
      br.onclick=function(e){var t=e.target.closest('button');if(!t)return;
        if(t.dataset.d){Rl.val=Math.max(0.1,Math.min(Rl.len,Math.round(Rl.val*10+ +t.dataset.d)/10));b.draw();return}
        if(Math.abs(Rl.val-o.L)<0.05){fin()} else fail('Je lijnstuk is '+cm(Rl.val)+'. Het moet '+cm(o.L)+' zijn. Lees de liniaal af bij het blauwe rondje.')};
      function fin(){delete b.st.ruler;b.st.pts[o.to]=vadd(Rl.s,vmul(dv(o.deg),o.L));b.st.segs.push([o.from,o.to]);if(o.after)o.after(b.st);done(o.from+o.to+' = '+cm(o.L)+' getekend')}
      task._auto=function(){Rl.val=o.L;fin()};
    }, auto:function(){task._auto()}};
}
/* stap: hoek tekenen met de koershoekmeter */
/* vergrootglas, zoals in de app Koershoekmeter */
function makeLens(b){
  var f=b.f, Kz=2.2, RL=Math.round(Math.min(92,f.W*0.21)), Lp={x:f.W-RL-8,y:RL+8}, id='cl'+f.sid;
  var g=svgEl('g',{'class':'lens',style:'display:none'},f.svg);
  var cp=svgEl('clipPath',{id:id},g);svgEl('circle',{r:RL},cp);
  var inner=svgEl('g',{'clip-path':'url(#'+id+')'},g);svgEl('circle',{r:RL,'class':'lens-bg'},inner);
  var use=svgEl('use',{href:'#'+f.sid},inner);
  svgEl('circle',{r:RL,'class':'lens-rim'},g);svgEl('circle',{r:RL+2.5,'class':'lens-rim2'},g);
  var L={on:false,R:RL,p:Lp};
  L.put=function(){g.setAttribute('transform','translate('+Lp.x.toFixed(1)+' '+Lp.y.toFixed(1)+')');use.setAttribute('transform','scale('+Kz+') translate('+(-Lp.x).toFixed(1)+' '+(-Lp.y).toFixed(1)+')')};
  L.set=function(on){L.on=on;g.style.display=on?'':'none'};
  L.put();return L;
}
/* stap: hoek tekenen met de koershoekmeter, net als op papier:
   meter neerleggen en draaien, rode lijn draaien, roze punt op de rode lijn zetten */
function stepHoek(task,o){
  /* o: {at:'A', ref:'B', a:40, name:'∠A', turn:+1|-1 (optioneel)} */
  var V0=task.B.pts[o.at],R0=task.B.pts[o.ref],cwDown=o.turn===1||(o.turn!==-1&&V0&&R0&&Math.cos(dirOf(V0,R0)*Math.PI/180)>0);
  var tip=cwDown?' Voor een been linksom vanaf '+o.at+o.ref+' zet je de rode lijn op 360 − '+o.a+' = '+(360-o.a)+'°.':'';
  return {kind:'custom', q:o.q||('Teken bij '+o.at+' een hoek van '+o.a+'°, '+(o.turn===1?'linksom vanaf ':o.turn===-1?'rechtsom vanaf ':'boven ')+o.at+o.ref+'. Leg de koershoekmeter neer, draai de rode lijn en sleep het roze punt op de rode lijn.'+(LVL==='k'?tip:'')),
    hint:'Leg het midden op '+o.at+'. Draai de koershoekmeter tot de noordpijl over '+o.at+o.ref+' ligt. Draai de rode lijn met de klok mee.'+tip,
    mount:function(box,done,fail){
      var b=tbMount(box,task), st=b.st, f=b.f, V=st.pts[o.at], Rp=st.pts[o.ref], base=dirOf(V,Rp);
      /* Bestaande opgaven vragen boven de zijde; andere constructies kunnen
         expliciet een getekende draairichting meegeven: turn = +1 of -1. */
      var target=base+(o.turn===1||o.turn===-1?o.turn*o.a:(dv(base+o.a).y>dv(base-o.a).y?o.a:-o.a));
      var want=((base-target)%360+360)%360;
      var Rpx=Math.max(90,Math.min(130,2.3*f.sx)),Rcm=Rpx/f.sx,fr=task.fr;
      var pl=Object.keys(st.pts).map(function(n){return st.pts[n]}),m=Rcm+0.35,start=null,bd=-1;
      [P(fr.x1-m,fr.y0+m),P(fr.x0+m,fr.y0+m),P(fr.x1-m,fr.y1-m),P(fr.x0+m,fr.y1-m),P((fr.x0+fr.x1)/2,fr.y1-m)].forEach(function(c){var d=Math.min.apply(null,pl.map(function(p){return dist(p,c)}));if(d>bd){bd=d;start=c}});
      var K={c:start,rho:90+ri(-20,20),dir:-1,line:ri(40,300),R:Rpx,snap:true}; st.koers=K;
      /* roze punt: boven de lijn, op een andere plek dan het antwoord */
      var pd=base+(dv(base+90).y>0?90:-90)+pick([-1,1])*ri(25,45);if(dv(pd).y<0.2)pd=base+(dv(base+90).y>0?90:-90);
      var pink=vadd(V,vmul(dv(pd),2.6)); pink=P(Math.max(fr.x0+0.3,Math.min(fr.x1-0.3,pink.x)),Math.max(fr.y0+0.3,Math.min(fr.y1-0.3,pink.y)));
      st.pink=pink; st.pinkFrom=V;
      var lens=makeLens(b); b.draw();
      f.svg.setAttribute('tabindex','0');f.svg.setAttribute('role','application');
      f.svg.setAttribute('aria-label','Tekenblad met koershoekmeter. Sleep het midden om te verplaatsen, de rand of de zwarte knop om te draaien en de rode knop om de rode lijn te draaien. Pijltjestoetsen verplaatsen de koershoekmeter.');
      function snap(){if(!K.snap)return;var best=null,bd=16;Object.keys(st.pts).forEach(function(n){var d=dist(f.S(st.pts[n]),f.S(K.c));if(d<bd){bd=d;best=n}});if(best)K.c=st.pts[best]}
      function knob(){var C=f.S(K.c),r=-(K.rho+K.dir*K.line)*Math.PI/180;return P(C.x+Math.cos(r)*(K.R*184/170),C.y+Math.sin(r)*(K.R*184/170))}
      var last=0, lo=null;
      bindDrag(b,[
        {test:function(s){return lens.on&&dist(s,P(lens.p.x,lens.p.y))<lens.R}, start:function(s){lo=P(lens.p.x-s.x,lens.p.y-s.y)},
         move:function(s){lens.p.x=Math.max(0,Math.min(f.W,s.x+lo.x));lens.p.y=Math.max(0,Math.min(f.H,s.y+lo.y));lens.put()}},
        {test:function(s){return dist(s,f.S(st.pink))<22}, move:function(s,w){st.pink=P(Math.max(fr.x0,Math.min(fr.x1,w.x)),Math.max(fr.y0,Math.min(fr.y1,w.y)))}},
        {test:function(s){var C=f.S(K.c),u=unit(vsub(knob(),C)),v=vsub(s,C),along=dot(v,u);return dist(s,knob())<24||(along>14*K.R/170&&along<K.R*184/170&&Math.abs(v.x*u.y-v.y*u.x)<13*K.R/170)}, move:function(s,w){var a=dirDeg(vsub(w,K.c));K.line=Math.round((((a-K.rho)*K.dir)%360+360)%360*10)/10},end:function(){if(Math.abs(adiff(K.line,0))<1.5)K.line=0}},
        {test:function(s){return dist(s,f.S(K.c))<K.R*0.8}, start:function(s,w){last=vsub(w,K.c)}, move:function(s,w){K.c=vsub(w,last)}, end:snap},
        {test:function(s){var d=dist(s,f.S(K.c));return d<K.R+8||dist(s,gripPos(b,K))<22}, start:function(s,w){last=dirDeg(vsub(w,K.c))},
         move:function(s,w){var a=dirDeg(vsub(w,K.c));K.rho+=adiff(a,last);last=a}}
      ]);
      f.svg.addEventListener('keydown',function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(e.target!==f.svg)return;var turn={a:.5,d:-.5,q:-.5,e:.5}[e.key.toLowerCase()];if(turn){e.preventDefault();if(e.key.toLowerCase()==='a'||e.key.toLowerCase()==='d')K.rho+=turn;else K.line=(K.line+turn+360)%360;b.draw();return}if(!k)return;e.preventDefault();
        var mm=(e.shiftKey?10:1)/f.sx;if(keyTarget.value==='pink')st.pink=P(Math.max(fr.x0,Math.min(fr.x1,st.pink.x+k[0]*mm)),Math.max(fr.y0,Math.min(fr.y1,st.pink.y+k[1]*mm)));else if(keyTarget.value==='lens'){lens.p.x=Math.max(0,Math.min(f.W,lens.p.x+k[0]*(e.shiftKey?10:1)));lens.p.y=Math.max(0,Math.min(f.H,lens.p.y-k[1]*(e.shiftKey?10:1)));lens.put()}else K.c=P(Math.max(fr.x0,Math.min(fr.x1,K.c.x+k[0]*mm)),Math.max(fr.y0,Math.min(fr.y1,K.c.y+k[1]*mm)));b.draw()});
      var br=bar(box,'<button type="button" class="btn primary" data-a="ok">Controleer</button>'+
        '<span class="grp">Koershoekmeter <button type="button" class="btn" data-r="0.5" aria-label="Koershoekmeter een halve graad linksom">↺</button><button type="button" class="btn" data-r="-0.5" aria-label="Koershoekmeter een halve graad rechtsom">↻</button></span>'+
        '<span class="grp">Rode lijn <button type="button" class="btn" data-l="-0.5" aria-label="Rode lijn een halve graad linksom">↺</button><button type="button" class="btn" data-l="0.5" aria-label="Rode lijn een halve graad rechtsom">↻</button></span>'+
        '<button type="button" class="btn" data-a="zero">Beginstand rode lijn</button>'+
        '<button type="button" class="btn" data-a="point">Zet tekenpunt op rode lijn</button>'+
        '<button type="button" class="btn" data-a="lens" aria-pressed="false">Vergrootglas</button>'+
        '<label>Pijltjestoetsen bedienen <select data-key-target><option value="meter">Koershoekmeter</option><option value="pink">Tekenpunt</option><option value="lens">Vergrootglas</option></select></label>'+
        '<label>Grootte koershoekmeter <input type="range" data-meter-size min="90" max="170" value="'+K.R+'" aria-label="Grootte koershoekmeter"></label>'+
        '<label><input type="checkbox" data-meter-snap checked> Midden vastklikken</label>');
      var keyTarget=br.querySelector('[data-key-target]');
      br.querySelector('[data-meter-size]').oninput=function(e){K.R=+e.target.value;b.draw()};
      br.querySelector('[data-meter-snap]').onchange=function(e){K.snap=e.target.checked};
      var help=document.createElement('p');help.className='small';help.textContent='Dezelfde koershoekmeter als in de losse app. Sleep het midden, de rand of de zwarte draaiknop. Sleep de rode knop om af te lezen. Pijltjestoetsen verplaatsen; A/D draaien de meter; Q/E draaien de rode lijn. Met de knop zet je het tekenpunt op jouw gekozen rode lijn.';box.appendChild(help);
      br.onclick=function(e){var t=e.target.closest('button');if(!t)return;
        if(t.dataset.a==='zero'){K.line=0;b.draw();return}
        if(t.dataset.a==='point'){var th=K.rho+K.dir*K.line,u=dv(th),len=2.6;
          if(u.x>0)len=Math.min(len,(fr.x1-K.c.x)/u.x);else if(u.x<0)len=Math.min(len,(fr.x0-K.c.x)/u.x);
          if(u.y>0)len=Math.min(len,(fr.y1-K.c.y)/u.y);else if(u.y<0)len=Math.min(len,(fr.y0-K.c.y)/u.y);
          if(len<0.8)return fail('Verplaats het midden van de koershoekmeter verder van de rand.');
          st.pink=vadd(K.c,vmul(u,len));b.draw();return}
        if(t.dataset.r){K.rho+= +t.dataset.r;b.draw();return}
        if(t.dataset.l){K.line=((K.line+ +t.dataset.l)%360+360)%360;b.draw();return}
        if(t.dataset.a==='lens'){var on=t.getAttribute('aria-pressed')!=='true';t.setAttribute('aria-pressed',on);if(on){var kp=knob(),C=f.S(K.c),q=vadd(C,vmul(unit(vsub(kp,C)),K.R-10));lens.p.x=Math.max(lens.R,Math.min(f.W-lens.R,q.x));lens.p.y=Math.max(lens.R,Math.min(f.H-lens.R,q.y));lens.put()}lens.set(on);return}
        var th=dirOf(V,st.pink), g=Math.abs(adiff(th,base));
        if(dist(V,st.pink)<0.8) return fail('Het roze punt ligt te dicht bij '+o.at+'. Sleep het verder weg, op de rode lijn.');
        if(dist(f.S(K.c),f.S(V))>2)return fail('Leg eerst het midden van de koershoekmeter op punt '+o.at+'.');
        if(Math.abs(adiff(K.rho,base))>1.5)return fail('Draai de koershoekmeter tot de noordpijl precies over zijde '+o.at+o.ref+' ligt.');
        if(Math.abs(adiff(K.line,want))>1.5)return fail('Draai de rode lijn met de klok mee tot '+fmtc(want)+'°. Gebruik het vergrootglas om precies af te lezen.');
        if(Math.abs(adiff(th,target))<=1.5)return fin();
        var msg='Je hoek is nu '+Math.round(g)+'°. ';
        if(Math.abs(g-o.a)<=1.5)msg+='De grootte klopt, maar je been ligt aan de andere kant. Volg de rode lijn op '+fmtc(want)+'°.';
        else msg+='De koershoekmeter ligt goed. Sleep het roze punt precies op de rode lijn.';
        fail(msg);
      };
      function fin(){var th=target;delete st.koers;delete st.pink;st.rays.push({p:V,d:th,at:o.at});if(o.after)o.after(st);done(o.name||('∠'+o.at)+' = '+o.a+'° getekend')}
      task._auto=fin;
    }, auto:function(){task._auto()}};
}
/* stap: een lengte afzetten op een been */
function stepAfzet(task,o){
  /* o: {from:'L', to:'K', L:3, close:['K','M']} */
  return {kind:'custom', q:o.q||('Zet op het been '+cm(o.L)+' af vanaf '+o.from+'. Zo vind je punt '+o.to+'.'),
    mount:function(box,done,fail){
      var b=tbMount(box,task), st=b.st, ray=st.rays.filter(function(r){return r.at===o.from}).pop();
      var Rl={s:st.pts[o.from],u:ray.d,len:Math.ceil(o.L+1.5),val:1,read:READ()}; st.ruler=Rl; b.draw();
      bindDrag(b,[{test:function(s){return dist(s,b.f.S(vadd(Rl.s,vmul(dv(Rl.u),Rl.val))))<30},
        move:function(s,w){Rl.val=Math.max(0.1,Math.min(Rl.len,Math.round(dot(vsub(w,Rl.s),dv(Rl.u))*10)/10))}}]);
      var br=bar(box,'<button type="button" class="btn primary">Zet punt '+o.to+'</button><button type="button" class="btn" data-d="-1">− 1 mm</button><button type="button" class="btn" data-d="1">+ 1 mm</button>');
      br.onclick=function(e){var t=e.target.closest('button');if(!t)return;
        if(t.dataset.d){Rl.val=Math.max(0.1,Math.min(Rl.len,Math.round(Rl.val*10+ +t.dataset.d)/10));b.draw();return}
        if(Math.abs(Rl.val-o.L)<0.05) fin(); else fail('Je hebt '+cm(Rl.val)+' afgezet. Het moet '+cm(o.L)+' zijn.')};
      function fin(){delete st.ruler;st.pts[o.to]=vadd(Rl.s,vmul(dv(ray.d),o.L));st.segs.push([o.from,o.to]);if(o.close)o.close.forEach(function(s){st.segs.push(s)});if(o.after)o.after(st);
        done(o.from+o.to+' = '+cm(o.L)+(o.close?', zijde '+o.close.map(function(s){return s.join('')}).join(' en ')+' getrokken':''))}
      task._auto=fin;
    }, auto:function(){task._auto()}};
}
/* stap: cirkelboog met de passer */
function stepPasser(task,o){
  /* o: {at:'A', r:5, toward: punt (verwacht snijpunt)} */
  return {kind:'custom', q:o.q||('Zet de passer op '+o.at+' met een opening van '+cm(o.r)+'. Teken een boog boven de lijn.'),
    mount:function(box,done,fail){
      var b=tbMount(box,task), st=b.st, fr=task.fr;
      var Pa={c:null,r:2,phi:0,rest:P(fr.x0+0.6,fr.y0+0.35),max:Math.min(9,Math.floor(fr.x1-fr.x0-1.5)),read:READ()}; st.passer=Pa; b.draw();
      function pen(){return Pa.c?vadd(Pa.c,vmul(dv(Pa.phi),Pa.r)):vadd(Pa.rest,P(Pa.r,0))}
      bindDrag(b,[{test:function(s){return dist(s,b.f.S(pen()))<30},
        move:function(s,w){var base=Pa.c||Pa.rest;var v=Pa.c?len(vsub(w,base)):dot(vsub(w,base),P(1,0));Pa.r=Math.max(0.5,Math.min(Pa.max,Math.round(v*10)/10));if(Pa.c)Pa.phi=dirOf(base,w)}}]);
      var zet=Object.keys(st.pts).map(function(n){return '<button type="button" class="btn" data-z="'+n+'">Zet op '+n+'</button>'}).join('');
      var br=bar(box,'<button type="button" class="btn primary" data-a="boog">Teken een boog</button>'+zet+'<button type="button" class="btn" data-d="-1">− 1 mm</button><button type="button" class="btn" data-d="1">+ 1 mm</button>');
      br.onclick=function(e){var t=e.target.closest('button');if(!t)return;
        if(t.dataset.d){Pa.r=Math.max(0.5,Math.min(Pa.max,Math.round(Pa.r*10+ +t.dataset.d)/10));b.draw();return}
        if(t.dataset.z){Pa.c=st.pts[t.dataset.z];Pa.cn=t.dataset.z;Pa.phi=dirOf(Pa.c,o.toward);b.draw();return}
        if(!Pa.c) return fail('Zet de punt van de passer eerst op een punt. Gebruik de knop Zet op '+o.at+'.');
        if(Pa.cn!==o.at) return fail('De passer staat op '+Pa.cn+'. Zet hem op '+o.at+'.');
        if(Math.abs(Pa.r-o.r)>0.05) return fail('De opening van de passer is '+cm(Pa.r)+'. Die moet '+cm(o.r)+' zijn.');
        fin()};
      function fin(){delete st.passer;var c=st.pts[o.at],ph=dirOf(c,o.toward);st.arcs.push({c:c,r:o.r,a0:ph-28,a1:ph+28});done('boog om '+o.at+' met straal '+cm(o.r))}
      task._auto=fin;
    }, auto:function(){task._auto()}};
}
/* stap: tik het snijpunt aan */
function stepSnij(task,o){
  /* o: {name:'C', p:punt, sides:[['A','C'],['B','C']], fill:['A','B','C']} */
  return {kind:'custom', q:o.q||('Tik op het snijpunt. Dat wordt punt '+o.name+'.'),
    mount:function(box,done,fail){
      var b=tbMount(box,task), st=b.st;
      b.f.hit.addEventListener('click',function(ev){var w=b.f.wp(ev);
        if(dist(w,o.p)<=Math.max(0.3,16/b.f.sx)) fin(); else fail('Dat is niet het snijpunt. Zoek de plek waar de '+(st.arcs.length>1?'bogen':'benen')+' elkaar kruisen.')});
      bar(box,'<span class="muted">Tik precies op de plek waar de '+(st.arcs.length>1?'twee bogen':'twee benen')+' elkaar snijden.</span>');
      function fin(){st.pts[o.name]=o.p;(o.sides||[]).forEach(function(s){st.segs.push(s)});if(o.fill){st.fill=o.fill;st.rays=[]}done('punt '+o.name+' gevonden'+(o.sides?', zijden getrokken':''))}
      task._auto=fin;
    }, auto:function(){task._auto()}};
}
/* kader rond de figuur, met ruimte voor de instrumenten */
function tbFrame(ps){var xs=ps.map(function(p){return p.x}),ys=ps.map(function(p){return p.y});
  var x0=Math.min.apply(null,xs)-1.6,x1=Math.max.apply(null,xs)+1.6,y0=-2.7,y1=Math.max.apply(null,ys)+1.4;
  var w=x1-x0; if(w<10){x0-=(10-w)/2;x1+=(10-w)/2} if(y1-y0<6)y1=y0+6; return {x0:x0,x1:x1,y0:y0,y1:y1}}

/* ---------- roosteropdracht: tik een punt aan ---------- */
function gridStep(o){
  /* o: {fr, pts:{A:P,...}, name:'D', q, hint, check(D)->msg|null, ans:P, draw(F,D) optioneel, half, axes} */
  return {kind:'custom', q:o.q, hint:o.hint, mount:function(box,done,fail){
    box.innerHTML='<div class="gbx"></div><div class="bar tb-bar"><button type="button" class="btn primary">Controleer</button>'+
      '<span class="coord">'+o.name+'(<input type="text" inputmode="decimal" aria-label="x-coördinaat van '+o.name+'" class="cx">'+(o.half?'; ':', ')+'<input type="text" inputmode="decimal" aria-label="y-coördinaat van '+o.name+'" class="cy">)</span></div>';
    var f=Fig($('.gbx',box),Object.assign({grid:true,axes:o.axes!==false,maxW:520,title:'Rooster met de punten'},o.fr)), D=null, k=o.half?2:1;
    function draw(){f.clear();
      if(o.draw) o.draw(f,D); else gridDefault(f,o,D);
      var all=Object.keys(o.pts).map(function(n){return o.pts[n]}), c=o.center||centroid(all);
      Object.keys(o.pts).forEach(function(n){ptLabel(f,o.pts[n],n,c,'pt')});
      if(D) ptLabel(f,D,o.name,c,'pt new');
    }
    function set(p){D=P(Math.round(p.x*k)/k,Math.round(p.y*k)/k);D.x=Math.max(Math.ceil(o.fr.x0),Math.min(Math.floor(o.fr.x1),D.x));D.y=Math.max(Math.ceil(o.fr.y0),Math.min(Math.floor(o.fr.y1),D.y));
      $('.cx',box).value=fmtc(D.x);$('.cy',box).value=fmtc(D.y);draw()}
    f.onPick(set); draw();
    function rd(){var x=parseFloat(norm($('.cx',box).value)),y=parseFloat(norm($('.cy',box).value));if(isFinite(x)&&isFinite(y))set(P(x,y))}
    $('.cx',box).onchange=rd;$('.cy',box).onchange=rd;
    $('.btn',box).onclick=function(){rd();if(!D)return fail('Tik eerst een roosterpunt aan, of vul de coördinaten in.');
      var m=o.check(D);if(m)return fail(m);done(o.name+'('+fmtc(D.x)+(o.half?'; ':', ')+fmtc(D.y)+')')};
    o._auto=function(){set(o.ans);$('.btn',box).click()};
  }, auto:function(){o._auto()}};
}
function ptLabel(f,p,n,c,cls){f.dot(p,cls,5);var s=f.S(p),d=unit(vsub(s,f.S(c)));if(len(vsub(s,f.S(c)))<1)d=P(-0.7,-0.7);
  var t=f.el('text',{x:s.x+d.x*17,y:s.y+d.y*17+6,'class':'fl'},f.T);t.textContent=n}
/* standaard: A-B-C getekend, met D erbij een voorbeeld van de vierhoek */
function gridDefault(f,o,D){var N=o.order||['A','B','C'];
  if(D) f.poly(N.map(function(n){return o.pts[n]}).concat([D]),'s1 pre');
  else for(var i=0;i<N.length-1;i++) f.seg(o.pts[N[i]],o.pts[N[i+1]],'side');
  (o.extra||[]).forEach(function(e){f.seg(o.pts[e[0]],o.pts[e[1]],'help')});
}
function fmtc(v){return String(v).replace('.',',').replace('-','\u2212')}

/* ---------- vrij proberen: speelveld met sleepbare hoekpunten ---------- */
function Speelveld(box,opt){
  opt=opt||{};
  var shapes=opt.shapes||{3:[[1,1],[7,1],[3,5]],4:[[1,1],[7,1],[6,5],[2,4]],5:[[2,1],[7,1],[8,4],[5,6],[1,4]],6:[[2,1],[6,1],[8,3.5],[6,6],[2,6],[0,3.5]]};
  var ns=opt.n||[3,4];
  box.innerHTML='<p class="intro">'+(opt.intro||'Sleep de hoekpunten. Je ziet meteen hoe de figuur heet en welke eigenschappen hij heeft.')+'</p>'+
    (ns.length>1?'<div class="dpick" role="group" aria-label="Aantal hoekpunten">'+ns.map(function(n){return '<button type="button" data-n="'+n+'" aria-pressed="false">'+['','','','Driehoek','Vierhoek','Vijfhoek','Zeshoek'][n]+'</button>'}).join('')+'</div>':'')+
    '<div class="sv"><div class="svf"></div><div class="svi" aria-live="polite"></div></div>'+
    '<div class="bar">'+(opt.diag?'<label class="ol-check"><input type="checkbox" class="cbd"> Diagonalen</label>':'')+'<label class="ol-check"><input type="checkbox" class="cbs" '+(opt.sym===false?'':'checked')+'> Symmetrieassen</label>'+
    '<label class="ol-check"><input type="checkbox" class="cbg" checked> Vastklikken op het rooster</label></div>';
  var ps, n, f, fr={x0:-0.5,x1:9.5,y0:-0.5,y1:7};
  function pick(k){n=k;ps=shapes[k].map(function(q){return P(q[0],q[1])});$$('.dpick button',box).forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===k)});
    f=Fig($('.svf',box),Object.assign({grid:true,maxW:520,title:'Figuur met sleepbare hoekpunten'},fr));
    f.draggable(function(){return ps},function(i,p){ps[i]=p;draw()},function(p){return $('.cbg',box).checked?P(Math.round(p.x*2)/2,Math.round(p.y*2)/2):p});
    draw()}
  function draw(){
    f.clear(); var an=analyse(ps,{ta:0.6,tl:0.012}), L='ABCDEF';
    f.poly(ps,'s1'+(an.cross?' bad':''));
    if(!an.cross){
      if($('.cbs',box).checked) an.sym.forEach(function(s){f.seg(vadd(s.c,vmul(s.d,-12)),vadd(s.c,vmul(s.d,12)),'symax')});
      if(opt.diag&&$('.cbd',box).checked&&n===4){f.seg(ps[0],ps[2],'help');f.seg(ps[1],ps[3],'help')}
      if(opt.tri&&n>3) for(var i=2;i<n-1;i++) f.seg(ps[0],ps[i],'help');
      f.marks(ps,an,{par:!(an.right.filter(Boolean).length===4||an.grp.every(function(g){return g&&g===an.grp[0]}))});
      if(opt.angles){var rd=roundSum(an.A,(n-2)*180);ps.forEach(function(p,i){f.arc(p,ps[(i+n-1)%n],ps[(i+1)%n],an.right[i]?null:rd[i]+'°','small',24)})}
    }
    ps.forEach(function(p,i){f.dot(p,'drag',9);f.label(ps,i,L[i])});
    var h='<p class="svn">'+(an.cross?'✗ ':'')+'<b>'+cap(an.name)+'</b></p><ul>';
    if(!an.cross){
      var eqs=an.grp.filter(Boolean).length, np=an.pars.length, nr=an.right.filter(Boolean).length;
      h+='<li>'+(eqs?eqs+' zijden even lang (zie streepjes)':'geen even lange zijden')+'</li>';
      if(n>3) h+='<li>'+(np?np+(np===1?' paar':' paar')+' evenwijdige zijden':'geen evenwijdige zijden')+'</li>';
      h+='<li>'+(nr?nr+' rechte '+(nr===1?'hoek':'hoeken'):'geen rechte hoek')+'</li>';
      h+='<li>'+(an.sym.length?an.sym.length+' '+(an.sym.length===1?'symmetrieas':'symmetrieassen'):'geen symmetrieas')+'</li>';
      if(opt.angles){var rd2=roundSum(an.A,(n-2)*180);h+='<li class="math">'+rd2.map(function(a,i){return '∠'+L[i]}).join(' + ')+' = '+(n-2)*180+'°</li>'}
      if(opt.diag&&n===4&&$('.cbd',box).checked){var m1=vmul(vadd(ps[0],ps[2]),.5),m2=vmul(vadd(ps[1],ps[3]),.5),perp=Math.abs(dot(unit(vsub(ps[2],ps[0])),unit(vsub(ps[3],ps[1]))))<0.01;
        h+='<li>diagonalen '+(dist(m1,m2)<0.02?'delen elkaar middendoor':'delen elkaar niet middendoor')+(perp?', staan loodrecht op elkaar':'')+'</li>'}
    } else h+='<li>De zijden kruisen elkaar. Sleep een punt terug.</li>';
    $('.svi',box).innerHTML=h+'</ul>';
  }
  box.addEventListener('change',function(){draw()});
  var dp=$('.dpick',box); if(dp) dp.onclick=function(e){var b=e.target.closest('button');if(b)pick(+b.dataset.n)};
  pick(opt.start||ns[ns.length>1?1:0]);
}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* afronden op hele graden zodat de som klopt */
function roundSum(a,total){var r=a.map(Math.floor),rest=total-r.reduce(function(x,y){return x+y},0),idx=a.map(function(v,i){return i}).sort(function(i,j){return (a[j]-Math.floor(a[j]))-(a[i]-Math.floor(a[i]))});
  for(var k=0;k<rest&&k<idx.length;k++)r[idx[k]]++;return r}
