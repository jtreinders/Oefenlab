# Rekenlab — taal, antwoordvormen en didactische duidelijkheid

Werkkaart: **Ter controle**. Afzonderlijke branch
`fix/rekenlab-taal-antwoordvormen`; niet automatisch mergen of publiceren.

## Uitgangspunt en scope

AGENTS.md, ONTWIKKELAFSPRAKEN.md, de actuele code, LEESMIJ en de overdracht van
PR #77 zijn gelezen. Deze expliciete opdracht autoriseert de beschreven
Rekenlab-wijzigingen, waaronder de eerder alleen voorgestelde twee invoervelden.
PR #77 was al gemergd; bij beide GitHub-controles stond geen andere PR voor de
feedbackarchitectuur open. Gestart op main `bf43fdd`, bij hervatten bijgewerkt
naar main `bc861e8`. De aanvullende main-wijzigingen aan Rekenhuis zijn alleen
als basis meegenomen; deze PR verandert geen bestanden van Rekenhuis of andere apps.

## Leerlinggedrag

Bij delen met rest staan voortaan twee velden:

- Aantal volle groepjes.
- Aantal dat overblijft (rest).

De opgave vraagt bijvoorbeeld: “5 : 2 = ? Hoeveel volle groepjes van 2 kun je
maken? Hoeveel blijft er over?” De instructie legt uit dat beide velden hele
getallen vragen en dat de rest ook 0 kan zijn. De velden gebruiken op een
telefoon het numerieke toetsenbord. Komma's, breuken en mintekens worden bij
plakken wel doorgestuurd naar de corrector, zodat de leerling gerichte uitleg
krijgt in plaats van een onduidelijke browsermelding.

De app maakt zelf de bestaande tekstnotatie, zoals `2 rest 1`. Als alleen het
groepsaantal is ingevuld, gaat bijvoorbeeld `2 rest` naar de corrector. Een lege rest
wordt nooit automatisch 0. Beide onderdelen worden onafhankelijk in dezelfde
corrector beoordeeld; een verbetering verandert het eerste resultaat niet.

| Opgave en invoer | Gedrag |
|---|---|
| 10 : 5, groepjes 2, rest leeg | Groepjes goed; rest ontbreekt. Er blijft niets over: vul bij rest 0 in. Eerste antwoord blijft onjuist geregistreerd. |
| 10 : 5, 2 en 0 | Goed. |
| 5 : 2, 2 en 1 | Goed. |
| 5 : 2, 2 en 0,5 | Groepjes goed. Uitleg dat delen met rest hele overblijvende dingen telt; een decimale uitkomst is een andere antwoordvorm. Trek de volle groepjes af; het juiste antwoord wordt niet voorgezegd. |
| Rest negatief of minstens zo groot als deler | Uitleg over het geldige restbereik en de volgende rekenstap. |
| Alleen juiste rest | Rest klopt; groepsaantal moet worden ingevuld of verbeterd. |

Vooraf staat bij iedere opgave een antwoordvorm: heel getal, teken/keuze,
breuk, reeks, tabel, punten of grafiek. Komma's worden gebruikt in getoonde
formules, coördinaten, assen en tabellen; interne exacte rekenwaarden blijven
ongewijzigd. Teller/noemer en interval worden uitgelegd; onduidelijke woorden
als “ontbind”, “exact delen” en “verschil met teken” worden verduidelijkt.

## Architectuur en behoud

- `language.mjs` past uitsluitend leerlingtekst en instructies aan. De bestaande
  generatoren blijven bit voor bit reproduceerbaar. `publicQuestion()` verwijdert
  antwoord en foutpatronen en voegt de leerlingtekst toe. Ook oude actieve sessies
  krijgen de begrijpelijke tekst, zonder nieuwe identiteit of andere getallen.
- `app.mjs` toont de twee velden en stelt de invoer samen. Reset, touch, Tab en
  Enter blijven werken. Nederlandse decimale weergave betreft alleen tekst;
  getalinterpretatie blijft bij de bestaande parser.
- `check.mjs` blijft de enige antwoordcontrole. `components.groups` en
  `components.rest` beschrijven de afzonderlijke onderdelen. De bestaande
  geldigheids- en scoreregels blijven: gehele groepen, gehele rest,
  `0 ≤ rest < deler`, en beide waarden correct. De al bestaande diagnostische
  codes blijven behouden; er zijn geen nieuwe adaptieve foutcodes toegevoegd.
