# Bouwronde 1 — specificaties per centrale vaardigheid

Dit is een inhoudelijk/technisch voorstel, geen nieuwe opgavegenerator. Aanbevolen eerste code-PR: **1a met zes IDs**. Drie aanvullende records zijn als **1b** voorbereid vanwege taal-/modelwerk. De huidige twintig skillIds blijven behouden. Alle tiers en bewijsdrempels zijn experimenteel. Zie het [testplan](acceptatie-en-testplan.md) en het [beoordelingsrapport](../rekenlab-fase38-beoordeling.md).

**Nieuwe beschikbaarheid op main:** PR #65 levert vijf losse ontwerpgeneratoren, waarvan g.003/.004/.006 bij 1a horen. De onderstaande twee varianten en tiergrenzen zijn een aanvullend voorstel, geen beschrijving van die bestaande modules. Hergebruik/adapter en concrete verschillen staan in [recente-getalbegrip.md](recente-getalbegrip.md); de JSON bevat per ID de beschikbaarheidsstatus.

De tiers zijn cumulatieve taakdescriptoren, geen leerjaar of universele leerlingniveaus. Niet iedere hogere-tier-opgave hoeft numeriek moeilijker te zijn; structuur en denkstappen zijn bepalend. Beide benoemde varianten zijn op elke tier geldig met passend eenvoudige parameters. Alle verplichte bewijsstructuren moeten vanaf tier 3 bereikbaar zijn; generator-fallback mag een variant niet stilzwijgend laten verdwijnen. De helper legt per tier toegelaten patronen vast en hoeft geen nieuwe generieke variant-tier-router te introduceren.

## rk.g.003 — 1a

Plaatswaarde bij niet-negatieve gehele getallen tot en met 999999; cijferwaarde, ontbinden/samenstellen en eenvoudig hergroeperen. Geen decimale waarden of vrije getalnaamcorrectie.

Kandidaatfamilie: gf.g.01. Voorgestelde nieuwe runtime-ID: `rk.g.003` (nog niet actief). Varianten: `digit-value`, `place-transform`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–99: eenheden/tientallen; standaardontbinding, samenstellen met gegeven posities, nul heeft waarde nul. |
| 2 | 0–999: honderden en nul op een positie; dezelfde opdrachtvormen met expliciet H/T/E. |
| 3 | 0–9999: wisselende doelpositie, meerdere nulposities en hergroepering zoals 3 honderden + 12 tientallen + 7 eenheden; alle bewijsstructuren bereikbaar. |
| 4 | 0–99999: standaard en niet-standaard ontbinding binnen gegeven plaatswaarden; terug van plaatswaarden naar getal zonder tussenposities te vergeten. |
| 5 | 0–999999: gecombineerde plaatswaardetransformaties met hergroepering over twee posities; eenvoudige ankers blijven mogelijk. |

**Voorkennis:** Cijfernotatie en betekenis van hoeveelheid; g.002 is ondersteuning voor getalnamen, geen beheersingspoort voor een digitaal cijfer. Optellen is alleen nodig voor niet-standaard hergroepering; begin met eenvoudig standaardmateriaal.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 4 kernstructuren: `digit-value`, `decompose`, `compose`, `regroup`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number voor waarde/samenstellen; sequence met expliciete positievolgorde voor volledige ontbinding. Exacte gehele waarden via gedeelde rational/check; nullen blijven als antwoordpositie aanwezig. Geen eis aan specifieke cijferstrategie.

**Kandidaatfoutpatronen:**
- Cijfer genoemd in plaats van cijferwaarde.
- Lege positie weggelaten of posities verschoven.
- Niet-standaard aantallen plaatsgroepen als losse cijfers naast elkaar gezet. Een enkel voorbeeld is alleen kandidaatvermoeden.

**Gerichte tests:**
- Reconstrueer ontbinding onafhankelijk met gehele machten van tien; geen product-helper als oracle.
- Alle doelposities, herhaalde cijfers en interne/eindnullen; 0 en 999999.
- Sequence behoudt lengte en nulposities; verwisselde posities fout behalve werkelijk gelijke waarden.

