import {scenario} from '../mechatronica/diagnose.js';
import {electrical,pneumatics,hydraulicMetrics,plc,heatPump,vibrations} from './scenario-model.js';

function system(id,title,description,normal,pointSpec,specs){
  const points=pointSpec.trim().split('\n').map(line=>{
    const [id,label,mode,unit,location]=line.split('|');
    return {id,label,mode,unit,location:+location};
  });
  const result={id,title,summary:description,normal,points};
  result.cases=specs.map((spec,i)=>scenario(result,id+'-'+(i+1),spec,i));
  return result;
}
const E=electrical;
const electricalLab=system('elektrisch','Elektrische storingen','Lokaliseer een fout in de 24 V-gelijkstroomkring.',E(),`
source|Voedingsklemmen|Spanning|V|0
wire|Verbindingsdraad heen|Spanning|V|1
switch|Gesloten schakelaar|Spanning|V|1
relay|Relaiscontact|Spanning|V|2
load|Lampklemmen|Spanning|V|3
return|Retourverbinding|Spanning|V|3
current|Seriemeetpunt|Stroom|A|2
`,[
['De lamp blijft uit.','Heendraad onderbroken',E(24,1e9),['wire'],'Bijna de hele voedingsspanning valt over de heendraad. Er loopt vrijwel geen stroom.','Vervang de virtuele heendraad.'],
['De lamp blijft uit.','Schakelaar sluit niet',E(24,.2,1e9),['switch'],'De aangestuurde schakelaar heeft de volledige spanningsval.','Vervang de virtuele schakelaar.'],
['De lamp blijft uit.','Relaiscontact sluit niet',E(24,.2,.1,1e9),['relay'],'Het relaiscontact onderbreekt de stroomkring.','Vervang het virtuele relaiscontact.'],
['De lamp brandt zwak.','Slecht contact aan de retour',E(24,.2,.1,.1,24,18),['return'],'Het retourcontact neemt onder belasting een groot deel van de spanning op.','Herstel het virtuele retourcontact.'],
['De lamp brandt zwak.','Voeding levert te weinig spanning',E(15),['source'],'De voeding levert al aan haar eigen aansluitklemmen te weinig spanning.','Stel de virtuele voeding terug op 24 V.'],
['De lamp blijft uit.','Lamp is intern onderbroken',E(24,.2,.1,.1,1e9),['load','current'],'Volle spanning over de lamp en vrijwel nul stroom wijzen op een onderbreking in de lamp.','Vervang de virtuele lamp.'],
['De lamp schakelt zwak in.','Hoge overgangsweerstand in relais',E(24,.2,.1,12),['relay','current'],'Bij werkende geleiding valt er veel spanning weg over het relais.','Vervang het virtuele relais.'],
['De lamp blijft uit en de voeding begrenst.','Belasting kortgesloten',E(2,.2,.1,.1,.02),['current','load'],'De belasting neemt vrijwel geen spanning op, terwijl de stroom hoog is.','Plaats een normale virtuele belasting.']
]);

