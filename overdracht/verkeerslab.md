# Verkeerslab — versie 2, geparkeerd

## App, doelgroep en versie
Natuurkunde/NaSk, voortgezet onderwijs, vooral vmbo-TL bij beweging/krachten; exacte leerjaarindeling niet afzonderlijk vastgesteld. Laatste levering versie 2 van 16 oktober 2026. Sitebestand `site/natuurkunde/verkeerslab.html`.

## Gebruikerskeuzes
De gebruiker wil echte geanimeerde beweging en een onverwacht rood licht of overstekende persoon om reactiesnelheid, reactieafstand, remweg en stopafstand te onderzoeken. Situaties: auto stad/snelweg, trein op spoor, fietser en hardloper. Variabelen remkracht, massa, versnelling en vertraging. Later een parcours met gemiddelde snelheid. De gebruiker vroeg de trein, fietser en hardloper alvast uit te werken; die zijn in versie 2 toegevoegd.

De gebruiker heeft dit project daarna expliciet **geparkeerd** en de naam **Verkeerslab** vastgelegd. Deze overdracht hervat de ontwikkeling niet.

## Gebouwd en didactiek
Auto in de stad, trein, fiets en hardloper; vijf reactiemetingen en mediaan; vaste reactietijd voor eerlijke vergelijking; zeven onderzoeken; grafiek, tijdreeks, herhaling, stopgrens en tabel. Het signaal is een rood STOP-oefensignaal, geen nagebootste verkeerslichtcyclus. Een voetganger komt alleen in de autosituatie voor; bij de trein is de grens een sein. Geen botsing: bij te weinig ruimte bevriest de scène vóór de grens en legt de app de resterende snelheid en theoretische stopafstand uit.

Constante snelheid tijdens reactie, daarna constante vertraging. Remkracht is de resultante; kies óf vertraging óf F/m. Massa heeft bij vaste vertraging geen zelfstandig effect op de remweg. Geen helling, afzonderlijke grip, remopbouw of luchtweerstandsmodel. Dit is geen verkeersveiligheids- of rijgeschiktheidstest.

## Getest, zwakke plekken en later
Dertien jsdom-testgroepen en syntaxcontrole geslaagd bij levering; exacte lijst hieronder. SVG-figuren apart gerenderd. Geen volledige browser-/touch-/schermlezercontrole. Werkelijke reactietijden worden beïnvloed door scherm/browser/invoerapparaat. Figuren zijn groter getekend dan de afstandsschaal. Tijdens eigen-reactieritten wordt voor de vooraf gekozen schaal 1 seconde geschat, terwijl de uitkomst de echte meting gebruikt.

Expliciet nog niet gebouwd: apart snelwegscenario, versnellen vóór het signaal en parcours/gemiddelde snelheid. Voor dat parcours de hele rit en meerdere versnelfasen modelleren. Ook nog open: volledige browsercontrole op 390/1280/1920 px, vloeiende animatie, echte opslag/teruglink, touch, focus, schermlezer en tegelintegratie. Het oorspronkelijke plan om te wisselen tussen voertuigen is dus deels afgerond; de snelweg blijft over.

## Bronnen en licenties
Alle scènes en voertuigfiguren zijn eigen inline SVG, zonder externe afbeeldingen of 3D-modellen. Rekenmodel gebaseerd op standaardkinematica; startwaarden zijn onderwijsvoorbeelden, geen gemeten voertuigspecificaties. Teksten en code zijn projectwerk, geen expliciete open-sourcelicentie afgesproken. Gedeelde fonts/stijl behouden hun bestaande rechten.

## Tegel
- Vak: Natuurkunde.
- Onderwerp: Beweging.
- Titel: Verkeerslab.
- Soort: Simulatie.
- Pad: natuurkunde/verkeerslab.html.
- Leerlingtekst: Test je reactietijd met een auto, trein, fietser of hardloper. Onderzoek wat snelheid, remkracht en massa veranderen aan de reactieafstand en remweg.

