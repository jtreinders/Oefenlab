# Vervolgronde na de verdieping

PR #390 blijft een afgeschermde, niet visueel goedgekeurde proef. De oorspronkelijke Gaming-weergave is standaard. Geen productiepublicatie. De vergelijking van deze ronde staat in `verdieping-vergelijking.html`; gedetailleerde scores in `visuele-beoordeling-verdieping.md`.

Voldoende voor verdere ontwerpbeoordeling: hybride gamingstoel en gamingbank (4/5). In het afzonderlijke atelier benaderen ook bureau/monitoropstelling 4/5. Pc, bed, kleed, kast, LED, headset, raceopstelling en wanddecoratie blijven 3/5. Vooral bedstof en racezit wijken nog af van de zachte conceptmaterialen. Er is geen 5/5 geclaimd en geen opdrachtgeveracceptatie vastgesteld.

Hybride illustraties zijn geschikt voor organische meubels: de vier gecorrigeerde richtingen geven zichtbaar rijkere materialen op dezelfde ankers. De eerste generatie, transparantiewaas en te ruime extractie zijn aantoonbaar gecorrigeerd. Houd originele rasterbronnen en vaste extractieparameters bij; nieuwe AI-generatie is niet bytegelijk reproduceerbaar. Gebruik vector voor constructie en kleine details waar raster weinig toevoegt. Verdere uitrol vereist per-objectcontrole van schaal, projectie, alpha, bytes en mobiel.

Bevestigingspunten zijn technisch haalbaar als beperkte lokale relaties. Het atelier bewijst afzonderlijk bezit, selectie, rotatie, meebewegen, veilig opbergen en eigen export/import zonder normale saves te veranderen. De pc blijft naast het bureau op de vloer. Productie-integratie raakt opslagmigratie, botsingen, laagvolgorde, huisoverzicht en herstel. Ontwerp en vijf contracttests staan in de afzonderlijke concept-PR [#391](https://github.com/jtreinders/Oefenlab/pull/391). Implementatie hoort in een afzonderlijke technische implementatie-PR met expliciete validatie en oude-savefixtures; #390 bevat geen stille migratie.

Herbruikbaar voor Cozy en Urban: de pure resolver, vastgelegde vloerankers, alpha-gecontroleerde extractie, A/B op dezelfde bronruimte, afgeronde stofcontouren en selecteerbare dragerproef. Pas geen Gaming-kleurpalet of donkere verlichting toe op andere collecties. Hun bestaande assets zijn ongewijzigd.

Prioriteit volgende ronde:

1. Laat opdrachtgever de vieraanzichten en echte 390/768/1280-kamerbeelden beoordelen; behoud proefafscherming.
2. Werk een productie-dragerarchitectuur in een aparte technische PR uit, inclusief migratie-/verlies-/dubbelbezittests en rendering in het huisoverzicht.
3. Breng bed en racezit op hetzelfde zachte niveau als stoel/bank; verbeter kastinhoud en kleine accessoires.
4. Maak een materiaalbewuste totaallichtproef met lokale reflecties, zonder grote overlays of nieuw bewegingsgedrag.
5. Herhaal WebKit op een omgeving met de vereiste systeembibliotheken; de lokale startpoging is expliciet vastgelegd.