const motorNormal={voltage:24,current:1.75,rpm:1360,encoder:1360,temp:46,load:1.2,speed:680,cmd:100};
const motor=system('motor','Elektromotorstoringen','Vergelijk voeding, werkelijke assnelheid, encoder en belasting.',motorNormal,`
voltage|Motorklemmen|Spanning|V|0
cmd|Opdracht regelaar|Signaal|%|0
current|Motorstroom|Stroom|A|1
rpm|Motortoerental onafhankelijk|Toerental|omw/min|1
temp|Motorhuis|Temperatuur|°C|1
encoder|Encoderuitlezing|Toerental|omw/min|2
load|Lastkoppel|Koppel|Nm|3
speed|Uitgaande as|Toerental|omw/min|3
`,[
['De aangedreven as draait te langzaam.','Mechanische overbelasting',{current:4.2,rpm:860,encoder:860,temp:71,load:2.9,speed:430},['current','load'],'De spanning blijft goed. De zware last vraagt meer stroom en laat het toerental dalen.','Neem de virtuele extra last weg.'],
['De aangedreven as draait niet.','Mechanische blokkade',{current:8.2,rpm:0,encoder:0,temp:77,load:5.8,speed:0},['load','current'],'Hoge stroom bij nul toerental en groot lastkoppel past bij blokkade.','Verwijder de virtuele blokkade.'],
['Het scherm meldt te weinig toeren.','Encoder met ontbrekende pulsen',{encoder:675},['encoder','rpm'],'De onafhankelijke toerentalmeting is normaal. Alleen het encodersignaal wijkt af.','Vervang de virtuele encoder.'],
['De aangedreven as draait te langzaam.','Voedingsspanning zakt onder belasting',{voltage:16,current:1.6,rpm:865,encoder:865,speed:432},['voltage'],'De lage klemspanning verklaart dat de as te langzaam draait.','Herstel de virtuele voeding.'],
['De motor draait, maar er gaat geen beweging naar de machine.','Losse overbrenging',{current:.8,rpm:1610,encoder:1610,temp:39,load:0,speed:0},['rpm','speed'],'De motor draait onbelast en de uitgaande as staat stil.','Verbind de virtuele overbrenging opnieuw.'],
['De motor komt niet op gang.','Aansturing geeft nul opdracht',{voltage:0,cmd:0,current:0,rpm:0,encoder:0,temp:23,speed:0},['cmd'],'De regelaar vraagt geen motorvermogen.','Herstel de virtuele opdracht.'],
['De motor wordt na langere tijd heet.','Koeling van het motorhuis geblokkeerd',{temp:83},['temp','current'],'De motor neemt normale stroom op bij normale last. In dit scenario is de koeling beperkt.','Maak de virtuele koelluchtweg vrij.'],
['Bij dezelfde opdracht draait de motor te langzaam.','Te hoge weerstand in de wikkeling',{current:1.75,rpm:1010,encoder:1010,temp:78,speed:505},['rpm','temp'],'Normale klemspanning en normaal lastkoppel sluiten een voedingsprobleem en overbelasting uit. De interne spanningsval zorgt voor verlies en warmte.','Vervang de virtuele motorwikkeling.']
]);

