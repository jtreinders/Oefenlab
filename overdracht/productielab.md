# Productielab

Het [Productielab](../site/techniek/productielab/) bevat acht modules met 64 oefeningen en acht aanvullende bouwopdrachten. Basis (vmbo en mbo 2–3) begint bij onderdelen en werkingsprincipe. Gevorderd (mbo 4 en havo/vwo) onderzoekt capaciteit en ontwerpt lijnen. Verdieping (hbo) onderzoekt optimalisatie en controlekaarten.

| Onderdeel | Leerdoel en model | Grenzen |
|---|---|---|
| L1 Transportbanden · T-124 | Bereken capaciteit uit snelheid en hartafstand. Bekijk de sensor, wachtrij en stand-by. | Vaste bandlengte, gelijke hartafstand en een begrensde kijkperiode. |
| L2 Sorteermachine · T-125 | Kies een kenmerk en doelwaarde. Zie welke producten via de actuator naar de zijbaan gaan. | Vaste reeks productkenmerken. Sensorruis en foutclassificatie zitten buiten het model. |
| L3 Pick-and-place · T-123 | Steek de bewegingsfasen van oppakken naar afzetten in de juiste volgorde. Onderzoek tijd, positie, richting en grijper. | De beweging is in 2D geanimeerd. De ronde bevat geen robotprogrammeertaal of kinematica. |
| L4 Verpakkingslijn · T-126 | Volg doseren, sluiten, etiketteren en eindcontrole. Observeer wachtrijen tijdens een stationstoring. | Elk station heeft een vast bewerkingsinterval. Controle toont de stap, met standaard alle verpakkingen goed in deze demo. |
| L5 Assemblagelijn | Vergelijk handwerk, parallelle automatische stations, buffer en controle. | Parallelle werkplekken zijn identieke gelijktijdige servers. |
| L6 Productielijn bouwen · deel T-132 | Plaats, configureer en verbind negen soorten onderdelen. Test de acht bouwopdrachten op een vaste looptijd. | Eén bron, maximaal zeven geplaatste delen, stroomrichting volgens plaatsvolgorde. Sorteerders hebben maximaal twee uitgangen. |
| L7 Bottlenecks · T-133, T-239 | Lokaliseer de beperkende stap en vergelijk capaciteit, bezetting, stilstand, doorlooptijd en afkeur. | Vaste instelbare tijden. De lijn stopt na 120 modelseconden. |
| L8 OEE en kwaliteitscontrole · T-133, T-238, deel T-237 | Vermenigvuldig beschikbaarheid, prestatie en kwaliteit. Herken afwijkingen en drift in meetreeksen. | De controlekaart gebruikt voorbeeldgrenzen. Meetreeksen zijn deterministisch. Een echt proces vereist onafhankelijke stabiele referentiemetingen. |

De lijnsimulatie gebruikt een modelstap van 0,25 seconde. Producten blijven in een station als het volgende vol is. De rij voor de bron kan maximaal 100 producten bevatten. In lijnmetingen telt de doorlooptijd vanaf aanbod bij de bron. Geblokkeerde wachttijd meet de tijd dat producten klaarstaan maar intern geen vrije plaats vinden. Stationbezetting omvat tijd waarin een werkplek door een actief of geblokkeerd product bezet is, buiten storingsintervallen. Bron en stations geven de getoonde toestand door aan de animatie.

Zelfgetekende industriële doorsneden en processchema's delen de bediening en beeldcomponenten van ronde 2A. De tegel komt uit Pick-and-place.

Vakbronnen

- Cyclustijd, capaciteit en wachtrijen. [MIT OpenCourseWare, Introduction to Operations Management](https://ocw.mit.edu/courses/15-761-introduction-to-operations-management-spring-2013/)
- Definities en rekenvoorbeelden. [Vorne, Calculate OEE](https://www.oee.com/calculating-oee/)
- Meetreeksen, grenswaarden en patronen. [NIST/SEMATECH, Process Monitoring and Control](https://www.itl.nist.gov/div898/handbook/pmc/pmc.htm)

De [modeltests](../bronnen/tests/productietechniek.test.mjs) toetsen aantallenbehoud, buffergrenzen, twee uitgangen, knelpuntgedrag en OEE. Chromium heeft de 8 modules doorlopen, alle 64 antwoorden gecontroleerd en de weergave op 320, 390, 768 en 1360 px getoetst. De beelden zijn beoordeeld aan de hand van module-schermafbeeldingen.
