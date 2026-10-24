# Fase 2A — gecontroleerde tussenstappen

Datum: 24 oktober 2026. Branch: `feat/kwadratische-fase2a-tussenstappen`.
Basis: `feat/kwadratische-fase1-onderwerpen`, commit `b2fdf6d`.
De nieuwe PR richt zich op die fase-1-branch en blijft Draft. Geen merge of deployment.

## Gerealiseerde leerlingroute

Binnen Ontbinden in factoren, Kwadraat afsplitsen en Abc-formule opent Oefenen
standaard de aanpak **Stap voor stap**. De aanpak **Eindantwoord oefenen** bewaart
de bestaande oefeningen, varianten, parser en scoreregels. De acht onderwerpen,
Uitleg en gezamenlijke Vrij proberen blijven behouden. Grafieken en methodekeuze
zijn ongewijzigd beschikbaar.

- **Ontbinden:** twee lineaire factoren bepalen, twee nulvergelijkingen via de
  nulproductregel opschrijven, vervolgens alle verschillende oplossingen geven.
  De beginopgave toont de uitgeschreven veelterm; de factoren worden niet vooraf gegeven.
- **Kwadraat afsplitsen:** herleiden naar x² + (b/a)x = −c/a, h = b/(2a) bepalen,
  het bordje en rechterlid van (x + h)² = h² − c/a invoeren, de twee lineaire
  wortelvergelijkingen opschrijven en x vrijmaken. Een halve coëfficiënt en
  een kwadraatwaarde mogen breuken zijn.
- **Abc-formule:** a, b en c inclusief tekens identificeren, D berekenen,
  −b, D en 2a zelf in de formule invullen, en de oplossingen exact bepalen.
  De invulvelden vragen expliciet om die benoemde onderdelen; een willekeurige
  herschreven totale formule wordt niet als tekst geanalyseerd.

Elke stap krijgt een eigen controle en feedback. Een juiste stap wordt vastgezet;
de leerling gaat met Volgende stap verder. Eerdere goedgekeurde antwoorden blijven
in het overzicht staan. De volgende stap kan niet voortijdig worden beoordeeld.
Opnieuw begint dezelfde reeks opnieuw, met behoud van de hulphistorie en eenmalige
score. Volgende opgave begint een nieuwe reeks.

## Wiskundige equivalentie en grenzen

`tussenstappen.js` bevat zuivere reken- en toestandslogica. De nieuwe algebraïsche
parser gebruikt exacte gereduceerde breuken en veeltermen tot graad twee, zonder
eval of externe bibliotheken. De bestaande exacte parser blijft ongewijzigd.

Geaccepteerd zijn onder meer:

- Verwisselde factoren, extra haakjes en verdeelde getalfactoren, zoals
  `2(x-2)` en `(x+3)/2` voor x² + x − 6.
- Equivalent geschreven lineaire nul-/wortelvergelijkingen, ook met andere
  schaal of verwisselde kanten: `2x+6=0`, `x=-3` en `-3=x`.
- `x*x`, `x²` en `x^2`, en `3+x` of `-(x+3)` als bordje wanneer het kwadraat klopt.
- Exacte equivalente berekeningen bij coëfficiënten en getallen: `6/4`,
  `6²-4*(-2)*(-4)`, met `*`, `·` of `×`. Eindantwoorden worden als exacte
  oplossingensets vergeleken, onafhankelijk van volgorde.

Niet ondersteund: variabele noemers, willekeurige functies, machten anders dan 2,
decimale invoer en algemene algebra met irrationale coëfficiënten. Gebruik breuken.
Voor exacte wortels gelden de grenzen van `exact.js` (bijvoorbeeld geen wortel in
het grondtal van een breuk of in de noemer). Deze beperkingen geven invoerfeedback;
er wordt geen code uit leerlinginvoer uitgevoerd. Numerieke nabijheid is geen
bewijs van algebraïsche gelijkheid.

De herleidstap vraagt specifiek om coëfficiënt 1 bij x² en de constante aan de
andere kant. Een nog niet genormaliseerde vergelijking kan equivalent zijn aan de
beginopgave, maar voltooit die gevraagde stap nog niet. De feedback legt dat uit.

## Hints, fouten en score

Elke stap heeft vier oplopende hints: denkrichting, een opgavegebonden tussenstap,
uitleg waarom de bewerking werkt en uiteindelijk het antwoord. De hintstand blijft
per stap behouden. Feedback benoemt onder andere een verkeerde coëfficiënt,
vergeten halveren, optellen in plaats van aftrekken van 4ac, de ontbrekende
minmogelijkheid, een verkeerde noemer en een onjuist aangevuld kwadraat.
Dit is gerichte basisdiagnose per stap; uitgebreidere adaptiviteit volgt in 2B.

Eén volledige reeks is één opgave, niet één punt per tussenstap:

- Beoordeeld wordt eenmaal geteld bij de eerste syntactisch geldige controle.
- Zelfstandig goed volgt pas nadat alle stappen correct zijn zonder hint of
  wiskundige fout, ook als een fout pas in een latere stap wordt gemaakt.
