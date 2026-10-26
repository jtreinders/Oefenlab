/* ---------- assenstelsel ---------- */
function niceStep(range,n){var raw=range/(n||6),p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p;return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
function nfmt(v){var r=Math.round(v*1000)/1000;return String(r).replace('.',',').replace('-','−')}
function Graph(box,o){
  var cw=box.clientWidth||560,W=Math.max(330,Math.min(560,cw)),H=Math.round(W*.62)+40,ml=W<420?54:62,mr=18,mt=18,mb=52,g={},NS='http://www.w3.org/2000/svg';
  o.xs=o.xs||niceStep(o.x1-o.x0,o.x1-o.x0<=12?o.x1-o.x0:8); o.ys=o.ys||niceStep(o.y1-o.y0,6);
  function X(x){return ml+(x-o.x0)/(o.x1-o.x0)*(W-ml-mr)}
  function Y(y){return H-mb-(y-o.y0)/(o.y1-o.y0)*(H-mt-mb)}
  function iX(px){return o.x0+(px-ml)/(W-ml-mr)*(o.x1-o.x0)}
  function iY(py){return o.y0+(H-mb-py)/(H-mt-mb)*(o.y1-o.y0)}
  var h='<svg class="gr" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.title||'Grafiek')+'"><g class="gr-grid">';
  var e=1e-9, x, y;
  for(x=Math.ceil(o.x0/o.xs-e)*o.xs;x<=o.x1+e;x+=o.xs) h+='<line x1="'+X(x)+'" y1="'+mt+'" x2="'+X(x)+'" y2="'+(H-mb)+'"/>';
  for(y=Math.ceil(o.y0/o.ys-e)*o.ys;y<=o.y1+e;y+=o.ys) h+='<line x1="'+ml+'" y1="'+Y(y)+'" x2="'+(W-mr)+'" y2="'+Y(y)+'"/>';
  h+='</g><g class="gr-ax">';
  var ax=o.y0<=0&&o.y1>=0?Y(0):H-mb, ay=o.x0<=0&&o.x1>=0?X(0):ml;
  h+='<line x1="'+ml+'" y1="'+ax+'" x2="'+(W-mr)+'" y2="'+ax+'"/><line x1="'+ay+'" y1="'+mt+'" x2="'+ay+'" y2="'+(H-mb)+'"/>';
  for(x=Math.ceil(o.x0/o.xs-e)*o.xs;x<=o.x1+e;x+=o.xs) h+='<text class="tx" x="'+X(x)+'" y="'+(ax+20)+'">'+nfmt(x)+'</text>';
  for(y=Math.ceil(o.y0/o.ys-e)*o.ys;y<=o.y1+e;y+=o.ys) if(Math.abs(y)>e||o.x0>0) h+='<text class="ty" x="'+(ay-8)+'" y="'+(Y(y)+5)+'">'+nfmt(y)+'</text>';
  h+='<text class="lx" x="'+(W-mr)+'" y="'+(H-8)+'">'+esc(o.xl||'x')+' →</text><text class="ly" x="'+(ml-6)+'" y="12">↑ '+esc(o.yl||'y')+'</text>';
  h+='</g><g class="gr-l"></g><g class="gr-p"></g><rect class="gr-hit" x="'+ml+'" y="'+mt+'" width="'+(W-ml-mr)+'" height="'+(H-mt-mb)+'"/></svg>';
  box.innerHTML='<div class="grw">'+h+'</div>';
  var svg=$('svg',box), L=$('.gr-l',box), P=$('.gr-p',box);
  function el(t,a,parent){var n=document.createElementNS(NS,t);for(var k in a)n.setAttribute(k,a[k]);(parent||L).appendChild(n);return n}
  /* lijn y = a x + b (of door twee punten), geknipt op het kader */
  g.line=function(a,b,cls,anim,label){
    var xa=o.x0, xb=o.x1, ya=a*xa+b, yb=a*xb+b;
    function clip(){ if(a!==0){ var lo=Math.min(o.y0,o.y1),hi=Math.max(o.y0,o.y1);
      var t0=(lo-b)/a, t1=(hi-b)/a, mn=Math.min(t0,t1), mx=Math.max(t0,t1); xa=Math.max(xa,mn); xb=Math.min(xb,mx); ya=a*xa+b; yb=a*xb+b } }
    clip(); if(xb<=xa) return null;
    var p=el('line',{x1:X(xa),y1:Y(ya),x2:X(xb),y2:Y(yb),'class':'gl '+(cls||'')});
    if(anim&&!still()){var len=Math.hypot(X(xb)-X(xa),Y(yb)-Y(ya));p.style.strokeDasharray=len;p.style.strokeDashoffset=len;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.1s ease-out';p.style.strokeDashoffset=0}
    if(label){var lx=Math.min(xb,o.x1)-(o.x1-o.x0)*.02, ly=a*lx+b; var t=el('text',{x:X(lx),y:Y(ly)-10,'class':'gn '+(cls||'')});t.textContent=label}
    return p;
  };
  g.dot=function(x,y,cls,label){var c=el('circle',{cx:X(x),cy:Y(y),r:7,'class':'gd '+(cls||'')},P);
    if(label){var t=el('text',{x:X(x)+10,y:Y(y)-10,'class':'gt'},P);t.textContent=label} return c};
  g.guide=function(x,y,cls){el('line',{x1:X(x),y1:Y(y),x2:X(x),y2:ax,'class':'gg '+(cls||'')});el('line',{x1:X(x),y1:Y(y),x2:ay,y2:Y(y),'class':'gg '+(cls||'')})};
  g.hline=function(y,cls){el('line',{x1:ml,y1:Y(y),x2:W-mr,y2:Y(y),'class':'gg '+(cls||'')})};
  g.stair=function(x,y,dx,dy,cls,anim){
    var a=el('line',{x1:X(x),y1:Y(y),x2:X(x+dx),y2:Y(y),'class':'gs '+(cls||'')}), b=el('line',{x1:X(x+dx),y1:Y(y),x2:X(x+dx),y2:Y(y+dy),'class':'gs up '+(cls||'')});
    var t=el('text',{x:X(x+dx)+8,y:(Y(y)+Y(y+dy))/2+5,'class':'gst'});t.textContent=(dy>=0?'+':'−')+nfmt(Math.abs(dy));
    if(anim&&!still()){[a,b].forEach(function(l,i){var len=Math.hypot(+l.getAttribute('x2')-l.getAttribute('x1'),+l.getAttribute('y2')-l.getAttribute('y1'));l.style.strokeDasharray=len;l.style.strokeDashoffset=len;l.getBoundingClientRect();l.style.transition='stroke-dashoffset .5s ease-out '+(i*.5)+'s';l.style.strokeDashoffset=0});t.style.opacity=0;t.style.transition='opacity .3s 1s';t.getBoundingClientRect();t.style.opacity=1}
  };
  g.clear=function(){L.innerHTML='';P.innerHTML=''};
  g.clearPts=function(){P.innerHTML=''};
  g.onPick=function(cb,padding){
    var hit=$('.gr-hit',box);
    padding=Math.max(0,Math.min(12,padding||0));
    if(padding){hit.setAttribute('x',ml-padding);hit.setAttribute('y',mt-padding);hit.setAttribute('width',W-ml-mr+2*padding);hit.setAttribute('height',H-mt-mb+2*padding)}
    hit.addEventListener('click',function(ev){var r=svg.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width*W,py=(ev.clientY-r.top)/r.height*H;var x=iX(px),y=iY(py);if(padding){x=Math.max(o.x0,Math.min(o.x1,x));y=Math.max(o.y0,Math.min(o.y1,y))}cb(x,y)});
  };
  g.o=o; g.X=X; g.Y=Y; g.W=W; g.H=H;
  return g;
}
/* bereik kiezen dat de waarden mooi omvat */
function rangeFor(vals,pad){var mn=Math.min.apply(null,vals.concat([0])),mx=Math.max.apply(null,vals.concat([0]));var st=niceStep((mx-mn)||1,6);return {y0:Math.floor(mn/st)*st,y1:Math.ceil(mx*(pad||1.05)/st)*st||st,ys:st}}

/* ---------- tabel invullen (custom stap) ---------- */
function tableStep(o){ /* o: q, head (bovenrij label), lab (onderrij label), xs[], f(x)->Q, given: {index:true} */
  var box,done,fail;
  return {kind:'custom',q:o.q,hint:o.hint,
    show:'<span class="muted">'+o.xs.map(function(x){return nfmt(x)+' → '+fmt(o.f(x))}).join(', ')+'</span>',
    mount:function(b,d,f){box=b;done=d;fail=f;
      var h='<div class="tblw"><table class="tbl"><tr><th scope="row">'+o.head+'</th>'+o.xs.map(function(x){return '<td>'+nfmt(x)+'</td>'}).join('')+'</tr><tr><th scope="row">'+o.lab+'</th>'+
        o.xs.map(function(x,i){return '<td>'+(o.given&&o.given[i]?fmt(o.f(x)):'<input type="text" inputmode="decimal" autocomplete="off" data-i="'+i+'" aria-label="'+esc(o.lab)+' bij '+nfmt(x)+'">')+'</td>'}).join('')+'</tr></table></div>'+
        '<button type="button" class="btn primary tbl-go">Controleer</button>';
      box.innerHTML=h;
      function check(){var bad=0,empty=0;$$('input',box).forEach(function(inp){var v=parseNum(inp.value),w=o.f(o.xs[+inp.dataset.i]);
          inp.classList.remove('ok','no'); if(!inp.value.trim()){empty++;return} if(v&&eq(v,w))inp.classList.add('ok');else{inp.classList.add('no');bad++}});
        if(empty) return fb('info','Vul alle vakjes in.');
        if(bad) return fail(bad===1?'Eén vakje klopt nog niet. Dat vakje is rood.':bad+' vakjes kloppen nog niet. Die zijn rood.');
        done('<span class="muted">tabel klopt</span>');
      }
      $('.tbl-go',box).onclick=check;
      box.addEventListener('keydown',function(e){if(e.key==='Enter')check()});
      var first=$('input',box); if(first) first.focus();
    },
    auto:function(){$$('input',box).forEach(function(inp){inp.value=fmt(o.f(o.xs[+inp.dataset.i])).replace('−','-')});$('.tbl-go',box).click()}
  };
}
/* ---------- punten zetten en lijn laten trekken (custom stap) ---------- */
function plotStep(o){ /* o: q, gopt (Graph opties), series:[{name,cls,xs,f(x)->number}], keep: lijnen die al getekend zijn [{a,b,cls,label}] */
  var box,done,fail,G,si=0,got=[];
  function cur(){return o.series[si]}
  function draw(){
    G.clear(); (o.keep||[]).forEach(function(l){G.line(l.a,l.b,l.cls,false,l.label)});
    for(var k=0;k<si;k++){var s=o.series[k];G.line(s.a,s.b,s.cls,false,s.name);s.xs.forEach(function(x){G.dot(x,s.f(x),s.cls)})}
    got.forEach(function(p){G.dot(p[0],p[1],cur().cls)});
    $('.pl-who',box).innerHTML=si<o.series.length?'Zet de punten van <b>'+cur().name+'</b> ('+got.length+' van '+cur().xs.length+').':'';
  }
  return {kind:'custom',q:o.q,hint:'Zoek eerst de waarde op de horizontale as. Ga dan recht omhoog tot de goede hoogte.',show:'<span class="muted">grafieken getekend</span>',
    mount:function(b,d,f){box=b;done=d;fail=f;
      box.innerHTML='<p class="pl-who"></p><div class="gbox"></div><div class="bar"><button type="button" class="btn pl-undo">Punt weghalen</button></div>';
      G=Graph($('.gbox',box),o.gopt);
      G.onPick(function(x,y){
        var s=cur(); if(!s) return;
        var best=null; s.xs.forEach(function(xx){if(got.some(function(p){return p[0]===xx}))return; if(best===null||Math.abs(xx-x)<Math.abs(best-x))best=xx});
        if(best===null) return;
        var tolx=(o.gopt.x1-o.gopt.x0)*.06, toly=G.o.ys*.6, want=s.f(best);
        if(Math.abs(best-x)>tolx){fail('Zet het punt boven een waarde uit de tabel: '+s.xs.map(nfmt).join(', ')+'.');return}
        if(Math.abs(want-y)>toly){fail('Bij '+nfmt(best)+' hoort de hoogte '+nfmt(want)+'. Kijk goed langs de verticale as.');return}
        got.push([best,want]); fb('','');
        if(got.length===s.xs.length){si++;got=[];draw();G.line(s.a,s.b,s.cls,true,s.name); if(si>=o.series.length){setTimeout(function(){done('<span class="muted">grafieken getekend</span>')},still()?0:1200)}}
        else draw();
      });
      $('.pl-undo',box).onclick=function(){got.pop();draw()};
      draw();
    },
    auto:function(){o.series.slice(si).forEach(function(s){s.xs.forEach(function(x){var e=new MouseEvent('click',{bubbles:true,clientX:0,clientY:0});
      var svg=$('svg',box),r=svg.getBoundingClientRect(),W=G.W,H=G.H;
      e=new MouseEvent('click',{bubbles:true,clientX:r.left+G.X(x)/W*r.width,clientY:r.top+G.Y(s.f(x))/H*r.height});$('.gr-hit',box).dispatchEvent(e)})})}
  };
}
/* ---------- inklemmen (custom stap) ---------- */
function klemStep(o){ /* o: v, side {x,k}, target Q, ans Q, q */
  var box,done,fail,tries=[],v=o.v;
  var inc=o.side.x.n>0;
  function verdict(val){var r=evalSide(o.side,val), c=num(r)-num(o.target);return {r:r,w:eq(r,o.target)?'klopt':c>0?'te veel':'te weinig'}}
  function interval(){var lo=-Infinity,hi=Infinity;tries.forEach(function(t){var small=(t.w==='te weinig')===inc; if(t.w==='klopt')return; if(small)lo=Math.max(lo,num(t.x));else hi=Math.min(hi,num(t.x))});return [lo,hi]}
  function draw(){
    var h='<table class="tbl klem"><tr><th>'+it(v)+'</th><th>uitkomst</th><th></th></tr>';
    tries.forEach(function(t){h+='<tr class="'+t.w.replace(' ','')+'"><td>'+fmt(t.x)+'</td><td>'+fmt(t.r)+'</td><td>'+(t.w==='klopt'?'✓ klopt':t.w)+'</td></tr>'});
    h+='</table>';
    var iv=interval(); if(isFinite(iv[0])&&isFinite(iv[1])) h+='<p class="klem-iv">De oplossing ligt tussen <b>'+nfmt(iv[0])+'</b> en <b>'+nfmt(iv[1])+'</b>.</p>';
    else if(tries.length&&!tries.some(function(t){return t.w==='klopt'})) h+='<p class="klem-iv">Probeer nu een getal dat aan de andere kant zit, zodat je de oplossing inklemt.</p>';
    $('.klem-log',box).innerHTML=h;
  }
  return {kind:'custom',q:o.q||'Los op met inklemmen. Probeer getallen tot het klopt.',hint:'Komt er te veel uit? Probeer dan een '+(inc?'kleiner':'groter')+' getal. Te weinig? Probeer een '+(inc?'groter':'kleiner')+' getal.',
    show:it(v)+' = '+fmt(o.ans),
    mount:function(b,d,f){box=b;done=d;fail=f;
      box.innerHTML='<div class="row math klem-in">'+it(v)+' = <input type="text" inputmode="decimal" autocomplete="off" aria-label="Probeer een getal voor '+v+'"><button type="button" class="btn primary">Reken uit</button></div><div class="klem-log"></div>';
      var inp=$('input',box);
      function go(){var x=parseNum(inp.value); if(!x){fb('info','Vul een getal in.');return}
        var vd=verdict(x); tries.push({x:x,r:vd.r,w:vd.w}); draw(); inp.value=''; fb('','');
        if(vd.w==='klopt'){setTimeout(function(){done(it(v)+' = '+fmt(x)+' <span class="muted">('+tries.length+(tries.length===1?' poging':' pogingen')+')</span>')},still()?0:700);return}
        if(tries.length>=5&&tries.length%2===1){var iv=interval();fb('info','<b>Tip:</b> '+(isFinite(iv[0])&&isFinite(iv[1])?'kies een getal precies tussen '+nfmt(iv[0])+' en '+nfmt(iv[1])+'.':'neem grotere stappen.'))}
        inp.focus();
      }
      $('button',box).onclick=go; inp.addEventListener('keydown',function(e){if(e.key==='Enter')go()}); inp.focus(); draw();
    },
    auto:function(){$('input',box).value=fmt(o.ans).replace('−','-');$('button',box).click()}
  };
}

/* ---------- zelfstandig een tabel en een rechte lijn maken ---------- */
function ownTableStep(o){
  var box;
  return {kind:'custom',q:o.q,reveal:function(){o.state.rows=o.autoXs.map(function(x){return {x:Q(x),y:o.f(Q(x))}});return '<span class="muted">Voorbeeldtabel: '+o.state.rows.map(function(p){return '('+fmt(p.x)+'; '+fmt(p.y)+')'}).join(' en ')+'</span>'},hint:'Kies twee verschillende waarden op de horizontale as. Vul elke waarde in de formule in.',show:'<span class="muted">Kies twee waarden en reken de bijbehorende uitkomsten uit.</span>',
    mount:function(b,done,fail){
      box=b;
      box.innerHTML='<p>Kies twee verschillende waarden tussen '+nfmt(o.bounds.x0)+' en '+nfmt(o.bounds.x1)+'. Zorg dat de uitkomsten tussen '+nfmt(o.bounds.y0)+' en '+nfmt(o.bounds.y1)+' liggen.</p><div class="tblw"><table class="tbl own-table"><tr><th scope="row">'+o.head+'</th><td><input type="text" inputmode="text" data-row="0" data-axis="x" aria-label="Eerste horizontale waarde"></td><td><input type="text" inputmode="text" data-row="1" data-axis="x" aria-label="Tweede horizontale waarde"></td></tr><tr><th scope="row">'+o.lab+'</th><td><input type="text" inputmode="text" data-row="0" data-axis="y" aria-label="Eerste uitkomst"></td><td><input type="text" inputmode="text" data-row="1" data-axis="y" aria-label="Tweede uitkomst"></td></tr></table></div><button type="button" class="btn primary own-check">Controleer</button>';
      function check(){
        var rows=[];
        for(var i=0;i<2;i++){
          var x=parseNum($('[data-row="'+i+'"][data-axis="x"]',box).value),y=parseNum($('[data-row="'+i+'"][data-axis="y"]',box).value);
          if(!x||!y)return fb('info','Vul in elk vakje een geldig getal in. Een breuk mag ook.');
          if(num(x)<o.bounds.x0||num(x)>o.bounds.x1||num(y)<o.bounds.y0||num(y)>o.bounds.y1)return fail('Dit punt past niet in het assenstelsel. Kies waarden binnen de genoemde grenzen.');
          if(!eq(y,o.f(x)))return fail('De '+(i===0?'eerste':'tweede')+' uitkomst klopt nog niet. Vul je horizontale waarde in de formule in.');
          rows.push({x:x,y:y});
        }
        if(eq(rows[0].x,rows[1].x))return fail('Kies twee verschillende horizontale waarden. Met twee keer hetzelfde punt kun je de lijn niet bepalen.');
        o.state.rows=rows;
        done('<span class="muted">tabel klopt: '+rows.map(function(p){return '('+fmt(p.x)+'; '+fmt(p.y)+')'}).join(' en ')+'</span>');
      }
      $('.own-check',box).onclick=check;
      box.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();check()}});
      $('input',box).focus();
    },
    auto:function(){o.autoXs.forEach(function(x,i){$('[data-row="'+i+'"][data-axis="x"]',box).value=String(x);$('[data-row="'+i+'"][data-axis="y"]',box).value=fmt(o.f(Q(x)))});$('.own-check',box).click()}
  };
}
/* Vergelijk over het hele zichtbare doelstuk, niet alleen bij de gekozen ankerpunten.
   De tolerantie is 2,5% van de verticale as (ongeveer 5-8 SVG-pixels). */
