# Buffers 6 vwo — integratie en publicatiecontrole

Datum: 25 oktober 2026. Branch: `codex/buffers-v13-integratie`.
Uitgangspunt: actuele main `1fc556777a0cb1ab1dc038277529fa1399e2dd2e`.
Status: technisch gecontroleerde proefversie in implementatie-PR [#199](https://github.com/jtreinders/Oefenlab/pull/199); niet gemergd of gepubliceerd. Docentacceptatie staat open.

## Herkomst en samenwerking

Geïntegreerd uit `Buffers_6vwo_interactieve_simulatie_v1-3.zip` van de gebruiker.
SHA-256: `427f3208245159a3f5d8b729f3def8a220f0b16d0b82fbf9b163ae4f7169c261`.
De eerste integratiecommit bewaart de volledige oorspronkelijke code en tests.
Alle oefeningen zijn voortgezet; geen vervangende app vanaf nul gebouwd.

AGENTS.md, de overdrachten van Titreerlab, Formulelab en Reactielab, hun huidige
HTML, gedeelde opmaak/lettertypen en de drie documenten uit ontwerp-PR #196 zijn
geïnspecteerd. PR #196 is een aparte documentatiebranch en blijft intact; deze
implementatiebranch is rechtstreeks van actuele main gemaakt. Andere open PR's
betreffen Elektrochemielab, Rekenlab, Weerlab en homepageontwerp. Geen overlap met
Buffers en geen wijzigingen of merges in die branches. Geen gedeelde bestanden,
andere labs, workflows of tools gewijzigd.

## Bestandsstructuur

- `bronnen/buffers/index.html`: HTML/opmaak, gebruikt Oefenlab-variabelen en lokale fonts.
- `app.mjs`: interactie, oefenroutes, voortgang, visualisaties en actuele berekeningen.
- `buffer-engine.mjs`: massa-/ladingsbalans, water, mono-/polyprotische systemen.
- `rekenleerpad.mjs`: tien numerieke vaardigheden op drie niveaus.
- `verdieping.mjs`: vier contexten, dertien gecontroleerde tussenstappen.
- `examenopgaven.mjs`: vier opgaventypen, adaptieve hulp en eindantwoordselectie.
- `gecombineerde-casus.mjs`: zeven stappen van zuur-basepaar tot verklaring.
- `redeneren.mjs`: afzonderlijke vragen over chemische redeneringen.
- `structuren.mjs`: acht paren met schematische 2D-structuren en protonmarkering.
- `grafieken.mjs`: gedeelde gegevens voor samenstellingsscan/toevoegingsreeks en marker.
- `bronwaarden.mjs`: literatuurverwijzingen en transcriptie van acht BINAS-records.
- `*.test.mjs`: acht oorspronkelijke en twee aanvullende regressietestbestanden.
- `build.py`, `browser.py`, `README.md`, `README-aangeleverd.md`.
- `controle/`: testuitvoer, zes screenshots en herleidbare controlerapporten.
- `browser-regressie.py`: zelfstandige eindopgaven en de daadwerkelijke startpaginategel.
- `site/img/buffers.jpg`: 480×240 JPG, rechtstreeks als screenshot van het deeltjesvenster.
- `site/onderdelen.js`: uitsluitend één nieuw Buffers-blok (6 vwo, Proefversie).
- `site/scheikunde/buffers/`: uitsluitend HTML en tien runtime-modules, bytegelijk
  aan de ontwikkelbron na `python3 bronnen/buffers/build.py`.

URL: `/scheikunde/buffers/`. Relatieve paden blijven ook onder een submap werken.
De site heeft geen servercode, installatie, externe runtimebronnen of trackers.
Voortgang staat uitsluitend lokaal in `buffers_voortgang`, met afgevangen opslagfouten.

## Functies

Oefenen: pH ↔ [H₃O⁺], Kz ↔ pKz, verhouding, zuurconcentratie, buffer-pH/-concentratie
en buffers samenstellen. Drie kiesbare rekenniveaus; hints per stap. Vier vaste
verdiepingscontexten en variabele adaptieve contextopgaven (zuur, base, bereiden,
omgekeerd rekenen), drie hulpniveaus. Zevenstaps gecombineerde casus, chemische
redeneervragen en zelf reactievergelijkingen/verklaringen schrijven. Open teksten
worden met een controlemodel vergeleken; geen automatische taalbeoordeling.

Vrij proberen: acht paren, twee gekoppelde nummer-/schuifregelaars (0–1 mol/L),
beginvolume 50–1000 mL, +1 mmol sterk zuur/base, +50 mL water, reset, optionele
voorspelling, evenwichts-pH, formulebreuk, actuele concentraties/hoeveelheden,
concentratie- en pH-grafiek met tekstalternatieven, deeltjes en 2D-structuren.
Inklapbare vergelijking van twee paren onder dezelfde analytische omstandigheden.

Uitleg: vijf afzonderlijke stappen via toetsenbord en knoppen; bereikbaar vanuit
Vrij proberen. De SVG-beelden zijn statisch en veranderen bij invoer. Er is geen
lopende animatie; pauze/start is daarom niet van toepassing. Er is niets aan
bestaande bewegende animatiefunctionaliteit verwijderd: het ZIP bevatte die niet.

## Rekenmodel en grenzen

Concentraties mol/L, hoeveelheden mol (UI mmol), volume L (UI mL), Kw=10⁻¹⁴.
De solver zoekt de unieke nul van de ladingsbalans in log[H₃O⁺]. Waterautoprotolyse,
analytische massabalans, zouttegenionen en tegenionen van sterk zuur/base tellen mee.
Fosfaat gebruikt alle vier vormen, met pKz 2,16 / 7,21 / 12,32. Carbonaat gebruikt
alle drie vormen, met pKz 6,35 / 10,33. Beginhoeveelheden zijn analytisch en worden
onderscheiden van de actuele evenwichtsconcentraties.

De eerste carbonaatsoort staat voor **CO₂(aq)+H₂CO₃ samen**. De schijnbare pKz₁=6,35
is geen constante voor uitsluitend echt H₂CO₃. Er is geen gasuitwisseling, geen
apart hydratatie-evenwicht en geen kinetisch model. De structuurkaart tekent
HCO₃⁻/CO₃²⁻, niet een onjuist H₂CO₃-molecuul voor de gecombineerde eerste soort.

Alle uitkomsten zijn ideale concentratieberekeningen bij circa 25 °C (BINAS 298 K).
Activiteitscoëfficiënten, ionsterkte, andere temperaturen, neerslag en andere
nevenreacties ontbreken. Vooral bij hoge concentraties zijn dit geen nauwkeurige
voorspellingen voor echte oplossingen. Toegevoegd sterk zuur/base heeft expliciet
geen extra vloeistofvolume. Water verandert alleen het volume.

De exact algebraïsche concentratierelatie gebruikt **evenwichtsconcentraties**.
Henderson-Hasselbalch met analytische beginhoeveelheden is een benadering; de UI
meldt uitputting en een afwijking groter dan 0,05 pH. Het verhoudinggebied 0,1–10 is
een vuistregel. pH wordt niet op 0–14 afgeknipt. Deeltjesaantallen zijn schematisch;
bijvormen zijn grijs, H₃O⁺/OH⁻ staan zonder aantalsclaim in een apart vergroot vak.
Structuren tonen één schematische resonantievorm, geen volledige elektronenparen,
3D-geometrie of molecular dynamics.

Grafieken gebruiken dezelfde solver als formules en deeltjes. Bij instellen:
x = analytisch percentage base bij bereiding; alle scanpunten hebben dezelfde totale
bufferhoeveelheid, actuele toevoegingen en hetzelfde volume. Bij sterk zuur/base:
x = werkelijk netto toegevoegde mmol sterke base, zuur negatief. Bij verdunning
begint een nieuwe reeks. Terugtitreren kan een teruggaande lijn geven.

## Zuurconstanten en BINAS

De eerste aangeboden PDF had één vrijwel lege pagina. Daarna zijn twee leesbare
screenshots van tabel 49 aangeleverd. De gebruiker duidt dit aan als BINAS 7e editie;
het editie-opschrift is niet zelfstandig op de screenshots zichtbaar. Alle acht
paren én de eerste fosfaat-/carbonaatstap zijn op die afbeeldingen gecontroleerd.
Alleen benodigde feiten zijn overgenomen; de scans/PDF worden niet meegepubliceerd.

| Paar | Tabel-Kz | Tabel-pKz / reken-pKz | Literatuurkruiscontrole |
| --- | ---: | ---: | --- |
| Methaanzuur/methanoaat | 1,8×10⁻⁴ | 3,75 | CRC: 3,75 |
| Ethaanzuur/ethanoaat | 1,7×10⁻⁵ | 4,76 | CRC: 4,756 |
| Melkzuur/lactaat | 1,4×10⁻⁴ | 3,86 | CRC: 3,86 |
| Benzoëzuur/benzoaat | 6,3×10⁻⁵ | 4,20 | CRC: 4,204 |
| Ammonium/ammoniak | 5,6×10⁻¹⁰ | 9,25 | Chemkit/Harris: 9,24 |
| Diwaterstoffosfaat/waterstoffosfaat | 6,2×10⁻⁸ | 7,21 | Lumen: 7,21 |
| Waterstoffosfaat/fosfaat | 4,8×10⁻¹³ | 12,32 | Chemkit/Harris: 12,35 |
| Waterstofcarbonaat/carbonaat | 4,7×10⁻¹¹ | 10,33 | Lumen: 10,33 |

Hulpevenwichten: H₃PO₄ 6,9×10⁻³ / 2,16; gecombineerd CO₂(aq)+H₂CO₃ 4,5×10⁻⁷ / 6,35.
Rekenkeuze: tabel-pKz is leidend; reken-Kz = 10^(−pKz). Beide tabelkolommen zijn
apart afgerond. Voor ethaanzuur levert pKz 4,76 reken-Kz 1,7378×10⁻⁵; dat wijkt circa
2,2% af van tabel-Kz 1,7×10⁻⁵. De UI benoemt dit in plaats van beide als exact
onderling consistent te presenteren. Opgaven met gegeven pKz (soms 4,77 of een
fictief zuur) blijven hun expliciet opgegeven gegevens gebruiken.

Bronnen daadwerkelijk opgehaald en gelezen op 25 oktober 2026:

- CRC, organische zuren en basen: https://upjv.q4md-forcefieldtools.org/Tutorial/PyRED/pH/organic_acids.pdf
- Lumen, 25 °C: https://courses.lumenlearning.com/suny-introductory-chemistry/back-matter/appendix-selected-acid-dissociation-constants-at-25c/
- Chemkit (secundaire samenvatting met verwijzingen naar Harris/CRC): https://chemkit.org/cheatsheets/common-ka-kb/

## Gevonden en herstelde fouten

1. Solver gebruikte vaste grenzen H=10⁻¹⁸ tot 100 mol/L en kon daarbuiten ongemerkt
   een grens teruggeven. Vergroot, expliciet begrensd numeriek zoekgebied en
   controles op eindige, niet-negatieve en intern consistente toestanden toegevoegd.
2. UI waarschuwde onterecht dat overige fosfaat-/carbonaatevenwichten ontbraken.
   Tekst aangesloten op de bestaande volledige solver en modelbeperkingen.
3. Grafiekmarker gebruikte actuele fractie, curve analytische beginfractie; bij
   toevoegingen en polyprotische bijvormen waren uitkomsten niet vergelijkbaar.
   Gedeeld grafiekmodel, daadwerkelijke toevoegingsreeks en verdunningsreset.
4. pH-grafiek knipte uitkomsten op 0–14 af. Asbereik volgt nu alle berekende waarden.
5. Sliders stopten bij 0,5 terwijl nummervelden 1 mol/L toelieten. Bereiken gelijk;
   ongeldige/lege invoer blokkeert toevoegingen en wordt duidelijk gemeld.
6. Adaptiviteit telde dezelfde drie goede antwoorden opnieuw mee. Een nieuw
   hulpniveau vraagt nu een nieuwe reeks van drie; voortgang blijft bij reload.
7. Zelfstandig bereiden controleerde alleen HZ, terwijl HZ én Z gevraagd werden.
   Beide eindantwoorden blijven verplicht.
8. Vaardigheid `buffer_zuur` genereerde opnieuw een oxoniumvraag. Genereert nu de
   bedoelde omgekeerde zuurconcentratievraag.
9. Absolute tolerantievloeren accepteerden nul voor kleine niet-nulle
   concentraties. Relatieve toleranties; parser weigert niet-decimale code-notaties.
10. Arial/Georgia overschreven lokale lettertypen; opmaak aangesloten op gedeelde
    variabelen en Atkinson. Grafieklabels passen zich aan de beschikbare breedte aan.
11. Teruglink kreeg de kleine overlayvariant; bestaande `.wrap`-aansluiting hersteld.
12. Browser vroeg een ontbrekend favicon op. Lokale data-URI toegevoegd.

## Tests en publicatiestatus

De oorspronkelijke suite is werkelijk uitgevoerd: 76 benoemde Node-tests en één
zelfstandig verdiepingsscript (77 testresultaten in totaal). Aanvullende controles
staan in `chemie-regressie.test.mjs`, `oefenen-regressie.test.mjs` en `browser.py`.
De onafhankelijke chemietest reconstrueert speciatie met K-producten en H-machten,
zonder het interne loggewichtenalgoritme te gebruiken: acht paren × 90 gevallen
(zes concentraties, vijf beginfracties, drie toevoegingen), onafhankelijke
ladings-/massabalans, evenwichtsrelatie en Kw. Verder extreme pH, verdunnen,
uitputting, referentiewaarden, parser, grafiekdata en adaptieve overgangen.

Uitgevoerd op de definitieve applicatie:

- Node 24.19.0: **99/99 testresultaten geslaagd** (98 benoemde tests plus het oorspronkelijke verdiepingsscript). Volledige uitvoer: `bronnen/buffers/controle/node-resultaat.txt`.
- Bouwcontrole: bron en distributie bytegelijk; alleen runtimebestanden in site/.
- `python3 tools/controleer.py`: 106 HTML-bestanden, 40 onderdelen; alles in orde.
- `python3 bronnen/tests/audit-controles.py`: geslaagd.
- Playwright Python 1.47.0 met geïnstalleerd Chromium 154.0.8037.57 via HTTP:
  **25 controlegroepen geslaagd** op desktop 1280×900, mobiel 390×844 en tablet
  768×1024. Alle leerpaden, vier contexten, tien rekenvaardigheden, redeneervragen,
  zevenstaps casus, open tekst, hints, adaptieve stijging/daling, opslag/reload,
  acht paren, uitputting, toevoegen/verdunnen/reset, gekoppelde invoer, grafiekmarker,
  structuren, ionen, tekstalternatieven, toetsenbord, focus en reduced motion.
  Geen console-/JavaScript-fouten, 404's, externe aanvragen of horizontale overloop
  in Buffers. Ook bruikbaar met geblokkeerde localStorage.
- Aanvullende browserregressie: **5/5 groepen**. Alle vier zelfstandige examenvarianten
  voltooid; een foutieve tweede bereidingshoeveelheid blokkeert doorgaan. Tegel heeft
  6 vwo en Proefversie en navigeert werkelijk naar `/scheikunde/buffers/`.
- Homepage B2-regressie na toevoegen tegel: **43 controles** geslaagd, 326
  layoutmetingen, 11 scherm-/zoomprofielen, 40 kaartbeelden. Geen JS-fouten,
  externe aanvragen of mislukte HTTP-antwoorden. Ruwe `results.json` bewaard.
- `tools/browsertest.py`: **89 pagina's in orde**, alleen de twee in AGENTS.md bekende
  Schakelingenlab-scrollwaarschuwingen (567 en 615 px op mobiel). Geen foutcode.
- `git diff --check`: geslaagd. Actuele main opnieuw opgehaald: nog steeds `1fc5567`.

Zes volledige screenshots staan in `bronnen/buffers/controle/`:
`desktop-oefenen.png`, `desktop-proberen.png`, `desktop-uitleg.png`,
`mobiel-oefenen.png`, `mobiel-proberen.png`, `mobiel-uitleg.png`.
De browser controleert ook tablet; daarvoor waren geen screenshots vereist.
De vastgelegde beperkingen zijn zichtbaar in de app en zijn geen verborgen bugs.

## GitHub, review en resterende publicatiestap

Implementatie-PR: [#199](https://github.com/jtreinders/Oefenlab/pull/199), branch
`codex/buffers-v13-integratie`, rechtstreeks op actuele main. Eerst als concept
geopend; na bovenstaande lokale controles wordt de definitieve versie naar review
gezet. CI start volgens de bestaande workflows pas bij Ready for review. De
actuele CI-uitkomsten en reviewstatus zijn te raadplegen bij de checks van PR #199;
het lokale verslag is geen claim dat een toekomstige CI-run al is geslaagd.
Er is geen nieuwe workflow toegevoegd en niets handmatig gepubliceerd.

**Niet mergen vóór docentacceptatie.** De bestaande
[publicatiecontrole uit PR #196](https://github.com/jtreinders/Oefenlab/blob/ontwerp/buffers-6vwo-publicatiecontrole-20261025/overdracht/buffers-6vwo-publicatiecontrole.md)
noemt expliciet: “docentacceptatie en pas daarna een merge naar main”. De
technische uitvoering heft dat inhoudelijke acceptatiepunt niet stilzwijgend op.
De BINAS-controle is inmiddels wel uitgevoerd tegen de aangeleverde screenshots.

Vervolg: docent beoordeelt proefversie en zes controlebeelden; daarna actuele
main/diff en groene CI hercontroleren en pas volgens AGENTS.md mergen. Een merge
kan de bestaande nachtpublicatie activeren. Geen versneld of handmatig deploy.
Ontwerp-PR #196 is intact gelaten; besluit over afsluiten/actualiseren daarvan kan
na de inhoudelijke acceptatie worden genomen.

Niet getest: fysieke telefoons/tablets/digiborden, schermlezer, Firefox/WebKit,
praktijkmetingen of leerlingacceptatie. Geen volledige WCAG-audit uitgevoerd.


## Leerlinggerichte mobiele herziening – ontwikkelronde 26 oktober 2026
- Eigen conceptbranch `codex/buffers-leerlinggericht-mobiel`, zonder aanpassingen buiten Buffers en deze overdracht.
- Onder **Vrij proberen** staan nu direct keuzeknoppen Instellen, Deeltjes, Grafieken, Berekening en Alles. De pH blijft in een compacte resultaatregel zichtbaar en de bestaande instellingen/rekenkern blijven intact.
- De lange Kz-uitvoer is omgezet naar zes gelabelde kaarten: gegeven waarden, evenwichtsvoorwaarde, concentraties, [H₃O⁺], pH, en het verschil tussen de numerieke oplossing en bufferbenadering. Extra concentratiebreuk en hoeveelheden zijn inklapbaar.
- Het deeltjeskader bevat beweeglijke, schematische zuur/base-symbolen plus watermoleculen als visuele achtergrond. Deeltjestellingen zijn **geen echte aantallen of molverhoudingen met oplosmiddel**. Het vergrote H₃O⁺/OH⁻-venster is apart behouden; animatie stopt onder `prefers-reduced-motion`.
- Selecteerbare indicatoren (geen, broomthymolblauw, methyloranje, fenolftaleïne, lakmoes) kleuren uitsluitend het oplossingskader bij de berekende pH en wijzigen de rekenkern niet. Kleurgrenzen zijn didactisch schematisch, geen meting.
- Nieuwe `indicator.mjs` en tests en `leerlingweergave.mjs`, ook als Plesk-compatibele .js onder `site/`. Nieuwe `leerlingweergave-browser.py` dekt desktop/tablet/mobiel.
- Bron/runtime-bestanden van de wijziging zijn inhoudelijk gelijk; syntaxcontrole op gewijzigde JS slaagt. Indicator rechtstreeks gecontroleerd voor 40 combinaties. **De volledige Node- en Chromium-regressies, visuele beoordeling van echte mobiele screenshots en docentacceptatie zijn nog niet uitgevoerd.**
- **Niet mergen/publiceren** zolang die acceptatie openstaat. Samenloop met de andere nieuwe Buffers-practica en echte leerlingen moet nog worden gecontroleerd.
