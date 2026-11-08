# Hardcore Gaming — speelbare productiekamer

Twaalf bestaande artikelen uit #390 zijn samen speelbaar met de echte catalogus, economie, plaatsingsregels en savevalidatie. Deze levering bouwt vanaf actuele main en neemt alleen de benodigde #390-bestanden over; #390 hoeft niet eerst gemergd te worden. Geen merge of publicatie uitgevoerd.

## Openen

Op branch `production/rekenhuis-gaming-compleet-20261108`:

```sh
python3 -m http.server 8000 --directory site
```

Open **http://localhost:8000/wiskunde/rekenhuis/gaming-atelier.html**. Kies een voorwerp in de kamer of keuzelijst. Draai, sleep, klik een vrije tegel of gebruik kolom/rij en Plaats op vloer. Berg op en plaats terug. Monitoren en headset kunnen afzonderlijk op het bureau. Bij opbergen van het bureau blijven zij eigendom in de inventaris. Exporteer/importeer het eigen atelierbestand of herlaad om voortgang te hervatten.

De keuzelijst Illustraties vergelijkt dezelfde kamer met de oorspronkelijke SVG’s, de hybride #390-versie of de nieuwe materialen. Onder de kamer staat een volledig artikeloverzicht met vier aanzichten. De gewone proef `?gamingproef=1&gamingvoorbeeld=1` blijft eveneens beschikbaar, maar ondersteunt geen bureau-dragers; de complete bureauopstelling staat in de productiekamer hierboven.

## Artikelen en beeldbesluit

| ID | Beeldbron / besluit |
|---|---|
| gaming-chair | Bestaande vier hybride WebP’s #390 ongewijzigd behouden |
| gaming-sofa | Bestaande vier hybride WebP’s #390 ongewijzigd behouden |
| gaming-desk | Nieuwe directe AI-pixels: leeg blad, staal, subtiele rode rand |
| gaming-pc | Nieuwe directe AI-pixels: glas, hardware, fans en achterpoorten |
| gaming-cabinet | Nieuwe directe AI-pixels: staal, boeken en rode dozen |
| gaming-rig | Nieuwe directe AI-pixels: complete racekuip, frame, stuur en pedalen |
| gaming-monitors | Nieuwe directe AI-pixels; korte steun en afzonderlijk eigendom |
| gaming-headset | Nieuwe directe AI-pixels; korte steun en afzonderlijk eigendom |
| gaming-bed | Vier bestaande hybride AI-beelden uit gemergde #394 hergebruikt |
| gaming-led | Verzorgde bestaande #390-vector en beperkte rode gloed behouden |
| gaming-wall-art | Bestaande #390-vector behouden; alleen catalogusrichtingen 0 en 3 |
| gaming-rug | Rustige bestaande #390-vector behouden; vloerlaag intact |

De overige tien artikelen zijn beoordeeld op de totale spelervaring. Nieuwe stof-/glas-/metaalbeelden vervangen de zichtbaar schematische meubels. Rustige LED, wanddecoratie en kleed functioneren als samenhangende omlijsting; zij worden niet vervangen enkel omdat ze vector zijn. Geen artikelen of prijzen verzonnen: bed en kleed blijven proefartikelen met exact de bestaande #390-contracten (22 en 9 munten). Reguliere voorbeelden blijven zonder proefartikelen.

## Bronnen en productie

[Specificatie](../../bronnen/rekenhuis/productie/gaming/spec.json), [originele AI-sheet](../../bronnen/rekenhuis/productie/gaming/voor-achter-bron.png), [exacte prompt](../../bronnen/rekenhuis/productie/gaming/prompt.txt) en [manifest](../../site/wiskunde/rekenhuis/assets/gaming-production/manifest.json). Eén nieuwe generatie met de bestaande bank/stoel als materiaalreferentie. Voor-/achteraanzicht plus verantwoorde spiegelingen, geen Blender-reconstructie. Het bureau heeft geen ingebakken monitoren. De reeds bestaande AI-bureaubeelden uit #394 bevatten die wel en zijn daarom niet gebruikt: afzonderlijk bezit zou anders visueel dubbel worden.

[Voor 390](../../bronnen/rekenhuis/productie/gaming/screenshots/voor-390.png) · [Na 390](../../bronnen/rekenhuis/productie/gaming/screenshots/na-390.png) · [Voor 768](../../bronnen/rekenhuis/productie/gaming/screenshots/voor-768.png) · [Na 768](../../bronnen/rekenhuis/productie/gaming/screenshots/na-768.png) · [Voor 1280](../../bronnen/rekenhuis/productie/gaming/screenshots/voor-1280.png) · [Na 1280](../../bronnen/rekenhuis/productie/gaming/screenshots/na-1280.png).

