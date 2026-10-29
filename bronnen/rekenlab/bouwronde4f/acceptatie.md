# Rekenlab 4F: definitieve kandidaatacceptatie

Basis: main `ed1bcfed3432378eaa67fbf00f399a6407981032` (#288), 60 actieve vaardigheden,
generator 2.8.0. Besluit: **rk.m.001 NO-GO; rk.m.010 NO-GO voor activering**.
Er is geen integratie en geen nieuwe generatorversie. Dit is het toegestane
scenario waarin geen kandidaat voldoende bewijs heeft. Het bestaande beperkte
bron-GO uit 4E wordt niet stilzwijgend opgewaardeerd tot een productie-GO.

## Inventarisatie en onafhankelijkheid

AGENTS.md, actuele main, 4D-bron- en integratieoverdracht, 4E-bron-, acceptatie-,
herstel- en integratieoverdracht zijn gelezen. Ook de drie volledige makers,
gedeelde helpers, façade, voorbeeldgenerator, betreffende docentvoorbeelden,
bestaande onafhankelijke orakels, generator- en hersteltests, acceptatiegegevens,
centrale corrector en bestaande runtime-/G2-/sessiecontracten zijn beoordeeld.

Open #277 is een optionele boomkandidaat en #287 een Weerlab-landschapsproef.
Geen noodzakelijke voorganger; beide blijven ongewijzigd. #288 is gemergd.
Het tweede prototype staat op een aparte branch vanaf dezelfde main en importeert
geen 4F-acceptatiecode. Geen wijzigingen in andere labs, hosting of workflows.

De nieuwe `acceptatie.test.mjs` importeert het 4E-orakel niet. Een eigen inventaris
controleert de contractscore van .001; een tweede integerorakel reconstrueert alle
.010-opties uit de zichtbare tekst. Semantische instrumentgeschiktheid wordt
hieronder afzonderlijk beoordeeld. Een hardgecodeerde instrumentnaam als juist
antwoord bewijst immers geen meetbereik of nauwkeurigheid. Review door dezelfde
uitvoerende agent, geen onafhankelijke persoon, leerlingproef of niveauvalidatie.

## rk.m.001: alle tiers, structuren en opties

Voor iedere rij zijn alle drie varianten beoordeeld (45 cellen). De tabel noemt
alle instrumentopties. Eenheidsopties staan apart; grootheidsopties bij T1 zijn de
drie grootheden, bij T2–T5 de juiste grootheid plus de juiste eenheid en het
instrument. Dat zijn categoriefouten, geen concurrerende meetdoelen. De hogere
grootheidsvragen kunnen daardoor op antwoordsoort worden opgelost.

| Tier/grootheid | Meetdoel; aangeboden juiste instrument | Overige instrumentopties; reden voor uitsluiting | Didactisch oordeel |
|---|---|---|---|
| 1 lengte | Deurhoogte; rolmaat | keukenweegschaal, maatbeker: andere grootheid | Herkenning passend; bereik/stap rolmaat en gewenste nauwkeurigheid ontbreken |
| 1 massa | Zak aardappelen ≈2 kg; keukenweegschaal tot 5 kg | rolmaat, maatbeker: andere grootheid | Bereik voldoet aan nominale massa; resolutie/doeltolerantie niet gegeven |
| 1 inhoud | Drinkbeker; maatbeker | liniaal, keukenweegschaal: niet rechtstreeks volume aflezen | Herkenning passend; bekerinhoud, maatbekerbereik en stap ontbreken |
| 2 lengte | Munt ≈2 mm op 0,1 mm; schuifmaat stap 0,1 mm | rolmaat stap 1 mm, meetlat centimeterstreepjes: te grof | Resolutie passend; meetbereik en instrumentfout ontbreken |
| 2 massa | Paperclip ≈1 g op 0,01 g; precisieweegschaal stap 0,01 g | personenweegschaal: geen resolutie/bereik gegeven; keukenweegschaal stap 10 g: te grof | NO-GO: geselecteerde balans kan bereik 0–0,5 g hebben en voldoet dan niet |
| 2 inhoud | Fles ≈1,5 l; maatkan | doseerspuit 5 ml, maatcilinder 10 ml: te klein voor één directe aflezing | Maatkan kan zelf 1 l zijn; benodigde kaninhoud en resolutie ontbreken |
| 3 lengte | Plank ≈2 m past door opening, op 1 mm; rolmaat 3 m met mm-streepjes | liniaal 30 cm: te kort voor één aflezing; rolmaat 3 m stap 10 cm: te grof | Bereik/stap nominale plank passend; opening en meetfout niet gespecificeerd, dus geen volledige paszekerheid |
| 3 massa | Vrachtwagen met lading; weegbrug | keukenweegschaal 5 kg, personenweegschaal 180 kg: te weinig bereik | Gewicht/doeltolerantie en capaciteit/stap weegbrug ontbreken; alleen instrumenttype herkenbaar |
| 3 inhoud | Tank ≈10000 l “precies” vullen; watermeter | maatbeker 250 ml, doseerspuit 5 ml: te klein voor één aflezing | NO-GO: geen eindige precisie-eis of watermeterresolutie; “precies” is niet bewezen |
| 4 lengte | Plat etiket ≈8 cm op 1 mm; liniaal 30 cm stap 1 mm | liniaal 1 cm: te kort; meetlat decimeterstappen: te grof | Bereik/stap passend; schaalresolutie is geen garantie voor totale nauwkeurigheid |
| 4 massa | Meel ≈25 kg op 100 g; platformweegschaal 50 kg stap 100 g | balans 100 g: te klein; personenweegschaal stap 1 kg: te grof | Bereik/stap passend binnen afgebakend schaalmodel |
| 4 inhoud | Parfum ≈20 ml op 1 ml; maatcilinder 25 ml stap 1 ml | maatkan stap 100 ml, watermeter stap 1 l: te grof | Bereik/stap passend binnen afgebakend schaalmodel |
| 5 lengte | Dikteverschil twee plaatjes ≈3 mm, stap 0,1 mm; schuifmaat stap 0,1 mm | liniaal 1 mm, rolmaat 1 cm: te grof | Geen zelfstandige verschilberekening gevraagd; alleen instrumentherkenning. Bereik niet gegeven |
| 5 massa | Tablet ≈200 mg op 1 mg; balans 1 g stap 1 mg | keukenweegschaal 1 g, personenweegschaal 0,1 kg: te grof | Bereik/stap passend; is conceptueel dezelfde handeling als T4 |
| 5 inhoud | Proef ≈2 ml, stap 0,1 ml; doseerspuit 5 ml stap 0,1 ml | maatkan 100 ml, maatbeker 10 ml: te grof | Bereik/stap passend; is conceptueel dezelfde handeling als T4 |

Een kort instrument kan bij herhaald aanleggen of overgieten wél een grote maat
bepalen. De bron sluit rekenen via een andere grootheid uit, maar verbiedt
herhaald afmeten niet expliciet. “Rechtstreeks” suggereert één aflezing; een
productietaak moet die voorwaarde concreet noemen. Geen fysisch onmogelijke
claim van zulke afleiders maken.

| Grootheid | T1 voorgeschreven symbool / overige opties | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| lengte | m / cm, km | mm / cm, m | cm / mm, km | cm / mm, m | mm / cm, m |
| massa | kg / g, ton | g / mg, kg | ton / g, kg | kg / mg, ton | mg / g, kg |
| inhoud | ml / l, m³ | l / ml, m³ | l / ml, cl | ml / l, m³ | ml / l, cl |

Alle alternatieve eenheden zijn dimensioneel geldig; een redelijke hoeveelheid
kan in elk daarvan worden uitgedrukt. De expliciete rapportage-afspraak maakt
één symbool correct: bijvoorbeeld cm bij de plank; mm zou zonder die afspraak
ook bruikbaar zijn. **GO voor deze afgebakende symboolvragen.** Dit meet geen
zelfstandige keuze van een passende eenheid. Afleiders als km bij een deur zijn
verdedigbaar als verkeerd schaalvoorvoegsel, maar vormen met de afspraak vooral
woord/symboolherkenning. Ze mogen geen breder eenheidskeuzebewijs opleveren.

Extra feedbackprobleem: ook grootheids- en instrumentvragen verwijzen in hun
uitleg naar “de rapportage-afspraak”, hoewel die afspraak daar niet is gesteld.
Dat staat tevens in de docentvoorbeelden. De technische test accepteert die
tekst, maar de didactische beoordeling niet als ondubbelzinnige instructie.

**Definitief NO-GO .001.** Bovenstaande tegenvoorbeelden zijn niet opgelost door
meer seeds. De 15 vaste situaties veranderen bij een andere seed alleen van
antwoordvolgorde. Vereist voor een volgende ronde: expliciete doelband, bereik,
resolutie en afbakening tot één aflezing; onderscheid resolutie/meetfout; feedback
per vraagvariant; werkelijke hogere handelingen en meer inhoudelijke spreiding.

## rk.m.010: berekening correct, vijfdelige complexiteitsclaim onvoldoende

| Tier | Interval | Instrument | Beoordeling |
|---|---|---|---|
| 1 | afgerond op 1: halve stap en halfopen interval | bereik en stap vergelijken | Basishandeling aanwezig |
| 2 | dezelfde berekening op 0,1 | dezelfde twee vergelijkingen op 0,1 | Alleen schaal en decimale notatie wijzigen |
| 3 | dezelfde berekening op 0,01 | dezelfde twee vergelijkingen op 0,01 | Geen nieuwe conceptuele denkhandeling |
| 4 | halve stap plus onafhankelijke begrensde instrumentfout | toegestane halve-stapfout omkeren naar maximale resolutie; bereik toetsen | Zelfstandige extra denkhandeling |
| 5 | vier eindpunten combineren tot verschilinterval én strikt-groterconclusie | twee afrondfouten combineren en bereik voor beide aflezingen | Zelfstandige extra denkhandelingen |

Alle 30 tier/variant/grootheidscellen zijn met 625 seeds en iedere optie opnieuw
gecontroleerd: 56250 optieoordelen. Alle drie antwoordposities, verkeerde radius,
verkeerde ondergrens, te klein bereik, te grove stap en onjuiste zekerheid vallen
onder de matrix. Het bestaande 4E-BigInt-orakel is daarnaast ongewijzigd gedraaid.

De nieuwe schaalmetamorfose vergelijkt T1–T3 bij 256 seeds × beide varianten ×
drie grootheden: na vermenigvuldigen respectievelijk met 1, 10 en 100 zijn vraag en alle opties
precies gelijk, inclusief antwoordvolgorde. Decimale getalvaardigheid kan moeilijker
zijn, maar dit bewijst geen vijf oplopende denkhandelingen rond meten.
De feitelijke complexiteitsniveaus zijn hier basis, combineren en verschil.

Handankers: 12,4 afgerond op 0,2 geeft [12,3;12,5); fout ±0,3 breidt uit naar
[12;12,8). Bij A=10±0,2 en B=10,3±0,2 is B−A in [−0,1;0,7], dus niet zeker
positief. Bij verschil 0,4 en twee fouten 0,2 is de ondergrens nul: gelijkheid
blijft mogelijk. Bij verschil 0,5 is de ondergrens 0,1: wél zeker groter.
Een bereik van 12,9 kan een gevraagde maat 13 niet meten, hoe fijn de schaal ook is.
Voor één meting en foutlimiet 0,1 is stap 0,2 maximaal; voor twee afrondingen is
stap 0,1 maximaal. De grenzen zijn exact beoordeeld, zonder numerieke epsilon.

Bij T4 is de bovengrens open door de afgesproken afrondconventie; de extra fout
is gesloten. Bij T5 zijn beide meetintervallen gesloten. Gecombineerde onzekerheid
is hier worst case onder het gegeven model, geen standaardafwijking of wortelsom.
Een gemeenschappelijke offset kan bij een verschil wegvallen: (13+0,2)−(10+0,2)=3.
De bron mag de som van foutgrenzen daarom alleen als dit afgebakende rekenmodel
presenteren, niet als universele instrumentwet. Ook aflezing op 0,01 g bewijst
geen gekalibreerde nauwkeurigheid op 0,01 g of fysieke meetbediening.

**Definitief NO-GO .010 voor de gevraagde vijf-tieractivering.** Geen gevonden
rekenfout in het expliciete model; wel onvoldoende progressiebewijs voor T2/T3.
Vervolg: onderscheid bijvoorbeeld één afronding, resolutie uit foutlimiet,
combinatie instrumentfout, verschilinterval, samengestelde metingen. Verdeel die
handelingen over alle vijf tiers en valideer beide varianten, zonder alleen een
ander tiernummer aan bestaande vragen te hangen. Deze ronde herschrijft de
kandidaat niet om een activatieaantal te halen.

## Beheersingscontract bij een eventuele latere GO

Geen nieuwe runtime-policy is nu aangezet. Voor .001 moeten grootheidherkenning,
expliciete eenheidsafspraak/vrije eenheidskeuze (afzonderlijke claims), bereik én
resolutie zelfstandig worden bewezen met meerdere echte situaties. Lengte/massa/
inhoud is inhoudsspreiding, geen drie verschillende denkhandelingen. Voor .010
moeten afrondinterval, resolutie afleiden, foutgrenscombinatie, verschilinterval
en zekerheidsconclusie afzonderlijk verplicht bewijs worden. Alleen T3 halen
mag de hogere handelingen niet overslaan. De bestaande G2-eis van twaalf recente
antwoorden met twee varianten is op zichzelf daarvoor niet genoeg.

G1/G3, eerste-antwoordregels, hints en verbeterpogingen blijven ongewijzigd.
Alleen het eigen primaire ID kan credit ontvangen: geen tweede credit voor
rk.g.038-afronden, .m.003–.007-conversies of onderliggende rekenstappen. Normalizeer
inhoudssleutels over antwoordvolgorde, variant en tier waar de inhoud gelijk is;
herkenning en zelf rekenen blijven apart vereiste handelingen. Rekenhuis houdt
één resultaatontvanger en bestaande ontdubbeling. Geen nieuwe muntbetaling of
prototype-resultaat als contract 1.0 exporteren.

## Uitvoering

`resultaten/` bevat werkelijke stdout, exits en browserlooptijden. Een groene
contracttest is geen groene didactische acceptatie. Eerste sandboxfouten en de
samengevouwen testisolatie-uitvoer zijn apart bewaard en tellen niet als volledige
modeldekking. Zie de definitieve overdracht voor voltooide controle-uitkomsten.