function checkDrawnLine(bounds,a,b,points){
  if(!bounds||!Array.isArray(points)||points.length!==2||!points.every(function(p){return Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)})||!Number.isFinite(a)||!Number.isFinite(b))return {ok:false,reason:'Kies eerst twee punten voor je lijn.'};
  var xr=bounds.x1-bounds.x0,yr=bounds.y1-bounds.y0,p=points[0],q=points[1];
  if(!(xr>0&&yr>0)||!p.concat(q).every(Number.isFinite))return {ok:false,reason:'Deze lijn kan ik niet lezen. Kies de punten opnieuw.'};
  if([p,q].some(function(t){return t[0]<bounds.x0||t[0]>bounds.x1||t[1]<bounds.y0||t[1]>bounds.y1}))return {ok:false,reason:'Kies beide lijnpunten binnen het assenstelsel.'};
  if(Math.abs(q[0]-p[0])<xr*.08)return {ok:false,reason:'Kies de lijnpunten verder uit elkaar in horizontale richting.'};
  var lo=bounds.x0,hi=bounds.x1;
  if(a!==0){var u=(bounds.y0-b)/a,v=(bounds.y1-b)/a;lo=Math.max(lo,Math.min(u,v));hi=Math.min(hi,Math.max(u,v))}
  else if(b<bounds.y0||b>bounds.y1)return {ok:false,reason:'De bedoelde lijn ligt buiten het assenstelsel.'};
  if(hi<=lo)return {ok:false,reason:'De bedoelde lijn ligt buiten het assenstelsel.'};
  var slope=(q[1]-p[1])/(q[0]-p[0]),offset=p[1]-slope*p[0],tol=yr*.025;
  var ok=[lo,hi].every(function(x){return Math.abs(slope*x+offset-(a*x+b))<=tol+1e-10});
  return {ok:ok,reason:ok?'':'De lijn past nog niet bij de formule. Laat hem door je twee gecontroleerde tabelpunten lopen.'};
}
function drawLineStep(o){
  var box,G,done,fail,si=0,phase='points',points=[],anchors=[],finished=[],locked=false;
  function series(){return o.series[si]}
  function rows(){return series().table.rows||[]}
  function render(){
    G.clear();
    finished.forEach(function(s){G.line(s.a,s.b,s.cls,false,s.name);s.points.forEach(function(p){G.dot(p[0],p[1],s.cls)})});
    var s=series();
    points.forEach(function(p){G.dot(p[0],p[1],s.cls)});
    anchors.forEach(function(p){G.dot(p[0],p[1],'draw-anchor')});
    if(anchors.length===2&&anchors[0][0]!==anchors[1][0]){var a=(anchors[1][1]-anchors[0][1])/(anchors[1][0]-anchors[0][0]);G.line(a,anchors[0][1]-a*anchors[0][0],s.cls,false,s.name)}
    $('.draw-who',box).textContent=s.name+' · '+(phase==='points'?'Plaats je twee tabelpunten.':'Teken de lijn: kies twee posities op de lijn.');
    $('.draw-table',box).textContent=rows().map(function(p){return '('+fmt(p.x)+'; '+fmt(p.y)+')'}).join(' en ');
    $('.draw-status',box).textContent=phase==='points'?points.length+' van 2 punten geplaatst.':anchors.length+' van 2 lijnpunten gekozen.';
    $('.draw-back',box).hidden=phase==='points';
    $('.draw-add',box).textContent=phase==='points'?'Punt plaatsen':'Lijnpunt kiezen';
  }
  function place(x,y){
    if(locked)return;
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<o.gopt.x0||x>o.gopt.x1||y<o.gopt.y0||y>o.gopt.y1){fb('info','Kies een punt binnen het assenstelsel.');return}
    var list=phase==='points'?points:anchors;
    if(list.length>=2){fb('info','Neem eerst een punt terug of klik op Controleer.');return}
    list.push([x,y]);fb('','');render();
  }
  function check(){
    if(locked)return;
    var s=series();
    if(phase==='points'){
      if(points.length!==2)return fb('info','Plaats eerst twee tabelpunten.');
      if(points[0][0]===points[1][0]&&points[0][1]===points[1][1])return fail('Je hebt hetzelfde punt twee keer geplaatst. Plaats beide verschillende tabelpunten.');
      var tolx=(o.gopt.x1-o.gopt.x0)*.025,toly=(o.gopt.y1-o.gopt.y0)*.025,rr=rows();
      function matches(p,q){return Math.abs(q[0]-num(p.x))<=tolx&&Math.abs(q[1]-num(p.y))<=toly}
      var good=rr.length===2&&((matches(rr[0],points[0])&&matches(rr[1],points[1]))||(matches(rr[0],points[1])&&matches(rr[1],points[0])));
      if(!good)return fail('De punten passen nog niet bij je tabel. Controleer bij elk punt de horizontale waarde en de hoogte.');
      phase='line';anchors=[];render();fb('ok','✓ De punten kloppen. Kies nu twee posities om zelf de rechte lijn te tekenen.');return;
    }
    var result=checkDrawnLine(o.gopt,s.a,s.b,anchors);
    if(!result.ok)return fail(result.reason);
    var a=(anchors[1][1]-anchors[0][1])/(anchors[1][0]-anchors[0][0]),b=anchors[0][1]-a*anchors[0][0];
    if(points.some(function(p){return Math.abs(a*p[0]+b-p[1])>(o.gopt.y1-o.gopt.y0)*.025+1e-10}))return fail('Laat de lijn ook door je geplaatste punten lopen.');
    finished.push({a:a,b:b,cls:s.cls,name:s.name,points:points.slice()});
    if(si+1===o.series.length){locked=true;if(o.result)o.result.lines=finished;done('<span class="muted">zelf getekende '+(finished.length===1?'grafiek':'grafieken')+' gecontroleerd</span>');return}
    si++;phase='points';points=[];anchors=[];render();fb('ok','✓ De eerste lijn klopt. Ga verder met de volgende tabel.');
  }
  return {kind:'custom',q:o.q,reveal:function(){if(o.result)o.result.lines=o.series.map(function(s){return {a:s.a,b:s.b,cls:s.cls,name:s.name,points:(s.table.rows||[]).map(function(p){return [num(p.x),num(p.y)]})}});return '<span class="muted">Voorbeeld: trek de rechte lijn door de tabelpunten.</span>'},hint:'Plaats eerst de tabelpunten. Kies daarna twee posities om de lijn te tekenen en klik op Controleer.',show:'<span class="muted">Een rechte lijn loopt door de twee gecontroleerde tabelpunten.</span>',
    mount:function(b,d,f){
      box=b;done=d;fail=f;
      box.innerHTML='<p class="draw-who"></p><p class="draw-table math"></p><p>Tik of klik in de grafiek. Je kunt ook hieronder de coördinaten invullen.</p><div class="gbox"></div><p class="draw-status" role="status"></p><div class="row draw-coordinates"><label>Horizontaal <input type="text" inputmode="text" class="draw-x" aria-label="Horizontale coördinaat"></label><label>Verticaal <input type="text" inputmode="text" class="draw-y" aria-label="Verticale coördinaat"></label><button type="button" class="btn draw-add">Punt plaatsen</button></div><div class="bar"><button type="button" class="btn primary draw-check">Controleer</button><button type="button" class="btn draw-undo">Punt terug</button><button type="button" class="btn draw-reset">Opnieuw</button><button type="button" class="btn draw-back" hidden>Punten aanpassen</button></div>';
      G=Graph($('.gbox',box),o.gopt);G.onPick(place,8);
      function add(){var x=parseNum($('.draw-x',box).value),y=parseNum($('.draw-y',box).value);if(!x||!y)return fb('info','Vul twee geldige coördinaten in. Een breuk mag ook.');place(num(x),num(y))}
      $('.draw-add',box).onclick=add;
      $('.draw-check',box).onclick=check;
      $('.draw-undo',box).onclick=function(){if(locked)return;(phase==='points'?points:anchors).pop();render();fb('','')};
      $('.draw-reset',box).onclick=function(){if(locked)return;phase='points';points=[];anchors=[];render();fb('','')};
      $('.draw-back',box).onclick=function(){if(locked)return;phase='points';anchors=[];render();fb('','')};
      box.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('.draw-x,.draw-y')){e.preventDefault();add()}});
      render();
    },
    auto:function(){
      if(locked)return;
      function supply(p){$('.draw-x',box).value=fmt(p.x);$('.draw-y',box).value=fmt(p.y);$('.draw-add',box).click()}
      while(!locked){var rr=rows();if(phase==='points'){points=[];rr.forEach(supply);$('.draw-check',box).click()}
        anchors=[];rr.forEach(supply);
        /* Zeer dicht gekozen tabelpunten mogen goed zijn; teken dan met de ruime testankers. */
        if(!checkDrawnLine(o.gopt,series().a,series().b,anchors).ok){anchors=[];series().autoPoints.forEach(function(p){place(p[0],p[1])})}
        $('.draw-check',box).click();if(phase==='line'&&!locked)return;
      }
    }
  };
}

function drawResultAfter(state){return function(){var box=$('.som .draw-result');if(!box||!state.lines)return;box.hidden=false;var g=Graph(box,state.gopt);state.lines.forEach(function(s){g.line(s.a,s.b,s.cls,false,s.name);s.points.forEach(function(p){g.dot(p[0],p[1],s.cls)})})}}
