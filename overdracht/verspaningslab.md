# Verspaningslab

Het [Verspaningslab](../site/techniek/verspaningslab/) begint in Vrij proberen. Basis is voor vmbo en mbo 2–3, Gevorderd voor mbo 4 en havo/vwo en Verdieping voor hbo. Er zijn 56 opdrachten, waaronder invoervragen met een eenheid. Het gereedschap en de media zijn virtueel. Gebruik praktijkinstructie en de plaatselijke veiligheidsprocedures bij echte machines.

| Onderdeel | Leerdoel en model | Grenzen |
|---|---|---|
| V1 Draaibank · T-049 | Gebruik klauwplaat, sleden, beitel en losse kop. Onderzoek vijf bewerkingen. Het profiel verandert tijdens de snede. Bij langsdraaien is de afname het oppervlak van de afgenomen ring maal de bewerkte lengte. Bij een conus varieert de afname langs de as. | Schematijden schalen de beweging. Materiaalkeuze verandert de weergave. Snijkrachten, spaangeometrie en materiaalafhankelijke parameters zitten buiten dit model. |
| V2 Freesmachine · T-050 | Herken X, Y, Z en de spindel. Vergelijk voedingsrichting en tandbeweging. Kies een vlakke, sleuf- of contourbaan. | Afname is baanlengte × ingreep × diepte, zonder overlapcorrectie. Het spoor is een voorstelling van de gemaakte snede. |
| V3 Boren en tappen · T-052 | Selecteer spiraalboor, verzinkboor, ruimer of tap. Volg het basisgat, de spaanafvoer en de schroefgang. | Dezelfde vereenvoudigde kerndiameter geldt voor alle getoonde tapdiameters. Er zijn geen ISO-draadprofielen of kalibermaten. |
| V4 Slijpen · deel T-219 | Vergelijk vlak- en rondslijpen en onderzoek korrelgrootte, afname en koelmiddel. | De ruwe/fijne categorie en warmte-index zijn kwalitatief. Er is geen voorspellend model van Ra of slijpbrand. |
| V5 CNC · T-051 | Gebruik G90/G91, G00/G01 en G02/G03. Bekijk een lijn-, boog- en Z-baan. Een virtuele 4-mm-frees wijzigt voorraadcellen van 2 × 2 mm. | Botsingen gelden voor de centerlijn van het werkgebied en voor ijlgang in voorraad. Er is geen klem-, spil- of botsingsmodel voor een echte machine. |
| V6 Snijgereedschap · deel T-220 | Lees de spaan-, vrijloop- en wighoek. Onderzoek kwalitatieve effecten van materiaal, onderbroken snede en snelheid. | Spaantype en slijtage zijn onderwijsregels. Snijkracht voorspellen vereist meetgegevens. |
| V7 Berekeningen · deel T-220 | Reken met diameter, toerental, snelheid, voeding per omwenteling en per tand, afnamesnelheid en tijd. De machinebeelden gebruiken dezelfde snijsnelheidsfunctie. | De modellen rekenen één snede zonder gereedschapswissels, versnelling of aan- en uitloop. |

De zelfgetekende doorsneden gebruiken labels, formele projecties, staalgradaties en doorsnedearcering. De machinebediening en meetpanelen komen uit ronde 2A. De starttegel is een uitsnede uit de draaibank. De afbeeldingen zijn schematisch op processchaal en vormen geen maattekeningen.

Vakbronnen

- Snijsnelheid, voedingen, gereedschapsingreep en volumestroom. [Sandvik Coromant, machining formulas and definitions](https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions)
- Orthogonale verspaning en spaanvorming. [MIT OpenCourseWare, Precision Machine Design](https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/)
- G90/G91 en lijn- en booginterpolatie. [LinuxCNC G-code](https://linuxcnc.org/docs/stable/html/gcode/g-code.html)

De [modeltests](../bronnen/tests/productietechniek.test.mjs) toetsen onder meer snijsnelheid, volumebalans, relatieve CNC-coördinaten, boogstraal, verwijderde cellen en botsingen. Chromium heeft de 7 modules doorlopen, alle 56 antwoorden gecontroleerd en de weergave op 320, 390, 768 en 1360 px getoetst. De beelden zijn beoordeeld aan de hand van module-schermafbeeldingen.
