import { routes, hybrides } from './model.js';

const schuif = (id, label, min, max, stap, eenheid, waarde) => ({ id, label, min, max, stap, eenheid, waarde });
const kies = (id, label, opties, waarde) => ({ id, label, opties, waarde });
const route = kies('route', 'Rijcyclus', Object.entries(routes).map(([id,r]) => [id,r.naam]), 'stad');
const soc = schuif('soc', 'Laadstand bij vertrek', 1, 100, 1, '%', 60);
const temp = schuif('temp', 'Buiten- en accutemperatuur', -20, 52, 1, '°C', 20);
const massa = schuif('massa', 'Massa met inzittenden', 1000, 2600, 100, 'kg', 1700);
const warmte = schuif('heat', 'Cabineverwarming', 0, 6, 0.5, 'kW', 1);
const ratio = schuif('i', 'Overbrengingsverhouding', 5, 17, 0.5, ' : 1', 9);
const accu = schuif('accu', 'Bruikbare accucapaciteit', 20, 100, 5, 'kWh', 60);
const regen = kies('regen', 'Regeneratie', [['aan','Aan'],['uit','Uit']], 'aan');
const grip = kies('grip', 'Wegdek', [[0.85,'Droog asfalt (μ = 0,85)'],[0.45,'Nat asfalt (μ = 0,45)'],[0.12,'Glad (μ = 0,12)']], '0.85');

export const autoBasis = {
  route: 'stad', soc: 60, temp: 20, massa: 1700, heat: 1, i: 9, accu: 60,
  regen: true, grip: 0.85, cwA: 0.65, crr: 0.011, snelheid: 100
};

