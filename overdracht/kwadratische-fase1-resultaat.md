# Fase 1 — onderwerpgerichte leeromgeving

Datum: 24 oktober 2026. Branch: `feat/kwadratische-fase1-onderwerpen`.
Bestaande PR: #154, blijft concept. Geen merge of publicatie.

## Gerealiseerd

Acht onderwerpknoppen: Voorkennis, Ontbinden in factoren, Kwadraat afsplitsen,
Abc-formule, Discriminant, Methode kiezen, Gemengd oefenen en Grafieken en nulpunten.
Elk onderwerp opent zijn eigen Uitleg; Oefenen toont direct een passende opgave.
Vrij proberen is overal dezelfde paraboolverkenner. Grafiek- en methodeoefeningen
staan nu onder hun onderwerp, met behoud van hun bediening en score.

Alle onderwerpen hebben een introductie, minstens twee uitgewerkte voorbeelden,
genummerde stappen met redenen, foutbespreking en de knop Oefen dit onderwerp.
De voorkennis behandelt herleiden, bordjes en merkwaardige producten; ontbinden
bevat ook de gemeenschappelijke factor en de nulproductregel. Het vierkantmodel
bij afsplitsen labelt x², twee oppervlakten 3x en het aanvulhoekje 3² = 9.
Het onderschrift onderscheidt positieve lengtes in het model van de algebraïsche
identiteit, die ook voor negatieve x geldt. Geen boekverwijzingen in de interface.

De zeven bestaande generatoren, exacte parser en scoreregels zijn behouden.
Voorkennis en ontbinden hebben een beperkte keuze tussen hun eigen oefenvarianten.
Gemengd oefenen kiest uit de zeven generatoren zonder de methode vooraf te noemen.
Discriminant heeft een nieuwe basisoefening: D berekenen en 0/1/2 oplossingen kiezen,
met negatieve a en alle tekens van D. Hints en Opnieuw tellen als hulp; ongeldige
invoer telt niet als beoordeling. De bestaande vergelijkingenscore bevat ook deze
basisoefeningen; geen nieuwe opslagindeling of claim van vaardigheidsbeheersing.

Per onderwerp én oefenvariant blijven de opgave, antwoorden, nuloplossingenkeuze,
feedback, invoermarkeringen, hints en eenmalige scoreregistratie in het paginageheugen
bewaard. Totalen blijven globaal en gebruiken de bestaande localStorage-sleutels.
Grafiek, methodekeuze en vrije invoer houden hun bestaande DOM-toestand.
Na herladen blijven scoretotalen behouden; onafgemaakte opgaven worden niet hersteld.

## Bestanden

- `site/wiskunde/kwadratische-vergelijkingen/index.html`: onderwerpkeuze,
  werkvormnavigatie, toestand per oefenvariant, gemengde reeks en discriminantbediening.
- `site/wiskunde/kwadratische-vergelijkingen/uitleg.js`: onderwerpgerichte uitleg en SVG.
- `bronnen/kwadratische-vergelijkingen/onderwerpen-browser.js`: nieuwe regressiecontrole.
- `bronnen/kwadratische-vergelijkingen/browser.py`: bestaande assertions behouden,
  navigatie aangepast, alle onderwerpen op vier breedtes, screenshots toegevoegd.
- TESTPLAN, leerdoelendekking en deze overdracht: actuele scope en bewijs.

## Testbewijs

Alle drie Node-suites slagen (7/7, 3/3, 2/2). De gerichte Chromiumrun slaagt op
390, 768, 1280 en 1920 px, inclusief alle acht onderwerpen × drie werkvormen,
7.000 echte DOM-beoordelingen en 14.018 parseraanroepen. Geen overloop, JS-fouten,
externe verzoeken of 404 in het lab. Repositorycontrole: 97 HTML-bestanden in orde.
Volledige repository-browsertest: exitcode 0, 81 pagina's in orde; alleen de twee
bekende overloopwaarschuwingen in Schakelingenlab (615 px) en practicum (567 px)
op 390 px. Deze bestanden zijn niet aangepast. Mobiele oefeninterface/vierkantmodel
en desktopuitleg/-oefening visueel bekeken.

Zie `kwadratische-fase1-testresultaten.txt` voor de uitvoer en het actuele TESTPLAN
voor reproductie. Screenshots staan blijvend in
[screenshots/kwadratische-fase1](screenshots/kwadratische-fase1/).

## Nog te doen in fase 2 en daarna

- Vergelijkingsgeneratoren met breukcoëfficiënten, irrationale wortels en D < 0;
  de bestaande zeven generatoren leveren nog gehele reële oplossingen.
  De exacte antwoordcontrole ondersteunt meer vormen en wordt met vaste fixtures getest.
- Invoer en afzonderlijke beoordeling van algebraïsche tussenstappen; zelfstandig
  a, b en c invullen; uitgebreidere discriminantoefeningen en gerichte foutdiagnose.
- Gemengde reeksen met alle oplossingsgevallen en andere verschijningsvormen,
  volledige oefeningen in verschil van kwadraten en volledig kwadraat,
  zelfstandige methodekeuze combineren met het oplossen van de vergelijking.
- Contextopgaven, eenheden en domeinrestricties; exacte versus voorgeschreven afronding.
- Voortgang per vaardigheid en hervatten van onafgemaakte opgaven na herladen.
- Echte iPhone/Safari, schermlezer, volledige contrast-/WCAG-audit en lesproef.

Deze fase levert de navigatie en uitleg met werkende basisoefeningen, geen volledige
leerdoeldekking. Didactische acceptatie door de eigenaar blijft nodig; PR blijft concept.
