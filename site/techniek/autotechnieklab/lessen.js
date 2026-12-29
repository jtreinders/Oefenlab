import { surfaces } from './model.js';

const range = (key, label, unit, value, min, max, step = 1) => ({ key, label, unit, value, min, max, step });
const choice = (key, label, value, entries) => ({ key, label, value, entries });
const brakeControls = (diameter) => [
  range('pressure', 'Maximale remdruk', 'bar', 65, 0, 100, 5),
  range('diameter', 'Zuigerdiameter', 'mm', diameter, 15, 60),
  range('friction', 'Wrijvingscoëfficiënt', '', 0.35, 0.15, 0.55, 0.05),
];

export const lessons = {
  schijfrem: {
    title: 'Schijfrem', visual: 'Zwevende remklauw in doorsnede',
    intro: 'Bekijk hoe één zuiger twee blokken tegen een draaiende remschijf drukt.',
    controls: brakeControls(48),
    presets: [['Zacht remmen', { pressure: 20 }], ['Hard remmen', { pressure: 90 }]],
    research: 'Speel dezelfde proef met 30 en 60 bar. Vergelijk bij 1 s de zuigerkracht en het remkoppel. Verander alleen de druk.',
    limit: 'Één wiel op een testrol met aandrijving. Blokken raken de schijf zodra druk opbouwt. Slijtage, speling, temperatuur en bandengrip zijn weggelaten. De slag is uitvergroot.',
    stapIds: ['schijf-draait', 'schijf-klauw', 'schijf-koppel', 'schijf-los'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'De schijf draait mee', 'De schijf zit aan de wielnaaf. De klauw zit aan de wielophanging en draait niet mee. De twee blokken staan aan weerszijden van de schijf.'],
      [0.26, 'Remdruk bereikt de zuiger', 'Via de remleiding komt druk bij de zuiger. De zuiger drukt het binnenblok aan. De klauw schuift op zijn geleidepennen en trekt het buitenblok tegen de andere kant.'],
      [0.8, 'Wrijving levert remkoppel', 'Beide blokken drukken even hard. Wrijving werkt langs de schijf en remt de draaiing af. Het remkoppel groeit met de aandrukkracht, de wrijving en de afstand tot de as.'],
      [4.1, 'De blokken komen vrij', 'Bij het loslaten daalt de druk. De blokken klemmen niet meer. In deze proef brengt de aandrijving van de testrol het wiel weer op gang.'],
    ],
    depth: 'F = p · A. Gebruik druk in pascal en zuigeroppervlak in m². Bij deze zwevende klauw is de totale aandrukkracht 2F. Het remkoppel is μ · 2F · 0,12 m.',
  },
  trommelrem: {
    title: 'Trommelrem', visual: 'Trommel met wielcilinder en remschoenen',
    intro: 'Bekijk hoe twee gebogen remschoenen tegen de binnenkant van de trommel drukken.',
    controls: brakeControls(26),
    presets: [['Weinig wrijving', { friction: 0.2 }], ['Veel wrijving', { friction: 0.5 }]],
    research: 'Vergelijk de kracht op beide schoenen bij 1 s. Verhoog alleen de wrijving. Welke schoen verandert het sterkst?',
    limit: 'Leidende en volgende schoen met vaste onderste steun. De zelfbekrachtiging volgt uit één vaste geometriefactor. De verplaatsing is uitvergroot. De trommel draait in één richting.',
    stapIds: ['trommel-delen', 'trommel-uitzetten', 'trommel-oplopend', 'trommel-veren'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'Trommel en schoenen', 'De trommel draait met het wiel. De schoenen zitten aan de vaste remankerplaat. De terugtrekveren houden de schoenen vrij van de trommel.'],
      [0.28, 'Wielcilinder zet de schoenen uit', 'Remdruk duwt de twee zuigers uit elkaar. De schoenen draaien om hun steunpunten. Hun voeringen raken de binnenkant van de trommel.'],
      [0.75, 'Eén schoen wordt meegetrokken', 'De draaiende trommel trekt de oplopende schoen vaster tegen de binnenwand. Bij de aflopende schoen werkt de wrijving juist tegen het aandrukken.'],
      [4.2, 'Veren trekken de schoenen terug', 'De wielcilinder levert geen kracht meer. De veren trekken beide schoenen naar binnen. De voeringen lopen weer vrij.'],
    ],
    depth: 'Bij vooruit draaien is de normaalkracht in dit model F / (1 − 0,8μ) voor de oplopende schoen en F / (1 + 0,8μ) voor de aflopende schoen. F is de kracht per zuiger.',
  },
  abs: {
    title: 'ABS', visual: 'Wielsensor, regelaar en remcircuit',
    intro: 'Vergelijk twee noodstops vanaf hetzelfde punt. Lees af wanneer een wiel blokkeert en wat ABS dan doet.',
    controls: [
      range('speed', 'Beginsnelheid', 'km/h', 80, 20, 100, 5),
      choice('surface', 'Ondergrond', 'nat', Object.entries(surfaces).map(([id, s]) => [id, s.name])),
      range('pedal', 'Pedaalvraag', '%', 100, 10, 100, 5),
    ],
    presets: [['Nat asfalt', { surface: 'nat' }], ['Los grind', { surface: 'grind' }], ['Glad ijs', { surface: 'ijs' }]],
    research: 'Vergelijk nat asfalt en los grind. Houd beginsnelheid en pedaalvraag gelijk. Zet de tijdschuif helemaal rechts voor de remwegen. Bekijk ook de slip tijdens beide proeven.',
    limit: 'Rechte weg met vier gelijke banden en vaste wielbelasting. Er is geen reactietijd. Vereenvoudigde bandcurven en een ideale voertuigsnelheidsschatting. De regelaar stopt bij lage snelheid met ingrijpen. Grindophoping is verwerkt in de bandcurve. De modelwaarden voorspellen geen echte remweg.',
    stapIds: ['abs-sensor', 'abs-slip', 'abs-regelaar', 'abs-vergelijken'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'Sensor meet wieltoerental', 'Ieder wiel heeft een toerentalsensor. De regelaar vergelijkt in deze proef de snelheid van de wielomtrek met een schatting van de voertuigsnelheid.'],
      [0.65, 'Slip loopt op', 'Bij remmen draait het wiel langzamer dan bij vrij rollen. Met 0% slip rolt het vrij. Bij 100% slip staat het wiel stil terwijl de auto nog schuift.'],
      [1.32, 'Regelaar stuurt het ventiel', 'Bij te veel slip verlaagt ABS de remdruk: de <strong>inlaatklep</strong> gaat dicht en de <strong>uitlaatklep</strong> gaat open. De <strong>pomp</strong> duwt de remvloeistof terug. Het wiel kan weer sneller draaien. Daarna houdt de regelaar de druk vast (beide kleppen dicht) of bouwt hem weer op (inlaatklep open). Bekijk de pieken in de drukgrafiek.'],
      ['end', 'Vergelijk remweg én slip', 'Een rollend wiel houdt doorgaans meer zijdelingse grip dan een geblokkeerd wiel. Op los grind kan een geblokkeerd wiel grind voor zich opstuwen. Daardoor kan in die situatie de remweg zonder ABS korter zijn.'],
    ],
    depth: 'Slip = (v − ωr) / v. Bij stilstand toont het lab 0% om deling door nul te vermijden. Het ventiel wordt 40 keer per seconde beoordeeld. De vaste regelband is 12% tot 17% slip.',
  },
  esp: {
    title: 'ESP', visual: 'Bovenaanzicht met stuurwens, rijrichting en remwiel',
    intro: 'Vergelijk dezelfde stuurbeweging met en zonder stabiliteitsregeling. Volg het remwiel in de bocht.',
    controls: [
      choice('balance', 'Situatie', 'onderstuur', [['onderstuur', 'Vooras verliest eerder grip'], ['overstuur', 'Achteras verliest eerder grip'], ['normaal', 'Gelijke gripcoëfficiënt']]),
      range('speed', 'Beginsnelheid', 'km/h', 48, 24, 72, 3),
      range('grip', 'Gripcoëfficiënt', '', 0.72, 0.24, 0.96, 0.06),
      range('steer', 'Stuurhoek wegwielen (− rechts, + links)', '°', 6, -9, 9),
    ],
    presets: [['Onderstuur links', { balance: 'onderstuur', steer: 6 }], ['Overstuur links', { balance: 'overstuur', steer: 6 }], ['Overstuur rechts', { balance: 'overstuur', steer: -6 }]],
    research: 'Vergelijk onderstuur met overstuur bij dezelfde snelheid. Welk wiel remt bij 1,9 s? Draai daarna de stuurhoek om en controleer of het remwiel van kant wisselt.',
    limit: 'Tweesporentekening met een tweewielmodel voor de dwarskrachten en een dwarsarm voor selectief remmen. Vaste aslasten en vereenvoudigde wrijvingsgrens. De stuurwens kan buiten het gripbereik vallen. Geen ingreep in aandrijfkoppel, lastwissel of volledig bandenmodel. Bij grote slip blijft de uitkomst kwalitatief.',
    stapIds: ['esp-gieren', 'esp-afwijking', 'esp-remt', 'esp-grens'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0.75, 'Stuurwens en meting', 'De stuurhoeksensor geeft de stuurwens. Een giersensor meet hoe snel de auto om zijn verticale as draait. In het beeld zie je ook waarheen de auto werkelijk beweegt.'],
      [1.9, 'Onderstuur of overstuur', 'Bij onderstuur draait de auto te weinig de bocht in, vaak doordat de voorbanden hun gripgrens bereiken. Bij overstuur draait hij te ver in en gaat de achterkant naar buiten.'],
      [2.4, 'ESP remt gericht', 'Bij onderstuur kan ESP het binnenste achterwiel remmen om de auto verder in te draaien. Bij overstuur kan ESP het buitenste voorwiel remmen om de draaiing tegen te werken. Het rode wiel toont de actuele modelkeuze.'],
      [3.2, 'Grip stelt de grens', 'Dezelfde band moet remkracht en dwarskracht leveren. Op een gladde weg kan ESP de afwijking verminderen, maar het kan geen extra bandengrip maken.'],
    ],
    depth: 'De blauwe richtingspijl toont de lokale stuurwens op basis van de stand van de auto en de wegwielen. De groene pijl toont de snelheidsrichting. De giergrafiek onderscheidt de ideale stuurwens van de gemeten draaiing. De regelaar begrenst zijn doelwaarde met μg/v.',
  },
  sturen: {
    title: 'Stuurbekrachtiging', visual: 'Stuurhuis met tandheugel en hulpactuator',
    intro: 'Laat het stuur dezelfde uitslag maken met hydraulische, elektrische of zonder hulp.',
    controls: [
      choice('type', 'Stuurhulp', 'hydraulisch', [['hydraulisch', 'Hydraulisch'], ['elektrisch', 'Elektrisch'], ['uit', 'Zonder hulp']]),
      range('speed', 'Voertuigsnelheid', 'km/h', 5, 0, 120, 5),
      range('load', 'Weerstand bij maximale uitslag, stilstaand', 'N', 3000, 1000, 5000, 250),
      range('assist', 'Instelling hulp', '%', 100, 0, 100, 5),
    ],
    presets: [['Parkeren', { speed: 0 }], ['Hogere snelheid', { speed: 100 }], ['Hulp uit', { type: 'uit' }]],
    research: 'Lees bij 1,25 s het handkoppel af. Vergelijk de drie soorten hulp met gelijke snelheid en weerstand. Verhoog daarna alleen de snelheid.',
    limit: 'Het stuur volgt een opgelegde slag. Weerstand en hulp volgen eenvoudige onderwijsfuncties. Alleen een elektrische variant krijgt in dit model snelheidsafhankelijke hulpversterking. Geen voorspelling van pompdebiet, energieverbruik of stuurgevoel.',
    stapIds: ['stuur-tandheugel', 'stuur-hulp', 'stuur-omkeren', 'stuur-snelheid'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'Stuurwiel en tandheugel', 'Het rondsel zet de draaiing van het stuur om in een schuifbeweging. De tandheugel beweegt de spoorstangen die de wielen verdraaien.'],
      [1.25, 'De bestuurder krijgt hulp', 'De hulp levert een deel van de kracht op de tandheugel. De bestuurder levert het resterende deel. Vergelijk dit met de stand Zonder hulp.'],
      [3.75, 'Hulp keert om', 'Bij hydraulische hulp stuurt een regelklep druk naar een kant van de zuiger. Elektrische hulp gebruikt een koppelsensor, een regelaar en een elektromotor. Kies beide uitvoeringen om te zien wat van richting verandert.'],
      [1.25, 'Hoeveel kracht blijft over?', 'Bekijk de krachtgrafiek. Bij deze elektrische regeling neemt het aandeel van de hulp af bij hogere snelheid. De belasting van de tandheugel verandert ook met de snelheid.'],
    ],
    depth: 'F bestuurder = F nodig − F hulp, beide gemeten op de tandheugel. De druk in de hydraulische variant volgt uit F hulp / A, met A = 5,5 cm². De elektrische stroom is evenredig gemaakt met hulpkracht.',
  },
  vering: {
    title: 'Vering en schokdempers', visual: 'Kwartauto met veer, schokdemper, wiel en weg',
    intro: 'Meet hoe lang de carrosserie natrilt na een drempel. Zoek bij golvend wegdek de frequentie die veel beweging geeft.',
    controls: [
      choice('profile', 'Wegprofiel', 'drempel', [['drempel', 'Drempel'], ['golvend', 'Golvend'], ['vlak', 'Vlak']]),
      range('height', 'Hoogte of amplitude', 'mm', 55, 0, 90, 5),
      range('mass', 'Carrosseriemassa per wiel', 'kg', 300, 180, 500, 10),
      range('spring', 'Veerconstante', 'kN/m', 24, 12, 45),
      range('damping', 'Dempingscoëfficiënt', 'N·s/m', 1100, 0, 3200, 100),
      range('frequency', 'Golven per seconde (alleen bij golvend)', 'Hz', 1.3, 0.5, 4, 0.1),
    ],
    presets: [['Drempel', { profile: 'drempel' }], ['Golvend, weinig demping', { profile: 'golvend', damping: 300, height: 20 }]],
    research: 'Speel een drempelproef met lage en hoge demping. Vergelijk de beweging vanaf 1 s. Kies daarna Golvend en onderzoek de omgeving van de geschatte eigenfrequentie.',
    limit: 'Kwartauto rond de statische rijhoogte. Twee massa’s, lineaire veer, lineaire demper en band als tweede veer. De band kan in het model trekken en contactverlies ontbreekt. Geen aanslag of links-rechtsbeweging. Grote uitslagen en nul demping zijn onderwijsgrensgevallen.',
    stapIds: ['veer-delen', 'veer-wiel', 'veer-demper', 'veer-golven'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'Eén hoek van de auto', 'De veer draagt een deel van de carrosserie. De schokdemper zit tussen dezelfde twee bewegende delen. De band veert ook een beetje.'],
      [0.66, 'Het wiel gaat omhoog', 'Op de drempel gaat eerst het wiel omhoog. De veer wordt korter en drukt de carrosserie omhoog. Hoe meer de veer wordt ingedrukt, hoe groter de veerkracht.'],
      [1.34, 'De schokdemper remt de beweging', 'De demper werkt het verschil in snelheid tussen wiel en carrosserie tegen. Dankzij de demper blijft de auto minder lang natrillen.'],
      [5.4, 'Golven kunnen de trilling versterken', 'Bij golvend wegdek kan elke volgende golf de beweging versterken. Dat gebeurt vooral rond de eigenfrequentie en bij weinig demping. Kies het voorbeeld Golvend om het te zien.'],
    ],
    depth: 'Veerkracht = k · relatieve verplaatsing. Demperkracht = c · relatieve snelheid. √(k/m)/(2π) is een schatting van de lage eigenfrequentie. De exacte resonantie hangt ook af van band, wielmassa en demping.',
  },
  ophanging: {
    title: 'Wielophanging', visual: 'Voorprojectie van een as met dubbele draagarmen',
    intro: 'Laat één wiel of beide wielen over een drempel gaan. Vergelijk de wielstand en de beweging van de carrosserie.',
    controls: [
      choice('geometry', 'Draagarmen', 'kort', [['kort', 'Korte bovenarm'], ['parallel', 'Even lange, parallelle armen']]),
      choice('side', 'Drempel onder', 'rechts', [['links', 'Linkerwiel'], ['rechts', 'Rechterwiel'], ['beide', 'Beide wielen']]),
      range('height', 'Drempelhoogte', 'mm', 80, 0, 100, 5),
      range('coupling', 'Carrosserie volgt hoogteverschil', '%', 35, 0, 100, 5),
    ],
    presets: [['Losse beweging carrosserie', { coupling: 0 }], ['Eén wiel omhoog', { side: 'rechts', coupling: 35 }], ['Beide wielen omhoog', { side: 'beide', coupling: 35 }]],
    research: 'Zet volgen op 0% en ga naar 0,72 s. Vergelijk de wielstand van beide armtypen. Zet volgen terug op 35% en vergelijk één drempel met twee gelijke drempels.',
    limit: 'Vlakke projectie van stijve draagarmen en fusees. Wielhoogte is opgelegd. De carrosserie volgt een instelbaar deel van de hoogte en helling, zonder traagheid. Het is een meetkundig model zonder stuurgeometrie, bandvervorming of voorspelling van rijkrachten.',
    stapIds: ['oph-armen', 'oph-camber', 'oph-rollen', 'oph-drempels'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'Draagarmen leiden het wiel', 'Een bovenarm en onderarm verbinden de carrosserie met de fusee. De fusee is het deel waaraan het wiel is bevestigd. Elke arm draait om zijn binnenste draaipunt.'],
      [0.72, 'Wielstand verandert bij inveren', 'Door een korte bovenarm beschrijft het bovenste gewricht een andere boog. Het wiel kan bovenaan naar binnen kantelen. Dat noemen we negatief camber of negatieve wielvlucht.'],
      [0.72, 'Carrosserie kan rollen', 'Als links en rechts niet even hoog komen, kan de carrosserie kantelen. Je leest de rolhoek en de wielvlucht ten opzichte van de weg af in de tweede grafiek.'],
      [0.72, 'Twee gelijke drempels', 'Bij een even hoge drempel links en rechts komt de carrosserie recht omhoog. Kies Beide wielen in het voorbeeld en vergelijk de rolhoek.'],
    ],
    depth: 'De bovenste kogel volgt het snijpunt van twee cirkels. De ene straal is de bovenarmlengte, de andere de afstand tussen beide fuseekogels. Wielvlucht ten opzichte van de weg bevat ook de carrosserierol.',
  },
  gewicht: {
    title: 'Gewichtsverplaatsing, remweg en grip', visual: 'Lasten op de wielen, grip en stopafstand',
    intro: 'Rem, trek op of neem een bocht. Meet hoeveel elk wiel draagt, hoeveel grip je gebruikt en waar de auto stilstaat.',
    controls: [
      choice('manoeuvre', 'Wat doet de auto?', 'remmen', [['remmen', 'Remmen'], ['optrekken', 'Optrekken'], ['bocht', 'Bocht naar links']]),
      range('speed', 'Beginsnelheid', 'km/h', 50, 10, 130, 5),
      range('demand', 'Gevraagde versnelling of vertraging', 'm/s²', 6, 1, 10, 0.5),
      choice('surface', 'Wegdek', 'droog', Object.entries(surfaces).filter(([key]) => key !== 'grind').map(([key, value]) => [key, value.name])),
      range('height', 'Hoogte zwaartepunt', 'cm', 55, 40, 100, 5),
      range('mass', 'Massa van de auto', 'kg', 1300, 800, 2500, 50),
      range('reaction', 'Reactietijd (alleen bij remmen)', 's', 1, 0, 2, 0.1),
    ],
    presets: [['Noodstop op nat wegdek', { surface: 'nat', demand: 10 }], ['Optrekken', { manoeuvre: 'optrekken', speed: 10, demand: 4 }],
      ['Bocht naar links', { manoeuvre: 'bocht', demand: 6 }], ['Hoge auto in een scherpe bocht', { manoeuvre: 'bocht', demand: 10, height: 100, mass: 2000 }]],
    research: 'Noteer de remweg bij 30, 60 en 120 km/h. Houd de rest gelijk. Zoek daarna uit of een zwaardere auto in dit model een langere remweg heeft. Leg uit wat je vindt.',
    limit: 'Stijve auto met wielbasis 2,60 m en spoorbreedte 1,54 m. De remkracht is ideaal over de wielen verdeeld en is er meteen. Alleen de voorwielen trekken aan. Grip is evenredig met de last op het wiel. Motorvermogen, luchtweerstand, dempers, bandentype en warme remmen ontbreken. Het duiken en overhellen is schematisch. Gebruik de afstanden niet voor het verkeer.',
    stapIds: ['gewicht-rust', 'gewicht-remmen', 'gewicht-grip', 'gewicht-afstand', 'gewicht-bocht'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      [0, 'Zo staat de auto in rust', 'De weg duwt elk wiel omhoog. Alle duwkrachten samen zijn even groot als het gewicht van de auto. Het zwaartepunt ligt iets dichter bij de voorwielen. Daarom dragen die iets meer.'],
      [1.6, 'Bij remmen dragen de voorwielen meer', 'De remkracht werkt laag, bij de weg. Het zwaartepunt ligt hoger. Daardoor wil de auto voorover draaien. De voorwielen worden zwaarder belast en de achterwielen lichter. Het totale gewicht blijft gelijk.'],
      [1.6, 'Grip heeft een grens', 'Een band kan maar een beperkte kracht aan de weg geven. De cirkel laat die grens zien. Komt de pijl tot aan de rand, dan is alle grip op. Harder op de rem trappen helpt dan niet. Kies het voorbeeld Noodstop op nat wegdek.'],
      ['end', 'Stopafstand is reactieafstand plus remweg', 'Tijdens je reactietijd rijdt de auto nog even hard door. Daarna begint de remweg. De remweg groeit met het kwadraat van de snelheid. De reactieafstand groeit gewoon mee met de snelheid.'],
      [1.6, 'In een bocht dragen de buitenste wielen meer', 'Kies het voorbeeld Bocht naar links. De weg duwt de banden naar links. De auto helt naar rechts en de rechterwielen dragen meer. Bij een hoog zwaartepunt komen de binnenste wielen eerder los. De auto kan dan kantelen.'],
    ],
    depth: 'Lastverplaatsing in de lengte: ΔF = m · a · h / L. Opzij: ΔF = m · a · h / b, met b de spoorbreedte. Bij ideale remmen geldt a max = μ · g. De massa valt dan weg: een zwaardere auto heeft meer remkracht nodig, maar krijgt ook meer grip. Remweg = v² / (2a). Kantelen begint als a = g · b / (2h).',
  },
};

export function settingsFor(lesson) {
  return Object.fromEntries(lesson.controls.map(input => [input.key, input.value]));
}
