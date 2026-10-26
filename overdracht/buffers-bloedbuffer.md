# Bloedbuffer en zuurstoftransport – 6 vwo (ontwikkelversie)

## Scope
Nieuwe optie vanuit Buffers onder `site/scheikunde/buffers/bloed.html`, met `bloed-ui.mjs` en onafhankelijke module `bloed-evenwicht.mjs`. Geen bestaande bufferberekeningen of startpaginategels vervangen; geen publicatie vóór acceptatie.

## Didactiek
Primair leerdoel: bij constante temperatuur is de (schijnbare) zuurconstante K′z constant. Na extra opgelost CO₂ verandert het evenwichtsquotiënt tijdelijk; de reactie verloopt netto totdat een nieuw evenwicht ontstaat met dezelfde K′z. De leerlingen vergelijken pH en [HCO₃⁻] en lezen het quotiënt rechtstreeks af. Daarna is er een aparte kwalitatieve uitleg over zuurstofbinding aan hemoglobine en het Bohr-effect; dit gebruikt nadrukkelijk NIET de K′z van bicarbonaat.

## Chemische modelgrens
Geïdealiseerd gesloten compartiment bij 37 °C, pK′z = 6,1, start pH = 7,40, [HCO₃⁻] = 24 mmol/L. Totale anorganische koolstof is [CO₂*]+[HCO₃⁻]. Het opgeloste CO₂* omvat geaggregeerd koolzuur; onderliggende [H₂CO₃] wordt niet apart berekend. Geen Hb-, chloride-, fosfaat-, eiwitbuffering, gasuitwisseling, ventilatie of orgaanfysiologie in het rekenmodel; hemoglobine wordt apart conceptueel uitgelegd. Bepaalde modelwaarden zijn illustratief en niet bedoeld als medische voorspelling. De waarde van K′z is een concentratieconstante; niet gelijk aan een dimensieloos bindingsquotiënt.

## Referentieboek
Het door de docent beschikbaar gestelde bestand `Leerboek scheikunde 6vwo.pdf` is in de Projectbestanden gevonden (195 pagina’s). Tekstzoekopdrachten naar ‘hemoglobine’, ‘zuurstof’ en ‘bloed’ leverden geen bruikbare hits op in de beschikbare tekstindex. Claims over exacte paragrafen of boekformuleringen worden daarom NIET gedaan. **Vervolg:** controleer relevante gescande pagina’s visueel en stem uitleg, leerdoelen, vaktaal en hints daarop af; formuleer originele uitleg in eigen woorden.

## Controle
Direct uitgevoerde controles voor extra CO₂ = 0, 1, 5, 15 en 30 mmol/L: massa-/ladingsbalans tot numerieke afronding, pH neemt af (7,40 → 5,99), en K′z quotiënt constant binnen ≈ 10⁻¹⁵ relatieve fout. Node-tests zijn geschreven maar niet volledig uitgevoerd. Browsertests en toegankelijkheidsacceptatie staan open.

## Volgende ronde
1. Grafiek voor [CO₂*], [HCO₃⁻] en [H₃O⁺] toevoegen, logoptie en modeltekst verbeteren.
2. Koppelen aan gecontroleerde boekuitleg en stapsgewijze hints.
3. Onafhankelijke zuurstofbezettingscurve (coöperatief Hb-model met pH-afhankelijkheid) apart bouwen en fysisch plausibel testen.
4. Node-, Chromium desktop/tablet/mobiel en algemene regressies; docentacceptatie, daarna pas merge.

