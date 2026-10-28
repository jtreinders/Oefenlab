# Illustraties aanleveren voor A1.1

Actueel A1.3: alle tien ontbrekende illustratie-exports zijn gemaakt en gekoppeld, inclusief beide reliëf-/water-/vegetatievarianten. Zie `OVERDRACHT-A1.3.md`, `assets/herkomst-a1.3.json` en de bewerkbare masters in `assets/masters/`. Het oorspronkelijke referentie-PNG blijft ontbreken; visuele beoordeling door de opdrachtgever staat open.

Vervolg A1.2: lucht en losse wolk zijn nu daadwerkelijk gekoppeld. Zie `assets/herkomst.json` voor identiteit en `BEELDPRODUCTIE-A1.2.md` voor concrete opdrachten voor de ontbrekende lagen, hoogteafhankelijke rivier/vegetatie en exacte profielankers. Het originele referentiepanorama blijft ontbreken. Onderstaande registratieafspraken blijven gelden.

De exacte referentie-PNG van 27 oktober ontbreekt. Oudere JPG’s en de bewaarde `landschap.svg` zijn geen vervanging. De SVG blijft uitsluitend historisch aanwezig en wordt nergens geladen.

1. Lever het origineel aan als `wide_high_resolution_illustrated_landscape_scene.png`. Leg bron, rechten, afmetingen en SHA-256 vast; bewaar dit origineel los van bewerkingen.
2. Exporteer werkelijk losse transparante lagen: lucht, zee/kust, reliëf, rivier/water, vegetatie en bodem. Alle volledige lagen registreren op dezelfde 1600 × 900 scène. Geen ingebakken wolken, neerslag, labels of procespijlen. Een afgevlakte PNG levert deze lagen niet automatisch.
3. Vul `ASSETS` in `assets.mjs` met lokale relatieve paden en beschrijvingen. Per laag: `src`, `alt`, `width:1600`, `height:900`, `atmosfeerIngebakken:false`.
4. Reliëf komt onder `ASSETS.relief.varianten[500]` en `[3000]`. Iedere variant bevat ook `berghoogte` en `profielContract:'weerlab-v1'`. De silhouetten moeten met de modelprofielpunten overeenkomen. Scènecoördinaten: x = km / 50 × 1600; y = 650 − hoogte × 0,16. Kust x=384, kam x=832. Controleer contouren inhoudelijk; een tekstueel profielcontract is geen bewijs van overeenkomst. Geen afzonderlijke decoratieve toppen toevoegen die een andere modelhoogte suggereren.
5. `WEERASSETS` bevat losse transparante symbolen `wolk`, `regen`, `sneeuw` met `src`, `alt`, `width`, `height` in scène-eenheden. Deze komen op modelankers. De illustratielaag berekent geen eigen wolken of neerslag. Een vaste weerplaat wordt geweigerd. De huidige grafische offsets en symboolgroottes zijn schematisch; ze voorspellen geen wolkomvang, intensiteit of valtraject. Toets de overlap en compositie met echte assets opnieuw.
6. Rivier, bodem en grondwater: expliciet schematisch. Water stroomt naar zee/beneden; geen numerieke hydrologie of berekende watervoorraad claimen. Details en vegetatie zijn decoratief.
7. Beoordeel alle vier scenario’s en drie mobiele focusgebieden. Het technische contract garandeert geen visuele kwaliteit. De opdrachtgever geeft visuele goedkeuring vóór integratie.

Ontbrekende assets veroorzaken geen 404-verzoeken: de interface vraagt geen verzonnen paden op. Een onleesbaar aangeleverd beeld wordt verwijderd en krijgt een zichtbare foutstatus. Modelwaarden blijven bruikbaar.
