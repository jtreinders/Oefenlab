# Pompenlab

Route [Pompenlab](../site/techniek/pompenlab/) · status **Proefversie**.

Vmbo en mbo 2–3 herkennen onderdelen en verklaren de stroomrichting. Mbo 4 en havo/vwo lezen druk, debiet en pompcurves af en vergelijken pomptypen. Hbo onderzoekt pompaffiniteit, NPSH en werkpunten. Elke module heeft acht verschillende begrips-, meet-, keuze- of rekenopgaven en een extra rekenvraag met variabele gegevens.

| Module | Leerdoel en gebruikte relatie | Modelgrens |
|---|---|---|
| P1 Centrifugaalpomp | Volg de axiale toevoer en radiale uitstroom. De systeemkromme gebruikt H = kQ². Pompcurve H = H₀ − aQ² met schaalwetten voor toerental en een benadering voor beperkte waaierdiameterwijziging. Δp = ρgH en Pₕ = ΔpQ, met Q voor vermogen in m³/s. | Geen statische hoogte of terugstroming in het circuit. Dichtheid verandert het drukverschil, zuigdruk verschuift de absolute persdruk. Gebruik P5 voor cavitatie. De drukweergave is kwalitatief en snelheden komen uit drie vaste illustratieve secties. |
| P2 Tandwielpomp | Voorspel het netto debiet uit de verdringing per omwenteling, het toerental en een drukafhankelijke teruglek. Qₙₑₜ = Qᵢdₑₐₐₗ − Qₗₑₖ. | Constante lekcoëfficiënt, geen temperatuur- of viscositeitsmodel. Bij volledige interne slip wordt het netto debiet nul. |
| P3 Zuigerpomp | Verbind de krukstand met de zuig- en persklep. Q gemiddeld = slagvolume × frequentie. De afgeleide van de kruk-drijfstangverplaatsing geeft het persdebiet als functie van de tijd. | Incompressibele, lekvrije verdringing met ideale kleppen. Tegendruk verandert het hydraulisch vermogen. Startbelasting, ventieltraagheid en klepdrukval ontbreken. |
| P4 Membraanpomp | Vergelijk een buigend membraan met een starre zuiger. Bespreek schone, viskeuze, slijtende en corrosieve vloeistoffen. | Een axisymmetrisch parabolisch membraan verplaatst de helft van het volume van een zuiger met dezelfde diameter en centrale slag. De materiaalkeuze is kwalitatief. |
| P5 Cavitatie | Vergelijk dampdruk met de geschatte druk bij het waaieroog. NPSH beschikbaar = (pₐᵦₛ − pᵥ)/(ρg) − leidingverlies. Volg dampvorming, implosie en de verandering in werkpunt. | Antoine voor water, 5–90 °C. De referentie-NPSH wordt vóór degradatie berekend. Lokale drukval en empirische prestatieafname zijn schematisch. NPSH₃ is een meetdefinitie uit pompproeven en kan afwijken van de modeldrempel. Puntjes in beeld tonen risico, geen cumulatieve materiaalafname. Wanneer de druk vóór de zuigleiding de dampdruk bereikt, zet het model het vloeistofdebiet op nul en meldt het de bereikgrens. Het beschrijft het daaropvolgende tweefasengedrag niet. |
| P6 Pompkarakteristieken | Onderzoek het snijpunt van pompcurve en leidingcurve. In serie sommeren hoogten, parallel debieten bij gelijke hoogte. Vergelijk hydraulisch vermogen, asvermogen en rendement. | Uitsluitend gelijke pompen. Parabolische curven en rendementsprofiel rond een gekozen beste werkpunt. Vergelijk met een fabrikantcurve voor echte pompen. |

De didactische code staat in `modules.js` en `vragen.js`. `model.js` rekent onafhankelijk van SVG, `beeld.js` koppelt de modeluitkomsten aan een doorsnede of grafiek. De gedeelde werkvormen, parameterbeschrijvingen en beeldprimitieven staan in [machines](../site/techniek/machines/). Hergebruik uit Motorenlab omvat krukkinematica, slagvolume en getalinvoer. Hydraulieklab levert de valversnelling. Het kaartbeeld is een rasteruitsnede van de eigen interactieve doorsnede. De druk- en snelheidsbeelden zijn geen CFD-resultaten.

Gerichte tests controleren de massabalans bij teruglek, het gemiddelde van de pulsgrafiek, het snijpunt en het energetische vermogen, de waterdampdruk en stilstand. Chromium is gebruikt voor de zes modules op desktop en mobiel, inclusief grafiekwissel en oefenen.

Vervolguitbreidingen zijn een statische opvoerhoogte, gemeten pompkrommen, een elastische leiding en gemeten NPSH₃. De huidige proefversie is een onderwijsmodel. Fabrikantgegevens en aftekening door een vakdocent zijn gewenst voor verdere kwaliteitsverhoging.

## Bronnen

- Pompcurve, rendement en opstellingskeuze. [U.S. Department of Energy, Improving Pumping System Performance](https://www.energy.gov/sites/default/files/2014/05/f16/pump.pdf).
- Centrifugaalpomp en technische begrippen rond NPSH. [Hydraulic Institute, What is NPSH?](https://www.pumps.org/what-is-npsh/).
- Antoine en waterdampdruk. [NIST Chemistry WebBook, water](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=4).