## Overdracht en behoud
Deze overdracht is samengesteld op 16 oktober 2026 voor repository `jtreinders/Oefenlab`. De hieronder genoemde sitebestanden zijn de complete laatste chatlevering, ongewijzigd gekopieerd. De live site en repository zijn niet als bron voor deze export gebruikt. Geen nieuwe appfuncties of reparaties zijn uitgevoerd. Alle gedeelde stijlen, lettertypen en terugknoppen moeten uit de bestaande repository blijven komen. De eigen appbronnen en oorspronkelijke overdracht zijn meegeleverd. SHA256SUMS.txt maakt controle op ongewijzigde bestanden mogelijk.

De volledige oorspronkelijke wijzigingenlijst volgt hieronder integraal en is onderdeel van deze overdracht. Oudere secties beschrijven eerdere uitbreidingen; de nieuwste sectie is leidend. De daarin beschreven tests zijn historische uitgevoerde controles, geen nieuw uitgevoerde browsercontrole tijdens het verpakken.

---

## Integrale oorspronkelijke overdracht

# Verkeerslab versie 2 — overdracht aan Claude

## Bestanden

- **Gewijzigd: `natuurkunde/verkeerslab.html`**. Een zelfstandige statische oefenapp met alle eigen CSS, JavaScript en SVG-afbeeldingen in het HTML-bestand. Geen installatie of bouwstap op de server nodig.
- **Gewijzigd: `WIJZIGINGEN.md`**. Deze overdracht, testresultaten en voorstellen voor integratie.

De zip bevat uitsluitend deze twee bestanden. Pak hem uit in de hoofdmap van de bestaande site. Voor een losse controle moet het HTML-bestand in `natuurkunde/` staan, naast de bestaande gedeelde bestanden op hun normale locatie.

## Wat is gebouwd

Vier situaties: auto in de stad, trein op het spoor, fietser op een fietspad en hardloper in een park. De omgeving beweegt, autowielen en fietswielen draaien, de fietser trapt en de hardloper beweegt armen en benen. Het afremmen vertraagt de beweging geleidelijk. Een duidelijk rood STOP-oefensignaal verschijnt na een willekeurige wachttijd van 2–5 seconden. Het is nadrukkelijk geen nabootsing van de verkeerslichtvolgorde.

- Tabbladen **Oefenen · Vrij proberen · Uitleg** in de bestaande lichte Oefenlab-stijl.
- **Mijn reactie meten**: reageren met spatie, pointer/touch op Remmen of Enter op de remknop. Vijf geldige metingen, mediaan en bereik. Valse starts, niet reageren, venster verlaten en pauzeren tijdens de reactiemeting tellen niet mee. Een gewijzigde proef start bij de volgende rit een nieuwe meetreeks.
- **Vaste reactietijd**: automatisch remmen na de ingestelde tijd, voor reproduceerbare vergelijkingen. Pauzeren en hervatten is mogelijk.
- **Basismodel**: beginsnelheid, reactietijd en constante remvertraging.
- **Uitgebreid model**: massa en constante resultante remkracht; de vertraging volgt uit F/m. Geen onafhankelijke instellingen die elkaar tegenspreken.
- **Stopgrens**: optioneel verschijnt bij het signaal een stopgrens. Alleen bij de auto staat daar een oversteekplaats met een voetganger; op het spoor is dit een seinlocatie. Bij onvoldoende ruimte bevriest het beeld 0,25 m vóór de grens. Er wordt geen botsing getoond. De resterende snelheid staat in de feedback. Als de auto wél vóór de grens tot stilstand komt, loopt de rit volledig door.
- Resultaten: reactietijd, reactieafstand, remweg en totale stopafstand; een afstandsoverzicht met Signaal / Remmen / Stilstand; een optionele snelheid-tijdgrafiek.
- Vertraagd terugkijken op halve snelheid, pauzeren en een tijdschuif. Bij onvoldoende ruimte stopt ook de herhaling vóór de grens; de volledige stopafstand en grafiek zijn dan expliciet theoretische berekeningen tot stilstand.
- Tabel met de laatste zes proeven. Berekeningen tot stilstand zijn bij afgebroken ritten gemarkeerd.
- Zeven onderzoeken met begin- en vergelijkingsproef, numerieke antwoorden en hints: snelheid verdubbelen, reactietijd verlengen, beschikbare stopruimte, massa bij dezelfde remkracht, de remweg van een trein, reactietijd op de fiets en afremmen als hardloper. De eerste vier blijven autoproeven; de laatste drie schakelen naar hun eigen situatie.
- Uitleg met een doorgerekend voorbeeld: 36 km/h, 1 s reactietijd, 5 m/s² vertraging → 10 m reactieafstand + 10 m remweg = 20 m stopafstand.

