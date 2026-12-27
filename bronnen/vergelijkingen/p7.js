initPage({id:'p7',
 example:{lines:[
  {hid:'p7-start',l:'2(<i>x</i> + 3) − 4',r:'5<i>x</i> − 13',note:'Staan er haakjes? Ja. Dus eerst de haakjes weg.'},
  {hid:'p7-haakjes',l:'2<i>x</i> + 6 − 4',r:'5<i>x</i> − 13',mark:{l:'<u class="hl">2(<i>x</i> + 3)</u> − 4'},note:'2 keer <i>x</i> is 2<i>x</i>, 2 keer 3 is 6.'},
  {hid:'p7-herleid',l:'2<i>x</i> + 2',r:'5<i>x</i> − 13',note:'Herleid het linkerlid: 6 − 4 = 2.'},
  {hid:'p7-over',l:'2<i>x</i> − 5<i>x</i>',r:'−13 − 2',mark:{l:'2<i>x</i> <u class="hl">+ 2</u>',r:'<u class="hl">5<i>x</i></u> − 13'},note:'Staat er een <i>x</i> aan beide kanten? Ja. Breng 5<i>x</i> naar links en 2 naar rechts.'},
  {hid:'p7-samen',l:'−3<i>x</i>',r:'−15',note:'Herleid beide kanten.'},
  {hid:'p7-deel',l:'<i>x</i>',r:'5',op:': −3',mark:{l:'<u class="hl">−3</u><i>x</i>'},note:'Deel door −3. Min gedeeld door min is plus.',fin:true}]},
 vrij:function(box){
   box.innerHTML='<p class="intro">Typ een vergelijking, ook met haakjes, en probeer getallen voor de letter. Zo controleer je een antwoord. Er is geen score.</p><div id="im"></div>';
   InvulMachine($('#im'),'2(x + 3) − 4 = 5x − 13');
 },
 parts:[mixPart(['zoek','klem','l2','verhaal2','l3','verhaal3','l4','verhaal4','over','weg','som'],8,'Sommen uit alle onderdelen door elkaar. Bedenk bij elke som eerst welke aanpak past.','Alles door elkaar')]});
