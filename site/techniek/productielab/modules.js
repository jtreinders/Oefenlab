import {kanban, kwaliteit, assembleren} from './dienst.js';
import {cameraModule} from './camera.js';
import {sorteercel} from './sorteercel.js';
import {les, choice as k, range as s, metric as m} from '../productietechniek/les.js';
import * as model from './model.js';
import * as beeld from './beeld.js';
import {bouwer} from './bouwer.js';
import {vragen} from './vragen.js';
import {oefenvragen} from './oefenvragen.js';

const aanvoer = (waarde=23) => s('aanvoer','Aanvoer','st./min',waarde,5,85);
const buffer = s('buffer','Bufferplaatsen','st.',4,1,8);
const afkeur = s('afkeur','Ingestelde afkeur','%',8,0,50);
const toestand = bereken => {
  let sleutel, tijdlijn;
  return (p,t)=>{
    const nieuw=JSON.stringify(p);
    if(nieuw!==sleutel){tijdlijn=bereken(p);sleutel=nieuw;}
    return model.toestand(tijdlijn,t*4);
  };
};
const statistieken = r=>[
  m('Modeltijd',r.tijd,'s'),m('Goed geproduceerd',r.uitvoer,'st.',0),m('Afgekeurd',r.afkeur,'st.',0),
  m('Gemiddelde productie',r.capaciteit,'st./min'),m('Doorlooptijd gereed product',r.doorlooptijd,'s'),
  m('Geblokkeerde wachttijd in lijn',r.wachttijd,'s'),m('Wachtrij bij bron',r.voorBron,'st.',0),m('Geweigerd bij volle bronrij',r.geweigerd,'st.',0),
  ...r.stations.filter(n=>n.soort==='Buffer').map(n=>m('Buffervoorraad',n.items.length,'st.',0)),
  ...r.stations.filter(n=>!['Productbron','Productuitvoer','Buffer'].includes(n.soort)).flatMap(n=>[
    m(`${n.soort} bezet`,n.bezetting*100,'%'),m(`${n.soort} stilstand`,n.stilstand,'s')])
];
const bandInvoer=[s('snelheid','Bandsnelheid','m/s',.8,.15,2,.05),s('afstand','Hartafstand','m',.8,.2,1.8,.1),aanvoer(45),s('capaciteit','Maximum toevoer aan band','st./min',65,5,100)];
const lijnDemo={aanvoer:23,hand:2,parallel:'Twee stations',auto:4,buffer:4,afkeur:0};
const bouwerVoorbeeld=toestand(()=>model.assemblage(lijnDemo));