const pneumatic=system('pneumatisch','Pneumatische storingen','Onderzoek een dubbelwerkende cilinder tijdens een uitschuifproef.',
{supply:6,cylinder:5.8,flow:82,position:'Uit',sensor:'Aan',coil:'Aan',selector:'Uitschuiven'},`
supply|Na drukregelaar|Druk|bar overdruk|0
coil|Spoel ventiel|Signaal||1
selector|Werkelijke ventielstand|Inspectie||1
cylinder|Cilinderkamer A|Druk|bar overdruk|2
flow|Piekdebiet bij opdracht|Debiet|NL/min|2
position|Cilinderstang|Inspectie||2
sensor|Eindstandcontact|Signaal||3
`,[
...[
 ['De stang stopt onderweg.','Lekkende leiding','cylinder','De drukval naar de cilinder gaat samen met groot luchtverbruik.','Vervang de virtuele leiding.'],
 ['De stang vertrekt niet.','Geblokkeerd ventiel','cylinder','De toevoerdruk blijft op peil, maar het ventiel levert geen druk of debiet aan de cilinder.','Vervang het virtuele ventiel.'],
 ['De stang vertrekt niet.','Onvoldoende toevoerdruk','supply','De druk vóór het ventiel is al te laag.','Herstel de virtuele persluchtvoorziening.'],
 ['De stap wordt niet bevestigd.','Defecte eindstandsensor','sensor','De cilinder bereikt de eindstand fysiek, maar het signaal komt niet op.','Vervang de virtuele eindstandsensor.'],
 ['De beweging duurt te lang.','Te sterk gesmoord','flow','De druk is hoog en het piekdebiet laag. De cilinder komt uiteindelijk wel op eindstand.','Herstel de virtuele smoring.'],
 ['De stang stopt onderweg.','Mechanisch geblokkeerde cilinder','position','De cilinder krijgt normaal druk, maar komt niet voorbij de mechanische blokkade.','Neem de virtuele blokkade weg.']
].map(([complaint,cause,key,msg,repair],i)=>{const [values,motion]=pneumatics(i);return [complaint,cause,values,[key],msg,repair,{motion}];}),
['De stang vertrekt niet.','Ventiel staat op intrekken',{cylinder:0,flow:0,position:'In',sensor:'Uit',selector:'Intrekken'},['selector'],'De standmelding geeft intrekken tijdens de uitschuifopdracht.','Herstel de virtuele ventielstand.'],
['De stang kruipt onder last.','Lekkende zuigerafdichting',{cylinder:4.6,flow:240,position:'Halfweg',sensor:'Uit'},['cylinder','flow'],'De cilinder gebruikt veel lucht en bouwt wel enige druk op. Het scenario modelleert interne doorlaat.','Vervang de virtuele zuigerafdichting.',{motion:t=>Math.min(.5,t*.15)}]
]);
const H=hydraulicMetrics;
const hydraulic=system('hydraulisch','Hydraulische storingen','Lokaliseer afwijkingen in druk en debiet van een hydraulische pers.',H(88,80,18,18),`
pump|Uitgang van pomp|Druk|bar overdruk|0
valve|Cilinderkamer|Druk|bar overdruk|2
flow|Toevoer naar cilinder|Debiet|L/min|2
returnFlow|Retour naar reservoir|Debiet|L/min|1
force|Krachtmeter|Kracht|kN|3
speed|Stangsnelheid|Snelheid|mm/s|3
`,[
['De pers heeft te weinig kracht.','Overdrukventiel opent te vroeg',H(43,38,12,24),['pump','returnFlow'],'Lage pompdruk en extra retour tonen een vroeg openend overdrukventiel.','Herstel de instelling van het virtuele overdrukventiel.'],
['De pers stijgt te langzaam.','Pomp levert te weinig debiet',H(88,80,5,5),['flow','returnFlow'],'De druk is haalbaar, maar de volumestroom door het hele circuit is laag.','Vervang de virtuele pomp.'],
['De pers beweegt niet.','Toevoer na het ventiel geblokkeerd',H(115,0,0,18),['pump','valve'],'Druk wordt opgebouwd voor de blokkade, niet aan de cilinder.','Verwijder de blokkade in het virtuele ventielpad.'],
['De pers heeft te weinig kracht.','Drukverlies in toevoerslang',H(88,39,12,12),['pump','valve'],'Tussen pomp en cilinder gaat een groot deel van de druk verloren.','Herstel de virtuele toevoerslang.'],
['De pers stijgt te langzaam.','Externe lekkage vóór cilinder',H(76,63,8,7),['pump','flow'],'Druk en beschikbaar debiet dalen tussen pomp en cilinder.','Vervang de virtuele lekkende verbinding.'],
['De pers zakt onder belasting.','Interne cilinderlekkage',{...H(88,61,17,25),speed:-9},['returnFlow','speed'],'Ondanks toevoer zakt de stang. Extra retour wijst op interne oliedoorlaat.','Vervang de virtuele cilinderafdichting.'],
['De pers beweegt schokkerig.','Lucht in de olie',{...H(72,52,10,10),speed:'Tussen 12 en 130'},['speed','valve'],'De gemeten snelheid schommelt. In deze casus geeft lucht een verende, onregelmatige beweging.','Herstel de virtuele vloeistoftoestand.'],
['De pers stijgt te langzaam.','Te kleine doorlaat in stuurventiel',H(105,79,6,6),['pump','flow'],'Er staat veel druk vóór de vernauwing en slechts weinig debiet gaat door.','Herstel de virtuele stuurventieldoorlaat.']
]);
const sensing=system('sensoren','Sensorstoringen','Vergelijk het sensorsignaal met een onafhankelijke referentie.',
{sensor:'Passend',ref:'Normaal',output:'Stabiel en passend',power:24,offset:0,noise:.02,alignment:'Goed',wire:'Doorverbonden'},`
sensor|Proeftarget en sensor|Inspectie||0
ref|Onafhankelijke procesmeting|Inspectie||0
power|Sensoraansluiting|Spanning|V|1
output|Uitgang monitor|Signaal||2
offset|Meetafwijking in meetbereik|Signaal|% schaal|2
noise|Signaalvariatie piek|Signaal|% schaal|2
alignment|Montagecontrole|Inspectie||0
wire|Kabelproef|Inspectie||3
`,[
['Metalen werkstuk wordt soms gemist.','Inductieve sensor staat te ver weg',{sensor:'Inductief / metaal',output:'Blijft laag',alignment:'Afstand te groot'},['alignment','output'],'Het target is metaal en de sensor blijft laag bij te grote afstand.','Plaats de virtuele inductieve sensor binnen bereik.'],
['Tankmelding blijft actief bij lege tank.','Capacitieve sensor ziet een aanslaglaag',{sensor:'Capacitief / tankwand',output:'Blijft hoog',alignment:'Aanslag op wand'},['alignment','output'],'Het onafhankelijke peil is normaal leeg. De sensor reageert op de aanslaglaag.','Wis de virtuele aanslag.'],
['De telpoort mist voorwerpen.','Optische sensor scheef uitgelijnd',{sensor:'Optisch / reflector',output:'Blijft laag',alignment:'Bundel naast reflector'},['alignment'],'De optische bundel komt naast de reflector terecht.','Lijn de virtuele optische sensor uit.'],
['Het proces lijkt te heet.','Temperatuursensor met offset',{sensor:'Temperatuur / referentiebad',output:'Constant te hoog',offset:8},['offset','ref'],'De referentie blijft stabiel en de sensor zit steeds evenveel te hoog.','Kalibreer de virtuele temperatuursensor.'],
['De controller meldt een vlak druksignaal.','Druksensorvoeding onderbroken',{sensor:'Druk / testpoort',power:0,output:'Geen uitgang',wire:'Onderbroken'},['power','wire'],'De drukreferentie is normaal, maar de voedingsspanning ontbreekt.','Herstel de virtuele sensorkabel.'],
['De uitlezing van de assnelheid schommelt.','Encoderpulsruis door storing',{sensor:'Encoder / as',output:'Pulsen met extra flanken',noise:9.4},['noise','output'],'De onafhankelijke asmetingen zijn rustig, terwijl er extra pulsflanken verschijnen.','Herstel de virtuele encoderafscherming.'],
['De cyclus eindigt niet na uitschuiven.','Eindstandcontact onderbroken',{sensor:'Eindstand / cilinder',output:'Blijft laag',wire:'Onderbroken'},['wire','output'],'De eindstand is fysiek bereikt, maar het contactpad is onderbroken.','Vervang het virtuele eindstandcontact.'],
['Het druksysteem meldt echt lage druk.','Procesdruk laag, sensor werkt',{sensor:'Druk / testpoort',ref:'Druk te laag',output:'Stabiel laag'},['ref','offset'],'De referentiemeter bevestigt de lage procesdruk. De sensor rapporteert de storing correct.','Herstel de virtuele procesdruk.']
]);
const L=plc;
const ladder=system('plc','PLC-storingen','Onderzoek ingang, voorwaarde, tijdschakeling en uitgang van een eenvoudige machine.',L(),`
start|I0.0 start|Signaal||0
guard|I0.1 afscherming|Signaal||0
part|I0.2 product aanwezig|Signaal||0
pressure|I0.3 lucht OK|Signaal||0
timer|T0 verstreken tijd|Tijd|s|1
timerQ|T0 klaarbit|Signaal||1
out|Q0.0 uitgang|Signaal||2
relay|Veldrelais|Signaal||2
actuator|Actuatorbeweging|Inspectie||3
`,[
['De cyclus start niet.','Startsignaal bereikt de PLC niet',L({start:false}),['start'],'De ingangsvoorwaarde voor de timer is niet vervuld.','Herstel de virtuele startingang.'],
['De cyclus start niet.','Afschermingscontact meldt open',L({guard:false}),['guard'],'Het afschermingscontact verhindert dat de timer start.','Herstel de normale virtuele afschermingstoestand.'],
['De cyclus start niet.','Productsignaal komt niet binnen',L({part:false}),['part'],'Het productcontact blijft laag en de timer krijgt geen start.','Plaats de virtuele productsensor goed.'],
['De cyclus start niet.','Luchtdrukvoorwaarde ontbreekt',L({pressure:false}),['pressure'],'De drukvoorwaarde staat uit terwijl de andere ingangen aan staan.','Herstel de virtuele luchttoevoer.'],
['De uitvoer blijft uit ondanks vier actieve ingangen.','Tijdschakelaar staat te lang',L({pt:4}),['timer','timerQ'],'De timer loopt, maar het klaarbit wordt binnen de verwachte 2 s niet waar.','Zet de virtuele tijdschakelaar terug op 0,8 s.'],
['PLC-uitgang is aan, maar het systeem beweegt niet.','Veldrelais krijgt geen signaal',L({signal:false}),['out','relay'],'Het uitgangsbeeld is hoog. Aan het veldrelais komt de opdracht niet aan.','Herstel de virtuele relaisverbinding.'],
['PLC-uitgang is aan, maar het systeem beweegt niet.','Actuator zit vast',L({actuator:false}),['relay','actuator'],'De opdracht bereikt het veldrelais, maar de actuator bevestigt geen beweging.','Herstel de virtuele actuator.'],
['De actuator start zonder benodigde wachttijd en ondanks afwezig product.','Uitgang gekoppeld aan start in plaats van timer',L({bridge:true,part:false,time:.25}),['timerQ','out'],'Het klaarbit blijft uit terwijl de uitgang actief is. Die combinatie past bij een fout in de conditie naar de uitgang.','Herstel de oorspronkelijke virtuele voorwaarde.']
]);

