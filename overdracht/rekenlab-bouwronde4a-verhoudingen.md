# Rekenlab bouwronde 4A — verhoudingen (ontwerp en uitvoerplan)

Status: concept ter beoordeling. Dit document activeert geen nieuwe vaardigheden en verandert niets aan `site/`, leerlingvoortgang of de Rekenhuis-koppeling.

## Aanleiding
Rekenlab heeft 36 actieve vaardigheden na PR #121; het proef- en acceptatiepakket voor fase 3A staat op main via PR #174. De docent heeft in gesprek gemeld dat de begeleide proef is geslaagd. Er zijn in deze PR **geen** individuele anonieme proefwaarnemingen aangeleverd of gevalideerd: het formele brede GO volgens `overdracht/rekenlab-fase3a/bevindingen.md` wordt daarmee niet stilzwijgend geclaimd.

De huidige ontwerpbank `overdracht/rekenlab-vaardighedenbank-ontwerp/matrix.md` is het vertrekpunt; dit document maakt **geen** leerjaar-/1F-/2F-certificering van voorlopige tiers.

## Inhoud en volgorde van bouwronde 4A

| ID | Vaardigheid (ontwerpbank) | Te meten handelingen | Startanker ontwerpbank |
| --- | --- | --- | --- |
| rk.v.001 | Verhoudingstaal en referentiegrootheid | deel-deel vs deel-geheel; juiste referentiegeheel aanwijzen | po5 |
| rk.v.002 | Gelijkwaardige verhoudingen herkennen | factorrelatie herkennen; gelijke verhouding kiezen, geen verschilregel | po6 |
| rk.v.003 | Een verhoudingstabel schalen | beide kolommen/rijen met dezelfde factor schalen; tussenstappen | po6 |
| rk.v.004 | Eenheidswaarde berekenen | naar één eenheid terugrekenen; vanuit één naar veelvoud | po6 |

Vier nieuwe kandidaatvaardigheden, elk vijf voorlopige moeilijkheidstiers en minimaal twee inhoudelijk verschillende handelingen/varianten. De doelgroep omvat PO-bovenbouw en vmbo BB/KB/GL/TL; tiers zijn per vaardigheid, geen automatische leerjaren. Aansluiting op bestaande rekenvaardigheden is diagnostisch en taakgebonden: ontwerpverwijzingen naar nog niet actieve rk.g.-IDs mogen nooit harde blokkades worden.

## Didactische ontwerpeisen

- Varieer de *denkhandeling*, niet alleen de getallen. Een eenvoudige kale verhouding, een tabel en een betekenisvolle context zijn alleen aparte dekkingsstructuren indien het vereiste inzicht daadwerkelijk verschilt.
- Maak bij deel-deel expliciet dat de referentie anders is dan bij deel-geheel; bijvoorbeeld 2 rode en 3 blauwe van 5 totaal.
- Bij gelijkwaardige verhoudingen worden beide delen met dezelfde factor vermenigvuldigd of gedeeld. Gebruik afleiders die ten onrechte een gelijk verschil aanhouden.
- Bij verhoudingstabellen kunnen leerlingen beide grootheden met dezelfde factor schalen; laat ook tussenstappen (bijvoorbeeld via 1, 2 of 10) toe.
- Bij eenheidswaarde is eerst de waarde van één eenheid het leerdoel; controleer dat een antwoord niet alleen een gok naar de eindwaarde bewijst.
- Gebruik herkenbare contexten: recepten, aantallen, prijzen per stuk, lengtes, en mengsels, zonder niet-noodzakelijke teksten. Behoud verschillende taalregisters passend voor PO en vmbo, niet infantiliserend.
- Reken met exacte rationale getallen/geschaalde integers, gebruik kommaweergave voor decimalen, en onderscheid exact antwoorden van expliciet afronden.
- Specifieke hints per foutpatroon; drie oplopende hints en uitleg. Hulp en verbeterpogingen geven geen zelfstandig eerste-antwoordbewijs.
- Geen dubbele credit met bestaande `b.quantity` of toekomstige `rk.v.006`. Iedere opgave heeft één primaire skill-ID.
- Zorg voor mobiel bruikbare invoer, de bestaande centrale corrector en toegang via toetsenbord en touch.

## Veilige technische uitvoering

1. Lees actuele main, `AGENTS.md`, `bronnen/rekenlab/LEESMIJ.md`, ontwerpbank, fase 3A/3A-afronding, eerdere bouwrondes, generator-, sessie-, versie- en testcontracten.
2. Bouw eerst **niet-geactiveerde**, zelfstandige generatoren in `bronnen/rekenlab/bouwronde4a/` op een eigen implementatiebranch.
3. Test exactheid met een onafhankelijk rekenorakel, deterministische seeds, alle vijf tiers en varianten, gesloten `contentKey`/`coverageKey` en foutpatronen.
4. Lever een dekkingsmatrix, 20–40 representatieve opgaven met juiste antwoorden, drie hints en toelichting voor docentbeoordeling.
5. Laat een aparte integratie-PR de runtimevaardigheden, `.mjs`-bronnen, gebouwde `.js`-modules, mobiele interface, historische versiecohorten en G1/G2/G3 aansluiten. De 36 bestaande vaardigheden en eerdere seeds/saves moeten byte-exact reproduceerbaar blijven.
6. Wijzig het resultaatcontract 1.0, Rekenhuis-beloningen en andere apps niet; maak geen automatische merge/publicatie bij onvolledige checks.
7. Documenteer eerst inhoudelijke besluiten over gelijke verhouding vs verhoudingstabel, het zelfstandig vaststellen van de referentiegrootheid, en gebruik van hints als bewijs.

## Acceptatiecriteria

- Vier nieuwe IDs aantoonbaar bereikbaar, vijf tiers per ID, alle bedoelde dekkingsstructuren mogelijk in korte reeksen; geen valse beheeringsclaim door identieke inhoud of hints.
- Antwoorden reproduceerbaar en exact; afleiders geldig en ondubbelzinnig; foutfeedback doet een concrete volgende stap voorstellen.
- Bestaande model- en browserregressies, versiefixtures, opslag/herstel, touch/toetsenbord en Rekenlab→Rekenhuis blijven groen op definitieve commit.
- Beoordeel apart of eerdere fase 3A-proefwaarnemingen formeel vastgelegd en geduid moeten worden. Niet automatisch concluderen dat PO en vmbo hiermee genormeerd zijn.
- Maak na afzonderlijke integratie eventueel 40 actieve vaardigheden; huidige productie blijft tot dan op 36.

## Voorgestelde vervolgvolgorde (nog geen implementatie)

- 4B: `rk.v.005` (evenredig/niet-evenredig), `rk.v.006` (breuk van hoeveelheid; overlap bestaande `b.quantity` beoordelen), `rk.v.007` (geheel uit deel), `rk.v.008` (breukfactor).
- 4C: `rk.v.009` t/m `rk.v.013` (procentbegrip, notaties, deel/geheel).
- 4D: `rk.v.014` en verder (procentuele veranderingen, inclusief vmbo-verdieping); exacte scope na 4C bepalen.

Geen wijzigingen aan productiecode of workflows in deze voorbereidings-PR.
