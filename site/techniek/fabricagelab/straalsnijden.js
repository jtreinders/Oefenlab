import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {c, chart, lijn, metLabels, r, text, werkvloer} from '../productietechniek/beeld.js';

import {snijzone, waterpomp} from './snijcomponenten.js';

const padLengte = 240; // mm, recht proefspoor
const laserSnijden = 'Lasersnijden', waterSnijden = 'Waterstraalsnijden', laserGraveren = 'Lasergraveren';

export function snijmodel(p,t){
  const water = p.proces===waterSnijden;
  const zuurstof = p.proces==='Snijbranden';
  const plasma = p.proces==='Plasmasnijden';
  const graveer = p.proces===laserGraveren;
  const rendement = p.toestand==='Nozzle uit lijn' ? 0.53 : 1;
  const energiePerLengte = p.vermogen* rendement / p.voeding;
  const materiaal = p.materiaal==='Staal' ? (water?1:1.16) : (water?0.68:1);
  // Genormaliseerde afnamemodellen. Waterstraal verliest snijvermogen met diepte.
  const diepte = zuurstof && p.materiaal!=='Staal' ? 0 : graveer ? Math.min(0.7,0.12*energiePerLengte/materiaal) :
    water ? 6.4*Math.sqrt(energiePerLengte/materiaal)*(p.abrasief==='Zonder abrasief'?.42:1) :
    (plasma?4.7:zuurstof?6.2:5.2)*energiePerLengte/materiaal;
  const capaciteit = diepte/p.dikte;
  const door = !graveer && capaciteit>=1;
  const duur = padLengte / p.voeding;
  const klok = t%(duur+2);
  const actief = klok<duur;
  const fase = Math.min(1, Math.max(0,klok-(zuurstof?1.1:0))/(duur-(zuurstof?1.1:0)));
  return {water,graveer,door,diepte,capaciteit,fase,duur,energiePerLengte,actief, voorwarmt:zuurstof&&klok<1.1,
    warmte:water?0:Math.min(3,energiePerLengte)*(graveer?0.35:1),
    kerf:water?0.8+(p.toestand==='Nozzle uit lijn'?0.45:0):0.20+0.12*energiePerLengte};
}

function snijbeeld(p,s,t,v){
  if(v.overlay==='Snijvenster'){
    const punten=Array.from({length:51},(_,i)=>{
      const voeding = 10+i;
      return [voeding,snijmodel({...p,voeding},0).diepte];
    });
    return chart('Voeding (mm/s)','Modeldiepte (mm)',[
      {name:'Modeldiepte',color:'#af471e',points:punten},
      {name:'Plaatdikte',color:'#17668c',points:[[10,p.dikte],[60,p.dikte]]}
    ],[p.voeding,s.diepte],{x:60});
  }
  if(v.overlay==='Hogedrukpomp')return waterpomp(t,v);
  if(v.overlay==='Snijmondstuk'||v.overlay==='Snijzone vergroot')return snijzone(p,s,t,v,310,201,10+4*p.dikte,true);
  const x = 130+365*s.fase;
  const kleur = s.water?'#197993':'#b84717';
  const snedeKleur = s.door?'#f0f7fb':kleur;
  const plaatY = 201, plaatH = 10+4*p.dikte;
  if(v.overlay==='Bovenaanzicht') {
    return werkvloer()+r(90,95,450,190,'url(#staal)',8)+
      lijn(`M130 190H${x}`,snedeKleur,3+s.kerf*4)+
      lijn(`M${x} 190H495`,'#334d66',1)+c(x,190,13,'url(#gietwerk)')+c(x,190,5,kleur)+
      metLabels([['Bewegende snijkop',360,75,x,174],['Bewerkt spoor',124,314,(x+130)/2,190]])+
      text(s.door?'Doorlopende snijspleet':s.graveer?'Gegraveerd oppervlak':'Groef zonder doorgaande snede',320,342);
  }
  return snijzone(p,s,t,v,x,plaatY,plaatH);
}