## Toegevoegd in versie 2

| Situatie | Beginsnelheid | Vertraging | Massa | Resultante remkracht | Afstand tot optionele grens |
|---|---:|---:|---:|---:|---:|
| Auto | 36 km/h | 5 m/s² | 1000 kg | 5000 N | 30 m |
| Trein | 90 km/h | 1 m/s² | 100.000 kg | 100.000 N | 500 m |
| Fietser | 18 km/h | 2,5 m/s² | 85 kg | 212,5 N | 15 m |
| Hardloper | 12 km/h | 2 m/s² | 70 kg | 140 N | 10 m |

Dit zijn instelbare onderwijsvoorbeelden, geen gemeten of gegarandeerde remprestaties. Het voorbeeld voor vaste reactietijd blijft 1 s. De massa van de fiets omvat de fietser. De treinmassa is de totale treinmassa.

- Iedere situatie heeft eigen invoergrenzen en een eigen SVG-figuur.
- De schaal wordt vóór elke proef bepaald uit de verwachte stopafstand en eventuele grens. Tijdens de proef blijft die schaal vast; bij een eigen reactie gebruikt de schaalberekening een schatting van 1 s. De uiteindelijke berekening gebruikt altijd de gemeten reactietijd.
- Het schaalbalkje toont de actuele schaal. Figuren zijn niet op dezelfde schaal getekend als de afstanden.
- Een situatiewissel zet passende startwaarden klaar. Resultaten van eerdere situaties blijven herkenbaar met de situatienaam in de vergelijkingstabel.
- De rustige weergave bevriest nu ook de fietsspaken, trapbeweging en ledematen.
- Alle bestaande reactietests, terugkijkfuncties, grafieken, stopgrenzen en krachtberekeningen werken voor alle vier situaties.
- Lokale voortgang van de oorspronkelijke vier opdrachten blijft geldig; het totaal is uitgebreid van vier naar zeven.

## Natuurkundig model

Snelheid intern in m/s; invoer en snelheidsmeter in km/h. Tijdens de reactie blijft de snelheid constant. Daarna is de versnelling −a tot v = 0. De afstand wordt analytisch berekend, niet opgeteld per animatieframe.

- Reactieafstand = v × reactietijd.
- Remweg = v² / (2a).
- Remtijd = v / a.
- Stopafstand = reactieafstand + remweg.
- In het krachtmodel: a = F / m.

De figuren zijn visueel vergroot; de vaste driehoek onder het figuur markeert het meetpunt. De afstandschaal en het resultaatsoverzicht geven de fysieke afstanden weer. Bij weinig ruimte wordt het exacte tijdstip vóór de grens uit het model berekend, ook als een animatieframe die grens zou overslaan.

Dit model bevat geen helling, afzonderlijke gripberekening, extra remopbouwtijd of afzonderlijke luchtweerstand. Massa beïnvloedt de remweg alleen via de gekozen remkracht, niet wanneer de vertraging constant wordt gehouden. Het is geen verkeersveiligheidstest of beoordeling van rijgeschiktheid.

## Toegankelijkheid en privacy

- Gedeelde `../gedeeld/oefenlab.css`, `body data-vak="natuurkunde"` en `../terug.js` worden gebruikt. Geen bestaande gedeelde bestanden gewijzigd.
- Alle eigen beelden zijn inline SVG. Geen externe bronnen, analytics, accounts of netwerkopslag.
- Grote knoppen, tekst naast kleur, zichtbare focus en tabnavigatie met pijltjestoetsen, Home en End.
- `prefers-reduced-motion` zet Rustig beeld standaard aan: geen bewegende omgeving of draaiende wielen. De leerling kan de optie zelf aanpassen.
- Tabellen en detailgrafieken kunnen binnen hun eigen vlak horizontaal verschoven worden op een smal scherm. Zo blijven labels leesbaar.
- Alleen afgeronde onderzoeken worden lokaal opgeslagen, onder `verkeerslab_completed`, met foutafhandeling voor geblokkeerde opslag. Reactiemetingen, proefhistorie en tijdreeksen blijven uitsluitend in het werkgeheugen tot herladen.
- Tijdmeting gebruikt een monotone klok; het verschijnen van het signaal wordt aan een animatieframe gekoppeld. Browser, scherm en invoerapparaat hebben nog steeds invloed op de gemeten tijd.