**Voorbeelden met onafhankelijke verwachte waarden:**
- Waarde van de 7 in 4072 → `70`.
- HTE-waarden van 407, gescheiden met ; → `400;0;7`.
- 3 honderden + 12 tientallen + 7 eenheden → `427`.

## rk.g.004 — 1a

Waarden van gehele niet-negatieve getallen vergelijken en ordenen; geen breuken, decimalen of negatieve waarden. Dezelfde vraag krijgt geen plaatswaardecredit.

Kandidaatfamilie: gf.g.02. Voorgestelde nieuwe runtime-ID: `rk.g.004` (nog niet actief). Varianten: `compare`, `order`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–20: twee waarden vergelijken, korte oplopende/aflopende lijsten en gelijkheid; geen onbekend rekenresultaat vergelijken. |
| 2 | 0–100: verschillend aantal cijfers, nul en getallen met omgewisselde cijfers; lijsten van drie. |
| 3 | 0–1000: zelfde/andere cijfers, eerste beslissende positie verder rechts, drie à vier waarden; alle vijf bewijsstructuren bereikbaar. |
| 4 | 0–10000: nabije waarden met interne nullen, vier à vijf waarden; richting expliciet en afwisselend. |
| 5 | 0–1000000: rangorde met lange gemeenschappelijke prefix, vier tot zes waarden; niet alleen grotere afstand tussen de waarden. |

**Voorkennis:** Plaatswaardebetekenis helpt bij cijfervergelijking; een geldige getallenlijnstrategie blijft toegestaan. Tekens <, = en > in de opdracht toelichten, geen tekenwoordenschat als verborgen rekenfoutdiagnose.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 5 kernstructuren: `less`, `greater`, `equal`, `ascending`, `descending`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** choice met exact symbool voor vergelijken; sequence voor ordenen. Prompt vraagt expliciet <, = of > respectievelijk getallen gescheiden door ;. Ordentaken starten met unieke waarden; geen ordening op weergavetekst. Breuknotatie van dezelfde gehele waarde wordt numeriek gelijk behandeld waar de gedeelde checker dat ondersteunt.

**Kandidaatfoutpatronen:**
- Meer tekens als groter lezen zonder plaatswaarde.
- Alleen eerste cijfer vergelijken.
- Vergelijkingsteken omdraaien of aflopend als oplopend beantwoorden; eerst opdrachtbegrip checken.

**Gerichte tests:**
- Sorteer met onafhankelijk integer-oracle, niet met string-sort.
- Gelijkheid, 0, 99/100, 909/990 en 1009/1090.
- Lijstmultiset klopt en elke waarde komt precies eenmaal voor; startvolgorde geen inhoudsdekking.

**Voorbeelden met onafhankelijke verwachte waarden:**
- 909 … 990 → `<`.
- Orden 1009;1090;1000 oplopend → `1000;1009;1090`.

## rk.g.006 — 1a

Gehele niet-negatieve waarde afronden op opgegeven macht van tien; positieve halve gevallen naar de grotere buur. Contextueel verpakkingen afronden en decimalen blijven aparte doelen.

Kandidaatfamilie: gf.g.01. Voorgestelde nieuwe runtime-ID: `rk.g.006` (nog niet actief). Varianten: `round-direct`, `choose-rounded`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–100 op tientallen; beide buuruitkomsten en exacte veelvouden met duidelijke doeleenheid. |
| 2 | 0–1000 op tientallen of honderdtallen; de afrondingseenheid wisselt, ook overschrijding van een honderdgrens. |
| 3 | 0–10000: beslissend cijfer lokaliseren, verder-rechts-cijfers negeren voor halve grens; lager/hoger/precies-half allemaal bereikbaar. |
| 4 | 0–100000: doeleenheid als expliciete plaatswaarde in korte functionele context; leerling kiest niet zelf de nauwkeurigheid. |
| 5 | 0–1000000: verschillende afrondingseenheden en overgang naar nieuwe leidende plaatswaarde, bijvoorbeeld 999500 naar 1000000 op duizendtallen. |