export const lessen = {
  aandrijving: {
    titel: 'Elektrische aandrijflijn',
    intro: 'Volg de energie van de accu tot aan de banden. Zie waar vermogen onderweg verloren gaat.',
    onderzoek: 'Kies Acceleratie. Vergelijk 6 : 1 met 17 : 1. Welke trekt sneller op en welke haalt de hoogste snelheid?',
    help: 'De dunne lijn in de rijgrafiek is de doelsnelheid. De dikke lijn is de gemeten snelheid. Een verschil wijst bijvoorbeeld op een grens aan het motortoerental of de grip.',
    velden: [route, ratio, massa, soc],
    voorbeelden: [
      { naam: 'Optrekken in de stad', instellingen: {},
        stapIds: ['rijden-accu', 'rijden-inverter', 'rijden-tandwielen', 'rijden-stop'],
        stappen: [
        [6, 'Accu levert gelijkstroom', 'De accu voedt de inverter. De doorsnede toont de richting van elektrisch vermogen. Lees het vermogen af in kW.'],
        [9, 'Inverter en motor', 'De inverter schakelt gelijkspanning om naar driefasenspanning. Die maakt in de motor een draaiend magneetveld. De as voert mechanisch vermogen af.'],
        [15, 'Tandwielen en wielen', 'De overbrenging verlaagt het toerental en vergroot het koppel. Bij 9 : 1 draait de motor negen keer voor één wielomwenteling.'],
        [36, 'Na een stop', 'De wielen staan stil. De boordelektronica en verwarming blijven vermogen vragen. Daarom kan het accuvermogen groter zijn dan nul.']
      ] },
      { naam: 'Korte overbrenging', instellingen: { route:'snelweg', i: 17 },
        stapIds: ['kort-koppel', 'kort-grens', 'kort-rendement'],
        stappen: [
        [10, 'Koppel aan het wiel', 'Met een grote overbrengingsverhouding kan de motor meer koppel aan het wiel geven. De band kan alleen kracht overbrengen zolang er voldoende grip is.'],
        [44, 'Toerentalgrens', 'Bij deze verhouding bereikt de motor zijn hoogste toerental vóór het snelwegdoel. Vergelijk doel en meting in de grafiek.'],
        [110, 'Rendement van de keten', 'Bij aandrijven is het rendement van deze keten 0,97 × 0,92 × 0,97, ongeveer 87%. Het overige vermogen komt als warmte vrij.']
      ] }
    ],
    grens: 'Vaste rendementen, maximale motorkracht en maximumtoerental. Geen PWM-golfvorm, slipregeling, motorkaart of schakelmomenten. Een vaste reductie brengt in deze doorsnede één vooras aan het draaien.'
  },
  accupakket: {
    titel: 'Accupakket',
    intro: 'Bouw een accupakket uit gelijke cellen. Meet spanning, capaciteit en spanningsval onder belasting.',
    onderzoek: 'Vergelijk 96 in serie × 4 parallel met 48 in serie × 8 parallel. Welke waarde blijft gelijk bij hetzelfde aantal cellen?',
    help: 'Elke kolom in het schema is één groep parallelle cellen. De groepen staan in serie. Een gestippelde kolom en rij staan voor extra groepen en cellen.',
    velden: [
      schuif('serie','Seriegroepen', 2, 120, 1, 'S', 96), schuif('parallel','Cellen per groep in parallel', 1, 60, 1, 'P', 4),
      schuif('celV','Nominale celspanning', 3.2, 3.8, 0.1, 'V', 3.6), schuif('celAh','Capaciteit per cel', 2, 6, 0.25, 'Ah', 3),
      schuif('stroom','Belastingstroom', 0, 30, 1, 'A', 8)
    ],
    voorbeelden: [
      { naam: 'Klein proefpakket', instellingen: {serie: 4, parallel: 3, stroom: 6},
        stapIds: ['pakket-parallel', 'pakket-serie', 'pakket-energie'],
        stappen: [
        [0, 'Eerst parallel', 'Koppel in het schema gelijke plussen aan elkaar en gelijke minnen aan elkaar. Eén groep van drie cellen van 3 Ah levert 9 Ah bij dezelfde spanning.'],
        [0, 'Dan in serie', 'Verbind de plus van een groep met de min van de volgende. Vier groepen van 3,6 V leveren samen 14,4 V. De capaciteit in Ah blijft 9 Ah.'],
        [0, 'Energie uit spanning en capaciteit', '14,4 V × 9 Ah = 129,6 Wh. Een ampère-uur is een hoeveelheid lading. Een wattuur is een hoeveelheid energie.']
      ] },
      { naam: 'Spanningsval meten', instellingen: {serie: 8, parallel: 2, stroom: 24},
        stapIds: ['belast-spanning', 'belast-stroom', 'belast-weerstand'],
        stappen: [
        [0, 'Van nullast naar belasting', 'Elke cel heeft een interne weerstand. Stroom door die weerstand maakt warmte. Onder belasting is de klemspanning daarom lager dan de nominale spanning.'],
        [0, 'Stroom verdelen', 'De 24 A splitst in elke groep over twee gelijke cellen. Elke cel voert 12 A. De seriegroepen voeren allemaal dezelfde totale stroom.'],
        [0, 'Interne weerstand', 'Het pakket heeft 8 × 0,022 / 2 = 0,088 Ω. De spanningsval is ongeveer 2,11 V bij 24 A.']
      ] }
    ],
    grens: 'Identieke cellen, nominale spanning als nullastwaarde en 22 mΩ per cel. Geen stroomlimiet, chemie, veroudering of vereffeningsstromen. Dit schema is een simulatie voor het lokaal, geen bouwinstructie.'
  },
  bms: {
    titel: 'Batterijmanagementsysteem',
    intro: 'Laat het BMS zes seriegroepen bewaken. Volg het verschil in laadstand en kijk wanneer het relais opent.',
    onderzoek: 'Laat een pakket in rust 15 minuten balanceren. Zet balanceren daarna uit en vergelijk de uiteindelijke spreiding.',
    help: 'SOC is de laadstand in procenten. Een gemiddelde SOC kan een bijna volle of lege groep verbergen. Het BMS kijkt daarom ook naar elke groep apart.',
    velden: [
      kies('actie','Toestand', [['rust','Rust'],['laden','Laden'],['ontladen','Ontladen']], 'rust'),
      schuif('ampere','Gevraagde laad- of ontlaadstroom', 0.5, 6, 0.5, 'A', 2),
      schuif('soc','Laadstand van de eerste groep', 5, 97, 1, '%', 77),
      schuif('verschil','Beginsverschil tussen groepen', 0, 24, 1, 'procentpunt', 12),
      schuif('temperatuur','Omgeving en starttemperatuur', -12, 55, 1, '°C', 22),
      kies('balanceren','Passief balanceren', [['aan','Aan'],['uit','Uit']], 'aan')
    ],
    voorbeelden: [
      { naam: 'Balanceren in rust', instellingen: {},
        stapIds: ['bms-meten', 'bms-weerstand', 'bms-spreiding'],
        stappen: [
        [0, 'Elke groep meten', 'De meetdraden lopen naar alle zes groepen. Het BMS volgt spanning en temperatuur. De SOC in deze proef volgt uit de hoeveelheid lading in iedere groep.'],
        [300, 'Weerstand laat de hoogste groepen dalen', 'Passief balanceren leidt bij een hogere groep een kleine stroom door een weerstand. Die maakt van elektrische energie warmte.'],
        [900, 'Spreiding kleiner maken', 'Vergelijk de hoogste en laagste balk. De laagste groep ontvangt geen extra lading door passief balanceren.']
      ] },
      { naam: 'Eerste groep tegen de laadgrens', instellingen: {actie:'laden',soc:86,verschil:12,ampere:2},
        stapIds: ['laad-ongelijk', 'laad-relais', 'laad-wachten'],
        stappen: [
        [0, 'Begin met ongelijke groepen', 'De groepen krijgen stroom in dezelfde serieketen. Als de laadstanden verschillen, bereikt de hoogste groep de spanningsgrens het eerst.'],
        [345, 'Relais kan openen', 'Bij 4,20 V opent het modelrelais. Kijk op het spanningsverloop en zoek waar het eerst stopt met laden.'],
        [900, 'Beveiligd wachten', 'Na de fout is de stroom nul en kan de spanning terugvallen. In deze proef blijft het relais open tot je een nieuwe proef begint.']
      ] }
    ],
    grens: 'Kleine proefopstelling met 3 Ah per groep. Lineaire OCV (rustspanning) en vaste weerstand, eenvoudige warmteafgifte. Voorbeeldgrenzen 3,00–4,20 V, 5 A en 0–50 °C bij laden. Geen universele waarden of diagnose voor echte pakketten.'
  },
  regen: {
    titel: 'Regeneratief remmen',
    intro: 'De motor wordt een generator. Vergelijk hoeveel remenergie naar de elektrische bus gaat en hoeveel de remschijven opnemen.',
    onderzoek: 'Rijd de Remproef op warme, droge weg. Zet daarna de laadstand op 99%. Welke grens bepaalt nu hoeveel je terugwint?',
    help: 'Pijlen terug naar de accu tellen het vermogen op de gelijkstroombus. De verwarming en boordelektronica nemen daar eerst ook energie van af.',
    velden: [{...route, waarde:'noodstop'}, soc, temp, grip, regen],
    voorbeelden: [
      { naam: 'Warm pakket met ruimte', instellingen: {},
        stapIds: ['rem-vooraf', 'rem-generator', 'rem-schijven'],
        stappen: [
        [24, 'Vlak voor de remactie', 'Bij 70 km/h zit energie in de bewegende auto. Lucht en banden nemen onderweg al een deel daarvan weg.'],
        [27, 'Van wiel naar generator', 'Het wiel voert de motor aan. De inverter stuurt de elektrische energie naar de gelijkstroombus. Bekijk de drie vermogens in de remgrafiek.'],
        [31, 'Remschijven vullen aan', 'De remschijven zetten het deel dat de generator niet kan opvangen om in warmte. Bij lage snelheid valt het generatorvermogen terug.']
      ] },
      { naam: 'Bijna volle accu op glad wegdek', instellingen: {soc:99,temp:0,grip:'0.12'},
        stapIds: ['vol-ruimte', 'vol-grip', 'vol-vergelijken'],
        stappen: [
        [24, 'Weinig laadruimte', 'Bij een hoge laadstand beperkt het model de laadstroom. Een koud pakket kan ook minder vermogen opnemen.'],
        [28, 'Grip begrenst de vertraging', 'Op glad wegdek kan de werkelijke snelheid achterblijven bij het remdoel. Zowel de generator als de remschijven moeten de beperkte bandkracht delen.'],
        [48, 'Energie vergelijken', 'Lees de totale teruggewonnen energie en de schijfwarmte af. Vergelijk met de warme proef onder droge omstandigheden.']
      ] }
    ],
    grens: 'Vaste verdeling van de beschikbare grip met 62% aan de aangedreven as. Geen ABS, dynamische gewichtsverplaatsing of elektrochemisch laadmodel. Gesimuleerde temperatuur- en SOC-grenzen zijn illustratief.'
  },
  actieradius: {
    titel: 'Actieradius',
    intro: 'Onderzoek het verbruik bij constante snelheid en meet apart het verbruik tijdens een virtuele rit.',
    onderzoek: 'Stel 60 km/h in en bewaar die meting. Test 120 km/h. Verdubbelen luchtweerstand, luchtweerstandsvermogen en verbruik per kilometer allemaal even sterk?',
    help: 'De geschatte actieradius geldt bij de gekozen constante snelheid op een vlakke weg. Gebruik de rijcyclus om daarnaast te zien wat stoppen en opnieuw optrekken doen.',
    velden: [
      schuif('snelheid','Constante testsnelheid', 30, 130, 5, 'km/h', 100), massa,
      schuif('cwA','Luchtweerstandsoppervlak (Cw × A)', 0.4, 1.1, 0.05, 'm²', 0.65),
      schuif('crr','Rolweerstandscoëfficiënt', 0.006, 0.025, 0.001, '', 0.011),
      temp, warmte, accu, soc, route
    ],
    voorbeelden: [
      { naam: 'Sneller rijden', instellingen: {snelheid:65,heat:0},
        stapIds: ['snel-krachten', 'snel-verdubbelen', 'snel-energie'],
        stappen: [
        [20, 'Krachten bij 65 km/h', 'Rolweerstand hangt hier af van massa en rolweerstandscoëfficiënt. Luchtweerstand groeit met het kwadraat van de snelheid.'],
        [20, 'Naar 130 km/h', 'De luchtsnelheid verdubbelt. De luchtkracht wordt vier keer zo groot. Het vermogen voor luchtweerstand wordt acht keer zo groot.'],
        [120, 'Energie per 100 km', 'De snellere auto doet korter over dezelfde afstand. Daarom verviervoudigt de energie voor luchtweerstand per 100 km, terwijl het luchtweerstandsvermogen acht keer zo groot wordt.']
      ] },
      { naam: 'Verwarming in de winter', instellingen: {temp:-10,heat:5,snelheid:60},
        stapIds: ['winter-lucht', 'winter-verwarming', 'winter-stops'],
        stappen: [
        [17, 'Koude lucht', 'Koude lucht is dichter. Bij dezelfde snelheid neemt de luchtweerstand wat toe. De verwarming vraagt tegelijk extra elektrisch vermogen.'],
        [17, 'Verwarming per kilometer', 'Elke seconde verwarmen kost energie. Bij een lagere snelheid kost dezelfde verwarming per kilometer meer energie, omdat je langer onderweg bent.'],
        [120, 'Bij een rit met stops', 'Tijdens stilstand gebruikt de auto nog energie voor hulpverbruik. Tijdens rijden telt ook het veranderen van bewegingsenergie mee.']
      ] }
    ],
    grens: 'Actieradius is een stationaire extrapolatie op vlak wegdek met constante temperatuur en rendement. Geen wind, helling, degradatie, accuverwarming of koudverlies in bruikbare kWh. De rijcyclus heeft eigen doelsnelheden.'
  },
  hybride: {
    titel: 'Hybride aandrijving',
    intro: 'Rijd dezelfde cyclus met drie aandrijvingen. Vergelijk brandstof, accuverandering en de route van het vermogen.',
    onderzoek: 'Vergelijk de drie op 45% en op 18% bij vertrek. Welke rijdt eerst elektrisch? Lees naast de liters altijd de netto afname uit de accu.',
    help: 'Plug-in zegt dat je de accu met een stekker kunt laden. Deze plug-inhybride heeft een parallelle aandrijving. In andere auto’s kan de opbouw anders zijn.',
    velden: [kies('type','Getoonde aandrijving',Object.entries(hybrides).map(([id,h])=>[id,h.naam]),'serie'),
      route, {...soc, waarde: 45}, massa, temp, warmte],
    voorbeelden: [
      { naam: 'Dezelfde rit, andere route voor de energie', instellingen: {route:'snelweg'},
        stapIds: ['hybride-serie', 'hybride-parallel', 'hybride-plugin'],
        stappen: [
        [22, 'Seriehybride', 'De brandstofmotor drijft een generator aan. Alleen de elektromotor drijft de wielen aan. De accu kan bijspringen of energie opnemen.'],
        [22, 'Parallelhybride', 'De brandstofmotor heeft ook een mechanische route naar de wielen. De elektromotor kan meehelpen en bij remmen terugwinnen.'],
        [22, 'Plug-inhybride', 'De grotere accu is vooraf geladen. Dit model rijdt eerst elektrisch wanneer de laadstand hoog genoeg is. Bekijk het brandstofverbruik én de accuafname.']
      ] },
      { naam: 'Lage laadstand', instellingen: {soc:18},
        stapIds: ['laag-motor', 'laag-stop', 'laag-vergelijken'],
        stappen: [
        [17, 'Brandstofmotor springt bij', 'Bij een lage laadstand activeert de regelaar ook in de plug-instand de brandstofmotor. De auto kan rijden en tegelijk de accu bijladen.'],
        [38, 'Stop na afremmen', 'De brandstofmotor valt tijdens remmen en stilstand uit in deze proeven. De elektrische hulpvraag blijft aanwezig.'],
        [120, 'Energie eerlijk vergelijken', 'Vergelijk liters en eindstand van de accu. Eenzelfde procentpunt staat bij een grote accu voor meer kWh. Een korte rit met weinig brandstof kan veel vooraf geladen energie gebruiken.']
      ] }
    ],
    grens: 'Vaste vermogensgrenzen en rendementen. Regelaar met twee SOC-drempels, geen motorstartverlies, versnellingen of routevoorspelling. Brandstof in liters bij 8,8 kWh/l. Elektriciteit is gerekend aan het pakket, zonder laadpaalverlies.'
  }
};

export function standaard(id) {
  return Object.fromEntries(lessen[id].velden.map(v => [v.id,v.waarde]));
}

export function uitlegStand(id, voorbeeld, stap) {
  const scenario = lessen[id].voorbeelden[voorbeeld];
  const instellingen = { ...standaard(id), ...scenario.instellingen };
  if (id === 'actieradius' && voorbeeld === 0 && stap > 0) instellingen.snelheid = 130;
  if (id === 'hybride' && voorbeeld === 0) instellingen.type = ['serie','parallel','plugin'][stap];
  if (id === 'aandrijving' && voorbeeld === 0 && stap === 3) instellingen.route = 'stad';
  return instellingen;
}
