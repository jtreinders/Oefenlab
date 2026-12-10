# Pneumatieklab

Route [Pneumatieklab](../site/techniek/pneumatieklab/) · status **Proefversie**.

Vmbo en mbo 2–3 leren de weg van lucht en de werking van bewegende onderdelen herkennen. Mbo 4 en havo/vwo rekenen met de modelmetingen en bepalen storingen. Hbo herleidt de krachten, drukreferenties en betekenis van volumestroom. Iedere module heeft acht opgaven. Compressor, persluchtbehandeling, cilinders en vacuüm hebben een extra rekenvraag met variabele waarden.

| Module | Leerdoel en gebruikte relatie | Modelgrens |
|---|---|---|
| N1 Compressor | Vergelijk zuiger en schroefrotoren. Volg de polytroop pVⁿ = constant en reken bij de zuigercompressor met het restvolume. | n = 1,3 per ingesloten hoeveelheid. Geen koeling tijdens afvoer, volumetrisch verlies van schroefrotoren of regeling van compressorcijfers. De schuine rotorgang is illustratief. |
| N2 Persluchtbehandeling | Onderzoek filter, waterafscheider, droger, reservoir, drukregelaar en optionele olienevelaar. De totale vrije-luchtvraag is verbruik plus lek. | Empirische filterdrukval en vochtindex. Leeglooptijd volgt uit een isotherm reservoir van 50 L bij constante vraag. Er wordt geen dauwpunt of transient reservoirverloop berekend. |
| N3 Cilinders | Vergelijk enkel- en dubbelwerkend en demping. F = (pᵢₙ − pₐf)A voor de belaste zijde. A ring = A zuiger − A stang. v = Q/A bij de opgegeven volumestroom in de kamer. | Afvoer op omgeving, geen inertie of wrijving. Veren en afremmen zijn vereenvoudigd. Een andere richting start aan het corresponderende uiteinde. |
| N4 Ventielen | Lees 1 (voeding), 2 en 4 (werk), 3 en 5 (uitlaat). Schakel 2/2 NC, 3/2 NC, 5/2, 5/3 gesloten midden, terugslag-, smoor- en smoor-terugslagventiel. | Ruststand gekozen als A. De doorsneden gebruiken principesymbolen en stroomroutes, geen fabrikant-specifieke geometrie of animatie van interne kanaaloverlap. |
| N5 Vacuüm | Onderzoek drukverschil en houdkracht bij plaat, karton, staal en ruwe steen. F = ΔpA onder ideale afdichting, met een demonstratiefactor 2 voor de modelcheck. | Empirische ejector- en lekcurve. De terugkoppeling geeft een beschikbaar krachtpotentieel na sluiten van de nap. Geen vereisten voor versnelling, losscheuren, horizontaal hangen of veilige handling. |
| N6 Bouwen | Plaats maximaal acht componenten, verbind poorten en bedien ventielen. Zes opdrachten lopen van directe voeding naar een geregelde schakeling met terugslag en eindstandmeting. | Graafmodel met 6 bar bron en 4 bar na regelaar. Ingesloten gasvolumes, exacte druktransiënten, volgordelogica en debietverlies in leidingen ontbreken. De sensor observeert de uitschuifeindstand van een cilinder in de opstelling. |
| N7 Diagnose | Onderscheid zes oorzaken met virtuele druk-, debiet-, positie- en sensormetingen. De leerling geeft pas na twee metingen een diagnose. | Vastgelegde meetprofielen bij een commando uit. Het zijn plausibele onderwijsgevallen en geen live gekoppeld storingsmodel van de schakelingenbouwer. |

`model.js` bevat de rekenmodellen. `schakeling.js` heeft een zuivere netwerkfunctie en het plaats- en verbindpaneel. De toetsenbordroute gebruikt poortkeuzelijsten. Het elektrische Schakelingenlab was referentie voor plaatsen, verbinden en testen. Elektrische netwerkwetten zijn hier vervangen door pneumatische poortregels. Hergebruik uit Motorenlab en Hydraulieklab omvat krukkinematica, getalinvoer, effectieve oppervlakte, kracht en snelheid. De eigen doorsneden en symbolen staan in `beeld.js`. Het kaartbeeld is een uitsnede van de eigen doorsnede.

Gerichte tests controleren drukreferenties, werkzame oppervlakken, stilstand, lekgevoeligheid, ventielstanden en netwerkdruk. Chromium is gebruikt voor alle zeven modules op desktop en mobiel. De begeleide 5/2-opdracht is aangesloten en getest. In diagnose zijn twee metingen uitgevoerd vóór de eerste oplossing.

Een volgende verfijning is een druk- en debietmodel met kamervolumes, instelbare smoring in het bouwpaneel, vrij plaatsbare onderdelen en een live storingslaag op een opgebouwde schakeling. Onderwijsmodel voor uitleg en oefening.

## Bronnen

- Leergang voor ventielen, cilinders, drukregeling en schakelingen. [Festo Didactic, Pneumatiek](https://www.festo.com/).
- Onderdelen en grafische symbolen van fluïdumtechniek. [ISO 1219-1](https://www.iso.org/standard/60184.html).
- Persluchtvraag, drukverlies, opslag en lekbeheer. [U.S. Department of Energy, Compressed Air Systems](https://www.energy.gov/eere/iedo/compressed-air-systems).
- Drukverschil, effectieve zuigoppervlakte en houdkracht. [Schmalz, Theoretical Holding Force](https://www.schmalz.com/en/support/know-how/vacuum-knowledge/the-vacuum-system-and-its-components/vacuum-suction-cups/design-of-the-suction-cup/holding-force).