- Goed met hulp volgt na een hint, wiskundige fout of Opnieuw.
- Ongeldige syntaxis en lege invoer worden conform fase 1 niet als wiskundige
  beoordeling geteld. Ze krijgen invoerfeedback en focus op het foutieve veld.
- Herhaalde controle, navigatie en herhalen van een afgeronde reeks tellen niet dubbel.

De totalen gebruiken de bestaande `kwadratische_voortgang`-opslag; geen migratie of
nieuw leerlingprofiel. De aparte toestand per stappenreeks wijzigt de hulp-/doneflags
van een bestaande eindantwoordopgave niet. Wisselen tussen onderwerp, werkvorm en
beide oefenaanpakken bewaart invoer, huidige stap, goedgekeurde stappen, feedback,
hints en scores. Herladen bewaart totalen, geen onafgemaakte opgave (bestaande grens).

## Testbewijs

Reproductie staat in `bronnen/kwadratische-vergelijkingen/TESTPLAN.md`.
Ruwe resultaten: [fase2a-testresultaten](kwadratische-fase2a-testresultaten.txt).

- Nieuwe Node-suite: 8/8, inclusief 1.500 reproduceerbare opgaven door alle stappen,
  foutieve stappen, exacte equivalenties, diagnose, hintniveaus, syntaxgrenzen en
  eenmalige score. Vaste gevallen toetsen negatieve a, nulwortel, dubbele wortel,
  D = 0, D < 0, een breukhelft en exacte irrationale abc-antwoorden.
- De drie bestaande app-Node-suites slagen opnieuw (7/7, 3/3, 2/2). De losse
  bronregressies voor exacte antwoordcontrole, methodekeuze en grafieken slagen ook.
- Chromium test de nieuwe reeks naast de bestaande regressies op 390, 768, 1280
  en 1920 px. Per breedte 24 controles op stappen (zelfstandig en met hulp), plus
  herhalen na afronding, behoud bij wissels en de vier hintniveaus. Echte Enter-
  en spatiebediening en focus op de volgende stap worden gecontroleerd.
- De bestaande 7.000-opgavenmassatest is werkelijk uitgevoerd en geslaagd:
  14.018 parseraanroepen, score `[7016, 7004, 12]`. De oude
  eindantwoordregressies kiezen nu expliciet Eindantwoord oefenen; geen relevante
  assertions verwijderd. De nieuwe tussenstappen krijgen afzonderlijke tests.
- De fase-1-zichtbaarheids-, grafiek-, methode-, opslag-, score- en netwerkcontroles
  blijven actief en slagen. Geen horizontale overloop, consolefouten, externe
  verzoeken of 404 op alle vier breedtes. Geen wijzigingen aan tools of workflows.
- Repositorycontrole: 97 HTML-bestanden, alles in orde. Volledige repository-
  browsertest: exitcode 0, 81 pagina’s in orde. Alleen de twee bekende overloop-
  waarschuwingen buiten dit lab: Schakelingenlab (615 px) en practicum (567 px)
  op 390 px. Deze bestanden zijn niet aangepast.

Screenshots: [mobiel en desktop](screenshots/kwadratische-fase2a/LEESMIJ.md).
Mobiel kwadraat afsplitsen en desktop ontbinden visueel bekeken.

## Fase 2B en open beoordeling

De generatoren zijn behouden. De drie nieuwe reeksen gebruiken dezelfde gehele
oplossingen als voorheen. Fase 2B moet de automatische oefenbanken uitbreiden met:

- Irrationale wortels, breukcoëfficiënten, alle oplossingsgevallen en meer
  verschijningsvormen, waaronder eerst herleiden van beide kanten.
- Kwadraat afsplitsen met irrationale wortelvergelijkingen (de nieuwe basisparser
  voor lineaire tussenvergelijkingen verwerkt nu rationale coëfficiënten).
- Uitgebreidere ontbindvarianten, waaronder gemeenschappelijke factoren als eigen
  gecontroleerde tussenstap. De bestaande eindantwoordvariant blijft bereikbaar.
- Verdere adaptieve hints op basis van foutpatronen, methodekeuze combineren met
  oplossen, gemengde reeksen en voortgang per deelvaardigheid.
- Contexten, domeinrestricties, voorgeschreven afronding en hervatten na herladen.

De rekenkern kan al vaste D = 0/D < 0-gevallen afhandelen bij afsplitsen en abc;
het ontbreken daarvan in de huidige generatoren wordt daardoor niet verborgen.
Volledige leerdoeldekking wordt niet geclaimd. De bronbeperking voor de oorspronkelijke
boekscan uit de fase-1-overdracht blijft gelden. Echte Safari/iPhone, schermlezer,
volledige WCAG-audit en een lesproef staan open. De eigenaar beoordeelt de didactiek;
Draft betekent geen acceptatie of toestemming voor merge/publicatie.