## Tweede ontwikkelronde – grafieken en Hb-model
- Nieuw `bloed-grafieken.mjs` met twee gescheiden grafieken: pH versus extra opgelost CO₂ en lineaire concentraties [CO₂*] en [HCO₃⁻]. [H₃O⁺] wordt niet onleesbaar geplot op dezelfde lineaire concentratieschaal; daarvoor gebruik je pH.
- Nieuwe `hemoglobine.mjs` in site en bronnen: illustratieve Hill-functie met coöperatieve bindingsparameter n=2,7 en een pH-afhankelijke P50. Dit is een **afzonderlijk fenomenologisch model**, niet te berekenen uit bicarbonaat-K′z.
- Vier onafhankelijke Node-testgevallen toegevoegd voor het Hb-model; grafieken en interacties dienen nog in Chromium getest te worden.
- Uitleg/hulp in de applicatie benadrukt de constante K′z bij de nieuwe evenwichtstoestand, de scheiding zuur-base-evenwicht/zuurstofbinding en de invloed van lokale pH.
- De boek-PDF is eerder gevonden, maar tekstzoekresultaten blijken grotendeels niet-geïndexeerd. Nog geen specifieke paragraaf uit het boek is geverifieerd. **Geen claim van exacte boekafstemming.**
- Dit blijft een kwalitatief/illustratief onderwijsmodel, niet gevalideerd voor medische conclusies. Controleer zeker de gekozen Hb-parameters, de plausibiliteit van voorbeeldscenario's en terminologie bij docentacceptatie.
- Nog te doen: bronbuild/synchronisatie, Node-tests en browserregressies, tekorten in fasehulp en oplopende CO₂-toevoeging versus echte ventilatie uitleggen, fysisch consistente koppeling van weefsel/long-scenario's. PR blijft draft.

## Derde ronde – stapsgewijze hulp (26 oktober 2026)
- Nieuw model `bloed-oefenen.mjs` in `site/` én `bronnen/` met vijf gestructureerde redeneerstappen: CO₂ toevoegen → Q tijdelijk lager dan K′z → netto evenwichtsverschuiving → nieuwe verdeling met gelijke K′z → invloed op Hb als afzonderlijk evenwicht.
- `bloed-oefen-ui.mjs`: antwoordkeuzes, gerichte hints, onderbouwde feedback, vergrendelde voortgang tot het correcte antwoord en herstart na afronding. Nieuwe sectie onderaan `bloed.html`.
- Bronmodeltests in `bronnen/buffers/bloed-oefenen.test.mjs` geschreven maar nog niet onafhankelijk als Node-suite uitgevoerd.
- Uitbreiding is op 6-vwo-begripsniveau gebaseerd op eigen uitleg; het opgegeven leerboek is als PDF gevonden maar de relevante leerboekpagina's zijn nog niet visueel betrouwbaar vastgesteld. Er is daarom geen letterlijke boektekst gebruikt of ongefundeerde paragraafclaim gedaan.
- Concept blijft draft: chemische docentacceptatie, verifiëren boekpagina's, Node/Chromium/regressies en synchronisatie met bestaande Buffers-bouwketen staan open. Niet mergen.

## Vierde ronde – bouw- en regressievoorbereiding (26 oktober 2026)
- Fout ontdekt en hersteld: `bronnen/buffers/index.html` liep achter op de nieuwe site en drie nieuwe runtimebestanden ontbraken in de brondistributie. Nu bevatten `bronnen/buffers/` en `site/scheikunde/buffers/` dezelfde nieuwe HTML-/MJS-modules; ongebruikte vorige `bloed-ui.mjs` verwijderd.
- `bronnen/buffers/build.py` herkent alle HTML-pagina's plus MJS-modules en laat de reeds bestaande, apart beheerde JS-compatibiliteitsbestanden intact.
- 147 **direct uitgevoerde modelcontroles** op de actuele modules geslaagd: 61 balans/evenwichtsgevallen, 60 pH-monotoniciteitsgevallen, 21 Hb-Bohr-punten, vijf oefenantwoorden. Dit is geen volledige Node-testuitvoering.
- `bronnen/buffers/bloed-browser.py` toegevoegd voor Chromium desktop/tablet/mobiel; test de initiële pH, CO₂-regelaar, hint, stapvoortgang, Hb-plot, JS-fouten en horizontale overloop. Nog niet gedraaid.
- Volgende stap: `python3 bronnen/buffers/build.py --check`, `node --test bronnen/buffers/*.test.mjs`, `python3 bronnen/buffers/bloed-browser.py` én bestaande Buffers-/site-regressies uitvoeren. Daarna visuele acceptatie en concrete leerboekpagina's beoordelen. PR blijft draft, niet mergen.

