import * as m from './model.js';
import {range as r,choice as c,measure as k,line as l,series as g} from './lesbouw.js';

const arch = ['OpenStax · Archimedes','https://openstax.org/books/physics/pages/11-2-archimedes-principle-and-buoyancy'];
const ittc = ['ITTC · Recommended procedures','https://www.ittc.info/quality-systems/'];
const stability = ['FAO · Safety practices related to small fishing vessel stability','https://www.fao.org/4/i0625e/i0625e00.htm'];
const fluid = ['OpenStax · Fluids, density and pressure','https://openstax.org/books/physics/pages/11-1-fluids-density-and-pressure'];
const pumps = ['Pompen · Cavitatie','../pompenlab/#cavitatie/vrij'];
const engines = ['Motorenlab · Motortypen en krukmechanisme','../motorenlab/'];

export const modules = [
  {
    id:'drijfvermogen', code:'S1', title:'Drijfvermogen en waterverplaatsing',
    summary:'Breng lading aan boord. Lees af hoeveel water de romp verdringt en vergelijk zoet en zout water.',
    model:m.flotation, inputs:[c('type','Scheepstype','Vrachtschip','Tanker','Containerschip'),r('ship','Leeg schip',3000,24000,500,12500,'t'),r('cargo','Lading',0,22000,500,6500,'t'),r('volume','Rompvolume tot dek',12000,50000,500,32000,'m³'),r('rho','Waterdichtheid',990,1035,1,1025,'kg/m³')],
    metrics:[k('draft','Diepgang','m',2),k('displaced','Waterverplaatsing','m³',0),k('lift','Opwaartse kracht','MN',2),k('weight','Gewicht','MN',2),k('margin','Massamarge tot dek','t',0)],
    graphs:[g('Lading','t',0,22000,'cargo',l('Zoet water','m',p=>m.flotation({...p,rho:1000}).draft),l('Zout water','m',p=>m.flotation({...p,rho:1025}).draft))],
    presets:[['Zoet water',{rho:1000}],['Zout water',{rho:1025}],['Romp overbelast',{volume:14000,cargo:13000}]],
    // De romp zakt mee met de diepgang; de punten bewegen mee (zelfde verschuiving als flotation() in beeld.js).
    partPositions:(p,r)=>{const shift=235-171-82*(1-r.draft/r.height);return [[470,235],[350,202+shift],[300,Math.round((235+254+shift)/2)+3]];},
    parts:[['Waterlijn','Op deze hoogte kruist het wateroppervlak de romp.',392,214],['Laadruim','Extra lading verhoogt het gewicht. De waterlijn komt hoger op de romp te liggen.',310,145],['Onderwaterschip','Het volume onder water bepaalt de opwaartse kracht.',420,259]],
    stapIds:['drijf-evenwicht','drijf-zout','drijf-dek'],
    steps:[['Drijvend evenwicht','Bij evenwicht zijn opwaartse kracht en gewicht even groot.',{rho:1000,cargo:5000}],['Zout water','Elke kubieke meter zout water heeft meer massa. Voor hetzelfde schip is minder volume onder water nodig.',{rho:1025,cargo:5000}],['Dekrand bereikt','Als de volledige modelromp onder water zou zitten, kan de opwaartse kracht niet verder groeien.',{volume:14000,cargo:13000}]],
    research:['Houd alle massa’s gelijk. Meet het verschil in diepgang tussen zoet en zout water.','Bereken V = m/ρ voor twee ladingen. Vergelijk met de meetkaart.','Verklein het rompvolume tot de massamarge nul kruist. Verklaar het plateau in de grafiek.'],
    quiz:['Hetzelfde schip vaart van zoet naar zout water. Wat gebeurt met de diepgang?','Die neemt af','Die neemt toe','Die blijft gelijk','De grotere dichtheid geeft dezelfde opwaartse kracht bij minder verdrongen volume.'],
    limits:'De waterlijnoppervlakte groeit lineair met diepgang. De vormfactor verschilt per scheepstype. F = ρgV. Bij overbelasting stopt de volumeberekening aan de dekrand. Het zinkproces ontbreekt.', sources:[arch]
  },
  {
    id:'stabiliteit', code:'S2', title:'Stabiliteit van schepen',
    summary:'Kantel een dwarsdoorsnede en volg het zwaartepunt G, drukkingspunt B en metacentrum M.',
    model:m.stability, inputs:[r('cargo','Lading',0,10000,500,3500,'t'),r('height','Hoogte van de lading',2,14,.5,8,'m'),r('offset','Lading naar stuurboord',-4,4,.25,0,'m'),r('fill','Tank gevuld',0,100,5,45,'%'),r('heel','Helling naar stuurboord',-30,30,1,12,'°')],
    metrics:[k('kg','Zwaartepunthoogte KG','m',2),k('kb','Drukkingspunthoogte KB','m',2),k('km','Metacentrumhoogte KM','m',2),k('fsc','Vrije-vloeistofcorrectie','m',2),k('gm','Effectieve GM','m',2),k('gz','Oprichtende arm GZ','m',2),k('moment','Tegenmoment bij positieve helling','MN·m',2)],
    graphs:[g('Helling','°',-30,30,'heel',l('Oprichtende arm','m',p=>m.stability(p).gz)),g('Helling','°',-30,30,'heel',l('Oprichtend moment','MN·m',p=>m.stability(p).moment))],
    presets:[['Lege tank',{fill:0}],['Brede slappe tank',{fill:50}],['Lading verschuift',{offset:3.5,heel:8,height:12}]],
    // G, B en M liggen waar stability() in beeld.js ze tekent, inclusief de helling.
    partPositions:(p,r)=>{const a=p.heel*Math.PI/180,rot=(x,y)=>[320+(x-320)*Math.cos(a)-(y-205)*Math.sin(a),205+(x-320)*Math.sin(a)+(y-205)*Math.cos(a)];
      const zy=283-r.kg*12,my=283-r.km*12,by=283-r.kb*12,bx=320+(by-my)*Math.tan(a);
      return [rot(320+r.shift*25,zy),rot(bx,by),rot(320,my),rot(395,248)].map(([x,y])=>[Math.round(x),Math.round(y)]);},
    parts:[['Zwaartepunt G','Hier grijpt het gewicht aan. Hoge lading verhoogt G.',310,138],['Drukkingspunt B','Het midden van het verdrongen volume verschuift bij helling.',345,242],['Metacentrum M','Bij kleine helling snijdt de nieuwe werklijn van de opwaartse kracht de oorspronkelijke middenlijn in M.',330,104],['Vrije vloeistof','Een horizontaal wateroppervlak verschuift binnen de tank naar de lage zijde.',380,249]],
    stapIds:['stab-arm','stab-vloeistof','stab-lading'],
    steps:[['Oprichtende arm','De werklijnen van gewicht en opwaartse kracht liggen bij helling uit elkaar.',{heel:14,fill:0,offset:0}],['Vrij vloeistofoppervlak','Water schuift naar de lage zijde. Daardoor daalt de effectieve GM.',{heel:14,fill:50,offset:0}],['Verschuivende lading','De lading verplaatst G zijwaarts en veroorzaakt al bij nul graden een moment.',{heel:0,fill:50,offset:3}]],
    research:['Vergelijk hoge en lage lading bij gelijke massa en helling.','Vergelijk een lege, halfvolle en volle tank. Welke termen in GM veranderen?','Zoek met verschoven lading de nuldoorgang van GZ. Interpreteer die als evenwichtsstand binnen dit model.'],
    quiz:['Wat doet een vrije vloeistofspiegel met de effectieve GM?','GM daalt','GM stijgt','GM verandert alleen bij een volle tank','De vloeistof verplaatst zich naar de lage kant en verkleint het tegenmoment.'],
    limits:'Rechthoekige waterlijn en kleine-hoekhydrostatica. BM = I/∇, GM = KB + BM − KG − Iₜₐₙₖ/∇ bij een deels gevulde rechthoekige tank. De grafiek toont deze benadering buiten het kleine-hoekgebied ter vergelijking. Geen kapseisgrens.',sources:[stability,arch]
  },
  {
    id:'ballast',code:'S3',title:'Ballastsystemen',
    summary:'Vul of leeg de voor- en achtertank. Gebruik de automatische regeling om trim door ongelijke belading te beperken.',
    bijschrift:'Blauw = water uit zee naar de tank; oranje = water van de tank naar zee. Bij een gesloten klep is er geen stroom.',
    model:m.ballast,initial:m.ballastStart,advance:m.ballastStep,timeScale:15,
    inputs:[c('mode','Bediening','Handmatig','Automatisch'),r('cargo','Lading',0,12000,500,5000,'t'),r('offset','Lading naar de boeg',-20,20,1,6,'m'),r('pump','Maximaal pompdebiet',0,22,1,10,'t/s'),r('fore','Voorste klep (− uit / + in)',-100,100,5,45,'%'),r('aft','Achterste klep (− uit / + in)',-100,100,5,-25,'%'),r('target','Gemiddelde doelvulling',5,95,5,50,'%')],
    metrics:[k('ballastMass','Ballastmassa','t',0),k('draft','Gemiddelde diepgang','m',2),k('trim','Extra diepgang aan de boeg','m',2),k('gm','Geschatte GM','m',2),k('qFore','Debiet voortank','t/s',2),k('qAft','Debiet achtertank','t/s',2)],
    graphs:[{x:'Tijd',unit:'s',history:true,lines:[l('Voortank','%',(_,s)=>s.fore*100),l('Achtertank','%',(_,s)=>s.aft*100)]}],
    presets:[['Laden aan de boeg',{cargo:7000,offset:6,mode:'Automatisch'}],['Lossen en leegpompen',{cargo:0,fore:-70,aft:-70,mode:'Handmatig'}]],
    parts:[['Voortank','Een vollere voortank vergroot de diepgang bij de boeg.',475,230],['Pompkanaal achter','Het schematische pompkanaal verbindt de achtertank met het buitenwater. De klep bepaalt de stroomrichting en het debiet.',262,242],['Pompkanaal voor','Het tweede pompkanaal verbindt de voortank onafhankelijk met het buitenwater. Daarom kunnen beide tanks tegelijk vullen of legen.',378,242],['Achtertank','Extra water achterin kan het moment van lading bij de boeg compenseren.',160,228]],
    stapIds:['ballast-vullen','ballast-trim','ballast-regeling'],
    steps:[['Handmatig vullen','Bij een positieve klepstand stroomt water uit zee door het bijbehorende pompkanaal naar de tank. Een negatieve stand voert het water af naar zee. Een gesloten klep stopt de stroming.',{mode:'Handmatig',fore:70,aft:0},{fore:.45,aft:.3}],['Ongelijke lading','Lading richting de boeg geeft positieve trim.',{cargo:7000,offset:6},{fore:.35,aft:.35}],['Terugkoppeling','De regeling vraagt meer ballast achterin om het langsmoment te verkleinen.',{mode:'Automatisch',cargo:7000,offset:6},{fore:.04,aft:1}]],
    research:['Pomp alleen de voortank vol. Noteer de richting van de trimverandering.','Meet de tijd voor 200 t extra ballast bij een constant debiet.','Zoek een lading die de regeling niet kan compenseren. Verklaar hoe de tankgrenzen dit veroorzaken.'],
    quiz:['De boeg ligt door lading te diep. Welke verandering helpt het meest?','Ballast achterin toevoegen','Ballast voorin toevoegen','Beide tanks evenveel vullen','Ballast achterin geeft een moment tegengesteld aan dat van de lading voorin.'],
    limits:'Twee ballasttanks van elk 850 t en een constant modeldebiet. Een P-regelaar vergelijkt vulling met begrensde doelen die uit het langsmoment volgen. De twee onafhankelijk getekende kanalen stellen de twee modeldebieten voor, niet de bouw van een echt leidingsysteem. Luchtontluchting, pompcurven, leidingsverliezen en waterbehandeling zijn niet gemodelleerd. In werkelijkheid geldt ballastwaterbeheer om verspreiding van schadelijke soorten te voorkomen.',sources:[stability,['IMO · Ballastwaterbeheer','https://www.imo.org/en/ourwork/environment/pages/ballastwatermanagement.aspx'],['Regeltechniek · Niveauregeling','../regeltechnieklab/#niveau/vrij']]
  },
  {
    id:'scheepsschroef',code:'S4',title:'Scheepsschroeven',
    bijschrift:'De lijnen met stippen tonen hoe het water langs de schroef stroomt.',
    summary:'Bekijk het draaiende blad en verander de spoed. Meet stuwkracht, koppel en vermogen.',
    model:m.screw, inputs:[c('pitchMode','Schroeftype','Verstelbare spoed','Vaste spoed'),c('direction','Gevraagde vaarrichting','Vooruit','Achteruit'),r('pitch','Bladhoek bij verstelbare spoed',0,40,1,24,'°'),r('rpm','Toerental',0,170,5,105,'omw/min'),r('diameter','Diameter',2,7,.1,4.7,'m'),r('speed','Vaarsnelheid',0,12,.2,4.4,'m/s')],
    metrics:[k('thrust','Stuwkracht','kN'),k('torque','Koppelgrootte','kN·m'),k('power','Asvermogen','kW'),k('efficiency','Voortstuwingsrendement','%'),k('pitch','Effectieve bladhoek','°'),k('rotation','Getekend toerental','omw/min'),k('j','Voortgangsgetal J','',2)],
    graphs:[g('Vaarsnelheid','m/s',0,12,'speed',l('Stuwkracht','kN',p=>m.screw(p).thrust)),g('Vaarsnelheid','m/s',0,12,'speed',l('Rendement','%',p=>m.screw(p).efficiency))],
    presets:[['Vaste spoed achteruit',{direction:'Achteruit',pitchMode:'Vaste spoed'}],['Verstelbare spoed achteruit',{direction:'Achteruit',pitchMode:'Verstelbare spoed'}],['Stuwproef vanaf stilstand',{speed:0}]],
    parts:[['Blad','Bladhoek en invalsstroming bepalen de impulsverandering van het water.',300,108],['Naaf','Een verstelbare schroef draait zijn bladen in de naaf.',300,180],['Schroefas','De as levert koppel. Koppel maal hoeksnelheid geeft asvermogen.',464,184]],
    stapIds:['schroef-vast','schroef-verstelbaar','schroef-stil'],
    steps:[['Vaste spoed','De bladhoek ligt vast ten opzichte van het blad. Voor het model keert de as om bij achteruitvaren.',{pitchMode:'Vaste spoed',direction:'Vooruit'}],['Verstelbare spoed','De as kan in dezelfde richting blijven draaien. De bladhoek wisselt van teken.',{pitchMode:'Verstelbare spoed',direction:'Achteruit'}],['Stuwkracht bij stilstand','Er is stuwkracht bij v = 0. Het nuttige vermogen F × v is dan nul.',{direction:'Vooruit',speed:0}]],
    research:['Vergelijk de draairichting in de twee achteruitstanden.','Meet het effect van dubbele diameter bij v = 0 en vast toerental.','Zoek het maximum van η bij gekozen toerental en vergelijk dat bij twee bladhoeken.'],
    quiz:['Wat verandert bij achteruit met een verstelbare schroef in dit model?','Het teken van de bladhoek','Alleen de diameter','Het toerental wordt altijd nul','De bladhoek kan van teken wisselen terwijl de as dezelfde kant op draait.'],
    limits:'Schematische open-watercoëfficiënten. J = v/(nD), F = ρn²D⁴Kₜ, P = 2πnQ. Achteruit simuleert gestabiliseerde vaart met symmetrische coëfficiënten. Geen rompinteractie, windmilling of cavitatiefeedback.',sources:[ittc]
  },
  {
    id:'cavitatie',code:'S5',title:'Cavitatie',
    summary:'Volg de druk bij een schroefblad. Bekijk in de vergroting waar dampbellen groeien en imploderen.',
    model:m.cavitation,inputs:[r('rpm','Toerental',0,180,2,110,'omw/min'),r('diameter','Diameter',2,6,.1,4,'m'),r('pressure','Lokale omgevingsdruk (absoluut)',80,250,1,105,'kPa'),r('temp','Watertemperatuur',5,65,1,24,'°C')],
    metrics:[k('local','Geschat drukminimum (eenfasig)','kPa',1),k('vapor','Dampdruk','kPa',2),k('tip','Tip­snelheid','m/s',2),k('loss','Indicatief rendementsverlies','%'),k('vibration','Trillings- en geluidsindex','/ 100'),k('sigma','Cavitatiegetal σ','',2)],
    graphs:[g('Toerental','omw/min',0,180,'rpm',l('Drukminimum','kPa',p=>m.cavitation(p).local),l('Dampdruk','kPa',p=>m.cavitation(p).vapor)),
      {x:'Positie op bladkoorde · neus naar achterrand',unit:'%',min:0,max:100,lines:[
        l('Zuigzijde','kPa',(p,_,x)=>m.bladePressure(p,x)),l('Dampdruk','kPa',p=>m.cavitation(p).vapor)]}],
    presets:[['Zonder bellen',{rpm:75,pressure:135}],['Bellen bij de tip',{rpm:111,pressure:113}],['Warm water',{temp:62,rpm:106,pressure:115}]],
    parts:[['Zuigzijde','Snelheid van het blad en stroming verlagen de lokale druk aan deze zijde.',200,139],['Dampbel','Onder de dampdruk kan water lokaal verdampen.',435,155],['Implosie','De dampbel klapt dicht zodra het omringende water weer onder hogere druk staat.',535,170]],
    stapIds:['cav-vloeibaar','cav-damp','cav-implosie'],
    steps:[['Vloeibaar water','Zolang het geschatte drukminimum boven de dampdruk ligt, toont het model geen dampbellen.',{rpm:76,pressure:135}],['Dampvorming','Bij voldoende lage lokale druk verdampt een deel van het water. Bekijk de vergroting.',{rpm:112,pressure:110}],['Implosie','In een zone met hogere druk stort de bel in. Herhaalde implosies kunnen erosie, geluid en trillingen geven.',{rpm:124,pressure:110}]],
    research:['Zoek de eerste bel bij twee absolute omgevingsdrukken.','Vergelijk de drempel bij 10 en 60 °C en verklaar met de dampdruk.','Bepaal welke grootte van σ in dit onderwijsmodel de grens markeert. Vergelijk met de drukgrafiek.'],
    quiz:['Wanneer kan water lokaal dampbellen vormen?','Wanneer de druk onder de dampdruk valt','Wanneer omgevingsdruk stijgt bij gelijk toerental','Pas als de vloeistof 100 °C is','De kooktemperatuur hangt af van de druk. Een lokaal lage druk volstaat.'],
    limits:'Vaste onderdrukcoëfficiënt 0,42 op de dynamische tipdruk. Het eenfasig extrapolaat kan onder nul uitkomen. Daar geeft het uitsluitend een drempelindicatie. Belgroei, geluid en locatie van erosie zijn kwalitatief.',sources:[pumps,['NIST · Waterdampdruk','https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=4']]
  },
  {
    id:'roeren',code:'S6',title:'Roeren en manoeuvreren',
    summary:'Bestuur het schip in bovenaanzicht. Volg het afgelegde spoor en start een stopproef.',
    model:m.maneuver, initial:m.maneuverStart,advance:m.maneuverStep,timeScale:3, restart:['speed'],
    action:['Start stopproef',s=>({...s,brake:true})],
    inputs:[c('mode','Besturing','Roer en boegschroef','Azimut'),r('speed','Beginsnelheid',0,10,.2,4,'m/s'),r('rudder','Stuurhoek (− bakboord / + stuurboord)',-35,35,1,15,'°'),r('bow','Boegschroef (− bakboord / + stuurboord)',-100,100,5,0,'%'),r('brake','Remopdracht',0,100,5,55,'%')],
    metrics:[k('speed','Vaarsnelheid','m/s',2),k('rudderForce','Dwarskracht door roer','kN'),k('bowForce','Dwarskracht boegschroef','kN'),k('azimuth','Dwarskracht azimut','kN'),k('moment','Giermoment','MN·m',2),k('diameter','Geschatte draaidiameter','m',0),k('stop','Resterende stopafstand','m')],
    graphs:[g('Roerhoek','°',-35,35,'rudder',l('Giermoment','MN·m',p=>m.maneuver(p).moment))],
    presets:[['Draaiproef',{speed:6,rudder:28,bow:0,mode:'Roer en boegschroef'}],['Havenproef',{speed:.8,rudder:0,bow:65,mode:'Roer en boegschroef'}],['Azimutproef',{speed:1.2,rudder:-25,bow:0,mode:'Azimut'}]],
    parts:[['Roer of azimut','Een roer heeft aanstroming nodig. Azimutale voortstuwing richt de stuwkracht en werkt ook bij lage vaarsnelheid.',251,196],['Boegschroef','Dwarsstuwkracht bij de boeg helpt vooral bij lage snelheid.',378,180],['Vaarspoor','Het spoor bewaart recente posities. Gebruik de draaicirkelmeting om vergelijkingen te maken.',145,191]],
    stapIds:['roer-uitslag','roer-stil','roer-stoppen'],
    steps:[['Roeruitslag','Roerkracht stijgt met het kwadraat van de aanstroomsnelheid.',{rudder:25,speed:5}],['Bijna stil','De boegschroef duwt dwars op de romp. Het gewone roer verliest bij lage snelheid effect.',{rudder:0,speed:.6,bow:85}],['Stoppen','Bij constante remvertraging is de stopafstand evenredig met v².',{speed:7,bow:0,rudder:0}]],
    research:['Probeer van om de beurt dezelfde startpositie links en rechts te draaien.','Verdubbel de beginsnelheid, herhaal de stopproef en vergelijk de afstanden.','Vergelijk roer en azimut bij lage snelheid. Leg uit waar de dwarskracht vandaan komt.'],
    quiz:['Waarom werkt een boegschroef goed in de haven?','Hij maakt zelf een dwarsgerichte waterstraal','De gewone roerkracht is maximaal bij stilstand','Hij verhoogt het scheepsgewicht','De dwarsstuwkracht van de boegschroef heeft geen voorwaartse vaart nodig.'],
    limits:'Kinematisch bovenaanzicht. Giersnelheid volgt direct uit giermoment met vaste factor. Stopproef gebruikt constante vertraging en toont uitsluitend modelafstanden. Geen stroming, wind, ondiepwatereffect of manoeuvreeradvies.',sources:[ittc]
  },
  {
    id:'scheepsaandrijving',code:'S7',title:'Scheepsaandrijving',
    summary:'Volg de weg van brandstof en accustroom naar de schroef. Vergelijk vijf aandrijfketens.',
    model:m.drivetrain, inputs:[c('type','Aandrijving','Tweetaktdiesel direct','Viertaktdiesel met reductie','Diesel-elektrisch','Elektrisch','Hybride'),r('input','Beschikbaar bronvermogen',1,32,.5,16,'MW'),r('load','Gevraagd aandeel bronvermogen',0,100,5,75,'%'),r('battery','Accuaandeel in hybride stand',0,100,5,35,'%'),r('prop','Schroefrendement',25,83,1,68,'%')],
    metrics:[k('demand','Bronvermogen','MW',2),k('fuel','Brandstofvermogen','MW',2),k('battery','Accuvermogen','MW',2),k('shaft','Schroefasvermogen','MW',2),k('useful','Nuttig vermogen','MW',2),k('loss','Verliezen','MW',2),k('efficiency','Ketenrendement','%',1)],
    graphs:[g('Bronbelasting','%',0,100,'load',l('Nuttig vermogen','MW',p=>m.drivetrain(p).useful),l('Verliezen','MW',p=>m.drivetrain(p).loss))],
    presets:[['Directe vaart',{type:'Tweetaktdiesel direct'}],['Seriehybride',{type:'Hybride',battery:55}],['Accuvaart',{type:'Elektrisch'}]],
    parts:[['Prime mover','Een dieselmotor levert aswerk. In de elektrische stand neemt de accu de bronfunctie over.',195,157],['Overdracht','De reductiekast verlaagt toerental en vergroot koppel. Een generator maakt elektrische energie voor een afzonderlijke schroefmotor.',340,211],['Schroef','De propeller draagt een deel van het asvermogen over als nuttige stuwkracht.',535,214]],
    stapIds:['aandr-direct','aandr-elektrisch','aandr-hybride'],
    steps:[['Directe as','De traag draaiende tweetaktdiesel kan zonder reductiekast aan de schroefas gekoppeld worden.',{type:'Tweetaktdiesel direct'}],['Elektrische overdracht','De generator voedt via een elektrische keten een afzonderlijke schroefmotor.',{type:'Diesel-elektrisch'}],['Seriehybride','Accu en generator leveren beide vermogen aan de elektrische keten.',{type:'Hybride',battery:60}]],
    research:['Vergelijk de mechanische weg bij tweetakt en viertakt.','Controleer de vermogensbalans voor diesel-elektrisch en bereken het ketenrendement.','Vergelijk hybrideaandelen bij gelijke bronvraag. Verklaar waarom het resultaat afhangt van de gekozen systeemgrens.'],
    quiz:['Welk onderdeel maakt elektriciteit in een diesel-elektrisch schip?','De generator','De schroef','De reductiekast','De diesel drijft een generator aan. Die zet mechanisch asvermogen om in elektrisch vermogen.'],
    limits:'Vaste rendementen per trap. Accuvermogen begint aan de accuaansluiting. Laden, opwekking aan wal en brandstofproductie vallen buiten de systeemgrens. Het krukmechanisme gebruikt de kinematica van Motorenlab.',sources:[engines,['MAN Energy Solutions · Marine systems','https://www.man-es.com/marine']]
  },
  {
    id:'scheepsweerstand',code:'S8',title:'Scheepsweerstand en rompvormen',
    summary:'Laat de boeg- en hekgolf groeien. Vergelijk wrijvingsweerstand, golfvorming en benodigd sleepvermogen.',
    model:m.resistance, inputs:[c('type','Rompvorm','Verdringingsromp','Planerende romp'),c('bulb','Bulbsteven bij verdringingsromp','Nee','Ja'),r('speed','Vaarsnelheid',0,23,.5,9,'m/s'),r('length','Waterlijnlengte',12,180,1,70,'m'),r('load','Relatieve belading',0,100,5,65,'%')],
    metrics:[k('friction','Wrijvingsweerstand','kN',2),k('wave','Golfvormingsweerstand','kN',2),k('total','Totale weerstand','kN',2),k('power','Sleepvermogen','kW',1),k('fn','Froudegetal','',2),k('area','Nat oppervlak','m²',0)],
    graphs:[g('Snelheid','m/s',0,23,'speed',l('Wrijving','kN',p=>m.resistance(p).friction),l('Golfvorming','kN',p=>m.resistance(p).wave)),g('Snelheid','m/s',0,23,'speed',l('Sleepvermogen','kW',p=>m.resistance(p).power))],
    presets:[['Bulbsteven',{bulb:'Ja',speed:8,length:85}],['Planeren',{type:'Planerende romp',length:18,speed:18}]],
    parts:[['Boeggolf','Als de boeg water opzij duwt, ontstaat een golf die energie meevoert.',470,212],['Hekgolf','De romp vormt ook een golf bij het achterschip.',155,221],['Bulbsteven','De bol voor de boeg maakt een tweede golf. Rond een passend Froudegetal kan die de boeggolf gedeeltelijk uitdoven.',485,244]],
    stapIds:['weer-wrijving','weer-golven','weer-planeren'],
    steps:[['Wrijving','Water schuift langs het natte oppervlak en oefent een wrijvingskracht uit.',{speed:4,type:'Verdringingsromp'}],['Golven','Bij meer snelheid neemt de golfbijdrage in dit model toe.',{speed:12,type:'Verdringingsromp'}],['Planeren','Bij voldoende snelheid ondersteunt dynamische lift een deel van het gewicht. Het nat oppervlak daalt.',{speed:18,type:'Planerende romp',length:18}]],
    research:['Vergelijk nat oppervlak van de twee rompen bij dezelfde snelheid.','Meet benodigd vermogen voor twee snelheden en vergelijk F × v.','Breng in kaart bij welke snelheid de bulbsteven in dit model helpt. Leg de rol van Froudegetal uit.'],
    quiz:['Wat doet een bulbsteven rond zijn ontwerpsnelheid?','Hij maakt een golf die de boeggolf deels uitdooft','Hij voorkomt alle wrijving','Hij vervangt de schroef','Superpositie van golven kan netto golfvorming rond de ontwerpsnelheid verminderen.'],
    limits:'ITTC-1957-wrijvingslijn voor turbulent bereik. Golfcoëfficiënt, bulbinterferentie en planeren zijn didactische functies. Geen weerstandscertificering, golfveld, luchtweerstand of schroefrendement in het benodigde sleepvermogen.',sources:[ittc]
  },
  {
    id:'onderzeeers',code:'S9',title:'Civiele onderzeeërs',
    summary:'Laat een onderzoeksvaartuig stijgen, zweven of dalen. Bekijk de ballasttanks en meet buitenwaterdruk.',
    model:m.submarine,initial:m.subStart,advance:m.subStep,timeScale:3,
    inputs:[r('ballast','Doel hoofd­tanks',0,100,1,50,'%'),r('trim','Water in trimtank',0,30,1,10,'m³'),r('speed','Voorwaartse snelheid',0,5,.25,2,'m/s'),r('plane','Duikroer (− neer / + op)',-25,25,1,0,'°')],
    metrics:[k('depth','Diepte','m',1),k('pressure','Absolute buitenwaterdruk','kPa',1),k('net','Netto drijfkracht (omhoog +)','kN',1),k('water','Water in hoofdtanks','m³',1),k('air','Lucht in hoofdtanks','m³',1),k('plane','Verticale duikroerkracht','kN',1),k('velocity','Daalsnelheid','m/s',2)],
    graphs:[{x:'Diepte',unit:'m',min:0,max:120,lines:[l('Absolute druk','kPa',(_,s)=>101.325+1.025*9.81*s.depth)],xValue:(_,s)=>s.depth}],
    presets:[['Stijgen',{ballast:22,trim:10,plane:0}],['Neutraal',{ballast:50,trim:10,plane:0}],['Duiken',{ballast:70,trim:15,plane:-12}]],
    parts:[['Drukromp','De gesloten binnenromp houdt het bemande volume gescheiden van het buitenwater.',326,205],['Buitenromp en hoofdtank','In de hoofdtank vervangt water lucht. Dat maakt het vaartuig zwaarder bij gelijk gekozen buitenvolume.',424,243],['Duikroer','Bij voorwaartse vaart geeft de schuine stand een verticale kracht.',122,223],['Trimtank','Een kleine hoeveelheid water verandert in dit model massa en trimindicatie.',345,238]],
    stapIds:['onder-lucht','onder-neutraal','onder-druk'],
    steps:[['Positief drijfvermogen','Met meer lucht in de hoofdtank is de opwaartse kracht groter dan het gewicht.',{ballast:22},{depth:15,velocity:0,fill:.22}],['Neutraal','Bij 80 m³ ballastwater en 10 m³ trimwater zijn gewicht en opwaartse kracht gelijk.',{ballast:50,trim:10,plane:0},{depth:32,velocity:0,fill:.5}],['Hydrostatische druk','De buitenwaterdruk neemt ongeveer 10 kPa per meter toe in dit model.',{ballast:70},{depth:85,velocity:0,fill:.70}]],
    research:['Vind neutraal drijfvermogen met twee verschillende trimvolumes.','Bereken het drukverschil tussen 20 en 40 m en vergelijk met de grafiek.','Houd de ballast neutraal en vergelijk het effect van duikroeren bij nul en bij twee meter per seconde.'],
    quiz:['Hoe verandert de buitenwaterdruk tijdens dalen?','De druk neemt toe','De druk blijft gelijk','De druk neemt af','Het gewicht van de waterkolom boven het vaartuig neemt toe met diepte.'],
    limits:'Fictief civiel onderzoeksvaartuig met vast verdringingsvolume. Tankvulling reageert eerste orde op een doel. Alleen verticale beweging met demping, geen gascompressie, pomp-, drukrompsterkte- of trimdynamica. Dieptegrenzen begrenzen alleen de animatie.',sources:[arch,fluid]
  },
  {
    id:'roerdoorsnede',code:'S10',title:'Het roer in doorsnede',
    summary:'Kijk van boven op het roerblad. Draai het roer en volg hoe het water erlangs stroomt.',
    model:m.rudderSection,
    inputs:[r('rudder','Roerhoek (− bakboord / + stuurboord)',-45,45,1,15,'°'),r('speed','Vaarsnelheid',0,24,1,12,'kn'),c('prop','Schroef voor het roer','Draait vooruit','Staat stil'),r('area','Oppervlakte van het roer',5,80,5,30,'m²'),r('arm','Afstand roer tot draaipunt schip',20,160,5,70,'m')],
    metrics:[k('side','Dwarskracht van het roer','kN',0),k('drag','Weerstand van het roer','kN',0),k('moment','Draaimoment op het schip','MN·m',1),k('inflow','Watersnelheid bij het roer','m/s',1),k('cl','Liftgetal van het roer','',2)],
    graphs:[g('Roerhoek','°',-45,45,'rudder',l('Dwarskracht','kN',p=>m.rudderSection(p).side),l('Weerstand','kN',p=>m.rudderSection(p).drag)),
      g('Vaarsnelheid','kn',0,24,'speed',l('Dwarskracht','kN',p=>m.rudderSection(p).side))],
    presets:[['Koers houden',{rudder:3}],['Bocht naar stuurboord',{rudder:25}],['Roer te ver om',{rudder:44}],['Stilliggend, schroef aan',{speed:0,rudder:30}]],
    parts:[['Roerblad','Het blad heeft de vorm van een vleugel: rond aan de voorkant, scherp aan de achterkant.',285,190],['Roerkoning','De verticale as waar het roer om draait. Hij zit iets achter de voorkant. Zo is er minder kracht nodig om het roer te draaien.',240,190],['Lagedrukkant','Hier stroomt het water sneller en is de druk lager. Dit deel trekt het roer opzij.',300,225],['Hogedrukkant','Hier is de druk hoger. Het water duwt tegen het blad.',300,155],['Draaiend schip','De kracht werkt helemaal achter. Het hek gaat opzij en de boeg draait de andere kant op.',536,100]],
    partPositions:p=>{const a=-p.rudder*Math.PI/180,s=Math.sign(p.rudder)||1,op=(x,y)=>[240+x*Math.cos(a)-y*Math.sin(a),190+x*Math.sin(a)+y*Math.cos(a)];return [op(60,0),[240,190],op(45,40*s),op(45,-40*s),[536,100]];},
    stapIds:['roerblad-vleugel','roerblad-kracht','roerblad-los','roerblad-schroef'],
    steps:[['Een vleugel in het water','Je kijkt van boven op het roer. Het water komt van links. Staat het roer recht, dan is de druk aan beide kanten gelijk. Er is dan geen dwarskracht.',{rudder:0}],['Roer naar stuurboord','Het blad buigt het water af. Aan de ene kant ontstaat hoge druk, aan de andere kant lage druk. Samen duwen ze het hek naar bakboord. De boeg draait daardoor naar stuurboord.',{rudder:22}],['Te ver gedraaid','Boven ongeveer 32° volgt het water de achterkant van het blad niet meer. De stroming laat los. De dwarskracht neemt af en de weerstand stijgt. Daarom draaien gewone roeren tot ongeveer 35°.',{rudder:43}],['Kracht zonder vaart','Een stilliggend schip heeft geen water dat langs het roer stroomt. Draait de schroef, dan blaast die water langs het roer. Zo kun je toch sturen.',{rudder:30,speed:0}]],
    research:['Zet het roer op 15°. Verdubbel de vaarsnelheid met de schroef stil. Vergelijk de dwarskracht.','Zoek de roerhoek met de grootste dwarskracht. Lees daar ook de weerstand af.','Vergelijk een roer van 30 m² met een arm van 70 m en een roer van 15 m² met een arm van 140 m. Leg uit waarom de weerstand verschilt.'],
    quiz:['Welke kant gaat het hek op als het roer naar stuurboord staat?','Naar bakboord','Naar stuurboord','Het hek beweegt niet','De kracht op het roer wijst naar bakboord. Het hek gaat die kant op en de boeg draait naar stuurboord.'],
    limits:'Los roer met slankheid 1,6 en liftlijn volgens Söding. Loslaten begint in dit model bij 32° en verloopt geleidelijk. De schroefstraal telt mee als vaste extra snelheid van 4 m/s. In het echt verandert de draaiing van het schip de aanstroomhoek. De romp, golven en cavitatie op het roer ontbreken. De stroomlijnen zijn schematisch.',sources:[['Söding · Limits of Potential Theory in Rudder Flow Predictions','https://www.nationalacademies.org/read/9771/page/629'],ittc]
  }
];