Eén gerichte visuele correctieronde na de eerste complete kamer: kadering vergroot zodat de kamer op telefoon duidelijker is. Geen eindeloze correcties op naden of licht.

## Opslag en dragers

Nieuwe sleutel `rekenhuis_gaming_productie_v1`; gewone save, eerdere Gaming-voorbeeldsave en eerdere atelieropslag worden niet gewijzigd. Beschadigde/geblokkeerde opslag wordt niet overschreven: een speelbare vensterproef biedt export. De productiekamer gebruikt het bestaande geïsoleerde #390-drageromhulsel, geen nieuwe normale-saveversie. #391 is afzonderlijk gelezen en zijn vijf contracttests zijn uitgevoerd; drager-/eigendom-/import-/rotatie-/opbergwerking wordt ook met echte browserbediening getoetst. Er is geen dragerlogica naar reguliere saves gemigreerd.

De bestaande atelierrotatie voor wanddecoratie is gecorrigeerd: die kiest catalogusrichtingen 0 en 3. Floorplaatsing, botsingen en inventaris gebruiken verder bestaande componenten. Nieuwe klik-/sleepbediening gebruikt dezelfde `placeAtelier` en valideert vóór een dragerrelatie wordt losgemaakt.

## Beperkingen

AI-richtingen verschillen enigszins in licht en constructiedetails; twee bronnen per nieuw object plus spiegeling. Bed blijft de bestaande brede AI-illustratie binnen zijn bestaande 1×2-plaatsingscontract. De kamerschil, LED en rustige decoratie zijn vector. Op vloer geplaatste monitoren/headset gebruiken dezelfde korte tafelsteun; de bedoelde opstelling staat op het bureau. Deze levering verandert het geïsoleerde atelier, niet de algemene dragerarchitectuur. Geen onafhankelijke visuele goedkeuring of fysieke telefoontest. Zie browser-results.json voor werkelijk geteste engine en bedieningsresultaten.

## Uitgevoerde verificatie

107/107 Rekenhuis- en Gaming-modeltests geslaagd; vijf afzonderlijke #391-contracttests geslaagd. De eerste samengestelde modelrun wees een niet-overgenomen #390-regressie aan: fase-2 telt alleen reguliere artikelen, niet de twee proefartikelen. Die bestaande #390-testcorrectie is alsnog overgenomen; definitieve run volledig groen. 48 browsermodules actueel, algemene sitecontrole Alles in orde. Alle 28 nieuwe lossless WebP’s en manifest/module bytegelijk via `build.py --check`.

Chromium 156 op 390/768/1280: alle twaalf artikelen geplaatst, met toetsenbord geselecteerd, iedere toegestane richting gedraaid, opgeborgen en teruggeplaatst. Monitoren/headset afzonderlijk viermaal gedraaid; bureau draaien/opbergen behoudt bezit. Echte pc-sleepbeweging, herladen en bytegelijke gewone/eerdere Gaming-saves geslaagd. Geen pagina-/HTTP-fouten of horizontale overloop. Beschadigde/geblokkeerde opslag blijft intact met werkende vensterproef. [Machineleesbaar bewijs](../../bronnen/rekenhuis/productie/gaming/browser-results.json); herhalen met `node bronnen/rekenhuis/productie/gaming/acceptance.cjs` bij draaiende lokale server.


Laatste samenloopcontrole: alle vijf stijlkandidaten combineren zonder conflicten met actuele main `21595e06`; 116 modeltests groen, 60 browsermodules actueel, sitecontrole Alles in orde. Dezelfde gedeelde renderer is in Gaming/Cozy/Urban/Retro opgenomen. Een aanvullende korte-klikfout door pointercapture is opgelost; definitieve browseracceptatie op 390/768/1280 bevestigt ook echte muis-/aanraakselectie per artikel naast toetsenbordselectie. Zie [centraal opleverrapport](https://github.com/jtreinders/Oefenlab/blob/production/rekenhuis-pipeline-inventaris-20261108/overdracht/rekenhuis-productie/oplevering.md).

Aanvullend mobiel bewijs: `touch.cjs` heeft alle twaalf artikelen met echte `touchscreen.tap` geselecteerd op 390 px; gewone save bytegelijk. [Touchresultaten](../../bronnen/rekenhuis/productie/gaming/touch-results.json). Wanddecoratie gebruikt haar werkelijke lijstvlak; de andere artikelen een bereikbaar punt in hun vaste raakvlak.
