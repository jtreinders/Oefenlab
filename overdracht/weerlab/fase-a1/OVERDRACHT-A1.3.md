# Weerlab A1.3 — landschapillustraties, 28 oktober 2026

## Werkelijk gemaakt

Alle tien gevraagde ontbrekende exports zijn geproduceerd en geïntegreerd:

1. `assets/zee-kust.webp`
2. `assets/relief-500.webp`, `assets/relief-3000.webp`
3. `assets/water-500.webp`, `assets/water-3000.webp`
4. `assets/vegetatie-500.webp`, `assets/vegetatie-3000.webp`
5. `assets/bodem.webp`
6. `assets/regen.webp`, `assets/sneeuw.webp`

Het zijn echte geschilderde rasterillustraties uit beeldgeneratie: branding en kustmaterialen, geërodeerde rotsen, rivierwater en oevers, loof-/naaldbos, akkers en nederzettingen, grond-/gesteentelagen en losse neerslagbeelden. Geen geometrische landschapvervanging. De bestaande lucht en wolk zijn hergebruikt, niet opnieuw gemaakt. Geen van de tien gevraagde beeldbestanden ontbreekt nog.

Twaalf ongewijzigde gegenereerde PNG-bronnen staan in `assets/originelen/a1.3/`. Twee extra bosbronnen leveren intacte boomranden zonder afgesneden dorp-/bosuitsneden. Herkomst, exportwijze, afmetingen en SHA-256: `assets/herkomst-a1.3.json`.

`assets/masters/landschap-500.ora` en `landschap-3000.ora` zijn bewerkbare OpenRaster-bestanden met zes afzonderlijke landschapslagen, bijvoorbeeld te openen in Krita/GIMP. Weer blijft los en is niet ingebakken. De PNG-bronnen zijn afzonderlijke rasterillustraties; er wordt geen originele gelaagde bron van de ontbrekende referentie geclaimd.

## Registratie en samenstelling

De profielcoördinaten uit A1.2 blijven leidend: 1600 × 900, kust x=384, zeeniveau/onderrand reliëf y=650, kam x=832 en y=570/170. Beeldgeneratie produceerde het schilderwerk; `export-assets.mjs` verzorgt de technische registratie en WebP-export. Het reliëf gebruikt het exacte kernprofiel als alfamasker over de geschilderde rots/grond, geen geometrische kleurinvulling. De daadwerkelijke alfasilhouetten zijn op honderden kolommen gemeten: maximale afwijking 0,654 px bij 500 m en 1,505 px bij 3000 m, binnen de eis van 2 px.

De geschilderde rivierstroken zijn op een continu naar zee dalende talweg geregistreerd, met dezelfde monding. Dit is schematische plaatsing, geen nieuwe hydrologische berekening. Intacte geschilderde bosgroepen en nederzettingen staan op de betreffende helling/voorgrond, zonder scheefgetrokken bomen of afgesneden rechthoekige bosranden. Planten en huizen hebben een illustratieve schaal. Water en begroeiing hebben eigen echte hoogtevarianten. Zee, lucht en bodem blijven gelijk bij scenarioselectie; droog/vochtig verandert bij gelijke hoogte uitsluitend weer en waarden.

`assets.mjs` kiest alle drie varianten per berghoogte. De renderer toont de echte regen-/sneeuwbeelden op bestaande modelpunten; technische tekens blijven alleen als terugval bij een beschadigd neerslagbestand. Alle acht lagen, vier scenario’s en mobiele focusgebieden zijn behouden. De rekenkern, modeladapter, productieapp, gedeelde bestanden, tools en workflows zijn niet gewijzigd.

## Controle

- Alle exports afzonderlijk gedecodeerd, op afmetingen/transparantie gecontroleerd en als lagenoverzicht bekeken. Beide samengestelde landschappen visueel bekeken. Een eerste te hoge zee, vervormde begroeiing en ontbrekende stukjes reliëf aan de voet zijn vóór oplevering gecorrigeerd.
- `test-illustraties.mjs`: alle echte bestanden, juiste scenario-varianten en gemeten alfasilhouetten geslaagd. Voor deze offline beeldcontrole is sharp nodig; hier uitgevoerd met `SHARP_MODULE=/workspace/oefenlab-test-deps/node_modules/sharp`.
- Acht bestaande adaptertests geslaagd; 1.241 modelcontroles/216 rastergevallen geslaagd; structuur-, module-syntax- en repositorycontrole geslaagd.
- Browsermatrix op 1280 en 390 px: vier scenario’s, echte bestanden zonder onverwachte 404/externe verzoeken, passende reliëf-/water-/vegetatievariant, identiek landschap bij vochtwissel, juiste wolk-/regen-/sneeuwaanwezigheid, acht schakelbare lagen, toetsenbord, touch, focuskeuzes en behoud van modelwaarden. Ook beschadigde regen en sneeuw activeren de terugvaltekens; bestaande controles voor ontbrekende/beschadigde lucht en wolk blijven slagen.
- Nieuwe volledige pagina- en scènebeelden per scenario/breedte, vier mobiele focusbeelden en één overzicht van de losse exports staan in `screenshots-a1.3/`. Ruwe resultaten: `testresultaten-a1.3/`.

De bestaande productie-browserproef en favicon-fixture zijn in A1.2 gecontroleerd en zijn niet opnieuw verbouwd; productie is ongewijzigd. De bekende favicon-afwijking van die standaardtest blijft daarmee als eerder gemeld bestaan. Niet getest: fysieke telefoons, Safari en een echte schermlezer.

## Referentie en beoordeling

Het originele `wide_high_resolution_illustrated_landscape_scene.png` is ook nu niet beschikbaar in de volledige actuele PR-boom, main-boom of toegankelijke werkruimte. Geen origineel gearchiveerd, geen identiteit of visuele overeenkomst verzonnen. De beelden zijn beoordeeld tegen de beschreven stijl-, laag-, profiel- en registratie-eisen; vergelijking met het oorspronkelijke panorama blijft geblokkeerd.

**GO voor beoordeling van de daadwerkelijk samengestelde illustratieproef door de opdrachtgever. Geen visuele goedkeuring geclaimd. NO-GO voor merge/publicatie totdat de opdrachtgever het uiterlijk heeft beoordeeld.** PR #262 blijft concept en open. Dit vervolg vertrekt vanaf PR-head `4f944cda3b45e5a71845721059283ce742e972bb`; geen merge of publicatie uitgevoerd.
