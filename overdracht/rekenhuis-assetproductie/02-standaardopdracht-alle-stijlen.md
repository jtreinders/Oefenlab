# Standaardopdracht — productie van Rekenhuis-voorwerpen per stijl (v0.1)

**Status: voorlopig werkcontract, niet bewezen productiestandaard.** Gebruik pas als default nadat een onafhankelijke stijlpilot de kwaliteits- en tijdpoorten haalt. Deze opdracht is kopieerbaar en bevat placeholders; vervang die vooraf op basis van de actuele GitHub-catalogus. Gebruik `jtreinders/Oefenlab` als bron van waarheid, lees `AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, `overdracht/REKENHUIS-ONTWERPKOMPAS.md`, `overdracht/REKENHUIS-VISUELE-STANDAARD.md`, de laatste Rekenhuis-overdracht en de relevante bestaande stijlbestanden. **Geen aannames over niet-gelezen bestanden.**

## Invoer (expliciet invullen)
- Stijlnaam: `{STIJL}`; bestaande stijl-ID of expliciet nieuwe onderzoekssleutel: `{STIJL_ID}`.
- Stijlbrief: `{PALET}`, `{MATERIALEN}`, `{SFEER}`, `{REFERENTIEBEELDEN}`, `{VERBODEN_STIJLVERWARRING}`.
- Artikellijst: `{ARTIKEL_IDS}` uit de **werkelijke actuele catalogus**, met per artikel naam, categorie, footprint, hoogte, vloeranker, bezit/plaatsingslogica en afhankelijkheden.
- Scope: `{PILOT_OF_VOLLEDIGE_STIJL}`; tijd-/kostenbudget `{BUDGET}`; outputbranch `{BRANCH}`.
- Toegestane beeldmethode: `{BEWEZEN_METHODE_OF_VERGELIJKENDE_PILOT}`. Een AI-illustratie met vier losse gegenereerde hoeken is **geen** geometrisch consistent model; een eenvoudig 3D-model met lage materiaalrijkdom is **geen** visuele GO.

## Opdracht aan Codex
1. **Inventariseren:** lees de catalogus en overdracht; genereer een machineleesbaar `inventory.json` met exact alle artikelen in scope, bestaande IDs/footprints/ankers, categorie, materiaaltype, detailniveau en status. Rapporteer ontbrekende gegevens; verzin geen artikelen. Maak een coverage-matrix; geen artikel stilzwijgend overslaan.
2. **Ontwerpsysteem:** maak één stijlbord met kleur-, materiaal-, licht-, vorm- en detailregels; leg expliciet vast wat voor alle voorwerpen hetzelfde blijft en wat per object verschilt. Referentiebeelden zijn kwaliteitsdoel, niet automatisch eindassets.
3. **Representatieve pilot vóór batch:** kies één zacht/organisch object, één hard/mechanisch object en één samengesteld object uit de actuele inventaris. Als de inventaris minder categorieën bevat, rapporteer dit. Maak per object één hoge-kwaliteit hoofdweergave, één vast 3D-model of andere aantoonbaar rotatieconsistente geometrie, vier aanzichten en een werkelijk in-game schaalvergelijking. Bij mislukking: stop vóór batch en rapporteer methodevergelijking.
4. **Kwaliteitscriteria per object:** 4/5 of hoger voor silhouet, materiaal, licht, detail en mobiele herkenbaarheid; 5/5 rotatie/geometrie; juiste footprint, anker en laagvolgorde; geen witte alpha-randen, clipping of zweven. De agent maakt een score met bewijs; de gebruiker geeft de definitieve visuele goedkeuring.
5. **Technische export:** bronproject en script, 1280px master, 640/320 PNG+WebP in vier richtingen, manifest met SHA-256, kleurprofiel, alpha, afmetingen, footprint/anker, object-ID, licentie/herkomst, renderingparameters en reproduceerbaarheid. Bewaar afkeurversies apart. Werk uitsluitend op een afzonderlijke branch.
6. **Integratie pas na goedkeuring:** hergebruik bestaande IDs, prijzen, plaatsingsregels en saves. Samengestelde objecten met afzonderlijk bezit (bijv. monitor op bureau) mogen niet worden samengevoegd zonder goedgekeurde dragerlogica en migratietests. Eerst geïsoleerde kamerschil, daarna gecontroleerde spelintegratie en regressietests.
7. **Opschalen in batches:** groepeer naar objectfamilie (zacht textiel, hout/meubel, elektronica, verlichting, decoratie, tuin/sport). Produceer per familie één goedgekeurd prototype; daarna kleine batch met steekproef op vier rotaties en mobiele schaal. Geen massageneratie bij onzekere kwaliteitsbasis.
8. **Rapporteren:** coverage per artikel, aantal GO/NO-GO, visuele contactbladen, echte browserbeelden 390/768/1280, tests, bestede actieve arbeid waar meetbaar, toolwachttijd, rework, gemiddelde tijd/kosten per **goedgekeurd** object en openstaande risico's. Geen claim van schaalbaarheid zonder meerdere goedgekeurde objectfamilies.

## Automatische stopcondities
- Eén van vier aanzichten is niet geometrisch consistent; niet repareren door een losse AI-vervangingshoek.
- Materiaal/licht/detail onder 4/5; niet compenseren met verzadigingsfilters of alleen meer polygonen.
- Footprint of anker onjuist; niet stilzwijgend cataloguswaarden wijzigen.
- Een noodzakelijke tool of bron ontbreekt; blokkade vastleggen, geen verzonnen beelden of screenshots.
- Integratie vereist save- of economiewijziging zonder afzonderlijke goedkeuring.

## Acceptatie en publicatie
De gebruiker keurt de stijlkaart, representatieve objecten en uiteindelijke kamercompositie visueel goed. Codex kan technische controles zelfstandig uitvoeren, maar zijn eigen 4/5-score geldt niet als gebruikersgoedkeuring. Geen automatische merge of publicatie. Documenteer elke afwijking van dit contract in de PR.