const W=heatPump;
const warmth=system('warmtepomp','Warmtepompstoringen','Vergelijk luchtstroom, drukken, temperatuur en afgifte van een virtuele warmtepomp.',W(),`
flow|Luchtstroom buitenunit|Debiet|m³/h|0
frost|Verdamperoppervlak|Inspectie||0
evap|Verdampingstemperatuur|Temperatuur|°C|0
low|Lagedrukmeetpunt|Druk|bar absoluut|1
high|Hogedrukmeetpunt|Druk|bar absoluut|1
cond|Condensatietemperatuur|Temperatuur|°C|2
power|Elektrische energiemeter|Vermogen|kW|1
heat|Afgifte warm water|Vermogen|kW|2
cop|Verhouding warmte / elektra|Signaal||2
water|Watertemperatuur retour|Temperatuur|°C|3
out|Aanvoer met referentievoeler|Temperatuur|°C|3
sense|Aanvoer volgens regelaar|Temperatuur|°C|3
`,[
['De woning warmt langzaam op.','Luchtaanvoer is beperkt',W({evap:-9,cond:39,flow:700,heat:2.4,out:36}),['flow','frost'],'De luchtstroom is klein zonder rijp. Er is weinig warmteopname aan de buitenzijde.','Herstel de virtuele luchtstroom.'],
['De woning warmt langzaam op.','Verdamper is berijpt',W({evap:-11,cond:39,flow:900,heat:2.2,out:36,frost:'Ja'}),['frost','flow'],'De visuele inspectie toont rijp en de luchtstroom daalt.','Activeer de virtuele ontdooicyclus.'],
['De woning warmt langzaam op.','Warmteoverdracht naar water is beperkt',W({cond:54,heat:2.7,out:36,power:1.6}),['cond','out'],'Hoge condensatietemperatuur met lage afgifte wijst in deze proef op beperkte warmteoverdracht.','Herstel de virtuele warmtewisselaar.'],
['De regeling stopt te vroeg met verwarmen.','Aanvoervoeler meet te hoog',W({out:35,sense:49,heat:2.1,power:1.2}),['out','sense'],'De regelaar ontvangt een te hoge waarde. De referentievoeler bevestigt dat het water nog te koud is.','Vervang de virtuele aanvoervoeler.'],
['Het toestel verbruikt veel energie per kWh warmte.','Retourtemperatuur te hoog',W({water:46,out:50,cond:56,heat:3.7,power:1.9}),['water','cop'],'De warme retour vereist een hogere condensatietemperatuur. De gemeten COP daalt.','Herstel de virtuele retourconditie.'],
['De kringloop levert weinig warmte.','Compressor levert weinig drukverschil',W({evap:3,cond:25,out:30,water:29,heat:1.5,power:1.4}),['low','high'],'Het drukverschil is klein bij normale luchtstroom. Dat past binnen deze casus bij gering compressorvermogen.','Herstel de virtuele compressorprestatie.'],
['De kringloop stopt na koud weer.','Onjuiste virtuele ontdooisensor',W({evap:-13,cond:41,flow:590,heat:1.6,out:35,frost:'Dikke rijplaag'}),['frost','evap'],'De langdurige rijplaag en zeer lage verdampingstemperatuur passen bij uitblijvend ontdooien.','Herstel de virtuele ontdooimelding.'],
['De COP-weergave is onverwacht laag.','Elektrische bijverwarming neemt over',{...W({heat:4.2,power:3.4}),cop:1.24},['power','heat'],'De warmteafgifte is normaal, maar het elektrisch vermogen is hoog. Controleer de bedrijfsmodus in dit model.','Schakel de virtuele bijverwarming terug.']
]);

