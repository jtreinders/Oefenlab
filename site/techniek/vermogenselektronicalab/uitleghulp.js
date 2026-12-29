/* Hulpknoppen van Gelijkrichten, PWM en omvormers (issue #2276). De beelden met ve- staan in uitleganimaties.js en uitleganimaties-omvormers.js;
   de drie beelden uit het lab zelf (contactor, omschakelpauze, gateplateau) maakt registreerHulp hieronder. */
import './uitleganimaties.js';
import {aanloop} from '../elektromotorlab/aanloop.js';
import {gateProef} from './gate.js';
import {crossSection} from './schema.js';
import {format} from './scope.js';

export const hulp = {
  'diode-voorwaarts': {
    snap: `<p>Een diode is een klep voor stroom. Van anode naar kathode gaat hij open. De andere kant op slaat hij dicht.</p>
      <div data-uh-anim="ve-klep"></div>
      <p>Kijk in het schema naar de punt van het diodeteken. Die wijst de kant op waar de stroom heen mag.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/schakelingen-berekenen/index.html', tekst: 'Schakelingen berekenen', waarom: 'Daar reken je eerst met spanning, stroom en weerstand.' }]
  },
  'diode-sper': {
    snap: `<p>In sperrichting trekt de bron de losse ladingen uit elkaar. In het midden blijft een leeg stuk over. Dat heet de verarmingslaag.</p>
      <div data-uh-anim="ve-verarming"></div>
      <p>Zonder losse lading in het midden loopt er geen stroom. De weerstand krijgt dan 0 V.</p>`
  },
  'diode-nuldoorgang': {
    snap: `<p>De bron is al positief, maar er loopt nog geen stroom. De spanning moet eerst over een drempel heen.</p>
      <div data-uh-anim="ve-drempel"></div>
      <p>Zoek in de grafiek het korte stukje waar de bron al boven nul is en de uitgang nog niet.</p>`
  },
  'gelijkrichting-positief': {
    geen: 'Dit is dezelfde klep als bij de diode, maar nu twee tegelijk. Het beeld van de pomp staat bij de volgende stap.'
  },
  'gelijkrichting-negatief': {
    snap: `<p>De bron draait om, maar de stroom door de belasting niet. Vergelijk het met een pomp die bij heen én terug water geeft.</p>
      <div data-uh-anim="ve-pompen"></div>
      <p>De vier kleppen zijn de vier diodes. Er zijn er steeds twee open, schuin tegenover elkaar.</p>`
  },
  'gelijkrichting-buffer': {
    snap: `<p>De brug geeft stroom in korte buien. De belasting wil juist de hele tijd stroom. De condensator overbrugt de droge tijd.</p>
      <div data-uh-anim="ve-regenton"></div>
      <p>Het zakken van het peil is de rimpel. Zoek in de grafiek waar de brugstroom nul is.</p>`
  },
  'gelijkrichting-midden': {
    snap: `<p>De aftakking in het midden is het nulpunt. De uiteinden A en B zijn om de beurt plus, net als bij een wip.</p>
      <div data-uh-anim="ve-wip"></div>
      <p>Alleen de diode aan de pluskant geleidt. Per halve periode is dat er dus maar één.</p>`
  },
  'gelijkrichting-drie': {
    meer: `<p>Met drie fasen volgen de toppen elkaar veel sneller op. Bij 50 Hz zit er maar 1/300 s tussen. De spanning zakt dan minder ver.</p>
      <div data-uh-anim="ve-tikken"></div>
      <p>Een condensator hoeft hier dus maar kort in te springen. Grote gelijkrichters werken daarom vaak op drie fasen.</p>`
  },
  'schakelaar-uit': {
    snap: `<p>Er loopt geen stroom, maar er staat wel spanning over de schakelaar. Een waterkraan laat zien hoe dat kan.</p>
      <div data-uh-anim="ve-kraandicht"></div>
      <p>Een schakelaar die uit staat, is dus niet spanningsloos. Meet je erover, dan zie je bijna de hele voeding.</p>`
  },
  'schakelaar-zwak': {
    snap: `<p>Een schakelaar hoort aan of uit te zijn. Half aan is het slechtst: er loopt stroom én er staat spanning over.</p>
      <div data-uh-anim="ve-handrem"></div>
      <p>Vermogen is spanning maal stroom. Is een van die twee bijna nul, dan ontstaat er weinig warmte.</p>`
  },
  'schakelaar-verzadiging': {
    snap: `<p>Meer basisstroom geeft eerst meer collectorstroom. Op een gegeven moment helpt meer basisstroom niet meer. Kijk naar de kraan en de dunne slang.</p>
      <div data-uh-anim="ve-knelpunt"></div>
      <p>De belasting is de dunne slang. Een kleinere weerstand laat meer stroom door, meer basisstroom niet.</p>`
  },
  'schakelaar-mosfet': {
    snap: `<p>De gate raakt het kanaal niet. Er zit een isolerend laagje tussen. Toch werkt hij, want lading trekt op afstand.</p>
      <div data-uh-anim="ve-papiertjes"></div>
      <p>Hoe meer plus op de gate, hoe meer elektronen in het kanaal. De weerstand wordt dan kleiner.</p>`
  },
  'pwm-aan': {
    snap: `<p>De spanning is er meteen, maar de stroom groeit langzaam. Een spoel is traag, net als een volle winkelkar.</p>
      <div data-uh-anim="ve-karretje"></div>
      <p>Zoek in de grafiek de rechte sprong van de spanning. Eronder loopt de stroom schuin omhoog.</p>`,
    meer: `<p>De motor merkt de losse pulsen bijna niet. Hij gedraagt zich alsof er een lagere, vaste spanning staat: het gemiddelde.</p>
      <div data-uh-anim="ve-uitsmeren"></div>
      <p>Je rekent het gemiddelde uit met: deel van de tijd aan × voedingsspanning.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/magnetismelab/index.html', tekst: 'Magnetisme', waarom: 'Daar zie je dat een spoel met stroom een magneetveld maakt.' }]
  },
  'pwm-uit': {
    snap: `<p>De schakelaar is uit en toch loopt er stroom. De spoel geeft zijn opgeslagen energie af. De diode maakt daarvoor de kring rond.</p>
      <div data-uh-anim="ve-vrijloop"></div>
      <p>Zonder diode kan de stroom nergens heen. Dan ontstaat er een hoge spanning die de schakelaar kan slopen.</p>`
  },
  'pwm-nul': {
    snap: `<p>De stroom zakt na elke puls. Duurt de pauze te lang, dan is hij al nul voordat de nieuwe puls komt.</p>
      <div data-uh-anim="ve-step"></div>
      <p>Bij een hogere frequentie of een grotere spoel komt de volgende puls wel op tijd.</p>`
  },
  'hbrug-diagonaal': {
    snap: `<p>Een gelijkstroommotor draait andersom als je plus en min verwisselt. Met een losse batterij doe je dat met de hand.</p>
      <div data-uh-anim="ve-batterij"></div>
      <p>In de H-brug kies je een diagonaal: linksboven met rechtsonder, of rechtsboven met linksonder.</p>`
  },
  'hbrug-remmen': {
    snap: `<p>Een draaiende motor werkt ook als dynamo. Verbind je de twee draden, dan loopt er stroom en die remt.</p>
      <div data-uh-anim="ve-dynamo"></div>
      <p>Het remmen is het sterkst als de motor hard draait. Bij stilstand is er geen spanning en dus geen remkracht.</p>`
  },
  'hbrug-vrijloop': {
    snap: `<p>Alle schakelaars gaan open, maar de spoelstroom kan niet ineens stoppen. Stromend water heeft hetzelfde probleem bij een dichte kraan.</p>
      <div data-uh-anim="ve-ontsnapping"></div>
      <p>De diodes gaan vanzelf open. De energie uit de spoel gaat dan terug naar de voeding.</p>`
  },
  'hbrug-uitrollen': {
    geen: 'Er loopt geen stroom meer. De motor rolt gewoon uit, zoals het linkerwiel in het beeld bij Dynamisch remmen.'
  },
  'buck-aan': {
    snap: `<p>De bron doet twee dingen tegelijk: hij voedt de belasting en laadt de spoel. Vergelijk het met duwen tegen een draaimolen.</p>
      <div data-uh-anim="ve-draaimolen"></div>
      <p>De vaart van de draaimolen is de spoelstroom. Die groeit zolang de schakelaar aan staat.</p>`
  },
  'buck-uit': {
    geen: 'Dit is dezelfde vrijloop als bij PWM: de spoel houdt de stroom op gang en de diode sluit de kring. Kijk zo nodig naar de fiets bij Uit-tijd.'
  },
  'boost-aan': {
    snap: `<p>De belasting krijgt nu niets van de bron. Dat lijkt gek, maar de spoel neemt eerst een aanloop.</p>
      <div data-uh-anim="ve-verspringer"></div>
      <p>Ondertussen voedt de condensator de belasting. De diode houdt tegen dat de condensator via de schakelaar leegloopt.</p>`
  },
  'boost-uit': {
    snap: `<p>Hoe komt er meer spanning uit dan erin gaat? Water met vaart kan ook hoger komen dan waar het vandaan komt.</p>
      <div data-uh-anim="ve-waterram"></div>
      <p>Je krijgt geen energie cadeau. De spanning is hoger, maar de gemiddelde uitgangsstroom is lager dan de ingangsstroom.</p>`
  },
  'converter-nulstroom': {
    geen: 'Dit is dezelfde situatie als bij PWM, waar de stroom vóór de volgende puls stopt. Kijk zo nodig naar de step daar.'
  },
  'buckboost-inverterend': {
    snap: `<p>Eerst laadt de bron de spoel. Daarna trekt de spoel stroom uit de uitgang weg. Zo zakt de uitgang onder nul.</p>
      <div data-uh-anim="ve-wegpompen"></div>
      <p>Negatief betekent hier: lager dan de gemeenschappelijke rail. Het is geen fout in de schakeling.</p>`
  },
  'buckboost-vier-schakelaars': {
    snap: `<p>Volg de stroom door de spoel. Die loopt in beide fasen van links naar rechts, net als een schip door een sluis.</p>
      <div data-uh-anim="ve-sluis"></div>
      <p>Eerst zijn S1 en S4 dicht, daarna S2 en S3. De bron en de uitgang zijn nooit samen verbonden met de spoel.</p>`
  },
  'vfd-gelijkrichten': {
    geen: 'Dit is de bruggelijkrichter uit het onderdeel Bruggelijkrichter. Daar staat de uitleg met de pomp.'
  },
  'vfd-buffer': {
    geen: 'De condensator werkt hier hetzelfde als bij de bruggelijkrichter. Daar staat de uitleg met de regenton.'
  },
  'vfd-actief': {
    snap: `<p>Een schakelaar kan alleen aan of uit. Toch wil je een sinus. Dat lukt met brede en smalle pulsen.</p>
      <div data-uh-anim="ve-vergelijken"></div>
      <p>Elke fase heeft een eigen sinus, een derde periode verschoven. De driehoekgolf is voor alle drie dezelfde.</p>`
  },
  'vfd-nul': {
    snap: `<p>Alle drie de fasen zitten aan dezelfde rail. Spanning is altijd een verschil tussen twee punten, en dat verschil is nu nul.</p>
      <div data-uh-anim="ve-liften"></div>
      <p>De spoelen houden de stroom ondertussen op gang. Daarom is de fasestroom niet nul.</p>`
  },
  'vfd-slip': {
    snap: `<p>Het magnetische veld draait rond en de rotor gaat erachteraan. Hij haalt het veld nooit helemaal in. Dat verschil heet slip.</p>
      <div data-uh-anim="ve-achterna"></div>
      <p>Moet de motor harder werken, dan zakt de rotor verder terug. De slip wordt groter en de kracht ook.</p>`
  },
  'vfd-filter': {
    meer: `<p>Het filter dempt snelle veranderingen sterker dan langzame. De vering van een auto doet dat met hobbels.</p>
      <div data-uh-anim="ve-vering"></div>
      <p>De gefilterde lijn is alleen een meting. De motor zelf krijgt nog steeds de blokken.</p>`
  },
  'aanloop-spoel': {
    snap: `<p>De spoel wordt een magneet en trekt het ijzeren anker aan. Alle drie de contacten zitten daaraan vast en bewegen mee.</p>
      <div data-uh-anim="lijncontactor"></div>
      <p>Gaat de stroom van de spoel af, dan duwt de veer het anker terug. De contacten gaan dan open.</p>`
  },
  'aanloop-ster': {
    snap: `<p>In ster komen de drie wikkelingen in één punt samen. Een wikkeling staat dan tussen een lijn en dat midden. Dat is een kortere weg.</p>
      <div data-uh-anim="ve-midden"></div>
      <p>Je hoeft de lengte niet te onthouden. Onthoud: ster is de lijnspanning gedeeld door √3.</p>`,
    voorkennis: [{ naar: '../elektromotorlab/index.html', tekst: 'Elektromotoren', waarom: 'Daar zie je hoe het draaiveld de rotor meeneemt.' }]
  },
  'aanloop-overgang': {
    snap: `<p>De twee schakelstanden mogen nooit samen dicht zijn, anders ontstaat er kortsluiting. Daarom zit er een korte pauze tussen.</p>
      <div data-uh-anim="sterpauze"></div>
      <p>Kijk hoe K★ eerst loslaat. Pas daarna trekt KΔ aan. De rotor draait intussen door.</p>`
  },
  'aanloop-driehoek': {
    meer: `<p>Waarom niet meteen in driehoek starten? Een fietser begint ook niet in de zwaarste versnelling.</p>
      <div data-uh-anim="ve-schakelen"></div>
      <p>In een echte motor kan bij het omschakelen toch een korte stroompiek ontstaan. Dat komt door magnetisme dat in de motor achterblijft.</p>`
  },
  'aanloop-vergelijking': {
    snap: `<p>De spanning per wikkeling is in ster √3 keer zo klein, maar het koppel is drie keer zo klein. Een vierkant laat zien waarom.</p>
      <div data-uh-anim="ve-tegels"></div>
      <p>Het koppel verandert met het kwadraat van de spanning. En √3 in het kwadraat is 3.</p>`
  },
  'gate-opladen': {
    snap: `<p>De gate is van de rest gescheiden door een isolerend laagje. Je laadt hem op, zoals een kleine condensator.</p>
      <div data-uh-anim="ve-laden"></div>
      <p>Er loopt dus alleen even stroom naar de gate tijdens het laden. Daarna blijft de lading zitten.</p>`
  },
  'gate-miller': {
    snap: `<p>De gate krijgt nog lading, maar zijn spanning blijft even gelijk. De lading is dan nodig om de drainspanning te laten dalen.</p>
      <div data-uh-anim="gateplateau"></div>
      <p>Kijk naar drie getallen: de lading stijgt, de gatespanning staat stil en de drainspanning daalt.</p>`
  },
  'gate-geleiding': {
    meer: `<p>Twee keer zo veel stroom geeft niet twee, maar vier keer zo veel warmte. Dat zie je met blokjes.</p>
      <div data-uh-anim="ve-blokjes"></div>
      <p>In een formule: P = I² × R. Een lage kanaalweerstand is daarom vooral bij grote stroom belangrijk.</p>`
  },
  'gate-uitschakelen': {
    snap: `<p>De spoelstroom kan niet ineens verdwijnen. Hij gaat van de MOSFET over naar de diode, zoals een stokje bij een estafette.</p>
      <div data-uh-anim="ve-estafette"></div>
      <p>Tijdens het overgeven staat er al spanning over de MOSFET. Daardoor ontstaat er bij elke keer schakelen even warmte.</p>`
  },
  'gate-koeling': {
    snap: `<p>De ribben maken het oppervlak groter. Dezelfde hoeveelheid warmte gaat dan weg bij een lagere temperatuur.</p>
      <div data-uh-anim="ve-ribben"></div>
      <p>Een koellichaam maakt het verlies niet kleiner. Vergelijk op het scherm de temperatuur met en zonder koellichaam.</p>`
  },
  vervolg: [
    { naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar houdt een regelaar een toerental of temperatuur vanzelf op de juiste waarde.' },
    { naar: '../../natuurkunde/elektriciteitsnetlab/index.html', tekst: 'Elektriciteitsnet', waarom: 'Daar zie je hoe stroom van zonneparken en centrales bij jou thuis komt.' }
  ]
};

export function registreerHulp(api) {
  const starterSettings = {keuze:'star', stertijd:3, last:0.15};
  const gateSettings = {voltage:24, current:3, gateR:33, frequency:20000, cooling:'sink', losses:'real'};
  const starter = aanloop(starterSettings).frames;
  const gate = gateProef(gateSettings).frames;
  const animations = [
    ['lijncontactor','Het anker van K1',starter.filter(f => f.t <= 0.49), 'aanloop', starterSettings, 3,
      f => f.gesloten[0] ? 'Het anker heeft de drie contacten gesloten.' : f.spoelen[0] ? 'De spoel trekt het anker aan.' : 'Zonder stuurstroom houdt de veer de contacten open.'],
    ['sterpauze','Open overgang van ster naar driehoek',starter.filter(f => f.t >= 2.95 && f.t <= 3.32), 'aanloop', starterSettings, 3,
      f => f.phase === 'star' ? 'K★ is nog dicht.' : f.phase === 'delta' ? 'KΔ is dicht.' : 'K★ en KΔ staan allebei open.'],
    ['gateplateau','De gatelading en de drainspanning',gate.filter(f => ['charge','miller','enhance'].includes(f.phase)), 'gatelading', gateSettings, 3,
      f => `Gatelading ${Math.round(f.charge)} nC. Gatespanning ${format(f.gate,1)} V. Drainspanning ${format(f.drain,1)} V.`]
  ];
  for (const [id,naam,frames,module,settings,fasen,caption] of animations) {
    api.animaties[id] = {naam, duur:7000, fasen, teken(t) {
      const frame = frames[Math.round(t * (frames.length - 1))];
      return {svg:`<svg class="proefcircuit" viewBox="0 0 500 249">${crossSection(module,frame,settings)}</svg>`,tekst:caption(frame)};
    }};
  }
}
