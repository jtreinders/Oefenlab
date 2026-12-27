initPage({id:'p5',
 example:{lines:[
  {hid:'p5-start',l:'12<i>x</i> − 7',r:'5<i>x</i> + 28',note:'De <i>x</i>-termen moeten naar links, de getallen naar rechts.'},
  {hid:'p5-over',l:'12<i>x</i> − 5<i>x</i>',r:'28 + 7',mark:{l:'12<i>x</i> <u class="hl">− 7</u>',r:'<u class="hl">5<i>x</i></u> + 28'},note:'−7 gaat naar rechts en wordt + 7. 5<i>x</i> gaat naar links en wordt − 5<i>x</i>.'},
  {hid:'p5-herleid',l:'7<i>x</i>',r:'35',note:'Herleid beide kanten: 12<i>x</i> − 5<i>x</i> = 7<i>x</i> en 28 + 7 = 35.'},
  {hid:'p5-deel',l:'<i>x</i>',r:'5',op:': 7',mark:{l:'<u class="hl">7</u><i>x</i>'},note:'Deel door het getal voor de <i>x</i>.',fin:true}]},
 uitlegExtra:function(box){
   box.innerHTML='<div class="panel"><h2>Kijk hoe de termen verhuizen</h2><div id="moveAnim"></div></div>';
   var tb;
   Script($('#moveAnim'),{setup:function(st){st.innerHTML='<div class="tbw"></div><p class="tb-res math"></p>';tb=TermBoard($('.tbw',st),{slow:true});tb.set({L:[T(12,true),T(-7,false)],R:[T(5,true),T(28,false)]})},
    steps:[{hid:'p5v-start',t:'Dit is de vergelijking. De <i>x</i>-termen moeten naar links, de getallen naar rechts.'},
     {hid:'p5v-getal',t:'−7 gaat naar rechts. Kijk naar het teken: aan de andere kant wordt het + 7.',run:function(){tb.move(tb.find(function(t){return !t.x&&t.c.n===-7}))}},
     {hid:'p5v-x',t:'5<i>x</i> gaat naar links. Kijk naar het teken: aan de andere kant wordt het − 5<i>x</i>.',run:function(){tb.move(tb.find(function(t,s){return t.x&&s==='R'}))}},
     {hid:'p5v-herleid',t:'Herleid: 12<i>x</i> − 5<i>x</i> = 7<i>x</i> en 28 + 7 = 35.',run:function(){tb.combine()}},
     {hid:'p5v-deel',t:'Deel door 7. De oplossing is <i>x</i> = 5.',run:function(st){$('.tb-res',st).innerHTML='<i>x</i> = 5'}}],delay:5600});
 },
 vrij:function(box){
   box.innerHTML='<p class="intro">Typ een vergelijking en tik op een term. Hij verhuist naar de andere kant en zijn teken verandert. Er is geen score.</p>'+
     '<div class="row"><input id="tbEq" type="text" autocomplete="off" spellcheck="false" aria-label="Vergelijking" value="12x − 7 = 5x + 28"><button type="button" class="btn" id="tbSet">Zet neer</button></div>'+
     '<div id="tbB"></div><div class="bar"><button type="button" class="btn" id="tbComb">Herleid</button><button type="button" class="btn" id="tbReset">Opnieuw</button></div><p id="tbMsg" class="msg info" aria-live="polite" hidden></p>';
   function msg(t){var m=$('#tbMsg');m.hidden=!t;m.innerHTML=t||''}
   var tb=TermBoard($('#tbB'),{click:true,onChange:function(b){msg(b.sorted()?'Alle <i>x</i>-termen staan links en alle getallen rechts. Tik op Herleid.':'')}});
   function set(){var p=$('#tbEq').value.split('='), L=p.length===2&&parseTerms(p[0]), R=p.length===2&&parseTerms(p[1]);
     if(!L||!R){msg('Deze vergelijking kan ik niet lezen. Gebruik alleen x, getallen, + en −, zonder haakjes.');return}
     tb.set({L:L,R:R});msg('')}
   $('#tbSet').onclick=set; $('#tbReset').onclick=set; $('#tbEq').addEventListener('keydown',function(e){if(e.key==='Enter')set()});
   $('#tbComb').onclick=function(){tb.combine();var s=tb.state();
     if(s.L.length===1&&s.R.length===1&&s.L[0].x&&!s.R[0].x) msg('Deel door het getal voor de <i>x</i>: <i>x</i> = '+niceH(div(s.R[0].c,s.L[0].c))+'.');
     else if(!tb.sorted()) msg('Breng eerst alle <i>x</i>-termen naar links en alle getallen naar rechts.');};
   set();
 },
 parts:[
  {id:'teken',title:'Welk teken?',goal:5,intro:'Je brengt één term naar de andere kant. Kies de regel die klopt.',make:G.teken},
  {id:'over',title:'Overbrengen en oplossen',goal:4,intro:'Los de vergelijking op in drie stappen: overbrengen, herleiden, delen.',make:function(){return G.over()}},
  {id:'breuk',title:'Met een breuk als antwoord',goal:3,extra:true,intro:'Het antwoord komt niet mooi uit. Laat de breuk staan, vereenvoudig hem en haal de helen eruit. Typ een breuk als 7/3 of 2 1/3.',make:G.breuk},
  mixPart(['l3','l4','over','teken','verhaal4'])]});