export const straalmodule = les({
  id:'straalsnijden',title:'Laser en waterstraal',
  summary:'Volg de snijkop en vergelijk een laser, een abrasieve waterstraal en lasergraveren.',
  overlays:['Doorsnede','Bovenaanzicht','Snijvenster'],
  overlayOptions:p=>p.proces===waterSnijden?['Doorsnede','Hogedrukpomp','Snijmondstuk','Bovenaanzicht','Snijvenster']:['Doorsnede','Snijzone vergroot','Bovenaanzicht','Snijvenster'],
  inputs:[choice('proces','Proces',[laserSnijden,waterSnijden,laserGraveren]),choice('materiaal','Plaatmateriaal',['Staal','Aluminium']),
    choice('abrasief','Bij waterstraal',['Met abrasief','Zonder abrasief']),range('dikte','Plaatdikte','mm',6,1,16),range('voeding','Voeding van de kop','mm/s',30,10,60),
    range('vermogen','Bronsterkte','rel. eenheden',65,15,100,5),choice('toestand','Toestand',['Goed uitgelijnd','Nozzle uit lijn'])],
  model:snijmodel,draw:snijbeeld,speed:()=>2,
  metrics:s=>[metric('Relatieve energie per lengte',s.energiePerLengte,'',2),metric('Modeldiepte',s.diepte,'mm',2),
    metric('Spoorbreedte in model',s.kerf,'mm',2),metric('Warmtezone (index)',s.warmte,'',2),
    metric('Resultaat',s.graveer?'Oppervlak gegraveerd':s.door?'Doorgaande snede':'Onvolledige snede')],
  stapIds:['laser-snijden','straal-pomp','straal-mondstuk','snij-vergelijken','laser-graveren','straal-onderzoek'],
  steps:[
    ['Lasersnijden','Een lens bundelt licht. De plaat warmt plaatselijk op. Hulpgas voert materiaal uit de spleet af. De snijkop volgt de ingestelde lijn.',3],
    ['Hogedrukpomp','De kruk verplaatst de plunjer. Bij het vergroten van de kamer opent de inlaatklep. Bij verkleinen opent de persklep. In een echte installatie kunnen meerdere plunjers of een drukbuffer de pulsaties dempen.',1.8,'Hogedrukpomp',{proces:waterSnijden}],
    ['Waterstraalmondstuk','Het orifice is de nauwe opening die water versnelt. In de mengkamer voert de snelle straal korrels mee. De korrels eroderen het materiaal. De opvangbak vangt water, abrasief en verwijderd materiaal op.',3,'Snijmondstuk',{proces:waterSnijden}],
    ['Vergelijk vier snijprincipes','De laser gebruikt gefocusseerd licht. Plasma gebruikt een elektrische boog en heet gas. Bij snijbranden oxideert staal in zuurstof. Bij mechanisch knippen schuiven twee messen de plaat af. Bekijk <a href="#snijbranden/vrij">snijbranden</a>, <a href="#plasma/vrij">plasma</a> of <a href="#plaatbewerking/vrij">plaatbewerking</a>.',3,'Snijzone vergroot',{proces:laserSnijden}],
    ['Graveren','De laser verandert een dunne oppervlaktelaag. Een gravure blijft bewust boven de onderkant van de plaat.',3,'Doorsnede',{proces:laserGraveren}],
    ['Onderzoek een onvolledige snede','Kies een dikke plaat en verhoog de voeding. Zoek het snijpunt tussen diepte en plaatdikte. Zet daarna de nozzle uit lijn en vergelijk.',3,'Snijvenster',{dikte:12}],
  ],
},`
Welk proces gebruikt abrasieve korrels?|Waterstraalsnijden|Lasergraveren|Lasersnijden|De korrels bewegen mee met het water en nemen materiaal weg.
Wat beweegt over de plaat?|De snijkop|De opvangbak|Het steunrooster|De machine verplaatst de kop langs het proefspoor.
Waar blijft een lasergravure?|Aan het oppervlak|Alleen aan de onderkant|In de hele plaatdikte|Bij graveren blijft materiaal onder het spoor aanwezig.
Wat doet een hogere voeding bij gelijke bronsterkte?|De energie per lengte daalt|De energie per lengte stijgt|De energie per lengte blijft gelijk|De kop blijft korter boven elke millimeter.
Wanneer zie je een doorgaande snede?|Als de snijdiepte ten minste gelijk is aan de plaatdikte|Zodra de kop beweegt|Zodra de bovenkant een spoor heeft|De snede moet de onderkant van de plaat bereiken.
Wat merk je in het model van een slecht uitgelijnde nozzle?|De effectieve bronsterkte daalt|De voeding verdubbelt|De plaat wordt dunner|Er komt minder effectieve energie in het gewenste spoor terecht.
Bereken de relatieve energie per mm bij bronsterkte 60, goede uitlijning en voeding 30 mm/s.|#2|rel. eenheden per mm|0.02|Deel bronsterkte door voeding.
Waarom kun je met een waterstraal ook materiaal snijden dat slecht tegen warmte kan?|De korrels nemen materiaal weg zonder het te smelten|Het water maakt de plaat eerst dunner|De snijkop raakt de plaat aan|Abrasief waterstraalsnijden werkt mechanisch. De plaat wordt daarbij nauwelijks warm.
Wanneer opent de persklep in de pompproef?|Als de plunjer het kamervolume verkleint|Tijdens het vullen van de kamer|Als de straal de plaat raakt|Op de persslag sluit de inlaat en levert de pomp water aan de persleiding.
Waar mengt abrasief met water?|In de mengkamer na het orifice|In de pompkamer|Vóór beide terugslagkleppen|De snelle waterstraal zuigt de korrels pas in de snijkop mee.
Welke verandering maakt de lens zichtbaar?|Een brede bundel convergeert bij de focus|Het snijgas wordt elektrisch geladen|De straal verandert in water|De optiek concentreert de lichtenergie plaatselijk op het snijfront.
Welk proces gebruikt voor het verwijderen van staal een oxidatiereactie als hoofdmechanisme?|Snijbranden|Mechanisch knippen|Abrasief waterstraalsnijden|Bij snijbranden verbrandt het voorverwarmde staal in de snijzuurstof. De straal voert de oxiden weg.
Waarom wijkt een echt snijvenster af van dit model?|Absorptie, materiaalgegevens en stroming zijn vereenvoudigd|De plaatdikte speelt geen rol|Zowel water als laser snijdt door poederstolling|Gebruik de curve om invloeden te vergelijken. De schaal voorspelt geen echte machine-instelling.
`);

