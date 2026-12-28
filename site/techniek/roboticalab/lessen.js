import {bank} from '../mechatronica/lab.js';
// Vaste ID's van de uitlegstappen, in de volgorde van `steps`. Ze horen bij uitleghulp.js.
const STAP_IDS={
  typen:['typen-delen','typen-bereik','typen-cobot'], bedienen:['bed-voet','bed-uiteinde','bed-pak','bed-optillen'],
  direct:['dir-armdelen','dir-drie'], inverse:['inv-terug','inv-controle'], traject:['traj-pad','traj-snelheid'],
  gereedschap:['grip-contact','grip-kracht'], programmeren:['prog-reeks','prog-blokken'], robotcel:['cel-gebieden','cel-pad']
};
function lesson(id,title,summary,steps,questions=''){
  return {id,title,summary,steps:steps.map(s=>s.split(' | ')),stapIds:STAP_IDS[id],questions:questions?bank(questions):[]};
}
export const modules=[
lesson('typen','Robottypen','Vergelijk de assen, aandrijving en werkruimte van zes robottypen.',[
'Zoek de aangedreven delen | Een translatie schuift langs een as. Een rotatie draait om een as. Gebruik de schuiven en bekijk de aandrijvingen.',
'Vergelijk het werkbereik | Zet Werkbereik aan en wissel van camera. De lijnen laten een vereenvoudigde omhulling zien.',
'Cobot: samenwerken met mensen | Een cobot (collaboratieve robot) werkt naast mensen, zonder hek. Hij begrenst zijn kracht en snelheid en stopt als hij iets aanraakt. Daarvoor gelden eisen (ISO/TS 15066). Ook bij een cobot is een risicobeoordeling nodig.'
],`
Welke robot beweegt langs drie rechte sledes? | Cartesische robot | Delta-robot | Zesassige robot | De sledebewegingen lopen evenwijdig aan X, Y en Z.
Welke robot combineert een draaitafel en twee spindels? | Cilindrische robot | Delta-robot | Cartesische robot | Draaihoek, radiale slag en hoogte bepalen samen de positie.
Welke robot heeft bovenin drie vaste servo’s met parallelle stangen? | Delta-robot | Cilindrische robot | Collaboratieve robot | De parallelle constructie draagt het lichte platform.
Welke robot is handig voor snelle plaatsing van onderdelen in één horizontaal vlak? | SCARA | Cartesische robot met één as | Een draaiplateau zonder arm | SCARA heeft twee rotaties in het horizontale vlak en een korte verticale slag.
Hoeveel onafhankelijke gewrichten heeft de zesassige arm hier? | Zes | Drie | Twee | De basis, twee armgewrichten en drie polsassen kunnen los bewegen.
Hoe ziet het basiswerkbereik van een cartesische robot eruit? | Een rechthoekig volume | Een cirkelvlak zonder hoogte | Een halve bol | De onafhankelijke lineaire slagen vormen de zijden van een volume.
Wat maakt een cobot anders dan een gewone industriële arm? | Hij werkt naast mensen met begrensde kracht en snelheid | Hij heeft alleen een X-slede | Hij heeft geen draaiassen | Een cobot kan dezelfde opbouw hebben als een industriële arm. Het verschil: begrensde kracht en snelheid, en stoppen bij aanraking. Samenwerken vraagt ook een risicobeoordeling.
Waarom passen werkbereik en vrijheidsgraden niet één-op-één? | Limieten en armlengtes bepalen welk deel van de ruimte haalbaar is | Elke as geeft overal in de ruimte toegang | Alleen de kleur bepaalt het bereik | Vrijheidsgraden tellen onafhankelijke bewegingen. Afmetingen en grenzen bepalen waar die kunnen komen.
`),
lesson('bedienen','Robotarm bedienen','Bedien de zes gewrichten en open of sluit de grijper.',[
'Begin bij de vaste voet | De basismotor draait de arm horizontaal. Schouder en elleboog veranderen afstand en hoogte.',
'Kijk naar het uiteinde | Met de polsassen verander je de richting van het gereedschap. Bekijk de asstand vanuit meerdere camera’s.',
'Pak een blokje | Draai eerst de basis tot de arm naar het blokje wijst. Laat dan de schouder zakken tot de grijper om het blokje zit. Sluit pas daarna de grijper.',
'Eerst optillen, dan draaien | Til het blokje op voordat je de basis draait. Draai je laag, dan sleep je het blokje langs de opslagbak en botst de arm. In Oefenen doe je dit als missie.'
],`
Welke as draai je om horizontaal rondom de voet te bewegen? | Basis | Flensrol | Grijper | De basis draait om de verticale as.
Welke twee gewrichten sturen de meeste verticale beweging? | Schouder en elleboog | Alleen flensrol en grijper | Basis en grijper | Schouder en elleboog veranderen de hoogte en reikwijdte.
Wat draait in dit model bij een flensrol? | De gereedschapsoriëntatie | De hele vloer | De hartlijn van de eerste arm | De flens draait om de eigen lengteas.
Wat gebeurt bij de maximale schouderhoek? | De schuif stopt bij de ingestelde limiet | De hoek groeit onbeperkt | De arm zet zichzelf terug op nul | Gewrichtslimieten begrenzen ieder commando.
Waarom wissel je van camera? | Om hoogte, oriëntatie en diepte te vergelijken | Om gewrichtslimieten te veranderen | Om X naar Y te laten gaan | Het camerabeeld verandert van standpunt zonder de mechanica te wijzigen.
Welke waarde beschrijft de locatie van het gereedschapspunt? | X, Y en Z | Alleen de flensrol | De totale massa | De tool center point-positie krijgt drie coördinaten.
De grijper sluit. Welke waarde blijft in dit model gelijk? | Positie van het referentiepunt op de flens | De vingeropening | Aantal gesloten bekken | Het referentiepunt ligt vast op de pols. De vingers bewegen rond dat punt.
Wat verander je om bij gelijke TCP-locatie anders naar het werkstuk te wijzen? | De polshoeken | Het nulpunt van de grond | De armlengten | De polsassen snijden elkaar in het modelpunt en veranderen daar de oriëntatie.
`),
lesson('direct','Directe kinematica','Bereken X, Y en Z vanuit gewrichtshoeken en vaste armlengtes.',[
'Volg twee armdelen | In het zijvlak is de absolute hoek van de onderarm schouder plus elleboog. De armlengtes zijn 0,62 m en 0,49 m.',
'Kijk in drie dimensies | Kies 3D en draai de basis. De horizontale reikwijdte wordt ontbonden in X en Y. De pols bepaalt de gereedschapsrichting.'
],`
Wat geef je op bij directe kinematica? | Gewrichtsstanden | Alleen de gewenste XYZ-positie | Een storingscode | Uit bekende gewrichtsstanden bereken je de positie en richting.
Bij twee horizontaal gestrekte segmenten, hoe groot is het horizontale bereik? | 1,11 m | 0,13 m | 0,62 m | Tel 0,62 m en 0,49 m op als beide dezelfde richting hebben.
Hoe hoog ligt TCP bij beide armhoeken nul? | 0,37 m | 0 m | 1,11 m | De schouder ligt 0,37 m boven de vloer.
Schouder 30° en elleboog −30°. Welke hoek heeft de onderarm tegen de horizon? | 0° | 30° | 60° | De ellebooghoek is relatief aan de bovenarm.
Wat gebeurt met Z als alleen de basis 90° draait? | Z blijft gelijk | Z verdubbelt | Z wordt nul | De basis draait het horizontale vlak om de verticale as.
Bij basis 90° en positieve radiale afstand, waar ligt de horizontale projectie? | Op de positieve Y-as | Op de negatieve X-as | Op de negatieve Z-as | Roteer de positieve X-richting een kwartslag rond Z.
Welke component van een armlengte geeft de verticale bijdrage bij hoek θ? | L × sin θ | L × cos θ | L / sin θ | De hoogte is de overstaande zijde in het zijvlak.
Wat beschrijft de gereedschapsas X? | Een richtingsvector | Altijd de absolute horizontale afstand | De massa van het gereedschap | Een unitvector geeft oriëntatie weer, los van plaats.
`),
lesson('inverse','Inverse kinematica','Kies een doelpunt en vergelijk elleboogstanden. Stel desgewenst ook de gereedschapsoriëntatie in.',[
'Werk terug vanaf het doel | Uit X, Y en Z volgt de horizontale afstand en het hoogteverschil. De driehoeksmeetkunde geeft kandidaat-hoeken.',
'Controleer iedere oplossing | Probeer een positie dichtbij, ver weg en op een gestrekte arm. Bekijk of beperkingen of een singulariteit optreden.'
],`
Wat voer je bij inverse kinematica in? | Een gewenste positie | Zes reeds bekende hoeken | Uitsluitend een koppel | Het model zoekt hoeken die de gewenste positie opleveren.
Waarom kunnen twee elleboogstanden bij hetzelfde doel passen? | Twee driehoeken kunnen hetzelfde uiteinde hebben | Elk doel heeft twee coördinatenstelsels nodig | Positie X telt altijd dubbel | De elleboog kan aan twee kanten van de verbinding schouder–doel liggen.
Wat gebeurt als het doel verder dan de maximale armlengte vanaf de schouder ligt? | Geen geometrische oplossing | De segmenten worden langer | Een onbeperkte basishoek lost dit op | Twee vaste lengtes begrenzen de maximale afstand.
Kan een geometrisch haalbaar punt toch geweigerd worden? | Ja, als alle hoeken buiten een gewrichtslimiet vallen | Nee, alle wiskundige oplossingen zijn fysiek geldig | Alleen bij meetruis | Controleer de opgegeven stand van ieder gewricht.
Wat is kenmerkend voor de volledig gestrekte arm? | Een singulariteit | Altijd precies twee verschillende elleboogstanden | Geen enkele bewegingsvrijheid | De twee elleboogoplossingen vallen bij volledig strekken samen.
Welke parameter kun je bij een doel recht boven de basis niet uit X en Y bepalen? | De basishoek | De armlengte | De hoogte | Op het draaipunt geeft iedere basishoek dezelfde horizontale projectie.
Hoe controleer je een gevonden oplossing? | Stop de hoeken in de directe kinematica | Gebruik een andere armlengte | Vergelijk alleen de polsrol | De berekende positie moet terugkomen bij het gekozen doel.
Waarom kan een robot traag bewegen nabij een singulariteit? | Kleine TCP-verplaatsingen kunnen grote asbewegingen vragen | De massa is daar nul | Het meetpunt verplaatst zijn nulpunt | De verhouding tussen gewrichtsbeweging en gereedschapsbeweging wordt ongunstig.
`),
lesson('traject','Trajectplanning','Plan een baan met tussenpunt en vergelijk beweging in twee ruimtes.',[
'Kies de interpolatie | In cartesische ruimte interpoleren we X, Y en Z. In gewrichtsruimte veranderen de hoeken gelijkmatig volgens het gekozen profiel.',
'Bekijk snelheid en versnelling | Kies vloeiend optrekken en afremmen. Vergroot de bewegingstijd en lees de maxima af.'
],`
Welke keuze geeft een recht pad tussen twee TCP-punten? | Cartesische interpolatie zonder stuurpunt | Gewrichtsinterpolatie in alle omstandigheden | Meer basiskoppel | Bij lineaire positie-interpolatie ligt het TCP op de verbindingslijn.
Wat verander je voor een extra knik in de baan? | Voeg een tussenpunt toe en kies rechte deelstukken | Verlaag de mu-waarde | Kies polsrol nul | Rechte deelstukken lopen via het opgegeven middenpunt.
Gaat een kwadratische Bézier-baan altijd door het middenste stuurpunt? | Nee, het stuurpunt trekt de bocht | Ja, het stuurpunt ligt op elke Bézier-baan | Alleen wanneer de baan niet beweegt | Het stuurpunt bepaalt de kromming en is in het algemene geval geen doorgangspunt.
Wat gebeurt met de pieksnelheid als je de tijd verdubbelt bij hetzelfde pad en profiel? | Ze halveert | Ze verdubbelt | Ze blijft altijd gelijk | Dezelfde afstand wordt in twee keer zoveel tijd afgelegd.
Hoe verandert de piekversnelling bij dubbele tijd met hetzelfde profiel? | Ze wordt ongeveer een kwart | Ze wordt twee keer zo groot | Ze halveert precies | Versnelling schaalt met één gedeeld door tijd in het kwadraat.
Wat lees je in een snelheidsgrafiek af op de hoogste top? | De pieksnelheid | De richting van de basis | De totale trajectlengte direct | De snelheidsgrafiek geeft de grootte van de snelheid.
Waar wordt bij een vloeiend tijdprofiel de eerste afgeleide nul? | Bij begin en einde | Alleen in het midden | Nergens | De eindvoorwaarden geven een stilstaande start en een stilstaand eindpunt.
Waarom kan een rechte baan ondanks goede eindpunten mislukken? | Het tussenliggende pad kan een onbereikbare toestand doorkruisen | Rechte banen hebben altijd geen beginsnelheid | Het doel wordt dan automatisch verplaatst | Bereikbaarheid moet tijdens de hele beweging worden gecontroleerd.
`),
lesson('gereedschap','Grijpers en gereedschappen','Kies een gereedschap en onderzoek grip, massa en zwaartepunt.',[
'Kies het contact | Vlak en luchtdicht past bij vacuüm. Magneten werken op ferromagnetische materialen. Bekken houden een stuk vast met wrijving.',
'Reken aan de kracht | De kracht per bek hangt af van het gewicht, de wrijving, het aantal bekken en de veiligheidsfactor van dit model.'
],`
Welk gereedschap past bij een vlakke, gladde glasplaat? | Vacuümgrijper | Magneetgrijper | Doseergereedschap | Een vlak, dicht contact kan onderdruk vasthouden.
Welk gereedschap kan voor ferromagnetisch staal werken? | Magneetgrijper | Doseernaald | Laskop om te tillen | Staal kan voldoende magneetkracht geven bij passend contact.
Waarom kan poreus karton bij vacuüm falen? | Lucht lekt door het contact | De zwaartekracht wordt nul | Het materiaal wordt magnetisch | Zonder afdichting blijft geen bruikbare onderdruk over.
Wat gebeurt met de vereiste kracht per bek wanneer massa verdubbelt? | Ze verdubbelt | Ze halveert | Ze blijft gelijk | Het gewicht is m × g en de benodigde wrijvingskracht groeit mee.
Wat gebeurt met de vereiste bekkracht bij meer wrijving? | Ze daalt | Ze stijgt | Ze is onafhankelijk van wrijving | Bij gelijke normaalkracht levert een hogere μ meer wrijvingskracht.
Wat kan een excentrisch zwaartepunt veroorzaken? | Kantelmoment | Kleinere massa | Verdubbelde luchtdruk | Een grotere afstand tussen grip en zwaartepunt vergroot het moment.
Bij m = 1 kg, twee bekken, μ = 0,5 en factor 2, hoeveel kracht per bek is minstens nodig? | 19,62 N | 4,91 N | 39,24 N | Deel 2 × 1 × 9,81 door 2 × 0,5.
Welk gereedschap is bedoeld voor gecontroleerd aanbrengen van een vloeistof? | Doseergereedschap | Parallelgrijper | Magneetgrijper | Een doseerkop brengt materiaal op de gewenste plaats aan.
`),
lesson('programmeren','Robot programmeren','Bouw een virtueel programma met leerpunten, grijper, wachtregels, sensoren en variabelen.',[
'Geef een reeks opdrachten | GA verplaatst de virtuele assemblage naar een genoemd station. Open of sluit met GRIJP en wacht met WACHT.',
'Werk met blokken | HERHAAL voert regels meerdere keren uit. ALS kiest of een blok loopt. Sluit elk blok af met EINDE.'
]),
lesson('robotcel','Robotcel en botsingen','Plan om de werktafel, opslagbak en verboden zone heen.',[
'Onderscheid de gebieden | Het getoonde werkbereik geeft alleen aan waar de robot mogelijk kan komen. De afgeschermde zone blijft verboden.',
'Controleer het hele pad | De virtuele controle test ook armsegmenten. Leg een hoger tussenpunt en pas het pad aan tot de blokkade verdwijnt.'
],`
Waarom kan een bereikbaar punt toch verboden zijn? | Het ligt in een afgeschermde zone | Elk bereikbaar punt is altijd vrij | Verboden zones gelden alleen voor de camera | Bereik en toegestane zones zijn afzonderlijke voorwaarden.
Welke beweging is vaak geschikt om boven een opslagbak te komen? | Eerst omhoog, dan zijwaarts | Direct laag door de bak | Alleen de grijper draaien | Een tussenpunt kan de baan boven een obstakel leiden.
Waarom moet je ook armsegmenten controleren? | De arm kan een hek raken terwijl het TCP vrij is | De TCP is altijd het verste punt in elke richting | Armsegmenten kunnen niet bewegen | Iedere bewegende arm bevat volume naast het gereedschapspunt.
Wat betekent de gemarkeerde blokkade? | Een berekende stand schendt een beschermd volume | Het doel is altijd geometrisch te ver | De kleur van de robot verandert | De melding noemt de eerste aangetroffen virtuele blokkade.
Welke positie helpt eerst onderzoeken waar een blokkade ontstaat? | Het punt dat bij de eerste botsing wordt getoond | Het middelpunt van de vloer ongeacht de baan | De nulas van de camera | Gebruik de gemarkeerde locatie en de gemelde tijd om te herplannen.
Wat verandert bij dezelfde route met lagere snelheid in dit statische model? | Het geometrische obstakel blijft aanwezig | De robot passeert elk obstakel | De verboden zone krimpt | Snelheid verandert de timing, niet de geometrische route.
Waarom kun je in een echte cel niet uitsluitend op de blauwe lijn vertrouwen? | Machine, werkstuk en veiligheidsfuncties vragen echte validatie | De lijn is altijd een fabrikantcertificaat | Een marker voorkomt beweging vanzelf | Een model laat aannames zien en vervangt geen veiligheidsprocedure.
Welke controle hoort bij een veilige virtuele route? | Alle berekende armstanden zijn vrij van obstakels | Alleen begin en einde zijn vrij | Alleen de sensor staat hoog | De baan wordt in opeenvolgende monsters gecontroleerd.
`)
];
