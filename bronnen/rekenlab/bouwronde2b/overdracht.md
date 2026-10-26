> Integratie-update 23 oktober 2026: de makers zijn aangesloten in bouwronde 2c. Zie `overdracht/rekenlab-bouwronde2c.md` voor de actuele runtime, bewijskeuzes en tests. De oorspronkelijke oplevering hieronder blijft als historie behouden.

# Overdracht Rekenlab bouwronde 2b

Werkkaart: **Ter controle — generatoren, niet geactiveerd**. 23 oktober 2026.
Branch: `codex/rekenlab-bouwronde-2b-generatoren`.
Geen merge, activering of publicatie uitgevoerd.

## Basis en samenwerking

De remote branch is via GitHub aangemaakt vanaf actuele main
`9a657f3cd755aa88227aae65c5e7f1af79d9a92c`. De lokale checkout staat op
`689fd74c8fdbc2519ff2326ec8a9a7698aabad33`; Git fetch kon de ingestelde proxy niet
bereiken. De GitHub-vergelijking van die checkout naar de vastgelegde main toont
geen wijzigingen aan Rekenlab-code, bank, bestaande Rekenlab-tests of Rekenhuis.
Wel zijn andere sitebestanden gewijzigd. Lokale algemene controles bewijzen dus
niet de volledige nieuwere main. De PR voegt uitsluitend deze eigen map toe aan
de actuele main-boom, zonder oudere bestanden terug te schrijven.

Gelezen: AGENTS.md, ontwikkelafspraken, technische 2a-voorbereiding (via GitHub),
centrale vaardighedenbank en plaatsingsprofielen, bronnen-LEESMIJ, actuele rationale
kern, corrector, publieke vraag, taalpresentatie, skills, versies, generatorfaçade,
modeltests en relevante 1b-/plus-min-overdrachten. De expliciete gebruikersopdracht
geeft implementatieakkoord binnen de drie IDs; een nieuw scopeakkoord is niet nodig.

PR #97 met de technische 2a-voorbereiding is inmiddels gemergd. De branch
`codex/rekenlab-bouwronde-2a` bestaat. Branchzoekacties op `rekenlab`, `2a` en
`decimal` en open PR's leverden geen verifieerbare Claude-2a-generatorimplementatie
op. Dit zegt niets over lokaal werk van Claude. Daarom geen Claudebestanden
gewijzigd of interfaces uit ongemergde code aangenomen. De vijf 2a-IDs g.036,
g.037, g.038, g.039 en g.042 worden hier niet geïmplementeerd.

## Bestanden en aansluiting

| Bestand | Functie |
| --- | --- |
| index.mjs | Gevalideerde generatorinterface; exports, gesloten dekkingssleutels, publieke vraag en feedbackpresentatie |
| exact.mjs | Kleine exacte adapters boven bestaande rationale kern en seedgenerator |
| rk-g-040.mjs | Vier productvarianten, vijf tiers, foutwaarden, hints en uitleg |
| rk-g-041.mjs | Exact, afronden en portiecontext, vijf tiers |
| rk-g-043.mjs | Beide omzettingsrichtingen, gelijkwaardigheid en periodieke benadering, vijf tiers |
| tests/orakel.mjs | Onafhankelijke interpretatie en berekening van de zichtbare vragen |
| tests/generatoren.test.mjs | Seedmatrix en gerichte regressies |
| LEESMIJ.md | Contract, didactische dekking, taakgebonden voorkennis en bewijsgrenzen |
| testresultaten.txt | Werkelijke uitvoer van de nieuwe testset en bestaande controles |

Er zijn geen ongemergde technische afhankelijkheden van 2a. Imports betreffen
alleen bestaande main-modules: rationale kern, seedgenerator, centrale corrector en
publieke vraag. `exact.mjs` is geen tweede generatorarchitectuur of corrector:
het voegt kleine bewerkingen/formattering toe die de huidige rationale kern niet
exporteert. Als Claude vergelijkbare helpers levert, moeten ze in de latere
integratie één gecontroleerde bron krijgen. Niet alvast een ongemergde helper
importeren of de volledige 2a-architectuur kopiëren.

Elke vraag heeft exact één primaire vaardigheid. Verwantschap van g.043 met
b.equivalent/b.simplify of met g.041 betekent geen dubbele credit. Het eenvoudigste
breukantwoord gebruikt de reeds aanwezige fraction-correctie; dit is een bewuste
uitwerking van de expliciete opdracht, geen uitbreiding van de centrale bank.
`to-decimal` meet numerieke equivalentie: een exacte breuk mag als antwoord, zodat
het eindantwoord niet bewijst dat iemand zelf de decimale notatie heeft geschreven.
Notatiebeheersing zou later een afzonderlijk expliciet besluit vereisen.

## Gezamenlijk integratievoorstel 2a + 2b