## Vijfde ronde – reactiequotiënt Q zichtbaar (26 oktober 2026)
- Nieuwe modelmodule `bloed-verstoring.mjs` in bron en runtime plus `bloed-verstoring.test.mjs`: berekent het reactiequotiënt onmiddellijk na een gedachte-experiment met extra CO₂, vóór aanpassing van andere concentraties, en vergelijkt dat met het opnieuw ingestelde evenwicht.
- Leerlingen zien nu in de app dat `Q/K′z` direct na verstoring kleiner dan 1 wordt, maar bij nieuw evenwicht weer 1 is. De waarde van K′z verandert niet. Er is expliciet vermeld dat dit geen tijdsverloop of medisch model is.
- Directe numerieke verificatie bij 0; 0,1; 1; 10; 30 mmol/L extra CO₂: berekende Q/K′z meteen na toevoeging circa 1,000; 0,923; 0,546; 0,107; 0,039. Na evenwichtsherstel telkens 1 binnen afronding.
- Onbedoelde letterlijke backslash-n in de eerste UI-wijziging aangetroffen en onmiddellijk in bron en distributie hersteld.
- Geen Node-/Chromium-/volledige buildruns uitgevoerd. PR blijft een concept; boekafstemming en acceptatie staan open.

## Zesde ronde – acceptatiecontrole voorbereid (26 oktober 2026)
- Actuele branch gecontroleerd en bron/runtime-bytes vergeleken voor alle 18 door `build.py` beheerde HTML-/MJS-bestanden: alle gelijk, geen ontbrekende of extra beheerde bestanden.
- Zes site-modules zijn op JavaScript-syntaxis gecontroleerd: geen parserfouten in de rechtstreeks opgehaalde broncode. Dit is **geen** browseracceptatie of Node-testuitvoering.
- Playwrighttest gerepareerd: `input[type=range]` wordt nu via `value` en een `input`-event bediend in plaats van de niet-ondersteunde `fill()`-methode. Controle op de Q-verklaring en concentratiegrafiek toegevoegd.
- `bloed-integratie.test.mjs` toegevoegd om ontbrekende bron-/runtimebestanden en vereiste UI-onderdelen bij een volgende wijziging te detecteren.
- Openstaand: Node-suite uitvoeren, Chromium desktop/tablet/mobiel uitvoeren en screenshots beoordelen, volledig bestaand Buffersleerpad regressietesten, boekpassages visueel controleren, docentacceptatie. PR blijft draft en mag nog niet worden gemerged.

## Technische publicatieacceptatie — 26 oktober 2026

Deze acceptatieronde vervangt de eerdere meldingen ‘niet uitgevoerd’ en ‘draft’
voor de hieronder daadwerkelijk uitgevoerde technische controles. Opdracht van JT:
volledige acceptatie op bestaande PR #218, herstel en zelfstandig mergen wanneer
alle relevante controles groen zijn. Geen nieuwe PR of publicatieworkflow.

### Uitgevoerde controles

Bewijs: `bronnen/buffers/controle/bloed-acceptatie/`.

- `python3 bronnen/buffers/build.py --check`: geslaagd; **34** HTML-/MJS-/JS-bestanden
  bytegewijs gecontroleerd. De bestaande JS-runtime van Buffers blijft bytegelijk.
- `node --test bronnen/buffers/*.test.mjs`: **16/16 testbestanden** geslaagd.
  Aanvullend met `--test-isolation=none`: **119/119 testresultaten**, **0 fouten,
  0 skips** (inclusief het oorspronkelijke zelfstandige verdiepingsscript).
