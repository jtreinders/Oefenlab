import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {bed, c, chart, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const padLengte = 240; // mm, recht proefspoor
const laserSnijden = 'Lasersnijden', waterSnijden = 'Waterstraalsnijden', laserGraveren = 'Lasergraveren';

export function snijmodel(p,t){
  const water = p.proces===waterSnijden;
  const graveer = p.proces===laserGraveren;
  const rendement = p.toestand==='Nozzle uit lijn' ? 0.53 : 1;
  const energiePerLengte = p.vermogen* rendement / p.voeding;
  const materiaal = p.materiaal==='Staal' ? (water?1:1.16) : (water?0.68:1);
  // Genormaliseerde afnamemodellen. Waterstraal verliest snijvermogen met diepte.
  const diepte = graveer ? Math.min(0.7,0.12*energiePerLengte/materiaal) :
    water ? 6.4*Math.sqrt(energiePerLengte/materiaal) : 5.2*energiePerLengte/materiaal;
  const capaciteit = diepte/p.dikte;
  const door = !graveer && capaciteit>=1;
  const duur = padLengte / p.voeding;
  const fase = Math.min(1,(t%(duur+2))/duur);
  return {water,graveer,door,diepte,capaciteit,fase,duur,energiePerLengte,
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
  const x = 130+365*s.fase;
  const kleur = s.water?'#197993':'#b84717';
  const snedeKleur = s.door?'#f0f7fb':kleur;
  const plaatY = 201, plaatH = 10+4*p.dikte;
  const doelDiepte = plaatH*begrens(s.diepte/p.dikte);
  const uitlijn = p.toestand==='Nozzle uit lijn' ? 13 : 0;
  if(v.overlay==='Bovenaanzicht') {
    return werkvloer()+r(90,95,450,190,'url(#staal)',8)+
      lijn(`M130 190H${x}`,snedeKleur,3+s.kerf*4)+
      lijn(`M${x} 190H495`,'#334d66',1)+c(x,190,13,'url(#gietwerk)')+c(x,190,5,kleur)+
      metLabels([['Bewegende snijkop',360,75,x,174],['Bewerkt spoor',124,314,(x+130)/2,190]])+
      text(s.door?'Doorlopende snijspleet':s.graveer?'Gegraveerd oppervlak':'Groef zonder doorgaande snede',320,342);
  }
  const nozzle=r(x-24,85,48,54,'url(#gietwerk)',6)+pad(`M${x-20} 139h40l-13 30h-14Z`,'url(#staal)');
  const stralen=s.water?repeat(4,i=>lijn(`M${x-2+i} 168l${uitlijn+(i-1)*3} ${plaatY+doelDiepte-168}`,kleur,1.3)):
    lijn(`M${x} 168l${uitlijn} ${plaatY+doelDiepte-168}`,kleur,2.4);
  return werkvloer()+bed(80,292,475)+
    r(80,47,476,21,'url(#gietwerk)',4)+r(x-31,44,62,43,'url(#staal)',5)+
    r(106,plaatY,415,plaatH,'url(#snede)',2)+repeat(10,i=>pad(`M${117+i*42} 288l8 -16 8 16Z`,'#64798b'))+
    (s.water?r(104,292,426,22,'url(#water)',0):'')+
    (s.fase>0?pad(`M130 ${plaatY}H${x}l${uitlijn} ${doelDiepte}H130Z`,snedeKleur,s.door?'#6c8ca0':kleur):'')+
    nozzle+stralen+(s.door?lijn(`M${x+uitlijn} ${plaatY+plaatH}v${276-plaatY-plaatH}`,kleur,2):'')+
    metLabels([[s.water?'Water en abrasief':'Lens en gasnozzle',90,109,x-18,126],
      ['Plaat',570,189,511,plaatY+6,'end'],[s.water?'Opvangbak':'Steunrooster',562,328,480,s.water?302:280,'end']])+
    text(s.graveer?'Oppervlaktelaag':s.door?'De straal bereikt de onderkant':'De straal komt niet door de plaat',225,337);
}

export const straalmodule = les({
  id:'straalsnijden',title:'Laser en waterstraal',
  summary:'Volg de snijkop en vergelijk een laser, een abrasieve waterstraal en lasergraveren.',
  overlays:['Doorsnede','Bovenaanzicht','Snijvenster'],
  inputs:[choice('proces','Proces',[laserSnijden,waterSnijden,laserGraveren]),choice('materiaal','Plaatmateriaal',['Staal','Aluminium']),
    range('dikte','Plaatdikte','mm',6,1,16),range('voeding','Voeding van de kop','mm/s',30,10,60),
    range('vermogen','Bronsterkte','rel. eenheden',65,15,100,5),choice('toestand','Toestand',['Goed uitgelijnd','Nozzle uit lijn'])],
  model:snijmodel,draw:snijbeeld,speed:()=>2,
  metrics:s=>[metric('Relatieve energie per lengte',s.energiePerLengte,'',2),metric('Modeldiepte',s.diepte,'mm',2),
    metric('Spoorbreedte in model',s.kerf,'mm',2),metric('Warmtezone (index)',s.warmte,'',2),
    metric('Resultaat',s.graveer?'Oppervlak gegraveerd':s.door?'Doorgaande snede':'Onvolledige snede')],
  steps:[
    ['Lasersnijden','Een lens bundelt licht. De plaat warmt plaatselijk op. Hulpgas voert materiaal uit de spleet af. De snijkop volgt de ingestelde lijn.',3],
    ['Waterstraalsnijden','Water neemt abrasieve korrels mee. Botsingen met de plaat voeren materiaal af. In dit model is er geen warmtezone.',3,'Bovenaanzicht',{proces:waterSnijden}],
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
`);
