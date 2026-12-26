// ===== Ecosysteemlab – interface =====
(function(){
  'use strict';
  var E = ECO_ENGINE;
  var $ = function(id){ return document.getElementById(id); };
  var NS = 'http://www.w3.org/2000/svg';
  var G = {hab:'bos', mode:'simpel', st:null, sel:null, chart:'groep', pendingEvent:null};

  var ROWS = {
    weide:[['reiger'],['kikker','stekelbaars'],['veldmuis','oranjetip','sprinkhaan','watervlo','poelslak'],['raaigras','pinkster','slootalg','kroos','hoornblad'],['regenworm']],
    bos:[['vos','wolf'],['egel','mees','wezel','uil'],['slak','rups','muis','konijn','hert'],['gras','bosbes','eik','struik']],
    noordzee:[['kabeljauw','zeehond'],['zeester','krab','haring','spiering'],['rotgans','zeeegel','wadslak','mossel','zoo'],['zeegras','wier','slikalg','fyto']]
  };
  var ROW_Y = [62, 200, 338, 476], DEC_Y = 600, NW = 168, NH = 74;
  var LVL = {producent:'Producent', herbivoor:'Herbivoor', carnivoor:'Kleine carnivoor / alleseter', top:'Toppredator', reducent:'Reducent', detritivoor:'Afvaleter'};
  var LVL_BG = {producent:'var(--lv-prod)', herbivoor:'var(--lv-herb)', carnivoor:'var(--lv-carn)', top:'var(--lv-top)', reducent:'var(--lv-red)', detritivoor:'var(--lv-red)'};
  var GROUPS = [
    {key:'producent', naam:'Producenten', col:'#2e7d32'},
    {key:'herbivoor', naam:'Herbivoren', col:'#d08a00'},
    {key:'carnivoor', naam:'Kleine carnivoren', col:'#2563a8'},
    {key:'top', naam:'Toppredatoren', col:'#a3306f'}, {key:'detritivoor',naam:'Afvaleters',col:'#8a6a3f'}
  ];

  function fmt(x){
    if (x>=1000) return Math.round(x).toLocaleString('nl-NL');
    if (x>=100) return Math.round(x).toString();
    if (x>=10) return x.toFixed(1).replace('.',',');
    if (x>=1) return x.toFixed(2).replace('.',',');
    return x.toFixed(3).replace('.',',');
  }
  function pctTxt(x){ return Math.round(x*100)+'%'; }
  function el(tag, attrs, parent){
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function h(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  // ================= START =================
  function setPressed(sel, attr, val){
    document.querySelectorAll(sel).forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute(attr)===val ? 'true':'false'); });
  }
  function startHints(){
    var c = +$('sCo2').value, n = +$('sN').value;
    $('sCo2o').textContent = c+'%'; $('sNo').textContent = n+'%';
    var land = G.hab!=='noordzee';
    if(G.hab==='weide'){G.mode='complex';setPressed('.mode-btn','data-mode',G.mode);$('startCx').hidden=false;}document.querySelector('[data-mode=simpel]').disabled=G.hab==='weide';
    $('sCo2h').textContent = c>120 ? (land?'Veel CO₂: planten groeien tot 20% sneller.':'Veel CO₂ lost op in zeewater: het water verzuurt. Slecht voor schelpdieren en zee-egels.')
      : c<80 ? 'Weinig CO₂: planten kunnen minder fotosynthese doen.' : 'Normale hoeveelheid.';
    $('sNh').textContent = n>150 ? (land?'Veel stikstof: grassen groeien hard, de bosbes kan er niet tegen.':'Veel nitraat: kans op algenbloei en zuurstoftekort.')
      : n<75 ? 'Weinig stikstof: planten groeien langzamer tot er nitraat uit dode resten vrijkomt.' : 'Normale hoeveelheid.';
    if(G.hab==='weide'){$('sCo2h').textContent='Beginvoorraad koolstof in het model. Geen berekening van verzuring.';$('sNh').textContent='Beginvoorraad beschikbare stikstof in bodem én sloot. Mest voeg je tijdens het spel toe.';}
  }
  function initStart(){
    document.querySelectorAll('.hab-card').forEach(function(b){ b.addEventListener('click', function(){
      G.hab = b.dataset.hab; setPressed('.hab-card','data-hab',G.hab); document.body.dataset.hab = G.hab; startHints();
    }); });
    document.querySelectorAll('.mode-btn').forEach(function(b){ b.addEventListener('click', function(){
      G.mode = b.dataset.mode; setPressed('.mode-btn','data-mode',G.mode); $('startCx').hidden = G.mode!=='complex';
    }); });
    $('sCo2').addEventListener('input', startHints); $('sN').addEventListener('input', startHints);
    $('btnStart').addEventListener('click', function(){
      startGame(G.hab, G.mode, {co2:+$('sCo2').value/100, n:+$('sN').value/100});
    });
    startHints();
  }

  // ================= SPEL =================
  function startGame(hab, mode, opts){
    G.st = E.newGame(hab, mode, mode==='complex'?opts:{});mode=G.st.mode;G.hab=hab;G.mode=mode;
    G.sel = null; G.pendingEvent = null;
    document.body.dataset.hab = hab;
    var H = ECO_DATA[hab];
    $('start').hidden = true; $('game').hidden = false;
    $('chipHab').textContent = H.naam;
    $('chipMode').textContent = mode==='complex' ? 'Complex: met kringlopen' : 'Simpel: voedselweb';
    $('cRegenL').textContent = H.neerslagNaam;
    $('cMensL').textContent = H.mensNaam;
    $('cZon').value = 100; $('cRegen').value = 100; $('cMens').value = 0;
    $('cycCard').hidden = mode!=='complex';
    $('o2Card').hidden = hab==='bos';$('meadowControls').hidden=hab!=='weide';$('meadowCard').hidden=hab!=='weide';$('cMow').value=0;$('cBuffer').checked=false;$('hO2').firstChild.textContent=hab==='weide'?'Zuurstof in de sloot ':'Zuurstof op de zeebodem ';$('hAch').closest('section').hidden=hab==='weide';
    buildEvents(); buildWeb(); controlsChanged();
    renderAll();
    window.scrollTo(0,0);
  }

  function controlsChanged(){
    var st = G.st, c = st.controls, H = ECO_DATA[st.hab];
    c.zon = +$('cZon').value/100; c.regen = +$('cRegen').value/100; c.mens = +$('cMens').value/100;
    $('cZono').textContent = pctTxt(c.zon); $('cRegeno').textContent = pctTxt(c.regen); $('cMenso').textContent = pctTxt(c.mens);
    $('cZonh').textContent = c.zon===0 ? 'Donker: geen fotosynthese, planten en algen groeien niet.' : c.zon<0.7 ? 'Weinig licht: planten groeien langzaam.' : c.zon>1.3 ? 'Veel licht: snellere groei, maar steeds minder extra.' : 'Normaal.';
    if(st.hab==='weide'){c.maaien=+$('cMow').value/100;c.buffer=$('cBuffer').checked;$('cMowo').textContent=Math.round(c.maaien*100)+'%';$('cRegenh').textContent='Regen beïnvloedt de plantengroei en het transport van overtollige stikstof naar de sloot.';$('cMensh').textContent=c.mens===0?'Geen extra mest.':'Jaarlijkse modelgift: '+Math.round(32*c.mens)+' kg N en '+Math.round(400*c.mens)+' kg C per modelhectare. Geen bemestingsadvies.';return;}
    if (st.hab==='bos'){
      $('cRegenh').textContent = c.regen<0.3 ? 'Extreme droogte: veel minder planten mogelijk, slakken sterven.' : c.regen<0.8 ? 'Droog: minder plantengroei, slakken krijgen het zwaar.' : c.regen>1.3 ? 'Nat: iets meer planten, goed voor slakken.' : 'Normaal.';
      $('cMensh').textContent = c.mens===0 ? 'Natuurgebied: geen houtkap en geen jacht.' : 'Elk jaar: '+Math.round(8*c.mens)+'% van het hout gekapt, '+Math.round(12*c.mens)+'% van de herten en '+Math.round(30*c.mens)+'% van de vossen afgeschoten.';
    } else {
      $('cRegenh').textContent = c.regen<0.6 ? 'Weinig rivierwater: iets minder voedingsstoffen.' : c.regen>1.3 ? 'Veel zoet water: zeesterren en zee-egels lijden onder het lage zoutgehalte.'+(st.mode==='complex'?' Rivieren voeren extra nitraat aan.':'') : 'Normaal.';
      $('cMensh').textContent = c.mens===0 ? 'Geen visserij.' : 'Elk jaar gevangen: '+Math.round(35*c.mens)+'% haring, '+Math.round(35*c.mens)+'% kabeljauw, '+Math.round(40*c.mens)+'% zandspiering, '+Math.round(20*c.mens)+'% mosselen.';
    }
  }

  function buildEvents(){
    var box = $('events'); box.innerHTML='';
    ECO_DATA[G.st.hab].events.forEach(function(ev){
      var b = h('button','ev','<span class="ic" aria-hidden="true">'+ev.icoon+'</span><span>'+esc(ev.naam)+'</span>');
      b.type='button'; b.dataset.ev = ev.id; b.setAttribute('aria-pressed','false');
      b.addEventListener('click', function(){
        G.pendingEvent = G.pendingEvent===ev.id ? null : ev.id;
        renderEvents();
      });
      box.appendChild(b);
    });
  }
  function renderEvents(){
    var H = ECO_DATA[G.st.hab];
    document.querySelectorAll('.ev').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.ev===G.pendingEvent?'true':'false'); });
    var d = $('evDesc');
    if (G.pendingEvent){
      var ev = H.events.filter(function(e){return e.id===G.pendingEvent;})[0];
      d.hidden = false; d.innerHTML = '<b>'+esc(ev.naam)+':</b> '+esc(ev.tekst)+' <br><i>Gebeurt als je op Volgende ronde klikt.</i>';
    } else d.hidden = true;
    var am = $('activeMods'); am.innerHTML='';
    G.st.mods.forEach(function(md){
      var ev = H.events.filter(function(e){return e.id===md.id;})[0];
      am.appendChild(h('span','chip plain', esc(ev.naam)+': nog '+md.rondes+(md.rondes===1?' ronde':' rondes')));
    });
  }

  // ----- voedselweb -----
  function nodePos(st){
    var m = st.model, pos = {};
    ROWS[st.hab].forEach(function(row, r){
      row.forEach(function(id, k){ pos[m.idx[id]] = {x:(k+0.5)*1000/row.length, y:ROW_Y[r]}; });
    });
    return pos;
  }
  function buildWeb(){
    var st = G.st, m = st.model, svg = $('web'), cx = st.mode==='complex';
    svg.innerHTML = '';ROW_Y=st.hab==='weide'?[62,180,298,416,534]:[62,200,338,476];DEC_Y=st.hab==='weide'?652:600;
    svg.setAttribute('viewBox', '0 0 1000 '+(st.hab==='weide'?720:(cx?660:540)));
    var defs = el('defs',{},svg);
    [['a-n','#8c97ab'],['a-g','#17703f'],['a-r','#b3261e'],['a-d','#8a6a3f']].forEach(function(a){
      var mk = el('marker',{id:a[0],viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse',markerUnits:'userSpaceOnUse'},defs);
      el('path',{d:'M0 0 L10 5 L0 10 z',fill:a[1]},mk);
    });
    var pos = nodePos(st); G.pos = pos;
    var labels = ['TOPPREDATOREN','KLEINE CARNIVOREN & ALLESETERS','HERBIVOREN','PRODUCENTEN'];if(st.hab==='weide')labels.push('AFVALETERS · eten dode resten');
    var gE = el('g',{id:'edges'},svg);
    var gL = el('g',{},svg);
    labels.forEach(function(t,r){ var tx = el('text',{x:14,y:ROW_Y[r]-NH/2-12,'class':'row-lbl'},gL); tx.textContent=t; });
    if (cx){ var tr = el('text',{x:14,y:DEC_Y-NH/2-12,'class':'row-lbl'},gL); tr.textContent='REDUCENTEN · eten de dode resten van iedereen'; }
    // pijlen
    G.edges = [];
    m.P.forEach(function(p,k){
      if (p.prod) return;
      p.diet.forEach(function(d){
        var a = pos[d.j], b = pos[k], path;
        if (Math.abs(a.y-b.y)<1){
          var left = a.x<b.x;
          var x1 = a.x+(left?NW/2:-NW/2), x2 = b.x+(left?-NW/2:NW/2);
          path = 'M'+x1+' '+(a.y-10)+' C'+(x1+(left?40:-40))+' '+(a.y-60)+','+(x2+(left?-40:40))+' '+(b.y-60)+','+x2+' '+(b.y-10);
        } else {
          var y1 = a.y-NH/2, y2 = b.y+NH/2+2, my=(y1+y2)/2;
          var xo = (d.j%3-1)*8;
          path = 'M'+(a.x+xo)+' '+y1+' C'+(a.x+xo)+' '+my+','+b.x+' '+my+','+b.x+' '+y2;
        }
        var pe = el('path',{d:path,'class':'edge','marker-end':'url(#a-n)'},gE);
        G.edges.push({el:pe, prey:d.j, pred:k});
      });
    });
    if (cx){
      G.detEdges = [];
      m.P.forEach(function(p,i){
        var a = pos[i];
        var pe = el('path',{d:'M'+a.x+' '+(a.y+NH/2)+' L500 '+(DEC_Y-NH/2-2),'class':'edge e-det','marker-end':'url(#a-d)'},gE);
        pe.style.display='none'; G.detEdges.push(pe);
      });
    }
    // knopen
    G.nodes = [];
    var all = m.P.map(function(p,i){ return {i:i, p:p, x:pos[i].x, y:pos[i].y}; });
    if (cx) all.push({i:'dec', p:{naam:m.dec.naam, groep:'reducent'}, x:500, y:DEC_Y});
    all.forEach(function(o){
      var g = el('g',{'class':'node',tabindex:0,role:'button',transform:'translate('+o.x+','+o.y+')'},svg);
      el('rect',{'class':'box',x:-NW/2,y:-NH/2,width:NW,height:NH,rx:10,fill:LVL_BG[o.p.groep]},g);
      var icon=el('g',{transform:'translate(-78,-28) scale(.40)','aria-hidden':'true'},g); icon.innerHTML=ECO_ART.shape(o.i==='dec'?m.dec.id:o.p.id);
      var nm = el('text',{'class':'nm','text-anchor':'middle',x:18,y:-NH/2+24},g); nm.textContent = ({'Schimmels & bodembacteriën':'Schimmels & bacteriën','Gewone zeehond':'Zeehond'})[o.p.naam] || o.p.naam; if (nm.textContent.length>11) nm.setAttribute('style','font-size:'+(nm.textContent.length>16?11:13)+'px');
      el('rect',{'class':'bar-bg',x:-62,y:-4,width:124,height:12,rx:3},g);
      var bar = el('rect',{'class':'bar',x:-62,y:-4,width:62,height:12,rx:3},g);
      el('line',{'class':'tick',x1:0,x2:0,y1:-7,y2:11},g);
      var pc = el('text',{'class':'pc','text-anchor':'middle',y:NH/2-8},g);
      var t = el('title',{},g);
      g.addEventListener('click', function(){ select(o.i); });
      g.addEventListener('keydown', function(e){ if (e.key==='Enter'||e.key===' '){ e.preventDefault(); select(o.i); } });
      G.nodes.push({i:o.i, g:g, bar:bar, pc:pc, title:t});
    });
  }

  function lastFlow(){
    var st = G.st;
    return st.lastReport ? st.lastReport.predBy : null;
  }
  function eqC(){
    var m = G.st.model;
    if (m._eqc2) return m._eqc2;
    var C = m.P.map(function(){ return new Array(m.n).fill(0); });
    m.P.forEach(function(p,k){ if (!p.prod) p.diet.forEach(function(d){ C[d.j][k] = p.I*d.share; }); });
    return (m._eqc2 = C);
  }

  function renderWeb(){
    var st = G.st, m = st.model, sel = G.sel, prev = st.history.length>1 ? st.history[st.history.length-2].B : null;
    var flow = lastFlow(), C0 = eqC();
    var preyOf = {}, predOf = {};
    if (sel!==null && sel!=='dec'){
      m.P[sel].diet.forEach(function(d){ preyOf[d.j]=true; });
      m.P.forEach(function(q,k){ q.diet.forEach(function(d){ if (d.j===sel) predOf[k]=true; }); });
    }
    G.nodes.forEach(function(n){
      var cls = 'node';
      var ratio, ext, naam, abs, trend='';
      if (n.i==='dec'){ ratio = st.Bd/m.dec.B0; ext=false; naam=m.dec.naam; abs=st.Bd; }
      else {
        var p = m.P[n.i]; ratio = st.B[n.i]/p.B0; ext = st.extinct[n.i]; naam=p.naam; abs=st.B[n.i];
        if (prev && !ext && prev[n.i]>0){ var ch = st.B[n.i]/prev[n.i]-1; trend = ch>0.03?' ▲':(ch<-0.03?' ▼':''); }
      }
      if (ext) cls += ' ext';
      if (sel!==null){
        if (n.i===sel) cls += ' sel';
        else if (preyOf[n.i]) cls += ' prey';
        else if (predOf[n.i]) cls += ' pred';
        else if (sel==='dec') cls += '';
        else cls += ' dim';
      }
      n.g.setAttribute('class', cls);
      n.bar.setAttribute('width', ext?0:Math.max(0.5, Math.min(ratio,2)/2*124));
      n.pc.textContent = ext ? 'uitgestorven' : pctTxt(ratio)+trend;
      n.title.textContent = naam+': '+(ext?'uitgestorven':fmt(abs)+' kg C/ha ('+pctTxt(ratio)+' van de start)');
      n.g.setAttribute('aria-label', naam+', '+(ext?'uitgestorven':pctTxt(ratio)+' van de start'));
    });
    G.edges.forEach(function(e){
      var w = 1.4;
      var dead = st.extinct[e.prey] || st.extinct[e.pred];
      if (flow && !dead){ var r = flow[e.prey][e.pred]/Math.max(C0[e.prey][e.pred],1e-12); w = 0.8 + 1.6*Math.sqrt(Math.min(r,6)); }
      if (dead) w = 0.6;
      var cls = 'edge', mk='a-n';
      if (sel!==null && sel!=='dec'){
        if (e.pred===sel){ cls += ' e-prey'; mk='a-g'; }
        else if (e.prey===sel){ cls += ' e-pred'; mk='a-r'; }
        else cls += ' dim';
      } else if (sel==='dec') cls += ' dim';
      if (dead) cls += ' dim';
      e.el.setAttribute('class', cls); e.el.setAttribute('marker-end','url(#'+mk+')');
      e.el.setAttribute('stroke-width', w.toFixed(2));
    });
    if (G.detEdges) G.detEdges.forEach(function(pe){ pe.style.display = sel==='dec' ? '' : 'none'; });
  }

  function select(i){ G.sel = (G.sel===i) ? null : i; renderWeb(); renderInfo(); renderChart(); }

  function renderInfo(){
    var st = G.st, m = st.model, box = $('info'), i = G.sel, cx = st.mode==='complex';
    if (i===null){
      box.innerHTML = '<p class="muted">Klik op een soort om te zien wat hij eet, door wie hij gegeten wordt en hoe het met hem gaat. Prooien lichten groen op, vijanden rood.</p>';
      return;
    }
    var html;
    if (i==='dec'){
      var d = ECO_DATA[st.hab].species.filter(function(s){return s.groep==='reducent';})[0];
      html = '<h3>'+esc(d.naam)+' <span class="lvl-tag" style="background:var(--lv-red)">Reducent</span></h3><p>'+esc(d.info)+'</p>'+
        '<p><b>Biomassa nu:</b> '+fmt(st.Bd)+' kg C/ha ('+pctTxt(st.Bd/m.dec.B0)+' van de start). <b>Dode resten:</b> '+fmt(st.det)+' kg C/ha ('+pctTxt(st.det/m.eq.Det)+').</p>'+
        '<p class="small muted">Eet de dode resten (detritus) en ontlasting van alle soorten. De bruine stippellijnen laten zien waar die vandaan komen.</p>';
      box.innerHTML = ECO_ART.icon(m.dec.id,'detail-icon')+html; return;
    }
    var p = m.P[i], sp = p.s, ext = st.extinct[i];
    html = '<h3>'+esc(p.naam)+' <span class="lvl-tag" style="background:'+LVL_BG[p.groep]+'">'+LVL[p.groep]+'</span></h3>';
    html += '<p>'+esc(sp.info)+'</p>';
    html += '<p><b>Biomassa nu:</b> '+(ext?'uitgestorven':fmt(st.B[i])+' kg C/ha ('+pctTxt(st.B[i]/p.B0)+' van de start)')+'</p>';
    var eats = '';
    if (p.prod) eats = '<span class="small">zonlicht (fotosynthese)'+(cx?', CO₂ en nitraat':'')+'</span>';
    else if(p.groep==='detritivoor') eats='<span class="small">Dode plantenresten en organisch materiaal in de bodem (detritus).</span>';
    else {
      var pm=st.lastReport?st.lastReport.F.pm:st.B.map(function(){return 1;}); var Fs = 0; p.diet.forEach(function(d){ if(!st.extinct[d.j]) Fs += d.w*st.B[d.j]*pm[d.j]; });
      p.diet.slice().sort(function(a,b){ return b.w*st.B[b.j]*pm[b.j]-a.w*st.B[a.j]*pm[a.j]; }).forEach(function(d){
        var aand = Fs>0 && !st.extinct[d.j] ? Math.round(100*d.w*st.B[d.j]*pm[d.j]/Fs) : 0;
        eats += '<button type="button" class="pill prey" data-sel="'+d.j+'">'+esc(m.P[d.j].naam)+' · '+(st.extinct[d.j]?'weg':aand+'%')+'</button>';
      });
    }
    var by = '';
    m.P.forEach(function(q,k){ q.diet.forEach(function(d){ if (d.j===i) by += '<button type="button" class="pill pred" data-sel="'+k+'">'+esc(q.naam)+(st.extinct[k]?' · weg':'')+'</button>'; }); });
    if (!by) by = '<span class="small muted">niemand: dit is de top van het voedselweb'+(p.id==='rotgans'?' (op het land eet de vos weleens een rotgans)':'')+'</span>';
    html += '<div class="pill-list"><b class="small">'+(p.prod?'Gebruikt:':'Eet:')+'</b> '+eats+'</div>';
    html += '<div class="pill-list"><b class="small">Wordt gegeten door:</b> '+by+'</div>';
    if (!p.prod && st.lastReport && !ext){
      var sat = st.lastReport.satAvg[i]/E.SAT0;
      html += '<p class="small muted">Vorige ronde: '+(sat>1.15?'meer voedsel dan normaal':sat<0.6?'honger, te weinig voedsel':sat<0.9?'iets minder voedsel dan normaal':'normaal voedsel')+'.</p>';
    }
    box.innerHTML = ECO_ART.icon(p.id,'detail-icon')+html;
    box.querySelectorAll('[data-sel]').forEach(function(b){ b.addEventListener('click', function(){ G.sel = +b.dataset.sel; renderWeb(); renderInfo(); renderChart(); }); });
  }

  // ----- logboek -----
  function logItems(st, R){
    var m = st.model, H = ECO_DATA[st.hab], out = [];
    if (R.eventId){ var ev = H.events.filter(function(e){return e.id===R.eventId;})[0]; out.push('<li><b>'+ev.icoon+' '+esc(ev.naam)+'</b></li>'); }
    R.newExt.forEach(function(i){ out.push('<li><span class="ext">✗ '+esc(m.P[i].naam)+' is uitgestorven.</span></li>'); });
    var n = 0;
    R.uitleg.forEach(function(u){
      if (n>=5) return;
      if (u.i===-1){ out.push('<li><span class="down">▼ Bodemleven</span>: '+esc(u.redenen[0])+'</li>'); n++; return; }
      if (R.newExt.indexOf(u.i)>=0) return;
      if (Math.abs(u.ch)<0.04) return;
      var p = m.P[u.i], up = u.ch>0;
      var red = u.redenen.filter(function(r){return r!=='is uitgestorven';});
      out.push('<li><span class="'+(up?'up':'down')+'">'+(up?'▲ ':'▼ ')+esc(p.naam)+' '+(up?'+':'−')+Math.abs(Math.round(u.ch*100))+'%</span>'+(red.length?': '+esc(red.join(' en ')):'')+'</li>');
      n++;
    });
    if (out.length===0) out.push('<li class="muted">Rustig jaar: geen soort veranderde meer dan 4%.</li>');
    return out.join('');
  }
  function renderLog(){
    var st = G.st, now = $('logNow');
    if (!st.lastReport){
      now.innerHTML = '<h3>Ronde 0</h3><ul><li class="muted">'+(st.hab==='weide'?'Dit is de beginstand. Vergelijk een ingreep met een proef zonder die ingreep.':'Het ecosysteem is in evenwicht.')+'</li><li class="muted">Verander iets en klik op Volgende ronde.</li></ul>';
      $('logOld').hidden = true; return;
    }
    now.innerHTML = '<h3>Ronde '+st.ronde+'</h3><ul>'+logItems(st, st.lastReport)+'</ul>';
    var old = G.oldLog || [];
    $('logOld').hidden = old.length===0;
    $('logOldBody').innerHTML = old.slice().reverse().map(function(o){ return '<h3>Ronde '+o.r+'</h3><ul>'+o.html+'</ul>'; }).join('');
  }

  // ----- 10%-regel -----
  function renderFlow(){
    var st = G.st, R = st.lastReport, box = $('flow10');
    if (!R || R.eatC<=0){
      box.innerHTML = '<p class="small muted" style="margin:0">Na de eerste ronde zie je hier wat er met al het gegeten voedsel gebeurt.</p>'; return;
    }
    var g = R.growC/R.eatC, f = R.faeC/R.eatC, r = R.respCons/R.eatC;
    var html = '<div class="flow10" role="img" aria-label="Van al het gegeten voedsel werd '+Math.round(g*100)+' procent lichaam">'+
      '<span style="width:'+(g*100)+'%;background:#3f8f46">'+Math.round(g*100)+'%</span>'+
      '<span style="width:'+(r*100)+'%;background:#4f8db8">'+Math.round(r*100)+'% ademhaling</span>'+
      '<span style="width:'+(f*100)+'%;background:#8a6a3f">'+Math.round(f*100)+'% ontlasting</span></div>';
    html += '<p class="small" style="margin:0">In het gegeten voedsel van alle dieren samen zat '+fmt(R.eatC)+' kg C/ha. Daarvan werd maar <b>'+Math.round(g*100)+'%</b> koolstof in nieuwe biomassa. De rest kwam vrij als CO₂ of ging naar ontlasting. Bij verbranding kwam ook energie vrij als warmte.</p>';
    if (st.mode==='complex') html += '<p class="small muted" style="margin:0">Netto plantengroei legde '+fmt(R.fixC)+' kg C/ha vast. Ademhaling van dieren en reducenten gaf '+fmt(R.respCons+R.decResp)+' kg C/ha terug als CO₂.</p>';
    box.innerHTML = html;
  }

  // ----- piramide -----
  function levelSums(st, B){
    var m = st.model, s = {producent:0, herbivoor:0, carnivoor:0, top:0,detritivoor:0};
    m.P.forEach(function(p,i){ s[p.groep] += B[i]; });
    return s;
  }
  function renderPyr(){
    var st = G.st, svg = $('pyr'); svg.innerHTML='';
    var now = levelSums(st, st.B), s0 = levelSums(st, st.history[0].B);
    var lv = [['top','Toppredatoren','var(--lv-top)'],['carnivoor','Kleine carnivoren','var(--lv-carn)'],['herbivoor','Herbivoren','var(--lv-herb)'],['producent','Producenten','var(--lv-prod)']];
    if(st.hab==='weide')lv.push(['detritivoor','Afvaleters','var(--lv-red)']);svg.setAttribute('viewBox','0 0 360 '+(st.hab==='weide'?285:230));
    var lo = -2, hi = 4.3, X0 = 126, W = 214;
    function wx(v){ if (v<=0) return 0; var l = Math.log10(v); return Math.max(0, Math.min(1,(l-lo)/(hi-lo)))*W; }
    for (var t=lo; t<=4; t++){
      var x = X0 + (t-lo)/(hi-lo)*W;
      el('line',{x1:x,x2:x,y1:6,y2:lv.length*47+8,stroke:'#dfe5ef','stroke-width':1},svg);
      var tl = el('text',{x:x,y:lv.length*47+24,'text-anchor':'middle','font-size':11,fill:'#55647e'},svg); tl.textContent = t<0 ? (t===-2?'0,01':'0,1') : (Math.pow(10,t)).toLocaleString('nl-NL');
    }
    var tt = el('text',{x:X0+W/2,y:lv.length*47+39,'text-anchor':'middle','font-size':11,fill:'#55647e'},svg); tt.textContent='kg C per hectare';
    lv.forEach(function(L,k){
      var y = 10 + k*47, w = wx(now[L[0]]), w0 = wx(s0[L[0]]);
      el('rect',{x:X0,y:y,width:Math.max(w,1),height:34,rx:4,fill:L[2],stroke:'#16233b','stroke-width':1.2},svg);
      el('rect',{x:X0,y:y,width:w0,height:34,rx:4,fill:'none',stroke:'#16233b','stroke-dasharray':'4 3','stroke-width':1},svg);
      var a = el('text',{x:0,y:y+15,'font-size':12.5,'font-weight':700,fill:'#16233b'},svg); a.textContent = L[1];
      var b = el('text',{x:0,y:y+30,'font-size':12,fill:'#55647e','font-family':'var(--f-mono)'},svg); b.textContent = fmt(now[L[0]])+' kg C/ha';
    });
  }

  // ----- kringlopen -----
  function renderCyc(){
    var st = G.st; if (st.mode!=='complex') return;
    var t = E.totals(st), t0 = st.total0, m = st.model, land = st.hab!=='noordzee';
    function stack(parts, total){
      return '<div class="stack">'+parts.map(function(p){ return '<span style="flex:'+Math.max(p.v,0)/total+' 1 0;background:'+p.c+'" title="'+esc(p.n)+'"></span>'; }).join('')+'</div>';
    }
    function legend(parts, unit){
      return '<div class="cyc-legend">'+parts.map(function(p){ return '<i style="background:'+p.c+'"></i><span>'+p.n+'</span><span class="v">'+fmt(p.v)+' '+unit+'</span>'; }).join('')+'</div>';
    }
    // Schema: welk proces brengt koolstof of stikstof van de ene naar de andere voorraad?
    function schema(rechts, soort, pijlen){
      var id = 'cyc-pijl-'+soort;
      function vak(x,y,naam,kleur){ var d=naam.split('|'); return '<rect x="'+x+'" y="'+y+'" width="112" height="40" rx="8" fill="#fff" stroke="'+kleur+'" stroke-width="3"/>'+d.map(function(n,i){ return '<text x="'+(x+56)+'" y="'+(y+25-(d.length-1)*8+i*16)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#16233b">'+n+'</text>'; }).join(''); }
      return '<svg class="cyc-schema" viewBox="0 0 360 178" role="img" aria-label="'+pijlen.map(function(p){ return p[3]; }).join('. ')+'."><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#46566a"/></marker></defs>'+
        pijlen.map(function(p){ return '<path d="'+p[0]+'" fill="none" stroke="#46566a" stroke-width="3" marker-end="url(#'+id+')"/><text x="'+p[2][0]+'" y="'+p[2][1]+'" text-anchor="middle" font-size="13" fill="#16233b">'+p[1]+'</text>'; }).join('')+
        vak(4,8,'levende|biomassa','var(--seg-bio)')+vak(244,8,rechts,soort==='c'?'var(--seg-gas)':'var(--seg-nit)')+vak(124,130,'dode resten','var(--seg-det)')+'</svg>';
    }
    var cS = schema(land?'CO₂ in|de lucht':'CO₂ in|het water','c',[
      ['M242 18H120','fotosynthese',[180,13],'Fotosynthese brengt CO₂ in levende planten'],['M118 38H240','dissimilatie',[180,54],'Dissimilatie geeft CO₂ af'],
      ['M60 50L122 138','sterven, poep',[48,104],'Sterfte en poep worden dode resten'],['M238 138L300 52','reducenten',[312,104],'Reducenten maken van dode resten weer CO₂']]);
    var nS = schema(land?'nitraat in|de bodem':'nitraat in|het water','n',[
      ['M242 28H120','opname door planten',[180,54],'Planten nemen nitraat op'],
      ['M60 50L122 138','sterven, poep',[48,104],'Sterfte en poep worden dode resten'],['M238 138L300 52','reducenten',[312,104],'Reducenten en bacteriën maken van dode resten weer nitraat']]);
    var cP = [
      {n:'Levende biomassa', v:t.bioC, c:'var(--seg-bio)'},
      {n:'Dode resten (detritus)', v:t.det, c:'var(--seg-det)'},
      {n:'CO₂ in '+(land?'de lucht':'het water'), v:t.co2, c:'var(--seg-gas)'},
      {n:'Afgevoerd / weggetrokken', v:t.expC, c:'var(--seg-exp)'}];
    var nP = [
      {n:'Levende biomassa', v:t.bioN, c:'var(--seg-bio)'},
      {n:'Dode resten (detritus)', v:t.detN, c:'var(--seg-det)'},
      {n:'Nitraat in '+(land?'de bodem':'het water'), v:t.nit, c:'var(--seg-nit)'},
      {n:'Afgevoerd of ontsnapt', v:t.expN, c:'var(--seg-exp)'}];
    if(st.hab==='weide'){cP[2].n='CO₂-voorraad in het model';nP.splice(2,1,{n:'Beschikbare stikstof in bodem',v:st.land.nit,c:'var(--seg-nit)'},{n:'Beschikbare stikstof in sloot',v:st.water.nit,c:'#397c87'});}
    var totC = cP.reduce(function(a,p){return a+p.v;},0), totN = nP.reduce(function(a,p){return a+p.v;},0);
    var dC = Math.abs(t.C/t0.C-1), dN = Math.abs(t.N/t0.N-1);
    var ok = dC<1e-6 && dN<1e-6;
    var html = '<b class="small">Koolstof (C)</b>'+cS+stack(cP,totC)+legend(cP,'kg C/ha')+
      '<b class="small">Stikstof (N)</b>'+nS+stack(nP,totN)+legend(nP,'kg N/ha');
    html += '<div class="balance'+(ok?'':' bad')+'">'+(ok?'✓ ':'✗ ')+'<b>Massabalans '+(ok?'klopt':'klopt niet')+'.</b> '+
      'Koolstof: begin '+fmt(t0.C)+(t.impC>0?' + aangevoerd '+fmt(t.impC):'')+' = nu '+fmt(totC)+' kg C/ha. '+
      'Stikstof: begin '+fmt(t0.N)+(t.impN>0?' + aangevoerd '+fmt(t.impN):'')+' = nu '+fmt(totN)+' kg N/ha.</div><p class="small" style="margin:0">Meer zien? Ga naar <a href="kringlopen/index.html">Kringlopen en omslagpunten</a>.</p>';
    if (st.nit < 0.5*m.eq.nit) html += '<p class="small" style="margin:0;color:var(--bad)"><b>Stikstoftekort:</b> planten groeien slechter.</p>';
    if (st.det > 1.6*m.eq.Det) html += '<p class="small" style="margin:0;color:var(--bad)"><b>Dode resten stapelen zich op:</b> er zijn te weinig reducenten.</p>';
    $('cyc').innerHTML = html;
  }

  function renderO2(){
    var st = G.st; if (st.hab==='bos') return;
    var R = st.lastReport, mn = R ? R.o2min : st.o2;
    $('o2Needle').style.left = st.o2+'%';
    $('o2Val').textContent = Math.round(st.o2)+'%';
    $('o2Txt').textContent = (R ? 'Laagste waarde vorige ronde: '+Math.round(mn)+'%. ' : '') +
      (mn<15 ? (st.hab==='weide'?'Ernstig zuurstoftekort: waterdieren lopen gevaar.':'Dode zone: bodemdieren sterven massaal.') : mn<50 ? (st.hab==='weide'?'Zuurstoftekort: vissen en andere waterdieren kunnen in de problemen komen.':'Zuurstoftekort: zeesterren, zee-egels en krabben krijgen het moeilijk.') : 'Genoeg zuurstof.');
  }

  // ----- prestaties -----
  function renderBadges(){
    var st = G.st, box = $('badges'); box.innerHTML='';
    var n = 0;
    E.ACH.forEach(function(a){
      if (a.id==='dodezone' && st.hab!=='noordzee') return;
      n++;
      var on = st.achievements[a.id];
      var d = h('div','badge'+(on?' on':''),'<span class="bi" aria-hidden="true">'+a.icoon+'</span><span><b>'+esc(a.naam)+(on?' ✓ <small>(ronde '+on+')</small>':'')+'</b><span>'+esc(a.tekst)+'</span></span>');
      box.appendChild(d);
    });
    var got = Object.keys(st.achievements).length;
    $('achCount').textContent = got+' van '+n;
  }
  var toastQ = [], toastBusy = false;
  function toast(a){
    toastQ.push(a); if (!toastBusy) nextToast();
  }
  function nextToast(){
    var a = toastQ.shift(); if (!a){ toastBusy=false; return; }
    toastBusy = true;
    var t = $('toast');
    t.innerHTML = '<span class="ti" aria-hidden="true">'+a.icoon+'</span><span><b>Prestatie: '+esc(a.naam)+'</b>'+esc(a.tekst)+'</span>';
    t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    setTimeout(function(){ t.hidden = true; nextToast(); }, 4500);
  }

  // ----- grafiek -----
  function seriesData(){
    var st = G.st, m = st.model, hist = st.history, out = [];
    if (G.chart==='soort' && G.sel!==null && G.sel!=='dec'){
      var i = G.sel;
      var mk = function(j, col, w, dash){ return {naam:m.P[j].naam, col:col, w:w, dash:dash, v:hist.map(function(hh){ return 100*hh.B[j]/m.P[j].B0; })}; };
      out.push(mk(i,'#16233b',3,null));
      m.P[i].diet.forEach(function(d){ out.push(mk(d.j,'#17703f',2,[6,4])); });
      m.P.forEach(function(q,k){ q.diet.forEach(function(d){ if (d.j===i) out.push(mk(k,'#b3261e',2,[2,3])); }); });
      return out;
    }
    if (G.chart==='soort' && G.sel==='dec'){
      return [{naam:m.dec.naam, col:'#16233b', w:3, v:hist.map(function(hh){ return 100*hh.Bd/m.dec.B0; })}];
    }
    GROUPS.forEach(function(g){
      var ids = []; m.P.forEach(function(p,i){ if (p.groep===g.key) ids.push(i); });if(!ids.length)return;
      out.push({naam:g.naam, col:g.col, w:2, v:hist.map(function(hh){
        var s=0; ids.forEach(function(i){ s += hh.B[i]; }); var begin=0; ids.forEach(function(i){begin+=m.P[i].B0;}); return 100*s/begin;
      })});
    });
    return out;
  }
  function renderChart(){
    var cv = $('chart'), ctx = cv.getContext('2d');
    var W = cv.clientWidth, H = 240, dpr = window.devicePixelRatio||1;
    if (!W) return;
    cv.width = W*dpr; cv.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    var data = seriesData(), st = G.st, n = st.history.length;
    var maxV = 150; data.forEach(function(s){ s.v.forEach(function(v){ if (v>maxV) maxV=v; }); });
    var step = maxV>400?100:50; maxV = Math.ceil(maxV/step)*step;
    var L = 44, R = 110, T = 18, B = 26;
    var nx = Math.max(10, n-1);
    var X = function(r){ return L + r/nx*(W-L-R); }, Y = function(v){ return T + (1-v/maxV)*(H-T-B); };
    G.chartGeo = {X:X, Y:Y, L:L, R:R, W:W, nx:nx, data:data};
    ctx.font = '12px '+getComputedStyle(document.body).fontFamily;
    ctx.fillStyle = '#55647e'; ctx.strokeStyle = '#e4e9f1'; ctx.lineWidth = 1;
    for (var v=0; v<=maxV; v+=step){
      ctx.beginPath(); ctx.moveTo(L,Y(v)); ctx.lineTo(W-R,Y(v)); ctx.stroke();
      ctx.textAlign='right'; ctx.textBaseline='middle'; ctx.fillText(v+'%', L-6, Y(v));
    }
    ctx.strokeStyle = '#16233b'; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(L,Y(100)); ctx.lineTo(W-R,Y(100)); ctx.stroke(); ctx.setLineDash([]);
    var xs = nx>40?10:(nx>20?5:(nx>10?2:1));
    ctx.textAlign='center'; ctx.textBaseline='top'; ctx.fillStyle='#55647e';
    for (var r=0; r<=nx; r+=xs) ctx.fillText(r, X(r), H-B+6);
    // events
    st.eventsUsed.forEach(function(e){
      var ev = ECO_DATA[st.hab].events.filter(function(x){return x.id===e.id;})[0];
      ctx.strokeStyle = 'rgba(179,38,30,.45)'; ctx.setLineDash([2,3]);
      ctx.beginPath(); ctx.moveTo(X(e.ronde-0.5),T); ctx.lineTo(X(e.ronde-0.5),H-B); ctx.stroke(); ctx.setLineDash([]);
      ctx.textBaseline='top'; ctx.fillText(ev.icoon, X(e.ronde-0.5), 0);
    });
    // lijnen
    var ends = [];
    data.forEach(function(s){
      ctx.strokeStyle = s.col; ctx.lineWidth = s.w; ctx.setLineDash(s.dash||[]);
      ctx.beginPath();
      s.v.forEach(function(v,k){ var px=X(k), py=Y(Math.min(v,maxV)); if(k===0) ctx.moveTo(px,py); else ctx.lineTo(px,py); });
      ctx.stroke(); ctx.setLineDash([]);
      var lv = s.v[s.v.length-1];
      ctx.fillStyle = s.col; ctx.beginPath(); ctx.arc(X(n-1), Y(lv), 3.5, 0, 6.3); ctx.fill();
      ends.push({y:Y(lv), s:s, v:lv});
    });
    // directe labels (alleen bij weinig lijnen), uit elkaar geschoven
    if (data.length<=5){
      ends.sort(function(a,b){return a.y-b.y;});
      for (var k=1;k<ends.length;k++) if (ends[k].y-ends[k-1].y<15) ends[k].y = ends[k-1].y+15;
      ctx.textAlign='left'; ctx.textBaseline='middle';
      ends.forEach(function(e){ ctx.fillStyle='#16233b'; var nm = e.s.naam.length>14?e.s.naam.slice(0,13)+'…':e.s.naam; ctx.fillText(nm+' '+Math.round(e.v)+'%', X(n-1)+8, Math.min(Math.max(e.y,T),H-B)); });
    }
    $('chartLegend').innerHTML = data.map(function(s){ return '<span><i style="background:'+s.col+'"></i>'+esc(s.naam)+'</span>'; }).join('') +
      (G.chart==='soort' && G.sel===null ? '<span class="muted">Kies eerst een soort in het voedselweb.</span>' : '') +
      (G.chart==='soort' && G.sel!==null && G.sel!=='dec' ? '<span class="muted">zwart = gekozen soort, groen gestreept = prooi, rood gestippeld = vijand</span>':'');
  }
  function chartHover(e){
    var g = G.chartGeo; if (!g) return;
    var rect = $('chart').getBoundingClientRect(), x = e.clientX-rect.left;
    var r = Math.round((x-g.L)/(g.W-g.L-g.R)*g.nx);
    var tip = $('chartTip');
    if (r<0 || r>G.st.history.length-1){ tip.hidden = true; return; }
    tip.hidden = false;
    tip.innerHTML = '<b>Ronde '+r+'</b><br>'+g.data.map(function(s){ return '<span style="color:'+s.col+'">●</span> '+esc(s.naam)+': <b>'+Math.round(s.v[r])+'%</b>'; }).join('<br>');
    var left = g.X(r)+12; if (left+tip.offsetWidth > rect.width) left = g.X(r)-tip.offsetWidth-12;
    tip.style.left = Math.max(0,left)+'px'; tip.style.top = '10px';
  }

  // ----- alles -----
  function renderAll(){
    var st = G.st;
    $('rondeNr').textContent = st.ronde;
    $('chipAlive').textContent = E.alive(st)+' van '+st.model.n+' soorten';
    renderEvents(); renderWeb(); renderInfo(); renderLog(); renderFlow(); renderPyr(); renderCyc(); renderO2(); renderBadges(); renderChart();
    if(window.ECO_APP) window.ECO_APP.changed();
  }

  function nextRound(){
    var st = G.st;
    if (st.lastReport){ (G.oldLog = G.oldLog||[]).push({r:st.ronde, html:logItems(st, st.lastReport)}); if (G.oldLog.length>40) G.oldLog.shift(); }
    var R = E.nextRound(st, G.pendingEvent);
    G.pendingEvent = null;
    renderAll();
    R.unlocked.forEach(function(id){ toast(E.ACH.filter(function(a){return a.id===id;})[0]); });
  }

  var newArmed = null;
  function init(){
    initStart();
    ['cZon','cRegen','cMens','cMow','cBuffer'].forEach(function(id){ $(id).addEventListener('input', function(){controlsChanged();if(window.ECO_APP)window.ECO_APP.changed();}); });
    $('btnNext').addEventListener('click', nextRound);
    $('btnNew').addEventListener('click', function(){
      var b = $('btnNew');
      if (!newArmed){ b.textContent = 'Zeker? Klik nog een keer'; newArmed = setTimeout(function(){ b.textContent='Nieuw spel'; newArmed=null; }, 3000); return; }
      clearTimeout(newArmed); newArmed = null; b.textContent = 'Nieuw spel';
      G.oldLog = []; if(window.ECO_APP)window.ECO_APP.clearFree(); $('game').hidden = true; $('start').hidden = false; document.body.dataset.hab = G.hab; window.scrollTo(0,0);
    });
    document.querySelectorAll('button[data-chart]').forEach(function(b){ b.addEventListener('click', function(){
      G.chart = b.dataset.chart; setPressed('button[data-chart]','data-chart',G.chart); renderChart();
    }); });
    document.querySelectorAll('[data-open-uitleg]').forEach(function(b){ b.addEventListener('click', function(){ window.ECO_APP.tab('uitleg'); }); });
    $('closeUitleg').addEventListener('click', function(){ window.ECO_APP.tab(window.ECO_APP.previous||'vrij'); });
    
    $('chart').addEventListener('mousemove', chartHover);
    $('chart').addEventListener('mouseleave', function(){ $('chartTip').hidden = true; });
    window.addEventListener('resize', function(){ if (G.st) renderChart(); });
  }
  window.ECO_UI={G:G,start:startGame,render:renderAll,web:buildWeb,events:buildEvents,controls:controlsChanged,hints:startHints,select:select,next:nextRound};
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
