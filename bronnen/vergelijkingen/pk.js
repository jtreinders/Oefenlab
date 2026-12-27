function klemDemo(box){
  var rows=[[20,'102,5','te veel'],[15,'78,5','te weinig'],[18,'92,9','te veel'],[17,'88,1','klopt']];
  function lineH(n){
    var W=520,x0=10,x1=25,h='<svg class="klemlijn" viewBox="0 0 '+W+' 86" aria-hidden="true"><line x1="20" y1="44" x2="'+(W-20)+'" y2="44" class="kl-as"/>';
    function X(v){return 20+(v-x0)/(x1-x0)*(W-40)}
    for(var v=x0;v<=x1;v++) h+='<line x1="'+X(v)+'" y1="38" x2="'+X(v)+'" y2="50" class="kl-t"/>'+(v%5===0?'<text x="'+X(v)+'" y="72" class="kl-n">'+v+'</text>':'');
    var lo=null,hi=null;
    for(var i=0;i<n;i++){var r=rows[i]; if(r[2]==='te weinig')lo=r[0]; if(r[2]==='te veel')hi=hi===null?r[0]:Math.min(hi,r[0])}
    if(lo!==null&&hi!==null) h+='<rect x="'+X(lo)+'" y="34" width="'+(X(hi)-X(lo))+'" height="20" class="kl-iv"/>';
    for(i=0;i<n;i++){var c=rows[i][2]==='klopt'?'ok':rows[i][2]==='te veel'?'hoog':'laag';h+='<circle cx="'+X(rows[i][0])+'" cy="44" r="8" class="kl-d '+c+(i===n-1?' nieuw':'')+'"/><text x="'+X(rows[i][0])+'" y="24" class="kl-l">'+rows[i][0]+'</text>'}
    return h+'</svg>';
  }
  function tbl(n){var h='<table class="tbl klem"><tr><th><i>t</i></th><th>6,50 + 4,80<i>t</i></th><th></th></tr>';
    for(var i=0;i<n;i++)h+='<tr class="'+rows[i][2].replace(' ','')+(i===n-1?' nieuw':'')+'"><td>'+rows[i][0]+'</td><td>'+rows[i][1]+'</td><td>'+(rows[i][2]==='klopt'?'✓ klopt':rows[i][2])+'</td></tr>';
    return h+'</table>'}
  function show(st,n){$('.kd-t',st).innerHTML=tbl(n);$('.kd-l',st).innerHTML=lineH(n)}
  Script(box,{delay:4200,setup:function(st){st.innerHTML='<p class="math kd-eq">6,50 + 4,80<i>t</i> = 88,10</p><div class="kd"><div class="kd-t"></div><div class="kd-l"></div></div>';show(st,0)},
   steps:[{hid:'pk-vraag',t:'Dave verdient 6,50 + 4,80<i>t</i> euro. Hij krijgt € 88,10. Welk getal moet je voor <i>t</i> invullen?'},
    {hid:'pk-20',t:'Probeer <i>t</i> = 20. Er komt 102,5 uit. Dat is te veel, dus <i>t</i> is kleiner dan 20.',run:function(st){show(st,1)}},
    {hid:'pk-15',t:'Probeer <i>t</i> = 15. Er komt 78,5 uit. Dat is te weinig. De oplossing ligt dus tussen 15 en 20: je hebt hem ingeklemd.',run:function(st){show(st,2)}},
    {hid:'pk-18',t:'Probeer <i>t</i> = 18. Te veel. De oplossing ligt nu tussen 15 en 18.',run:function(st){show(st,3)}},
    {hid:'pk-17',t:'Probeer <i>t</i> = 17. Er komt 88,1 uit. Dat klopt! Dave heeft 17 uur gewerkt.',run:function(st){show(st,4)}}]});
}
initPage({id:'pk',
 player:klemDemo,
 uitlegExtra:function(box){
   box.innerHTML='<div class="panel"><h2>Van verhaal naar vergelijking</h2><div id="vbV"></div></div>';
   Player($('#vbV'),{lines:[
    {hid:'pkv-formule',l:'inkomsten (€)',r:'6,50 + 4,80<i>t</i>',note:'Dave berekent zijn inkomsten met deze formule. Hierin is <i>t</i> de tijd in uren.'},
    {hid:'pkv-invullen',l:'88,10',r:'6,50 + 4,80<i>t</i>',mark:{l:'<u class="hl">inkomsten (€)</u>'},note:'Dave verdient € 88,10. Vervang inkomsten (€) door 88,10. Nu heb je een vergelijking.'},
    {hid:'pkv-omdraaien',l:'6,50 + 4,80<i>t</i>',r:'88,10',note:'Draai de vergelijking om, zodat 88,10 achteraan staat. Dat mag altijd.',fin:true}]});
 },
 vrij:function(box){
   box.innerHTML='<p class="intro">Typ een vergelijking en probeer getallen. Met de knoppen ga je 1 omhoog of omlaag. Er is geen score.</p><div id="im"></div>';
   InvulMachine($('#im'),'6,50 + 4,80t = 88,10');
 },
 parts:[
  {id:'verg',title:'Welke vergelijking?',goal:4,intro:'Lees het verhaal. Vervang de grootheid in de formule door het getal.',make:G.klemverg},
  {id:'klem',title:'Inklemmen',goal:3,intro:'Maak de vergelijking en klem de oplossing in. De tabel houdt je pogingen bij.',make:G.klem},
  {id:'proces',title:'Stap voor stap inklemmen',goal:3,intro:'Beoordeel elke uitkomst. Zoek twee grenzen en maak het interval minstens twee keer kleiner. Een juiste gok alleen rondt deze procesoefening niet af.',make:G.klemProces},
  {id:'graf',title:'Schatten met een grafiek',goal:3,intro:'Schat eerst met de grafiek. Begin met inklemmen bij je schatting.',make:G.klemgraf},
  {id:'kaal',title:'Vergelijkingen',goal:3,intro:'Los op met inklemmen.',make:G.klemkaal},
  mixPart(['zoek','bedek','klem','klemkaal'])]});
