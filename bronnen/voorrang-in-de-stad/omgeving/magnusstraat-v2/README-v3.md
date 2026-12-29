# Magnusstraat Gravenburg — V3 proef, niet publiceren
Vervolg na #2793 afgekeurde V1, #2797 V2 positieve richting en JT-vraag naar individuele voortuinen (OMGEVINGSSTANDAARD #2796 v1.1).
V3 behoudt exact de 550 daken, alle originele gevels/muren en V2 terreingeometrie; variatie in V2 oppervlaktetinten per visueel straatsegment. 25 onderscheiden voortuintjes binnen BGT erf (geen kadastrale grenzen of echte privé-indeling). 15 illustratieve tuinpaden op bronondersteunde hard/neutral erf, passend bij zichtbare deuren uit de oorspronkelijke 3D speltextuur; werkelijke deurposities niet vastgesteld. 15 korte lage plantbedranden, 6 duidelijkere 18cm lage randen rond twee bronondersteunde groene pockets, 22 kleine aanvullende illustratieve plantbedclusters, 8 korte lage haagstroken (24 extra clusters) op AHN laaghoogteproxy en PDOK 2026 groene kleur, bovenop 37 V2 clusters. 3495 nieuwe triangles; +56.3kB boven V2. De twee specifiek bekeken groene pockets (29,79 en 33,25 m²) volgen grofweg daadwerkelijk zichtbare PDOK 2026 groene omtrek; 4,24 m² eerder overgegeneraliseerde groene kleur buiten die pockets geneutraliseerd. Alle sierpaden hebben nul overlap met de nieuwe randen/struiken, respectievelijk minimaal 0,08/0,90m afstand. Exacte kandidaat herbouwde bytegelijk. Geen andere terrain-, net-, wegdek-, tegel- of runtime bestanden veranderd t.o.v. V2. Geen werkelijke privé-objecten of bronclaim van exact eigendom; geen Google-afleidingen.
3DBAG CC BY 4.0, PDOK/Beeldmateriaal 2026 CC BY 4.0, BGT/NWB/AHN CC0, gemeentelijke bomen CC BY 4.0. Broninputs en before/after hashes in RELEASE-MANIFEST.json. Gewone actuele site tot visuele goedkeuring, onafhankelijke native route- en fallbacktests en afzonderlijke scenery-only guarded release; #2770 niet omzeilen. Nooit ZIP handmatig in httpdocs uitpakken.

## Reproductie
Bouw V2 eerst via `bouw-v2.py` en bewaar exact de kandidaat onder `/work/staged-v2`.
V3 gebruikt dezelfde inputbestanden en aanvullend `source/facade-mesh.json` uit de oude kaartpakketten. De export haalt uitsluitend de originele **spel**gevel-UV (geen straatfotogeveldata) voor het plausibel aansluiten van generieke sierpaden op de oorspronkelijke zichtbare deuren.
```bash
node export-facades.mjs /pad/kaart /work/source/facade-mesh.json
python bouw-v3.py --work /work --base-gebouwen /pad/gebouwen.bin --out /work/staged-v3
python verify-v3.py --work /work --base-gebouwen /pad/gebouwen.bin --out /work/staged-v3
```
Exacte SHA-256 `59bf37260b5f8d5a6b72e83a5c809a304fd3c80f881cba02e8cc24355c19efe4` tweemaal deterministisch gebouwd. Atlas V2 bytegelijk. De V2-geometry- en veiligheidscontrole meet alle triangles; geen overlap tussen nieuwe sierpaden, lage randen of groenclusters. Geen individuele eigendomsgrens of echte toegang geclaimd.