- `worker.mjs` toont begrijpelijker hints. Bij een actieve opgave blijft hulp
  eerst via de bestaande sessieroute geregistreerd. Na een antwoord komt de
  gerichte hint uit de diagnose van de laatst ingediende invoer.
- `session.mjs`, `adaptive.mjs`, G1/G2/G3, opslag, generatorversies, vaardigheden,
  getallen, inhoudskenmerken en resultaatcontract 1.0 zijn niet gewijzigd.
  De eerste beoordeling blijft bepalend; een verbetering levert geen extra
  beheersingsbewijs of eerste-beheersingsfeit op.
- De `.js`-distributie is opnieuw gebouwd voor de bestaande statische hosting.

## Taal en inhoud apart beoordeeld

Zie [taalcontrole.md](taalcontrole.md) voor de beoordeling van alle 28 vaardigheden
en [taalsteekproef.json](taalsteekproef.json) voor voorbeelden, structuren en
antwoordvormen uit 11.800 opgaven. Enkelvoud/meervoud is grammaticaal hersteld,
zoals `1 kind krijgt 1 sticker`. Didactische presentatie is apart gemarkeerd:
twee velden, nulrest, decimale rest, antwoordvormen en begripsuitleg.

Delen met rest en exact delen bestaan; een aparte generator voor delen met een
decimale of breukuitkomst bestaat niet. De breukenmodule bevat andere
breukvaardigheden. Decimalen komen vooral bij tabellen/grafieken voor. De extra
uitleg vergelijkt de vormen, zonder een nieuwe vaardigheid beschikbaar te maken.
De taalcontrole bevat afzonderlijke vervolgvoorstellen voor zulke generatoren,
rijkere tabelcontexten en een leerlingproef. Geen daarvan is stilzwijgend ingevoerd.

## Testen en beperkingen

Resultaten staan in [testresultaten](testresultaten/); de browserbeelden staan in
[beelden](beelden/). De laatste controle betreft de definitieve bron en browserdistributie.

- Modelverzameltest: 122 tests, inclusief de bestaande G1-, G2-, G3-, versie-
  en resultaatcontractregressies. Nieuwe taal-/vormmatrix: 11.800 opgaven over
  alle 28 vaardigheden, vijf tiers en alle varianten. Onafhankelijk BigInt-orakel
  voor restopgaven. Grammaticale templates met 1, 2 en 7/11/21 kinderen/voorwerpen.
- Bestaande volledige browserregressie: 407 vaardigheid/niveau/variant/scherm-
  combinaties en 60 aanvullende leesproeven; echte UI en worker.
- Bestaande mobiele regressie: Chromium en WebKit, 375/390/430/1280 px,
  tien eerste antwoorden, hervatten, export, tabs, touch, geblokkeerde/beschadigde
  opslag en de productie-MIME-regressie.
- Nieuwe browserproef: 36 invoerproeven, Chromium en WebKit op 390/1280 px,
  twee labels, numeriek inputmode, Tab/Enter, touch, nulrest, decimale rest,
  correct verbeteren zonder extra bewijs en geen horizontale overloop.
- Aanvullende feedbackproef: de zeven bestaande antwoordcategorieën en zeven
  moduleproeven op mobiel/desktop, aangepast aan de nieuwe velden.
- Bron-/distributiecontrole, `tools/controleer.py` en de algemene
  `tools/browsertest.py` zijn uitgevoerd. Algemene browsercontrole: 63 pagina’s in orde; alleen de twee bekende
  waarschuwingen over mobiele overloop in Schakelingenlab. Rekenlab heeft
  geen horizontale overloop.

Lokaal is Playwright 1.58.2 gebruikt voor Debian 13. Ontbrekende WebKit-libraries
zijn alleen in de testwerkruimte uitgepakt; de gedownloade launcher behoudt het
lokale bibliotheekpad. De systeemcachecontrole is daarvoor overgeslagen;
de browsers zelf zijn daadwerkelijk gestart en alle assertions uitgevoerd.
Geen systeempakketten, productiehosting of andere apps zijn aangepast.
De bestaande CI gebruikt haar eigen Playwright- en browserinstallatie; de nieuwe
browserproef is toegevoegd aan uitsluitend de Rekenlab-workflow.

