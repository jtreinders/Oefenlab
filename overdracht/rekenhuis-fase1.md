# Rekenhuis v1.0 – ontwikkelfase 1

**Actuele afronding:** PR #48 is buiten deze uitvoering samengevoegd. De vervolgcontrole staat op `fix/rekenhuis-fase1-afronding`, gebaseerd op main `3865f9b`, inclusief Rekenlab G1. Zie [het actuele testrapport](rekenhuis-fase1-testrapport.md) en [het nog niet uitgevoerde fase-2-voorstel](rekenhuis-fase2-voorstel.md). Onderstaande eerdere overdracht blijft als ontwikkelgeschiedenis behouden. Het raster en de blokmeubels zijn tijdelijke testbeelden, niet de definitieve spelstijl.

Werkkaart: **Ter controle**. Branch `feature/rekenhuis-fase1`, basis `c6e17e7` op 20 oktober 2026. De expliciete opdracht en de aanvullende muntregels bepalen de implementatiescope. Release vereist afzonderlijk akkoord; geen merge of publicatie uitgevoerd.

## Vooronderzoek en afbakening

`AGENTS.md` en `overdracht/ONTWIKKELAFSPRAKEN.md` volledig gelezen vóór wijzigingen. De volledige actuele repository is gekloond; alle beschikbare remote branches zijn geïnventariseerd en hun bestandsbomen doorzocht op Rekenhuis, Rekenlab en adaptief. Alleen main (en de HEAD-verwijzing daarnaar) bevat de nieuwe adaptieve module. De ontwikkelgeschiedenis en overdracht verwijzen naar inmiddels samengevoegde PR's #45 en #46; de correcties voor beheersing en tierplafond staan al op main. Geen bestaande Rekenhuis-bron of beloningskoppeling aangetroffen.

De nieuwe rekensite staat in `site/wiskunde/rekenlab/`, met drie proefmodules en tien eerste antwoorden per sessie. Gelezen: `session.mjs`, generator-/UI-contracten, `bronnen/rekenlab/LEESMIJ.md`, `resultaat.schema.json` en `overdracht/rekenlab-prototype.md`. `Practice.summary()` levert contract 1.0 met `sessionId`, `eventId`, status, resultaten en stabiele eerste-beheersingsfeiten. De moeilijkheidsrelatie wordt daar vóór het antwoord vastgesteld. Er is een JSON-export, maar geen automatische bezorging of ontvangstbevestiging.

Vóór bestaande bestanden te wijzigen is in de chat de situatie en onderstaande structuur beschreven. Alle bestaande labs, tools, gedeelde opmaak en rekenbestanden blijven ongewijzigd. Alleen één nieuw blok in `site/onderdelen.js` en het bijbehorende eigen kaartbeeld zijn toegevoegd volgens de nieuwe-app-uitzondering in AGENTS.md. De expliciete opdracht is akkoord voor deze nieuwe module; de releasegoedkeuring blijft open. Bij de eindfetch is ook `fix/rekenlab-g1-engine-stabiliteit` verschenen; deze wees toen nog exact naar dezelfde main-commit en bevatte geen afzonderlijke wijzigingen. Beide ontwikkelafspraken zijn opnieuw volledig gelezen en ongewijzigd.

## Bestanden en architectuur

De onderhoudbare bronnen staan rechtstreeks in `site/wiskunde/rekenhuis/`. Geen bouwstap, framework, externe runtime-afhankelijkheid, backend, account, analytics of netwerkopslag.

| Bestand | Verantwoordelijkheid |
| --- | --- |
| `config.mjs` | Alle muntbedragen, geschikte niveaus, boosterprijzen, multipliers en duur; zes catalogusartikelen en stijlregister |
| `results.mjs` | Strikte ontvanger voor Rekenlab-resultaat 1.0 en zelfstandige simulator voor tien sommen |
| `rewards.mjs` | Antwoord-, sessie- en beheersingsbeloningen, ontvangstbewijzen en ontdubbeling |
| `boosters.mjs` | Voorraad, activering, maximaal één actieve booster en verbruik per geschikte reeks |
| `shop.mjs` | Aankopen, saldo en unieke inventarisinstanties |
| `world.mjs` | Isometrische projectie, voetafdrukken, kamergrenzen, botsingen, draaien, plaatsen en opbergen |
| `storage.mjs` | Nieuw anoniem profiel, versiecontrole, validatie, localStorage, export en import |
| `art.mjs` | Eigen SVG-testillustraties, gescheiden van productgegevens |
| `app.mjs`, `index.html`, `style.css` | Nederlandstalige bediening met gedeelde Oefenlab-opmaak, DOM en transacties |

