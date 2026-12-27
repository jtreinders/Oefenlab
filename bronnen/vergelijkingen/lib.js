'use strict';
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function still(){return window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches}

/* ---------- rekenen met breuken ---------- */
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function Q(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}var g=gcd(n,d);return {n:n/g,d:d/g}}
function add(a,b){return Q(a.n*b.d+b.n*a.d,a.d*b.d)}
function sub(a,b){return Q(a.n*b.d-b.n*a.d,a.d*b.d)}
function mul(a,b){return Q(a.n*b.n,a.d*b.d)}
function div(a,b){return Q(a.n*b.d,a.d*b.n)}
function eq(a,b){return a.n===b.n&&a.d===b.d}
function isZ(a){return a.n===0}
function isOne(a){return a.n===1&&a.d===1}
function num(a){return a.n/a.d}
function exact(a){var t=a.d;while(t%2===0)t/=2;while(t%5===0)t/=5;return t===1}
function fmt(a){
  var s=a.n<0?'−':'', n=Math.abs(a.n), d=a.d;
  if(d===1) return s+n;
  if(!exact(a)) return s+n+'/'+d;
  var twos=0,fives=0,t=d; while(t%2===0){t/=2;twos++} while(t%5===0){t/=5;fives++} var k=Math.max(twos,fives);
  return s+(n/d).toFixed(k).replace('.',',');
}
function frH(n,d){return '<span class="fr"><span>'+n+'</span><span>'+d+'</span></span>'}
function fmtH(a){return exact(a)?fmt(a):(a.n<0?'−':'')+frH(Math.abs(a.n),a.d)}
function mixedH(a){var n=Math.abs(a.n),w=Math.floor(n/a.d);return (a.n<0?'−':'')+(w?w:'')+frH(n-w*a.d,a.d)}
function niceH(a){return !exact(a)&&Math.abs(a.n)>a.d?fmtH(a)+' = '+mixedH(a):fmtH(a)}
function unmix(s){return String(s).replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g,function(_,w,n,d){return (+w*+d+ +n)+'/'+d})}
function norm(s){return unmix(s).replace(/\s+/g,'').replace(/[−–]/g,'-').replace(/,/g,'.')}
function parseNum(str){
  var m=/^([+-]?)(\d+)(?:\.(\d+))?(?:\/(\d+))?$/.exec(norm(str)); if(!m) return null;
  var dec=m[3]||'', n=parseInt(m[2]+dec,10), d=Math.pow(10,dec.length);
  if(m[4]){ if(+m[4]===0) return null; d*=+m[4]; }
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0) return null;
  return Q(m[1]==='-'?-n:n,d);
}
function simplified(str){
  var s=String(str).trim().replace(/[−–]/g,'-');
  var m=/^-?\s*(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(s); if(!m) return true;
  if(gcd(+m[2],+m[3])>1) return false;
  return !(m[1]&&+m[2]>=+m[3]);
}
/* lineaire uitdrukking met haakjes: "2(x+3) - 4", "-x-19", "0,05x" -> {x,k}; null als het niet lukt */
function parseSide(str,v){
  var s=norm(str).replace(/[·*×]/g,'*');
  if(v&&v!=='x') s=s.replace(new RegExp(v,'gi'),'x'); else s=s.replace(/X/g,'x');
  if(!s) return null;
  var i=0;
  function peek(){return s.charAt(i)}
  function lin(x,k){return {x:x,k:k}}
  function addL(a,b,sg){return lin(sg>0?add(a.x,b.x):sub(a.x,b.x),sg>0?add(a.k,b.k):sub(a.k,b.k))}
  function mulL(a,b){ if(!isZ(a.x)&&!isZ(b.x)) throw 0; return lin(add(mul(a.x,b.k),mul(a.k,b.x)),mul(a.k,b.k)) }
  function expr(){
    var sg=1; if(peek()==='+'||peek()==='-'){sg=peek()==='-'?-1:1;i++}
    var r=termP(); if(sg<0) r=lin(Q(-r.x.n,r.x.d),Q(-r.k.n,r.k.d));
    while(peek()==='+'||peek()==='-'){var g=peek()==='-'?-1:1;i++;r=addL(r,termP(),g)}
    return r;
  }
  function termP(){
    var r=factor();
    while(i<s.length){
      var c=peek();
      if(c==='*'){i++;r=mulL(r,factor())}
      else if(c==='('||c==='x'){r=mulL(r,factor())}
      else break;
    }
    return r;
  }
  function factor(){
    var c=peek();
    if(c==='('){i++;var r=expr();if(peek()!==')')throw 0;i++;return r}
    if(c==='x'){i++;return lin(Q(1),Q(0))}
    if(c==='-'){i++;var f=factor();return lin(Q(-f.x.n,f.x.d),Q(-f.k.n,f.k.d))}
    var m=/^\d+(?:\.\d+)?(?:\/\d+)?/.exec(s.slice(i)); if(!m) throw 0;
    i+=m[0].length; var q=parseNum(m[0]); if(!q) throw 0; return lin(Q(0),q);
  }
  try{var r=expr(); if(i!==s.length) return null; return r}catch(e){return null}
}
/* losse termen in volgorde, zonder samen te nemen: "12x - 7" -> [{c,x}] */
function parseTerms(str){
  var s=norm(str).replace(/X/g,'x'); if(!s) return null;
  var re=/([+-]?)(\d+(?:\.\d+)?(?:\/\d+)?)?(x?)/y, pos=0, out=[], first=true;
  while(pos<s.length){
    re.lastIndex=pos; var m=re.exec(s);
    if(!m||!m[0]||(!m[2]&&!m[3])) return null;
    if(!first&&!m[1]) return null;
    var v=m[2]?parseNum(m[2]):Q(1); if(!v) return null;
    if(m[1]==='-') v=Q(-v.n,v.d);
    out.push({c:v,x:!!m[3]}); pos=re.lastIndex; first=false;
  }
  return out;
}
function term(c,isX,v,first){
  var a=Q(Math.abs(c.n),c.d), body=isX?((isOne(a)?'':fmtH(a))+'<i>'+(v||'x')+'</i>'):fmtH(a);
  return first?((c.n<0?'−':'')+body):((c.n<0?' − ':' + ')+body);
}
function fmtTerms(list,v){ if(!list.length) return '0'; return list.map(function(t,i){return term(t.c,t.x,v||'x',i===0)}).join('') }
function sideTerms(s){var l=[];if(!isZ(s.x))l.push({c:s.x,x:true});if(!isZ(s.k)||!l.length)l.push({c:s.k,x:false});return l}
function fmtSide(s,v){return fmtTerms(sideTerms(s),v)}
function S2(x,k){return {x:typeof x==='number'?Q(x):x,k:typeof k==='number'?Q(k):k}}
function sideEq(a,b){return eq(a.x,b.x)&&eq(a.k,b.k)}
function evalSide(s,v){return add(mul(s.x,v),s.k)}
function plainSide(s){var o='';if(!isZ(s.x))o+=fmt(s.x)+'x';if(!isZ(s.k)||!o)o+=(s.k.n>=0&&o?'+':'')+fmt(s.k);return o}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[ri(0,a.length-1)]}
function nz(a,b){var v=0;while(!v)v=ri(a,b);return v}
function tryGen(f){for(var i=0;i<4000;i++){var r=f();if(r)return r}throw new Error('geen som gevonden')}
function it(v){return '<i>'+v+'</i>'}
function N(n){return fmt(Q(n))}

