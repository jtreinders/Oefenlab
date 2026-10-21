# Rekenhuis — visuele referentie en beperkte 4B-proef

`rekenhuis-goedgekeurd-concept.jpg` is de ongewijzigde, door de opdrachtgever aangeleverde en als richting goedgekeurde **Foto 1.jpg** (1280 × 853). SHA-256: `7ac5fc23c71ab5e2b99a43e36668cb60392621883cf242d46a0cd1af19e1437a`. Geen ander referentiebeeld gebruikt. De maker/generatietool en verdere licentie zijn niet aangeleverd; geen externe hergebruikclaim. Dit is een ontwerpreferentie, geen samengestelde spelachtergrond.

Zie [visuele standaard en audit](../../../overdracht/REKENHUIS-VISUELE-STANDAARD.md). Dit document is ter beoordeling, niet het akkoord voor een volledige hertekening.

De proef gebruikt achttien bestaande eigen SVG-artikelen in vier aanzichten. Genereer vanuit de repositoryroot:

```sh
node bronnen/rekenhuis/visueel/generate-trial.mjs
```

De 72 proefbestanden staan naast de bestaande beelden in `site/wiskunde/rekenhuis/assets/visual-quality/`. Geometrie, bronmaten en vloerankers blijven gelijk. Materialen, blad-/waterkleur, stof-/houttextuur en contactschaduw krijgen een afzonderlijke proefuitwerking. De generator leest de bestaande eigen SVG's; zij wijzigt ze niet. Geen hostingbouwstap of nieuwe runtime-afhankelijkheid.

Open de app met `?ontwerpproef=1`. Alleen de Cozy-startkamer/het Cozy-voorbeeld en de starttuin gebruiken de proef; andere kamers/kavels/Hardcore/sport behouden hun bestaande beelden. De teruglink herlaadt de normale weergave met dezelfde spelgegevens. De toetsbare grens, renderadapter en het palet staan in `visual-quality.mjs`; economie en opslagschema zijn ongewijzigd.

De generator maakt ook `palet.svg` voor de ontwerpbespreking. Voor reproduceerbare screenshots, met een reeds draaiende HTTP-server en Playwright als ontwikkelhulpmiddel:

```sh
node bronnen/rekenhuis/visueel/capture.cjs
node bronnen/rekenhuis/visueel/capture-example.cjs
```

Optioneel: `REKENHUIS_BROWSER` (lokaal Chromium/Edge-pad), `REKENHUIS_URL` (app-URL, standaard poort 8099), `REKENHUIS_VISUAL_SCREENSHOTS` (uitvoermap). De capture gebruikt alleen geïsoleerde browsercontexten en de bestaande gekochte testwereld; persoonlijke browseropslag wordt niet aangeraakt.

Een losse, valide beoordelingssave met precies één kamer/tuin is `voorbeeld-tuin.json`, gemaakt met `node bronnen/rekenhuis/visueel/example.mjs --export`. Gebruik een apart privévenster voor import; deze vervangt daar het spel. De fixture bevat geen leerlinggegevens en gebruikt uitsluitend bestaande koop-/plaats-/beloningsfuncties.

## Vooronderzoek 4C

`node bronnen/rekenhuis/visueel/analyse-boom.cjs` leest de acht bestaande boomaanzichten (fase 4 en 4B). Met lokale ontwikkelpakketten `sharp` en `playwright` maakt het script verliesloze rasterexports in het geheugen, meet de bytes en schrijft een JSON-nulmeting en tabletscreenshot naar `overdracht/rekenhuis-4c-vooronderzoek/`. Alle aanzichten staan op dezelfde schaal en hetzelfde vloeranker. Optioneel `NODE_PATH` en `REKENHUIS_BROWSER`; geen nieuwe runtime-afhankelijkheden.

Dit is **geen fase-4C-boom of renderbenchmark**. De aparte boomreferentie van de opdrachtgever ontbreekt nog. Zie [vooronderzoek en openstaand werk](../../../overdracht/REKENHUIS-4C-VOORONDERZOEK.md). Na ontvangst volgen de illustratie, drieversievergelijking en prestatieproeven van de daadwerkelijk nieuwe boom. De bestaande conceptfoto wordt niet vervangen.
