# Elektrochemielab — energiedichtheid en rendement, vervolgronde

## Opgenomen in PR #214
- Vijfstaps examencasus met fictieve gegevens: kWh omzetten, MJ/kg, opslagrendement, nuttige energie, ketenrendement.
- Bij `Vrij proberen` een interactieve horizontale SVG-energiestroom: start 100 MJ, energie na omzetting 1, nuttige energie na omzetting 2.
- Afzonderlijke verlieswaarden per omzetting, tekstueel uitlegbaar en via de twee rendementvelden te wijzigen.
- Ongeldige rendementinvoer wordt afgewezen door de bestaande `chainEfficiency`-kern. Labels verdwijnen uit balken die te smal zijn; tekstfeedback houdt de exacte waarden leesbaar.
- Bestaande drie werkvormen en alle rekenoefeningen behouden; vierde werkvorm `Examencasus` toegevoegd.

## Voor acceptatie
1. Node-test `node --test bronnen/elektrochemielab/energiekern.test.mjs bronnen/elektrochemielab/energie-casus.test.mjs` daadwerkelijk draaien.
2. Browsertest op mobiel, tablet en desktop; controleer invoervelden, energiebalken en tabwisseling.
3. Controle op contrast en grote tekstwaarden en 0–100%-grenzen.
4. Visuele afstemming op Daniellcel uit PR #206.
5. Geen publicatie totdat PR #214 gevalideerd is; PR #201 blijft concept.

## Vergelijken toegevoegd
Nieuwe vijfde werkvorm vergelijkt drie fictieve opslagmethoden op teruggeleverde MJ, rendement, MJ/kg en MJ/L bij gelijk begin van 10 MJ. Bewust geen ongegronde werkelijke materiaalgegevens. Onafhankelijke berekeningsmodule `energie-vergelijken.mjs` en Node-test toegevoegd. Browser- en Node-tests nog uit te voeren; PR blijft draft.

## Interactieve toepassingskeuzes
Drie fictieve contexten toegevoegd: minimale massa, minimaal volume en minimale energieverliezen. Onafhankelijke module `energie-keuze.mjs` gebruikt `energie-vergelijken.mjs` als rekenbron; feedback legt uit welke grootheid relevant is. Reguliere keuzeoefeningen en 6-vwo-examencasus blijven bestaan. Test toegevoegd, nog niet uitgevoerd.

## Methodereferentie
Het aangeleverde pdf-leerboek `Leerboek scheikunde 6vwo(1).pdf` is gelokaliseerd. Doorzoekbare tekst leverde geen treffers op voor energiedichtheid/rendement/brandstofcel. Er is dus **nog geen concrete figuur of boekopgave geverifieerd**. Geen methodegebonden feitelijke claims aan de UI toegevoegd. Na visuele beoordeling van hoofdstuk 18: bepaal welke figuren didactisch geschikt zijn voor eigen, niet gekopieerde interactieve visualisaties (energieketen/Sankey, energieopslag per massa of volume, laad-ontlaadcyclus, vergelijking vervoertoepassingen). De genoemde mogelijkheden zijn voorstellen, geen bewezen inhoud uit het leerboek.
