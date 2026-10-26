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

## Methodevergelijking — Chemie Overal 6 vwo, vijfde editie
De methode is nu **visueel geraadpleegd** via de aangeleverde PDF (de PDF bevat vooral pagina-afbeeldingen). Inhoudsopgave: hoofdstuk 18 *Accu's en brandstofcellen*, §18.3 *Accu's en duurzaamheid*, §18.4 *Energietransitie*.

- **Gedrukte p. 123, PDF-p. 124:** definities van energiedichtheid en energiekwaliteit; tabel met energiedichtheid van verschillende energiedragers per massa en per volume; illustraties van elektrisch vervoer. Relevantie: bestaande werkvorm **Vergelijken** met MJ/kg en MJ/L sluit didactisch aan, maar gebruikt **fictieve** gegevens en reproduceert de methodegegevens niet.
- **Gedrukte p. 124, PDF-p. 125:** *kwaliteit van energie*, energieomzettingen en verlies aan bruikbare energie; foto van elektrisch rijden bij winterkou. Voorstel voor vervolgvisualisatie: bruikbare energie naast verliesstromen zichtbaar maken en uitleg over energiekwaliteit toevoegen, zonder rendement gelijk te stellen aan energiedichtheid.
- **Gedrukte p. 125, PDF-p. 126:** *keuze voor een energiebron in het vervoer*, *waterstof als energiedrager* en brandstofcelreacties. Voorstel: vervoerkeuze met gescheiden criteria (massa, ruimte, rendement én herkomst van energiedrager). De huidige keuzeoefening beoordeelt alleen de expliciet gekozen numerieke grootheid.
- **Gedrukte p. 126, PDF-p. 127, voorbeeld 18.4:** berekening rond waterstof versus benzine voor een voertuig, uitgaande van expliciet opgegeven massa/dichtheid/verbrandingsenergie. Mogelijke eigen interactieve vervolgoefening: *zelfde rijtaak, energiehoeveelheid, hoeveelheid brandstof en opslagvolume*, met alle gegevens rechtstreeks uit de opgave of met duidelijk aangegeven fictieve cijfers.
- **Gedrukte p. 129, PDF-p. 130:** opgaven over mengbrandstoffen, waterstofmassa, voertuigen en de energieketen; geschikte bron van zelfstandige, analoog opgebouwde oefenvormen. Geen letterlijke overname van opgavetekst of afbeelding.

**Belangrijk:** de gekozen A/B/C-opslagcasussen zijn nadrukkelijk fictief, niet de meetwaarden uit de methode. Een interactieve vergelijking met werkelijke energiedragers vraagt aparte validatie van systeemgrenzen en energie-inhoud. Geen afbeeldingen uit het boek kopiëren; eigen visualisaties ontwerpen.

## Zelfstandige visualisatie vervoer, geïnspireerd op voorbeeld 18.4
Nieuwe werkvorm **Vervoer** toegevoegd met dezelfde nuttige energievraag voor waterstof en benzine, fictieve waarden van chemische energie-inhoud, dichtheid en afzonderlijke rendementen. Onafhankelijke kern `energie-vervoer.mjs` controleert of de chemische energievraag, massa en volume consistent zijn en weigert ongeldige waarden. Leerling kan de nuttige energievraag wijzigen en ziet de tabel bijwerken. De fictieve dichtheid van waterstof is géén tankspecificatie en geldt uitsluitend voor deze rekenoefening. Nog niet volledig Node- en browsergetest, dus PR blijft in review en niet voor publicatie.

## Visuele vervoervergelijking
Afzonderlijke horizontale balkdiagrammen toegevoegd voor brandstofmassa (kg) en opslagvolume (L). Per grootheid een eigen schaal, dezelfde uitkomsten als de tabel en rekenkern. Responsieve weergave met tekstwaarden. Werkelijke browser- en toegankelijkheidscontroles nog open; geen livepublicatie.

## Acceptatieronde PR #227
Onafhankelijke vervoerkern daadwerkelijk met 180, 360 en 720 MJ doorgerekend in JavaScript; massa, volume en chemische energie schalen correct. Nieuwe Playwright-Chromium-test `energie-vervoer-browser.py` toegevoegd voor 1440/768/390 px, invoerwijziging, diagrammen, tabbediening, paginabrede overflow en JavaScript-consolefouten. **Browser-script nog niet uitgevoerd**; niet mergeklaar totdat ook volledige Node- en browsercontroles aantoonbaar groen zijn. Geen livewijzigingen.
