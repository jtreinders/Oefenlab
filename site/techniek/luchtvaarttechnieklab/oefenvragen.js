// Oefenvragen voor Oefenen op het model (zie ../oefenen/LEESMIJ.md en ../oefenen/adapter-werkbank.js).
// Namen in gewone taal: velden = schuiven en keuzes, namen = meetwaarden, onderdelen = punten in de tekening.
// Dit bestand hoort bij dit lab en wordt niet door bronnen/scheepvaart-luchtvaarttechniek/bouw.py overschreven.
import {keuzeStap, fmt} from '../oefenen/motor.js';

const eigen = (id, stap, params, vraag, groot, goed, fout, extra = {}) => ({
  id, stap, soort: stap === 'kijk' ? 'begrip-model' : 'voorspel', niveau: extra.niveau ?? 0,
  maak: (rng, ctx) => ({tag: extra.tag ?? (stap === 'kijk' ? 'kijk en leg uit' : 'voorspel'), vraag, groot, params: {...ctx.standaard, ...params}, dek: extra.dek ?? [],
    na: extra.na && {...extra.na, params: {...ctx.standaard, ...params, ...extra.na.params}}, stappen: [keuzeStap(extra.titel ?? 'Kies het goede antwoord', extra.instructie ?? 'Kijk naar het beeld en kies één antwoord.', goed, fout,
      {hint: extra.hint, goedTekst: extra.uitleg})]})
});

const vleugelNamen = {'Liftcoëfficiënt Cₗ': 'Liftgetal CL', 'Positieve modelgrens voor overtrek': 'Hoek waarbij de vleugel overtrekt'};
const vleugelMetingen = ['Liftkracht', 'Luchtweerstand', 'Liftcoëfficiënt Cₗ', 'Positieve modelgrens voor overtrek'];
const liftReken = {
  id: 'lift', niveau: 2, doel: 'Liftkracht', eenheid: 'kN', digits: 1,
  gegeven: ['rho', 'speed', 'area', 'Liftgetal CL'],
  vraag: () => 'Bereken de liftkracht in kN. Deel je antwoord in N door 1000.',
  formule: {juist: 'L = ½ × ρ × v² × A × CL', fout: [['L = ρ × v × A × CL', 'De snelheid staat in het kwadraat, en er hoort een factor ½ bij.'], ['L = ½ × ρ × v² ÷ A × CL', 'Een grotere vleugel geeft meer lift. Vermenigvuldig met het oppervlak.']]},
  bereken: g => 0.5 * g.rho * g.speed ** 2 * g.area * g['Liftgetal CL'] / 1000,
  invullen: g => `0,5 × ${fmt(g.rho, 3)} × ${fmt(g.speed, 0)}² × ${fmt(g.area, 0)} × ${fmt(g['Liftgetal CL'], 2)} ÷ 1000`,
  fouten: [[g => g.rho * g.speed ** 2 * g.area * g['Liftgetal CL'] / 1000, 'Je vergeet de factor ½.']],
  tol: 0.03, geldig: (g, p, a) => a > 1
};

