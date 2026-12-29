import {les, choice as k, range as s, metric as m} from '../productietechniek/les.js';
import * as model from './model.js';
import * as beeld from './beeld.js';
import {cncBeeld, cncEditor} from './cnc-beeld.js';
import {simuleerCnc, voorbeeld} from './cnc.js';
import {vragen} from './vragen.js';
import {oefenvragen} from './oefenvragen.js';

const diameter = (waarde,min,max) => s('diameter','Diameter','mm',waarde,min,max);
const toeren = (waarde,max) => s('toeren','Toerental','omw/min',waarde,100,max,50);
const diepte = (waarde,max) => s('diepte','Snedediepte','mm',waarde,0.2,max,0.1);
const materiaal = k('materiaal','Materiaal',model.materialen);
const voeding = eenheid => s('voeding','Voeding',eenheid,0.15,0.02,0.6,0.01);
const snij = r => [m('Snijsnelheid',r.vc,'m/min'),m('Voedingssnelheid',r.voeding,'mm/min'),
  m('Afgenomen volume',r.volume / 1000,'cm³',2),m('Theoretische bewerkingstijd',r.minuten * 60,'s',1)];

const cncVoorbeeld = simuleerCnc(voorbeeld);
const definities = [
  {id:'draaibank', title:'Draaibank', summary:'Bewerk een draaiend werkstuk en volg het veranderende profiel.',
    inputs:[k('bewerking','Bewerking',model.draaibewerkingen),diameter(64,20,105),toeren(750,3000),voeding('mm/omw'),diepte(2,8),materiaal],
    model:model.draaien,draw:beeld.draaibank,metrics:snij,
    stapIds:['draai-opspannen','draai-snijden','draai-maat','draai-energie','draai-rekenen'],
    steps:[['Opspannen','De klauwplaat klemt het werkstuk en draait mee met de hoofdas. De losse kop kan een lang werkstuk ondersteunen.',0],
      ['Snijden','De beitelhouder zit op de dwarsslede. Bij langsdraaien verplaatst de langsslede de beitel langs de omwentelingsas.',3],
      ['Maat controleren','Een radiale snedediepte van 2 mm verkleint de diameter met 4 mm. Bij vlakdraaien snijdt de beitel radiaal over het kopvlak.',8],
      ['Materiaal en energie','De motor levert asvermogen. Bijna al het vermogen dat bij het snijden nodig is, wordt warmte. De meeste warmte gaat met de spaan mee. Aluminium en staal verschillen in verspaanbaarheid.',4],
      ['Rekenvoorbeeld','Het werkstuk is 64 mm dik en draait 750 omw/min. De snijsnelheid is vc = π × D × n ÷ 1000 = π × 64 × 750 ÷ 1000 ≈ 150,8 m/min. Met een voeding van 0,15 mm per omwenteling schuift de beitel vf = f × n = 0,15 × 750 = 112,5 mm per minuut op. Vergelijk met de meetwaarden.',4,null,{bewerking:'Langsdraaien',diameter:64,toeren:750,voeding:0.15}]]},
  {id:'freesmachine',title:'Freesmachine',summary:'Volg de snijkanten en kijk hoe de kruistafel de baan bepaalt.',
    inputs:[k('bewerking','Bewerking',['Vlakfrezen','Sleuffrezen','Contourfrezen']), k('richting','Frezen',['Meelopend','Tegenlopend']),
      diameter(32,8,56),s('snijkanten','Snijkanten','',4,2,8),toeren(1200,6000),voeding('mm/tand'),diepte(2,8)],
    model:model.frezen,draw:beeld.freesmachine,metrics:snij,
    stapIds:['frees-assen','frees-tandingreep','frees-bewerking','frees-warmte','frees-rekenen'],
    steps:[['Machineassen','De spindel drijft de frees aan. De tafel brengt het werkstuk in X en Y onder de frees. De Z-as bepaalt de hoogte.',0],
      ['Tandingreep','Bij meelopend frezen zijn lokale tandbeweging en voeding gelijkgericht. De spaandikte neemt tijdens de ingreep af.',3],
      ['Bewerking kiezen','Een sleuf neemt materiaal weg over de volle freesbreedte. Bij contourfrezen volgt de frees de rand van het onderdeel.',5,null,{bewerking:'Contourfrezen'}],
      ['Materiaal en warmte','Harde materialen vragen een geschikte snijkant. De motor levert vermogen voor vervorming, breuk en wrijving. De spaan voert warmte af.',4],
      ['Rekenvoorbeeld','Een frees van 32 mm met 4 snijkanten draait 1200 omw/min. De snijsnelheid is vc = π × 32 × 1200 ÷ 1000 ≈ 120,6 m/min. Elke snijkant neemt 0,15 mm per omwenteling. De tafel schuift dan vf = fz × z × n = 0,15 × 4 × 1200 = 720 mm per minuut. Vergelijk met de meetwaarden.',4,null,{diameter:32,snijkanten:4,toeren:1200,voeding:0.15}]]},
  {id:'boren-tappen',title:'Boren en tappen',summary:'Kies gereedschap en bekijk welke geometrie in de doorsnede ontstaat.',
    inputs:[k('bewerking','Opdracht',model.gaten), k('gereedschap','Gereedschap',model.gereedschappen),diameter(10,4,18)],
    model:model.boren,draw:beeld.boormachine,
    metrics:r=>[m('Gereedschap',r.goed?'Geschikt':'Kies een ander gereedschap'),m('Bewerkingsdiepte',r.diepte,'mm'),m('Diameter basisgat',r.gat,'mm',2)],
    stapIds:['boren','verzinken','ruimen','tappen'],
    steps:[['Boren','De spiraalboor snijdt aan de punt. Spaangroeven voeren spanen af uit het gat.',4],
      ['Verzinken','De verzinkboor maakt ruimte voor een schroefkop. Het bestaande gat blijft onder de conische ingang.',5,null,{bewerking:'Verzinken',gereedschap:'Verzinkboor'}],
      ['Ruimen','Een ruimer haalt weinig materiaal weg en verbetert de maat van een voorgeboord gat.',5,null,{bewerking:'Ruimen',gereedschap:'Ruimer'}],
      ['Tappen','De tap snijdt binnendraad in een kerngat. Mechanisch vermogen wordt snijwerk en warmte. Taai materiaal vraagt aandacht voor spaanafvoer.',5,null,{bewerking:'Tappen',gereedschap:'Machinetap'}]]},
  {id:'slijpen',title:'Slijpen',summary:'Onderzoek kleine materiaalafname door veel losse slijpkorrels.',
    inputs:[k('bewerking','Bewerking',['Vlakslijpen','Rondslijpen']), k('korrel','Slijpkorrel',['Grof','Fijn']),s('snelheid','Omtreksnelheid schijf','m/s',28,8,48),
      s('afname','Ingestelde afname','µm',20,5,45),k('koeling','Koelmiddel',['Aan','Uit'])],
    model:model.slijpen,draw:beeld.slijpmachine,metrics:r=>[m('Afname',r.afname,'µm'),m('Warmte-index',r.warmte*100,'%'),m('Oppervlak',r.ruwheid)],
    stapIds:['slijp-korrels','slijp-vlak-rond','slijp-warmte'],
    steps:[['Schijf en korrels','Een motor draait de gebonden korrels. Elke uitstekende korrel kan een klein spaantje losmaken.',2],
      ['Vlak of rond','Bij vlakslijpen beweegt de tafel onder de schijf. Bij rondslijpen draait het werkstuk ook zelf.',3,null,{bewerking:'Rondslijpen'}],
      ['Warmte en afwerking','Veel wrijving geeft warmte. Koelmiddel voert warmte af. Een fijne korrel kan een fijner oppervlak geven. De index in dit model is kwalitatief.',6]]},
  {id:'cnc',title:'CNC-verspaning',summary:'Schrijf een virtuele gereedschapsbaan in X, Y en Z.',
    inputs:[],builder:cncEditor,model:()=>cncVoorbeeld,draw:(p,r,t)=>cncBeeld(r,t),metrics:()=>[],
    stapIds:['cnc-coordinaten','cnc-bogen','cnc-virtueel','cnc-botsing'],
    steps:[['Coördinaten','G90 gebruikt vaste coördinaten vanaf het nulpunt. G91 gebruikt verplaatsingen vanaf de huidige positie.',0],
      ['Lijnen en bogen','G01 snijdt langs een lijn. G02 draait rechtsom en G03 linksom in XY, gezien vanaf positieve Z. I en J wijzen vanaf het begin naar het boogmiddelpunt.',6],
      ['Virtueel verspanen','Een frees van 4 mm verwijdert virtuele cellen onder Z = 0. De uitsparing wordt donkerder naarmate ze dieper is. De echte freesvorm, snijkracht en warmteoverdracht vallen buiten dit onderwijsmodel.',15],
      ['Botsing vinden','Het model stopt bij overschrijding van de werkgrenzen of ijlgang in het materiaal. Het is een educatieve subset voor één virtuele machine.',22]]},
  {id:'snijgereedschap',title:'Snijgereedschappen en spaanvorming',summary:'Zoom in op de snijkant en verander hoeken, materiaal en snijomstandigheden.',
    inputs:[materiaal,voeding('mm/omw'),diepte(2,5),s('radius','Neusradius','mm',.8,.4,1.6,.1),s('spaanhoek','Spaanhoek','°',15,-10,35),s('vrijloop','Vrijloophoek','°',8,2,18),s('snelheid','Snijsnelheid','m/min',100,20,220),
      s('snijtijd','Snijtijd','min',3,0,20),k('snede','Snede',['Doorlopend','Onderbroken'])],
    model:model.spaan,draw:beeld.snijkant,metrics:r=>[m('Hoofdsnijkracht (schatting)',r.kracht,'N'),m('Ideale Ra',r.ra,'µm',2),m('Snijvermogen',r.vermogen,'kW',2),m('Wighoek',r.hoek,'°',0),m('Kwalitatief spaantype',r.type),m('Relatieve slijtage-index',r.slijtage*100,'%')],
    stapIds:['snijkant','snijhoeken','spanen','slijtage'],
    steps:[['Snijkant','Bij draaien schatten we kracht als voeding × snedediepte × specifieke snijkracht. Voor staal, aluminium en gietijzer nemen we 1800, 700 en 1200 N/mm². Ideale ruwheid Ra ≈ voeding² / (32 × neusradius), in mm. Trilling en slijtage kunnen de werkelijke waarde veranderen. Het spaanvlak geleidt de spaan. Het vrijloopvlak wijkt terug van het vers gemaakte oppervlak.',0],
      ['Hoeken','In deze orthogonale doorsnede tellen spaanhoek, wighoek en vrijloophoek op tot 90°. Een grotere spaanhoek maakt de wig kleiner.',2],
      ['Spanen','Taai materiaal kan een lange spaan vormen. Onderbroken snijden wisselt ingreep en vrije loop af.',4,null,{snede:'Onderbroken'}],
      ['Slijtage','Bijna al het snijvermogen wordt warmte. De slijtage-index is kwalitatief en voorspelt geen standtijd.',4,null,{snijtijd:18}]]},
  {id:'berekeningen',title:'Verspaningsberekeningen',summary:'Reken met snijsnelheid, voedingen, afname en tijd.',
    inputs:[k('proces','Proces',['Draaien','Frezen']),k('invoer','Uitgaan van',['Toerental','Snijsnelheid']),diameter(50,20,110),toeren(1000,6000),
      s('vc','Gewenste snijsnelheid','m/min',150,15,450),s('voeding','Voeding per omwenteling (draaien) of per tand (frezen)','mm',0.15,0.02,0.6,0.01),
      s('tanden','Freestanden','',4,2,12),diepte(2,8),s('lengte','Baanlengte','mm',80,10,250)],
    model:model.rekenen,draw:beeld.rekengrafiek,speed:()=>0,
    metrics:r=>[m('Snijsnelheid',r.vc,'m/min'),m('Toerental',r.n,'omw/min',0),m('Voeding per omwenteling',r.omwenteling,'mm/omw',3),m('Voeding per tand',r.tand,'mm/tand',3),
      m('Voedingssnelheid',r.vf,'mm/min'),m('Volumestroom',r.debiet,'cm³/min'),m('Bewerkingstijd',60*r.tijd,'s')],
    stapIds:['reken-toerental','reken-voeding','reken-tijd'],
    steps:[['Omtrek en toerental','Vermenigvuldig π × diameter in mm × omwentelingen per minuut en deel door 1.000 voor m/min. De grafiek toont deze rechtevenredigheid.',0],
      ['Van tand naar voeding','Vermenigvuldig voeding per tand met het aantal tanden voor mm per omwenteling en vervolgens met toerental voor mm/min.',0,null,{proces:'Frezen'}],
      ['Tijd en afname','De tijd is baanlengte gedeeld door voedingssnelheid. De volumestroom hangt ook af van de snedediepte en de ingreep. Infrezen, versnellingsrampen en warmte vallen buiten de berekening.',0]]}
];

export const modules = definities.map(definitie=>les(definitie,vragen[definitie.id]));
// Oefenen op het model (zie ../oefenen/LEESMIJ.md).
modules.forEach(module=>{module.oefenen=oefenvragen[module.id];});

const onderzoek = {
  "draaibank": {
    vraag: "Hoe verandert de snijsnelheid bij een groter werkstuk als de hoofdas even snel blijft draaien?",
    invoer: "diameter", uitvoer: "Snijsnelheid", punten: [25, 40, 55, 70, 85],
    constant: "Dezelfde bewerking, hetzelfde toerental en dezelfde radiale snedediepte.",
    tijd: 3
  },
  "freesmachine": {
    vraag: "Welke invloed heeft het aantal snijkanten op de voedingssnelheid?",
    invoer: "snijkanten", uitvoer: "Voedingssnelheid", punten: [2, 3, 4, 6, 8],
    constant: "Houd toerental, voeding per tand en freesdiameter gelijk.",
    tijd: 3
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}