const definities=[
  {id:'transportband',title:'Transportbanden',summary:'Stem aanvoer, bandsnelheid en productafstand op elkaar af.',
    inputs:bandInvoer,model:model.band,draw:beeld.band,
    metrics:r=>[m('Effectieve invoercapaciteit',r.invoer,'st./min'),m('Uitgevoerd',r.uit,'st.',0),m('Wachtrij',r.wachtrij,'st.',0),
      m('Fotocel',r.sensor?'Onderbroken':'Vrij'),m('Bandtoestand',r.stopt?'Stand-by':'Beweegt')],
    stapIds:['band-aandrijving','band-sensor','band-capaciteit','band-wachtrij'],
    steps:[['Aandrijving','Een motor drijft een rol aan. Wrijving tussen rol en band verplaatst de band en het product. Looprollen ondersteunen de band.',2],
      ['Sensor','Een fotocel detecteert een product als het de lichtbundel onderbreekt. De band kan in een echte installatie dan doorlopen of wachten op een signaal.',4],
      ['Capaciteit','De band kan ten hoogste snelheid gedeeld door hartafstand verwerken. Een aparte toevoergrens kan dat verder beperken.',9],
      ['Wachtrij','Als de aanvoer hoger is dan de invoercapaciteit, groeit de wachtrij. Afmetingen en wrijving beïnvloeden de benodigde afstand tussen producten.',18,null,{aanvoer:77,afstand:1.5}]]},
  {id:'sorteermachine',title:'Sorteermachine',summary:'Kies welke gemeten eigenschap de actuator laat afbuigen.',
    inputs:[k('regel','Meet op',Object.keys(model.criteria)),k('doel','Afbuigen bij',[...new Set(Object.values(model.criteria).flatMap(([,a])=>a))]),aanvoer(30)],
    options:(veld,p)=>veld.id==='doel'?model.criteria[p.regel][1]:veld.values,
    change:(p,id)=>{if(id!=='regel')return false;p.doel=model.criteria[p.regel][1][0];return true;},
    model:model.sorteer,draw:beeld.sorteer,
    metrics:r=>[m('Regel',`${r.doel} buigt af`),m('Huidig product',`${r.huidig.kleur}, ${r.huidig.maat.toLowerCase()}, ${r.huidig.massa.toLowerCase()}, ${r.huidig.materiaal.toLowerCase()}`),
      m('Afgebogen',r.afgebogen,'st.',0),m('Rechtdoor',r.rechtdoor,'st.',0)],
    stapIds:['sorteer-meten','sorteer-beslissen','sorteer-afbuigen'],
    steps:[['Meten','De sensor meet een eigenschap. Een kleurlezer ziet gereflecteerd licht. Een weegcel meet voor massaselectie.',1],
      ['Beslissen','De virtuele regel vergelijkt één gemeten waarde. Kleur, maat, massa en materiaal geven verschillende verzamelingen.',5],
      ['Afbuigen','De aangedreven actuator stuurt één geselecteerd product naar de zijbaan. Sorteerders komen voor in recycling en magazijnen.',9]]},
  {id:'pick-and-place',title:'Pick-and-place',summary:'Volg oppakken, heffen, horizontaal verplaatsen en neerzetten.',
    inputs:[s('cyclus','Cyclustijd','s',6,2,14,.25),s('positie','Positie richting midden','cm',20,0,55),
      k('volgorde','Bewegingsvolgorde',['Links naar rechts','Rechts naar links']),k('grijper','Grijper',['Vacuüm','Klem'])],
    model:model.robot,draw:beeld.robot,metrics:(r,p)=>[m('Grijper',r.vast?'Product vast':r.neergelegd?'Product afgezet':'Vrij'),
      m('Voltooide cycli',r.cycles,'',0),m('Theoretische capaciteit',60/p.cyclus,'st./min')],
    stapIds:['robot-positioneren','robot-grip','robot-verplaatsen'],
    steps:[['Positioneren','De aandrijving brengt de grijper boven het product. De snelheid van de afzonderlijke bewegingen bepaalt samen de cyclustijd.',1],
      ['Grip','Vacuüm werkt vaak bij een glad en dicht oppervlak. Een klem grijpt langs de randen en mag het product niet beschadigen.',2],
      ['Verplaatsen','Hef het product eerst. Verplaats het daarna horizontaal en laat het pas los op de afzetplaats. Het model toont de volgorde van een verpakkingsrobot.',4.5]]},
  {id:'verpakkingslijn',title:'Verpakkingslijn',summary:'Volg doseren, sluiten, etiketteren en controleren. Test een storing.',
    inputs:[aanvoer(),s('tempo','Stationssnelheid','%',100,50,150,5),k('storing','Storing tussen 18 en 34 modelseconden',['Geen','Doseren','Sluiten','Etiketteren','Controleren'])],
    model:toestand(model.verpakking),draw:beeld.lopendeLijn,metrics:statistieken,speed:(p,r)=>r.tijd<120?1:0,
    stapIds:['verpak-vullen','verpak-sluiten','verpak-controleren'],
    steps:[['Aanvoer en vullen','De bron levert lege verpakkingen. Het doseerstation vult een afgemeten hoeveelheid.',2],
      ['Sluiten en etiketteren','Het sluitstation sluit de opening. Het etiket wordt daarna aangebracht. Motoren en actuatoren zetten energie om in beweging.',5],
      ['Controleren en afvoeren','Een sensor kan zien of een etiket aanwezig is. Stopt het etiketteerstation, dan blokkeren ook eerder geplaatste stations zodra de tussenruimte vol is.',7,null,{storing:'Etiketteren'}]]},
  {id:'assemblagelijn',title:'Assemblagelijn',summary:'Vergelijk handmontage, een buffer en parallelle automatische montage.',
    inputs:[aanvoer(),s('hand','Handmontagetijd','s',2,1,10,.25),s('auto','Automatische montagetijd','s',4,1,12,.25),
      buffer,k('parallel','Auto-opstelling',['Eén station','Twee stations'],'Twee stations'),afkeur],
    model:toestand(model.assemblage),draw:beeld.lopendeLijn,metrics:statistieken,speed:(p,r)=>r.tijd<120?1:0,
    stapIds:['montage','buffer','parallel','montage-controle'],
    steps:[['Montage','Bij handmontage gebruikt iemand een hulpmiddel en oefent kracht uit. Bij automatische montage nemen aandrijvingen een vaste handeling over.',3],
      ['Buffer','Een tijdelijke voorraad helpt een snelle stap verder als een vorige stap kort stilstaat. Bij onbalans kan de buffer vollopen.',9],
      ['Parallel','Twee stations doen onafhankelijk dezelfde taak. De capaciteit kan stijgen zolang aanvoer en controle kunnen volgen.',15,null,{parallel:'Twee stations'}],
      ['Controle','Controle kost tijd en kan afkeur opleveren. De uiteindelijke uitvoer telt alleen goedgekeurde producten.',20]]},
  {id:'lijnbouwer',title:'Productielijn bouwen',summary:'Plaats onderdelen, verbind ze van links naar rechts en test de lijn.',
    inputs:[],builder:bouwer,model:(p,t)=>bouwerVoorbeeld(lijnDemo,t),draw:beeld.lopendeLijn,metrics:()=>[],
    stapIds:['bouw-plaatsen','bouw-verbinden','bouw-configureren','bouw-testen'],
    steps:[['Plaatsen','Een lijn begint met een bron en eindigt met één of meer uitvoeren. Tussenin veranderen aangedreven machines het product of zijn locatie.',2],
      ['Verbinden','Verbind de uitgang van elk onderdeel met de ingang van het volgende deel. Een sorteerder kan twee bestemmingen hebben.',5],
      ['Configureren','Stel de bewerkingstijd en zo nodig het aantal bufferplaatsen in. Materiaal, productmaat en bewerking bepalen in de praktijk zulke instellingen.',8],
      ['Testen','De simulatie schuift elke kwart seconde op. Is een volgende plek bezet, dan moet het product wachten. Vergelijk twee opstellingen over dezelfde tijd.',13]]},
  {id:'knelpunten',title:'Bottlenecks en productieoptimalisatie',summary:'Vind welk station de productie begrenst en onderzoek het effect van versnellen.',
    inputs:[aanvoer(35),s('eerste','Bewerkingstijd station 1','s',2,1,10,.25),s('tweede','Bewerkingstijd station 2','s',5,1,10,.25),buffer,
      k('storing','Storing station 2',['Uit','Aan']),afkeur],
    model:toestand(model.knelpunt),draw:beeld.lopendeLijn,metrics:statistieken,speed:(p,r)=>r.tijd<120?1:0,
    stapIds:['knelpunt-vinden','knelpunt-versnellen','knelpunt-stilstand'],
    steps:[['Knelpunt vinden','De langzame stap begrenst de lijn zodra de aanvoer genoeg is. Kijk waar de voorraad oploopt.',8],
      ['Sneller werken','Een snellere machine vóór de beperkende stap kan vooral extra wachtrij geven. Verander ook station 2 en vergelijk over gelijke tijd.',16,null,{eerste:1}],
      ['Stilstand en afkeur','Stilstand kost capaciteit en afkeur verlaagt goede uitvoer. Maak verschil tussen de theoretische capaciteit en de gemeten productie.',18,null,{storing:'Aan'}]]},
  {id:'oee',title:'OEE en kwaliteitscontrole',summary:'Splits productieverlies uit en bekijk een controlekaart met drift.',
    overlays:['Productieverlies','Controlekaart'],
    inputs:[s('plan','Geplande tijd','min',120,60,480),s('stil','Ongeplande stilstand','min',15,0,59),s('prestatie','Prestatie','%',85,30,100),
      s('kwaliteit','Kwaliteit','%',95,30,100),s('ideaal','Ideale snelheid','st./min',20,5,80),k('drift','Verschuivende maat',['Uit','Aan'])],
    model:model.oee,draw:beeld.oee,metrics:r=>[m('Beschikbaarheid',100*r.beschikbaar,'%'),m('Prestatie',100*r.prestatie,'%'),
      m('Kwaliteit',100*r.kwaliteit,'%'),m('OEE',100*r.oee,'%'),m('Actuele maat',r.waarden[r.punt],'mm',2),
      m('Punten buiten controlegrenzen',r.waarden.slice(0,r.punt+1).filter(w=>Math.abs(w-20)>.6).length,'',0)],
    speed:(p,r)=>r.punt<23?1:0,
    stapIds:['oee-beschikbaarheid','oee-vermenigvuldigen','oee-controlekaart','oee-drift'],
    steps:[['Beschikbaarheid','Deel de tijd waarin de installatie draaide door de geplande productietijd. Alleen ongeplande stilstand verlaagt hier de beschikbaarheid.',0],
      ['Prestatie en kwaliteit','Prestatie vergelijkt werkelijk tempo met ideaal tempo in bedrijfstijd. Kwaliteit is het aandeel goede producten. Vermenigvuldig de drie fracties voor OEE.',0],
      ['Statistische controle','De kaart volgt een gemeten maat over tijd. Voor dit lesvoorbeeld liggen centrum en grenzen handmatig op 20,0 en 19,4–20,6 mm. Werkelijke procesgrenzen worden uit stabiele procesmetingen afgeleid.',8,'Controlekaart'],
      ['Drift','Een maat kan systematisch veranderen, bijvoorbeeld door slijtage of temperatuur. Grijp een patroon aan voor onderzoek. Procesgrenzen en productspecificaties hebben elk een eigen doel.',23,'Controlekaart',{drift:'Aan'}]]}
];

export const modules=[...definities.map(item=>les(item,vragen[item.id])),sorteercel,cameraModule];
// Oefenen op het model (zie ../oefenen/LEESMIJ.md).
modules.forEach(module=>{module.oefenen=oefenvragen[module.id]??module.oefenen;});

const onderzoek = {
  "knelpunten": {
    vraag: "Wat levert het op om het tweede station sneller te maken?",
    invoer: "tweede", uitvoer: "Goed geproduceerd", punten: [1, 2, 3, 5, 8],
    constant: "Meet altijd na 120 modelseconden, bij dezelfde aanvoer, afkeur, buffer en bewerkingstijd van station 1.",
    tijd: 30
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}

modules.push(kanban, kwaliteit, assembleren);
