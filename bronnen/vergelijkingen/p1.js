initPage({id:'p1',
 example:{lines:[
  {hid:'p1-verhaal',l:'15<i>u</i> + 20',r:'80',note:'Een scooter huren kost 15 euro per uur plus 20 euro vast. Je betaalt 80 euro. Hoeveel uur is dat?'},
  {hid:'p1-bedek',l:'<span class="vak"></span> + 20',r:'80',note:'Bedek 15<i>u</i>. Welk getal plus 20 is 80? Dat is 60.'},
  {hid:'p1-keer',l:'15<i>u</i>',r:'60',note:'Onder het vakje stond 15<i>u</i>. Welk getal keer 15 is 60?'},
  {hid:'p1-oplossing',l:'<i>u</i>',r:'4',note:'De oplossing is <i>u</i> = 4. Je kunt de scooter 4 uur huren.',fin:true},
  {hid:'p1-controle',l:'15 · 4 + 20',r:'80',note:'Controleer: vul 4 in. Links komt er 80 uit. Het klopt.'}]},
 vrij:function(box){
   box.innerHTML='<p class="intro">Typ een vergelijking en probeer getallen voor de letter. Je ziet meteen wat er links en rechts uitkomt. Er is geen score.</p><div id="im"></div>';
   InvulMachine($('#im'),'15u + 20 = 80');
 },
 parts:[
  {id:'klopt',title:'Klopt het?',goal:4,intro:'Vul het getal in voor de letter en kijk of links en rechts hetzelfde uitkomt.',make:G.klopt},
  {id:'bedek',title:'Bedekken',goal:4,intro:'Bedek het stuk met de letter en bedenk welk getal daar moet staan.',make:G.bedek},
  {id:'zoek',title:'Zoek de oplossing',goal:5,intro:'Schrijf de oplossing op. Controleer in je hoofd door in te vullen.',make:G.zoek}]});
