# rk.m.002: zelfstandig open schatten

Afzonderlijk ontwerp en werkend formatief prototype vanaf main
`ed1bcfed3432378eaa67fbf00f399a6407981032`. **Geen activering, geen G2-credit,
geen munten, geen wijziging van de centrale corrector.** Dit is geen tweede
productie-engine. Het prototype blijft uitsluitend in `bronnen/` en wordt niet
naar `site/` gebouwd. Rekenlab blijft 60 / 2.8.0, resultaatcontract 1.0 blijft intact.

Start vanuit de repositoryroot `python3 -m http.server 8242` en open
`http://localhost:8242/bronnen/rekenlab/schatten-prototype/`.
De leerling vult zelf het getal in, kiest een eenheid, noemt een referentie met
maatgetal en aantal, en licht de vergelijking toe. Er staan geen getalalternatieven
of uitkomst in het leerlingformulier. De openbare taakafspraken zijn voor de
docent uitklapbaar. Alle invoer blijft in het tabblad; herladen wist de proef.
Dit prototype claimt dus geen productie-opslag/hervatting. Binnen het tabblad
blijven eerste antwoord, hintstatus en alle verbeteringen per taak bewaard.

## Afzonderlijk antwoordcontract

`estimate-prototype-1` is een eigen onderzoekscontract, **niet** de bestaande
productiegeneratorversie, resultaat 1.0 of een geldig Rekenhuis-resultaat.
Alle maatgetallen zijn strings met een komma of punt. Positief, maximaal twaalf
cijfers vóór en twaalf na de komma; geen exponent, suffix of breuk in deze proef.
De UI legt dit uit. Een eindige invoer wordt exact als BigInt-breuk behandeld.
Een eenheidskeuze is apart: mm/cm/m, g/kg of ml/cl/l. Eenheden met verschillende
dimensies worden niet uitwisselbaar. Omrekening gebeurt eerst, vergelijking
met taakgrenzen daarna. Extra decimalen leveren geen extra bewijs op en een
passende waarde wordt niet om die extra cijfers afgekeurd.

Voorbeeld invoer:

```json
{
  "estimate": {"value": "900", "unit": "cm"},
  "reference": {"id": "groot", "value": "0,75", "unit": "m", "count": "12"},
  "explanation": "Ik gebruik mijn grote stap. Twaalf stappen van ongeveer 75 cm zijn ongeveer 9 m. Niet elke stap is even lang."
}
```

Een taak bevat een dimensie, één of meer toegelaten banden met expliciete open/
gesloten grenzen, referentiemodellen, een absolute coherentiegrens in de basiseenheid
(m/kg/l), en herleidbare bron van de band. Het prototype controleert dat grenzen
geordend zijn, referenties unieke IDs hebben en alle modelgetallen geldig zijn.
De taakdata zijn hieronder volledig verantwoord. Geen universeel percentage.

De beoordeling scheidt:

| Veld | Mogelijke uitslag | Betekenis |
|---|---|---|
| `number` | invalid / unassessed / reasonable / outside-model | Exacte modelbandvergelijking, geen uitspraak over een onbekend echt object |
| `unit` | compatible / wrong-dimension / invalid | Dimensie eerst; 2 m en 200 cm krijgen hetzelfde oordeel |
| `reference` | missing / invalid / supported / manual-review | Gestructureerde referentiemaat en aantal binnen modelgrenzen, of eigen aannames laten bekijken |
| `coherence` | unassessed / consistent / review | Past referentiemaat × eigen aantal bij de schatting binnen de taakgebonden absolute marge? |
| `reasoning` | missing / manual-review | Vrije tekst wordt nooit op trefwoorden goedgekeurd |
| `decision` | revise / review | Bij ontbrekende getalinvoer, verkeerde eenheid of ontbrekende toelichting eerst aanpassen; anders docentreview |
| `evidenceEligible` | altijd false | Geen geautomatiseerd beheersings- of beloningsbewijs |

Een schatting buiten de modelband krijgt **geen automatische foutclaim**.
Met een onderbouwing volgt review; een andere staplengte, ander glas of andere
waarneming kan verdedigbaar zijn. Een binnenbandgetal met onzin in de toelichting
wordt evenmin beheersing: tekst vraagt altijd menselijke beoordeling. `supported`
voor een referentie zegt alleen dat de ingevulde maat en het aantal bij het
gegeven model passen; het bewijst niet dat die referentie werkelijk is waargenomen.
Een referentie met verkeerde dimensie wordt als invalid vermeld. Een docent
beoordeelt daarna hoe de leerling deze keuze kan herstellen.

## Voorbeelden, toleranties en beoordelingscriteria

Dit zijn didactische taakafspraken, geen gemeten populatiegrenzen of gevalideerde
landelijke niveaus. De tekst levert de observatie; een latere fototaak vereist een
apart gecontroleerde afbeelding met bruikbare schaal en perspectief. We doen nu
geen alsof-meting aan een ontbrekende foto.

