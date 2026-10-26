# Toetslab — vlakke figuren, fase 2

20 oktober 2026. **Status: ter controle.** De eigenaar gaf na het fase-1-rapport
expliciet akkoord voor fase 2 (‘Ga verder met fase 2’). Deze fase is uitgevoerd
op `codex/toetslab-vlakke-figuren`, vanaf GitHub-main
`b4b9ed6dbc46f68e154ccaa0bf7fb9a503c3048e`. Daarin zijn de recente
krachtenopgaven (PR #31) en de fase-1-analyse (PR #32) aanwezig.

Bij de eindcontrole is GitHub-main `3910102` (inclusief PR #35) vergeleken met
de fasebasis. De zes toegevoegde commits wijzigen geen Toetslab-bestanden of
meetkundebronnen. Hun wijzigingen aan andere apps en de beeldcatalogus worden
niet overschreven; de PR bevat uitsluitend de hieronder genoemde Toetslab-scope.

Er is geen releaseakkoord gegeven: de PR wordt niet automatisch samengevoegd en
de website wordt niet gepubliceerd. Fase 3 (vergelijkingen) en fase 4 (krachten)
wachten op afzonderlijk expliciet scopeakkoord.

## Wat de leerling erbij krijgt

De bestaande Toetslab-app bevat nu de bank **Vlakke figuren**, niveau TL, leerjaar
2–4. De bestaande oefen-/toetsmodus, punten, zelfbeoordeling, resultaten,
geschiedenis en gerichte oefentoetsen worden hergebruikt.

| Onderdeel | Families | Inhoud |
|---|---:|---|
| Namen/eigenschappen | 6 | Driehoeken/vierhoeken, meest specifieke naam, vierkant, parallellogram, evenwijdigheid en rechte-hoekteken |
| Hoeken/symmetrie | 8 | Hoekensommen, gelijkbenige driehoek, parallellogram, buitenhoek, evenwijdige lijnen, symmetrieassen en inzichtvraag |
| Omtrek/oppervlakte | 8 | Rechthoek, driehoek, parallellogram, trapezium, vlieger en cirkel |
| Samengestelde figuren | 5 | L-vorm, gevel met dak, lijst met opening; verschil tussen omtrek en oppervlakte |
| Ontbrekende maten | 5 | Lengte uit omtrek, hoogte uit oppervlakte, driehoeksbasis, L-vorm en schoolpleincontext |
| Schaal/vergroting | 4 | Schaal 1:n, lengtefactor, omtrekfactor k en oppervlaktefactor k² |

Samen **36 families**: R 8, T1 16, T2 8 en I 4. Iedere template heeft niveau,
leerjaren, moeilijkheid 1–3, leerdoel, punten en expliciet antwoordmodel. De
moeilijkste samengestelde en schaalvragen staan bij leerjaar 3–4. Klas 2 krijgt
31 families; klas 3 en 4 alle 36. Dit is de in deze fase gekozen afbakening,
geen aanpassing van de bestaande oefenleerpaden.

De tekeningen zijn lokaal gegenereerde SVG met letters, maten waar passend en
tekstalternatieven. De opdrachtgegevens zijn leidend: niet op het scherm meten.
De grootste tekenletter is bewust ook op telefoonbreedte leesbaar gehouden.
Er zijn geen bestaande vraagafbeeldingen vervangen, geen externe beelden
toegevoegd en geen referentielabs gewijzigd.

## Generatie en antwoordcontrole

Een geselecteerde template krijgt één seed en een eigen momentopname met vaste
vraagtekst, figuur, geometrie en antwoordmodel. Deze gegevens blijven gelijk bij
terugnavigeren en nakijken. Een nieuwe toets trekt nieuwe gegevens. Templates
worden niet dubbel geselecteerd. De bestaande selectie houdt de berekenreserve
aan voor zover de gekozen filters genoeg drie-stapsberekeningen bevatten.
Bij beperkte beschikbaarheid verschijnt daarover een melding.

De modellen staan in twee afgeschermde helpers onder `ToetslabMeetkunde`:

- `01-meetkunde.js`: parameterkeuzes, figuurconstructies en SVG. Gerichte
  meetkundige patronen zijn overgenomen/aangepast uit de huidige
  `bronnen/vlakke-figuren/fig.js` en `vf1.js`; de oefenapps zelf zijn niet gewijzigd.
- `02-meetkunde-controle.js`: onafhankelijke controle uit coördinaten, met
  onder andere buitenrandlengte, veelhoekoppervlakte, vectorhoeken,
  evenwijdigheid, gelijke zijden en spiegelassen. Formules en ingevulde
  gegevens worden eveneens op consistentie gecontroleerd.

Daarnaast leest het testorakel de getallen uit de **leerlingvraagtekst** en
rekent daarmee opnieuw. Het gebruikt niet het modelantwoord van de generator.
Cirkelafronding wordt daar in gehele kwart-centen berekend om binaire
afrondingsfouten rond halve centen te vermijden.

De generatie is begrensd: na maximaal drie gewone pogingen wordt het vooraf
controleerbare voorbeeld met seed 0 geprobeerd. Ook dat moet slagen voor de
onafhankelijke controle. Een hergeneratie wordt zichtbaar gelogd; de tests staan
geen terugval toe. Bij volledig falen start geen ongeldige toets en krijgt de
leerling een begrijpelijke melding.

Nieuwe getalvragen accepteren een komma/punt, een eenvoudige breuk, en een
gelijkwaardige maat met eenheid. Bijvoorbeeld `200 mm` wordt bij een antwoord
in cm als 20 cm beoordeeld; `25 cm²`, `25 cm2` en `25 cm^2` zijn gelijkwaardig.
Verkeerde dimensies en onbekende eenheden worden afgewezen. Cirkelvragen noemen
π ≈ 3,14 en afronden op twee decimalen. Exacte maten/hoeken hebben een marge van
1e-7; decimale oppervlakten/schaalmaten maximaal 0,005000001 in de doeleenheid.
Geen duizendtalscheiding in deze nieuwe maatinvoer.

Bij berekenvragen zijn verwisselde factoren/termen en omgedraaide leden correct.
De meetkundige tegelcontrole normaliseert veeltermen; er is geen vrije
algebramotor voor fase 3 toegevoegd. Deling is beperkt tot niet-nul constanten.
De drie gebruikelijke scoreonderdelen blijven formule, invullen en uitkomst
met eenheid. Gelijkwaardige gekozen eenheden tellen mee. De berekentegels houden
de juiste afronding van het nieuwe modelantwoord vast.

De drie bestaande banken, IDs en `toetslab-*`-sleutels blijven ongewijzigd.
De nieuwe controles zijn optioneel en worden alleen door de nieuwe vragen
gebruikt. Open verklaringen blijven zelfbeoordeling; er wordt geen automatische
inhoudsbeoordeling van vrije leerlingtaal geclaimd.

## Bestanden en bouwen

| Bestand/groep | Wijziging |
|---|---|
| `bronnen/toetslab/src/banken/vlakke-figuren.vragen.js` | 36 templates, metadata, zes leerdoelen en foutadviezen |
| `bronnen/toetslab/src/modellen/01-meetkunde.js` | Generatie en lokale SVG |
| `bronnen/toetslab/src/modellen/02-meetkunde-controle.js` | Onafhankelijke geometrie- en formulecontrole |
| `bronnen/toetslab/src/engine.js` | Optionele generatie, filters, maatcontrole en behoud van filters bij gericht oefenen |
| `bronnen/toetslab/src/style.css` | Alleen de nieuwe SVG-tekst/afmetingen |
| `bronnen/toetslab/src/shell.html` | Lege lokale data-favicon voorkomt het automatische ontbrekende `/favicon.ico`-verzoek |
| `bronnen/toetslab/build.py` | Neemt de modelhelpers op en telt de parametrische RTTI-metadata |
| `bronnen/toetslab/tests/vlakke-figuren.cjs` | Seed-, orakel-, marge-, eenheden-, formule- en regressietests |
| `bronnen/toetslab/tests/vlakke-figuren-browser.py` | Site via HTTP; vier breedtes en oude/nieuwe toetsketen |
| `site/toetslab/toetslab.html`, nieuwe bank en `banken/LEESMIJ.txt` | Gebouwde site-uitvoer |
| `BOUWEN.md`, bron-LEESMIJ en overdracht | Werkwijze, contract, testresultaten en beperkingen |

Alleen Toetslab en zijn eigen documentatie zijn gewijzigd. De bestaande
vragenbankbestanden en `_beelden.js` zijn bytegelijk aan de fasebasis.
Geen nieuwe runtime-afhankelijkheid of bouwstap op de hostingserver.
De bestaande losse build wordt nog steeds gemaakt; die behoudt zijn bestaande
Google-Fonts-link. De siteversie blijft volledig lokaal.

Reproduceerbare commando's en opties staan in `bronnen/toetslab/BOUWEN.md`.
Het bouwscript schrijft eerst naar zijn eigen `out/`; alleen de gewijzigde
sitebestanden worden overgenomen. De werkmap `out/` hoort niet in de PR.

## Uitgevoerde controles

| Controle | Resultaat |
|---|---|
| 1.000 seeds per familie en aangeboden leerjaar/niveau | 103.000 geldige instanties; allemaal geldig in de eerste poging |
| Onafhankelijk orakel uit leerlingtekst | 72.000 rekenantwoorden opnieuw berekend |
| Opzettelijk fout modelantwoord | 720 foutmodellen afgewezen |
| Minimum-/maximumkeuzes | 64 patronen per familie, dus nog 2.304 grensinstanties |
| Formule/ingevulde gegevens bewust veranderen | Foute formules en gegevens afgewezen |
| Filtercombinaties | 1.344 combinaties; juiste pool, geen dubbele IDs, juiste berekenreserve |
| Antwoordcontroles | Komma/punt, breuken, eenheden, verkeerde dimensies, lege/ongeldige invoer, nulnoemer en margegrenzen geslaagd |
| Oude scorefuncties | 287 automatisch nagekeken oude vragen vergeleken met basiscommit; correct/leeg en maximale score gelijk |
| Chromium via HTTP, 390/768/1280/1920 px | Alle 36 nieuwe families per breedte correct weergegeven/nagekeken; geen pagina-overloop of afgeknipte SVG-labels |
| Touch-emulatie en toetsenbord | Filters, formuletegels, numerieke invoer, zelfbeoordeling en toetsnavigatie geslaagd |
| Toetsmodus en resultaat | Geen voortijdige feedback, invoer/figuur behouden bij teruggaan, equivalente eenheden, zelfbeoordeling en volledige score geslaagd |
| Geschiedenis en gericht oefenen | Herladen behoudt scores; gerichte toets behoudt jaar/moeilijkheid en voegt geen geschiedenis toe |
| Alle oude banken/niveaus in de browser | 683 vraagweergaven/antwoorden en resultaatketen geslaagd |
| Geblokkeerde localStorage | Toetsstart en resultaten werken |
| Netwerk/console gerichte browsertest | Geen JavaScript-fouten, waarschuwingen, 404 of externe verzoeken |
| Site-afsprakencontrole | `python3 tools/controleer.py`: 72 HTML-bestanden, alles in orde |
| Brede site-browsertest | 57 pagina's in orde; alleen de twee reeds bekende overloopwaarschuwingen bij Schakelingenlab |

De gerichte browsercontrole schrijft screenshots en `resultaten.json` buiten de
repository. Vier voorbeelden (waaronder L-vorm op telefoon) zijn ook visueel
bekeken. De oorspronkelijke Toetslab-tests blijven als historische scripts
staan; hun oude vaste paden zijn niet gebruikt voor een claim dat zij opnieuw
zijn geslaagd.

**Beperkingen:** geen fysieke telefoon/tablet/pen, geen Safari/Firefox en geen
afzonderlijke schermlezerproef. Touch-emulatie bewijst geen fysieke
touchscreenwerking. Inzichtvragen worden door de leerling zelf nagekeken.
Antwoorden staan zoals voorheen in de browserbron; geen beveiligde examinering.

## Volgende beslissing

Deze fase is klaar voor beoordeling via de afzonderlijke pull request. Alleen
na releaseakkoord mag zij worden samengevoegd. Begin niet automatisch aan
vergelijkingen of krachten. Export, 3D, nieuwe constructietools en bestaande
beeldvervanging blijven buiten deze fase.