Tests staan in `bronnen/rekenhuis/tests/`. De nieuwe workflow `.github/workflows/rekenhuis.yml` draait model- en browserproeven op PR's; bestaande workflows blijven intact. `site/img/rekenhuis.jpg` is een uitsnede van de proefkamer, 480 × 240 pixels.

## Gegevensmodel

`schemaVersion: 1` bevat een willekeurig lokaal `profile.id` zonder naam of andere persoonsgegevens. `coins` is besteedbaar; `startCoins: 25`, `earnedCoins` en `spentCoins` blijven afzonderlijk. De invariant is `coins = startCoins + earnedCoins - spentCoins`. Een later bouwlevel kan `earnedCoins` gebruiken; startmunten en uitgaven verhogen dit nooit. Er is in fase 1 nog geen bouwlevelberekening.

Inventaris bevat instanties `{id, catalogId, placement}`. `placement` is null (opgeborgen) of `{roomId, x, y, rotation}`. Rotatie is 0–3 kwartslagen; x/y zijn gehele tegelcoördinaten. Productgegevens bevatten breedte, diepte, stijl, soort en assetversie. Bij draaien verwisselen breedte en diepte; het hele rechthoekige oppervlak wordt op overlap en kamergrenzen getoetst. Een ongeldige handeling wijzigt niets.

Wereldgegevens bevatten nu één kavel, één verdieping en één kamer van 6 × 6. Relaties lopen via stabiele ID's. Bewuste fase-1-grens: import accepteert alleen deze proefwereld; uitbreiding vereist een nieuwe schemaversie/migratie. Geen honderden lege kamers of fictieve bouwprojecten toegevoegd.

Boosters hebben voorraad per type en één actieve `{type, remaining}`. Eén ×2-booster zit gratis in een nieuw spel zodat dit zonder aankoop getest kan worden. ×2 en ×3 zijn configureerbaar en te kopen; beide duren voorlopig één geschikte reeks. Prijzen 12 en 24 munten zijn proefbalans, evenals objectprijzen van 4–15 munten.

Ontvangstbewijzen bewaren per sessie antwoordmunten, boosterextra, afronding, perfectscore, beheersing en totaal. `mastered` bewaart vaardigheids- en gebeurtenis-ID's. Geen persoonsgegevens of volledige antwoordgeschiedenis nodig in spelopslag. Receipts worden niet automatisch verwijderd: daarmee zou de garantie tegen opnieuw belonen verdwijnen.

## Voorlopige muntregels van de eigenaar

- Goed onder beheersingsniveau: 1; passend: 2; hoger: 3; fout: 0.
- Tien afgeronde sommen: +5. Tien goed: nog eens +5.
- Eerste beheersing van een vaardigheid: +20, eenmaal per vaardigheid én gebeurtenis.
- ×2/×3 vermenigvuldigt alleen goede antwoorden op passend of hoger niveau. Geen vermenigvuldiging van bonussen of antwoorden onder niveau.
- Voorlopige invulling van "geschikt": een afgeronde reeks met minstens één passende/hogere opgave, ongeacht of dat antwoord juist is. Zo levert een volledig foute passende reeks 5 munten op en verbruikt deze de actieve booster.
- Afgebroken reeksen leveren alleen basisantwoordmunten en eventuele nieuwe beheersing op. Geen sessiebonussen, boosterextra of boosterverbruik. Alleen definitieve completed/aborted-uitvoer wordt geaccepteerd. Een later anders gelabelde uitvoer van dezelfde sessie wordt geweigerd.
- Hints veranderen de voorlopige bedragen niet; alleen de generator bepaalt correctheid en moeilijkheidsrelatie. Speluitkomsten hebben geen invloed op de adaptieve engine.

