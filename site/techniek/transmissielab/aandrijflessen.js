import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import * as model from './aandrijfmodel.js';
import * as beeld from './aandrijfbeeld.js';
import {oefenvragen} from './aandrijfvragen.js';

const tekstTeken = n => n < 0 ? 'andersom' : n > 0 ? 'zelfde kant op' : 'staat stil';
export const lessen = [
  les({
    id: 'planeet', title: 'Planeetwielstel',
    summary: 'Eén stel tandwielen geeft vier verschillende overbrengingen. Het maakt uit welk deel je vasthoudt.',
    overlays: ['Vooraanzicht', 'Hefboomdiagram'], resetOnInput: false, speed: () => .22,
    inputs: [k('stand', 'Wat houd je vast?', model.STANDEN), k('zon', 'Tanden zonnewiel', ['24', '30', '36']), r('rpm', 'Ingaand toerental', 'omw/min', 1200, 300, 3000, 50), r('koppel', 'Ingaand koppel', 'Nm', 50, 10, 150, 5)],
    model: p => model.planeet(p),
    metrics: s => [m('Overbrengingsverhouding', s.i, '', 2), m('Uitgaand toerental', s.uit, 'omw/min', 0), m('Uitgaand koppel', s.uitKoppel, 'Nm', 1),
      m('Koppel op het vaste deel', s.steun, 'Nm', 1), m('Toerental planeetwiel', s.planeet, 'omw/min', 0), m('Draairichting uitgang', tekstTeken(s.uit))],
    draw: beeld.planeetView, stapIds: ['pl-delen', 'pl-vast', 'pl-achteruit', 'pl-samen'],
    steps: [
      ['Vier delen', 'In het midden zit het <strong>zonnewiel</strong>. Eromheen draaien drie <strong>planeetwielen</strong>. Die zitten samen op de <strong>drager</strong>. Buitenom ligt het <strong>ringwiel</strong>, met tanden aan de binnenkant.', .4],
      ['Eén deel houd je vast', 'Hier staat het ringwiel vast. Het zonnewiel duwt de planeetwielen rond. Ze rollen langs de binnenkant van het ringwiel en nemen de drager mee. De drager draait langzamer en levert meer koppel.', 1.1, 'Vooraanzicht', {stand: model.STANDEN[0]}],
      ['Achteruit', 'Houd je de drager vast, dan kunnen de planeetwielen niet meer rondlopen. Ze draaien alleen om hun eigen as. Het ringwiel draait dan de andere kant op.', 1.6, 'Vooraanzicht', {stand: model.STANDEN[2]}],
      ['Alles aan elkaar', 'Koppel je twee delen aan elkaar, dan kan er niets meer over elkaar rollen. Het hele stel draait als één blok. De overbrengingsverhouding is 1.', 2.1, 'Vooraanzicht', {stand: model.STANDEN[3]}]
    ]
  }, `
Welk deel zit in het midden van een planeetwielstel?|Het zonnewiel|Het ringwiel|De drager|De planeetwielen draaien om het zonnewiel heen, zoals planeten om de zon.
Waar zitten de drie planeetwielen op vast?|Op de drager|Op het huis|Op het zonnewiel|De drager houdt de assen van de planeetwielen op hun plek.
Je koppelt het zonnewiel en het ringwiel aan elkaar. Hoe draait de drager?|Even snel als de ingang|Twee keer zo langzaam|Helemaal niet|Er kan niets over elkaar rollen. Alles draait als één blok.
Waarom kan één planeetwielstel meerdere versnellingen geven?|Je kunt telkens een ander deel vasthouden of koppelen|De tandwielen schuiven van elkaar af|Het aantal tanden verandert tijdens het rijden|De tandwielen blijven altijd in elkaar grijpen. Alleen de remmen en koppelingen wisselen.
Welk deel houd je vast voor achteruit, als het zonnewiel aandrijft?|De drager|Het ringwiel|Geen enkel deel|De planeetwielen werken dan als tussenwiel. Dat keert de draairichting om.
Waarom moet het vaste deel stevig aan het huis zitten?|Het vangt het verschil tussen het uitgaande en het ingaande koppel op|Het draagt alleen zijn eigen gewicht|Het voert de olie af|Alle koppels op het stel zijn samen nul. Meer koppel eruit dan erin kan alleen als het huis tegenhoudt.
Een zonnewiel met 28 tanden drijft aan. Het ringwiel heeft 84 tanden en staat vast. Wat is de overbrengingsverhouding naar de drager?|#4||0.01|i = 1 + 84 : 28 = 4.
Waarom verdelen drie planeetwielen de belasting beter dan één?|Er dragen steeds drie tandparen tegelijk en de krachten op het midden heffen elkaar op|Drie wielen draaien sneller dan één|Met drie wielen verandert de overbrengingsverhouding|De verhouding volgt uit de tanden van zon en ring. Het aantal planeetwielen telt daarin niet mee.
`),
  les({
    id: 'omvormer', title: 'Koppelomvormer',
    summary: 'Olie brengt de kracht van de motor over naar de automaat. Bij wegrijden wordt het koppel zelfs groter.',
    overlays: ['Doorsnede', 'Schoepen uitgerold', 'Grafiek'], resetOnInput: false, speed: p => .12 + p.pomp / 9000,
    inputs: [r('pomp', 'Toerental motor en pomp', 'omw/min', 1800, 800, 4000, 100), r('verhouding', 'Snelheid turbine : pomp', '%', 20, 0, 98, 1), k('brug', 'Overbruggingskoppeling', ['Open', 'Gesloten'])],
    model: p => model.omvormer(p),
    metrics: s => [m('Koppel van de motor', s.opgenomen, 'Nm', 0), m('Koppel naar de bak', s.uit, 'Nm', 0), m('Koppelversterking', s.K, '×', 2), m('Toerental turbine', s.turbine, 'omw/min', 0),
      m('Rendement', s.rendement * 100, '%', 0), m('Warmte in de olie', s.warmte, 'kW', 1), m('Leidwiel', s.stand)],
    draw: beeld.omvormerView, stapIds: ['ko-pomp', 'ko-leidwiel', 'ko-vrijloop', 'ko-dicht'],
    steps: [
      ['Pomp en turbine', 'De motor draait de <strong>pomp</strong> rond. De schoepen slingeren de olie naar buiten. Daar stroomt de olie de <strong>turbine</strong> in en duwt die rond. De pomp en de turbine raken elkaar niet.', .8, 'Doorsnede', {verhouding: 30}],
      ['Het leidwiel helpt mee', 'Uit de turbine stroomt de olie tegen de draairichting in. Het <strong>leidwiel</strong> staat stil en buigt de olie om. De olie komt nu met de draairichting mee in de pomp. Daardoor wordt het koppel op de turbine groter dan dat van de motor.', 3.2, 'Schoepen uitgerold', {verhouding: 0}],
      ['Bijna even snel', 'Draait de turbine bijna net zo snel als de pomp? Dan raakt de olie het leidwiel aan de achterkant. Het zit op een <strong>vrijloop</strong> en gaat vrij meedraaien. De koppelversterking is dan 1.', 3.6, 'Schoepen uitgerold', {verhouding: 93}],
      ['Koppeling dicht', 'Olie blijft altijd een beetje achter. Dat kost energie: de olie wordt warm. Bij rustig rijden drukt de <strong>overbruggingskoppeling</strong> de turbine vast op het huis. Dan is er geen verschil in toerental meer.', 4, 'Doorsnede', {brug: 'Gesloten'}]
    ]
  }, `
Wat brengt in de koppelomvormer de kracht over van pomp naar turbine?|Stromende olie|Een tandriem|Twee platen die op elkaar drukken|De schoepen van de pomp geven de olie snelheid. De olie duwt tegen de turbine.
Welk deel zit vast aan de motor?|De pomp|De turbine|Het leidwiel|Het huis en de pomp draaien samen met de krukas.
Waarom slaat de motor van een automaat niet af als je stilstaat?|De pomp kan draaien terwijl de turbine stilstaat|De automaat zet de motor los van de olie|De turbine draait achteruit|De olie glijdt langs de stilstaande turbine.
Wat doet het leidwiel bij het wegrijden?|Het buigt de olie om, zodat die met de draairichting mee de pomp in gaat|Het koelt de olie af|Het houdt de turbine vast|Zonder leidwiel zou de olie de pomp juist afremmen.
Waarom zit er een vrijloop onder het leidwiel?|Dan kan het leidwiel meedraaien als de turbine bijna even snel draait als de pomp|Dan kan de motor achteruit draaien|Dan kan de olie uit het huis stromen|De olie raakt het leidwiel dan van achteren. Een stilstaand leidwiel zou in de weg zitten.
Waarom sluit de overbruggingskoppeling bij rustig rijden?|Dan gaat er geen energie meer verloren door slip in de olie|Dan wordt de koppelversterking groter|Dan kan het leidwiel stilstaan|Zonder verschil in toerental is er geen slipverlies. De koppelversterking is dan 1.
De koppelversterking is 1,8 en de turbine draait 40% van het toerental van de pomp. Bereken het rendement in procent.|#72|%|0.5|Rendement = koppelverhouding × toerenverhouding = 1,8 × 0,40 = 0,72.
Je staat stil en geeft gas met de rem ingetrapt. Waar blijft het vermogen van de motor?|Het wordt warmte in de olie|Het gaat naar de wielen|Het wordt opgeslagen in het leidwiel|De turbine draait niet. Er komt dan geen mechanisch vermogen uit.
`),
  les({
    id: 'automaat', title: 'Automatische versnellingsbak',
    summary: 'Twee planeetwielstellen, twee koppelingen en twee remmen maken samen drie versnellingen en achteruit.',
    overlays: ['Doorsnede', 'Planeetwielen', 'Schakellijnen'], resetOnInput: false, speed: (p, s) => s.vrij && !s.uit ? .2 : .1 + .2 * Math.min(1, s.v / 60),
    inputs: [k('hendel', 'Keuzehendel', ['D', 'R', 'N', 'P']), r('snelheid', 'Snelheid van de auto', 'km/h', 12, 0, 140, 1), r('gas', 'Gaspedaal', '%', 30, 5, 100, 5)],
    model: p => model.automaat(p),
    metrics: s => [m('Versnelling', s.trap), m('Dichte koppelingen en remmen', s.aan.join(' + ') || 'geen'), m('Overbrengingsverhouding', s.i, '', 2), m('Toerental ingaande as', s.ingaand, 'omw/min', 0),
      m('Toerental uitgaande as', s.uit, 'omw/min', 0), m('Schakelt naar 2 bij', s.grensen[0], 'km/h', 0), m('Schakelt naar 3 bij', s.grensen[1], 'km/h', 0)],
    draw: beeld.automaatView, stapIds: ['au-delen', 'au-een', 'au-twee', 'au-drie', 'au-schakelen'],
    steps: [
      ['Koppelen en remmen', 'De tandwielen in een automaat grijpen altijd in elkaar. <strong>Koppelingen</strong> (K) maken een deel vast aan de ingaande as. <strong>Remmen</strong> (B) houden een deel vast aan het huis. Oranje is dicht.', .5, 'Doorsnede', {hendel: 'N', snelheid: 0}],
      ['Eerste versnelling', 'K1 drijft het voorste ringwiel aan. B2 houdt de achterste drager vast. Beide stellen helpen mee. De uitgaande as draait 2,5 keer zo langzaam als de ingaande as.', 1, 'Planeetwielen', {hendel: 'D', snelheid: 12, gas: 30}],
      ['Tweede versnelling', 'B2 gaat open en B1 pakt de trommel van het zonnewiel vast. Nu werkt alleen het voorste stel. De overbrengingsverhouding is 1,5.', 1.7, 'Planeetwielen', {hendel: 'D', snelheid: 40, gas: 30}],
      ['Derde versnelling en achteruit', 'Bij K1 en K2 samen draait alles als één blok: de verhouding is 1. Bij achteruit drijft K2 het zonnewiel aan en houdt B2 de achterste drager vast. Het achterste ringwiel draait dan andersom.', 2.3, 'Doorsnede', {hendel: 'R', snelheid: 10}],
      ['Wanneer schakelt hij?', 'De regeling kijkt naar de snelheid en naar het gaspedaal. Geef je veel gas, dan schakelt hij later op. De motor blijft dan langer in een lage versnelling en levert meer trekkracht.', 3, 'Schakellijnen', {hendel: 'D', snelheid: 40, gas: 80}]
    ]
  }, `
Wat doet een rem in een automatische versnellingsbak?|Hij houdt een deel van een planeetwielstel vast aan het huis|Hij remt de wielen van de auto af|Hij stopt de motor|Door een deel vast te houden krijgt het stel een andere overbrenging.
Wat doet een koppeling in de automaat?|Hij maakt twee draaiende delen aan elkaar vast|Hij houdt een deel vast aan het huis|Hij schuift een tandwiel opzij|Dichte platen draaien samen.
Schuiven de tandwielen bij het schakelen van een automaat uit elkaar?|Nee, ze blijven altijd in elkaar grijpen|Ja, bij elke versnelling|Alleen bij achteruit|De bak wisselt alleen van koppeling of rem.
Je trapt het gaspedaal diep in. Wat verandert er aan het schakelen?|Hij schakelt pas bij een hogere snelheid op|Hij schakelt eerder op|Er verandert niets|Een lage versnelling geeft meer trekkracht. Bij veel gas houdt de bak die langer vast.
De bak gaat van de eerste naar de tweede versnelling. Welke wissel hoort daarbij?|B2 gaat open en B1 gaat dicht|K1 gaat open en K2 gaat dicht|B1 en B2 gaan allebei dicht|K1 blijft dicht. Alleen de rem wisselt.
Waarom mogen B1 en B2 niet samen helemaal dicht als K1 dicht is?|Dan staan het zonnewiel en de achterste drager vast en blokkeert de bak|Dan draait de uitgaande as dubbel zo snel|Dan loopt de olie uit de bak|Met beide delen vast kan het achterste ringwiel niet draaien. De uitgaande as staat dan vast.
Bereken de verhouding van de eerste versnelling: i = 2 + zonnewiel : ringwiel, met 30 en 75 tanden.|#2.4||0.01|2 + 30 : 75 = 2,4.
Waarom hebben moderne automaten acht of meer versnellingen?|De motor kan dan vaker dicht bij zijn zuinigste toerental draaien|De auto heeft dan geen koppelomvormer nodig|De tandwielen hoeven dan niet in elkaar te grijpen|Met kleinere stappen blijft het toerental dichter bij de gewenste waarde.
`),
  les({
    id: 'cvt', title: 'Traploze transmissie (CVT)',
    summary: 'Twee poelies veranderen van werkzame straal. Zo schuift de overbrenging zonder stappen mee.',
    overlays: ['Doorsnede', 'Toerental en snelheid'], resetOnInput: false, speed: p => .1 + p.rpm / 12000,
    inputs: [r('i', 'Overbrengingsverhouding', '', 1.6, .45, 2.4, .05), r('rpm', 'Toerental motor', 'omw/min', 2000, 800, 5000, 100), r('koppel', 'Koppel van de motor', 'Nm', 100, 20, 180, 5)],
    model: p => model.cvt(p),
    metrics: s => [m('Uitgaand toerental', s.uit, 'omw/min', 0), m('Uitgaand koppel', s.uitKoppel, 'Nm', 0), m('Straal op de motorpoelie', s.r1, 'mm', 1), m('Straal op de wielpoelie', s.r2, 'mm', 1),
      m('Nodige knijpkracht', s.knijp, 'kN', 1), m('Vermogen', s.vermogen, 'kW', 1)],
    draw: beeld.cvtView, stapIds: ['cvt-kegels', 'cvt-wegrijden', 'cvt-snelweg', 'cvt-toerental'],
    steps: [
      ['Kegels die schuiven', 'Elke poelie bestaat uit twee schuine schijven. Eén schijf kan opzij schuiven. Komen de schijven dichter bij elkaar, dan wordt de band naar buiten geduwd en loopt hij over een grotere straal.', .5, 'Doorsnede', {i: 1}],
      ['Wegrijden', 'De band ligt laag op de motorpoelie en hoog op de wielpoelie. De motor maakt dan veel omwentelingen voor één omwenteling van de uitgaande as. Dat geeft veel koppel.', 1, 'Doorsnede', {i: 2.4}],
      ['Snel rijden', 'Nu is het omgekeerd: de band ligt hoog op de motorpoelie. De uitgaande as draait sneller dan de motor. De band wordt niet langer. Wordt de ene straal groter, dan moet de andere kleiner worden.', 1.5, 'Doorsnede', {i: .5}],
      ['Eén toerental', 'Bij een bak met vaste stappen gaat het toerental steeds op en neer. Met een CVT kan de motor hetzelfde toerental houden terwijl de auto sneller gaat rijden.', 2, 'Toerental en snelheid', {i: 1.1, rpm: 2600}]
    ]
  }, `
Hoe verandert een CVT zijn overbrenging?|De schijven van de poelies schuiven naar elkaar toe of van elkaar af|Er schakelt een ander tandwiel in|De band wordt langer of korter|De band zoekt daardoor een andere straal.
De schijven van de motorpoelie gaan dichter bij elkaar. Waar gaat de band daar heen?|Verder naar buiten|Dichter naar de as|Hij blijft op dezelfde straal|De schuine schijven drukken de band naar buiten.
Wat gebeurt er dan met de band op de wielpoelie?|Hij zakt naar een kleinere straal|Hij gaat ook naar buiten|Hij komt los te liggen|De band houdt dezelfde lengte.
Welke stand past bij wegrijden?|Kleine straal op de motorpoelie, grote straal op de wielpoelie|Grote straal op de motorpoelie, kleine straal op de wielpoelie|Twee gelijke stralen|Dan is de overbrengingsverhouding het grootst en krijgen de wielen het meeste koppel.
Waarom moeten de schijven de band stevig knijpen?|De kracht gaat over door wrijving, anders slipt de band|De band moet warm blijven|Anders wordt de band korter|Zonder genoeg knijpkracht glijdt de band langs de schijven.
Wat is het voordeel van een CVT voor het toerental van de motor?|De motor kan een gunstig toerental houden terwijl de snelheid verandert|De motor draait altijd even snel als de wielen|De motor hoeft niet te draaien|De overbrenging past zich zonder stappen aan.
De band loopt over 40 mm op de motorpoelie en over 60 mm op de wielpoelie. De motor draait 1.800 omw/min. Bereken het uitgaande toerental.|#1200|omw/min|5|i = 60 : 40 = 1,5. En 1.800 : 1,5 = 1.200.
Waarom is er bij een kleine straal op de motorpoelie meer knijpkracht nodig?|Hetzelfde koppel geeft bij een kleinere straal een grotere kracht op de band|De schijven draaien daar sneller|De band is daar dunner|Koppel is kracht maal straal. Bij een kleinere straal moet de wrijvingskracht groter zijn.
`),
  les({
    id: 'riem', title: 'Riem en ketting',
    summary: 'Vergelijk een V-riem, een tandriem en een rollenketting. Kijk naar het strakke deel, het slappe deel en slip.',
    overlays: ['Doorsnede'], resetOnInput: false, speed: (p, s) => s.slipt ? .3 : .15 + p.rpm / 9000,
    inputs: [k('type', 'Soort', model.RIEMEN), r('d1', 'Diameter aandrijvend wiel', 'mm', 100, 80, 160, 5), r('d2', 'Diameter gedreven wiel', 'mm', 200, 80, 240, 5), r('rpm', 'Ingaand toerental', 'omw/min', 1400, 300, 3000, 50),
      r('koppel', 'Koppel van de motor', 'Nm', 20, 5, 60, 1), r('span', 'Voorspankracht in de riem', 'N', 400, 100, 1200, 20)],
    model: p => model.riem(p),
    metrics: s => [m('Overbrengingsverhouding', s.i, '', 2), m('Uitgaand toerental', s.uit, 'omw/min', 0), m('Kracht op de omtrek', s.F, 'N', 0), m('Kracht in het trekkende part', s.strak, 'N', 0), m('Kracht in het slappe part', s.slap, 'N', 0),
      m('Slip', s.slip * 100, '%', 1), m('Toestand', s.stand)],
    draw: beeld.riemView, stapIds: ['ri-parten', 'ri-slip', 'ri-tand', 'ri-ketting'],
    steps: [
      ['Strak en slap', 'Het aandrijvende wiel trekt aan één kant van de riem. Dat deel is strak: het <strong>trekkende part</strong>. Het andere deel is minder strak en hangt iets door: het <strong>slappe part</strong>.', .5, 'Doorsnede', {type: 'V-riem', koppel: 20, span: 400}],
      ['Slip', 'Een V-riem werkt met wrijving. Is het koppel te groot of de voorspanning te klein, dan slipt de riem. Het gedreven wiel blijft achter en de riem wordt heet.', 1, 'Doorsnede', {type: 'V-riem', koppel: 45, span: 200}],
      ['Tanden in plaats van wrijving', 'Bij een tandriem grijpen tanden in elkaar. Het gedreven wiel loopt precies gelijk mee. Daarom drijft zo’n riem vaak de nokkenas van een automotor aan.', 1.5, 'Doorsnede', {type: 'Tandriem', koppel: 20, span: 400}],
      ['Rollenketting', 'Een ketting is sterk en heeft geen voorspankracht nodig. De rollen leggen zich in de tandgaten. Het slappe part trekt bijna niet. Een ketting moet je wel smeren.', 2, 'Doorsnede', {type: 'Rollenketting', koppel: 30}]
    ]
  }, `
Welk deel van de riem trekt het gedreven wiel rond?|Het trekkende part|Het slappe part|Beide delen even hard|Het verschil tussen de krachten in beide delen drijft het wiel aan.
Welke aandrijving kan doorslippen?|Een V-riem|Een tandriem|Een rollenketting|Een V-riem werkt met wrijving. De andere twee grijpen in tanden.
Waarom drijft een tandriem vaak de nokkenas van een motor aan?|De nokkenas moet precies gelijk blijven lopen met de krukas|Een tandriem mag doorslippen|Een tandriem kan een as laten stilstaan|Door de tanden blijft de stand van beide assen kloppen.
Een V-riem slipt. Wat kun je doen?|De riem strakker spannen|Het koppel groter maken|Olie op de riem doen|Meer voorspanning geeft meer wrijving. Olie maakt de wrijving juist kleiner.
Waarom ligt een V-riem in een schuine groef?|De riem klemt zich vast tussen de wanden en krijgt meer grip|De riem wordt dan korter|De olie blijft dan in de groef|De riem raakt de wanden en niet de bodem.
Een tandwiel met 18 tanden drijft met een ketting een wiel met 45 tanden aan. Wat is de overbrengingsverhouding?|#2.5||0.01|45 : 18 = 2,5.
Een as levert 30 Nm op een riemschijf met een diameter van 120 mm. Bereken de kracht op de omtrek.|#500|N|3|F = M : r = 30 : 0,060 = 500 N.
Waarom loopt een ketting onrustig op een wiel met heel weinig tanden?|De ketting vormt een veelhoek, dus de straal wisselt steeds een beetje|De rollen draaien dan niet|De ketting rekt dan uit bij elke omwenteling|Met meer tanden lijkt de veelhoek meer op een cirkel.
`),
  les({
    id: 'glijlager', title: 'Glijlager en smering',
    summary: 'Een draaiende as trekt zichzelf op een dun laagje olie. Onderzoek wanneer het metaal elkaar raakt.',
    overlays: ['Doorsnede', 'Stribeck-kromme'], resetOnInput: false, speed: p => p.rpm ? .25 : 0,
    inputs: [r('rpm', 'Toerental van de as', 'omw/min', 600, 0, 3000, 10), r('kracht', 'Belasting', 'N', 3000, 500, 6000, 100), r('olie', 'Viscositeit van de olie', 'mPa·s', 20, 5, 100, 1)],
    model: p => model.glijlager(p),
    metrics: s => [m('Dunste oliefilm', s.film * 1e6, 'µm', 1), m('Soort smering', s.regime), m('Wrijvingsgetal', s.mu, '', 4), m('Hoogste oliedruk', s.piek / 1e6, 'MPa', 1), m('Warmte door wrijving', s.warmte, 'W', 0)],
    draw: beeld.lagerView, stapIds: ['gl-stil', 'gl-start', 'gl-film', 'gl-kromme'],
    steps: [
      ['Stilstand', 'De as rust op de lagerschaal. Er is geen oliefilm: metaal raakt metaal. Bij het starten is de wrijving daarom het grootst.', 0, 'Doorsnede', {rpm: 0}],
      ['Langzaam draaien', 'De as trekt olie mee in de nauwe spleet. De film is nog te dun: de hoogste ruwe puntjes raken elkaar. Dat heet <strong>gemengde smering</strong>.', .8, 'Doorsnede', {rpm: 30, kracht: 3000, olie: 20}],
      ['De as drijft', 'Bij een hoger toerental bouwt de olie in de nauwer wordende spleet zoveel druk op dat ze de as optilt. Het metaal raakt niet meer. De dunste plek ligt nu iets opzij.', 1.4, 'Doorsnede', {rpm: 900, kracht: 3000, olie: 20}],
      ['De Stribeck-kromme', 'De wrijving is het laagst als de film net dik genoeg is. Draait de as nog sneller, dan kost het wrijven van de olie zelf weer meer kracht.', 2, 'Stribeck-kromme', {rpm: 900, kracht: 3000, olie: 20}]
    ]
  }, `
Wat houdt de as in een goed draaiend glijlager omhoog?|De druk in de oliefilm|Kogels tussen de ringen|De lagerschaal, want die raakt de as|De as drijft op de olie.
Wanneer slijt een glijlager het meest?|Bij het starten en stoppen|Bij een constant hoog toerental|Als de as drijft op de olie|Dan is de film te dun of afwezig.
De belasting wordt groter. Wat gebeurt er met de dunste oliefilm?|Hij wordt dunner|Hij wordt dikker|Hij verandert niet|De as wordt dichter naar de lagerschaal gedrukt.
Waar ontstaat de hoge oliedruk?|Waar de spleet in de draairichting steeds nauwer wordt|Bij de olietoevoer bovenin|Overal rond de as evenveel|De as trekt olie de nauwe spleet in. De olie kan niet snel genoeg weg.
Olie wordt dunner als ze warm wordt. Wat betekent dat voor het lager?|De film wordt dunner, dus de kans op metaalcontact neemt toe|De film wordt dikker|De as gaat vanzelf sneller draaien|Een lagere viscositeit geeft minder draagkracht.
Wat is gemengde smering?|De olie draagt een deel en ruwe puntjes van het metaal dragen de rest|Er zitten twee soorten olie in het lager|Er zit water in de olie|De film is dan ongeveer net zo dik als de oneffenheden hoog zijn.
Een lager draagt 4.000 N met een wrijvingsgetal van 0,005. De as glijdt met 3 m/s. Bereken de warmte per seconde.|#60|W|0.5|P = μ × F × v = 0,005 × 4.000 × 3 = 60 W.
Waarom stijgt de wrijving weer bij een heel hoog toerental, terwijl niets elkaar raakt?|De lagen in de olie schuiven sneller langs elkaar|De as raakt de lagerschaal weer|De belasting wordt vanzelf groter|Het schuiven van de olie zelf kost dan de meeste energie.
`)
];
for (const les of lessen) les.oefenen = oefenvragen[les.id];
const onderzoek = {
  cvt: {vraag: 'Hoe hangt de knijpkracht af van de overbrengingsverhouding?', invoer: 'i', uitvoer: 'Nodige knijpkracht', punten: [.5, 1, 1.5, 2, 2.4], constant: 'Houd het koppel van de motor en het toerental gelijk.', tijd: .4},
  glijlager: {vraag: 'Hoe verandert de dunste oliefilm als de as sneller draait?', invoer: 'rpm', uitvoer: 'Dunste oliefilm', punten: [50, 200, 600, 1500, 3000], constant: 'Houd de belasting en de olie gelijk.', tijd: .4}
};
for (const les of lessen) if (onderzoek[les.id]) les.onderzoek = onderzoek[les.id];
