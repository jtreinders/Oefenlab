# Overdracht 4H — 5 november 2026

Uitgangspunt: actuele main `732f919`; #289–#292 en #294 gelezen, review en
reproducties uit `overdracht/rekenlab-4g-review/` betrokken. Open PR's #308–#310,
#336, #337 en #345 overlappen niet met deze Rekenlab-bronwijzigingen.
Eigen branch, geen andere agentbranch gewijzigd, geen merge/publicatie.

## Werkelijk uitgevoerd

| Controle | Uitkomst |
|---|---|
| Snelle bestaande modelingang plus 4H | 189/189, 80,34 s |
| Gerichte 4H-model-/anti-patroontests | geslaagd; elk verplicht veld gemuteerd |
| Afzonderlijke volledige 4H-rekenproef | geslaagd, alle drie dimensies en grensseeds; geen volledige historische suite |
| Docentvoorbeelden `--check` | 120 voorbeelden actueel |
| Bestaande aanvalsbasis .010 | 4 × 3000 tuples; vier lekoptiesets verdwenen |
| Nieuwe blinde strategieën | acht per tier, 300 testgevallen per tier; afzonderlijk trainingsdeel |
| Bronbouw `--check` | 57 bestanden in orde |
| Browserbouw `--check` | 75 modules in orde |
| Repositorycontrole | geen fouten; bestaand aandachtspunt Meetlab mist leerhulplink |

De blinde routes moeten tegen een reële baseline worden gelezen. De empirische
verwachting per 300 antwoorden is T1 0,45; T2 0,12; T3 0,07; T4 1,57; T5 0.
De modusstrategie scoort respectievelijk 0/1/0/0/0; een trainingsantwoord trekken
1/0/0/2/0. Alle overige geteste vaste oppervlakteroutes scoren nul volledige
antwoorden. Dit toont geen gegarandeerde oppervlakteroute in de steekproef;
het bewijst geen universele afwezigheid van antwoordpatronen en geen leerling-
beheersing. De oorspronkelijke zes lekstrategieën uit #292 hadden alle 3000/3000.
De twee .001-routes en hun overige 6000 tuples worden afzonderlijk in 4I behandeld.

## Beelden en browser

Eén beperkte Chromium-controlecampagne voor uitsluitend nieuwe bronprototypes,
390/1280 px. Eerste ronde 28 gevallen: tien 4H-vormen, twee 4I-vergelijkingsvormen,
meetplan en open schatting op beide breedtes. Geen paginafouten, HTTP-fouten,
externe verzoeken of horizontale overloop. Enter-indiening, hints, eerste
antwoord, plan vóór controleberekening, versiegebonden docentnotitie en lokale
download/inleesroute gecontroleerd. Zie `browserresultaat.json`.

Bij het werkelijk bekijken van de beelden bleek de docentpreview te technisch.
Die is in B/C naar leesbare tekst omgezet. Alleen die twee gewijzigde onderdelen
zijn op beide breedtes bijgewerkt (vier gerichte gevallen, geen brede herhaling),
inclusief lokaal inlezen en feedbackweergave. Zie `browserresultaat-review.json`.
De notitie-/hulpmodellen zijn na de laatste aanpassingen gericht opnieuw getest.
Geen productie-, historische, mobiele totaal- of WebKit-matrix gedraaid.

Alle vijftien representatieve beelden zijn bekeken via drie tijdelijke
contactbladen; mobiele schaal, desktopinstrumenten en open-schattingbeelden ook
vergroot. De schaalstreepjes, pijl en drie labels blijven onderscheidbaar; velden
hebben vaste eenheid, zichtbare focus en voldoende breedte. Geen afkapping of
overloop gezien. Lange plan- en instrumentformulieren vragen op mobiel veel
verticaal scrollen: bruikbaar als bronproef, nog te vereenvoudigen voor productie.
Tekstvakken kunnen intern scrollen; dat is geen verlies van het antwoord.
Geen claim van schermlezer-, echte Safari- of fysieke apparaatacceptatie.

| Onderdeel | Mobiel | Desktop |
|---|---|---|
| Schaal aflezen | [390](beelden/schaal-aflezen-390.png) | [1280](beelden/schaal-aflezen-1280.png) |
| Afronden | [390](beelden/afronden-390.png) | [1280](beelden/afronden-1280.png) |
| Meetinterval | [390](beelden/meetinterval-390.png) | [1280](beelden/meetinterval-1280.png) |
| Foutbudget | [390](beelden/foutbudget-390.png) | [1280](beelden/foutbudget-1280.png) |

Daarnaast [verticale schaal](beelden/verticale-schaal-390.png) en één
[compact overzicht](beelden/overzicht.png) van alle zeven gebouwde onderdelen.
Instrument-/meetplanbeelden staan in 4I; open-schattingbeelden in C. Invoer in de
4H-beelden is bewust een exacte equivalente breuk uit het onafhankelijke orakel.

## Open poorten

Dit is werkende geteste bronsoftware, geen productie-integratie of onafhankelijke
docentvrijgave. De tiermatrix in LEESMIJ is de beperkte bronzelfbeoordeling.
Niet-visuele afleesroute en beoordeling met leerlingen blijven open. T5 levert
begrensde numerieke argumentatie; als vrije betoogbeoordeling vereist blijft,
is een docentroute noodzakelijk. R08 vraagt het afzonderlijk geteste G2/G3-
ontwerp uit 4I. Geen bestaande planner aangepast. Productie blijft NO-GO tot
alle inhoudelijke, toegankelijkheids-, integratie- en CI-poorten zijn gesloten.

De bestaande volledige Rekenlab-workflow kan via workflow_dispatch op een branch
lopen. Deze bronronde is geen afgeronde geïntegreerde productiekandidaat; daarom
geen volledige workflow gestart. De nieuwe modeltests zijn wel aangesloten op
de bestaande modelingang. Concept-PR-checks kunnen skipped zijn en tellen niet
als groen. Geen workflow-/publicatie-/limietwijziging.