function thermisch(id,proces,summary,steps,vragen) {
  return les({
    id,title:proces,summary,overlays:['Doorsnede','Snijzone vergroot','Bovenaanzicht'],
    inputs:[choice('materiaal','Plaatmateriaal',['Staal','Aluminium']),
      range('dikte','Plaatdikte in model','mm',8,2,16),range('voeding','Voeding van de kop in model','mm/s',30,10,60),
      range('vermogen','Relatieve bronsterkte','%',65,15,100,5)],
    model:(p,t)=>snijmodel({...p,proces},t),
    draw:(p,s,t,v)=>snijbeeld({...p,proces},s,t,v),
    metrics:s=>[metric('Fase',s.voorwarmt?'Voorverwarmen':!s.actief?'Snede bekijken':s.diepte===0?'Geen oxidatiesnede':'Snijden'),
      ...(proces==='Plasmasnijden'?[metric('Relatieve energie per lengte',s.energiePerLengte,'',2)]:[]),
      metric('Modeldiepte',s.diepte,'mm',1),metric('Resultaat',s.voorwarmt?'Nog geen snede':s.diepte===0?'Geen snede in dit voorbeeld':s.door?'Doorgaand':'Onvolledig')],
    steps
  },vragen);
}

export const snijbrander=thermisch('snijbranden','Snijbranden',
  'Volg de voorverwarming, het oxidatiefront en de afvoer van oxiden.',[
    ['Voorverwarmen','De buitenste vlamzones geven warmte af aan het staal. In de beginfase ontstaat nog geen doorgaande snede.',.6,'Snijzone vergroot'],
    ['Oxidatiefront','Snijzuurstof reageert met het hete staal. Die reactie levert warmte en vormt ijzeroxiden. De zuurstofstraal drijft reactieproducten uit de snede.',3,'Snijzone vergroot'],
    ['Materiaalkeuze','Bij aluminium beschermt een hardnekkige oxidelaag het onderliggende materiaal. Dit model toont voor aluminium geen snede met dit principe.',3,'Doorsnede',{materiaal:'Aluminium'}],
    ['Toepassing','Snijbranden past bij geschikte staalsoorten, ook bij dikke delen. De proef gaat over het werkingsprincipe van vlam, straal en oxidatie. In de werkplaats zijn vuur, gas en hete oxiden veiligheidsrisico’s.',5]
  ],`
Waarom staan er vlammen naast de zuurstofstraal?|Om het staal voor te verwarmen|Om het staal actief te koelen|Om water met abrasief te mengen|De voorverwarming brengt de rand in een toestand waarin snelle oxidatie mogelijk wordt.
Wat voert de straal onder uit een doorgaande snede?|Oxiden en heet materiaal|Alleen koud water|Een gestolde lasrups|De snijzuurstof drijft de vloeibare reactieproducten uit het snijfront.
Welk getoond materiaal past bij de oxidatieproef?|Staal|Aluminium|Glas|Geschikte staalsoorten reageren met zuurstof op een manier die de snede onderhoudt.
Hoe verschilt dit proces van een eenvoudige smeltsnede?|Oxidatie levert ook warmte en reactieproducten|Het werkt alleen met slijpkorrels|De kern blijft een vaste pen|Zuurstof reageert met ijzer. Deze chemische stap is essentieel voor de snede.
Waarom kan aluminium hier niet op dezelfde manier worden gesneden?|De oxidehuid gedraagt zich anders dan ijzeroxide|Aluminium wordt ferromagnetisch|De kop kan geen aluminium zien|Een taaie oxidelaag met een hoog smeltpunt belemmert het gewone snijbrandprincipe.
Wat doet een hogere voeding bij gelijke modelbronsterkte?|De modeldiepte daalt|De modeldiepte stijgt|Het materiaal verandert|De kop levert minder effectieve energie per lengte.
Waarom voorspelt de modeldiepte geen praktijkinstelling?|Oxidechemie en warmteverlies zijn vereenvoudigd|De modeldiepte meet echte oxiden|Alle staalsoorten reageren gelijk|De curve visualiseert een trend. Werkelijke oxidatie hangt ook van samenstelling en warmteverlies af.
Welke energiestromen werken samen in een stabiel oxidatiefront?|Vlamwarmte en reactiewarmte|Geluidspuls en mechanische trek|Alleen licht in een focuslens|Voorverwarming start het proces en oxidatie levert warmte zolang de reactie doorgaat.
`);

