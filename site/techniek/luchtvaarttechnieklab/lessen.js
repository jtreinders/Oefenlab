import * as m from './model.js';
import {range as r,choice as c,measure as k,line as l,series as g} from './lesbouw.js';

const nasa = ['NASA Glenn · Beginner’s Guide to Aeronautics','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/'];
const faa = ['FAA · Pilot’s Handbook of Aeronautical Knowledge','https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak'];
const heli = ['FAA · Helicopter Flying Handbook','https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook'];
const turbine = ['Turbines en centrales · Straalmotor en Braytonkring','../turbinelab/#straalmotor/vrij'];
const wingMetrics = [k('lift','Liftkracht','kN',2),k('drag','Luchtweerstand','kN',2),k('cl','Liftcoëfficiënt Cₗ','',2),k('cd','Weerstandscoëfficiënt Cᴅ','',3),k('posStall','Positieve modelgrens voor overtrek','°')];
const wingGraphs = [
  g('Invalshoek','°',-20,32,'alpha',l('Liftcoëfficiënt Cₗ','',p=>m.aero(p).cl)),
  g('Invalshoek','°',-20,32,'alpha',l('Luchtweerstand','kN',p=>m.aero(p).drag))
];
const wingParts = [['Neuslijst','De afgeronde voorkant verdeelt de aankomende stroming rond het profiel.',132,177],
  ['Bovenzijde','De kleur duidt het kwalitatieve drukverschil aan. Bij positieve lift is de druk boven meestal lager.',324,136],
  ['Zog','De vleugel buigt de lucht af. Bij loslating ontstaat in het zog een breder gebied met wervels.',547,182]];

