<!DOCTYPE html>
<html lang="nl">
<head>
<script src="../../gedeeld/niveau.js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vergelijkingen oplossen</title>
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="../../gedeeld/lab.css">
<style>
/*CSS*/</style>
</head>
<body>
<div class="wrap">
  <header class="top">
    <div style="min-width:0"><h1 class="logo">Vergelijkingen oplossen <small>grafieken, inklemmen en de balans</small></h1><oefenlab-visie></oefenlab-visie></div>
    <nav class="tabs" role="tablist" aria-label="Werkvorm">
      <button type="button" role="tab" id="tab-vrij" data-tab="vrij" aria-controls="p-vrij" aria-selected="false">Vrij proberen</button>
      <button type="button" role="tab" id="tab-uitleg" data-tab="uitleg" aria-controls="p-uitleg" aria-selected="false">Uitleg</button>
      <button type="button" role="tab" id="tab-oefen" data-tab="oefen" aria-controls="p-oefen" aria-selected="false">Oefenen</button>
    </nav>
    <a class="leren-link" href="../../leren/index.html?lab=vergelijkingen">Zo leer je dit</a>
  </header>

  <section id="p-oefen" role="tabpanel" aria-labelledby="tab-oefen" hidden>
    <div class="layout">
      <main class="left">
        <section class="card"><h2>Leerpad</h2>
          <div class="niv-keuze"><span class="small" id="niv-lbl">Niveau</span>
            <div class="seg" id="niv" role="group" aria-labelledby="niv-lbl">
              <button type="button" data-l="k" aria-pressed="false">vmbo kader/TL</button>
              <button type="button" data-l="t" aria-pressed="false">TL</button>
              <button type="button" data-l="h" aria-pressed="false">havo/vwo</button>
            </div>
          </div>
          <p class="small" id="nivMsg" aria-live="polite"></p>
          <p class="hand">Werk van boven naar beneden. Elk onderdeel heeft Oefenen, Vrij proberen en Uitleg. Klik op de naam om te zien wat erin zit.</p>
          <ol class="path" id="path"></ol>
          <p class="small">Je voortgang blijft bewaard op dit apparaat. <button type="button" class="link" id="wis">Voortgang wissen</button> <span id="wisMsg" role="status"></span></p>
        </section>
      </main>
      <aside class="viewer-card pad" id="detail" aria-label="Gekozen onderdeel"></aside>
    </div>
  </section>

  <section id="p-vrij" role="tabpanel" aria-labelledby="tab-vrij" hidden>
    <section class="card"><h2>Vrij proberen</h2>
      <p class="intro">Bouw zelf een balans. Leg zakjes, gewichtjes en ballonnen neer. Zoek met de schuif hoeveel er in één zakje moet zitten voor evenwicht.</p>
      <div id="vrij"></div>
      <p class="small">Hier is geen score. Elk onderdeel in het leerpad heeft ook een eigen Vrij proberen, bijvoorbeeld met grafieken of inklemmen. <a href="balansmethode.html">Open de balansmethode los</a>.</p>
    </section>
  </section>

  <section id="p-uitleg" role="tabpanel" aria-labelledby="tab-uitleg" hidden>
    <section class="card"><h2>Uitleg</h2>
      <p>Hieronder staat per onderdeel de kern. De volledige uitleg met een voorbeeld stap voor stap vind je in het onderdeel zelf.</p>
      <div id="uitlijst"></div>
    </section>
  </section>

  <details class="card docent uitklap">
    <summary>Voor de docent: opbouw en niveaus</summary>
    <p>Elk onderdeel is een eigen pagina met Oefenen (opgaven met steeds minder hulp), Vrij proberen en Uitleg met een voorbeeld stap voor stap. Het laatste onderdeel zet alles door elkaar.</p>
    <p>Het niveau bepaalt welke onderdelen en delen je ziet: vmbo kader/TL, TL of havo/vwo. Het niveau en de voortgang staan alleen in deze browser.</p>
    <p><a href="info.html">Meer informatie over dit lab</a></p>
  </details>
