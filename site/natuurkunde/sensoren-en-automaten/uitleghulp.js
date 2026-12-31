/* Hulpteksten bij Uitleg van Sensoren en automaten (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    { naar: '../schakelingenlab/elektronica.html', tekst: 'Elektronica en netwerken', waarom: 'Daar kijk je in een transistor en meet je aan een opamp.' },
    { naar: '../../techniek/regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar regel je een temperatuur of een niveau nog preciezer.' }
  ],
  'automaat': { snap: `<p>Jij doet het ook zo. Je ogen zien een bal aankomen. Je hersenen beslissen. Je arm vangt de bal. Wijs nu in een automatische deur aan wat de ogen, de hersenen en de arm vervangt.</p>${beeld('sa-vangen')}`,
    meer: '<p>De verwerker kan heel simpel zijn, zoals één transistor. In een auto zitten tientallen kleine computers die samen honderden sensoren uitlezen. Eén signaal kan daarbij meerdere beslissingen beïnvloeden. De gemeten snelheid kan bijvoorbeeld zowel de snelheidsmeter als de automatische deurvergrendeling aansturen.</p>' },
  'sensor': { snap: `<p>Een sensor is een vertaler. Er gaat licht of warmte in. Er komt een elektrisch signaal uit. Een thermometer met een sensor vertaalt dat signaal vervolgens naar een getal in graden Celsius.</p>${beeld('sa-vertaler')}`,
    meer: '<p>Een bewegingssensor kijkt naar infrarode straling. Elk warm lichaam zendt die uit. Sta je heel stil, dan merkt hij je na een tijdje niet meer op. Daarom gaat het licht op de wc soms uit.</p>' },
  'soorten': { snap: `<p>Doe je ogen dicht en loop naar een deur. Dat is sturen: je merkt niet of het lukt. Met je ogen open pas je je steeds aan. Dat is regelen.</p>${beeld('sa-lopen')}`,
    meer: '<p>Een broodrooster stuurt: na een vaste tijd springt hij omhoog, ook als het brood zwart is. Een oven regelt: hij meet de temperatuur en past zich aan.</p>' },
  'weerstand': { snap: `<p>Zie de sensor als een kraan. Meer licht draait de kraan verder open. Er loopt dan meer stroom. Bij een lichtgevoelige weerstand betekent die verder geopende kraan dus een kleinere weerstand.</p>${beeld('sa-kraan')}`,
    meer: '<p>In een LDR en een NTC zit een halfgeleider. Licht of warmte maakt daar elektronen los. Hoe meer losse elektronen, hoe kleiner de weerstand.</p><p>Meet je de spanning over de sensor zelf, dan is het precies andersom: meer licht geeft minder spanning.</p>' },
  'deler': { voorkennis: [{ naar: '../schakelingen-berekenen/index.html', tekst: 'Schakelingen berekenen', waarom: 'Daar reken je eerst aan twee weerstanden in serie.' }], snap: `<p>Verdeel een reep van 5 stukjes. Wie een twee keer zo grote weerstand heeft, krijgt twee keer zoveel stukjes. Samen blijft het 5 V. Hebben beide weerstanden dezelfde waarde, dan krijgt iedere weerstand precies de helft van de spanning.</p>${beeld('sa-reep')}`,
    meer: '<p>In één keer kan het ook: U = 5,0 · R/(Rs + R). Hier is R de vaste weerstand en Rs de sensor. Kies R ongeveer gelijk aan de weerstand van de sensor bij jouw grens. Dan verandert de spanning daar het meest.</p>' },
  'dimmer': { snap: `<p>Fietsen op een weg gaat snel. Door mul zand ga je langzaam, ook al trap je even hard. Een grotere weerstand is een langer stuk zand. In een serieschakeling remt dat de stroom in de hele kring.</p>${beeld('sa-zand')}`,
    meer: '<p>Een regelbare weerstand wordt warm en verspilt dus energie. Een dimmer in huis werkt anders. Hij zet de stroom heel vaak per seconde aan en uit. Jouw ogen zien dat niet. Is hij korter aan, dan lijkt de lamp zwakker. Zo gaat er weinig energie verloren.</p>' },
  'transistor': { snap: `<p>Een grote kraan draai je met één hand open. Jouw hand levert weinig kracht. Toch stroomt er veel water. De basis is die hand. De energie voor de lamp komt uit de voeding, net zoals het water uit de leiding komt.</p>${beeld('sa-hand')}`,
    meer: '<p>Tussen basis en emitter is ongeveer 0,7 V nodig. Voor een motor of een lamp op netspanning is een transistor niet genoeg. Dan schakelt de transistor een <b>relais</b>: een schakelaar met een elektromagneet.</p>' },
  'ijken': { voorkennis: [{ naar: '../../rekenen/grafieken.html', tekst: 'Assenstelsel en grafieken', waarom: 'Daar oefen je punten zetten en aflezen.' }], snap: `<p>Zet een thermometer en de sensor samen in warm water. Schrijf van allebei de waarde op. Doe dat bij een paar temperaturen. Zo leer je de taal van de sensor.</p>${beeld('sa-water')}`,
    meer: '<p>Vaste punten zijn handig: smeltend ijs is 0 °C en kokend water is ongeveer 100 °C. De ijklijn van een NTC is niet recht. Daar heb je meer meetpunten nodig.</p>' },
  'bereik': { snap: `<p>Een personenweegschaal gaat tot 150 kg. Een brief kun je er niet op wegen en een auto ook niet. De brief is te licht om het verschil goed af te lezen. De auto valt boven de bovengrens.</p>${beeld('sa-weeg')}`,
    meer: '<p>Een groot meetbereik heeft ook een nadeel. De spanning is dan over veel graden verdeeld. Een kleine verandering zie je minder goed. Kies het bereik dus niet groter dan nodig.</p>' },
  'grenzen': { snap: `<p>Denk aan de vaatwasser. Je zet hem niet aan bij elk vuil bord. Je wacht tot hij vol is. Dan wast hij alles in één keer.</p>${beeld('sa-vaat')}`,
    meer: '<p>Het verschil tussen de twee grenzen heet <b>hysterese</b>. Is dat verschil groot, dan schakelt het systeem weinig. De temperatuur gaat dan wel verder op en neer.</p>' },
  'digitaal': { snap: `<p>Een helling kun je overal betreden. Op een trap sta je altijd op een hele tree. Een getal is zo’n tree. Twee verschillende hoogtes kunnen bij afronden dus op hetzelfde digitale getal uitkomen.</p>${beeld('sa-trap')}`,
    meer: '<p>Met 10 bits zijn er 1024 stappen. Eén stap is dan 5,0/1024 V, ongeveer 4,9 mV. Bij een sensor van 10 mV per graad merk je dus een halve graad op.</p>' },
  'ontwerpen': { snap: `<p>Zo leer je ook koken. Je proeft, je doet er iets bij en je proeft opnieuw. Verander je drie dingen tegelijk, dan weet je niet wat er hielp.</p>${beeld('sa-soep')}`,
    meer: '<p>Sommige eisen botsen. Een alarm dat heel gevoelig is, mist niets. Het geeft ook vaker vals alarm. Dan kies je wat je belangrijker vindt. Vergelijk twee drempelwaarden met dezelfde meetreeks. Tel zowel de gemiste gebeurtenissen als de onterechte meldingen.</p>' }
};
