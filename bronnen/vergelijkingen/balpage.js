function balansPage(o){
  var parts=o.app.map(function(a){return {id:a[0],title:a[1],goal:3,app:a[2]+(LVL==='k'?'&kgt=1':''),intro:a[3],extra:!!a[4],lv:a[5]}});
  if(o.verhaal) parts.push({id:'verhaal',title:o.verhaalTitel||'Verhaaltjes',goal:4,lv:o.verhaalLv,intro:o.verhaalIntro||'Maak eerst de vergelijking bij het verhaal. Los hem daarna op.',make:G[o.verhaal]});
  parts.push(mixPart(o.mix));
  initPage({id:o.id,example:o.example,parts:parts,
    uitlegExtra:function(box){
      box.innerHTML='<div class="panel"><h2>Op de balans</h2><p class="intro">De balans doet het voor. Tik op Afspelen of op Volgende stap.</p><div id="demoF"></div></div>';
      frame($('#demoF'),'balansmethode.html#view=uitleg&demo='+o.demo+'&vast=1&embed=1','Balans die het voordoet');
    },
    vrij:function(box){
      box.innerHTML='<p class="intro">Bouw zelf een balans. Leg zakjes, gewichtjes en ballonnen neer. Zoek met de schuif hoeveel er in \u00e9\u00e9n zakje moet zitten voor evenwicht. Er is geen score.</p>';
      frame(box,'balansmethode.html#view=vrij&som='+encodeURIComponent(o.vrij)+'&xw=1&vast=1&embed=1','Vrij proberen op de balans');
    }});
}