| Proeftier / taak | Zelf geproduceerd antwoord, ook equivalenten | Taakband en herkomst | Referentie / absolute coherentie |
|---|---|---|---|
| 1 deur | 1,9 m, 200 cm, 2100 mm | [1,8;2,3] m: deur iets hoger dan persoon ≈1,8 m; ruim didactisch model, geen echte deurhoogtenorm | persoon [1,7;1,9] m, aantal [1;1,3]; 0,2 m |
| 2 tafel | 1,5 m, 150 cm | [1,35;1,65] m: ongeveer 5 × 0,30 m; spreiding in aanleggen/waarnemen | lange kant A4 [0,29;0,31] m, aantal [4,5;5,5]; 0,15 m |
| 3 water | 0,5 kg, 500 g | [0,4;0,6] kg: ongeveer half van 1 kg voor 1 l water; verpakking expliciet uitgesloten | literwater [0,98;1,02] kg, aantal [0,4;0,6]; 0,1 kg |
| 4 kan | 0,9 l, 1000 ml, 110 cl | [0,8;1,2] l = 4 × [0,2;0,3] l | glas [0,2;0,3] l, aantal 4; 0,1 l |
| 5 gang | 9 m met grote stap, 7,8 m met kleinere stap | Twee banden: [8,4;9,6] m = 12 × [0,7;0,8]; [7,2;8,4] m = 12 × [0,6;0,7]. Beide modellen verdedigbaar, geen verplichte volwassen stap | stapmodel kiezen of eigen model; aantal 12; 0,3 m |

Alle weergegeven taakbanden zijn inclusief. Modelband en coherentie zijn
verschillende criteria: bijvoorbeeld 9 m kan binnen de gangband vallen terwijl
de leerling 12 × 0,65 m invult; dat vraagt bespreken van de tegenstrijdigheid.
Coherent rekenen met een referentie bewijst nog geen bruikbaarheid van die
referentie in de echte situatie. De losse test controleert ook open grenzen.

Rubric voor de docent: (1) dezelfde grootheid en bruikbare referentie; (2) betekenis
van het gekozen aantal/deel past bij de waarneming; (3) getal en eenheid zijn
consistent; (4) grootteorde is verdedigbaar; (5) uitleg verbindt referentie en
uitkomst; (6) waar gevraagd onzekerheid en alternatieve aannames benoemen.
Registreer elk onderdeel afzonderlijk als aangetoond, ontbreekt of bespreken.
Taalspelling is geen rekencriterium. Een trefwoordenlijst kan deze rubric niet
vervangen. Ook meerdere verschillende antwoorden binnen één taak zijn geldig.

Voorbeelden voor bespreking: 6 m bij twaalf eigen stappen van 0,5 m kan een
ander verdedigbaar model zijn; de machine zet dit buiten-bandantwoord naar
review. 500 l als massa van halfvol water heeft een verkeerde dimensie. 999 ml
is juist wél binnen de kanband: dat tegenvoorbeeld ontdekte een fout in de eerste
browserproef, die 999 ten onrechte voor iedere eenheid als buitenbandwaarde
gebruikte. De test is hersteld naar 999999, zonder contract of grenzen aan te
passen. De mislukte log blijft bewaard.

## Didactische opbouw en grenzen

Vijf **voorlopige proeftiers**, nog geen actieve kalibratie: vergelijken met een
gegeven bekend object; passende referentie kiezen; een deel gebruiken; referenties
combineren met eenheid; meerdere verdedigbare referentiemodellen en onzekerheid.
De huidige teksttaken leveren bewust observatiehulp (bijvoorbeeld vier glazen).
Zelf waarnemen, een onbekend referentieaantal bepalen, echte foto's/voorwerpen en
redeneringen met oppervlakte of volume vallen buiten deze eerste proef. De tiers
zijn geen leerjaren en geen 1F/2F-acceptatie. Het prototype moet met leerlingen
worden beproefd voordat ook maar één beheersingsregel wordt voorgesteld.

De oude rk.m.002-keuzevragen blijven ongewijzigd en inactief. Ze bewijzen
referentie/bandherkenning, geen eigen schatantwoord. De nieuwe proef heeft geen
import naar registry, planner, worker, corrector, opslag of beloningsontvanger.
Er is geen noodzaak aangetoond om `check.mjs` te veranderen. Een latere centrale
inpassing vereist een afzonderlijke review van dit antwoordcontract, de rubric,
nieuwe publieke velden, historische compatibiliteit en creditbeleid. Onderliggende
conversies/afronding mogen geen dubbele vaardigheidscredit krijgen.

## Toetsing en reproduceren

```sh
node --test --test-isolation=none bronnen/rekenlab/schatten-prototype/contract.test.mjs
PLAYWRIGHT_BROWSERS_PATH=/workspace/.oefenlab-browsers PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 PYTHON=python3 node bronnen/rekenlab/schatten-prototype/browser.cjs
python3 tools/controleer.py
```

De eerste opdracht bevat zeven tests en 12614 onafhankelijke grens-/SI-gevallen.
Het orakel gebruikt eigen integerankers, geen import van implementatie-eenheden of
vergelijkfuncties. Het toetst alle bandranden, equivalenten, verkeerde dimensies,
meerdere modellen, te precieze maar verdedigbare invoer, vrije tekst zonder
semantische claim, ongeldige getallen, coherentie, hints en behoud eerste antwoord.
De browseringang toetst 50 taakgevallen in Chromium én WebKit op
375/390/430/768/1280, toetsenbord, labels, eerste antwoorden, verbeteringen, hints,
verkeerde dimensie en overloop. Alleen logs met eigen exit 0 tellen als groen.
Geen fysieke telefoon, Safari-app, schermlezer of echte leerlingproef geclaimd.
Geen workflow of hostingwijziging en geen handmatige publicatie.
