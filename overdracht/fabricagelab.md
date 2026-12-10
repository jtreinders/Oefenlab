# Fabricagelab

Het [Fabricagelab](../site/techniek/fabricagelab/) heeft negen modules met 72 opdrachten. Op Basis (vmbo en mbo 2–3) herkennen leerlingen processen en onderdelen. Op Gevorderd (mbo 4 en havo/vwo) rekenen ze met instellingen en verklaren ze fouten. Op Verdieping (hbo) beoordelen ze aannames en beperkingen.

| Onderdeel | Leerdoel en model | Grenzen |
|---|---|---|
| F1 Spuitgieten · T-129, T-223 | Lees de zes fasen en onderzoek druk, matrijs- en smelttemperatuur, koeltijd, materiaal en ontluchting. | Vulling, lucht en krimp volgen transparante onderwijsregels, zonder stromings- of stollingsberekening. |
| F2 Extrusie · T-130 | Vergelijk schroef en pers, kies vier profielen en onderzoek continuïteit met debiet = oppervlak × snelheid. | Uitloopzwelling en kleef- of wrijvingsgedrag zitten buiten het model. |
| F3 Metaalgieten · T-055 | Vergelijk zandgieten, drukgieten en verlorenwasgieten. Bekijk vulling, vaste fractie, krimp en afkoelingscurve. | Eén exponentiële gemiddelde temperatuur. Stollingswarmte, lokale warme plekken en gietkanalen worden kwalitatief behandeld. |
| F4 Smeden · T-056 | Onderzoek persen en materiaalstroming in open en gesloten matrijzen. Gebruik behoud van oppervlak bij constante diepte. | Vervormingsweerstand is relatief. De gesloten holte simuleert geen braam of volledige 3D-vulling. |
| F5 Walsen · T-054 | Onderzoek rolopening, dikte en lengte bij koud- of warmwalsen. Volg de getoonde structuur. | Constant gemodelleerde breedte. Bij profielwalsen is de uitlooplengte een benadering met een equivalente doorsnede. |
| F6 Plaatbewerking · T-053 | Vergelijk buigen, kanten, dieptrekken, ponsen en knippen in doorsnede en bovenaanzicht. | De terugvering en minimale radius zijn onderwijsregels. De scheursignalering vervangt geen materiaaldata. |
| F7 FDM · T-127, deel T-222 | Verander laagdikte, infill, oriëntatie, nozzle, steunen en snelheid. Bekijk laagopbouw, tijd en gebruikt volume. | Slicerbenadering met gemiddelde padlengte per laag. Sterkte wordt kwalitatief behandeld. |
| F8 SLA en SLS · T-128 | Vergelijk filament, lichtuithardende hars en lasersinteren. Bekijk de functie van licht en poederrol. | Rangschikking geldt relatief voor het voorbeeld en hangt in de praktijk af van machine en nabewerking. |
| F9 Methode kiezen | Filter op maakbaarheid en rangschik op seriekosten, productietijd of materiaalverlies. | Kosten = voorbereiding + aantal × stukprijs. De parameters zijn fictieve onderwijswaarden. |

De machinebeelden zijn zelfgetekende, gelabelde doorsneden. De tegel toont de spuitgietmachine. De gedeelde animatiebediening, grafiek en onderdelen komen uit ronde 2A.

Vakbronnen

- Gieten, vormen, polymeren en productiekeuze. [MIT OpenCourseWare, Introduction to Manufacturing](https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2004/)
- Procesparameters en ontwerp van thermoplastische spuitgietdelen. [Protolabs, Injection Molding Design Guidelines](https://www.protolabs.com/services/injection-molding/plastic-injection-molding/design-guidelines/)
- Indeling van additive manufacturing en betekenis van de processen. [NIST, Additive Manufacturing](https://www.nist.gov/additive-manufacturing)
- Oriëntatie, laaghoogte en infill. [Prusa Knowledge Base, Infill](https://help.prusa3d.com/article/infill_42)

De [modeltests](../bronnen/tests/productietechniek.test.mjs) controleren fasevolgorde, invloed van inspuitdruk, afkoeling, volumebehoud en invloed van infill. Chromium heeft de 9 modules doorlopen, alle 72 antwoorden gecontroleerd en de weergave op 320, 390, 768 en 1360 px getoetst. De beelden zijn beoordeeld aan de hand van module-schermafbeeldingen.