/* ---------- niveau ---------- */
var LKEY='vergelijkingen-niveau', LNAME={k:'vmbo kader/TL',t:'TL',h:'havo/vwo'};
function LV(){try{var v=localStorage.getItem(LKEY);return v==='k'||v==='t'||v==='h'?v:'t'}catch(e){return 't'}}
function LVset(){try{return !!localStorage.getItem(LKEY)}catch(e){return false}}
function onLv(lv){return !lv||lv.indexOf(LV())>=0}
var LVL=LV();
function letter(){return LVL==='k'?pick(['x','a','t','p','b']):pick(['x','x','a','b','t','p','n','y','k'])}
/* ---------- navigatie tussen de onderdelen ---------- */
function sitePages(){return (window.SITE||[]).filter(function(p){return onLv(p.lv)})}
function buildNav(){
  var L=sitePages(), i=-1; L.forEach(function(p,j){if(p.id===window.THIS)i=j});
  var top=$('#lesnr'); if(top&&i>=0) top.innerHTML='Onderdeel '+(i+1)+' van '+L.length+' \u00b7 <a href="index.html">niveau '+LNAME[LVL]+'</a>';
  var nav=$('#nav'); if(!nav) return;
  var prev=i>0?L[i-1]:null, next=i>=0&&i<L.length-1?L[i+1]:null;
  nav.innerHTML=(prev?'<a class="navbtn" href="'+prev.f+'">\u2190 '+prev.t+'</a>':'<a class="navbtn" href="index.html">\u2190 Alle onderdelen</a>')+
    (next?'<a class="navbtn primary" href="'+next.f+'">'+next.t+' \u2192</a>':'<a class="navbtn primary" href="index.html">Alle onderdelen</a>');
  if(i<0){var me=(window.SITE||[]).filter(function(p){return p.id===window.THIS})[0]; if(me&&top) top.innerHTML='Hoort niet bij niveau '+LNAME[LVL]+' \u00b7 <a href="index.html">niveau kiezen</a>'}
}
/* ---------- voortgang ---------- */
var PKEY='vergelijkingen-voortgang';
function loadP(){try{return JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){return {}}}
function saveP(p){try{localStorage.setItem(PKEY,JSON.stringify(p))}catch(e){}}
function getCount(page,part){return (loadP()[page]||{})[part]||0}
function bump(page,part){var p=loadP();p[page]=p[page]||{};p[page][part]=(p[page][part]||0)+1;saveP(p)}