export const oefenvragen = {
  vleugelprofielen: {
    velden: {profile: 'Soort vleugelprofiel', alpha: 'Invalshoek (hoe schuin de vleugel in de wind staat)', speed: 'Luchtsnelheid', rho: 'Dichtheid van de lucht', area: 'Oppervlak van de vleugel'},
    namen: vleugelNamen, metingen: vleugelMetingen,
    onderdelen: {'Neuslijst': 'Voorrand van de vleugel', 'Zog': 'Zog (wervelende lucht achter de vleugel)'},
    waarom: {'speed:Liftkracht': 'Lift groeit met de snelheid in het kwadraat. Twee keer zo snel geeft vier keer zoveel lift.',
      'area:Liftkracht': 'Een grotere vleugel duwt meer lucht omlaag. Dat geeft meer lift.'},
    reken: [liftReken],
    vragen: [
      eigen('autoraam', 'voorspel', {alpha: 4}, 'Steek in gedachten je hand uit het raam van een rijdende auto. Je kantelt je hand iets schuiner, met de voorkant omhoog.', 'Wat voel je?',
        'Je hand wordt omhoog geduwd', [['Je hand wordt omlaag geduwd', 'Met de voorkant omhoog duwt je hand de lucht omlaag. De lucht duwt terug: omhoog.'], ['Je voelt geen verschil', 'Een schuinere stand verandert hoe de lucht langs je hand stroomt.']],
        {hint: 'Je hand duwt de lucht een kant op. Welke kant duwt de lucht dan terug?', uitleg: 'Zo werkt een vleugel ook: een grotere invalshoek geeft meer lift, tot de vleugel overtrekt.', na: {params: {alpha: 10}, tekst: 'Getest met het model: bij een grotere invalshoek wordt de liftkracht groter.', markeer: 'Liftkracht'}}),
      eigen('overtrek', 'kijk', {alpha: 20}, 'De invalshoek is heel groot geworden.', 'Wat gebeurt er met de lucht boven de vleugel?',
        'Ze laat los en de lift stort in: de vleugel overtrekt', [['Ze stroomt nog beter langs de vleugel', 'Bij een te grote hoek kan de lucht de bocht over de bovenkant niet meer volgen.'], ['Ze gaat sneller en geeft meer lift', 'Boven een bepaalde hoek neemt de lift juist af.']],
        {hint: 'Kijk naar de lijnen boven de vleugel in het beeld.', uitleg: 'Overtrek is gevaarlijk bij lage snelheid, zoals bij landen.'}),
      eigen('equal-transit', 'kijk', {}, 'Een bekende uitleg zegt: de lucht boven en onder moet tegelijk bij de achterrand aankomen.', 'Klopt dat?',
        'Nee, de lucht boven komt zelfs eerder aan', [['Ja, dat is waarom een vleugel lift geeft', 'Metingen laten zien dat lucht boven de vleugel sneller gaat en eerder aankomt. Niets dwingt de lucht om tegelijk aan te komen.'], ['Ja, maar alleen bij een gewelfd profiel', 'Ook bij een gewelfd profiel komen de luchtdeeltjes niet tegelijk aan.']],
        {hint: 'Is er een reden waarom twee luchtdeeltjes elkaar achter de vleugel weer zouden moeten ontmoeten?', uitleg: 'Lift ontstaat omdat de vleugel de lucht omlaag buigt en de druk boven lager wordt.'})
    ]
  },
  vliegtuigkrachten: {
    tijd: 0,
    velden: {speed: 'Snelheid', mass: 'Massa', height: 'Hoogte', density: 'Dichtheid van de lucht (procent)', alpha: 'Invalshoek', path: 'Hoek van de vliegbaan', throttle: 'Gas'},
    metingen: ['Lift', 'Gewicht', 'Weerstand', 'Stuwkracht'],
    onderdelen: {'Liftvector': 'Pijl van de lift', 'Stuwvector': 'Pijl van de stuwkracht', 'Gewichtsvector': 'Pijl van het gewicht', 'Weerstandsvector': 'Pijl van de luchtweerstand'},
    waarom: {'mass:Gewicht': 'Gewicht is massa keer g. Een zwaarder vliegtuig wordt harder omlaag getrokken.',
      'throttle:Stuwkracht': 'Meer gas laat de motoren harder lucht naar achteren blazen.'},
    reken: [{
      id: 'gewicht', niveau: 0, doel: 'Gewicht', eenheid: 'kN', digits: 1,
      gegeven: ['mass'],
      vraag: () => 'Bereken het gewicht van het vliegtuig in kN. 1 t = 1000 kg. Gebruik g = 9,81 N/kg.',
      formule: {juist: 'Fz = m × g', fout: [['Fz = m ÷ g', 'Een zwaarder vliegtuig heeft meer gewicht. Vermenigvuldig met g.'], ['Fz = m × v', 'Snelheid heeft niets met gewicht te maken.']]},
      bereken: g => g.mass * 9.81,
      invullen: g => `${fmt(g.mass, 0)} × 1000 × 9,81 ÷ 1000`,
      tol: 0.01
    }],
    vragen: [
      eigen('kruisvlucht', 'kijk', {}, 'Het vliegtuig vliegt rechtdoor op dezelfde hoogte en met dezelfde snelheid.', 'Hoe groot is de lift?',
        'Even groot als het gewicht', [['Groter dan het gewicht', 'Dan zou het vliegtuig gaan stijgen.'], ['Kleiner dan het gewicht', 'Dan zou het vliegtuig dalen.']],
        {hint: 'Als iets niet sneller of langzamer gaat en niet stijgt of daalt, zijn de krachten in evenwicht.', uitleg: 'Bij een rechte, vlakke vlucht heffen lift en gewicht elkaar op. Stuwkracht en weerstand ook.'})
    ]
  },
  stuurvlakken: {
    tijd: 0,
    velden: {aileron: 'Rolroeren', elevator: 'Hoogteroer (− neus omlaag / + neus omhoog)', rudder: 'Richtingsroer', speed: 'Luchtsnelheid'},
    namen: {'Rolmoment': 'Draaiende werking bij rollen', 'Stampmoment': 'Draaiende werking bij stampen (neus op en neer)', 'Giermoment': 'Draaiende werking bij gieren (neus links en rechts)'},
    metingen: ['Rolmoment', 'Stampmoment', 'Giermoment'],
    waarom: {'speed:Draaiende werking bij rollen': 'Roeren werken door de lucht die erlangs stroomt. Hoe sneller, hoe sterker.'},
    vragen: [
      eigen('roer-rol', 'kijk', {aileron: 15, elevator: 0, rudder: 0}, 'De piloot beweegt de rolroeren aan de uiteinden van de vleugels.', 'Hoe beweegt het vliegtuig?',
        'Het kantelt om de lengteas: één vleugel omhoog, de andere omlaag', [['De neus gaat omhoog', 'Dat doet het hoogteroer in de staart.'], ['De neus draait naar links of rechts', 'Dat doet het richtingsroer in de staart.']],
        {hint: 'De rolroeren zitten aan de vleugeltippen en bewegen tegengesteld.', uitleg: 'Rollen is nodig om een bocht in te zetten.'}),
      eigen('roer-hoogte', 'kijk', {aileron: 0, elevator: 15, rudder: 0}, 'De piloot trekt aan de stuurknuppel. Het hoogteroer in de staart gaat omhoog.', 'Wat doet de neus?',
        'De neus gaat omhoog', [['De neus gaat omlaag', 'Het roer omhoog duwt de staart omlaag. Dan kantelt de neus omhoog.'], ['Het vliegtuig kantelt opzij', 'Opzij kantelen doe je met de rolroeren.']],
        {hint: 'Het hoogteroer duwt de staart een kant op. De neus gaat dan de andere kant op.', uitleg: 'Dat heet stampen: draaien om de dwarsas.'}),
      eigen('roer-richting', 'kijk', {aileron: 0, elevator: 0, rudder: 15}, 'De piloot trapt op een pedaal. Het richtingsroer in het staartvlak draait.', 'Wat doet het vliegtuig?',
        'De neus draait naar links of rechts', [['De neus gaat omhoog', 'Dat doet het hoogteroer.'], ['Het vliegtuig gaat sneller', 'Een roer verandert alleen de richting, niet de snelheid.']],
        {hint: 'Het richtingsroer zit rechtop in de staart, net als het roer van een boot.', uitleg: 'Dat heet gieren: draaien om de verticale as.'}),
      eigen('roer-stil', 'voorspel', {speed: 0, aileron: 20}, 'Het vliegtuig staat stil op het platform. De piloot beweegt de rolroeren.', 'Kantelt het vliegtuig?',
        'Nee, zonder luchtstroom geven de roeren geen kracht', [['Ja, net als in de lucht', 'Roeren werken alleen als er lucht langs stroomt.'], ['Ja, maar langzamer', 'Bij snelheid nul stroomt er geen lucht langs de roeren.']],
        {hint: 'Waar komt de kracht van een roer vandaan?', uitleg: 'Daarom reageert een vliegtuig bij lage snelheid traag op de roeren.'})
    ]
  },
  'flaps-slats-spoilers': {
    velden: {alpha: 'Invalshoek', speed: 'Luchtsnelheid', flap: 'Stand van de flaps', slat: 'Stand van de slats', spoiler: 'Stand van de spoilers'},
    namen: vleugelNamen, metingen: ['Liftkracht', 'Luchtweerstand', 'Positieve modelgrens voor overtrek'],
    onderdelen: {'Slat': 'Slat (klep aan de voorkant)', 'Flap': 'Flap (klep aan de achterkant)', 'Spoiler': 'Spoiler (klep op de bovenkant)'},
    waarom: {'flap:Liftkracht': 'Flaps maken de vleugel boller en groter. Dat geeft meer lift bij lage snelheid.',
      'spoiler:Liftkracht': 'Spoilers verstoren de luchtstroom boven de vleugel. Daardoor neemt de lift af.'},
    vragen: [
      eigen('landen', 'kijk', {flap: 30, speed: 70}, 'Het vliegtuig gaat landen en vliegt langzaam.', 'Waarom gaan de flaps uit?',
        'Om ook bij lage snelheid genoeg lift te houden', [['Om sneller te vliegen', 'Flaps geven meer luchtweerstand. Ze maken het vliegtuig juist langzamer.'], ['Om minder lift te hebben', 'Bij landen wil je langzaam vliegen zonder te vallen. Dan heb je juist extra lift nodig.']],
        {hint: 'Lift hangt af van snelheid. Wat moet er gebeuren als de snelheid omlaag gaat?', uitleg: 'Flaps maken de vleugel boller en groter.'}),
      eigen('spoiler-baan', 'kijk', {spoiler: 50}, 'Het vliegtuig is net geland. De spoilers klappen omhoog.', 'Waarom?',
        'Ze halen de lift weg, zodat de wielen goed op de baan drukken', [['Ze geven extra lift', 'Spoilers verstoren de stroming boven de vleugel. De lift neemt af.'], ['Ze sturen het vliegtuig', 'Op de baan stuur je met het neuswiel.']],
        {hint: 'Waarom wil je na de landing dat het vliegtuig zwaar op de wielen staat?', uitleg: 'Zonder lift drukken de wielen harder op de baan. Dan werken de remmen beter.'})
    ]
  },
  straalmotoren: {
    velden: {type: 'Soort motor', bypass: 'Omloopverhouding (lucht om de kern heen)', flow: 'Hoeveel lucht de motor binnenhaalt', speed: 'Vliegsnelheid', height: 'Hoogte', throttle: 'Brandstoftoevoer',
      ratio: 'Hoe sterk de compressor de lucht samenperst', hot: 'Temperatuur na de verbranding', cycle: 'Kringproces'},
    verberg: ['cycle'],
    namen: {'Netto stuwkracht': 'Stuwkracht', 'Kernuitlaatsnelheid': 'Snelheid van de uitlaatgassen', 'Nuttig stuwvermogen / brandstofvermogen': 'Rendement'},
    metingen: ['Netto stuwkracht', 'Kernuitlaatsnelheid', 'Nuttig stuwvermogen / brandstofvermogen'],
    waarom: {'throttle:Stuwkracht': 'Meer brandstof geeft hetere, snellere uitlaatgassen. Dat geeft meer stuwkracht.',
      'flow:Stuwkracht': 'Meer lucht naar achteren blazen geeft meer stuwkracht.'},
    vragen: [
      eigen('volgorde', 'kijk', {type: 'Turbojet'}, 'Volg de lucht door de motor in het beeld, van voor naar achter.', 'Welke volgorde klopt?',
        'Inlaat → compressor → verbrandingskamer → turbine → uitlaat', [['Inlaat → verbrandingskamer → compressor → turbine → uitlaat', 'De lucht wordt eerst samengeperst. Pas daarna wordt er brandstof bij verbrand.'], ['Inlaat → turbine → compressor → verbrandingskamer → uitlaat', 'De turbine zit achter de verbrandingskamer. De hete gassen drijven hem aan.']],
        {hint: 'Een motor doet: zuigen, persen, verbranden, uitblazen.', uitleg: 'De turbine drijft via een as de compressor aan.'}),
      eigen('turbine-as', 'kijk', {type: 'Turbojet'}, 'De turbine zit achterin, de compressor voorin. Ze zitten op dezelfde as.', 'Wat doet de turbine?',
        'Hij haalt energie uit de hete gassen en drijft de compressor aan', [['Hij perst de lucht samen', 'Dat doet de compressor voorin.'], ['Hij verbrandt de brandstof', 'Verbranden gebeurt in de verbrandingskamer, vóór de turbine.']],
        {hint: 'Kijk welk onderdeel met de as verbonden is.', uitleg: 'Zonder turbine zou de compressor niet draaien.'})
    ]
  },
  propellervliegtuigen: {
    velden: {type: 'Soort motor', rpm: 'Toerental van de propeller', blade: 'Hoek van de bladen', diameter: 'Diameter van de propeller', speed: 'Vliegsnelheid', throttle: 'Gas', height: 'Hoogte'},
    namen: {'Asvermogen': 'Vermogen van de as', 'Askoppel': 'Draaikracht op de as', 'As naar nuttig stuwvermogen': 'Rendement van de propeller'},
    metingen: ['Stuwkracht', 'Asvermogen', 'Askoppel', 'As naar nuttig stuwvermogen'],
    // Het punt Slipstroom ligt in de tekening op de motor; daarom doet het niet mee met Wijs aan.
    wijs: ['Propellerblad', 'As en naaf'],
    reken: [{
      id: 'asvermogen', niveau: 1, doel: 'Vermogen van de as', eenheid: 'kW', digits: 0,
      gegeven: ['Draaikracht op de as', 'rpm'],
      vraag: () => 'Bereken het vermogen van de as in kW. De hoeksnelheid is ω = 2π × toerental ÷ 60. N·m × rad/s geeft W.',
      formule: {juist: 'P = M × ω', fout: [['P = M ÷ ω', 'Sneller draaien met dezelfde draaikracht kost meer vermogen. Vermenigvuldig.'], ['P = M × toerental', 'Reken het toerental eerst om naar hoeksnelheid: ω = 2π × n ÷ 60.']]},
      bereken: g => g['Draaikracht op de as'] * 2 * Math.PI * g.rpm / 60 / 1000,
      invullen: g => `${fmt(g['Draaikracht op de as'], 0)} × 2π × ${fmt(g.rpm, 0)} ÷ 60 ÷ 1000`,
      fouten: [[g => g['Draaikracht op de as'] * 2 * Math.PI * g.rpm / 60, 'Je antwoord is in W. Deel door 1000 voor kW.']],
      tol: 0.03, geldig: (g, p, a) => a > 5
    }]
  },
  helikoptertechniek: {
    velden: {layout: 'Soort rotor', mode: 'Vlucht', collective: 'Collectief: hoek van alle bladen tegelijk', cyclic: 'Cyclisch: kantelen naar voren of achteren', lateral: 'Cyclisch: kantelen naar links of rechts',
      rpm: 'Toerental van de rotor', mass: 'Massa', descent: 'Luchtstroom van onder bij autorotatie'},
    namen: {'Verticale lift': 'Liftkracht omhoog', 'Horizontale rotorkracht': 'Kracht naar voren of opzij', 'Verticale versnelling': 'Versnelling omhoog', 'Staartstuwkracht': 'Kracht van de staartrotor'},
    metingen: ['Verticale lift', 'Horizontale rotorkracht', 'Gewicht', 'Verticale versnelling', 'Staartstuwkracht'],
    onderdelen: {'Vaste ring': 'Vaste ring van de tuimelschijf', 'Meedraaiende ring': 'Meedraaiende ring van de tuimelschijf'},
    waarom: {'collective:Liftkracht omhoog': 'Een grotere bladhoek duwt meer lucht omlaag. Dat geeft meer lift.'},
    reken: [{
      id: 'gewicht', niveau: 0, doel: 'Gewicht', eenheid: 'kN', digits: 1,
      gegeven: ['mass'],
      vraag: () => 'Bereken het gewicht van de helikopter in kN. Gebruik g = 9,81 N/kg.',
      formule: {juist: 'Fz = m × g', fout: [['Fz = m ÷ g', 'Een zwaardere helikopter heeft meer gewicht. Vermenigvuldig met g.'], ['Fz = m × toerental', 'Het toerental heeft niets met het gewicht te maken.']]},
      bereken: g => g.mass * 9.81 / 1000,
      invullen: g => `${fmt(g.mass, 0)} × 9,81 ÷ 1000`,
      fouten: [[g => g.mass * 9.81, 'Je antwoord is in N. Deel door 1000 voor kN.']],
      tol: 0.01
    }],
    vragen: [
      eigen('staartrotor', 'kijk', {layout: 'Hoofdrotor + staartrotor'}, 'De hoofdrotor draait de ene kant op.', 'Waarom heeft de helikopter een staartrotor?',
        'Anders draait de romp de andere kant op', [['Om sneller vooruit te vliegen', 'De staartrotor duwt opzij, niet naar voren.'], ['Om meer lift te geven', 'De staartrotor staat rechtop en geeft geen lift.']],
        {hint: 'Actie is reactie: de motor draait de rotor, wat doet de rotor dan met de romp?', uitleg: 'Een coaxiale helikopter heeft twee rotoren die tegengesteld draaien. Die heeft geen staartrotor nodig.'}),
      eigen('hoveren', 'kijk', {}, 'De helikopter hangt stil in de lucht.', 'Welke krachten zijn even groot?',
        'De liftkracht omhoog en het gewicht', [['De liftkracht en de kracht van de staartrotor', 'De staartrotor duwt opzij. Die kracht staat niet tegenover de lift.'], ['Het gewicht en de kracht naar voren', 'Die krachten staan haaks op elkaar.']],
        {hint: 'Stilhangen betekent: niet stijgen en niet dalen.', uitleg: 'Bij stilhangen is de versnelling omhoog nul.'})
    ]
  },
  landingsgestellen: {
    velden: {gear: 'Landingsgestel', runway: 'Baan', skid: 'Antiblokkeer (antiskid)', spoiler: 'Spoilers', reverse: 'Omgekeerde stuwkracht', mass: 'Massa', speed: 'Snelheid bij de landing',
      sink: 'Daalsnelheid bij de landing', pressure: 'Druk in de veerpoot', brake: 'Remopdracht'},
    namen: {'Verticale wielbelasting': 'Kracht op de wielen', 'Geschatte veerweg bij impact': 'Hoe ver de veerpoot inveert', 'Wielremkracht': 'Remkracht van de wielen', 'Resterende stopafstand': 'Afstand tot stilstand'},
    metingen: ['Verticale wielbelasting', 'Geschatte veerweg bij impact', 'Wielremkracht', 'Resterende stopafstand'],
    onderdelen: {'Oleo-veerpoot': 'Veerpoot met olie (oleo)'},
    waarom: {'runway:Afstand tot stilstand': 'Op een natte of gladde baan hebben de banden minder grip. De remweg wordt langer.',
      'sink:Hoe ver de veerpoot inveert': 'Een hardere landing geeft een grotere klap. De veerpoot moet verder inveren.'},
    vragen: [
      eigen('antiskid', 'kijk', {runway: 'Glad', skid: 'Aan'}, 'Op een gladde baan remt de piloot hard. Antiskid staat aan.', 'Wat doet antiskid?',
        'Het laat de rem steeds even los, zodat de wielen niet blokkeren', [['Het remt extra hard', 'Een geblokkeerd wiel glijdt en remt slechter. Antiskid voorkomt dat juist.'], ['Het zet de motoren in zijn achteruit', 'Dat is omgekeerde stuwkracht, een apart systeem.']],
        {hint: 'Denk aan ABS in een auto.', uitleg: 'Een rollend wiel heeft meer grip dan een glijdend wiel.'})
    ]
  },
  cabinedruk: {
    tijd: 30,
    keuzes: {supply: {'Weinig (30%)': 30, 'Normaal (65%)': 65, 'Veel (100%)': 100}},
    velden: {mode: 'Regeling', height: 'Vlieghoogte', target: 'Gewenste cabinehoogte', supply: 'Luchttoevoer', valve: 'Uitstroomklep (handmatig)', temp: 'Gewenste temperatuur'},
    namen: {'Buitenluchtdruk': 'Luchtdruk buiten', 'Cabinedruk': 'Luchtdruk in de cabine', 'Drukverschil': 'Drukverschil tussen binnen en buiten', 'Openingsgraad uitstroomklep': 'Hoe ver de uitstroomklep open staat'},
    metingen: ['Buitenluchtdruk', 'Cabinedruk', 'Drukverschil', 'Openingsgraad uitstroomklep'],
    waarom: {'height:Luchtdruk buiten': 'Hoe hoger je komt, hoe minder lucht er boven je zit. De luchtdruk daalt.',
      'height:Drukverschil tussen binnen en buiten': 'Buiten daalt de druk, binnen houdt de regeling hem hoog. Het verschil wordt groter.'},
    reken: [{
      id: 'verschil', niveau: 0, doel: 'Drukverschil tussen binnen en buiten', eenheid: 'kPa', digits: 1,
      gegeven: ['Luchtdruk in de cabine', 'Luchtdruk buiten'],
      vraag: () => 'Bereken het drukverschil tussen de cabine en de buitenlucht.',
      formule: {juist: 'Δp = p cabine − p buiten', fout: [['Δp = p buiten − p cabine', 'Dan krijg je een negatief getal. Binnen is de druk hoger.'], ['Δp = p cabine + p buiten', 'Een verschil reken je uit met een min-som.']]},
      bereken: g => g['Luchtdruk in de cabine'] - g['Luchtdruk buiten'],
      invullen: g => `${fmt(g['Luchtdruk in de cabine'], 1)} − ${fmt(g['Luchtdruk buiten'], 1)}`,
      tol: 0.01, absTol: 0.3, geldig: (g, p, a) => a > 1
    }],
    vragen: [
      eigen('waarom-druk', 'kijk', {height: 11000}, 'Het vliegtuig vliegt op 11 km hoogte. Buiten is de luchtdruk heel laag.', 'Waarom wordt de cabine onder druk gezet?',
        'Zodat passagiers genoeg zuurstof kunnen inademen', [['Zodat het vliegtuig lichter wordt', 'Extra lucht in de cabine maakt het vliegtuig juist iets zwaarder.'], ['Zodat de motoren beter werken', 'De motoren halen hun lucht van buiten, niet uit de cabine.']],
        {hint: 'Wat merk je als je hoog in de bergen bent?', uitleg: 'Bij lage druk krijg je per ademteug te weinig zuurstof binnen.'})
    ]
  },
  vluchtfasen: {
    tijd: 0,
    velden: {fase: 'Fase van de vlucht', mass: 'Massa', factor: 'Snelheid vergeleken met normaal'},
    metingen: ['Lift', 'Gewicht', 'Stuwkracht', 'Weerstand', 'Invalshoek'],
    onderdelen: {'Vluchtprofiel': 'Stip met de plek in de vlucht', 'Lift': 'Pijl van de lift', 'Gewicht': 'Pijl van het gewicht', 'Stuwkracht': 'Pijl van de stuwkracht', 'Weerstand': 'Pijl van de luchtweerstand'},
    waarom: {'mass:Lift': 'Een zwaarder vliegtuig heeft meer lift nodig. De piloot vliegt dan met een grotere invalshoek.',
      'factor:Invalshoek': 'Bij minder snelheid levert de vleugel minder lift. De piloot trekt de neus omhoog om dat goed te maken.',
      'factor:Gewicht': 'Het gewicht hangt alleen af van de massa.'},
    reken: [{
      id: 'gewicht', niveau: 0, doel: 'Gewicht', eenheid: 'kN', digits: 0,
      gegeven: ['mass'],
      vraag: () => 'Bereken het gewicht in kN. 1 t = 1000 kg. Gebruik g = 9,81 N/kg.',
      formule: {juist: 'Fz = m × g', fout: [['Fz = m ÷ g', 'Meer massa geeft meer gewicht. Vermenigvuldig met g.'], ['Fz = m × v', 'De snelheid telt niet mee voor het gewicht.']]},
      bereken: g => g.mass * 9.81,
      invullen: g => `${fmt(g.mass, 0)} × 1000 × 9,81 ÷ 1000`,
      tol: 0.02
    }, {
      id: 'glijgetal', niveau: 1, doel: 'Lift gedeeld door weerstand', eenheid: '', digits: 1,
      gegeven: ['Lift', 'Weerstand'],
      vraag: () => 'Hoeveel keer zo groot is de lift als de weerstand? Dit getal zegt hoe zuinig het vliegtuig vliegt.',
      formule: {juist: 'lift ÷ weerstand', fout: [['weerstand ÷ lift', 'Je deelt andersom. De lift is de grootste van de twee.'], ['lift − weerstand', 'Dat is een verschil in kN. Hoeveel keer zo groot vind je door te delen.']]},
      bereken: g => g.Lift / g.Weerstand,
      invullen: g => `${fmt(g.Lift, 0)} ÷ ${fmt(g.Weerstand, 0)}`,
      fouten: [[g => g.Weerstand / g.Lift, 'Je deelt andersom.']],
      tol: 0.04, absTol: 0.3
    }],
    vragen: [
      eigen('fase-klim-lift', 'kijk', {fase: 'Klim'}, 'Het vliegtuig klimt met een vaste snelheid.', 'Welke kracht is groter dan in de kruisvlucht nodig zou zijn?',
        'De stuwkracht', [['De lift', 'De lift is in de klim juist iets kleiner dan het gewicht.'], ['Het gewicht', 'Het gewicht verandert niet doordat je klimt.']],
        {hint: 'Welke kracht moet het vliegtuig tegen de helling op duwen?', uitleg: 'De motoren overwinnen de weerstand én een deel van het gewicht.'}),
      eigen('fase-spoilers', 'kijk', {fase: 'Uitrol'}, 'Na de landing klappen de spoilers omhoog. De lift wordt klein.', 'Waarom is dat handig?',
        'De wielen dragen meer en kunnen beter remmen', [['Het vliegtuig wordt lichter', 'Het gewicht blijft gelijk. Alleen de verdeling tussen vleugel en wielen verandert.'], ['De motoren krijgen meer lucht', 'Spoilers zitten boven op de vleugel. Ze verstoren de lift.']],
        {hint: 'Wat gebeurt er met de kracht op de banden als de vleugel niet meer meedraagt?', uitleg: 'Meer kracht op de banden geeft meer grip.'}),
      eigen('fase-daling', 'voorspel', {fase: 'Kruisvlucht'}, 'Het vliegtuig gaat van de kruisvlucht over in een daling met vaste snelheid.', 'Wat gebeurt er met de stuwkracht?',
        'Die wordt veel kleiner', [['Die wordt veel groter', 'Bergaf trekt een deel van het gewicht het vliegtuig al vooruit.'], ['Die blijft gelijk', 'Het gewicht helpt nu mee langs de baan. De motoren hoeven minder te doen.']],
        {hint: 'Denk aan fietsen: hoeveel moet je trappen als je een helling af gaat?', uitleg: 'In de daling draaien de motoren bijna stationair.', na: {params: {fase: 'Daling'}, t: 0, tekst: 'Getest met het model: vergelijk de stuwkracht.', markeer: 'Stuwkracht'}})
    ]
  }
};