export const plasma=thermisch('plasma','Plasmasnijden',
  'Volg gas langs de elektrode en kijk hoe de plasmaboog een smeltsnede maakt.',[
    ['De elektrode en het gas','Gas loopt langs de elektrode en komt samen in de smalle mondstukopening. Een elektrische boog ioniseert het gas.',2,'Snijzone vergroot'],
    ['Een geconcentreerde boog','De vernauwing concentreert de hete plasmastroom. De elektrische verbinding loopt via de boog naar het werkstuk.',3,'Snijzone vergroot'],
    ['Afvoer uit de snede','Het hete plasma smelt metaal aan het snijfront. De snelle gasstroom verdrijft het vloeibare materiaal naar onderen bij een doorgaande snede.',4],
    ['Toepassing en veiligheid','Plasma kan elektrisch geleidende materialen snijden, waaronder staal en aluminium. Hitte, elektriciteit, straling en lasrook vragen maatregelen in de werkplaats.',5]
  ],`
Waar loopt het gas doorheen?|Door de vrije ruimten langs de elektrode en de nozzle|Door het massieve elektrodemetaal|Door het werkstuk voordat de straal het raakt|De getekende kanalen leiden het gas naar de vernauwing.
Wat verwarmt het snijfront sterk?|De plasmaboog|Een draaiende pen|Koude ontwikkelaar|De boog zet elektrische energie om in warmte in het snijgebied.
Waar gaat de smelt heen bij een doorgaande snede?|Door de snijspleet naar beneden|Terug naar de elektrodekern|In een gestolde lasrups bovenop|De snelle straal voert vloeibaar materiaal uit de spleet af.
Welke functie heeft het vernauwde mondstuk?|De hete stroom concentreren|Het staal voorverwarmen met twee vlammen|Abrasief mengen met water|De opening houdt de plasmastroom smal bij het snijfront.
Waarom moet het werkstuk bij deze boogvariant geleiden?|Het vormt een deel van de elektrische kring|De snede berust volledig op ijzeroxidatie|Het werkstuk moet de lens zijn|De overgedragen boog loopt van de elektrode via het plasma naar het werkstuk.
Wat is het verschil met snijbranden in dit schema?|Plasma smelt met een elektrische boog als warmtebron|Plasma gebruikt alleen een oxidatiereactie|Snijbranden gebruikt de plasma-elektrode|Een plasmaboog kan ook geleidend aluminium smelten, zonder het snijbrandprincipe.
Waarom bevat de modelcurve geen voorspelling voor mondstukslijtage?|Gasdynamica en elektrische belasting zijn niet doorgerekend|Een mondstuk slijt nooit|De kerfbreedte meet de slijtage direct|De geschetste vernauwing verklaart concentratie, maar het onderwijsmodel voorspelt geen levensduur.
Waarom wijst een zichtbaar spoor niet per se op een complete snede?|Er kan nog een materiaalbrug onder het spoor zitten|Een getekend bovenaanzicht toont altijd de achterkant|De boog verwijdert nooit materiaal|Vergelijk de doorsnede met de plaatdikte om een doorgaande snede te beoordelen.
`);

snijbrander.stapIds=['brand-voorverwarmen','brand-oxidatie','brand-materiaal','brand-toepassing'];
plasma.stapIds=['plasma-gas','plasma-boog','plasma-afvoer','plasma-toepassing'];