/* ---------- iconen voor de knop in het animatieblok ---------- */
var ICON={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
 replay:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1.5L7 6l5 4.5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>'};
function setOvl(btn,state){btn.innerHTML=ICON[state];btn.setAttribute('aria-label',state==='pause'?'Pauzeren':state==='replay'?'Opnieuw afspelen':'Afspelen')}
/* ---------- pijl uit het schrift ---------- */
var ARROW='<svg viewBox="0 0 20 40" aria-hidden="true"><path class="ar" d="M17 3C3 10 3 28 13 35"/><path class="ah" d="M16.5 37.5l-7.5 .2 4.6-6.2z"/></svg>';

/* ---------- stap voor stap, geanimeerd ---------- */
function Player(box,ex){
  var i=0, play=false, t=0, n=ex.lines.length;
  box.innerHTML='<div class="abox"><button type="button" class="ovl"></button><div class="pl-scroll"><div class="pl"></div></div><p class="pl-note ol-uitleg-notitie" aria-live="polite"></p></div>'+
    '<div class="bar"><button type="button" class="btn primary pl-play">Afspelen</button><button type="button" class="btn pl-prev">Vorige</button>'+
    '<button type="button" class="btn pl-next">Volgende stap</button><button type="button" class="btn pl-again">Opnieuw</button><span class="muted pl-count"></span></div><div class="pl-hulp"></div>';
  var g=$('.pl',box), note=$('.pl-note',box);
  hulpStopt(box,function(){if(play){play=false;clearTimeout(t);$('.pl-play',box).textContent='Afspelen';setOvl($('.ovl',box),'play')}});
  function draw(anim){
    var h='';
    for(var k=0;k<=i;k++){
      var L=ex.lines[k], nw=anim&&k===i&&k>0, mk=(k===i-1&&ex.lines[i].mark)?ex.lines[i].mark:null, cls=nw?(L.op?' neweq':' neweq quick'):'';
      if(k>0) h+=L.op?'<span class="opl'+(nw?' new':'')+'"><span class="lab">'+L.op+'</span>'+ARROW+'</span><span></span><span></span><span></span><span class="opr'+(nw?' new':'')+'">'+ARROW+'<span class="lab">'+L.op+'</span></span>'
                    :'<span class="gap"></span><span></span><span></span><span></span><span></span>';
      h+='<span></span><span class="l'+cls+(L.fin?' fin':'')+'">'+(mk&&mk.l||L.l)+'</span><span class="e'+cls+(L.fin?' fin':'')+'">=</span><span class="r'+cls+(L.fin?' fin':'')+'">'+(mk&&mk.r||L.r)+'</span><span></span>';
    }
    if(window.OefenlabUitleg)OefenlabUitleg.wissel(g,function(){g.innerHTML=h},String(i));else g.innerHTML=h; note.innerHTML=ex.lines[i].note||'';
    $('.pl-count',box).textContent='Stap '+(i+1)+' van '+n;
    $('.pl-prev',box).disabled=i===0; $('.pl-next',box).disabled=i>=n-1;
    $('.pl-play',box).textContent=play?'Pauzeer':(i>=n-1?'Opnieuw afspelen':'Afspelen');
    setOvl($('.ovl',box),play?'pause':(i>=n-1?'replay':'play'));
    hulpVak($('.pl-hulp',box),ex.lines[i].hid,ex.lines[0].hid);
  }
  function next(){ if(i<n-1){i++;draw(true)} if(i>=n-1){play=false;draw(true)} else if(play){t=setTimeout(next,still()?1800:3800)} }
  $('.pl-next',box).onclick=function(){play=false;clearTimeout(t);next()};
  $('.pl-prev',box).onclick=function(){play=false;clearTimeout(t);if(i>0){i--;draw(false)}};
  $('.pl-again',box).onclick=function(){play=false;clearTimeout(t);i=0;draw(false)};
  $('.ovl',box).onclick=function(){$('.pl-play',box).click()};
  $('.pl-play',box).onclick=function(){
    if(play){play=false;clearTimeout(t);draw(false);return}
    if(i>=n-1){i=0;draw(false)}
    play=true;draw(false);t=setTimeout(next,still()?600:1400);
  };
  i=hervatStap(ex.lines);   /* terug uit een ander lab: ga naar de stap waar de leerling was */
  draw(false);
}

/* ---------- een script met eigen tekening: afspelen, volgende, opnieuw ---------- */
function Script(box,opt){
  /* opt.setup(stage), opt.steps=[{t:'tekst', run:function(stage){}}] */
  var i=0, play=false, t=0, n=opt.steps.length;
  box.innerHTML='<div class="abox"><button type="button" class="ovl"></button><div class="sc-stage"></div><p class="pl-note ol-uitleg-notitie" aria-live="polite"></p></div><div class="bar"><button type="button" class="btn primary sc-play">Afspelen</button>'+
    '<button type="button" class="btn sc-next">Volgende stap</button><button type="button" class="btn sc-again">Opnieuw</button><span class="muted sc-count"></span></div><div class="sc-hulp"></div>';
  var stage=$('.sc-stage',box);
  hulpStopt(box,function(){if(play){play=false;clearTimeout(t);$('.sc-play',box).textContent='Afspelen';setOvl($('.ovl',box),'play')}});
  function show(){
    $('.pl-note',box).innerHTML=opt.steps[i].t; $('.sc-count',box).textContent='Stap '+(i+1)+' van '+n;
    $('.sc-next',box).disabled=i>=n-1; $('.sc-play',box).textContent=play?'Pauzeer':(i>=n-1?'Opnieuw afspelen':'Afspelen');
    setOvl($('.ovl',box),play?'pause':(i>=n-1?'replay':'play'));
    hulpVak($('.sc-hulp',box),opt.steps[i].hid,opt.steps[0].hid);
  }
  function start(){clearTimeout(t);i=0;opt.setup(stage);show()}
  function next(){ if(i>=n-1){play=false;show();return} i++; if(opt.steps[i].run)opt.steps[i].run(stage); if(i>=n-1)play=false; show(); if(play)t=setTimeout(next,still()?1800:(opt.delay||3600)) }
  $('.ovl',box).onclick=function(){$('.sc-play',box).click()};
  $('.sc-next',box).onclick=function(){play=false;clearTimeout(t);next()};
  $('.sc-again',box).onclick=function(){play=false;start()};
  $('.sc-play',box).onclick=function(){ if(play){play=false;clearTimeout(t);show();return} if(i>=n-1)start(); play=true;show();t=setTimeout(next,still()?500:1000) };
  var doel=hervatStap(opt.steps); start(); while(i<doel)next();
}

/* ---------- hulpknoppen onder een stap of een stuk uitleg (gedeeld/uitleghulp.js) ----------
   Een stap heeft een vaste ID in `hid`; een stuk tekst staat in build2.py als een vak met data-hulp. Teksten: uitleghulp.js. */
var HERVAT=null;
function hulpVak(el,id,groep,laatste){
  if(!el||!id||!window.UitlegHulp||!window.HULP_VERGELIJKINGEN) return;
  if(el.dataset.stap===id) return; el.dataset.stap=id;   /* zelfde stap: een open vak blijft staan */
  el.innerHTML=UitlegHulp.html(id,HULP_VERGELIJKINGEN,{groep:groep||id,laatste:laatste}); UitlegHulp.koppel({});
}
function hulpStopt(box,stop){ box.addEventListener('click',function(e){ if(e.target.closest('.uh-knop')) stop() }) }   /* wie hulp opent, wil lezen */
function hervatStap(stappen){ var k=HERVAT?stappen.map(function(s){return s.hid}).indexOf(HERVAT):-1; return Math.max(0,k) }

/* ---------- termen die verhuizen (FLIP-animatie) ---------- */
function TermBoard(box,opt){
  var L=[],R=[],uid=0,self={};
  opt=opt||{};
  function inner(t,first,explicit){var a=Q(Math.abs(t.c.n),t.c.d),body=t.x?((isOne(a)?'':fmtH(a))+'<i>x</i>'):fmtH(a),sg=t.c.n<0?'\u2212':((first&&!explicit)?'':'+');
    return (sg?'<span class="sg">'+sg+'</span>'+(first&&t.c.n<0?'':' '):'')+body}
  function chip(t,first){return '<button type="button" class="chip '+(t.x?'cx':'cn')+(t.fresh?' moved':'')+'" data-id="'+t.id+'"'+(opt.click?'':' tabindex="-1" disabled')+' aria-label="term '+esc(term(t.c,t.x,'x',true).replace(/<[^>]+>/g,''))+'">'+inner(t,first)+'</button>'}
  function draw(){
    box.innerHTML='<div class="board math">'+(L.length?L.map(function(t,i){return chip(t,i===0)}).join(''):'<span class="zero">0</span>')+'<span class="is">=</span>'+
      (R.length?R.map(function(t,i){return chip(t,i===0)}).join(''):'<span class="zero">0</span>')+'</div>';
    L.concat(R).forEach(function(t){t.fresh=false});
  }
  function rects(){var m={};$$('.chip',box).forEach(function(c){m[c.dataset.id]=c.getBoundingClientRect()});return m}
  function flip(before){
    if(still()) return;
    var after=rects();
    $$('.chip',box).forEach(function(c){var a=before[c.dataset.id],b=after[c.dataset.id];if(!a||!b)return;
      var dx=a.left-b.left,dy=a.top-b.top;if(!dx&&!dy)return;c.style.transition='none';c.style.transform='translate('+dx+'px,'+dy+'px)'});
    requestAnimationFrame(function(){requestAnimationFrame(function(){$$('.chip',box).forEach(function(c){c.style.transition='transform .85s cubic-bezier(.3,.7,.2,1)';c.style.transform=''})})});
  }
  self.set=function(e){L=e.L.map(function(t){return {c:t.c,x:t.x,id:++uid}});R=e.R.map(function(t){return {c:t.c,x:t.x,id:++uid}});draw()};
  self.find=function(pred){var all=L.concat(R);for(var i=0;i<all.length;i++)if(pred(all[i],L.indexOf(all[i])>=0?'L':'R'))return all[i].id;return null};
  self.move=function(id){
    var before=rects(), from=L, to=R, ix=-1;
    L.forEach(function(t,i){if(t.id==id)ix=i}); if(ix<0){from=R;to=L;R.forEach(function(t,i){if(t.id==id)ix=i})}
    if(ix<0) return;
    var t=from.splice(ix,1)[0], nt={c:Q(-t.c.n,t.c.d),x:t.x,id:t.id,fresh:true}; to.push(nt); draw();
    var c=box.querySelector('.chip[data-id="'+id+'"]'), a0=before[id], dur=opt.slow?2800:1600;
    if(c&&a0&&!still()&&c.animate){
      var newH=inner(nt,to.length===1,true), oldH=inner(t,false,true), b0=c.getBoundingClientRect(), dx=a0.left-b0.left, dy=a0.top-b0.top;
      var oldS=t.c.n<0?'\u2212':'+', newS=t.c.n<0?'+':'\u2212';
      c.innerHTML=oldH; c.classList.add('flying');
      var others=before; delete others[id]; flip(others);
      c.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate('+(dx/2)+'px,'+(dy/2-78)+'px) scale(1.12)',offset:.5},{transform:'none'}],{duration:dur,easing:'ease-in-out'});
      setTimeout(function(){c.innerHTML=newH+'<span class="bubble">'+oldS+' wordt '+newS+'</span>';c.classList.add('signpop')},dur*.5);
      setTimeout(function(){c.classList.remove('flying','signpop');var bb=$('.bubble',c);if(bb)bb.remove()},dur+1400);
    } else flip(before);
    if(opt.onChange) opt.onChange(self);
  };
  self.combine=function(){
    function comb(side){var x=Q(0),k=Q(0);side.forEach(function(t){if(t.x)x=add(x,t.c);else k=add(k,t.c)});var o=[];if(!isZ(x))o.push({c:x,x:true,id:++uid,fresh:true});if(!isZ(k))o.push({c:k,x:false,id:++uid,fresh:true});return o}
    L=comb(L);R=comb(R);draw();if(opt.onChange)opt.onChange(self);
  };
  self.sorted=function(){return L.every(function(t){return t.x})&&R.every(function(t){return !t.x})};
  self.state=function(){return {L:L,R:R}};
  box.addEventListener('click',function(e){var c=e.target.closest('.chip');if(c&&opt.click)self.move(+c.dataset.id)});
  return self;
}

/* ---------- haakjes wegwerken met bogen ---------- */
function HaakAnim(box){
  var self={}, T=[];
  function clear(){T.forEach(clearTimeout);T=[]}
  self.show=function(k,a,b,play){
    clear();
    var kt=k===-1?'−':N(k);
    box.innerHTML='<div class="hk-wrap abox"><button type="button" class="ovl"></button><svg class="hk-svg" aria-hidden="true"></svg><div class="hk math"><span class="hk-k">'+kt+'</span><span>(</span><span class="hk-t1">'+fmtSide(S2(a,0))+'</span><span class="hk-t2">'+(b<0?' \u2212 ':' + ')+'<span class="hk-n">'+N(Math.abs(b))+'</span></span><span>)</span>'+
      '<span class="hk-is"> = </span><span class="hk-r1">'+fmtSide(S2(k*a,0))+'</span><span class="hk-r2">'+term(Q(k*b),false,'x',false)+'</span></div>'+
      '<p class="hk-note" aria-live="polite"></p></div>';
    var note=$('.hk-note',box), svg=$('.hk-svg',box), wrap=$('.hk-wrap',box);
    var n1=(k===-1?'−1':N(k))+' · '+fmtSide(S2(a,0))+' = '+fmtSide(S2(k*a,0)),
        n2=(k===-1?'−1':N(k))+' · '+N(b)+' = '+N(k*b)+(k<0&&b<0?': min keer min is plus.':k<0?': min keer plus is min.':b<0?': plus keer min is min.':'.');
    function pos(el){var r=el.getBoundingClientRect(),w=wrap.getBoundingClientRect();return {x:r.left-w.left+r.width/2,y:r.top-w.top}}
    function arc(from,to,cls){var h=Math.max(30,Math.abs(to.x-from.x)*.45);
      var p=document.createElementNS('http://www.w3.org/2000/svg','path');
      p.setAttribute('d','M'+from.x+' '+(from.y+2)+' C'+from.x+' '+(from.y-h)+' '+to.x+' '+(to.y-h)+' '+to.x+' '+(to.y+2));p.setAttribute('class','hk-arc '+cls);svg.appendChild(p);
      var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=still()?0:L;
      requestAnimationFrame(function(){p.style.transition='stroke-dashoffset .7s ease-out';p.style.strokeDashoffset=0})}
    var seq=[], idx=0, paused=false, ovl=$('.ovl',box);
    function stateIcon(){setOvl(ovl,idx>=seq.length?'replay':(paused||!T.length&&idx===0?'play':'pause'))}
    function reset(){
      svg.innerHTML=''; $('.hk-r1',box).classList.remove('on'); $('.hk-r2',box).classList.remove('on'); note.innerHTML='';
      svg.setAttribute('width',wrap.offsetWidth); svg.setAttribute('height',wrap.offsetHeight);
      var K=pos($('.hk-k',box)), A=pos($('.hk-t1',box)), B=pos($('.hk-t2 .hk-n',box));
      seq=[[200,function(){arc(K,A,'a1');note.innerHTML=n1;$('.hk-t1',box).classList.add('hl')}],
           [800,function(){$('.hk-r1',box).classList.add('on')}],
           [1100,function(){arc(K,B,'a2');note.innerHTML=n1+'<br>'+n2;$('.hk-t1',box).classList.remove('hl');$('.hk-t2',box).classList.add('hl')}],
           [800,function(){$('.hk-r2',box).classList.add('on');$('.hk-t2',box).classList.remove('hl')}]];
      idx=0;
    }
    function run(){ if(idx>=seq.length){T=[];stateIcon();return} T=[setTimeout(function(){seq[idx][1]();idx++;run()},still()?0:seq[idx][0])]; stateIcon() }
    function go(){ clear(); paused=false; reset(); run() }
    ovl.onclick=function(){
      if(idx>=seq.length||(!T.length&&idx===0&&!paused)){go();return}
      if(paused){paused=false;run()} else {clear();paused=true;stateIcon()}
    };
    self.play=go;
    setOvl($('.ovl',box),'play');
    if(play!==false) requestAnimationFrame(go);
  };
  return self;
}

/* ---------- pagina: tabbladen Oefenen, Vrij proberen, Uitleg ---------- */
var PG=null, CUR=null, ST=null, MOUNTED={};
function frame(container,src,title){
  container.insertAdjacentHTML('beforeend','<iframe class="appframe" title="'+esc(title||'Balansmethode')+'" src="'+src+'"></iframe>');
}
function initPage(page){
  page.parts=page.parts.filter(function(p){return onLv(p.lv)});
  PG=page; buildNav();
  window.addEventListener('message',function(e){
    var d=e.data||{};
    $$('iframe.appframe').forEach(function(f){ if(f.contentWindow!==e.source) return;
      if(d.lv==='h') f.style.height=Math.max(240,d.h+4)+'px';
      if(d.lv==='solved'&&!d.custom&&f.dataset.part){bump(PG.id,f.dataset.part);drawTabs()}
    });
  });
  $('#views').onclick=function(e){var b=e.target.closest('button');if(b)showView(b.dataset.v)};
  var h=location.hash.slice(1), part=null;
  page.parts.forEach(function(p){if(p.id===h)part=p});
  var any=page.parts.some(function(p){return getCount(page.id,p.id)>0});
  CUR=part||page.parts[0];
  // Start (besluit 31-10-2026): een gekozen tab of deel in de link gaat voor; wie al geoefend heeft, gaat verder met Oefenen; anders Vrij proberen.
  if(window.UitlegHulp) HERVAT=UitlegHulp.hervat();
  showView(HERVAT?'uitleg':h==='uitleg'||h==='vrij'||h==='oefen'?h:(part||any?'oefen':'vrij'));
}
function showView(v){
  $$('#views button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v)});
  ['oefen','vrij','uitleg'].forEach(function(k){$('#v-'+k).hidden=k!==v});
  if(!MOUNTED[v]){
    MOUNTED[v]=true;
    if(v==='uitleg'){ var vakken=$$('#v-uitleg [data-hulp]'); vakken.forEach(function(d){hulpVak(d,d.dataset.hulp,'',d.dataset.hulp==='elkaar-controle')}); if(PG.player) PG.player($('#player')); else if(PG.example) Player($('#player'),PG.example); if(PG.uitlegExtra) PG.uitlegExtra($('#extra'));
      if(HERVAT){var plek=$('[data-uh="'+HERVAT+'"]');HERVAT=null;if(plek)plek.scrollIntoView({block:'center'})} }
    if(v==='vrij'){ PG.vrij($('#vrij')) }
    if(v==='oefen'){ selectPart(CUR) }
  }
}
function drawTabs(){
  var h='';
  PG.parts.forEach(function(p){
    var c=getCount(PG.id,p.id), done=c>=p.goal;
    h+='<button type="button" data-id="'+p.id+'" aria-pressed="'+(CUR===p)+'" class="'+(done?'done':'')+'"><span class="t">'+p.title+(p.extra?' <em>verdieping</em>':'')+'</span>'+
       '<span class="c">'+(done?'✓ klaar · ':'')+Math.min(c,99)+' van '+p.goal+'</span></button>';
  });
  var t=$('#tabs'); t.innerHTML=h;
  t.onclick=function(e){var b=e.target.closest('button');if(!b)return;PG.parts.forEach(function(p){if(p.id===b.dataset.id)selectPart(p)})};
}
function selectPart(p){
  CUR=p; drawTabs();
  var st=$('#stage');
  if(p.app){
    st.innerHTML='<p class="intro">'+(p.intro||'')+'</p>'; frame(st,'balansmethode.html#'+p.app+'&vast=1&embed=1');
    $('iframe',st).dataset.part=p.id;
  } else newTask();
}
function newTask(){ ST={t:CUR.make(),i:0,tries:0,shown:false,done:[]}; drawTask(true) }
function drawTask(focus){
  var t=ST.t, st=$('#stage'), h='';
  if(CUR.intro) h+='<p class="intro">'+CUR.intro+'</p>';
  h+='<div class="som"><span class="lbl">'+(t.label||'Som')+'</span><span class="big">'+t.head+'</span>'+(t.tag?'<span class="tag">'+t.tag+'</span>':'')+'</div><ol class="steps">';
  ST.done.forEach(function(d){h+='<li class="ok"><div class="q">'+d.q+'</div><div class="a math">✓ '+d.a+'</div></li>'});
  var s=t.steps[ST.i];
  if(s) h+='<li class="cur"><div class="q">'+s.q+'</div><div class="in" id="in"></div><div class="fb" id="fb" role="status"></div></li>';
  h+='</ol>';
  if(!s){
    h+='<div class="end"><div>✓ <b>Goed gedaan.</b> '+(t.done||'')+(ST.shown?' <span class="muted">Deze som telt niet mee, omdat je een antwoord hebt laten zien.</span>':'')+'</div>'+
       '<div><button type="button" class="btn primary" id="nextTask">Volgende som</button></div></div>';
  }
  st.innerHTML=h; if(t.after) t.after();
  if(!s){ $('#nextTask').onclick=newTask; if(focus) $('#nextTask').focus(); return }
  mountStep(s,focus);
}
function fb(type,html){var f=$('#fb');if(!f)return;f.className='fb '+(html?'msg '+type:'');f.innerHTML=html||''}
function stepDone(s,answerHtml){
  if(!ST||ST.t.steps[ST.i]!==s) return;
  ST.done.push({q:s.q,a:answerHtml}); ST.i++; ST.tries=0;
  if(ST.i>=ST.t.steps.length&&!ST.shown){bump(PG.id,CUR.id);drawTabs()}
  drawTask(true);
}
function wrong(s,msg){
  ST.tries++;
  var h='✗ <b>Nog niet goed.</b> '+(msg||'Kijk je berekening nog eens na.');
  if(ST.tries>=2&&s.hint) h+='<span class="hint"><b>Hint:</b> '+s.hint+'</span>';
  if(ST.tries>=3) h+=' <button type="button" class="link" id="showAns">Laat het antwoord zien</button>';
  fb('bad',h);
  var b=$('#showAns'); if(b) b.onclick=function(){ST.shown=true;stepDone(s,stepAnswer(s))};
}
function stepAnswer(s){
  if(s.reveal) return s.reveal();
  if(s.show) return s.show;
  var v=ST.t.v||'x';
  if(s.kind==='num') return (s.pre||'')+fmtH(s.ans);
  if(s.kind==='side') return (s.pre||'')+fmtSide(s.ans,v);
  if(s.kind==='eq') return fmtSide(s.L,v)+' = '+fmtSide(s.R,v);
  if(s.kind==='mc') return s.opts.filter(function(o){return o.ok})[0].h;
  return '';
}
function inp(id,ph,label){return '<input id="'+id+'" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+(ph||'')+'" aria-label="'+(label||'Antwoord')+'">'}
function mountStep(s,focus){
  var box=$('#in'), v=ST.t.v||'x';
  if(s.kind==='mc'){
    box.innerHTML='<div class="mc">'+s.opts.map(function(o,i){return '<button type="button" class="btn math" data-i="'+i+'">'+o.h+'</button>'}).join('')+'</div>';
    box.onclick=function(e){var b=e.target.closest('button');if(!b)return;var o=s.opts[+b.dataset.i];
      if(o.ok) stepDone(s,o.h); else {b.disabled=true;wrong(s,o.fb)}};
    return;
  }
  if(s.kind==='custom'){ s.mount(box,function(html){stepDone(s,html)},function(msg){wrong(s,msg)}); return }
  var check;
  if(s.kind==='eq'){
    box.innerHTML='<span class="math row">'+inp('i1','','Linkerkant')+' = '+inp('i2','','Rechterkant')+'</span><button type="button" class="btn primary" id="go">Controleer</button>';
    check=function(){
      var a=parseSide($('#i1').value,v), b=parseSide($('#i2').value,v);
      if(!a||!b) return fb('info','Vul links en rechts van het =-teken iets in.');
      var okL=sideEq(a,s.L), okR=sideEq(b,s.R);
      if(s.swapOK&&!(okL&&okR)&&sideEq(a,s.R)&&sideEq(b,s.L)){okL=okR=true}
      if(okL&&okR){ if(!simplified($('#i1').value)||!simplified($('#i2').value)) return fb('info','Het klopt, maar vereenvoudig de breuk nog.'); return stepDone(s,stepAnswer(s)) }
      var m=s.fb&&s.fb(a,b);
      wrong(s,m||(okL?'De linkerkant klopt. Kijk nog eens naar de rechterkant.':okR?'De rechterkant klopt. Kijk nog eens naar de linkerkant.':null));
    };
  } else {
    box.innerHTML='<span class="math row">'+(s.pre||'')+inp('i1',s.ph)+'</span><button type="button" class="btn primary" id="go">Controleer</button>';
    check=function(){
      var raw=$('#i1').value;
      if(s.kind==='num'){
        var n=parseNum(raw); if(!n) return fb('info','Vul een getal in. Een breuk typ je als 7/3 of 2 1/3.');
        if(s.tol!==undefined){ if(Math.abs(num(n)-num(s.ans))<=s.tol) return stepDone(s,(s.pre||'')+fmtH(n)+(s.okNote?' <span class="muted">'+s.okNote+'</span>':'')); return wrong(s,s.fb&&s.fb(n)) }
        if(!eq(n,s.ans)) return wrong(s,s.fb&&s.fb(n));
        if(!simplified(raw)) return fb('info','Het getal klopt, maar vereenvoudig de breuk nog en haal de helen eruit.');
        return stepDone(s,stepAnswer(s));
      }
      var p=parseSide(raw,v); if(!p) return fb('info','Dit kan ik niet lezen. Schrijf het bijvoorbeeld als 6'+v+' − 8.');
      if(sideEq(p,s.ans)) return stepDone(s,stepAnswer(s));
      wrong(s,s.fb&&s.fb(p));
    };
  }
  $('#go').onclick=check;
  box.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var i2=$('#i2');if(e.target.id==='i1'&&i2&&!i2.value)i2.focus();else check()});
  if(focus) $('#i1').focus();
}
/* voor het testen: vul de huidige stap goed in */
window.__solve=function(){
  var s=ST&&ST.t.steps[ST.i]; if(!s) return false;
  if(s.kind==='mc'){var i=0;s.opts.forEach(function(o,j){if(o.ok)i=j});$('#in button[data-i="'+i+'"]').click()}
  else if(s.kind==='custom') s.auto();
  else if(s.kind==='eq'){$('#i1').value=plainSide(s.L);$('#i2').value=plainSide(s.R);$('#go').click()}
  else if(s.kind==='num'){$('#i1').value=fmt(s.ans).replace('\u2212','-');$('#go').click()}
  else {$('#i1').value=plainSide(s.ans);$('#go').click()}
  return true;
};

/* ---------- vrij proberen: invul-machine ---------- */
function InvulMachine(box,def){
  box.innerHTML='<div class="im"><label for="imEq">Vergelijking</label><div class="row"><input id="imEq" type="text" autocomplete="off" spellcheck="false" value="'+esc(def)+'"></div>'+
    '<label for="imV">Vul in voor <span id="imL">x</span></label><div class="row"><button type="button" class="btn" id="imMin" aria-label="1 minder">− 1</button>'+
    '<input id="imV" type="text" inputmode="text" autocomplete="off" value="1"><button type="button" class="btn" id="imPlus" aria-label="1 meer">+ 1</button></div>'+
    '<div class="im-out" id="imOut" aria-live="polite"></div></div>';
  function letter(s){var m=/[a-wyz]/i.exec(String(s).replace(/x/gi,''));return /x/i.test(s)||!m?'x':m[0].toLowerCase()}
  function subH(raw,v,val){ /* vervang de letter door de waarde, met een keer-punt als er een getal voor staat */
    var vs=fmt(val);
    return esc(raw).replace(new RegExp('(\\d|\\))\\s*'+v,'g'),'$1 · '+(val.n<0?'('+vs+')':vs)).replace(new RegExp(v,'g'),val.n<0?'('+vs+')':vs).replace(/-/g,'−').replace(/\*/g,'·');
  }
  function upd(){
    var raw=$('#imEq').value, v=letter(raw), parts=raw.split('='), out=$('#imOut'), val=parseNum($('#imV').value);
    $('#imL').textContent=v;
    if(parts.length!==2){out.innerHTML='<p class="msg info">Typ een vergelijking met een =-teken, bijvoorbeeld 15u + 20 = 80.</p>';return}
    var L=parseSide(parts[0],v), R=parseSide(parts[1],v);
    if(!L||!R){out.innerHTML='<p class="msg info">Deze vergelijking kan ik niet lezen.</p>';return}
    if(!val){out.innerHTML='<p class="msg info">Vul een getal in.</p>';return}
    var a=evalSide(L,val), b=evalSide(R,val), ok=eq(a,b), mx=Math.max(Math.abs(num(a)),Math.abs(num(b)),1);
    function bar(w,c){return '<span class="imbar '+c+'" style="width:'+Math.round(100*Math.abs(num(w))/mx)+'%"></span>'}
    out.innerHTML='<div class="im-grid"><span class="k">Links</span><span class="math">'+subH(parts[0].trim(),v,val)+' = <b>'+fmtH(a)+'</b></span>'+(a.n>=0&&b.n>=0?bar(a,'l'):'<span></span>')+
      '<span class="k">Rechts</span><span class="math">'+subH(parts[1].trim(),v,val)+(sideEq(R,S2(0,b))&&/^[\s\d,.\-−]+$/.test(parts[1])?'':' = <b>'+fmtH(b)+'</b>')+'</span>'+(a.n>=0&&b.n>=0?bar(b,'r'):'<span></span>')+'</div>'+
      (ok?'<p class="msg ok">✓ <b>Klopt.</b> '+it(v)+' = '+fmtH(val)+' is een oplossing van deze vergelijking.</p>'
         :'<p class="msg info"><b>Klopt niet.</b> Links komt er '+(num(a)>num(b)?'meer':'minder')+' uit dan rechts. Probeer een ander getal.</p>');
  }
  $('#imEq').oninput=upd; $('#imV').oninput=upd;
  $('#imMin').onclick=function(){var v=parseNum($('#imV').value)||Q(0);$('#imV').value=fmt(sub(v,Q(1))).replace('−','-');upd()};
  $('#imPlus').onclick=function(){var v=parseNum($('#imV').value)||Q(0);$('#imV').value=fmt(add(v,Q(1))).replace('−','-');upd()};
  upd();
}
