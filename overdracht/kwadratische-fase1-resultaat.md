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

## Correctieronde PR #154 — 24 oktober 2026

### Herstel discriminant

`#opgave` stond binnen `#oplossingen-invoer`. Dat hele gedeelte wordt bij
Discriminant verborgen. De eerdere test keek alleen of de tekst gevuld was en
miste daardoor de onzichtbare vergelijking. De vergelijking staat nu direct in de
oefenkaart, buiten beide antwoordgedeelten. Ze is zichtbaar bij alle onderwerpen.

De nieuwe Playwrightcontrole is eerst op de oude app uitgevoerd en faalde terecht
op `to_be_visible`: de vergelijking was `hidden`. Op de herstelde app controleert
zij op 390, 768, 1280 en 1920 px daadwerkelijk zichtbare afmetingen en plaatsing
in het venster na scrollen. Dit gebeurt bij openen, Volgende, werkvormwissel en
onderwerpwissel. De test berekent D uit de zichtbare vergelijkingstekst en voert
het antwoord via de echte invoervelden in. Dit voorkomt dat een interne opgave
wordt goedgekeurd terwijl de leerling haar niet kan zien.

### Inhoudelijke controle van de acht onderwerpen

Alle twintig uitgewerkte voorbeelden, de genummerde bewerkingen, foutbesprekingen
en het vierkantmodel zijn algebraïsch nagerekend. De uitkomsten zijn correct.
De controle gebruikt de actuele leerdoelenmatrix en het vervolgontwerp als
inhoudelijke basis voor de daar vastgelegde hoofdstuk-4-vaardigheden.

| Onderwerp | Nagekeken voorbeelden en controle |
| --- | --- |
| Voorkennis | Herleiden geeft x = 0 of −3, beide voldoen aan de beginvergelijking. Bordjes geeft x = 1 of 5. Verschil van kwadraten geeft ±3; het aanvullende volledige kwadraat geeft één oplossing 2. De foutcorrectie bevat terecht de middenterm −6x. |
| Ontbinden | Som/product 1/−6 geeft factoren (x + 3)(x − 2), wortels −3 en 2. Factor 3x geeft 0 en 4. Niet delen door x en alleen de nulproductregel bij een nulproduct zijn correct. |
| Kwadraat afsplitsen | Aanvullen met 9 geeft (x + 3)² = 4 en wortels −1/−5. Aanvullen met 1 geeft −1 ± √2; een negatief rechterlid geeft geen reële oplossingen. Halve coëfficiënt, dezelfde toevoeging aan beide kanten en beide wortelmogelijkheden zijn correct. |
| Abc-formule | 2x² − 6x + 4 geeft D = 4 en x = 1 of 2. Eerst herleiden van x² = 2x + 1 geeft D = 8 en 1 ± √2. Tekens, wortelvereenvoudiging en volledige noemer 2a kloppen. |
| Discriminant | D = 0, −4 en 8 geven respectievelijk één, nul en twee reële oplossingen. Toegevoegd: a ≠ 0. Verduidelijkt: de grafiek y = (x − 3)² raakt de x-as; een vergelijking zelf raakt geen as. |
| Methode kiezen | Worteltrekken bij x² = 49 geeft ±7. Factor x bij x² − 5x geeft 0/5. Afsplitsen bij x² + 2x − 1 geeft −1 ± √2; abc is ook geldig. De introductie noemt nu expliciet een los kwadraat gelijk aan een getal. |
| Gemengd | (x − 2)² = 9 geeft −1/5. Herleiden naar x² + 4x − 12 geeft −6/2; substitutie in beide beginvergelijkingen klopt. |
| Grafieken | Nulpunten van x² − x − 6 zijn (−2, 0)/(3, 0), D = 25. Snijpunten van y = x² met y = 4 zijn (−2, 4)/(2, 4); met y = 0 één, met y = −1 geen. Nulpunt en bijbehorende x-waarde duidelijker onderscheiden. |