Geen fysieke iPhone, schermlezer of leerlingproef uitgevoerd. WebKit met mobiele
viewport is een technische benadering, geen bewijs van begrijpelijkheid bij leerlingen.

## Herhalen

```sh
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
node bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenlab/taalcontrole.mjs
# Met Playwright en Chromium/WebKit geïnstalleerd:
node bronnen/rekenlab/tests/browser.cjs
node bronnen/rekenlab/tests/browser-mobile.cjs
node bronnen/rekenlab/tests/browser-language.cjs
python3 bronnen/rekenlab/tests/browser-feedback.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

## Aanvullende controle na gelijktijdige PR #81 — 23 oktober 2026

PR #81 is tijdens deze opdracht door een andere werksessie aan main toegevoegd
(`ae9273e`). Bij aanvang stond main op `bc861e8` en waren er geen open PR’s.
De onafhankelijke uitwerking is vergeleken met #81; de taalcorrecties,
antwoordvormen, twee restvelden en diagnose uit #81 blijven leidend. De aparte
vervolg-PR bevat uitsluitend de resterende verbeteringen hieronder. Deze sessie
heeft niets gemerged of gepubliceerd.

- `app.mjs`: gedeeltelijke invoer in beide restvelden overleeft herladen van
  dezelfde onbeantwoorde opgave. Dit concept staat onder een aparte lokale
  sleutel, gekoppeld aan de opgave-ID. Ongeldige of geblokkeerde conceptopslag
  verhindert oefenen niet; de bestaande voortgang en contract 1.0 blijven intact.
  Opnieuw wist beide conceptvelden. Een volgende opgave neemt ze niet over.
- Enter in “Aantal volle groepjes” verplaatst de focus naar Rest zonder een
  eerste antwoord te registreren. Enter in Rest controleert zoals voorheen.
  `enterkeyhint` geeft mobiele toetsenborden de bedoeling “next” en “done”.
  De labels, instructies en bestaande Controleer/Hint/Volgende-routes blijven staan.
- `check.mjs`: ook bij een verkeerd groepsaantal is een ontbrekende rest
  onvolledige invoer (`incomplete`). De leerling krijgt eerst de vraag de rest
  in te vullen. Scorebooleans, onderdelen, kandidaten en eerste registratie
  blijven hetzelfde. De bestaande hints bij een juist groepsaantal blijven staan.
- Regressies: drie onvolledige invoervormen met verkeerd groepsaantal; de
  bestaande antwoordvormbrowserproef controleert nu ook concept herstellen,
  ongeldige concepttekst, wissen, Enter/focus, geen voortgang door alleen Enter
  in het eerste veld en lege velden bij de volgende opgave. Deze proef draait
  via de bestaande Rekenlab-workflow, nu op 375/390/430/1280 px.

De systematische taalcontrole en didactische vervolgvoorstellen hierboven en in
[taalcontrole.md](taalcontrole.md) blijven van toepassing. Geen nieuwe generator,
vaardigheid, beheersingsregel of wijziging aan Rekenhuis/andere apps.

Controle van de aanvulling op `ae9273e`: **123 modeltests geslaagd**; de bestaande
taalcontrole bevestigt **11.800 opgaven en 28 vaardigheden**. De uitgebreide
antwoordvormbrowserproef slaagt met **80 invoerproeven in Chromium en WebKit op
375/390/430/1280 px**, plus de extra controles van conceptinvoer, focus en wissen.
De bestaande volledige mobiele proef slaagt opnieuw in beide engines op deze
vier breedtes. De gerichte browserregressie (`REKENLAB_QUICK=1`) slaagt met de
60 leesproeven en de G1/G2/G3-, opslag-, export- en herstelroutes; de volledige
407-combinatiematrix is voor deze beperkte aanvulling niet opnieuw gedraaid.
Bron-/browserbouwcontrole en repositorycontrole zijn foutloos. Testuitvoer:
`testresultaten/aanvulling-*.txt`. De algemene sitebrowsercontrole gaf eerder
63 pagina’s in orde en alleen de twee bekende Schakelingenlab-waarschuwingen.
Geen fysieke iPhone, schermlezer of leerlingproef; de beperking blijft gelden.
