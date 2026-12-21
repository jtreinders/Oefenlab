# Vakinhoudelijke audit aardrijkskunde · sessie 3

Startbasis: `main` op `0ffae7616`. Getest na integratie met `ebb771e99`. Herstel en testcode staan in [PR #1806](https://github.com/jtreinders/Oefenlab/pull/1806). Gebruikt bij de inventarisatie: overdracht Aardrijkskunde sessie 23, Weerlab, Bevolkingslab en het Wereldcijferslab-bronnenregister, de decemberaudit en de open branches voor beeldkwaliteit en de inmiddels gemergde laadreparatie van Wereld in cijfers.

## Bevindingen en herstel

| Ernst | App en model | Oude situatie | Nieuwe situatie en bewijs |
| --- | --- | --- | --- |
| P1 | Aardrijkskunde onderzoeken, Weersystemen. Windkaart nabij de grond op het noordelijk halfrond. | De pijl draaide rechtsom rond een laag en linksom rond een hoog. In het hoge-drukbeeld boog hij naar de kern. Bij nul drukverschil bleef een pijl in beeld. | Rond een laag gaat de pijl linksom en naar binnen, rond een hoog rechtsom en naar buiten. Bij nul krijgt de inzet een melding zonder windpijl en isobaren. De modeltest rekent vanuit het punt ten westen van de kern en controleert alle drie gekozen weersituaties en de uiteinden van de drukschuif. [Met Office, High and low pressure](https://weather.metoffice.gov.uk/learn-about/weather/how-weather-works/high-and-low-pressure) |
| P2 | Aardrijkskunde onderzoeken, Rivieren. Stroomvermogen. | De uitlezing zei alleen stroomvermogen met W/m². | De tekst noemt stroomvermogen per bodemoppervlak. Met ρg = 9810 N/m³, Q = 100 m³/s, S = 0,012 en breedte 35 m volgt 336,34 W/m². Bij Q = 0 zijn de capaciteit en erosie nul in dit model. |

**Testresultaat.** 183 lokale tests geslaagd. `python3 tools/controleer.py` geeft nul fouten en dezelfde melding over het ontbrekende Uitleg-tabblad in Topografie als op de basis.

## Model- en niveaucontrole

- **Aardrijkskunde onderzoeken.** De modeltests bestrijken demografische transitie, gesloten migratiebalans, dauwpunt, klimaatforcering en stralingsbalans, riviertransport, de richting en zandboekhouding langs de kust, groei en verdwijnen van modelgletsjers, infiltratie en afstroming, en een gesloten grondstoffenboekhouding. De klimaatmodule maakt een wereldwijd scenario met gekozen invoer. Ze geeft geen regionale voorspelling. De negen modules maken onderscheid tussen de indicatieve index, schematische grootheid en fysische eenheid. [CvTE Aardrijkskunde vwo 2027, C1](https://www.examenblad.nl/2027/vwo/documenten/syllabus-aardrijkskunde-vwo-2027) · [IPCC AR6, hoofdstukken 7 en 9](https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/)
- **Weer en klimaat.** De klimaatatlas noemt temperatuur op 2 m en gecorrigeerde neerslag uit NASA POWER/MERRA-2, voor januari 2001 tot december 2025, op een raster. Dit zijn maandgemiddelden uit heranalyse over een benoemd bronvenster. De test bewaakt locatie, periode, een plausibele maandreeks en een gezamenlijke diagramschaal. Een KNMI-standaardnormaal is een andere referentie. [NASA POWER](https://power.larc.nasa.gov/) · [KNMI Klimaatviewer](https://www.knmi.nl/klimaat-viewer)
- **Bevolking en Wereld in cijfers.** De regressies controleren de cohortbalans en het CBS-jaarsaldo, inclusief administratieve correctie. De bevolking op 1 januari 2026 in het CBS-bestand is 18.130.208. De fictieve bevolking van het model heeft eigen kalenderjaren en aannames. De rekenklok gebruikt jaartotalen voor schattingen tussen peiljaren en toont broninformatie bij de indicatoren. [CBS StatLine](https://opendata.cbs.nl/statline/) · [Wereldbank indicators](https://data.worldbank.org/indicator)
- **Platentektoniek en Waterbouw.** Bestaande tests controleren onder meer relatieve plaatsnelheden, doorsneden, de modeltsunami, de gesloten waterbalans, kwel en belasting op dijken. De geologische illustraties en de relatie met specifieke locaties vragen nog broncontrole per figuur. Topografie is meegenomen als context voor geografische namen en valt buiten de fysische modelproeven.

## Grenzen en vragen voor JT

- [#1700](https://github.com/jtreinders/Oefenlab/issues/1700). Bij vrijgave van Weer en klimaat blijft het van belang dat docenten een scenario, waarneming en heranalyse leren onderscheiden. Het gekozen bronvenster wordt getoond. De afzonderlijke vraag over atlasvragen staat in [#1698](https://github.com/jtreinders/Oefenlab/issues/1698).
- Voor kwel blijft een model met één homogene bodemlaag een didactische keuze uit de decemberaudit. Uitbreiding naar lagen en lokale waterdruk vraagt een ontwerpbesluit met een docent. De bronwerkstappen voor alle indicatoren van Wereld in cijfers zijn niet opnieuw uitgevoerd. De startreparatie is afzonderlijk gemerged in [#1803](https://github.com/jtreinders/Oefenlab/pull/1803).
- Open beeldwerk voor de plaatgrenzen staat in [#1800](https://github.com/jtreinders/Oefenlab/pull/1800). In deze PR zijn geen beeldbestanden vervangen. De windrichtingsproef test de punten die de tekenfunctie gebruikt. Een uitgevoerde browsertest van de inzet ontbreekt.
- Binnen de genoemde controles is geen P0 vastgesteld. De audit dekt de genoemde modellen en voorbeelden. Controle van alle kaarten, bronjaren en oefenitems resteert.