</div>
<script>
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
var PKEY='vergelijkingen-voortgang', LKEY='vergelijkingen-niveau', LNAME={k:'vmbo kader/TL',t:'TL',h:'havo/vwo'};
function loadP(){try{return JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){return {}}}
function LVset(){try{return !!LNAME[localStorage.getItem(LKEY)]}catch(e){return false}}
function LV(){try{return localStorage.getItem(LKEY)}catch(e){return null}}
window.addEventListener('message',function(e){var d=e.data||{};$$('iframe.appframe').forEach(function(f){if(f.contentWindow===e.source&&d.lv==='h')f.style.height=Math.max(240,d.h+4)+'px'})});
</script>
<script>
var PAGES=/*META*/;
/* Het niveau wordt voor de hele site onthouden (gedeeld/niveau.js, LABSTIJL §4a). Past die keuze hier niet, dan telt de keuze in dit lab. */
var NIVS=[{id:'k',naam:'vmbo kader/TL',soort:['basis','kader','gt']},{id:'t',naam:'TL',soort:['gt']},{id:'h',naam:'havo/vwo'}];
var LKIES=LVset()?LV():null;
if(Niveau.gekozen().some(function(s){return NIVS.some(function(n){return Niveau.soorten(n).indexOf(s)>=0})})){LKIES=Niveau.start(NIVS,LKIES||(Niveau.gekozen().join()==='gt'?'t':null));try{localStorage.setItem(LKEY,LKIES)}catch(e){}}
function lv(){return LKIES||'t'}
function zichtbaar(){return PAGES.filter(function(p){return p.lv.indexOf(lv())>=0})}
function stand(p){
  var P=loadP(), parts=p.parts.filter(function(q){return !q.lv||q.lv.indexOf(lv())>=0}), done=0;
  parts.forEach(function(q){if(((P[p.id]||{})[q.id]||0)>=q.g)done++});
  return {done:done,n:parts.length,klaar:parts.length>0&&done===parts.length,begonnen:parts.some(function(q){return ((P[p.id]||{})[q.id]||0)>0})};
}
var KEUZE=null;
function tekenDetail(){
  var L=zichtbaar(), p=L.filter(function(x){return x.id===KEUZE})[0]||L.filter(function(x){return !stand(x).klaar})[0]||L[L.length-1];
  if(!p) return; KEUZE=p.id; var s=stand(p), nr=L.indexOf(p)+1;
  $('#detail').innerHTML='<h2>'+nr+'. '+esc(p.t)+'</h2><p>'+esc(p.lead)+'</p>'+
    '<p class="small">'+(s.klaar?'✓ Klaar: alle '+s.n+' delen gedaan.':s.done+' van '+s.n+' delen klaar.')+'</p>'+
    '<div class="werkvormen">'+
      '<a class="btn sec" href="'+p.f+'#vrij">Vrij proberen</a>'+
      '<a class="btn sec" href="'+p.f+'#uitleg">Uitleg</a>'+
      '<a class="btn" href="'+p.f+'#oefen">Oefenen</a>'+
    '</div>';
}
function tekenPad(){
  var L=zichtbaar(), volgende=L.filter(function(x){return !stand(x).klaar})[0];
  $$('#niv button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===LKIES)});
  $('#nivMsg').textContent=LKIES?'Je ziet de onderdelen voor '+LNAME[LKIES]+'. Je kunt dit altijd veranderen.':'Je hebt nog geen niveau gekozen. Je ziet nu de onderdelen voor TL.';
  $('#path').innerHTML=L.map(function(p,i){
    var s=stand(p);
    return '<li class="'+(s.klaar?'mastered ':'')+(p===volgende?'next':'')+'">'+
      '<span class="lvnum">'+(s.klaar?'✓':i+1)+'</span>'+
      '<div class="lvtxt"><button type="button" class="link kies" data-id="'+p.id+'" aria-pressed="'+(p.id===KEUZE)+'"><strong>'+esc(p.t)+'</strong></button><span class="small">'+esc(p.k)+'</span></div>'+
      '<div class="lvact"><a class="btn sec" href="'+p.f+'#oefen" aria-label="Start '+esc(p.t)+'">Start</a><span class="small">'+(s.klaar?'klaar':s.done+' van '+s.n+' klaar')+'</span></div></li>';
  }).join('');
  tekenDetail();
  $$('#path li').forEach(function(li){var b=$('.kies',li);b.setAttribute('aria-pressed',b.dataset.id===KEUZE)});
}
function tekenUitleg(){
  $('#uitlijst').innerHTML=zichtbaar().map(function(p,i){
    return '<section class="uitdeel"><h3><span class="num">'+(i+1)+'</span>'+esc(p.t)+'</h3><p>'+esc(p.lead)+'</p><p><a href="'+p.f+'#uitleg">Lees de uitleg en bekijk het voorbeeld</a></p></section>';
  }).join('');
}
function teken(){tekenPad();tekenUitleg()}
$('#path').onclick=function(e){var b=e.target.closest('.kies');if(!b)return;KEUZE=b.dataset.id;tekenPad();$('.kies[data-id="'+KEUZE+'"]').focus();
  if(window.matchMedia('(max-width:880px)').matches)$('#detail').scrollIntoView({block:'nearest'})};
$('#niv').onclick=function(e){var b=e.target.closest('button');if(!b)return;LKIES=b.dataset.l;Niveau.bewaar(NIVS,LKIES);try{localStorage.setItem(LKEY,LKIES)}catch(_){}KEUZE=null;teken()};
var arm=false;
$('#wis').onclick=function(){
  var m=$('#wisMsg');
  if(!arm){arm=true;this.textContent='Zeker weten? Tik nog een keer';m.textContent='';return}
  try{localStorage.removeItem(PKEY)}catch(e){} arm=false;this.textContent='Voortgang wissen';m.textContent='Gewist.';teken();
};
var GEMAAKT={};
function toonTab(t,stil){
  $$('nav.tabs [role=tab]').forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab===t)});
  ['oefen','vrij','uitleg'].forEach(function(k){$('#p-'+k).hidden=k!==t});
  if(t==='vrij'&&!GEMAAKT.vrij){GEMAAKT.vrij=true;$('#vrij').innerHTML='<iframe class="appframe" title="Vrij proberen op de balans" src="balansmethode.html#view=vrij&som=3x%2B2%3D11&xw=1&vast=1&embed=1"></iframe>'}
  if(!stil){try{history.replaceState(null,'','#'+t)}catch(e){}}
}
$$('nav.tabs [role=tab]').forEach(function(b){b.onclick=function(){toonTab(b.dataset.tab)}});
teken();
(function(){
  var h=location.hash.slice(1);
  var begonnen=PAGES.some(function(p){return stand(p).begonnen});
  toonTab(['oefen','vrij','uitleg'].indexOf(h)>=0?h:(begonnen?'oefen':'vrij'),true);
})();
</script>
</body>
</html>
