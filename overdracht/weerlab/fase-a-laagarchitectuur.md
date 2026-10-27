# Weerlab — fase A: gelaagd landschap (ontwerpcontract)

Status: technische ontwerpvoorbereiding; geen productie-integratie. Referenties: vijf door eigenaar aangeleverde illustraties en twee nieuwe landschapstudies uit chat 26 oktober 2026. Beelden zijn **nog niet** als afzonderlijke, rechtengecontroleerde lagen in de repository opgenomen.

## Besluit
De eigenaar heeft de Canvas-variant van PR #237 visueel afgekeurd. Een groene browsertest is geen visuele acceptatie. Niet verder met incrementele verfraaiing van de driehoekige berg. Ontwerp eerst een volwaardig, niet-fotorealistisch 2,5D kust-tot-berglandschap; behoud de rekenkern.

## Scèneopbouw (van achter naar voren)
1. **Vaste achtergrond:** luchtkleur, verre horizon, zonlicht. Geen vooraf ingebakken regen of wolken die onder wisselende scenario's onjuist zijn.
2. **Vaste illustratieve omgeving:** zee, kust, vegetatie, rivier, bodemdoorsnede. Alleen als expliciet schematisch: rivier, infiltratie en grondwater worden niet door de huidige luchtpakketjeskern berekend. Geen fotorealisme vereist.
3. **Modelgebonden reliëf:** zichtbare actieve bergvorm en hoogte volgen bestaande berekening. Een vaste geschilderde bergtop mag nooit een andere modelhoogte suggereren. Gebruik bij voorkeur meerdere illustratieve terreinvarianten of maskeerbare lagen, niet een onveranderlijk gebergte.
4. **Modelgebonden weer:** wolken, stijgende lucht en neerslag uit de bestaande adapter; neerslag uitsluitend waar model aangeeft. Waterdamp is onzichtbaar.
5. **Procesoverlays:** schakelbare pijlen, uitleg en labels (niet ingebakken in achtergrond).
6. **Bediening:** buiten het landschap of als compact, toegankelijk paneel; niet het landschap op mobiel reduceren tot een onleesbare thumbnail.

## Koppeling en data-eigenaarschap
- Rekenresultaat blijft de enige bron voor hoogte, vocht, condensatie, neerslag en temperatuur. Geen eigen tweede simulatie in de renderlaag.
- Visualisatie heeft drie expliciete broncategorieën: `model`, `schematisch`, `decoratief`. In uitleg mag schematisch nooit als berekend worden voorgesteld.
- Decoratieve beelden mogen geen permanente regen, sneeuwbedekking of wolkenmassa bevatten als die de variabele situatie tegenspreken.
- Modelafhankelijke onderdelen moeten onafhankelijk van het illustratiebestand kunnen wijzigen.
- Geen interactie met moleculen of wereldkaart in deze fase: dat volgt na een geaccepteerde landschapsscène.

## Acceptatie vóór integratie
- Een panorama op desktop dat als zelfstandige educatieve illustratie overtuigt, zonder labels.
- Een afzonderlijk uitgewerkte mobiele compositie met leesbare zoom-/focusgebieden; geen simpele verkleining.
- Minimaal twee aantoonbaar verschillende modelscenario's (nat/droog en berghoogte) in hetzelfde visuele systeem.
- Waterkringlooplabels aan/uit zonder het landschap te veranderen.
- Neerslag op de juiste plaats, wolken gekoppeld aan condensatie, geen zichtbare waterdamp, geen fysisch onmogelijke waterstromen.
- Screenshots 1280 en 390 px; visuele beoordeling door eigenaar. Pas daarna PR voor productie-integratie.
- Bestaande functionaliteit en tests blijven intact.

## Volgende concrete bouwtaak
Maak eerst een **laagbare masterillustratie**: achtergrond, landschap/reliëf, water, vegetatie, bodem en optioneel decoratieve details als afzonderlijke assets. Kies bij het exporteren SVG of transparante PNG/WebP per laag. Controleer variatie in bergvorm, wolken en neerslag vóór de nieuwe interface wordt gebouwd.

De twee door beeldgeneratie gemaakte conceptafbeeldingen zijn visuele studies en **geen direct bruikbare laagassets**. Niet doen alsof zij al een dynamische illustratie vormen.
