# Homepage B2 — toekomstig vakkenpalet

Status: ontwerpvoorstel ter beoordeling, 24 oktober 2026. **Geen wijziging aan de actuele catalogus, site of vakkleuren.**

## Bestaande kleuren (behouden)

| Vak | Kleur |
|---|---|
| Rekenen | `#0e7490` (nog proefstatus volgens ontwerpstandaard) |
| Wiskunde | `#1d4fd8` |
| Natuurkunde | `#c2410c` |
| Scheikunde | `#6d28d9` |
| Biologie | `#15803d` |
| Aardrijkskunde | `#7a5a12` |
| Engels | `#be185d` |

## Vier gereserveerde vakken (voorlopige kleuren)

| Vak | Voorstel | Aandachtspunt |
|---|---|---|
| Nederlands | `#b45309` | Nabij Aardrijkskunde: visueel testen |
| Geschiedenis | `#475569` | Neutrale leisteenkleur, herkenbaarheid testen |
| Duits | `#7c3aed` | Nabij Scheikunde: alternatieve tint onderzoeken |
| Frans | `#db2777` | Nabij Engels: alternatieve tint onderzoeken |

De hexwaarden zijn **niet goedgekeurd als definitieve vakkleuren**. Controleer alle kleuren samen op onderscheid, WCAG 2.2 AA-contrast van tekst en focus, kleurenzienstoornissen en leesbaarheid op mobiel. Vaknaam blijft zichtbaar; kleur is nooit het enige onderscheid.

## Toekomstige vakgroepen (alleen interne voorbereiding)

- Rekenen en wiskunde: Rekenen, Wiskunde.
- Natuurwetenschappen: Natuurkunde, Scheikunde, Biologie.
- Mens en maatschappij: Aardrijkskunde, Geschiedenis; optioneel Economie en Maatschappijleer.
- Talen: Nederlands, Engels, Duits, Frans.
- Technologie: optioneel Informatica.

Geen groepskoppen toevoegen aan de huidige homepage. Het huidige vakkenraster blijft behouden. Nieuwe vakken pas registreren in `window.VAKKEN` als ze inhoud krijgen in `window.ONDERDELEN`; `homepage.js` toont uitsluitend vakken met catalogusitems. Behoud alle bestaande vak-ID's, hashlinks en app-paden.

## Vervolg

1. Vergelijk definitieve alternatieven voor Duits en Frans met de bestaande kleuren.
2. Toets contrast en onderscheid van het gehele palet.
3. Leg na eigenaarstoestemming de definitieve kleuren vast in de centrale ontwerpstandaard.
4. Voeg een nieuw vak pas toe bij een daadwerkelijk ontwikkeld en getest onderdeel.

## Eerste objectieve contrastcontrole — 24 oktober 2026

De voorgestelde accentkleuren zijn getoetst met de WCAG-relatieve luminantieformule tegen wit (`#ffffff`) en donkerblauw (`#16233b`). Waarden hieronder zijn afgerond; **dit is geen volledige visuele of toegankelijkheidsaudit**.

| Vak | Accent | Contrast op wit | Contrast met donkerblauw |
|---|---|---:|---:|
| Rekenen | #0e7490 | 5,36:1 | 2,93:1 |
| Wiskunde | #1d4fd8 | 6,64:1 | 2,36:1 |
| Natuurkunde | #c2410c | 5,18:1 | 3,03:1 |
| Scheikunde | #6d28d9 | 7,10:1 | 2,21:1 |
| Biologie | #15803d | 5,02:1 | 3,13:1 |
| Aardrijkskunde | #7a5a12 | 6,37:1 | 2,47:1 |
| Engels | #be185d | 6,04:1 | 2,60:1 |
| Nederlands (voorstel) | #b45309 | 5,02:1 | 3,13:1 |
| Geschiedenis (voorstel) | #475569 | 7,58:1 | 2,07:1 |
| Duits (voorstel) | #7c3aed | 5,70:1 | 2,75:1 |
| Frans (voorstel) | #db2777 | 4,60:1 | 3,42:1 |

