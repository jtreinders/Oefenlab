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