- Nieuwe onafhankelijke acceptatietest: alle 61 standen van de CO₂-regelaar,
  koolstofmassabalans, ladingsbalans inclusief water/vaste ionen, Kw, pH,
  Henderson-Hasselbalch met evenwichtsconcentraties, constante K′z, Q direct na
  verstoring en Q=K′z na herstel. Verder P50/50%-bezetting, monotone O₂-binding,
  Bohr-effect en iedere goede/foute antwoordkeuze van de vijf oefenstappen.
- `python3 tools/controleer.py`: **110 HTML-bestanden, 43 onderdelen; alles in orde**.
- `python3 bronnen/buffers/bloed-browser.py`: **108/108 controles**, **0 fouten,
  0 skips**, werkelijk Chromium via Playwright en lokale HTTP-server.
  Desktop **1365×850: 36/36**; tablet **768×1024: 36/36**;
  mobiel **390×844: 36/36**. Inclusief CO₂, pH/concentraties, Q/K′z, grafiekmarkers,
  longen/spieren, zuurstofdruk, Hb-pH/curve, alle vijf stappen met fout/hint/goed,
  opnieuw oefenen, voorspelvraag, reset, Enter/spatie/pijltjestoetsen en teruglink.
  Geen JS-/consolefouten, HTTP-fouten, externe aanvragen of horizontale overloop.
- Bestaand `browser.py`: **25/25 controlegroepen**; Uitleg, Oefenen, Vrij proberen,
  alle acht systemen, rekenkern/grafieken, adaptiviteit, voortgang na herladen,
  geblokkeerde localStorage, desktop/mobiel/tablet. Bestaand
  `browser-regressie.py`: **5/5 groepen**, vier zelfstandige examenvarianten en
  navigatie vanaf de website. Ruwe JSON en zes bestaande regressiescreenshots
  gekopieerd naar deze acceptatiesubmap; historische controlebeelden behouden.
- `bronnen/tests/audit-controles.py` en de vier browserregressies uit de bestaande
  websiteworkflow (`audit-browser.py`, `bediening-browser.py`, `ruimte-browser.py`,
  `animatie-herstel-browser.py`): allemaal exitcode **0**.
- Homepage B2: **43/43 controles**; JSON en beelden in `bloed-acceptatie/homepage/`.
- `git diff --check`: geslaagd.

### Screenshots en visuele beoordeling

Twaalf bloedpracticumbeelden: telkens `desktop-` en `mobiel-` met
`begin.png`, `extra-co2.png`, `ph-grafiek.png`, `concentratiegrafiek.png`,
`zuurstofcurve.png` en `oefenen.png`. De begin-/verstoringsbeelden tonen de hele
pagina; uitsneden maken de grafieken en feedback apart beoordeelbaar.
Definitieve desktop- en mobiele beelden visueel bekeken: assen en teksten passen,
geen overlap of horizontale scroll. Tablet is daadwerkelijk functioneel getest.

### Gevonden fouten en herstel

1. Browserstart veronderstelde een niet geïnstalleerde Playwright-browser.
   Nu ondersteunt het script de executablevariabele en aanwezig systeem-Chromium;
   ontbreken of falen blijft een fout, nooit een skip. Testserver/browser draaien
   met de benodigde uitvoeringsrechten buiten de bestandssandbox.
2. Grafieken hadden geen numerieke assen of gekozen-toestandmarker; de pH-grafiek
   leek daardoor niet op invoer te reageren. Numerieke assen en markers toegevoegd.
   Labels na visuele controle ruimer geplaatst, ook leesbaar op mobiel.
3. Ontbrekende vakmarkering, systeemlettertype en een overlappende zwevende
   terugknop: `data-vak`, gedeelde typografie en bestaande `.wrap`-aansluiting
   hersteld. Beschrijving en lokaal data-favicon toegevoegd.
4. Nieuwe pagina gebruikte MJS terwijl main na hostinghotfix #212 JS laadt.
   Bloedpagina laadt nu JS; de Buffersbouw maakt en controleert alle JS-aliassen
   met omgeschreven modulepaden. Bestaande JS-modules blijven ongewijzigd.
   De integratietest volgt deze distributie en controleert nu ook de hintknop.