**Conclusies:**
- Alle elf kleuren halen op een witte achtergrond numeriek minimaal 4,5:1 voor normale tekst. Frans heeft de kleinste marge (4,60:1); daarom niet zonder extra controle als kleine tekstkleur toepassen.
- Geen van deze accentkleuren haalt 4,5:1 tegen donkerblauw. Houd de vaknaam in de bestaande donkerblauwe tekst op witte tegels; gebruik de kleur als accent, niet als donkere achtergrond met donkerblauwe tekst.
- Het contrast tussen twee *verschillende* accentkleuren is **geen betrouwbare maat voor kleuronderscheid**. Voor visuele gelijkenis en kleurenzienstoornissen is een aparte vergelijking nodig.
- De mogelijke botsingen Nederlands/Aardrijkskunde, Duits/Scheikunde en Frans/Engels zijn nog niet opgelost. Geen definitieve kleurkeuze of wijziging aan `site/onderdelen.js` op basis van deze berekening.

### Visuele acceptatie vóór implementatie

Controleer alle elf vaktegels samen bij normale grootte en op een iPhone, met kleurenblindheidssimulaties (ten minste deuteranopie en protanopie), focus- en hovertoestanden en zonder kleur als enige onderscheid. Laat de eigenaar daarna pas de vier nieuwe kleuren goedkeuren.

## Tweede controle: drie alternatieven

In `HOMEPAGE-B2-KLEURPROEF.html` staan de oude voorstellen naast de volgende alternatieven. Berekend contrast tegen wit:

| Vak | Eerste voorstel | Contrast op wit | Alternatief | Contrast op wit |
|---|---|---:|---|---:|
| Nederlands | #b45309 | 5,02:1 | #9f1239 | 8,02:1 |
| Duits | #7c3aed | 5,70:1 | #3f6212 | 7,08:1 |
| Frans | #db2777 | 4,60:1 | #0f766e | 5,47:1 |

**Belangrijke beperking:** de alternatieven zijn niet noodzakelijk beter als *geheel*: Nederlands-bordeaux nadert Engels-roze, Duits-olijf nadert Biologie-groen en Frans-petrol nadert Rekenen-petrol. Een voldoende contrastwaarde met wit betekent niet dat twee vakkleuren goed te onderscheiden zijn. Daarom **geen van de alternatieven definitief vastleggen** zonder visuele acceptatie van het gehele raster.

### Beslispunt

Deze PR kan als **onderzoeksdocumentatie** worden samengevoegd zonder een kleurkeuze te maken. Het opnemen van nieuwe vakken in de catalogus en het wijzigen van huidige kleuren blijven uitdrukkelijk buiten scope. Visuele goedkeuring is nodig voordat nieuwe vakken worden ingevoerd.

## Nieuwe ontwerprichting: kleurenfamilies (24 oktober 2026)

De eigenaar heeft ingestemd met onderzoek naar een **samenhangend kleurensysteem per vakgroep** in plaats van uitsluitend maximaal verschillende losse vakkleuren. Daarmee zijn de individuele nieuwe kleuren in de tabellen hierboven uitsluitend historische proefvarianten, **niet het definitieve palet**.

Voorlopige groepering: Rekenen en wiskunde; Natuurwetenschappen; Talen; Mens en maatschappij; eventueel Technologie. Vakken binnen een groep krijgen verwante tinten, maar blijven herkenbaar door hun altijd zichtbare vaknaam. Antraciet moet expliciet als optie worden meegenomen, zonder te veel te lijken op de donkerblauwe algemene tekstkleur of de tegel 'Alles'.

**Nog te beslissen vóór uitvoering:** groepskleuren en onderlinge tinten; toegankelijkheidscontrole op tekstcontrast en zichtbare selectie; vergelijking van de volledige desktop- en mobiele homepage; migratie van bestaande vakkleuren. Bestaande kleuren en catalogus niet wijzigen totdat de eigenaar het complete nieuwe palet heeft goedgekeurd.