Voorbeelden zonder beheersingsbonus: tien goed onder niveau = 20; passend = 30; hoger = 40. Met ×2: respectievelijk 20, 50, 70. Met ×3: 20, 70, 100. Een eerste beheersing telt daar steeds 20 bij op. Een gemengde reeks wordt per antwoord berekend.

## Ontvangen en bewaren

De simulator is zelfstandig. De bestaande rekenapp wordt niet aangepast. Via **Rekenlab-resultaat ontvangen** kan de leerling de bestaande resultaat-JSON importeren; dit voegt beloningen toe en vervangt het spel niet. Een latere expliciete adapter kan in hetzelfde document een `CustomEvent('rekenhuis:result', {detail: summary})` afleveren. Dit is geen vensteroverschrijdende koppeling: geen postMessage-listener, automatisch uitlezen van andere apps of fictieve live-integratie.

`results.mjs` controleert versie, eindstatus, maximaal tien antwoorden, consistentie van afleidbare vlaggen, unieke antwoord-/opgave-ID's en vereiste antwoordvelden. De rekengenerator blijft verantwoordelijk voor de inhoud. Sessies worden op `sessionId` ontdubbeld, ook bij een veranderd uitvoer-eventId. Eerste beheersing wordt daarnaast op vaardigheid en event ontdubbeld, ook over verschillende sessies en herladen heen.

Alle UI-handelingen gebeuren op een kopie. Pas na validatie wordt die de actieve staat en wordt één localStorage-snapshot onder `rekenhuis_v1` geschreven. Bij geblokkeerde/beschadigde opslag blijft spelen/exporteren werken; beschadigde oude opslag wordt niet stilzwijgend overschreven. Bij quotafouten volgt een exportmelding. Er zijn geen cookies. Een wijziging in een ander tabblad blokkeert verdere transacties totdat de pagina wordt herladen.

Voortgangsexport bevat de hele gevalideerde snapshot, inclusief ontdubbelling en actieve booster. Import is een **vervanging**, geen samenvoeging. Ongeldige versie, saldo, objecten, overlap, wereld, dubbele gebeurtenissen en bestanden boven 5 MB worden geweigerd vóór wijziging. Terugzetten van een oude backup zet ook het hele spel terug. Dit is lokale oefensoftware: wie opslag of JSON zelf wijzigt kan spelwaarden vervalsen; er is geen beveiligde beloningsautoriteit of apparaatoverschrijdende identiteit.

## Starten en reproduceerbare controles

Vanuit de repositoryroot:

```sh
python -m http.server 8000 --directory site
# http://localhost:8000/wiskunde/rekenhuis/
node --test bronnen/rekenhuis/tests/model.test.mjs
node --test bronnen/rekenlab/tests/model.test.mjs
python tools/controleer.py
python tools/browsertest.py
```

Voor de eigen browserproef is Playwright alleen als ontwikkelhulpmiddel nodig (niet in de site). Zet `NODE_PATH` naar de beschikbare node_modules en voer `node bronnen/rekenhuis/tests/browser.cjs` uit. Optioneel `REKENHUIS_BROWSER` = bestaand Chromium/Edge-pad; `PYTHON` = Python-executable; `REKENHUIS_SCREENSHOT_DIR` = bestaande map voor screenshots. De proef start/stopt zelf een HTTP-server op een vrij gekozen lokale poort. Gebruik HTTP(S), geen file:// voor ES-modules.

## Testresultaten op Windows, 20 oktober 2026

