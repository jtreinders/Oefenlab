# Releaseplan — Kwadratische Vergelijkingenlab (3 vwo)

Status: uitvoeringsplan, 24 oktober 2026. **Geen vrijgave of publicatiebesluit.** Centrale integratie: PR #150, branch `integratie/kwadratische-149-148`. Lees eerst `AGENTS.md`, `overdracht/ONTWERPSTANDAARD.md`, `overdracht/kwadratische-vergelijkingen-leerdoelen.md`, `overdracht/kwadratische-vergelijkingen-vervolgontwerp.md` en `overdracht/kwadratische-eindcontrole-pr150.md`. Het leerboek hoofdstuk 4 is inhoudelijke referentie, niet een bron om letterlijk te reproduceren.

## Definitie van klaar
De site is pas klaar wanneer (a) alle zes leerdoelen aantoonbaar door uitleg én zelfstandig oefenen zijn gedekt, (b) een leerling zelf grafieken van ingevoerde formules kan tekenen en lezen, (c) de volledige testset slaagt, (d) de eigenaar de didactiek en interface goedkeurt, en (e) de productie-URL na deployment op echte apparaten is gecontroleerd. Een merge of geslaagde CI is geen bewijs van publicatie.

## Leerdoelen en vereiste modules
1. **Ontbinden in factoren:** nulproductregel, buiten haakjes halen, merkwaardige producten, eerst herleiden; afzonderlijke uitleg en stapsgewijze oefening.
2. **Kwadraat afsplitsen:** visuele oppervlaktemodel-animatie/tekening en algebraïsche stappen, inclusief `a≠1`, halve coëfficiënten, 0/1/2 reële oplossingen.
3. **Abc-formule:** coëfficiënten identificeren, discriminant, formule correct invullen, exact antwoord en afronden wanneer gevraagd.
4. **Discriminant:** apart oefenonderwerp: D berekenen en 0/1/2 reële oplossingen voorspellen, ook zonder de oplossingen te berekenen.
5. **Methode kiezen:** verschillende geldige methoden accepteren; efficiëntie apart terugkoppelen, nooit een correcte alternatieve methode als wiskundig fout markeren.
6. **Gemengde opgaven:** zonder vooraf bekende methode, oplopende moeilijkheid en variatie in coëfficiënten, wortels en vergelijkingsvormen.

Ondersteunende vaardigheden: bordjes/worteltrekken, haakjes, herleiden, nulproductregel, merkwaardige producten, exacte antwoorden en controleren. Contextopgaven met lengte, tijd en oppervlakte vragen expliciet naar geldige domeinen en eenheden.

## Paginastructuur en UX
- Per hoofdonderwerp een eigen, herkenbaar onderwerpdeel met **Uitleg** en **Oefenen**. De werkvorm **Vrij proberen** is gezamenlijk beschikbaar voor alle onderwerpen. De gebruiker kan direct naar een onderwerp springen zonder de andere onderwerpen door te lopen.
- Uitleg is geen tekstsamenvatting: minimaal één volledig uitgewerkt voorbeeld met genummerde algebraïsche stappen, een tweede voorbeeld met andere oplossingsstructuur, een typische denkfout met correctie en een concrete overgang naar oefenen. Bij kwadraat afsplitsen een vierkantmodel met algebraïsch correcte oppervlakten.
- Oefenen laat de leerling bij de hoofdmethoden relevante tussenstappen zelf invullen of kiezen; feedback is specifiek voor de fout. Hints lopen van aanpak via tussenstap naar uiteindelijk het antwoord. Alleen eerste keer goed zonder hulp telt als zelfstandig beheerst.
- De grafiek heeft zichtbare x- en y-as, maatverdeling en numerieke labels; gelijke schaal waar didactisch nodig, voldoende contrast en leesbare nulpunten. De leerling kan zelf `a`, `b`, `c` voor `y=ax²+bx+c` instellen én zelf formules invoeren; een invoerfout geeft begrijpelijke feedback. Ondersteun minstens één of meerdere parabolen en een horizontale lijn `y=k` om snijpunten te onderzoeken.
- Bewaar invoer bij onderwerp-/tabwissels, zoals de ontwerpstandaard voorschrijft. De huidige PR #150 bewaart niet alle onafgemaakte opgaven bij herladen: expliciet oplossen of als beperking laten beoordelen vóór release.
- Lichte Oefenlab-stijl; Nederlands 3-vwo-niveau; toegankelijk toetsenbord en mobiele schermen. Geen methode-/uitgeververmelding in de leerlinginterface.

