/* Interactieve fotorealistische eerste verdedigingslinie.
   Beelden zijn didactische AI-visualisaties (geen microscoopfoto's). */
(function(){
'use strict';
// Percentages volgen de labels en verbindingslijnen in het overzicht (1448 × 1086).
var items=[
 {id:'traanvocht',naam:'Traanvocht',x:25,y:21,w:24,h:9,beeld:'afweer-traanvocht.webp',tekst:'Traanvocht spoelt vuil en ziekteverwekkers van het oog. Het bevat onder andere lysozym, dat de celwand van sommige bacteriën afbreekt.'},
 {id:'neus',naam:'Slijmvliezen in de neus',x:20,y:34,w:25,h:9,beeld:'afweer-neus.webp',tekst:'Neusslijm vangt stof en ziekteverwekkers. Trilharen zitten op de cellen van het neusslijmvlies. Ze verplaatsen slijm vooral richting keel, waar je het doorslikt. Let op: ‘naar buiten’ in de afbeelding is onnauwkeurig; de hoofdroute loopt naar de keel.'},
 {id:'speeksel',naam:'Speeksel',x:84,y:31,w:22,h:9,beeld:'afweer-speeksel.webp',tekst:'Speeksel spoelt de mond schoon. Het bevat afweerstoffen, waaronder lysozym, die de groei van bepaalde bacteriën remmen.'},
 {id:'luchtwegen',naam:'Slijmvliezen in de luchtwegen',x:17,y:57,w:32,h:11,beeld:'afweer-luchtwegen.webp',tekst:'Slijm vangt stofdeeltjes en ziekteverwekkers. Trilharen zitten op de cellen aan de binnenkant van de luchtpijp en bronchiën, onder het slijm. Ze vervoeren dit slijm omhoog naar de keel, zodat je het kunt doorslikken of ophoesten. Longblaasjes hebben geen trilharen; daar ruimen vooral afweercellen deeltjes op.'},
 {id:'huid',naam:'Huid',x:86,y:60,w:17,h:9,beeld:'afweer-huid.webp',tekst:'De intacte hoornlaag (de buitenste laag van de huid) houdt veel ziekteverwekkers tegen. Huidvet, de lage pH en normale huidbacteriën helpen ook bij de bescherming. De pijlen betekenen dat indringers worden tegengehouden, niet dat ze letterlijk terugkaatsen.'},
 {id:'maagzuur',naam:'Maagzuur',x:85,y:78,w:24,h:10,beeld:'afweer-maagzuur.webp',tekst:'Maagsap is sterk zuur (meestal pH 1–3 in een lege maag). Die lage pH doodt of remt veel ziekteverwekkers die je met voedsel binnenkrijgt. Niet alle micro-organismen gaan hierdoor dood. Slijm beschermt de maagwand zelf tegen het zuur.'}
];
window.AFWEER_ZOOM={toon:function(doos){
 function plaat(bestand,alt){
  var i=document.createElement('img');i.src='afweer-beelden/'+bestand;i.alt=alt;i.width=1448;i.height=1086;i.decoding='async';
  i.addEventListener('error',function(){var s=document.createElement('p');s.className='ol-muted';s.textContent='Afbeelding nog niet beschikbaar: '+bestand;i.replaceWith(s);});
  return i;
 }
 function overzicht(focusId){
  doos.replaceChildren();
  var wrap=document.createElement('div');wrap.className='afweer-overzicht';
  wrap.appendChild(plaat('afweer-overzicht.webp','Fotorealistische persoon met aanklikpunten bij oog, neus, mond, luchtwegen, huid en maag.'));
  items.forEach(function(d){
   var b=document.createElement('button');b.type='button';b.className='afweer-punt';b.style.left=d.x+'%';b.style.top=d.y+'%';b.style.width=d.w+'%';b.style.height=d.h+'%';b.dataset.onderdeel=d.id;
   b.textContent=d.naam;
   b.setAttribute('aria-label','Zoom in op '+d.naam);b.title='Zoom in op '+d.naam;
   b.addEventListener('click',function(){detail(d);});wrap.appendChild(b);
  });
  var h=document.createElement('p');h.className='ol-muted afweer-instructie';h.textContent='Kies een label bij of onder het lichaam om van dichtbij te kijken. De lijn wijst naar het lichaamsdeel. Je kunt ook Tab en Enter of de spatiebalk gebruiken.';
  var noot=document.createElement('p');noot.className='ol-muted afweer-instructie';noot.textContent='AI-visualisatie, geen echte foto van de organen. De ligging is vereenvoudigd en niet op schaal: de longen liggen in de borstkas; de maag ligt linksboven in de buik (rechts voor de kijker), onder het middenrif.';
  doos.append(wrap,h,noot);
  if(focusId)doos.querySelector('[data-onderdeel="'+focusId+'"]').focus();
 }
 function detail(d){
  doos.replaceChildren();
  var terug=document.createElement('button');terug.type='button';terug.className='ol-btn-ghost';terug.textContent='← Terug naar lichaam';terug.addEventListener('click',function(){overzicht(d.id);});
  var h=document.createElement('h3');h.className='ol-h2';h.textContent=d.naam;
  var p=document.createElement('p');p.textContent=d.tekst;
  var caption=document.createElement('p');caption.className='ol-muted';caption.textContent='AI-visualisatie, geen echte microscoopfoto. Cellen, trilharen en ziekteverwekkers zijn vereenvoudigd en niet op schaal.';
  var afbeelding=plaat(d.beeld,'Sterk vergrote visualisatie van '+d.naam+' en de bescherming tegen ziekteverwekkers.');
  var inhoud=document.createElement('div');inhoud.className='afweer-detail';inhoud.append(h,p,afbeelding,caption);
  doos.append(terug,inhoud);h.setAttribute('tabindex','-1');h.focus();
 }
 overzicht();
 return function(){doos.replaceChildren();};
}};
})();
