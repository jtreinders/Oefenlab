# Rekenhuis 4C — historische nulmeting vóór ontvangst van de boomreferentie

**Historisch voorbereidingsdocument.** De ontbrekende boomreferentie is daarna ontvangen; de actuele demonstratie en resultaten staan in [REKENHUIS-4C-BOOMPROEF.md](REKENHUIS-4C-BOOMPROEF.md). Onderstaande status beschrijft de eerste concept-PR, vóór die ontvangst.

Datum: 21 oktober 2026. Branch: `feature/rekenhuis-fase4c-boom`. Basis: GitHub-main `1e2587503ce6ac4b49c5a67ed4b64d704a481d71`, na samenvoeging van 4B via #62. Geen open PR's bij aanvang. Geen spelcode of bestaande afbeeldingen gewijzigd.

De goedgekeurde ontwerpwensen staan volledig in [de visuele standaard, §10](REKENHUIS-VISUELE-STANDAARD.md#10-goedgekeurde-aanvulling-fase-4c--detailniveau-en-kleurvariatie). De nieuwe boom, drieversievergelijking en uiteindelijke prestatieproeven zijn **nog niet opgeleverd**. De vereiste afzonderlijke boomreferentie ontbreekt in de huidige chatbijlagen en repository. Alleen de oorspronkelijke conceptfoto is beschikbaar. Het ontbrekende bestand is opgevraagd; er is geen vervangende internetboom gebruikt en geen nieuwe illustratie als conform beide referenties voorgesteld.

## Bestaande bomen op gelijke schaal

![Fase 4 en 4B, vier aanzichten en gelijk vloeranker](rekenhuis-4c-vooronderzoek/bestaande-bomen-gelijke-schaal.png)

Screenshot uit een geïsoleerd Edge-venster van 768 × 1024 CSS-pixels, DPR 2; volledige pagina vastgelegd. De buitenste uitsnede is voor alle acht beelden gelijk. Eén broncoördinaat is één CSS-pixel; de oorspronkelijke `viewBox`, afbeeldingmaat en het vloeranker blijven behouden. Dit is een analyseblad, geen nieuwe leerlingpagina. De reeds beschikbare [fase-4-tuin](rekenhuis-4b-beelden/voor-een-tuin.png) en [4B-tuin](rekenhuis-4b-beelden/proef-een-tuin.png) tonen beide bestaande bomen in dezelfde gespeelde tuin.

De bron `generate-outdoor.mjs` tekent voor de boom negentien overlappende ellipsen met kleine bladmarkeringen, een smalle stam en twee hoofdtakken. `generate-trial.mjs` behoudt deze geometrie en verandert materialen/kleuren en schaduwen. Daardoor is 4B krachtiger van kleur, maar blijven grote ovale vormen en de eenvoudige stam bepalend. Een derde versie vraagt nieuwe organische contouren, een rijkere vertakkingsstructuur, bast en gelaagde schaduw. Meer kleurstops in de bestaande verlopen lossen dit niet op.

## SVG/raster: eerste formaatonderzoek

Onderstaande waarden zijn **gemeten bestandsgroottes voor aanzicht 0 van bestaande bomen**, in bytes. Export met lokaal Sharp; PNG en WebP verliesloos. Rastervarianten zijn alleen in het geheugen gemaakt en niet als spelbestanden toegevoegd. Vier aanzichten zijn onderzocht; alle waarden en gebruikte browser staan in [formaat-nulmeting.json](rekenhuis-4c-vooronderzoek/formaat-nulmeting.json).

| Formaat / resolutie | Fase 4 | Fase 4B |
| --- | ---: | ---: |
| Zelfstandig SVG | 11.369 | 26.815 |
| PNG 1024 × 768 | 10.308 | 20.117 |
| WebP lossless 1024 × 768 | 4.498 | 13.424 |
| PNG 2048 × 1536 | 27.682 | 57.443 |
| WebP lossless 2048 × 1536 | 9.116 | 29.170 |

Een ongecomprimeerde RGBA-buffer kost bij deze maten respectievelijk 3 MiB en 12 MiB **per unieke rasterafbeelding**. Dit is de berekende bufferomvang, geen gemeten totaal browsergeheugen. Herhaalde instanties kunnen een bron delen; browsercache/GPU-allocaties zijn hiermee niet gemeten. De grote broncanvas is grotendeels transparant. Bij later bijsnijden moeten maat en anker expliciet worden omgerekend en getest; dit onderzoek verandert die niet.

De rasterexports voegen geen enkele nieuwe bladvorm of bastgroef toe. Een scherpe grotere export van een eenvoudige boom blijft een eenvoudige boom. Bestandsomvang alleen bepaalt de keuze niet: een rijk getekende SVG kan duurder worden door veel paden/filters, terwijl een schilderachtige rasterillustratie meer gedetailleerde pixels op een passende schaal kan bevatten. SVG blijft scherp bij vectorvergroting; raster vereist passende bronresolutie. Beide passen in de bestaande generieke afbeeldingslaag ([MDN-formaten](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types), [SVG als afbeelding](https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image)).

**Voorstel:** na ontvangst van de boomreferentie eerst de nieuwe boom tekenen. Vergelijk dezelfde echte tekening als complex SVG en transparante PNG/WebP op tablet, desktop en bij maximale gebruikszoom. Behoud een bewerkbare hoge-resolutiebron. Kies pas daarna een spelvariant. Een definitieve keuze nu zou de kosten en kwaliteit van een nog ontbrekende illustratie voorspellen.

## Reproduceren

Vanuit de repositoryroot, met `sharp` en `playwright` als reeds beschikbare lokale ontwikkelpakketten:

```sh
node bronnen/rekenhuis/visueel/analyse-boom.cjs
```

Optioneel `NODE_PATH` voor de ontwikkelpakketten en `REKENHUIS_BROWSER` voor de lokale Chromium/Edge-binary. Het script leest acht bestaande SVG's, controleert hun bronmaat, meet verliesloze rasterexports, laadt alle acht beelden daadwerkelijk in de browser en schrijft de JSON en screenshot hierboven. Geen server, externe verzoeken, voortgangsopslag of runtime-afhankelijkheid voor het spel. De vergelijking is vaste opmaak voor een onderzoeksscreenshot, geen responsive leerlinginterface.

## Resterend werk na ontvangst van de boomafbeelding

- Originele referentie ongewijzigd vastleggen met herkomst en hash; beide referenties zichtbaar naast de ontwerpbeoordeling.
- Eén rijke boom, vier aanzichten, echte blad-/bast-/schaduwdetails, gelijkblijvende ID en logische geometrie.
- Drieversievergelijking op gelijke schaal, afzonderlijk en op dezelfde tuinposities; tablet-/desktopscreenshots.
- Werkelijke nieuwe assetkosten en prestaties met 1, 16 en 32 geplaatste bomen meten, inclusief camera/zoom. De huidige formaatnulmeting is geen renderbenchmark en bewijst geen prestaties van 4C.
- Gerichte bediening-/opslagproeven bij de nieuwe presentatielaag; herkenbaarheid op fysiek tablet en beoordeling door opdrachtgever.
- PR uit concept halen zodra illustratie, vergelijking en tests compleet zijn. Geen uitrol naar andere objectgroepen vóór akkoord op de voorbeeldboom.

## Uitgevoerde controles op deze voorbereiding

| Controle | Resultaat |
| --- | --- |
| `node bronnen/rekenhuis/visueel/analyse-boom.cjs` | Geslaagd: acht bronaanzichten, 32 verliesloze rasterexports in geheugen, JSON en screenshot; alle acht beelden in Edge geladen, geen consolefout |
| `node --test bronnen/rekenhuis/tests/model.test.mjs` | **46/46 geslaagd**, inclusief de 99 munt-/boostercombinaties, sessieontdubbeling, plaatsing, oude imports en 4B-afbakening |
| `node bronnen/rekenhuis/tests/browser.cjs` | Volledige suite geslaagd: fase 1–4B, touch/muis/toetsenbord op 390/768/1280 px, aankopen, roteren/verplaatsen/opbergen, camera, export/import en herstel; geen JavaScript-fouten, 404 of externe verzoeken |
| `python tools/controleer.py` | 76 HTML-bestanden, 36 onderdelen in acht vakken: **Alles in orde** |
| `python bronnen/tests/audit-controles.py` | Geslaagd |
| `python tools/browsertest.py` | **61 pagina's in orde**, alleen de twee reeds bekende Schakelingenlab-scrollwaarschuwingen op 390 px (565/613 px); uitgevoerd via lokale Edge-runner, repositorytool ongewijzigd |
| `git diff --check` | Geslaagd |
| Spel, website en configuratie | Geen wijzigingen in `site/`, gedeelde bestanden, controlegereedschappen of workflows; muntregels, boosterduur, item-ID's, opslag en engine gelijk aan main |

De browserproeven gebruiken de lokaal aanwezige Edge. Testopslag staat in geïsoleerde contexten; de geopende leerlingvoortgang wordt niet gewijzigd. De bestaande suite rapporteert ook uitvoeringstijden voor zijn oude testwerelden. Die vormen geen 4C-boombenchmark; deze voorbereiding claimt geen FPS of tabletprestaties voor nieuwe illustraties. De visuele nulmeting gebruikt tabletvensteremulatie; geen fysieke tablet, herkenningstest met leerlingen, Firefox of Safari getest.