## Uitvoering in gecontroleerde fasen
**Fase 0 — integratie veiligstellen.** Houd #150 als canonieke integratie. Verifieer of #151 al is overgenomen (volgens eindcontrole wel), behoud nul-oplossingenkeuze. Niet #148/#151 afzonderlijk over de geïntegreerde pagina mergen. Leg huidige tests en ontbrekende dekking vast. Geen publicatie.

**Fase 1 — inhoud en navigatie.** Maak onderwerpgerichte pagina- of sectienavigatie met per onderwerp Uitleg/Oefenen en gezamenlijke Vrij proberen. Schrijf alle voorbeelden en oefendoelen uit. Test tabwissels, bewaarde invoer en 390/768/1280/1920 px.

**Fase 2 — stapsgewijs algebra oefenen.** Ontbinden, kwadraat afsplitsen, abc-formule en discriminant: invoer/controle per tussenstap, foutdiagnose en hints. Voeg opgaven toe met breuken, irrationale wortels, D<0, D=0, D>0 en negatieve a. Maak wiskundige property-tests voor elke generator en parser.

**Fase 3 — methodekeuze en toepassingen.** Gemengde generator, meerdere geldige oplossingsroutes, efficiëntiefeedback, contextopgaven met eenheden/domeinrestricties. Per leerdoel aparte beheersingsindicator en tests.

**Fase 4 — grafiek en vrij proberen.** Eigen formule-invoer, assen met cijfers, automatisch passend venster, duidelijke nulpunten, snijpunten met `y=k`, vergelijking grafiek/algebra. Test ook ongeldige formules en `a=0` expliciet.

**Fase 5 — acceptatie.** Laat onafhankelijke reken- en browsercontroles slagen: `rekenen.test.cjs`, `exact-integratie.test.cjs`, `eindcontrole.test.cjs`, gerichte Playwright, `tools/controleer.py` en `tools/browsertest.py`. Voeg tests toe voor nieuwe modules, geen dubbele score, toetsenbord, focus, schermlezer, mobiele Safari en visuele grafiekcontrole. Loop alle zes leerdoelen met minstens twee representatieve opgaven per doel na. Eigenaar beoordeelt inhoud en beelden.

**Fase 6 — release en productiecontrole.** Pas na expliciet akkoord: merge de afhankelijke PR-keten in gecontroleerde volgorde (#145/#146 optioneel, #149 → #150 → #147 → #144 volgens `kwadratische-eindcontrole-pr150.md`), **maar controleer bases, conflictsituatie en tests opnieuw bij gewijzigde commits**. Voeg catalogusregistratie/kaartafbeelding toe in afzonderlijke, geautoriseerde PR. Verifieer dat de GitHub-publicatieworkflow daadwerkelijk draait; controleer vervolgens de productie-URL op correcte versie, alle assets, alle werkvormen, echte iPhone/Safari en desktop. Als deploy faalt: geen 'gepubliceerd' melden.

## Releasepoort
| Poort | Bewijs | Status bij opstellen |
| --- | --- | --- |
| P0 bestaande integratie technisch getest | Eindcontrole #150 | Gedocumenteerd geslaagd op oude scope |
| P1 zes leerdoelen volledig in uitleg/oefening | Inhoudsmatrix + docentacceptatie | Open |
| P2 tussenstappen, variatie, grafiekformule-invoer | Featuretests en visuele beoordeling | Open |
| P3 regressie, toegankelijkheid en apparaten | CI + handmatige tests | Open |
| P4 eigenaar akkoord en merge/deploy | PR's, workflow en releasebesluit | Open |
| P5 live controle op jtreinders.nl | Productie-URL, datum en testresultaat | Open |

## Samenwerking en afbakening
Codex en Claude mogen niet gelijktijdig dezelfde bestanden bewerken. Werk per fase op een eigen branch/PR en integreer alleen na beoordeling. Geen ongeteste wijzigingen rechtstreeks op main. Houd bij elk fase-PR een lijst bij van gewijzigde bestanden, testbewijs en resterende punten. Publicatie blijft afhankelijk van expliciete eigenaarstoestemming.