**Voorkennis:** Plaatswaarde en twee naburige veelvouden; volledige g.004-beheersing geen harde poort. Geen negatieve-getallen- of decimalenkennis vereist.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 3 kernstructuren: `lower`, `upper`, `tie`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number bij direct antwoord; choice kan een uitgeschreven kandidaat laten kiezen via vaste antwoordcode. Onafhankelijke verwachte waarde is k*floor((n+k/2)/k) voor positieve even k, met integerdeling (n+k//2)//k*k. Exacte veelvouden krijgen lower als nulrestgeval en eigen feature remainder=0; geen extra coverageKey die een tie kan vervangen.

**Kandidaatfoutpatronen:**
- Altijd naar boven of naar beneden.
- Naar verkeerd gevraagde plaats afronden.
- Laatste cijfer lezen in plaats van het cijfer naast de doeleenheid.
- Tweemaal achtereen afronden waar één directe afronding gevraagd is.

**Gerichte tests:**
- Voor elke k: m*k+k/2-1, m*k+k/2, m*k+k/2+1; veelvouden en n=0.
- Oracle met gehele deling onafhankelijk van generator; afrondingsuitkomst mag boven het oorspronkelijke getalgebied liggen.
- Bij 1499 op duizend moet 1000 goed zijn; niet eerst op honderd afronden.

**Voorbeelden met onafhankelijke verwachte waarden:**
- 1499 op duizendtallen → `1000`.
- 850 op honderdtallen → `900`.
- 999500 op duizendtallen → `1000000`.

## rk.g.007 — 1a

Feiten en inverse optel-/aftrekrelaties tot en met 20; beschikbaarheid/correctheid zonder claim van memoriseren of snelheid. Deze kleine feiten niet als apart identiek g.008/g.009-bewijs dubbeltellen.

Kandidaatfamilie: gf.g.03. Voorgestelde nieuwe runtime-ID: `rk.g.007` (nog niet actief). Varianten: `direct-fact`, `missing-number`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–5: samenvoegen, verschil en eenvoudige onbekende term; geen negatieve uitkomst. |
| 2 | 0–10: nul, verwisselde addenden en alle onbekendrollen met kleine waarden; geen twee vraagtekens. |
| 3 | 0–20: getalfamilies zonder moeilijke tientaloverschrijding, beide bewerkingen en alle drie onbekendrollen bereikbaar. |
| 4 | 0–20 met tientalovergang; strategie via tien mag als hint worden aangeboden, gebruik ervan wordt niet uit antwoord afgeleid. |
| 5 | Getalfamilies met dezelfde feiten in verschillende rolvragen en zonder contextsteun; één numeriek antwoord, geen nieuwe grotere getallen als enige differentiatie. |

**Voorkennis:** Hoeveelheidsbetekenis en nul; g.001 als mogelijke ondersteuning, geen automatische voorvaardigheidsroute naar een nog niet geïmplementeerde skill. Alleen één onbekende en een unieke oplossing in het afgesproken bereik.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 5 kernstructuren: `sum`, `difference`, `missing-addend`, `missing-minuend`, `missing-subtrahend`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** Alle antwoorden number en geheel 0–20. Plus: a+?=s en ?+a=s zijn dezelfde inhoudsstructuur. Min: ?-b=d en a-?=d hebben verschillende inversehandelingen. Gedeelde checker, ook geldige equivalente getalnotatie. Geen tijdlimiet of nieuwe snelheidsregistratie.

**Kandidaatfoutpatronen:**
- Zichtbare getallen zonder modelkeuze bij elkaar optellen.
- Ontbrekend aftrektal behandelen als ontbrekende aftrekker.
- Nul als leeg antwoord behandelen.
- Fout over tien: aanvullen via tien als hint, geen zekere diagnose.

**Gerichte tests:**
- Alle geordende a,b met a+b<=20 en a>=b binnen 0–20, onafhankelijk brute-force de unieke onbekende controleren.
- Onbekende links/rechts bij plus geen extra contentKey; inversebewerking correct bij min.
- 2+3 en 3+2 zijn niet twee nieuwe feiten, ook niet bij een andere naam in een verhaal.

**Voorbeelden met onafhankelijke verwachte waarden:**
- ? - 8 = 7 → `15`.
- 15 - ? = 8 → `7`.
- 0 + ? = 0 → `0`.

## rk.g.008 — 1a

Gehele optellingen buiten de kleine feiten tot 20; directe som en ontbrekende addend. Strategievarianten dienen hetzelfde hoofddoel, niet een extra eigen mastery-ID.

Kandidaatfamilie: gf.g.04. Voorgestelde nieuwe runtime-ID: `rk.g.008` (nog niet actief). Varianten: `sum`, `missing-addend`.

| Tier | Taakopbouw |
|---|---|
| 1 | Uitkomst 21–100, meestal zonder tientaloverdracht; eenvoudige tientallen en eenheden, onbekende addend mogelijk. |
| 2 | Uitkomst <=100: één tientaloverdracht; compenseren zoals 39+6 of aanvullen wordt aangeboden, maar methode vrij. |
| 3 | Uitkomst <=1000: plaatswaardemenging, enkele/meervoudige overdracht (zoals 299+6) en inverse sommen; alle vier structuren bereikbaar. |
| 4 | Uitkomst <=10000: interne nullen en hergroepering over meerdere posities, gekozen getallen lokken splitsen/compensatie uit. |
| 5 | Uitkomst <=100000: gemengde korte toepassingen en ontbrekende term met selectie van hoogstens één relevant optelverband; geen meerstaps-contextclaim. |

**Voorkennis:** Positieve optelbetekenis; kleine feiten en plaatswaarde als taakgebonden ondersteuning. Bij structureel tekort korte ondersteuning binnen dezelfde skill/tier; de nog niet gebouwde g.001 is geen verplicht extern hulppad.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 4 kernstructuren: `no-carry`, `one-carry`, `chain-carry`, `missing-addend`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number met exact geheel resultaat; onbekende addend berekend uit s-a, niet door een tweede corrector. Directe sommen a+b>20, inversevragen met totale som >20. Positieve/geldige ontbrekende term mag 0 zijn. Geen schriftelijke methode afdwingen.

**Kandidaatfoutpatronen:**
- Tientaloverdracht vergeten.
- Posities verschoven bij splitsen.
- Compensatie maar aan één kant corrigeren.
- In een ontbrekende-termvraag a+s uitrekenen. Herhaald patroon nodig vóór gericht vermoeden.

**Gerichte tests:**
- Onafhankelijke integer-som en uitputtende inversecheck in klein bereik.
- Kettingoverdracht 299+6, nullen 1005+90, ontbrekende addend links/rechts en nulterm.
- Carryclassificatie onafhankelijk uit kolomsommen bepalen; verwisselen/ander verhaal geen extra inhoud.

**Voorbeelden met onafhankelijke verwachte waarden:**
- 299 + 6 → `305`.
- ? + 37 = 82 → `45`.
- 1005 + 90 → `1095`.

## rk.g.009 — 1a

Niet-negatieve gehele aftrekkingen buiten kleine feiten: verschil en beide onbekendrollen. Geen negatieve getallen, vrije algebra of apart beloond strategiegebruik.

Kandidaatfamilie: gf.g.04. Voorgestelde nieuwe runtime-ID: `rk.g.009` (nog niet actief). Varianten: `difference`, `missing-number`.

| Tier | Taakopbouw |
|---|---|
| 1 | Aftrektal 21–100, aftrekker 0..aftrektal; vooral zonder lenen, verschil en onbekendrollen eenvoudig. |
| 2 | Aftrektal <=100 met één tientalwisseling en aanvullen als alternatief; ook verschil 0. |
| 3 | Aftrektal <=1000 met lenen door nul (zoals 400-27); direct en beide inversehandelingen bereikbaar. |
| 4 | Aftrektal <=10000: meerdere nullen en lange hergroepering, nabij elkaar gelegen waarden geschikt voor aanvullen. |
| 5 | Aftrektal <=100000: korte verschil-/aanvulcontext en gemengde onbekendrollen; algoritme vrij, geen negatieve uitkomst. |

**Voorkennis:** Aftrekbetekenis en niet-negatieve volgorde. Optellen kan ondersteuning voor onbekend aftrektal zijn; geen algemeen hard slot op alle optelprocedures.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 5 kernstructuren: `no-borrow`, `one-borrow`, `zero-chain-borrow`, `missing-minuend`, `missing-subtrahend`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number met exacte gehele waarde. a>=b>=0 voor verschil; ?-b=d geeft b+d; a-?=d geeft a-d met 0<=d<=a. Elk item heeft precies één onbekende. Inverse en directe vraag over dezelfde getalfamilie tellen niet als andere numerieke inhoud.

**Kandidaatfoutpatronen:**
- Aftrekker en aftrektal verwisselen.
- Per kolom grootste min kleinste doen.
- Nul bij lenen overslaan zonder de tussenposities te verminderen.
- Bij onbekend aftrektal toch aftrekken in plaats van optellen.

**Gerichte tests:**
- Onafhankelijke integer-difference en optel-invariant b+d=a.
- 400-27, 1000-1, 7002-3985, a-a, a-0 en 0 als toegelaten onbekende.
- Herken zero-chain-borrow uit plaatswaarden, geen automatische methodeclaim.

**Voorbeelden met onafhankelijke verwachte waarden:**
- 400 - 27 → `373`.
- ? - 37 = 45 → `82`.
- 82 - ? = 45 → `37`.

## rk.g.001 — 1b

Aantallen, één-op-één-correspondentie, groeperen en nul; nieuwe afgebakende modelweergave/tekstalternatief nodig.

Kandidaatfamilie: gf.g.01. Voorgestelde nieuwe runtime-ID: `rk.g.001` (nog niet actief). Varianten: `count`, `match-model`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–5 in duidelijke losse objecten, lege verzameling en één-op-één match. |
| 2 | 0–10 met verschillende plaatsing; oriëntatie verandert aantal niet. |
| 3 | 0–20 met gelijke groepjes of tienstructuur, restant expliciet zichtbaar; alle modelstructuren bereikbaar. |
| 4 | 0–50 met tientallenbundels en losse objecten, geen verborgen/overlappende objecten. |
| 5 | 0–100 uit gegeven bundels met dezelfde totale hoeveelheid anders verdeeld; geen snelheid- of fysieke-telclaim. |

**Voorkennis:** Geen verplichte bankvoorvaardigheid; instructie/waarneming toegankelijk maken.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 3 kernstructuren: `empty`, `ungrouped`, `grouped`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number bij tellen, choice-code bij match. Tekstalternatief beschrijft aanwezige objecten/groepen zonder het numerieke eindantwoord te geven. Geen onzichtbare fiches, temporele of motorische scoring.

**Kandidaatfoutpatronen:**
- Een object dubbel/geen keer tellen.
- Aantal groepen aanzien voor totaal.
- Leeg veld verwarren met nul.

**Gerichte tests:**
- Model bevat exact het gevraagde aantal objecten; 0/1/10/20/100.
- Permutatie van objectposities geeft dezelfde contentKey, groepstructuur wel coverage-feature.
- Schermlezer-, toetsenbord- en mobielcontrole op gelijkwaardig doel.

**Voorbeelden met onafhankelijke verwachte waarden:**
- Lege bak, hoeveel fiches? → `0`.
- Twee bundels van tien en vier losse fiches → `24`.

## rk.g.002 — 1b

Cijfernotatie/getalnaam verbinden met gecontroleerde Nederlandse woordgenerator; geen vrije spellingcorrectie of uitspraakmeting.

Kandidaatfamilie: gf.g.01. Voorgestelde nieuwe runtime-ID: `rk.g.002` (nog niet actief). Varianten: `word-to-number`, `number-to-name-choice`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–20: woord naar cijfers en juiste getalnaam kiezen. |
| 2 | 21–99: omgekeerde woordvolgorde eenheden/tientallen en samengestelde namen. |
| 3 | 0–999: honderd/tiental/eenheid met nulposities, alle structuren bereikbaar. |
| 4 | 0–9999: duizend en honderden onderscheiden met eenduidige standaardgetalnamen. |
| 5 | 0–999999: grotere groepen met nulvakken en wisselende woordstructuur; grotere namen niet enige moeilijkheid, dicht bij elkaar liggende afleiders. |

**Voorkennis:** Aantal/cijferbegrip; taalbelasting apart van rekenbegrip volgen.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 3 kernstructuren: `small-name`, `reversed-tens`, `hundreds-or-more`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number voor woord naar cijfers; bestaande choice via numerieke optiecode voor matching. Vrije geschreven getalnaam niet door exact stringmatch afkeuren of als volwaardige productie claimen. Nederlandse woordvormen eerst redactioneel controleren.

**Kandidaatfoutpatronen:**
- Cijfers in woordvolgorde schrijven.
- Nulpositie vergeten.
- Honderd en duizend verwisselen.

**Gerichte tests:**
- Vaste docentgecontroleerde woordenlijst onafhankelijk van de woordgenerator; 0, 12, 23, 101, 1006, 12006.
- Getalnaamvarianten/diakritiek en begrijpelijke prompts; geen grammatica uit correcte cijfers certificeren.
- Opties uniek en geen twee geldige synoniemen als verschillende juiste opties.

**Voorbeelden met onafhankelijke verwachte waarden:**
- Twaalfduizend zes in cijfers → `12006`.
- Drieëntwintig in cijfers → `23`.

## rk.g.005 — 1b

Gehele waarden op een expliciet gedefinieerde getallenlijn aflezen/aanvullen; eigen integer-line-presentatie, geen nieuwe sleepcomponent noodzakelijk.

Kandidaatfamilie: gf.g.02. Voorgestelde nieuwe runtime-ID: `rk.g.005` (nog niet actief). Varianten: `read-mark`, `missing-label`.

| Tier | Taakopbouw |
|---|---|
| 1 | 0–20 met eenheidsstappen en alle referentie-eindpunten. |
| 2 | 0–100 met stappen 2, 5 of 10 en expliciet beginpunt. |
| 3 | Bereik <=1000 met niet-nul-begin, ontbrekende tussenlabels en stap bepalen; alle structuren bereikbaar. |
| 4 | Schalen met spaarzame labels en gegeven gelijkmatige intervallen; gehele stap uit bereik/intervalaantal afleiden. |
| 5 | Lijnen met grotere getallen tot 1000000 maar korte zichtbare uitsnede, verschil tussen positie en waarde essentieel; geen negatieve/decimale coördinaten. |

**Voorkennis:** Volgorde, plus/min en gelijke intervallen taakgebonden; geen verplichte algemene sorteerbeheersing.

**Inhoudelijk bewijs:** minimaal 6 verschillende inhoudssleutels en alle 3 kernstructuren: `read-mark`, `missing-label`, `infer-step`. De toegelaten coverageKey-verzameling is precies deze eindige lijst. minStructures is de volledige cardinaliteit: daardoor kan geen andere substructuur een ontbrekend kerntype vervangen.

De bestaande voorwaarden blijven daarnaast gelden: tier ≥3, minstens 12 antwoorden in venster 20, 85% juist en 70% zelfstandig, twee varianten. Inhoudssleutels/structuren tellen uitsluitend bij goede eerste antwoorden zonder hint op of boven de actuele tier. Dit zijn bestaande experimentele engine-instellingen, geen onderwijskundig gevalideerde norm. De grens kan pas na beoordeling en kleine proef worden aangescherpt.

**Antwoordcontrole:** number voor waarde/label/stap, exact geheel. Nieuwe presentatiedata start/end/step/markIndex met hoogstens 21 intervallen. Bestaande fraction-numberline begint bij 0 en is niet zonder adapter geschikt; tekstalternatief geeft schaalgegevens en markering, niet de eindwaarde.

**Kandidaatfoutpatronen:**
- Streepjes als waarde tellen.
- Nul als ongegeven begin aannemen.
- Aantal streepjes verwarren met aantal intervallen.

**Gerichte tests:**
- Assert (end-start)%step=0, begrensd intervalaantal en start<=mark<=end.
- Onafhankelijke waarde start+index*step; geen pixelmeting als rekenoracle.
- Twee schalen met dezelfde markeerindex geven verschillende waarden; toegankelijk alternatief en visueel model consistent.

**Voorbeelden met onafhankelijke verwachte waarden:**
- Begin 20, stap 5, markering na 3 intervallen → `35`.
- Van 20 tot 60 in 8 intervallen, stap? → `5`.
