<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vergelijkingen oplossen</title>
<style>
/*CSS*/</style>
<script src="../../gedeeld/onderwijsvisie.js" defer></script>
</head>
<body>
<div class="wrap">
  <header><h1>Vergelijkingen oplossen</h1><oefenlab-visie></oefenlab-visie><p>Kies eerst je niveau. Dan zie je alleen de onderdelen die bij jou horen. Elk onderdeel heeft Oefenen, Vrij proberen en Uitleg. Je voortgang wordt op dit apparaat bewaard.</p><p><a class="navbtn" href="../../leren/index.html?lab=vergelijkingen">Zo leer je dit</a></p></header>
  <section class="panel" aria-labelledby="nivh"><h2 id="nivh">Mijn niveau</h2>
    <div class="niv" id="niv" role="group" aria-label="Niveau">
      <button type="button" data-l="k" aria-pressed="false"><b>vmbo kader/TL</b><span>kader en theoretische leerweg</span></button>
      <button type="button" data-l="t" aria-pressed="false"><b>TL</b><span>theoretische leerweg</span></button>
      <button type="button" data-l="h" aria-pressed="false"><b>havo/vwo</b><span>havo- of vwo-klas</span></button>
    </div>
    <p class="muted" id="nivMsg" aria-live="polite"></p>
  </section>
  <ol class="cards" id="cards"></ol>
  <p><a class="navbtn" href="balansmethode.html">Balansmethode los openen</a></p>
  <div class="bar"><button type="button" class="btn" id="wis">Voortgang wissen</button><span class="muted" id="wisMsg" role="status"></span></div>
</div>
<script>
var PAGES=/*META*/;
var PKEY='vergelijkingen-voortgang', LKEY='vergelijkingen-niveau', LNAME={k:'vmbo kader/TL',t:'TL',h:'havo/vwo'};
function loadP(){try{return JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){return {}}}
function getL(){try{return localStorage.getItem(LKEY)}catch(e){return null}}
var L=getL();
function draw(){
  var lv=L||'t', P=loadP(), h='', n=0;
  document.querySelectorAll('#niv button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===L)});
  document.getElementById('nivMsg').textContent=L?'Je ziet de onderdelen voor '+LNAME[L]+'. Je kunt dit altijd veranderen.':'Je hebt nog geen niveau gekozen. Je ziet nu de onderdelen voor TL.';
  PAGES.forEach(function(p){
    if(p.lv.indexOf(lv)<0) return; n++;
    var parts=p.parts.filter(function(q){return !q.lv||q.lv.indexOf(lv)>=0}), done=0;
    parts.forEach(function(q){if(((P[p.id]||{})[q.id]||0)>=q.g)done++});
    var all=parts.length&&done===parts.length;
    h+='<li><a href="'+p.f+'"><span class="nr">'+n+'</span><h2>'+p.t+(p.extra?' <span class="vd">verdieping</span>':'')+'</h2><p>'+p.k+'</p>'+
       '<div class="meter"><i style="width:'+Math.round(100*done/Math.max(1,parts.length))+'%"></i></div>'+
       '<span class="vg'+(all?' klaar':'')+'">'+(all?'✓ Klaar':done+' van '+parts.length+' onderdelen klaar')+'</span></a></li>';
  });
  document.getElementById('cards').innerHTML=h;
}
document.getElementById('niv').onclick=function(e){var b=e.target.closest('button');if(!b)return;L=b.dataset.l;try{localStorage.setItem(LKEY,L)}catch(_){}draw()};
var arm=false;
document.getElementById('wis').onclick=function(){
  var m=document.getElementById('wisMsg');
  if(!arm){arm=true;this.textContent='Zeker weten? Tik nog een keer';return}
  try{localStorage.removeItem(PKEY)}catch(e){} arm=false;this.textContent='Voortgang wissen';m.textContent='Gewist.';draw();
};
draw();
</script>
</body>
</html>