export const modules = [
  {
    id:'vleugelprofielen',code:'L1',title:'Vleugelprofielen en liftkracht',
    bijschrift:'De lijnen met stippen tonen hoe de lucht langs de vleugel stroomt.',
    summary:'Verander profiel en invalshoek. Kijk hoe de vleugel de lucht afbuigt en wanneer de stroming loslaat.',
    model:m.aero,inputs:[c('profile','Profiel','Gewelfd','Symmetrisch','Dun gewelfd'),r('alpha','Invalshoek',-20,32,1,7,'°'),r('speed','Luchtsnelheid',0,120,1,44,'m/s'),r('rho','Luchtdichtheid',.45,1.35,.025,1.225,'kg/m³'),r('area','Vleugeloppervlak',8,95,1,32,'m²')],
    metrics:wingMetrics,graphs:wingGraphs,parts:wingParts,
    presets:[['Zweven bij kleine hoek',{alpha:6,profile:'Gewelfd'}],['Symmetrisch op nul',{alpha:0,profile:'Symmetrisch'}],['Overtrek',{alpha:25}]],
    stapIds:['vleugel-lift','vleugel-welving','vleugel-loslaten'],
    steps:[['Lift bij kleine hoek','Het drukveld buigt de lucht af. De lucht oefent daardoor een tegengestelde kracht op de vleugel uit.',{alpha:6,profile:'Gewelfd'}],['Welving','Een gewelfd profiel kan bij nul graden lift leveren. Een symmetrisch profiel geeft in dit model dan nul lift.',{alpha:0,profile:'Symmetrisch'}],['Stromingsloslating','Bij grote invalshoek laat de stroming aan de zuigzijde los. De liftcoëfficiënt daalt en de weerstand groeit.',{alpha:25,profile:'Gewelfd'}]],
    research:['Vergelijk de drie profielen bij nul graden en gelijke snelheid.','Verdubbel de snelheid. Controleer of zowel lift als weerstand viervoudig wordt.','Zoek de modelgrens voor overtrekken en leg uit waarom Cₗ daarna daalt.'],
    quiz:['Hoe hangt positieve lift samen met de afbuiging van de lucht?','De vleugel buigt lucht naar beneden af','De lucht boven en onder moet tegelijk bij de achterrand zijn','De lucht wordt boven de vleugel stilgezet','Het drukveld versnelt en buigt de lucht af. Gelijke aankomsttijden spelen daarbij geen rol.'],
    limits:'Stukgewijs Cₗ-model met vaste profielparameters en een indicatieve weerstandspolair. De getekende drukverdeling en stroomlijnen zijn kwalitatief. Geen CFD, Machcorrectie, grond­effect of specifieke gemeten profielpolair.',sources:[nasa,faa]
  },
  {
    id:'vliegtuigkrachten',code:'L2',title:'Krachten op een vliegtuig',
    summary:'Kies een vliegbaan en onderzoek langs- en dwarskrachten tijdens stijgen, dalen en versnellen.',
    model:m.flight,initial:m.flightStart,advance:m.flightStep,restart:['speed','height'],
    inputs:[r('speed','Beginsnelheid',30,155,1,77,'m/s'),r('mass','Massa',8,46,1,20,'t'),r('height','Beginhoogte',0,12000,100,1500,'m'),r('density','Dichtheidsfactor t.o.v. standaardatmosfeer',80,120,1,100,'%'),r('alpha','Invalshoek',-10,25,1,7,'°'),r('path','Hoek van de vliegbaan',-14,14,1,0,'°'),r('throttle','Stuwopdracht',0,100,1,24,'%')],
    metrics:[k('speed','Vliegsnelheid','m/s',1),k('height','Hoogte','m',0),k('rho','Luchtdichtheid','kg/m³',3),k('lift','Lift','kN'),k('weight','Gewicht','kN'),k('drag','Weerstand','kN'),k('thrust','Stuwkracht','kN'),k('acceleration','Versnelling langs de baan','m/s²',2),k('normalNet','Netto dwarskracht omhoog','kN'),k('power','Stuwvermogen','kW',0),k('kinetic','Kinetische energie','MJ',1),k('potential','Zwaarte-energie','MJ',1)],
    graphs:[{x:'Tijd',unit:'s',history:true,lines:[l('Vliegsnelheid','m/s',(_,s)=>s.speed)]},
      {x:'Tijd',unit:'s',history:true,lines:[l('Vlieghoogte','m',(_,s)=>s.height)]}],
    presets:[['Horizontaal',{path:0}],['Stijgen',{path:8,throttle:50}],['Dalen en afremmen',{path:-4,throttle:0}]],
    parts:[['Liftvector','Lift staat loodrecht op de gekozen vliegbaan.',330,72],['Stuwvector','Stuwkracht ligt parallel aan de vliegbaan.',488,163],['Gewichtsvector','Gewicht wijst altijd verticaal omlaag.',335,267],['Weerstandsvector','Weerstand wijst tegen de beweging door de lucht in.',130,165]],
    stapIds:['kracht-baan','kracht-dwars','kracht-snelheid'],
    steps:[['Evenwijdig aan de baan','Stuwkracht en weerstand werken langs de baan. Bij stijgen heeft ook het gewicht een tegenwerkende component.',{path:8,throttle:45}],['Evenwicht in dwarsrichting','Ook bij een rechte baan moet de netto dwarskracht nul zijn om die baan werkelijk vast te houden.',{path:0,alpha:7}],['Snelheidsverandering','Als de langskracht positief is, neemt de snelheid toe. Lees de meter en bekijk de tijdgrafiek.',{throttle:65,path:0}]],
    research:['Zoek een stand waarin de langskracht dicht bij nul ligt.','Vergelijk bij dezelfde massa en invalshoek de lift op twee beginhoogtes.','Stel een stijgbaan in. Bereken de zwaartekrachtcomponent langs de baan en controleer met de meetwaarden.'],
    quiz:['Welke vector blijft verticaal als het vliegtuig stijgt?','Gewicht','Lift','Stuwkracht','Zwaartekracht wijst naar beneden, onafhankelijk van de vliegbaan.'],
    limits:'De leerling legt de baanhoek op. Alleen de langssnelheid volgt Newton. Dwarskracht wordt apart getoond als trimcontrole. Vaste vleugel, geen autopilot, motorhoogtekaart, vluchtlimieten of energiekosten buiten de mechanische balans.',sources:[nasa,faa]
  },
  {
    id:'stuurvlakken',code:'L3',title:'Stuurvlakken en vliegtuigbewegingen',
    summary:'Beweeg rolroeren, hoogteroer en richtingsroer. Kijk in perspectief hoe het toestel om drie assen draait.',
    model:m.controls,initial:m.controlsStart,advance:m.controlsStep,
    inputs:[r('aileron','Rolroeren',-25,25,1,12,'°'),r('elevator','Hoogteroer (− neus daalt / + neus stijgt)',-22,22,1,0,'°'),r('rudder','Richtingsroer',-25,25,1,0,'°'),r('speed','Luchtsnelheid',0,120,1,60,'m/s')],
    metrics:[k('roll','Rolhoek','°'),k('pitch','Stamphoek','°'),k('yaw','Gierhoek','°'),k('rollMoment','Rolmoment','kN·m',2),k('pitchMoment','Stampmoment','kN·m',2),k('yawMoment','Giermoment','kN·m',2)],
    graphs:[g('Luchtsnelheid','m/s',0,120,'speed',l('Rollen','kN·m',p=>m.controls(p).rollMoment),l('Stampen','kN·m',p=>m.controls(p).pitchMoment),l('Gieren','kN·m',p=>m.controls(p).yawMoment))],
    presets:[['Rollen',{aileron:21,elevator:0,rudder:0}],['Stampen',{aileron:0,elevator:19,rudder:0}],['Gieren',{aileron:0,elevator:0,rudder:-22}],['Vliegoefening · bocht inzetten',{aileron:12,elevator:5,rudder:7}]],
    parts:[['Rolroeren','Buiten op de vleugels bewegen deze vlakken tegengesteld. Daardoor ontstaat een rolmoment.',458,226],
      ['Hoogteroer','De vlakken achter op de horizontale staart veranderen de verticale staartkracht.',474,157],
      ['Richtingsroer','Het beweegbare deel van de verticale staart verandert de zijwaartse staartkracht.',443,107]],
    partPositions:(p,r)=>[[66,121,-5],[133,39,11],[133,0,46]].map(point=>m.controlsView(r,point).slice(0,2)),
    stapIds:['stuur-rollen','stuur-stampen','stuur-gieren'],
    steps:[['Rollen','De buitenste vlakken bewegen tegengesteld. De vleugels draaien om de langsas.',{aileron:22,elevator:0,rudder:0},{roll:24,pitch:0,yaw:0}],['Stampen','Het hoogteroer verandert de staartkracht. De neus draait om de dwarsas.',{aileron:0,elevator:18,rudder:0},{roll:0,pitch:19,yaw:0}],['Gieren','Het richtingsroer maakt een zijwaartse kracht bij de staart. De neus draait om de topas.',{aileron:0,elevator:0,rudder:20},{roll:0,pitch:0,yaw:28}]],
    research:['Geef precies één roer uitslag. Benoem de bijbehorende draai-as.','Probeer vanuit de bochtoefening een rolhoek rond 20° te bereiken en daarna weer horizontaal te gaan.','Vergelijk het rolmoment bij 30 en 60 m/s. Verklaar het verschil met dynamische druk.'],
    quiz:['Welke vlakken zijn het belangrijkste voor een rolmoment?','De rolroeren','Het richtingsroer','Het hoogteroer','Tegengestelde rolroeruitslag maakt de verticale krachten op de twee vleugels ongelijk.'],
    limits:'Orthografische projectie van een eigen vereenvoudigd 3D-model. Momenten groeien lineair met roeruitslag en met dynamische druk. De houding reageert gedempt op begrensde doelen. Geen volledige vlucht­dynamica, neveneffecten of besturingsadvies.',sources:[faa]
  },
  {
    id:'flaps-slats-spoilers',code:'L4',title:'Flaps, slats en spoilers',
    bijschrift:'De lijnen met stippen tonen hoe de lucht langs de vleugel stroomt.',
    summary:'Bouw een start- of landingsconfiguratie en lees de wijziging in lift, weerstand en overtrekgrens.',
    model:p=>m.aero({...p,profile:'Gewelfd',area:46,rho:1.225}),
    inputs:[r('alpha','Invalshoek',-18,32,1,8,'°'),r('speed','Luchtsnelheid',0,88,1,46,'m/s'),r('flap','Flapuitslag',0,40,1,18,'°'),r('slat','Slatstand',0,25,1,12,'°'),r('spoiler','Spoileruitslag',0,60,1,0,'°')],
    metrics:wingMetrics,
    graphs:[g('Invalshoek','°',-20,32,'alpha',l('Huidige stand','',p=>m.aero({...p,profile:'Gewelfd',area:46,rho:1.225}).cl),l('Schone vleugel','',p=>m.aero({...p,profile:'Gewelfd',area:46,rho:1.225,flap:0,slat:0,spoiler:0}).cl)),
      g('Invalshoek','°',-20,32,'alpha',l('Huidige stand','',p=>m.aero({...p,profile:'Gewelfd',area:46,rho:1.225}).cd),l('Schone vleugel','',p=>m.aero({...p,profile:'Gewelfd',area:46,rho:1.225,flap:0,slat:0,spoiler:0}).cd))],
    presets:[['Schoon',{flap:0,slat:0,spoiler:0}],['Start',{flap:16,slat:14,spoiler:0}],['Nadering',{flap:36,slat:25,spoiler:0}],['Na touchdown',{flap:36,slat:25,spoiler:55}]],
    parts:[['Slat','De beweegbare neuslijst kan de stroming bij grotere invalshoeken langer vast laten liggen.',137,173],['Flap','De uitgeschoven klep aan de achterrand vergroot welving en lift, maar geeft ook extra weerstand.',474,189],['Spoiler','Een opstaande plaat op de bovenzijde verstoort de stroming en verlaagt lift.',371,138]],
    stapIds:['flap-start','flap-landing','flap-spoiler'],
    steps:[['Startstand','Een beperkte flapstand verhoogt de lift bij lage snelheid.',{flap:16,slat:14,spoiler:0}],['Landingsstand','Meer flap geeft lift én weerstand. Slats stellen overtrekken in het model uit.',{flap:36,slat:25,spoiler:0}],['Spoiler omhoog','Bij touchdown vermindert spoileruitslag de lift. Meer gewicht komt op de wielen.',{flap:36,slat:25,spoiler:55}]],
    research:['Vergelijk Cₗ en Cᴅ tussen start en schoon.','Zoek met en zonder slats bij welke invalshoek Cₗ begint te dalen.','Gebruik beide grafieken om de afweging tussen hoge lift bij nadering en lage lift op de baan te beschrijven.'],
    quiz:['Welk onderdeel laat na touchdown bewust lift wegvallen?','De spoiler','De slat','De flap','De spoiler onderbreekt de stroming boven de vleugel, zodat de wielen meer verticale belasting krijgen.'],
    limits:'Uitslagen schuiven vaste lift- en weerstandsdelen en de overtrekgrens. Kinematisch getekende kleppen en kwalitatieve stroming. Geen fabrikantgegevens, structurele begrenzing of landingsadvies.',sources:[faa]
  },
  {
    id:'straalmotoren',code:'L5',title:'Straalmotoren',
    summary:'Volg kernlucht en bypasslucht langs de motortrappen. Vergelijk turbojet, turbofan en turboprop.',
    model:m.jet,inputs:[c('type','Motortype','Turbofan','Turbojet','Turboprop'),r('bypass','Bypassverhouding turbofan',0,12,.5,6),r('flow','Luchtinlaat (kern + bypass bij turbofan)',10,145,5,85,'kg/s'),r('speed','Vliegsnelheid',0,245,5,110,'m/s'),r('height','Hoogte',0,12000,250,2500,'m'),r('throttle','Brandstoftoevoer',0,100,5,70,'%'),r('ratio','Drukverhouding compressor',3,35,1,14),r('hot','Temperatuur na verbranding',750,1600,25,1250,'°C'),c('cycle','Braytonkring','Werkelijk','Ideaal')],
    metrics:[{...k('thrust','Netto stuwkracht','kN',2),read:r=>r.thrust/1000},k('core','Kernluchtdebiet','kg/s',1),k('coreExit','Kernuitlaatsnelheid','m/s',1),k('secondaryExit','Snelheid van tweede stroom','m/s',1),k('effect','Nuttig stuwvermogen / brandstofvermogen','%',2),{...k('cycle','Braytonrendement','%',1),read:r=>r.cycle.efficiency*100}],
    graphs:[{x:'Toestand (1 inlaat · 2 compressor · 3 brander · 4 expansie)',unit:'',points:[1,2,3,4],lines:[l('Temperatuur','K',(p,_,x)=>m.jet(p).cycle.temperatures[x-1])]},
      {x:'Toestand (1 inlaat · 2 compressor · 3 brander · 4 expansie)',unit:'',points:[1,2,3,4],lines:[l('Absolute druk','kPa',(p,_,x)=>m.jet(p).pressures[x-1])]},
      {x:'Relatieve entropie',unit:'kJ/(kg·K)',trajectory:p=>{const points=m.jet(p).ts;return [...points,points[0]];},
        lines:[l('Braytonkring · temperatuur','K',()=>null)]},
      g('Vliegsnelheid','m/s',0,245,'speed',l('Kernuitlaat','m/s',p=>m.jet(p).coreExit),l('Bypass / zog','m/s',p=>m.jet(p).secondaryExit)),
      {x:'Drukverhouding compressor',unit:'',min:3,max:35,key:'ratio',lines:[l('Braytonrendement','%',p=>m.jet(p).cycle.efficiency*100)]}],
    presets:[['Turbojet',{type:'Turbojet'}],['Hoge bypass',{type:'Turbofan',bypass:10}],['Turboprop',{type:'Turboprop'}]],
    parts:[['Inlaat en fan','De inlaat leidt lucht naar de kern. Bij een turbofan stroomt een deel om de kern heen.',124,170],['Compressor','Bewegende en vaste schoepen verhogen stapsgewijs de druk.',250,164],['Verbrandingskamer','Brandstof verwarmt de perslucht.',355,173],['Turbine','Expansie levert vermogen aan compressor, fan of propeller.',449,171],['Uitlaat','De snelheidsverandering van kern- en bypasslucht bepaalt samen met de massastroom de stuwkracht.',541,176]],
    stapIds:['straal-comprimeren','straal-turbine','straal-bypass'],
    steps:[['Comprimeren','De compressor verhoogt zowel druk als temperatuur. Bekijk toestand 1 en 2.',{type:'Turbojet',ratio:15}],['Verwarmen en expanderen','Warmtetoevoer volgt op de compressie. De turbine onttrekt asarbeid aan het hete gas.',{type:'Turbofan',bypass:6,hot:1325}],['Kern en bypass','De fan geeft een tweede luchtstroom impuls. De turboprop draagt het meeste nuttige vermogen via zijn propeller over.',{type:'Turboprop'}]],
    research:['Vergelijk de kern- en tweede uitstroom bij de drie typen.','Houd totale inlaatmassastroom gelijk. Verander bypass en controleer de kernmassastroom met ṁkern = ṁtotaal/(1+B).','Leg met toestandspunten uit wat een grotere drukverhouding doet met ideale compressorarbeid en Braytonrendement.'],
    quiz:['Welk onderdeel drijft de compressor aan?','De turbine via de as','De uitlaat via tegendruk','De inlaat zonder as','De turbine haalt vermogen uit het hete stromende gas om de compressor via de as aan te drijven.'],
    limits:'Hergebruikt de impulsbalans uit Turbines en centrales en luchtstandaard-Braytonmodel met constante cₚ. Kring en stuwkracht zijn twee parallelle benaderingen. Geen componentkaarten, toerentalregeling, drukstuwkracht of motorprestaties voor echte vliegtuigen.',sources:[turbine,['Stoom en warmte · thermische processen','../stoomlab/'],nasa]
  },
  {
    id:'propellervliegtuigen',code:'L6',title:'Propellervliegtuigen',
    bijschrift:'De lijnen met stippen tonen hoe de lucht langs de propeller stroomt.',
    summary:'Stem bladhoek op snelheid af. Vergelijk de aandrijving door een zuigermotor, turboprop en straalreferentie.',
    model:m.propeller,
    inputs:[c('type','Motortype','Zuigermotor','Turboprop'),r('rpm','Toerental propeller',0,2600,50,1750,'omw/min'),r('blade','Bladhoek op 72% straal',5,46,1,29,'°'),r('diameter','Diameter',1.6,4.2,.1,2.7,'m'),r('speed','Vliegsnelheid',0,145,1,48,'m/s'),r('throttle','Vermogensvraag',0,100,5,75,'%'),r('height','Hoogte',0,10000,250,1000,'m')],
    metrics:[k('thrust','Stuwkracht','kN',2),k('power','Asvermogen','kW',1),k('torque','Askoppel','N·m',0),k('induced','Snelheidstoename op schijf','m/s',2),k('efficiency','As naar nuttig stuwvermogen','%',1)],
    graphs:[g('Vliegsnelheid','m/s',0,145,'speed',l('Propeller · as naar stuwvermogen','%',p=>m.propeller(p).efficiency),l('Ideale straalreferentie · straal naar stuwvermogen','%',p=>200*p.speed/(2*p.speed+220)))],
    presets:[['Statische stuwproef',{speed:0}],['Grove spoed',{blade:42,speed:83}],['Turboprop',{type:'Turboprop',blade:36}]],
    parts:[['Propellerblad','De bladhoek bepaalt de geometrische spoed. Bij hogere vliegsnelheid kan een grovere stand nuttig zijn.',275,106],['As en naaf','Askoppel maal hoeksnelheid geeft asvermogen. De naaf draagt het koppel over op de bladen.',286,177],['Slipstroom','De propeller versnelt lucht. Het zog achter de propeller is smaller dan de invangstroom.',504,197]],
    stapIds:['prop-stil','prop-spoed','prop-turbo'],
    steps:[['Stuwkracht bij stilstand','De propeller versnelt lucht naar achteren. In stilstand is F × v nul.',{speed:0}],['Grovere spoed','Bij hogere snelheid kan een grotere bladhoek de koppeling met de lucht verbeteren.',{blade:42,speed:79}],['Turboprop','Een turbine levert asvermogen aan de propeller. Een straalmotor levert direct impuls via de uitlaat.',{type:'Turboprop',blade:38}]],
    research:['Zoek bij welke snelheid de fijnere spoed geen positieve stuwkracht meer geeft.','Bereken asvermogen uit gemeten koppel en toerental bij twee standen.','Vergelijk de rendementscurven binnen hun verschillende systeemgrenzen. Benoem de verliezen die de ideale straalreferentie weglaat.'],
    quiz:['Wat volgt uit askoppel maal hoeksnelheid?','Asvermogen','Vleugeloppervlak','Luchtdichtheid','P = Qω. Voor ω in radialen per seconde en Q in N·m krijg je watt.'],
    limits:'Actuatorschijf met een schematische factor voor bladkoppeling. Geen bladbelasting, compressibiliteit of windmilling. Straalreferentie heeft een vaste snelheidstoename van 220 m/s en vergelijkt uitsluitend omzetting van straalenergie naar nuttig voortstuwingsvermogen.',sources:[nasa,turbine]
  },
  {
    id:'helikoptertechniek',code:'L7',title:'Helikoptertechniek',
    summary:'Bedien de collectieve en cyclische bladverstelling. Volg de vaste en meedraaiende ring van de tuimelschijf.',
    model:m.rotor,inputs:[c('layout','Rotorconfiguratie','Hoofdrotor + staartrotor','Coaxiaal'),c('mode','Vluchttoestand','Aangedreven','Autorotatie'),r('collective','Collectieve bladhoek',0,15,.5,9,'°'),r('cyclic','Cyclisch voor/achter',-9,9,.5,4,'°'),r('lateral','Cyclisch links/rechts',-9,9,.5,0,'°'),r('rpm','Hoofdrotor toerental',230,480,5,390,'omw/min'),r('mass','Massa',500,2400,25,1360,'kg'),r('descent','Opstroming in autorotatie',0,15,.5,8,'m/s')],
    metrics:[k('axial','Verticale lift','kN',2),k('horizontal','Horizontale rotorkracht','kN',2),k('weight','Gewicht','kN',2),k('climb','Verticale versnelling','m/s²',2),k('power','Aangedreven rotorvermogen','kW',1),k('torque','Rotorkoppel','kN·m',2),k('tail','Staartstuwkracht','kN',2),k('autoPower','Beschikbaar uit opstroming (indicatie)','kW',1),k('autoLoss','Geïnduceerde en profielvraag','kW',1)],
    graphs:[g('Collectieve bladhoek','°',0,15,'collective',l('Verticale lift','kN',p=>m.rotor(p).axial),l('Gewicht','kN',p=>m.rotor(p).weight))],
    presets:[['Zweven zoeken',{cyclic:0,lateral:0,collective:7}],['Voorwaartse kracht',{cyclic:8,lateral:0}],['Coaxiaal',{layout:'Coaxiaal',collective:5}],['Autorotatie',{mode:'Autorotatie',collective:3,descent:9}]],
    parts:[['Vaste ring','De buitenring draait niet mee. Actuatoren verplaatsen en kantelen het vlak.',323,228],['Meedraaiende ring','De binnenring draait met de mast in hetzelfde gekantelde vlak. Elke aansluiting volgt die hoogte tijdens een omwenteling.',333,213],['Bladstangen','De stangen lopen naar de bladhevels en veranderen de bladhoek met de omlooppositie.',394,153],['Staartrotor','De staartrotor levert dwarskracht tegen reactiekoppel. Coaxiale rotoren draaien in tegengestelde richting.',202,297]],
    stapIds:['heli-collectief','heli-cyclisch','heli-koppel'],
    steps:[['Collectief','De ringen gaan samen omhoog. Alle bladhoeken krijgen dezelfde verhoging.',{collective:13,cyclic:0,lateral:0}],['Cyclisch','De ringen liggen in hetzelfde gekantelde vlak. Een meedraaiende bladstang komt één keer per omwenteling hoog en één keer laag.',{collective:8,cyclic:8,lateral:5}],['Reactiekoppel en autorotatie','Een aangedreven rotor oefent reactiekoppel uit op de romp. Bij autorotatie komt energie uit opstromende lucht in plaats van uit de motor.',{mode:'Autorotatie',collective:3,descent:10}]],
    research:['Pauzeer en stap een omwenteling door met alleen collectief en daarna met cyclisch. Vergelijk twee tegenoverliggende stangen.','Zoek de bladhoek waarbij verticale lift en gewicht ongeveer gelijk zijn.','Vergelijk koppelcompensatie van enkelvoudige en coaxiale rotoren. Vergelijk bij autorotatie de indicatieve vraag en opstromingsbijdrage.'],
    quiz:['Wat doet de vaste ring bij cyclische verstelling?','Hij kantelt en draait niet mee','Hij draait even snel als de rotor','Hij trekt alle bladen evenveel omhoog','De vaste ring bepaalt het vlak. De meedraaiende ring volgt dat vlak met één hoge en één lage zijde.'],
    limits:'Mechanische tuimelschijf met gedeeld gekanteld vlak en periodieke bladstand. Rotorkracht volgt een schijfbenadering met aangenomen coëfficiënten. Autorotatie toont een energiebalans bij gekozen opstroming en opgelegd toerental. Geen azimutale bladaerodynamica, dynamische fasevertraging of autorotatieprocedure.',sources:[heli,nasa]
  },
  {
    id:'landingsgestellen',code:'L8',title:'Landingsgestellen en vliegtuigremmen',
    summary:'Klap het onderstel uit en start een landingsproef. Vergelijk hydrauliek, demping en remkracht.',
    model:m.landing,initial:m.gearStart,advance:m.gearStep,restart:['speed'],
    action:['Start landingsproef',s=>s.deploy>=.99 ? {...s,land:true} : s,'Klap het landingsgestel eerst helemaal uit.'],
    inputs:[c('gear','Landingsgestel','Uit','In'),c('runway','Baan','Droog','Nat','Glad'),c('skid','Antiskid','Aan','Uit'),c('spoiler','Spoilers','In','Uit'),c('reverse','Omgekeerde stuwkracht','Aan','Uit'),r('mass','Massa',10,72,1,34,'t'),r('speed','Snelheid bij touchdown',30,95,1,60,'m/s'),r('sink','Daalsnelheid bij touchdown',.3,3,.1,1.4,'m/s'),r('pressure','Druk in de hydraulische cilinder',65,250,5,165,'bar'),r('brake','Remopdracht',0,100,5,70,'%')],
    metrics:[k('speed','Baansnelheid','m/s',1),k('wheelLoad','Verticale wielbelasting','kN',1),k('force','Cilinderkracht','kN',1),k('stroke','Geschatte veerweg bij impact','m',2),k('brake','Wielremkracht','kN',1),k('reverse','Omgekeerde stuwkracht','kN',1),k('stop','Resterende stopafstand','m',0),k('distance','Afgelegd op de baan','m',0)],
    graphs:[g('Snelheid bij touchdown','m/s',0,95,'speed',l('Stopafstand','m',p=>m.landing(p).stop)),
      {x:'Tijd',unit:'s',history:true,lines:[l('Baansnelheid','m/s',(_,s)=>s.speed)]}],
    presets:[['Gestel intrekken',{gear:'In'}],['Droge baan',{gear:'Uit',runway:'Droog',skid:'Aan',spoiler:'Uit',reverse:'Aan'}],['Natte baan zonder antiskid',{gear:'Uit',runway:'Nat',skid:'Uit',spoiler:'Uit',reverse:'Uit'}]],
    parts:[['Hydraulische cilinder','Druk maal zuigeroppervlak geeft kracht. De cilinder beweegt het stangenstelsel.',295,156],['Oleo-veerpoot','Gas wordt samengedrukt en veert terug. Olie door een kleine opening dempt de beweging.',339,199],['Geremd wiel','De rem zet bewegingsenergie om in warmte. Antiskid beperkt wegschuiven door bij te veel slip remdruk terug te nemen.',355,277]],
    stapIds:['landing-uitklappen','landing-demping','landing-remmen'],
    steps:[['Uitklappen','De cilinder brengt de scharnierende poten uit hun bergpositie.',{gear:'Uit'}],['Schokdemping','Veren vangen de eerste indrukking op. Demping remt in- en uitveren.',{sink:2.2,pressure:160},{deploy:1,speed:57,distance:0,land:true,elapsed:.22}],['Remmen','Spoilers verhogen de wielbelasting. Antiskid behoudt remkracht op een gladder oppervlak.',{runway:'Nat',skid:'Aan',spoiler:'Uit',reverse:'Aan'}]],
    research:['Vergelijk indrukking bij twee daalsnelheden.','Herhaal de stopproef op een droge en een natte baan. Houd andere instellingen gelijk.','Vergelijk antiskid, spoilers en omgekeerde stuwkracht afzonderlijk. Verklaar waarom de modelafstand v² volgt bij vaste vertraging.'],
    quiz:['Hoe helpen spoilers het wielremsysteem?','De belasting op de wielen stijgt','De wielen worden boven de baan getild','De hydraulische leiding wordt langer','Minder lift betekent meer belasting op de wielen. Daardoor kan de band meer remkracht overbrengen.'],
    limits:'Schematisch stangenstelsel, een energiebenadering voor indrukking en constante remvertraging. Antiskid gebruikt een vereenvoudigde slipfactor. Geen remtemperatuur, baanhelling, hydroplaning of fabrikant- en vlieggegevens.',sources:[faa,['Hydraulieklab · Cilinderkrachten','../hydraulieklab/']]
  },
  {
    id:'cabinedruk',code:'L9',title:'Cabinedruk en vliegtuigsystemen',
    summary:'Verander hoogte en toevoer. Volg hoe de uitstroomklep de druk in de cabine regelt.',
    model:m.cabin,initial:m.cabinStart,advance:m.cabinStep,timeScale:6,
    inputs:[c('mode','Regelstand','Automatisch','Handmatig'),r('height','Vlieghoogte',0,13000,100,9500,'m'),r('target','Doel cabinehoogte',0,4000,100,2300,'m'),r('supply','Luchttoevoer',0,100,5,65,'%'),r('valve','Handmatige uitstroomklep',0,100,5,44,'%'),r('temp','Temperatuurinstelling',16,29,1,22,'°C')],
    metrics:[k('outside','Buitenluchtdruk','kPa',1),k('pressure','Cabinedruk','kPa',1),k('delta','Drukverschil','kPa',1),k('target','Begrensd drukdoel','kPa',1),{...k('opening','Openingsgraad uitstroomklep','%',0),read:r=>r.opening*100},k('temperature','Cabinetemperatuur','°C',1),k('supply','Toevoer · modelequivalent','kPa/s',2),k('outflow','Uitstroom · modelequivalent','kPa/s',2),k('stress','Indicatieve omtrekspanning','MPa',1)],
    graphs:[{x:'Tijd',unit:'s',history:true,lines:[l('Cabinedruk','kPa',(_,s)=>s.pressure),l('Buitendruk','kPa',p=>m.atmosphere(p.height).pressure)]},
      {x:'Tijd',unit:'s',history:true,lines:[l('Vlieghoogte','m',p=>p.height)]},
      g('Vlieghoogte','m',0,13000,'height',l('Buitendruk','kPa',p=>m.atmosphere(p.height).pressure),l('Doeldruk','kPa',p=>m.cabin(p).target))],
    presets:[['Op de grond',{height:0,mode:'Automatisch'}],['Kruishoogte',{height:10800,mode:'Automatisch',target:2400}],['Klep open',{height:10800,mode:'Handmatig',valve:85}]],
    parts:[['Drukcabine','De romp ondervindt trekkracht door hogere druk aan de binnenzijde.',278,133],['Luchttoevoer','Inkomende verse lucht draagt bij aan ventilatie en beïnvloedt druk.',166,225],['Uitstroomklep','De regelaar verandert deze opening om de druk in de buurt van het doel te houden.',481,223]],
    stapIds:['cabine-buiten','cabine-verschil','cabine-regeling'],
    steps:[['Buitenlucht wordt ijler','Bij grotere vlieghoogte daalt de buitenluchtdruk.',{height:10800},{pressure:81,temperature:22}],['Drukverschil','De overdruk belast de romp. Bij een grotere overdruk stijgt de omtrekspanning.',{height:10000},{pressure:83,temperature:22}],['Terugkoppeling','Bij een druk boven het doel geeft de regeling meer uitstroom. De klep is begrensd tussen dicht en open.',{height:10000,mode:'Automatisch',target:2500},{pressure:94,temperature:22}]],
    research:['Meet buitenluchtdruk op 0, 5 en 10 km en beschrijf de vorm van de grafiek.','Vergelijk de drukrespons van automatische en handmatige stand na dezelfde hoogtestap.','Vergelijk cabine-overdruk en omtrekspanning op twee hoogtes met gelijk drukdoel. Onderzoek een doel dat door de overdrukgrens onbereikbaar wordt.'],
    quiz:['Wat doet de automatische uitstroomklep bij te hoge cabinedruk?','Verder openen als dat kan','Altijd dicht gaan','De buitenluchtdruk verhogen','Een grotere opening laat meer lucht uitstromen en verlaagt de cabinedruk.'],
    limits:'Standaardatmosfeer tot 13 km. Cabine als één volume met genormaliseerde drukstromen, lekkage en thermische eerste orde. Begrensd drukdoel en P-correctie. Spanningsschatting Δp·r/t voor een dunne cilindrische schaal met r = 2,15 m en t = 3,2 mm. Geen rompcertificering, gasmengsel, vocht of decomp­ressi­edynamica.',sources:[faa,['Regeltechniek · Terugkoppeling','../regeltechnieklab/']]
  },
  {
    id:'vluchtfasen',code:'L10',title:'Krachten per vluchtfase',
    summary:'Volg een vlucht van start tot uitrol. Vergelijk in elke fase lift, gewicht, stuwkracht en weerstand.',
    model:m.phase,
    inputs:[c('fase','Fase van de vlucht','Startrol','Klim','Kruisvlucht','Daling','Nadering','Uitrol'),r('mass','Massa',45,78,1,64,'t'),r('factor','Snelheid t.o.v. normaal in deze fase',70,120,1,100,'%')],
    metrics:[k('lift','Lift','kN',0),k('weight','Gewicht','kN',0),k('thrust','Stuwkracht','kN',0),k('drag','Weerstand','kN',0),k('wheel','Kracht op de wielen','kN',0),k('accel','Versnelling langs de baan','m/s²',2),k('speed','Snelheid','m/s',0),k('height','Hoogte','m',0),k('alpha','Invalshoek','°',1),k('margin','Snelheid boven de overtreksnelheid','%',0),k('ratio','Lift gedeeld door weerstand','',1)],
    graphs:[g('Snelheid t.o.v. normaal','%',70,120,'factor',l('Stuwkracht','kN',p=>m.phase(p).thrust),l('Weerstand','kN',p=>m.phase(p).drag)),
      g('Massa','t',45,78,'mass',l('Lift','kN',p=>m.phase(p).lift),l('Gewicht','kN',p=>m.phase(p).weight))],
    presets:[['Startrol',{fase:'Startrol'}],['Klim',{fase:'Klim'}],['Kruisvlucht',{fase:'Kruisvlucht'}],['Daling',{fase:'Daling'}],['Nadering',{fase:'Nadering'}],['Uitrol',{fase:'Uitrol'}],['Te langzaam bij de nadering',{fase:'Nadering',factor:75}]],
    parts:[['Lift','Staat loodrecht op de vliegbaan. In de klim en de daling is de lift iets kleiner dan het gewicht.',300,150],['Gewicht','Wijst altijd recht naar beneden. Tijdens de vlucht wordt het vliegtuig lichter, omdat er brandstof op gaat.',300,290],['Stuwkracht','De motoren duwen lucht naar achteren. In de klim is de stuwkracht groter dan de weerstand.',400,205],['Weerstand','De lucht remt het vliegtuig af. Flaps, wielen en spoilers maken de weerstand groter.',190,205],['Vluchtprofiel','De stip laat zien in welke fase het vliegtuig is.',320,40]],
    partPositions:(p,r)=>{const i=Object.keys(m.phases).indexOf(p.fase);const f=m.phases[p.fase].path*Math.PI/180;return [[272,m.phases[p.fase].ground?182:142],[272,300],[486,240-184*Math.sin(f)],[92,240+202*Math.sin(f)],[[70,58],[165,45],[300,24],[430,40],[520,52],[600,58]][i]];},
    stapIds:['fase-start','fase-klim','fase-kruis','fase-nadering','fase-uitrol'],
    steps:[['Startrol: snelheid maken','De motoren geven veel stuwkracht. De lift is nog te klein om op te stijgen. De wielen dragen de rest van het gewicht. Hoe sneller het vliegtuig rijdt, hoe minder de wielen dragen.',{fase:'Startrol'}],['Klim: extra stuwkracht','Een vliegtuig klimt met vaste snelheid door extra stuwkracht, niet door extra lift. Een deel van het gewicht trekt nu naar achteren. De motoren moeten dat deel ook overwinnen.',{fase:'Klim'}],['Kruisvlucht: evenwicht','Lift en gewicht zijn even groot. Stuwkracht en weerstand ook. De snelheid en de hoogte blijven gelijk. De lucht is hier ijl, dus vliegt het toestel heel snel.',{fase:'Kruisvlucht'}],['Nadering: langzaam met flaps','Het vliegtuig vliegt langzaam. Flaps en slats zorgen toch voor genoeg lift. Ze geven ook veel weerstand. De motoren blijven daarom draaien, ook al daalt het vliegtuig.',{fase:'Nadering'}],['Uitrol: gewicht op de wielen','De spoilers halen de lift weg. De wielen dragen nu bijna het hele gewicht. Daardoor hebben de banden grip en kunnen ze goed remmen.',{fase:'Uitrol'}]],
    research:['Zet de zes fasen in een tabel. Noteer lift, gewicht, stuwkracht en weerstand.','Vergelijk stuwkracht en weerstand in de klim en in de daling. Verklaar het verschil met het gewicht.','Verlaag de snelheid in de nadering tot het vliegtuig overtrekt. Bereken met de liftformule hoe die snelheid verandert bij 20% meer massa.'],
    quiz:['Een vliegtuig klimt met vaste snelheid. Hoe groot is de lift?','Iets kleiner dan het gewicht','Veel groter dan het gewicht','Precies nul','De lift hoeft alleen het deel van het gewicht loodrecht op de baan te dragen. De stuwkracht draagt de rest.'],
    limits:'Fictief passagiersvliegtuig met een vleugel van 122 m². Elke fase is één moment met vaste snelheid en rechte baan; op de grond ligt de stand van de vleugel vast. Snelheden, flapstanden en stuwkracht zijn ronde onderwijswaarden. De pijlen van stuwkracht en weerstand zijn langs hun werklijn verschoven naar neus en staart en hebben een eigen schaal. Bij te weinig snelheid laat het model alleen zien dat de lift tekortschiet. Geen wind, overgang tussen fasen, omkeerstuwkracht of vliegadvies.',sources:[nasa,faa]
  }
];
