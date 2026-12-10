# Roboticalab — ronde 2C

[Leerlingingang](../site/techniek/roboticalab/). Catalogusstatus *In ontwikkeling*. De werkvormen openen standaard op Vrij proberen. Basis gebruikt de 2D-zijprojectie voor directe kinematica. Gevorderd en Verdieping openen hier de 3D-weergave en gebruiken dezelfde onderwijsselectie als de Technieklabs.

| Module | Leerdoel en bediening | Ideeënregister |
|---|---|---|
| R1 Robottypen | Vergelijk een cartesische, cilindrische, SCARA-, Delta-, industriële en collaboratieve robot. Bedien de lineaire of roterende assen en vergelijk hun omhullingen. | T-122 |
| R2 Robotarm bedienen | Draai J1–J6 binnen de ingestelde limieten. Open en sluit de grijper. Lees positie en oriëntatie af en wissel van camera. | T-122 |
| R3 Directe kinematica | Voorspel de positie vanuit de gewrichtshoeken. Onderzoek een zijvlak of een 3D-coördinatenstelsel. | T-255 |
| R4 Inverse kinematica | Vind de positiescheidingen voor een gewenst punt. Vergelijk elleboogstanden, gewrichtslimieten, onbereikbare doelen en singulariteiten. | T-256 |
| R5 Trajectplanning | Stel eindpunten en maximaal vier tussenpunten in. Vergelijk rechte stukken en Bézier-banen in cartesische en gewrichtsruimte. Bekijk snelheid en versnelling. | T-257 |
| R6 Grijpers en gereedschappen | Vergelijk zes gereedschappen. Onderzoek massa, oppervlak, wrijving, zwaartepunt en beschikbare kracht. | T-122 |
| R7 Robot programmeren | Voer virtuele leerpunten, grijper-, wacht-, herhaal- en voorwaarderegels uit. Gebruik een sensor en een teller. Acht begeleide opdrachten controleren het programmaresultaat. | T-122, raakvlak T-123 |
| R8 Robotcel en botsingen | Ontwerp een pad rond een tafel, opslagbak en verboden zone. Controleer eerste botsing en activiteit van een eenvoudige virtuele posesensor. | T-134, T-258 |

Oefenen bevat 56 inhoudelijk verschillende vragen met antwoordfeedback en acht uitvoerbare programmeeropdrachten. Robotmodellen, poseberekening, virtuele interpreter en toetsen zitten in afzonderlijke bestanden.

## Modellen en grenzen

- **Positie.** Armlengtes 0,62 m en 0,49 m. Schouderhoogte 0,37 m. Met basishoek α, schouder β en elleboog γ geldt ρ = L₁ cos β + L₂ cos(β + γ), X = ρ cos α, Y = ρ sin α en Z = 0,37 + L₁ sin β + L₂ sin(β + γ). Polsassen snijden elkaar in het gereedschapsreferentiepunt. De drie richtingsvectoren tonen de rotatiematrix. De fysieke bek ligt een klein stuk voor het modelreferentiepunt.
- **Inverse positie.** De cosinusregel gebruikt ρ² + (Z − 0,37)². Voor beide tekens van γ en beide radiale richtingen worden kandidaat-hoeken berekend. Laat de gewrichtslimieten alle kandidaten wegvallen, dan is er geen oplossing in dit model. Een gestrekte arm of juist een punt op de basisas kan singulier zijn. Willekeurige 6D-houdingen, polssingulariteiten en IK voor merkgebonden geometrie vallen buiten het model.
- **Traject.** Rechte deelstukken gebruiken lineaire interpolatie. De gebogen baan gebruikt de Casteljau. Het optrekprofiel 10s³ − 15s⁴ + 6s⁵ heeft nul snelheid en versnelling aan beide uiteinden. Snelheid en versnelling zijn eindige verschillen van de berekende TCP-positie. Een scherpe hoek kan een hoge geschatte versnelling geven. Het model bevat geen servo-, belastings- of fabrikantlimieten voor snelheid en versnelling.
- **Grijpkracht.** Bij wrijvingsgrijpers geldt F per bek ≥ SF × m × g / (n × μ). Voor vacuüm en magneet wordt beschikbare houdkracht vergeleken met SF × m × g. SF = 2. Het model gebruikt een eenvoudige grens voor excentriciteit. Het berekent geen vacuümdruk, contactvervorming of kantelmomentverdeling.
- **Cel.** De botsingscontrole test armsegmenten en een gereedschapverlenging tegen vergrote obstakelboxen in ongeveer 50 trajectmonsters per seconde, met minimaal 100 intervallen per plan. Dit is een ruimtelijk onderwijsmodel. De omhullingen van de robottypen en cel zijn indicatief. De fotosensor is een algoritmische positietest. De interpreter bedient uitsluitend een virtuele arm.

## Beeld, bronnen en controle

Procedurele 3D-geometrie, servo- en flensdetails, schaduwen, vier cameraposities, een 2D-projectie, lokale Three.js en een schematische WebGL-terugvalweergave. De Delta toont gekoppelde stangen met een horizontaal gereedschapsplatform. De terugvalweergave toont de zesassige referentiearm. Het kaartbeeld is een uitsnede uit de virtuele robotcel.

Kinematica, kaders en trajecten zijn gebaseerd op hoofdstukken 3, 5, 6 en 9 van [Lynch en Park, Modern Robotics](https://modernrobotics.northwestern.edu/). Mechanische modellen zijn fictief. Gebruik industriële specificaties en formele veiligheidsprocedures voor echte robots.

[Modelcontroles](../bronnen/tests/mechatronica.test.mjs) toetsen armlengtes, orthogonaliteit, 512 reproduceerbare inverse rondgangen, singulariteiten, gewrichtslimieten, traject- en snelheidsgrenzen, twee robotcelroutes, grijpkracht en de acht programmaopdrachten. [Browsercontrole](../bronnen/tests/mechatronica-browser.py) omvat elke module, drie schermbreedtes, toetsenbordbediening, programmatoestand en de botsingsstop. Praktijkvalidatie met leerlingen is nog open.