Het vierkantmodel heeft zijden x en 3, oppervlakten x², 3x, 3x en 9 en totale
zijde x + 3. Het onderschrift legt nu expliciet uit dat de tekening positieve
lengtes gebruikt en dat uitwerken van (x + 3)(x + 3) de identiteit voor alle reële
x controleert. De negatieve oplossingen van het voorbeeld zijn geen lengtes.

**Bronbeperking:** de oorspronkelijke boekscan van hoofdstuk 4 staat niet in de
repository of de beschikbare werkmap/bijlagen. Er is om een bronlocatie gevraagd.
Een rechtstreekse vergelijking met de boekpagina's is daarom nog niet uitgevoerd;
dit rapport claimt die controle niet. De verwijzing naar p. 114–143 in de
leerdoelenmatrix is de beschikbare indirecte bron. Deze controle blijft expliciet
open voor inhoudelijke acceptatie door de eigenaar en wordt niet stilzwijgend
naar fase 2 doorgeschoven.

### Behoud bij wisselen

`behoud-browser.js` controleert negen oefensituaties (de zeven bestaande varianten,
gemengd en discriminant), telkens met twee hints en gedeeltelijke invoer. Per
schermbreedte worden 72 terugkeerbezoeken tussen onderwerpen gecontroleerd.
Werkvormwissels en beide richtingen van variantwissels bewaren opgave, invoer,
feedback, hintstand, hulphistorie en scoretotalen exact. Ook grafiekkeuze, slider,
grafiekhint en methodekeuze blijven behouden. De bestaande tests voor foutmarkering,
nuloplossingenkeuze en geen dubbele score na terugkeer blijven actief.
In deze controles is geen aanvullende fout in toestandbehoud gevonden.

### Nieuw testbewijs na de correctie

- Node: 7/7 rekencontroles, 3/3 exacte integratiecontroles en 2/2 eindcontroles geslaagd.
- Chromium: zichtbaarheid en beantwoording van de discriminant via de zichtbare
  tekst op vier routes × vier breedtes; alle geslaagd.
- Behoud: negen oefensituaties en 72 onderwerp-terugkeerbezoeken per breedte
  (288 totaal), plus variant-/werkvormwissels, grafiektoestand en methodekeuze.
- Bestaande massatest werkelijk uitgevoerd: 7.000 opgaven, 14.018 parseraanroepen,
  score `[7016, 7004, 12]`. Bestaande controles op exacte invoer, nul oplossingen,
  hints, herkansen, dubbele scores, toetsenbord, opslag en geblokkeerde opslag slagen.
- Geen horizontale overloop, consolefouten, externe verzoeken of 404 in het lab op
  390, 768, 1280 en 1920 px. Repositorycontrole: 97 HTML-bestanden, alles in orde.
- Volledige repository-browsertest: exitcode 0, 81 pagina's in orde. Alleen de twee
  bekende overloopwaarschuwingen buiten dit lab: Schakelingenlab (615 px) en
  practicum (567 px) op 390 px. Geen wijzigingen aan deze bestanden.
- Screenshots van uitleg, oefenen en model opnieuw gemaakt. Twee nieuwe beelden
  tonen de zichtbare discriminantoefening op 390 en 1280 px; beide visueel bekeken,
  evenals het aangepaste modelonderschrift op telefoon.

Ruwe uitvoer en de aanvankelijk falende regressietest:
[correctie-testresultaten](kwadratische-fase1-correctie-testresultaten.txt).

### Vervolg en acceptatie

De zichtbaarheidscorrectie en wiskundige verduidelijkingen zijn klaar voor
inhoudelijke beoordeling. Technische vrijgave is geen volledige didactische
acceptatie; de directe boekvergelijking hierboven en beoordeling door de eigenaar
staan nog open. PR #154 blijft Draft; geen merge of deployment.

Fase 2 richt zich expliciet op **tussenstapcontrole**, **uitgebreidere generatoren**
(breukcoëfficiënten, irrationale wortels, alle oplossingsgevallen) en **adaptieve
hints** die aansluiten op de gemaakte fout. Ook de hierboven genoemde rijkere
merkwaardig-product-/gemengde oefeningen, methodekeuze plus oplossen,
context/domein/afronding en voortgang per vaardigheid blijven vervolgwerk.
