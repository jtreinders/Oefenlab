# Testverslag bouwronde 4C

> **Vervolg: integratie PR #246.** De vijf makers zijn inmiddels via `runtime.mjs` aangesloten op de bestaande engine: 47 actieve vaardigheden, generatorversie 2.6.0; .008 blijft inactief. De oorspronkelijke conceptscope hieronder is historisch. Zie het [integratieverslag](../../../overdracht/rekenlab-bouwronde4c-integratie/README.md) voor actuele dekking, browserbewijs en vrijgavegrenzen.


Getest op 26 oktober 2026 vanaf main `6bf4fe6`, daarna herhaald op bijgewerkte main `d02137d` (inclusief #222). Uitsluitend bronbestanden onder `bronnen/rekenlab/bouwronde4c/`. De ontwerpbron is PR #222; geen wijzigingen op de branch van #223.

| Controle | Resultaat |
| --- | --- |
| Nieuwe generatortest | 134 tests geslaagd, 0 fouten |
| Basisopgaven | 260.000: 2.000 seeds × 130 tier/variant/structuur-combinaties |
| Deterministische reproducties | 260.000 gelijk aan oorspronkelijke private vraag |
| Contextwissels | 260.000: andere tekst, gelijke inhoudssleutel en exact antwoord |
| Foutpatronen | 540.000 afgewezen met verwachte foutcode en concrete feedback |
| Keuzeopties | 470.000 gecontroleerd: uniek label en uitsluitend juiste optie geaccepteerd |
| Dekkingsbereik | Alle 130 combinaties, ook via automatische structuurkeuze |
| Bestaande Rekenlab-modelsuite | 255 tests geslaagd, 0 fouten |
| Bestaande Rekenhuis-modelsuite | 82 tests geslaagd, 0 fouten |
| Repositorycontrole | 112 HTML-bestanden gecontroleerd; Alles in orde |

Volledige uitvoer: `testresultaten.txt`, `regressieresultaten.txt`, `rekenhuis-resultaten.txt`, `controle-resultaten.txt`.

De onafhankelijke orakels reconstrueren alle antwoorden uit publieke tekst en opties met eigen BigInt-breukparen. Ze importeren geen generator of corrector. Numerieke equivalente breuken worden geaccepteerd; elk afzonderlijk fout gemaakt antwoordonderdeel wordt afgewezen. Tests controleren ook lege/ontbrekende invoer, foutieve parameters, maximale seed, drie verschillende hints, uitleg, publieke veldselectie, afscherming van interne velden, primaire bewijs-ID en geld in exacte centen bij terugrekenen.

De voorbeeldgeneratie vond tijdens ontwikkeling dat de bestaande publieke projectie decimale punten in de opgavetekst omzet naar komma’s. Makertekst en onafhankelijk orakel zijn daarop aangepast. De bovenstaande definitieve volledige run omvat die correctie en de complementvariant op het honderdveld. Een vroege run met standaard Node-testisolatie eindigde zonder bruikbare deelrapportage; de definitieve run gebruikt dezelfde `--test-isolation=none`-optie als de bestaande bronpakketten.

Alle productiecode is ongewijzigd ten opzichte van de basiscommit: 42 actieve vaardigheden, versie 2.5.0, inactieve .008, sessies, G1/G2/G3, eerste-antwoordregistratie, resultaatcontract en muntbonus. Deze bronmakers schrijven geen voortgang. Geen historische status is omgezet.

Geen pagina is toegevoegd of gewijzigd. Daarom zijn geen nieuwe browser- of mobiele routes getest en is de volledige sitebrowsertest niet gedraaid. Voor integratie blijven de bevroren 2.5.0-fixture, oude saves, browserdistributie, Chromium/WebKit, mobiel invoeren/kiezen en eerste-antwoordbewijs verplicht. De modelsuites vervangen die controles niet. Er is geen didactische leerlingproef of 1F/2F-validering uitgevoerd.

GO per vaardigheid betreft uitsluitend de zelfstandige conceptgenerator. Zie de overlapmatrix voor afzonderlijke oordelen; alle vijf blijven NO-GO voor productie-integratie/publicatie in deze PR. Er is geen handmatige publicatie uitgevoerd.