## Getest

Dertien geautomatiseerde testgroepen op de opgeleverde HTML met jsdom en een gecontroleerde klok:

1. Natuurkundige referentie-uitkomsten, fasegrenzen, verdubbelde snelheid, massa en nul reactietijd.
2. Volledige rit met vaste reactietijd, tijdreeks en herhaling zonder extra score.
3. Vijf eigen reacties met bekende tijden, mediaan en afsluiten van een volle reeks.
4. Valse start, pauzeren vóór de reactie en vensteronderbreking.
5. Pauzeren en hervatten zonder de pauzetijd mee te rekenen.
6. Onvoldoende stopruimte: exacte positie 0,25 m vóór de grens, resterende snelheid en berekende volledige stopafstand.
7. De stopgrens bereiken zonder reactie: geen geldige meting.
8. Massa/remkracht, reset, ongeldige invoer en de spatiebediening.
9. De vier oorspronkelijke onderzoeken en vergelijkingsproeven, antwoorden, opslagafhandeling en standaard rustig beeld.

10. Alle vier situaties: referentie-uitkomsten, juiste figuur, tijdreeks, proefhistorie en overeenstemming tussen vaste vertraging en de bijbehorende massa/remkracht.
11. Wisselen van situatie: instellingen, resultaat en meetreeks; oorspronkelijke opdrachten schakelen terug naar auto.
12. Trein met onvoldoende stopruimte, geen voetganger op spoor, afstandsschaal, bewegende hardloper en rustig beeld.
13. De drie nieuwe opdrachten: juiste situatie, proef, antwoord en geldige massa-/krachtwaarden na schakelen.

JavaScript-syntaxcontrole geslaagd. Geen scriptfouten in deze DOM-tests. De SVG-stadsscène en de drie nieuwe figuren/omgevingen zijn apart gerenderd en visueel bekeken. De twee relatieve afhankelijkheden zijn in de bestaande site aanwezig.

**Nog niet getest in een echte browser:** volledige pagina-opmaak op 390/1280/1920 px, daadwerkelijk vloeiende animatie, touchbediening, volledige focusvolgorde, schermlezeruitvoer, netwerklijst, teruglinkgedrag en voortgang na echt herladen. De beschikbare omgeving bood geen toegestane browsercontrole. DOM-tests vervangen deze controles niet. Controleer deze punten vóór publicatie op de bestaande site, via een lokale webserver of testomgeving.

## Voorstel voor de startpagina (niet zelf gewijzigd)

- **Vak:** Natuurkunde
- **Onderwerp:** Beweging
- **Titel:** Verkeerslab
- **Soort:** Simulatie
- **Bestand:** `natuurkunde/verkeerslab.html`
- **Leerlingtekst:** Test je reactietijd met een auto, trein, fietser of hardloper. Onderzoek wat snelheid, remkracht en massa veranderen aan de reactieafstand en remweg.
- **Kaartbeeld:** eventueel later een uitsnede van de stadsscène met auto en stopgrens, verhouding 2:1.

## Voor een volgende versie

Nog niet gebouwd: een afzonderlijk snelwegscenario, versnellen vóór het signaal en een parcours met gemiddelde snelheid. Deze versie houdt de beginsnelheid constant tot de remfase.

De rekenfuncties zijn gescheiden van de bediening. Elke voltooide rit bevat een tijdreeks met t (s), x (m vanaf het signaal) en v (m/s), tot het einde van de getoonde rit. `window.Verkeerslab.getResult()` geeft een kopie van het laatste resultaat; `physics` bevat de pure rekenfuncties. Dit biedt een vertrekpunt voor verdere scenario’s en grafieken. Voor een parcours moet de tijdreeks worden uitgebreid tot de gehele rit en meerdere versnelfasen.

Geen wijzigingen aan `index.html`, `onderdelen.js`, `terug.js`, `gedeeld/` of andere apps.
