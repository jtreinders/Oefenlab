# Nulmeting en verbetering van Rekenlab

Nulmeting op main `e3db8d0ec`, generator 2.30.0. De [dekkingsmatrix](dekking.json) koppelt alle 162 ontwerpdoelen aan 169 actieve vaardigheden. De [generatorinventaris](generatorfamilies.tsv) vergelijkt 2.30.0 met 2.31.0 voor 23 runtimefamilies, alle 388 varianten en alle vijf stappen. Per cel zijn seeds 0–31 gebruikt. De drie waarden in een cel geven het aantal verschillende vraagweergaven, inhoudssleutels en structuursleutels. Een pijl markeert een wijziging. Een andere stand of antwoordvolgorde kan de weergave veranderen terwijl de rekeninhoud gelijk blijft.

## Hoe de dekking is beoordeeld

- **Af volgens #886.** Alle 162 catalogusdoelen hebben een actieve oefenroute, vakuitleg met voorbeeld, hint, feedback, Vrij proberen en reeksen met munten. De steekproef kon alle 62.080 opgaven per versie genereren en vond bij iedere opgave een hint. De snelle modeltests controleren met bestaande orakels onder meer gehele getallen, exact decimaalrekenen, breuken, omrekenen en foutfeedback. De nieuwe onafhankelijke tests lezen gegevens uit de opgave en rekenen daarmee zelf.
- **Gedeeltelijk in inhoud of variatie.** Een bestaande route kan een doel oefenen terwijl een stap erg weinig verschillende opgaven geeft. Bij `rk.m.032` (uitslagen) bleven op stap 4 en 5 per stap twee combinaties van netten over na normaliseren voor draaien en spiegelen. `rk.m.012` (gelijke oppervlakte) en `rk.m.009` (temperatuur aflezen) hebben eveneens smalle bovenste stappen. Zie [#2357](https://github.com/jtreinders/Oefenlab/issues/2357).
- **Alleen administratief te lezen buiten die definitie.** De vlag `fullGoalCovered` betekent dat de oefenroute en uitleg er zijn. Zo leveren tafelsommen voor `rk.g.011` geen vastgestelde automatiseringssnelheid, laat de decimale uitkomst bij `rk.g.039` geen gekozen uitlijning zien en blijven vrije meetplannen bij `rk.m.001` en onderbouwde open schattingen bij `rk.m.002` docentwerk. De grenzen staan per doel bij `evidence` en `teacherReview` in de matrix. De plaatsing per leerjaar en elke referentieniveauclaim vragen eigen bewijs.

## Voor en na

Voorbeelden met seed 0. De aantallen vergelijken inhoudssleutels binnen de steekproef.

| Vaardigheid | Voor | Na |
| --- | --- | --- |
| Mengverhouding stap 4 en 5 | Beide keren was het totaal al bekend in mL. De stappen hadden 8 en 9 verschillende opgaven. | Bij 2,7 L totaal en twee delen sap op vier delen water rekent de leerling eerst liters om, dan 450 mL per deel. Op stap 5 vertrekt de leerling vanuit 0,9 L sap en berekent 1.800 mL water en 2.700 mL drank. Beide stappen hebben 30 verschillende opgaven. |
| Hoeken op een rechte lijn stap 4 en 5 | Bij stap 4 was 180° alleen te delen door drie of vier. Bij stap 5 waren beide onbekende hoeken samen steeds 180°. | Bij stap 4 moet eerst de gegeven 36° eraf en is de andere onbekende hoek driemaal zo groot. Hoek x is 36°. Bij stap 5 blijven na aftrek van 33° nog 147° en een verschil van 15,5° over. Hoek x is 65,75°. De stappen gaan van 2 en 14 naar 21 en 32 verschillende opgaven. |
| Goniometrische verhouding stap 4 en 5 | De leerling koos sinus, cosinus of tangens op grond van twee genoemde zijden. Op elke stap waren er drie verschillende opgaven. | Bij stap 4 kiest de leerling de verhouding en rekent die uit. Bij stap 5 gaat het ook om omrekenen, bijvoorbeeld sinus ≈ 0,37 uit 70 mm en 19 cm. Beide stappen hebben 32 verschillende opgaven. |
| Slim herhalen | De selectie bleef tijdens de reeks gelijk en geplande structuren sloegen de inhoudscontrole op recent werk over. | Nog openstaande fouten krijgen voorrang. Na nieuwe zelfstandige treffers met verschillende inhoud en somtypen gaat de volgende beurt naar een vaardigheid die nog oefening vraagt. De seedkeuze probeert ook binnen geplande structuren recente inhoud te ontwijken. De eerste pogingen, verbeterpogingen en actieve vraag blijven opgeslagen. |

## Resterende dekking per leerjaar

De [leerjarenmatrix](leerjaren.tsv) toont voor groep 5–8 en leerjaar 1–4 welke aantallen de bestaande plaatsingsprofielen introduceren, verstevigen of herhalen. In geen van deze leerjaren ontbreekt een oefenroute binnen de projectcatalogus. Het kwaliteitswerk voor groep 7 betreft onder meer uitslagen (`rk.m.032`). Voor de overige open kwaliteitspunten geeft `schoolPlacement` per vaardigheid aan wanneer die aan bod komt. De profielen zijn voorlopig voor PO en vmbo. Voor havo en vwo ontbreekt een afzonderlijke gevalideerde plaatsing. Een ontbrekend officieel leerjaardoel kan daardoor niet uit de catalogus worden afgeleid.

Voor de praktijkproef met leerlingen staan de observatiepunten in [#699](https://github.com/jtreinders/Oefenlab/issues/699). De browserproef controleert onder meer klok en lagen, tekstweergave en registratie van geholpen en zelfstandige pogingen. Begrip van de instructie en de beleving van de tierovergang vragen waarneming bij echte leerlingen.

Herhaal de matrixcontrole met `node bronnen/rekenlab/inventarisatie/maak.mjs --check` en `node bronnen/rekenlab/inventarisatie/kwaliteitsmatrix.mjs --check`.
