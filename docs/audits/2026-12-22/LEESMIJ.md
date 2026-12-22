# Oefenlab: audit van beelden, uitleg en techniek
22 december 2026 • Jan Tiemen Reinders

**Dit is een beoordeling en een voorstelpakket. Er is niets aan de site of repository veranderd.**

## Hoe je dit verslag leest
- **Ronde 1: beelden.** Behoud een afbeelding als ze het verschijnsel duidelijk en juist laat zien. Kies voor een echte foto bij herkenbare voorwerpen en echte verschijnselen, en voor een zakelijke doorsnede of vector als leerlingen onderdelen moeten vergelijken of bedienen. Voeg beweging alleen toe als volgorde, richting of verandering daardoor duidelijker wordt. Gebruik bij een vervanging bij voorkeur een geschikt Creative Commons-beeld met vastgelegde bron, auteur, licentie en eventuele bewerking.
- **Ronde 2: uitleg.** Een uitleg is pas compleet als een leerling weet waar hij begint, wat hij moet doen, wat hij kan waarnemen en waarom dat gebeurt. Bij interactieve labs hoort er minstens één uitgewerkt voorbeeld bij. Een uitlegtab die in de broncode bestaat, telt niet automatisch als didactisch goedgekeurd.
- **Ronde 3: techniek.** De technische beelden zijn apart gecontroleerd op een leesbaar mechanisme. Een leiding wordt beoordeeld van bron naar bestemming en, waar van toepassing, ook langs de retourleiding. Een verbindingslijn of pijl alleen is niet voldoende bewijs dat een verbinding werkt. Deze ronde bevat geen vervangbeelden.

## Dekking en grenzen
De broninventaris omvat 497 HTML-bestanden (55 met een `noindex`-vermelding), 13.452 afbeeldingsbestanden en 2.394 rechtstreeks herkenbare beeldverwijzingen. Daarnaast zijn 258 codebestanden met SVG- of canvassignalen gevonden. Dit zijn technische tellingen, geen inhoudelijke beoordelingen per beeld. Afbeeldingsbestanden omvatten ook losse kaarttegels, pictogrammen en andere deelbestanden. In elk rondedossier staat de eigen inhoudelijke dekking.

De bijgehouden sitemap bevat 423 URL’s; alle 423 zijn gekoppeld aan een HTML-bestand in de snapshot. Daarnaast zijn niet in de sitemap genoemde HTML-bestanden geïnventariseerd. Alleen Examentrainer bevat al 10.408 rasterbestanden; die zijn apart behandeld.

Als momentopname is GitHub-commit `8d3ee4776143dcbbee0919a3a81aad0174d2b496` gebruikt. De laatste vooraf bevestigde liveversie was `910700ff125a6cc308547770d7a460aa6c107c95`. De audit beschouwt een bestand uit GitHub niet automatisch als zichtbaar op de live site. De niet-openbare achterkamer en externe originele spelbestanden vallen buiten de sitebrede inventaris.

## Werkelijke beoordelingen
- **Beelden:** 135 unieke reguliere sitebestanden en 47 examenbeelden visueel bemonsterd. Alle 10.408 examenbeelden zijn ook op bestandskoppeling gecontroleerd. De twee nieuwe bronfoto's bij Titreren en Zuren en basen zijn apart inhoudelijk bekeken. De hoge aantallen technische beeldsignalen zijn geen kwaliteitscijfers.
- **Uitleg:** de uitleg-inventaris telt 497 HTML-bestanden: 333 met Uitleg-bediening in HTML, 5 met een herkenbare Uitleg-sectie, 159 zonder expliciet HTML-signaal. Laatste categorie omvat onder meer pagina's waar uitleg niet vereist is of dynamisch wordt opgebouwd. 66 unieke pagina's kregen een gerichte inhoudelijke controle (31 + 8 + 18 + 11, met 2 gedeelde pagina's in de deelrapporten).
- **Techniek:** 34 specifieke techniekpagina's in het dossier; alle 28 lokale rasterbestanden in de techniekmap visueel gescand. SVG- en canvasstanden zijn representatief in bron bekeken, niet allemaal live of in alle regelaarsstanden.
- **Bestandscontrole:** alle 13.452 beelden door de formaatcontrole; 13.302 exact verschillende bestanden. Bytegelijkheid zegt niets over didactische dubbeling. De 242 rasters met korte zijde kleiner dan 120 px kunnen opzettelijke fragmenten of pictogrammen zijn. Een SVG zonder interne titel kan alsnog een correcte externe alttekst hebben.

## Lokale browserproef (390 px)
- **Startbeelden:** alle 497 routes geprobeerd, 479 startschermen na laden kunnen uitlezen; bij 18 geen meetbaar resultaat (meestal navigeerde de pagina door voordat een stabiel beeld kon worden uitgelezen). In de daadwerkelijk bekeken eerste schermtoestand zijn geen lokale beeldfouten gerapporteerd door deze test. Dynamisch ingeladen beelden, beeldwissels, uitgestelde beelden en 3D vallen hier niet volledig onder.
- **Uitlegbediening:** alle 333 routes met een herkende knop/tab lokaal geprobeerd. Er was 71 keer een expliciet paneel met tekst en bij 255 andere routes werd in een hercontrole nieuwe zichtbare tekst gedetecteerd. Dat zijn samen 326 positieve signalen, 7 inconclusief. Controleer die 7 apart vóór je ze als bug beschouwt. Webrequests buiten de lokale proef waren uitgeschakeld. Geen claims over Safari, echte telefoons of live.
- Zie `inventaris/browser-beeldsignalering.csv` en `ronde2/04-lokale-uitlegtest.csv`. Een lege alt kan correct zijn bij decoratie; beoordeel in context. Geen beeld of pagina alleen op deze signalen vervangen.

## Bestanden
- `inventaris/paginas.csv`: pagina, titel, beeldtelling in HTML, gebruikte beeldtechniek.
- `inventaris/beeldbestanden.csv`: formaat, afmetingen en aantal letterlijk gevonden vindplaatsen.
- `inventaris/beeldverwijzingen.csv`: pagina of bronbestand, beeldpad, alt-tekst indien in HTML beschikbaar. Een niet gevonden letterlijke verwijzing is een te onderzoeken kandidaat, geen bewezen 404.
- `inventaris/beeldtechniek-controle.csv`: basale formaatcontrole, bytegelijkheid en resolutiesignalen per bestand.
- `inventaris/dynamisch-beeld.csv`: bestanden met SVG- of canvascode; deze telling zegt niets over kwaliteit of beweging.
- `ronde1/`, `ronde2/`, `ronde3/`: bevindingen en waar van toepassing voorstellen/proefbestanden. Excel: kies puntkomma als scheidingsteken voor de centrale inventaris.
