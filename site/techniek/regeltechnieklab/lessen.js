import {bank} from '../mechatronica/lab.js';
// Vaste ID's van de uitlegstappen, in de volgorde van `steps`. Ze horen bij uitleghulp.js.
const STAP_IDS={
  thermostaat:['ths-thuis','ths-meten','ths-schakelen','ths-band','ths-schommelt'], regelkring:['kring-signaal','kring-sluiten'],
  'aan-uit':['aan-band','aan-verschil'], p:['p-actie','p-eindpunt'], pi:['pi-som','pi-vergelijk'], pid:['pid-drie','pid-ruis'],
  niveau:['niv-peil','niv-belasting'], temperatuur:['temp-balans','temp-verlies'], toerental:['toer-koppel','toer-last'],
  staprespons:['stap-tijd','stap-demping'], bode:['bode-sinus','bode-kruising'], digitaal:['dig-momenten','dig-ruis'], tuners:['ontw-referentie','ontw-aanpak']
};
function lesson(id,title,summary,steps,options,questions){
  return {id,title,summary,steps:steps.map(s=>s.split(' | ')),stapIds:STAP_IDS[id],...options,questions:bank(questions)};
}
export const modules=[
lesson('thermostaat','Thermostaat thuis','Stel de thermostaat in en kijk hoe de kachel aan- en uitslaat.',[
  'De thermostaat thuis | In de kamer hangt een thermostaat. Daarop stel je de gewenste temperatuur in, bijvoorbeeld 20 °C. Dat is het doel van de regeling.',
  'Meten | In de thermostaat zit een temperatuurvoeler. Dat is de sensor: het deel dat meet. De voeler meet steeds hoe warm het in de kamer is.',
  'Vergelijken en schakelen | De thermostaat vergelijkt de meting met het doel. Is het te koud, dan zet hij de kachel aan. Is het warm genoeg, dan gaat de kachel uit. De kachel is de actuator: het deel dat iets doet.',
  'De schakelband | De kachel schakelt niet precies bij 20 °C. Dan zou hij steeds aan en uit klikken. Daarom is er een schakelband (hysterese). Bij een band van 1 K gaat de kachel aan bij 19,5 °C en uit bij 20,5 °C. 1 K (kelvin) verschil is hetzelfde als 1 °C verschil.',
  'Waarom het schommelt | De kamer warmt op als de kachel aan is en koelt af als hij uit is. Daarom schommelt de temperatuur rond het doel. Een brede band geeft minder schakelen, maar grotere schommelingen. Kies Simuleer tot 60 s en kijk naar de grafiek.'
],{params:{plant:'heat',kind:'Thermostaat',target:20,ambient:8,hysteresis:1,capacity:5000,disturbance:0,noise:0},simple:true,action:'Stel de thermostaat in',
  fields:['hysteresis','ambient','power','loss'],
  labels:{hysteresis:'Schakelband',ambient:'Buitentemperatuur',power:'Vermogen van de kachel',loss:'Warmteverlies (slechte isolatie = veel)'}},`
Welk onderdeel meet de temperatuur in de kamer? | De temperatuurvoeler in de thermostaat | De kachel | De radiatorkraan | De voeler is de sensor. Hij meet hoe warm het is.
Welk onderdeel warmt de kamer op? | De kachel | De thermostaat | De temperatuurvoeler | De kachel is de actuator. Die voert de opdracht van de thermostaat uit.
Wat stel je op de thermostaat in? | De gewenste temperatuur | De buitentemperatuur | Het vermogen van de kachel | De gewenste temperatuur is het doel van de regeling.
Gewenst 20 °C en een schakelband van 1 K. Bij welke temperatuur gaat de kachel aan? | 19,5 °C | 19 °C | 20 °C | De helft van de band ligt onder het doel: 20 − 0,5 = 19,5 °C.
Bij welke temperatuur gaat de kachel in diezelfde kamer weer uit? | 20,5 °C | 21 °C | 20 °C | De andere helft van de band ligt boven het doel: 20 + 0,5 = 20,5 °C.
Je maakt de schakelband van de thermostaat breder. Wat doet het aantal keer schakelen? | Het wordt minder | Het wordt meer | Het blijft gelijk | De temperatuur moet verder stijgen en dalen voordat de kachel schakelt.
Het vriest buiten. Wat zie je in de grafiek als de kachel uit is? | De kamer koelt sneller af | De kamer koelt niet meer af | De kachel gaat nooit meer aan | Bij een groter verschil met buiten stroomt de warmte sneller weg.
Waarom heet de thermostaat met kachel een gesloten regelkring? | De meting gaat terug naar de thermostaat | De deur van de kamer is dicht | De kachel staat altijd aan | De thermostaat gebruikt de meting om de kachel te schakelen. Zo is de kring rond.
`),
lesson('regelkring','Open en gesloten regelkring','Vergelijk een vaste regelactie met een regelaar die een sensor gebruikt.',[
  'Volg het signaal | De gewenste waarde is je doel. Het proces is de machine waarvan je een grootheid wilt veranderen.',
  'Sluit de kring | Een sensor meet de uitgang. De regelaar berekent doel min meting. Pas de verstoring aan en vergelijk de reacties.'
],{params:{plant:'second',target:.65,kind:'Open',kp:2,ki:.5},plants:true,kinds:['Open','P','PI'],fields:['open','kp','ki','disturbance']},`
Waar zit de gewenste waarde? | Vóór de regelaar | In de actuator | In de teruggaande kabel | De doelwaarde is de opdracht aan de regelaar.
Welk apparaat levert de gemeten waarde? | Sensor | Actuator | Aansluitdoos | De sensor zet de procesgrootheid om in een meetsignaal.
Bij doel 25 °C en meting 22 °C, wat is e? | +3 K | −3 K | 47 K | Trek de gemeten waarde af van de gewenste waarde.
Welke instelling maakt de regelkring open? | Vaste regelactie | Terugkoppeling met sensor | PI actief | Een vaste actuatorstand reageert niet op verandering van de gemeten waarde.
Welke verandering is bij de tank een verstoring? | Een extra afvoerkraan gaat open | De sensor wordt nauwkeuriger | De doelwaarde wordt ingetikt | Meer afvoer beïnvloedt het niveau buiten de gekozen regelactie om.
Wie vergelijkt de meting met het doel? | Regelaar | Proces | Overbrenging | De regelaar gebruikt de afwijking om een actie te berekenen.
Wat kan compenseren voor een extra warmtelek? | Meer verwarmingsvermogen bij een lagere meting | Dezelfde vaste actie behouden | Alle metingen negeren | Bij negatieve terugkoppeling moet de actie de afwijking verkleinen.
Wat doet een sensor die te hoog meet met de temperatuurregeling? | Kan de werkelijke waarde te laag maken | Maakt de actuator onafhankelijk | Elimineert alle afwijking | De regelaar reageert op de gemeten waarde en kan daardoor te weinig verwarmen.
`),
lesson('aan-uit','Aan-uitregeling','Stel de schakelband in en tel de schakelingen tussen verwarmen en koelen.',[
  'Kies de band | Rond de doeltemperatuur ligt een band. Binnen die band blijft de laatste toestand actief.',
  'Meet het verschil | Vergelijk een smalle band met een brede band. Bekijk het aantal schakelingen en de toppen in de grafiek.'
],{params:{kind:'Aan-uit',disturbance:0},fields:['ambient','power','loss','capacity','hysteresis','noise']},`
Doel 24 °C en bandbreedte 2 K. Waar schakelt de verwarming in? | 23 °C | 22 °C | 26 °C | De halve band ligt onder het doel.
Waar schakelt in diezelfde proef de koeling in? | 25 °C | 23 °C | 24 °C | De bovenste grens is het doel plus de halve band.
De sensor meet midden in de band. Welke actie volgt? | De vorige actie blijft staan | Altijd maximaal koelen | De actie wordt altijd nul | Hysterese gebruikt de geheugenstand van de schakelaar.
Wat gebeurt vaak met de schakelfrequentie bij een grotere band? | Die daalt | Die stijgt altijd | Die wordt gelijk aan het vermogen | De temperatuur moet verder bewegen voor het volgende schakelpunt.
Waarom kan een kleine band bij ruis onhandig zijn? | De meting kan beide grenzen snel passeren | Ruis schakelt de sensor blijvend uit | De omgevingstemperatuur wordt nul | Snelle schommelingen rond het doel kunnen onnodige schakelingen geven.
Het huis warmt gewichtiger op bij grotere thermische massa. Wat zie je aanvankelijk? | Langzamere temperatuurstijging | Hogere beginsprong | Negatieve warmtecapaciteit | Bij hetzelfde netto vermogen stijgt T minder snel als C groter is.
Bij doel 25 °C, omgeving 20 °C en verlies 100 W/K, hoeveel vermogen compenseert het verlies? | 500 W | 100 W | 2500 W | Het verlies is 100 × (25 − 20) watt.
Het maximale vermogen is kleiner dan het verlies op de ondergrens. Wat gebeurt er? | Het systeem bereikt de bovenste schakelgrens niet | De hysterese wordt nul | De sensor geeft automatisch de gewenste waarde | Het warmteevenwicht ligt al onder de schakelband.
`),
lesson('p','P-regeling','Varieer Kp en vergelijk de uitgang met vaste aansturing.',[
  'Bereken de actie | P staat voor proportioneel. Voor de begrenzing is de actie Kp maal de afwijking.',
  'Verklaar het eindpunt | De ruimte blijft warmte verliezen. Om met alleen P te blijven verwarmen is een positieve afwijking nodig.'
],{params:{kind:'P',disturbance:0},fields:['kp','ambient','power','loss','capacity','open','disturbance']},`
Bij Kp 0,2 en een fout van 2 K, welke actie vraagt P? | 40% | 10% | 100% | 0,2 × 2 = 0,4 van het maximale vermogen.
Wat doet dubbele Kp bij gelijke fout, buiten verzadiging? | Verdubbelt de actie | Halveert de actie | Verandert alleen de sensor | De actie is recht evenredig met Kp.
Waarom blijft na lang wachten vaak een afwijking bestaan? | Voor continu vermogen heeft P een fout nodig | P integreert te snel | De warmtecapaciteit groeit | Bij nul fout vraagt een zuivere P-regelaar nul vermogen.
Een actie van 120% is gevraagd. Wat levert de actuator? | 100% | 120% | 20% | De vermogenslimiet begrenst de opdracht.
Waar lees je de statische afwijking af? | Tussen doel en stationaire uitgang | Tussen twee beginpunten | Tussen P en I | Gebruik het vlakke deel van de grafiek.
Welk proces kan bij veel versterking duidelijk doorschieten? | Een ondergedempt tweede-ordesysteem | Een zuiver thermisch eerste-ordemodel zonder vertraging bij snelle sampling | Een vaste spanningsbron | Traagheid in meerdere toestanden kan overshoot veroorzaken.
Voor welke actie is de fout nul in een zuivere P-regelaar? | 0% | Altijd 50% | De actie is dan onbegrensd | De vermenigvuldiging met nul geeft nul.
Bij positief warmtelek en verzadigd vermogen is de afwijking groot. Helpt hogere Kp direct? | Nee, de actuator zit al aan zijn grens | Ja, vermogen verdubbelt | Ja, verlies wordt negatief | Achter dezelfde begrenzer blijft de regelactie maximaal.
`),
lesson('pi','PI-regeling','Vergelijk P en PI met hetzelfde proces en dezelfde proportionaliteit.',[
  'Sla fout op | I telt fout maal tijd op. Een afwijking die lang duurt, geeft steeds meer bijsturing.',
  'Vergelijk onder gelijke omstandigheden | De gestreepte lijn gebruikt alleen P. Zet anti-windup uit en gebruik een hoge doelwaarde om verzadiging te onderzoeken.'
],{params:{kind:'PI',disturbance:0},fields:['kp','ki','power','loss','capacity','disturbance'],toggles:[['anti','Anti-windup']]},`
Wat telt de I-term op? | Afwijking maal verstreken tijd | Alleen de grootste waarde | Het verschil tussen twee vermogens | Een integraal verzamelt het oppervlak onder de foutcurve.
Bij 2 K fout gedurende 3 s en Ki 0,05, hoeveel groeit I zonder begrenzing? | 0,30 | 0,10 | 6,05 | Vermenigvuldig 2 × 3 × 0,05.
Hoe kan PI bij nul fout toch warmte leveren? | De opgebouwde integraal blijft staan | Kp wordt oneindig | De sensor staat uit | Bij e = 0 verandert I niet, maar de bestaande I-waarde blijft.
Waarom kan PI overshoot geven? | Een opgebouwde I-term werkt na als de fout klein wordt | PI meet alleen de toekomstige waarde | De P-term verandert plots van eenheid | De opgeslagen integraal kan nog positief zijn als de uitgang het doel bereikt.
Wat is integratorverzadiging? | I bouwt verder op terwijl de actuator al maximaal is | De fout daalt exact tot nul | De gewenste waarde wordt gemeten | Bij windup blijft de interne opdracht toenemen zonder extra actuatorvermogen.
Wat verandert wanneer Ki exact nul is bij een verse start? | PI gedraagt zich als P | PI gedraagt zich als D | De P-term wordt negatief | De integraalterm wordt per stap niet groter.
Welke proef is het eerlijkst om P met PI te vergelijken? | Zelfde Kp, doel, proces en verstoring | Bij PI het warmtelek uitzetten | Bij P een ander doel kiezen | I hoort de enige gewijzigde factor te zijn.
Wanneer kan PI een blijvende afwijking opheffen? | Als het doel bereikbaar is en de lus stabiel is | Altijd, ook bij onvoldoende vermogen | Uitsluitend bij Ki nul | De regellus moet de nodige stationaire actie kunnen leveren.
`),
lesson('pid','PID-regeling','Bekijk de afzonderlijke P-, I- en D-bijdragen en de begrensde actuator.',[
  'Kijk naar de drie bijdragen | P gebruikt de afwijking, I onthoudt afwijking en D reageert op de snelheid waarmee de meting verandert.',
  'Verstoor de meting | Verhoog meetruis en Kd. Kijk naar de aparte D-lijn en naar de grenzen van de actuator.'
],{params:{plant:'second',target:.65,kind:'PID',kp:2,ki:.5,kd:.5},fields:[...['kp','ki','kd'],'omega','damping','disturbance','noise','filter'],toggles:[['anti','Anti-windup']]},`
De uitgang stijgt snel. Welk teken heeft de D-bijdrage? | Negatief | Positief | Altijd nul | D is hier min Kd maal de verandering van de meting per seconde.
Welke term wordt vooral groot bij snel wisselende meetruis? | D | I | Feedforward bij bekende last | Differentiëren versterkt snelle variaties in een signaal.
Wat kun je doen om snelle meetruis te beperken? | Een laagdoorlaatfilter toevoegen | De sampletijd altijd halveren zonder filter | De vermogenslimiet verhogen | Filteren vermindert snelle veranderingen en kan wel extra fasevertraging geven.
Waarom staat D op de meting in dit model? | Een doelstap veroorzaakt dan geen directe D-piek | P is daardoor niet nodig | De doelwaarde verandert nooit | De afgeleide gebruikt veranderende meting en krijgt de doelstap niet direct binnen.
Wanneer is de weergegeven P + I + D groter dan de actuatoractie? | Bij actuatorverzadiging | Alleen bij e = 0 | Alleen bij stilstaande tijd | De regelaar kan meer vragen dan de actuator kan leveren.
Welke term helpt de blijvende fout op te heffen? | I | Alleen D | Alleen het meetfilter | I groeit zolang er een fout bestaat en het proces bijsturing toelaat.
P = 0,6, I = 0,3 en D = −0,2. Welke relatieve actie ontstaat? | 0,7 | 1,1 | 0,1 | Tel de drie bijdragen inclusief teken op.
Wat kan op slechte stabiliteit wijzen? | Een oscillatie die niet uitdooft of steeds groter wordt | Eén afgevlakte overshoot | Eén kort foutsignaal na de stap | Beoordeel de ontwikkeling over meerdere perioden.
`),
lesson('niveau','Niveauregeling','Regel een tank met een inlaatklep en afvoer onder zwaartekracht.',[
  'Lees het peil | De sensor meet de vloeistofhoogte. Toevoer verhoogt het peil. Afvoer verlaagt het peil.',
  'Verander de belasting | De afvoer wordt vanaf 12 s groter. Sluit de kring en kijk hoe de inlaatklep daarop reageert.'
],{params:{plant:'tank',target:.78,kp:3,ki:.4,disturbance:.15},kinds:['Open','P','PI','PID'],fields:['area','inflow','outlet','kp','ki','kd','open','disturbance']},`
Welke twee debieten komen voor in de massabalans? | Toevoer en afvoer | Alleen afvoerdruk en tankoppervlak | Niveau en vermogen | Voor water met constante dichtheid is netto volumestroom gelijk aan toevoer min afvoer.
Toevoer 18 L/s en afvoer 12 L/s. Wat verzamelt de tank per seconde? | 6 L | 30 L | −6 L | Het toegevoerde volume minus het afgevoerde volume blijft achter.
Wat gebeurt bij gelijk debietverschil en dubbel tankoppervlak? | De peilverandering per seconde halveert | Die verdubbelt | Die blijft gelijk | dh/dt is netto debiet gedeeld door oppervlak.
Wat doet de afvoer als het peil stijgt? | Neemt toe met de wortel uit het peil | Daalt recht evenredig | Blijft altijd gelijk | De drukhoogte zorgt voor een grotere uitstroomsnelheid.
Toevoer en afvoer zijn gelijk. Wat doet het peil? | Blijft gelijk | Stijgt altijd | Springt naar het doel | Netto debiet is precies nul.
Op 12 s gaat de afvoer verder open. Wat is de eerste reactie van het echte niveau? | Het gaat dalen | Het gaat meteen stijgen | Het springt ogenblikkelijk omlaag | Extra afvoer verandert de helling, terwijl het aanwezige volume continu verandert.
Waarom kan een gewenst peil onhaalbaar zijn? | Op dat peil vraagt de afvoer meer dan de maximale toevoer | Elke sensor houdt vloeistof tegen | De tank heeft een oppervlak | Kijk naar de voorwaarden voor een stationaire massabalans.
Hoe kan feedforward de eerste daling beperken? | De toevoer direct verhogen wanneer de afvoer groter wordt | De meetwaarde vervangen door nul | De afvoer sneller leeg laten lopen | Een gemeten of bekende verstoring kan direct worden gecompenseerd.
`),
lesson('temperatuur','Temperatuurregeling','Volg thermische massa, verwarming en warmteverlies in een verwarmde ruimte.',[
  'Volg de energiebalans | Vermogen in min warmteverlies bepaalt hoe snel de temperatuur verandert.',
  'Verander het warmteverlies | Laat de regeling lopen met P. Vergelijk daarna opnieuw met PI bij hetzelfde doel en dezelfde ruimte.'
],{kinds:['Open','Aan-uit','P','PI','PID'],fields:['ambient','power','loss','capacity','kp','ki','kd','open','hysteresis','disturbance']},`
Welke waarde heeft de eenheid J/K? | Thermische capaciteit | Warmteverliescoëfficiënt | Temperatuur | J/K geeft benodigde energie per kelvin temperatuurverandering.
Wat is de fysieke eenheid van een warmtestroom? | W | K | m³/s | Watt is joule per seconde.
De ruimte is warmer dan buiten. Welk teken heeft warmteverlies naar buiten? | Positief naar buiten | Negatief naar buiten | Altijd nul | Het temperatuurverschil drijft warmtetransport van warm naar koud.
Wat daalt bij betere isolatie in dit model? | De verliescoëfficiënt in W/K | De gemeten temperatuur direct | De thermische capaciteit altijd | Minder warmte stroomt weg bij hetzelfde temperatuurverschil.
Met C = 2000 J/K en H = 100 W/K, wat is de tijdconstante? | 20 s | 0,05 s | 200.000 s | In het eerste-ordemodel is τ = C/H.
Vermogen in is 800 W en verlies 600 W. Wat is de netto warmtestroom? | +200 W | −200 W | +1400 W | Van de 800 W blijft 200 W over voor opwarming.
Wat gebeurt met de open-lustijdconstante bij dubbele thermische massa? | Die verdubbelt | Die halveert | Die blijft gelijk | Het proces reageert trager, want τ = C/H.
Waarom wisselt de aan-uitregeling rond het doel? | De actie verandert pas bij de grenzen van de hysterese | De capaciteit springt elke seconde | Een sensor kan alleen buiten meten | De bereikte temperatuur beweegt tussen de schakelgrenzen.
`),
lesson('toerental','Toerentalregeling','Laat een elektromotor een plotselinge extra last opvangen.',[
  'Kijk naar het verschil in koppel | Het motorkoppel versnelt de as. Wrijving en belasting remmen de as.',
  'Laat de belasting stijgen | Vanaf 12 s neemt de last toe. Meet de afwijking en kijk of de regelaar weer bij het doel komt.'
],{params:{plant:'motor',target:135,kp:.03,ki:.007,kd:.01,disturbance:1},kinds:['Open','P','PI','PID'],fields:['load','disturbance','maxTorque','inertia','kp','ki','kd','open']},`
Waarmee meet je snelheid van de as? | Encoder | Thermostaat | Drukmeter | Een encoder produceert pulsen of een hoekmeting waaruit snelheid volgt.
Wat is de eenheid van motorkoppel? | Nm | W | omw/min | Koppel is een draaimoment.
Bij stilstaande as en aanwezig koppel, wat is het mechanische asvermogen? | 0 W | Het volledige elektrisch vermogen | Het koppel in watt | P = M × ω en ω is nul.
Hoeveel vermogen levert 4 Nm bij 10 rad/s? | 40 W | 2,5 W | 14 W | Vermenigvuldig draaimoment met hoeksnelheid.
Wat zie je direct na een extra tegenkoppel? | Het toerental begint te dalen | Het toerental springt omhoog | De wrijving wordt nul | De netto versnelling daalt. De snelheid zelf verandert continu door traagheid.
Wat verandert bij een kleinere traagheid en hetzelfde netto koppel? | De versnelling wordt groter | Het stationaire koppel vervalt | De sensor gaat langzamer | Versnelling is netto koppel gedeeld door J.
Wat doet feedforward bij een bekende stijging van de last? | Verhoogt meteen gevraagd motorkoppel | Wacht tot de integraal nul is | Verlaagt de stroomsnelheid in de tank | Er hoeft eerst geen grote toerentalafwijking te ontstaan.
Waarom kan verzadiging een lage snelheid geven? | Het maximale koppel dekt de last en wrijving op doelsnelheid niet | Het aantal polen verandert vanzelf | De wrijving wordt nul | Bij het doel is minstens lastkoppel plus wrijvingskoppel nodig.
`),
lesson('staprespons','Staprespons en systeemgedrag','Leid tijdconstante en demping af uit genormaliseerde responsen.',[
  'Lees tijd vanaf de stap | Dode tijd verschuift het begin. Na één tijdconstante bereikt een eerste-ordesysteem ongeveer 63,2% van de stap.',
  'Vergelijk demping | Een tweede-ordesysteem met kleine positieve demping kan over de eindwaarde heen gaan. Kijk wanneer het binnen de 2%-band blijft. Test ook nul demping en negatieve demping.'
],{},`
Wanneer bereikt de eerste-ordekromme ongeveer 63,2%? | Eén tijdconstante na het einde van de dode tijd | Vlak vóór de ingangsstap | Altijd na 63,2 seconden | De eerste-ordeformule geeft 1 − exp(−1).
Bij 2 s dode tijd en τ = 4 s, wanneer zie je 63,2%? | 6 s | 4 s | 8 s | Tel dode tijd en tijdconstante op.
Wat verandert alleen bij een langere dode tijd? | De respons schuift naar later | De demping verdubbelt | De eindwaarde wordt nul | De tijdverschuiving vervormt de staprespons niet.
Welke dempingsfactor geeft een ondergedempt model? | 0,4 | 1 | 1,4 | Voor 0 < ζ < 1 heeft het systeem complexe polen en overshoot.
Wat geeft een grotere eigenfrequentie bij gelijke demping? | Snellere respons | Langere dode tijd | Grotere stationaire eindwaarde | De tijd in de dynamische formule wordt met de eigenfrequentie geschaald.
Hoe meet je de 2%-insteltijd? | Vanaf de stap tot het laatste binnentreden in de band | Tot het eerste kruisen van de eindwaarde | Tot de eerste overshoot | De uitgang moet daarna binnen de band blijven.
Een genormaliseerde stap bereikt 1,20 als hoogste waarde. Welke overshoot? | 20% | 120% | 2% | Het verschil boven eindwaarde is 0,20 van de stapgrootte.
Wat geldt voor het ongedempte ideaalmodel? | Trillingen doven niet uit | De uitgang heeft geen beweging | De respons is eerste orde | Zonder demping blijft opgeslagen energie heen en weer bewegen.
`),
lesson('bode','Frequentierespons en Bodeplot','Verbind de sinusrespons met amplitude, fase en stabiliteitsmarges.',[
  'Volg één sinus | In stationaire toestand blijft de frequentie gelijk. De versterking verandert de amplitude en de fase verschuift de golf.',
  'Lees de kruisingen | Meet de fasemarge bij 0 dB. Meet de versterkingsmarge bij de eerste −180°-kruising.'
],{},`
Wat blijft gelijk tussen ingang en uitgang van dit lineaire model? | De frequentie | De amplitude | De fase | Een lineair tijdinvariant systeem verandert de amplitude en fase van een sinus, niet zijn frequentie.
Welke verhouding komt overeen met 0 dB? | 1 | 0 | 10 | Twintig maal log₁₀(1) is nul.
Ingangsamplitude 1 en uitgangsamplitude 0,5. Hoeveel dB ongeveer? | −6 dB | +6 dB | −20 dB | Gebruik 20 log₁₀(0,5).
Wat betekent een fase van −90°? | Een kwart periode achterstand | Een kwart periode voorsprong | Een halve amplitude | De uitgang bereikt dezelfde fase een kwart periode later.
Welke fase geeft 30° fasemarge bij 0 dB? | −150° | −30° | +150° | Bereken 180° plus de fase op het gain crossover.
Welke grafiek lees je af bij de −180°-kruising voor versterkingsmarge? | Amplitudegrafiek in dB | Alleen tijdgrafiek | Grafiek van de doelwaarde | De marge is tegengesteld aan de dB-waarde op de fasekruising.
Wat doet zuivere dode tijd met het amplitudediagram? | Laat de amplitude onveranderd | Voegt een vaste +20 dB toe | Verdubbelt de amplitude bij elke frequentie | Een tijdvertraging heeft modulus één en voegt faseachterstand toe.
Als de fase op de 0 dB-kruising −200° is, wat is de fasemarge? | −20° | +20° | −200° | Gebruik 180 + (−200). De negatieve marge wijst hier op een instabiele gesloten lus.
`),
lesson('digitaal','Digitale regeltechniek','Vergelijk de werkelijke proceswaarde met bemonstering en kwantisatie.',[
  'Neem snapshots | Een digitale regelaar gebruikt een meting per sampletijd en houdt de actie vast tot het volgende sample.',
  'Bekijk ruis en stappen | Kwantisatie rondt af op vaste stappen. Een filter maakt de meetlijn rustiger, maar vertraagt veranderingen.'
],{params:{plant:'second',target:.65,kind:'PID',kp:2,ki:.5,kd:.5,period:.1,noise:.05},fields:['period','quant','filter','noise','kp','ki','kd','disturbance']},`
Wat betekent een sampletijd van 0,2 s? | Vijf metingen per seconde | Twee metingen per seconde | Eén meting elke vijf seconden | De samplefrequentie is het omgekeerde van de sampletijd.
Tussen twee samples, hoe verandert de actie in deze simulator? | Ze blijft gelijk | Ze wordt direct gecorrigeerd | Ze wordt altijd nul | De digitale actie heeft een sample-and-hold.
Bij een stapgrootte van 0,1, naar welke waarde gaat 0,37? | 0,4 | 0,3 | 0,37 | Rond af naar het dichtstbijzijnde toegestane niveau.
Wat kan het gevolg zijn van te langzaam bemonsteren? | Schijnbaar langzamere oscillatie of instabiliteit | Alle ruis verdwijnt zeker | Uitgang en doel worden altijd gelijk | Snelle variaties kunnen als een lagere frequentie verschijnen of de regeling te laat laten reageren.
Hoe heet het verschijnen van een valse lagere frequentie? | Aliasing | Hysterese | Verzadiging | Verschillende snelle signalen kunnen identieke samplewaarden opleveren.
Wat is een bijwerking van een sterker meetfilter? | Vertraagde detectie van echte veranderingen | Extra snel meten | Onbegrensde actuatoractie | Een laagdoorlaatfilter maakt het signaal rustiger en loopt achter bij een snelle overgang.
Wat kan een zeer grove kwantisatie veroorzaken rond het doel? | De meting springt tussen niveaus terwijl de echte waarde geleidelijk beweegt | Het proces beweegt alleen in gehele seconden | Er is nooit een fout | Kwantisatie geldt voor de meetwaarde en kan een kleine fout verbergen.
Waar zet je in de praktijk bij voorkeur het anti-aliasfilter? | Vóór de bemonstering | Alleen na afronden van de samples | In de actuator achter de motor | Eenmaal vervormde samples bevatten de oorspronkelijke hoge frequenties niet meer eenduidig.
`),
lesson('tuners','Regelaar ontwerpen','Stem af op fout, overshoot, insteltijd, energie en verstoringsgedrag.',[
  'Maak een referentieproef | Simuleer 60 s met dezelfde verstoring en hetzelfde proces. Lees de beoordelingscriteria naast de bediening.',
  'Verander één aanpak | Test P, PI, PID, feedforward of anti-windup. Vergelijk de prestaties bij aanvang én vanaf de laststap op 12 s.'
],{params:{feed:true},plants:true,kinds:['P','PI','PID'],fields:['kp','ki','kd','disturbance','noise','filter'],toggles:[['anti','Anti-windup'],['feed','Feedforward']]},`
Wat gebruik je als eerste vergelijkingspunt? | Een proef met genoteerde instellingen | Een willekeurig ander proces | De grootste gain die je kunt kiezen | Herhaal dezelfde omstandigheden bij iedere afstelling.
Welke fout telt de beoordelaar gemiddeld? | De absolute afwijking | De fout met teken, die kan wegvallen | Alleen de grootste afwijking | Door absolute waarde te gebruiken heffen overshoot en tekort elkaar niet op.
Wat telt voor de insteltijd na de verstoring? | De laatste keer dat de uitgang weer in de band komt | Alleen de eerste binnentreding voor 12 s | Het inschakelen van de actuator | De meetreeks bevat ook de belastingstap.
Wat doet anti-windup in deze regeling? | Remt opbouw van I als die de verzadiging vergroot | Schakelt elke terugkoppeling uit | Vergroot de hardwaregrens | Een integraal mag wel helpen om terug uit verzadiging te komen.
Welke informatie heeft feedforward nodig? | Een bekend verstoringssignaal en een model | Uitsluitend de huidige fout | Alleen de verstreken tijd | Feedforward voorspelt welke actie de verstoring compenseert.
De verandering verkleint overshoot maar verhoogt inzet boven budget. Haal je alle punten? | Nee, inzet is een afzonderlijk criterium | Ja, overshoot is het enige criterium | Ja, energie wordt altijd genegeerd | De score telt vijf afzonderlijke drempelwaarden op.
Wat wijst in een eindige proef op stabiel herstel? | De uitgang blijft na verstoring binnen de band | De actuator raakt slechts één keer de grens | Eén sample raakt de doelwaarde | Blijven binnen de band is een sterkere indicatie dan een enkel goed sample.
Waarom test je op meerdere processen? | Dynamiek en grenzen verschillen | Dezelfde parameters werken altijd overal | Alleen de eenheid van tijd verandert | Dezelfde Kp, Ki en Kd leveren bij verschillende processen ander gedrag.
`)
];
