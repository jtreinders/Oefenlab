function stepper(id,label,val){return '<div class="stp"><span class="stp-l">'+label+'</span><button type="button" class="btn" data-s="'+id+'" data-d="-1" aria-label="'+label+' kleiner">−</button><output id="'+id+'">'+val+'</output><button type="button" class="btn" data-s="'+id+'" data-d="1" aria-label="'+label+' groter">+</button></div>'}
initPage({id:'p6',
 example:{lines:[
  {hid:'p6-start',l:'3(2<i>x</i> − 4) + 5',r:'2<i>x</i> + 13',note:'Er staan haakjes. Die werk je eerst weg.'},
  {hid:'p6-haakjes',l:'6<i>x</i> − 12 + 5',r:'2<i>x</i> + 13',mark:{l:'<u class="hl">3(2<i>x</i> − 4)</u> + 5'},note:'3 keer 2<i>x</i> is 6<i>x</i>. 3 keer −4 is −12.'},
  {hid:'p6-herleid',l:'6<i>x</i> − 7',r:'2<i>x</i> + 13',mark:{l:'6<i>x</i> <u class="hl">− 12 + 5</u>'},note:'Herleid het linkerlid: −12 + 5 = −7.'},
  {hid:'p6-over',l:'6<i>x</i> − 2<i>x</i>',r:'13 + 7',mark:{l:'6<i>x</i> <u class="hl">− 7</u>',r:'<u class="hl">2<i>x</i></u> + 13'},note:'Breng 2<i>x</i> naar links en −7 naar rechts. Het teken verandert.'},
  {hid:'p6-samen',l:'4<i>x</i>',r:'20',note:'Herleid beide kanten.'},
  {hid:'p6-deel',l:'<i>x</i>',r:'5',op:': 4',mark:{l:'<u class="hl">4</u><i>x</i>'},note:'Deel door het getal voor de <i>x</i>.',fin:true}]},
 uitlegExtra:function(box){
   var ex=[[3,2,4],[-2,3,-4],[-1,3,-3]], cur=0;
   box.innerHTML='<div class="panel"><h2>Haakjes wegwerken, geanimeerd</h2><p class="intro">Het getal voor de haakjes gaat keer elke term binnen de haakjes.</p><div class="dpick" id="hkPick"></div><div id="hkA"></div><div class="bar"><button type="button" class="btn primary" id="hkPlay">Speel nog een keer af</button></div></div>';
   var H=HaakAnim($('#hkA'));
   function drawPick(){$('#hkPick').innerHTML=ex.map(function(e,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===cur)+'" class="math">'+hk(e[0],e[1],e[2])+'</button>'}).join('')}
   $('#hkPick').onclick=function(e){var b=e.target.closest('button');if(!b)return;cur=+b.dataset.i;drawPick();H.show.apply(null,ex[cur])};
   $('#hkPlay').onclick=function(){H.play()};
   drawPick(); H.show.apply(null,ex[0]);
 },
 vrij:function(box){
   var v={k:-2,a:3,b:-4};
   box.innerHTML='<p class="intro">Kies zelf de getallen en kijk hoe de haakjes verdwijnen. Er is geen score.</p><div class="stps">'+stepper('sk','Getal voor de haakjes',v.k)+stepper('sa','Getal voor de x',v.a)+stepper('sb','Los getal',v.b)+'</div><div id="hkV"></div>';
   var H=HaakAnim($('#hkV'));
   box.addEventListener('click',function(e){var b=e.target.closest('button[data-s]');if(!b)return;var d=+b.dataset.d,s=b.dataset.s;
     if(s==='sk'){v.k+=d;if(v.k===0)v.k+=d;v.k=Math.max(-6,Math.min(6,v.k))}
     if(s==='sa'){v.a=Math.max(1,Math.min(9,v.a+d))}
     if(s==='sb'){v.b+=d;if(v.b===0)v.b+=d;v.b=Math.max(-9,Math.min(9,v.b))}
     $('#sk').textContent=N(v.k);$('#sa').textContent=v.a;$('#sb').textContent=N(v.b);H.show(v.k,v.a,v.b)});
   $('#sk').textContent=N(v.k);$('#sb').textContent=N(v.b);
   H.show(v.k,v.a,v.b);
 },
 parts:[
  {id:'weg',title:'Haakjes wegwerken',goal:5,intro:'Schrijf zonder haakjes. Vermenigvuldig het getal voor de haakjes met elke term erin.',make:G.weg},
  {id:'som',title:'De hele som',goal:3,intro:'Los de vergelijking op met het stappenplan.',make:function(){return G.som()}},
  {id:'min',title:'Haakjes aan beide kanten',goal:3,intro:'Met haakjes links en rechts, en soms een min voor de haakjes. Het antwoord kan een kommagetal zijn.',make:G.min},
  mixPart(['l4','verhaal4','weg','som'])]});