const vibrationNormal={rpm:1500,load:1,axial:.6,radial:.8,temp:42,amp1:.8,amp2:.08,ampBearing:.05,sweep:'Geen scherpe piek'};
const vibSpecs=[
 ['De machine trilt bij constante snelheid.','Rotoronbalans',[[25,5],[50,.4]],{radial:5,axial:1,amp1:5,amp2:.4},['amp1','radial'],'De radiale 1×-component overheerst.','Balanceer de virtuele rotor.'],
 ['De machine trilt bij constante snelheid.','Koppelingen staan scheef',[[25,1.3],[50,4.2]],{axial:5.2,radial:2,amp1:1.3,amp2:4.2,temp:55},['amp2','axial'],'Een sterke 2×-component en verhoogde axiale trilling passen bij uitlijningsfout.','Lijn de virtuele koppeling uit.'],
 ['Het lager maakt een onrustig geluid.','Lagerslijtage',[[25,.9],[87,3.8],[112,1.4],[137,.8]],{temp:69,amp1:.9,ampBearing:3.8,radial:3.9},['ampBearing','temp'],'Het spectrum toont een band op lagerfrequenties naast de 1×-component.','Vervang het virtuele lager.'],
 ['De trilling is kort sterk bij optoeren.','Resonantie bij bedrijfssnelheid',[[25,7],[50,.12]],{radial:7,amp1:7,amp2:.12,sweep:'Smalle piek bij 1500 omw/min'},['sweep','amp1'],'Een smalle snelheidsband met een grote trillingspiek wijst op resonantie.','Wijzig de stijfheid van de virtuele fundatie.'],
 ['De machine trilt onder wisselende last.','Losse voetbevestiging',[[25,2.4],[50,2],[75,2.1],[100,1]],{radial:3.8,amp1:2.4,amp2:2,temp:47,sweep:'Harmonischen 1×, 2×, 3×'},['sweep','amp2'],'Meerdere harmonischen samen passen bij mechanische speling in deze casus.','Zet de virtuele voet vast.'],
 ['De ventilator vibreert vooral onder hoge belasting.','Ventilatorblad beschadigd',[[25,2.6],[100,3.1]],{load:1.4,radial:4.2,amp1:2.6,sweep:'Piek bij bladpassage'},['sweep','load'],'De spectrale piek volgt de bladpassage en groeit onder belasting.','Vervang het virtuele ventilatorblad.'],
 ['Het scherm toont veel trillingsruis.','Trillingssensor zit los',[[25,.8],[99,1.2],[132,1.1],[151,1.3]],{sweep:'Referentiemeter rustig',ampBearing:.05},['sweep','temp'],'Een tweede sensor registreert geen stijging bij dezelfde machine.','Plaats de virtuele trillingssensor opnieuw.'],
 ['De asbeweging vertoont een extra lage component.','Slappe riem veroorzaakt modulatie',[[25,.9],[19,1.7],[31,1.7]],{amp1:.9,radial:2.5,sweep:'Zijbanden rond 25 Hz'},['sweep','radial'],'Zijbanden rond de rotatiefrequentie wijzen hier op modulatie door de riem.','Stel de virtuele riemspanning in.']
];
const vibe=system('trillingen','Lagers en trillingsdiagnose','Meet tijdsignaal en spectrum. Combineer dat met toerental en mechanische metingen.',vibrationNormal,`
rpm|Onafhankelijk toerental|Toerental|omw/min|0
load|Belastingskoppel|Koppel|Nm|3
axial|Axiale referentietrilling|Trilling|mm/s piek|1
radial|Radiale referentietrilling|Trilling|mm/s piek|1
temp|Lagerhuis|Temperatuur|°C|2
amp1|Spectrum op 1× toerental|Spectrum|mm/s piek|2
amp2|Spectrum op 2× toerental|Spectrum|mm/s piek|2
ampBearing|Spectrum op 87 Hz|Spectrum|mm/s piek|2
sweep|Controleproef|Inspectie||3
`,vibSpecs.map(([complaint,cause,harmonics,changes,evidence,msg,repair])=>{
  const spectrum=vibrations(harmonics).spectrum;
  const amplitude=f=>Math.round(spectrum[f].a*100)/100;
  const values={...changes,amp1:amplitude(25),amp2:amplitude(50),ampBearing:amplitude(87)};
  return [complaint,cause,values,evidence,msg,repair,{harmonics}];
}));
vibe.harmonics=[[25,.8],[50,.08],[87,.05]];