- Tien modeltestgroepen slagen op Node 24.19.0, inclusief 99 combinaties van juist/fout, drie moeilijkheidsrelaties en geen/×2/×3-booster. Afzonderlijk: gemengde reeks, hintgebruik, eerste beheersing, dubbele sessie met gewijzigd eventId, afgebroken reeks en ongeldige contractgegevens.
- Alle zes objecten in vier draaiingen: kamerranden, volledige voetafdruk, overlap, verplaatsen en opbergen gecontroleerd. Aankopen controleren saldo, onbekende producten en dubbele instantie-ID's.
- Opslag/export/import: herstel van positie, rotatie, booster en ontvangstbewijzen; afwijzen van kapotte versies/saldi/objecten/posities en dubbele gebeurtenissen; geen nieuwe beheersingsbonus of sessiebeloning na herstel.
- Bestaande Rekenlab-modeltests slagen: acht groepen met 20.000 gegenereerde opgaven. Een rechtstreeks `Practice.summary()` wordt door Rekenhuis ontvangen zonder wijziging aan de generator; tien juiste passende antwoorden leveren 30 munten.
- Eigen browserproef slaagt in Microsoft Edge/Chromium op 390, 768 en 1280 px: simulator, ×2, opnieuw indienen, aankopen, touch-tik op de vloer, botsing, rotatie, coördinatenbediening, pijltjes/Enter/spatie, opbergen, herladen, werkelijke exportdownload, voortgangsimport en resultaatimport. Geen horizontale pagina-overloop, JavaScript-fouten, 404 of externe verzoeken. Desktop- en telefoonbeelden visueel bekeken.
- Geblokkeerde localStorage: spelen en exporteren blijven werken. Een wijziging in een tweede tabblad blokkeert overschrijven uit het eerste.
- `python tools/controleer.py`: **35 onderdelen in 8 vakken, 75 HTML-bestanden, Alles in orde**. `git diff --cached --check`: geen whitespacefouten.
- Algemene `tools/browsertest.py`: **60 pagina's in orde**. Twee bekende waarschuwingen voor horizontale overloop op 390 px: Schakelingenlab (613 px) en het practicum (565 px), zoals vastgelegd in AGENTS.md. Uitgevoerd met tijdelijk geïnstalleerde Python-Playwright en de bestaande Edge-browser. Het controlescript blijft ongewijzigd; een lokale runner stelt uitsluitend het browserpad in.
- GitHub-workflow **Rekenhuis fase 1** slaagt op de eerste codecommit: zowel modeltests als de volledige Chromium-browserproef. De algemene workflow vond eerst een vaste telling van bestaande niveau-etiketten in `ruimte-browser.py`; de optionele niveauvermelding van de nieuwe tegel is daarom in de gewone omschrijving gezet. De bestaande test en bestaande etiketten zijn niet gewijzigd.
- Ook op de tegelcorrectie `4240e9f` slaagt de Rekenhuis-workflow op GitHub (model- én browserproef). Een lokale herhaalrun tijdens de algemene browsercontrole liep op een laadtimout; dit is geen geslaagde run. De eerder volledig geslaagde Windows-proef en beide geslaagde Linux/Chromium-CI-runs zijn de bedieningscontrole. De eindherhaling en overige algemene CI-status worden in de PR vermeld.

Niet getest: fysieke touchapparaten, Safari/Firefox, afzonderlijke schermlezerproef, leerlingklassentest en definitieve spelbalans. GitHub-CI staat los van deze lokale resultaten.

## Uitbreiding na deze fase

Het stijlregister heeft elf afzonderlijke ID's, inclusief `hardcore-gaming` en `neon-cyber`. De andere negen namen zijn voorlopige technische voorbeelden, geen definitieve cataloguskeuze. Circa 375 artikelen kunnen als data worden toegevoegd zonder beloningsregels te veranderen; bij die omvang is filtering/paginering van de winkel nodig. Elke eigendom heeft een eigen instantie-ID en plaatsing; toekomstige kamers/verdiepingen/kavels krijgen eigen ID's en grenzen.

Dieren kunnen later een nieuw catalogus-kind en eigen renderer/gedrag krijgen. Animaties vereisen pauze en reduced-motion-ondersteuning. Stadion, zwembad, dierentuin, helikopterplatform en bouwprojecten vragen grotere voetafdrukken en afzonderlijke fase-/vereistenmodellen. Die zijn bewust nog niet geïmplementeerd. Andere boosters kunnen via configuratie en expliciete geschiktheidsregels worden toegevoegd, zonder generatorafhankelijkheid.

Vervolg: klassentest voor muntbalans, prijzen en geschikte reeksen; definitieve catalogus/stijlen; contractafstemming en expliciete live-adapter met ontvangstbevestiging; schemamigraties en grotere werelden. Test daarnaast echte tablets, Safari/Firefox en schermlezers. Touch is nu geëmuleerd getest in Chromium; geen fysieke-apparatenclaim.