5. De twee scenario's gebruiken een apart ingestelde Hb-pH, niet de soms sterk
   afwijkende pH uit het gesloten bicarbonaatmodel. Dit staat nu expliciet in de
   uitleg; geen voorstelling van een gekoppeld fysiologisch bloedmodel.

### Chemie, didactiek en grenzen

Bicarbonaatevenwicht, tijdelijk reactiequotiënt Q, constante schijnbare K′z,
zuurstofbinding en Bohr-effect zijn afzonderlijk uitgelegd en getest. Expliciet:
zuurstof verandert in dit model de bicarbonaat-K′z niet. De opbouw van verstoring
naar Q, verschuiving, herstel en afzonderlijke Hb-binding is geschikt als
vereenvoudigde redeneeroefening voor 6 vwo. Het model is geen medische voorspeller;
Hb-pH is een onafhankelijke instelling. Geen kinetiek, echte longgasuitwisseling,
volledig bloedbuffersysteem of activiteitscorrecties.

`Leerboek scheikunde 6vwo.pdf` is in deze uitvoeringsomgeving niet toegankelijk:
geen PDF aangetroffen in de beschikbare workspace. Eerdere meldingen dat het boek
elders is gevonden zijn geen boekcontrole door deze acceptatieronde. Geen exacte
boekparagrafen geclaimd. Niet getest: fysieke apparaten, schermlezer, Firefox/WebKit
of leerlingen-/docentproef met het boek. Deze beperkingen zijn onderscheiden van
wel daadwerkelijk uitgevoerde technische Chromiumacceptatie.

### Samenwerking en publicatie

Main bij start en hercontrole: `cdc1f4c35a7747be7821f52646ec9d4b734cedd3`.
PR #218 startte op `06b2841ab6ccca237ca3c5847b3231b4bf0a937c` (ready, niet draft).
Open PR's geïnventariseerd. #217 betreft titreren binnen Buffers en overlapt in
build/index; die uitbreiding is nog niet op main en is geen voorganger van bloed.
Bij latere integratie moeten beide HTML-links en JS-bouw behouden blijven.
#213 bevat aparte hostingdiagnostiek en is niet overgenomen. Andere open taken
betreffen andere labs of ontwerpen. Geen andermans branch gewijzigd, geen force-push.

Definitieve gehele-websitecontrole, actuele GitHub-CI en merge-uitkomst worden
hieronder vastgelegd zodra voltooid. Een overgeslagen CI-browserjob wordt niet
als een geslaagde browseruitvoering geteld; daarvoor dient het daadwerkelijke
lokale Chromiumbewijs hierboven en de gehele-website-uitvoer.

### Definitief lokaal eindoordeel

`tools/browsertest.py` is daadwerkelijk voltooid met systeem-Chromium:
**93 pagina's in orde, exitcode 0**. Alleen de twee bekende mobiele
Schakelingenlab-waarschuwingen uit AGENTS.md; geen bloed-/Bufferswaarschuwingen.
Alle acht regressiecommando's in `regressies.json` hebben exitcode 0.
De systeembrowser is Chromium **154.0.8037.57**. Voor de algemene websitecontrole
is uitsluitend in een tijdelijke runner buiten de repository het browserpad
gekozen; geen testinhoud of checks aangepast en geen skip toegepast.

**Technisch gereed voor publicatie als ontwikkel-/onderwijsmodel**, binnen de
zichtbare grenzen. Alle gevraagde lokale technische tests zijn werkelijk groen.
Het ontbrekende boek is expliciet gemeld conform de opdracht en geen geclaimde
boekacceptatie. GitHub-CI wordt na het pushen op de definitieve PR-commit gecontroleerd;
alleen daarna wordt volgens het opgedragen mergebeleid gemerged. Nachtworkflow
blijft ongewijzigd; geen handmatige of versnelde publicatie.