const thermal=system('thermografie','Thermografie en conditiebewaking','Combineer een thermogram met stroom, belasting en trillingen.',
{connector:37,motor:44,bearing:41,shadow:33,current:1.6,load:1.1,vibration:.8,contact:40},`
connector|Aansluitdoos|Thermografie|°C|0
motor|Motorhuis|Thermografie|°C|1
bearing|Lagerhuis|Thermografie|°C|2
shadow|Leunplaat|Thermografie|°C|3
current|Motorstroom|Stroom|A|0
load|Lastkoppel|Koppel|Nm|3
vibration|Trilling lager|Trilling|mm/s|2
contact|Contactmeting lager|Temperatuur|°C|2
`,[
['Inspectie toont een warm gebied.','Overgangsweerstand in aansluitdoos',{connector:82},['connector','current'],'De warmte is lokaal bij de aansluiting, terwijl stroom en belasting normaal zijn.','Herstel de virtuele verbinding.'],
['Het motorhuis wordt warm.','Mechanische overbelasting',{motor:79,current:4.7,load:2.8,bearing:53,contact:52},['motor','load','current'],'Hoge motorstroom en zware belasting ondersteunen overbelasting.','Verlaag de virtuele belasting.'],
['Het lagerhuis wordt warm.','Lagerslijtage',{bearing:76,vibration:5.7,contact:75},['bearing','vibration'],'Grote trillingen en hoge contacttemperatuur ondersteunen slijtage.','Vervang het virtuele lager.'],
['Het lager lijkt erg warm op het beeld.','Reflectie op blank metaal',{bearing:72},['bearing','contact'],'De contactmeting bevestigt de hotspot niet. Het model toont reflectie op blank metaal.','Pas de virtuele meetconditie aan.'],
['Het motorhuis wordt warm.','Ventilatoropening afgedekt',{motor:81,shadow:51},['motor','current'],'Normale stroom en belasting met breed verwarmd motorhuis passen hier bij verminderde koeling.','Maak de virtuele ventilatie vrij.'],
['De grondplaat wordt opvallend warm.','Warmte-instraling van naburige bron',{shadow:78,motor:49},['shadow','load'],'De hoogste temperatuur ligt buiten de motor terwijl de belasting normaal blijft.','Schakel de virtuele naastgelegen warmtebron uit.'],
['Het lagerhuis warmt langzaam op.','Smeermiddelviscositeit te hoog',{bearing:64,contact:63,current:2.3,vibration:1},['contact','vibration'],'De contacttemperatuur stijgt zonder slijtagepiek. Er is extra weerstand bij vrijwel normale trilling.','Herstel de virtuele smeertoestand.'],
['De motor is heet en loopt ongelijk.','Interne wikkelingsverliezen',{motor:87,current:4.3,bearing:46,contact:45,connector:51},['motor','current','load'],'De stroom neemt toe bij een normaal lastkoppel. De warmte zit vooral bij de motor.','Vervang de virtuele motorwikkeling.']
]);