1. Beoordeel eerst beide losse generatorleveringen. Leg varianten, tiers, scope,
   hulpfuncties, antwoordvormen, privédata en taakgebonden voorkennis naast elkaar.
   Houd de bestaande IDs en deze drie nieuwe IDs gescheiden. Geen toegangspoort
   op alle genoemde voorvaardigheden; dit zijn conditionele ondersteuningsrelaties.
2. Leg vóór enige runtimewijziging een volledige 2.2.0-replaybasis en actieve saves
   vast, naast bestaande v1/v2/v21-fixtures. De historische 2a-waarschuwing is
   relevant: alleen de huidige generatorVersion ophogen verwijdert anders de
   ondersteuning voor oude 2.2.0-sessies. Eerst een bevroren 28-skill-cohort en
   expliciete 2.2-dispatch/herstel-/variantselectie ontwerpen. Deze PR kiest geen
   volgende runtimeversie; 2.3.0 uit de voorbereiding blijft een voorstel.
3. Integreer g.036 en g.042 eerst voor decimale presentatie en exacte schaalhelpers;
   daarna g.038 en de overige 2a-makers. Beoordeel bij g.037 plaatsen versus
   aflezen en bij g.042 uitvoeren versus verklaren. Bouw geen tweede getallenlijn.
4. Sluit daarna g.040 en g.041 aan via kleine adapters, vervolgens g.043. Vertaal de
   losse foutfeedback naar de centrale presentatie zonder tweede scoring. De huidige
   productietaal geeft bij nieuwe number-IDs ten onrechte 'Schrijf een heel getal'.
   De eigen publicQuestion-export repareert alleen de losse proef; echte integratie
   vereist taal-/app-aanpassingen en een passende mobiele decimale invoerroute.
5. Stel G2-coverage per vaardigheid didactisch vast. Deze export beschrijft 55
   bereikbare variant/tierstructuren, geen noodzakelijke beheersingsdrempels.
   Toets dat verschillende contexten van hetzelfde feit niet als nieuw bewijs
   tellen en dat lagere tiers, hints en verbeteringen geen zelfstandig doelbewijs
   opleveren. Behoud G1/G2/G3 en resultaatcontract 1.0.
6. Voer historische replay, herstel, gemengde sessies, herhaling, exports door de
   ongewijzigde Rekenhuis-validator, beide bouwcontroles en echte browser-/worker-
   regressies uit. Canonieke .mjs en gegenereerde browser-.js moeten gelijk zijn.
   Alleen daarna een afzonderlijk beoordeelde integratie-PR voor activering.

## Acceptatie en resterende punten

Deze ronde levert werkende, lokaal testbare makers. De nieuwe suite slaagt met **63/63 tests**; de bestaande modelsuite met
**123/123**. Algemene browserproef: **68 pagina’s** in orde in systeem-Chromium
154.0.8037.57 op 1280 en 390 px, via een tijdelijke launcher buiten de repository.
Alleen de twee bekende horizontale-overloopwaarschuwingen bij Schakelingenlab en
practicum; geen JavaScript-fouten, ontbrekende of externe bronnen gemeld. De
standaardpoging miste de Playwright-browser; systeem-Chromium bood de werkende
route. Repositorycontrole: 84 HTML-bestanden, alles in orde. Bron-/browserbouw:
10 bestanden en 26 modules in orde. De precieze tests en aantallen
staan in `testresultaten.txt`. De nieuwe matrix omvat 55 combinaties × 2.000 seeds
= **110.000 opgaven**, allemaal opnieuw gegenereerd voor determinisme. De testset
controleert de zichtbare opgaven met een onafhankelijk orakel, centrale scoring,
foutwaarden, gesloten dekking, inhoudsvariatie, exacte/afgeronde instructies,
notatie, publieke antwoordafscherming en drie hints. Daarnaast gerichte grenzen en
voorbeelden. De bestaande modelsuite controleert ook historische compatibiliteit
zonder productiecodewijziging.

Er is geen geïntegreerde 2a+2b-sessie of UI getest: deze makers worden nog nergens
in de website geladen. Automatische taalcontroles en handmatige tekstlezing zijn
geen leerlingvalidatie. Nog te beoordelen vóór activering: didactische tiers en
beheersingssets, definitief gedeeld helpercontract, runtimeversie met historische
2.2.0-ondersteuning, decimale invoer op echte iPhone/Android, schermlezer en de
hierboven beschreven integratieregressies. Geen blocker voor beoordeling van de
zelfstandige generator-PR; wel voorwaarden voor een latere activering.

De nieuwe testset wordt met het eigen bovenstaande commando uitgevoerd. De
bestaande modelverzamelaar en workflows zijn niet gewijzigd; deze standalone
suite moet in de latere integratieronde bewust aan de bestaande verzamelaar
worden toegevoegd. Er is geen nieuwe workflow geïntroduceerd.
