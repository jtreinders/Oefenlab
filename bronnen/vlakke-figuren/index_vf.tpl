<!DOCTYPE html>
<html lang="nl">
<head>
<script src="../../gedeeld/niveau.js"></script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vlakke figuren – namen, hoeken en tekenen | Oefenlab</title>
<meta name="description" content="Leer de namen van vlakke figuren, reken met hoeken en teken driehoeken en vierhoeken. Met een leerpad, vrij proberen en uitleg.">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<link rel="stylesheet" href="../../gedeeld/lab.css">
<style>
/*CSS*/</style>
  <link rel="canonical" href="https://jtreinders.nl/wiskunde/vlakke-figuren/index.html">
<script src="../../gedeeld/onderwijsvisie.js" defer></script>
</head>
<body data-vak="wiskunde">
<div class="wrap">
  <header class="top">
    <div style="min-width:0"><h1 class="logo">Vlakke figuren <small>namen, hoeken en tekenen</small></h1><oefenlab-visie></oefenlab-visie></div>
    <nav class="tabs" role="tablist" aria-label="Werkvorm">
      <button type="button" role="tab" id="tab-vrij" data-tab="vrij" aria-controls="p-vrij" aria-selected="false">Vrij proberen</button>
      <button type="button" role="tab" id="tab-uitleg" data-tab="uitleg" aria-controls="p-uitleg" aria-selected="false">Uitleg</button>
      <button type="button" role="tab" id="tab-oefen" data-tab="oefen" aria-controls="p-oefen" aria-selected="false">Oefenen</button>
    </nav>
    <a class="leren-link" href="../../leren/index.html?lab=vlakke-figuren">Zo leer je dit</a>
  </header>

  <section id="p-oefen" role="tabpanel" aria-labelledby="tab-oefen" hidden>
    <div class="layout">
      <main class="left">
        <section class="card"><h2>Leerpad</h2>
          <div class="niv-keuze"><span class="small" id="niv-lbl">Niveau</span>
            <div class="seg" id="niv" role="group" aria-labelledby="niv-lbl">
              <button type="button" data-l="k" aria-pressed="false">vmbo kader/TL</button>
              <button type="button" data-l="t" aria-pressed="false">TL</button>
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
      <div id="vrij"></div>
      <p class="small">Hier is geen score. Elk onderdeel in het leerpad heeft ook een eigen Vrij proberen, bijvoorbeeld tekenen met de koershoekmeter en de passer.</p>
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
    <p>Dit lab heeft acht onderdelen. Elk onderdeel is een eigen pagina met Oefenen (opgaven met steeds minder hulp), Vrij proberen en Uitleg met een voorbeeld stap voor stap. Het laatste onderdeel zet alles door elkaar.</p>
    <p>Bij vmbo kader/TL vallen de bijzondere lijnen en de opgaven <i>Kan het?</i> weg. TL krijgt alles. <i>Hoeken bij lijnen</i> is er voor beide niveaus: overstaande hoeken, de gestrekte hoek, F- en Z-hoeken en opgaven waarin de regels gecombineerd worden met de hoekensom. Het niveau en de voortgang staan alleen in deze browser.</p>
    <p><a href="info.html">Meer informatie over dit lab</a></p>
  </details>
</div>
<script src="../koershoekmeter-instrument.js"></script>
<script>
/*LIB*/
</script>
<script>
var PAGES=/*META*/;
/* Het niveau wordt voor de hele site onthouden (gedeeld/niveau.js, LABSTIJL §4a). Past die keuze hier niet, dan telt de keuze in dit lab. */
var NIVS=[{id:'k',naam:'vmbo kader/TL',soort:['basis','kader','gt']},{id:'t',naam:'TL',soort:['gt']}];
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
  if(t==='vrij'&&!GEMAAKT.vrij){GEMAAKT.vrij=true;Speelveld($('#vrij'),{n:[3,4,5,6],diag:true,angles:true})}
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
<script src="../../gedeeld/meer-oefenen.js" data-na=".layout" defer></script>
<script src="../../terug.js" defer></script>
</body>
</html>