const systematic=system('systematisch','Systematisch storingzoeken','Onderzoek de overdracht tussen sensor, PLC, ventiel en cilinder.',
{target:'Aanwezig',input:'Aan',delay:.8,output:'Aan',coil:24,air:6,flow:80,position:'Uit',feedback:'Aan'},`
target|Object in station|Inspectie||0
input|PLC-ingang|Signaal||0
delay|Timerwaarde bij de opdracht|Tijd|s|1
output|PLC-uitgang|Signaal||1
coil|Ventielspoel|Spanning|V|2
air|Cilinderkamer|Druk|bar overdruk|3
flow|Piekdebiet|Debiet|NL/min|3
position|Werkelijke stangpositie|Inspectie||3
feedback|Eindstand aan besturing|Signaal||3
`,[
['De automatische cyclus blijft wachten op product.','Product ontbreekt aan de invoer',{target:'Afwezig',input:'Uit',delay:0,output:'Uit',coil:0,air:0,flow:0,position:'In',feedback:'Uit'},['target','input'],'Zowel het proces als de digitale ingang geven afwezig product aan.','Voer een virtueel product aan.'],
['De automatische cyclus blijft wachten op product.','Sensormontage mist het product',{input:'Uit',delay:0,output:'Uit',coil:0,air:0,flow:0,position:'In',feedback:'Uit'},['target','input'],'Het product is aanwezig, maar de PLC ziet het niet.','Stel de virtuele sensorpositie bij.'],
['De uitvoerstap begint niet binnen twee seconden.','Wachttijd verkeerd ingesteld',{delay:2,output:'Uit',coil:0,air:0,flow:0,position:'In',feedback:'Uit'},['delay','input'],'De ingang werkt. De tijdvoorwaarde haalt de gevraagde start nog niet.','Herstel de virtuele tijdsinstelling.'],
['De opdracht verschijnt, maar de cilinder beweegt niet.','Draad tussen uitgang en spoel onderbroken',{coil:0,air:0,flow:0,position:'In',feedback:'Uit'},['coil','output'],'De logica schakelt, maar de opdracht bereikt de spoel niet.','Herstel de virtuele bedrading.'],
['De opdracht verschijnt, maar de cilinder beweegt niet.','Hoofdleiding levert geen perslucht',{air:0,flow:0,position:'In',feedback:'Uit'},['air','coil'],'De spoel staat onder spanning, maar de aandrijving krijgt geen lucht.','Herstel de virtuele luchtvoorziening.'],
['De cilinder doet er te lang over.','Smoring beperkt de snelheid',{flow:18,position:'Halfweg',feedback:'Uit'},['flow','air'],'Druk is normaal. Het kleine debiet beperkt de snelheid.','Herstel de virtuele smoring.'],
['De cyclus wacht op de eindstand.','Eindschakelaar levert geen bevestiging',{feedback:'Uit'},['feedback','position'],'De stang bereikt de eindstand en de bevestiging ontbreekt.','Vervang de virtuele eindschakelaar.'],
['De cyclus wacht op de eindstand.','Werkstuk blokkeert de stang',{flow:45,position:'Halfweg',feedback:'Uit'},['flow','position'],'De stang komt fysiek niet bij de sensor. De eindstandmelding uit is daarom logisch.','Verwijder het virtuele blokkerende werkstuk.']
]);

export const systems=[electricalLab,motor,pneumatic,hydraulic,sensing,ladder,warmth,vibe,thermal,systematic];
