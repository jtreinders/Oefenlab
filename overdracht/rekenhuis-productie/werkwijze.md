# Centrale productieoverdracht Rekenhuis

Opdracht 8 november 2026: directe AI-beelden naar aantrekkelijke, speelbare stijlkamers. Deze werkwijze vervangt voor deze productieopdracht de eerdere onderzoeks-/NO-GO-lus. Maximaal twee gerichte visuele correctierondes per stijl. Geen merge of publicatie zonder toestemming.

## Vastgestelde basis

Actuele main: `de62d956af760cbd61c5690424f17fb81ea3f6e4`. Volledige levering #407 bestudeerd op `5932b216bc698fab80f0ab60016223df18c63d8d`: opdracht, resultaat, build.py, manifest/resolver, proefloader, app-integratie, kamerschil, rendererwijzigingen, modeltests, browserrunner, validatie-/browserresultaten en werkelijke kamerscreenshots. Discussietijdlijn bevat geen aanvullende opmerkingen. #407 staat open als concept en is geen onderdeel van main.

De belangrijkste opbrengst is de directe pixelbron: rijke `sofa-main.png`, `desk-main.png`, `pc-main.png` uit #402; één AI-sheet met achterzijden; per richting uitsnijden, alpha opschonen, zo nodig spiegelen en lossless export. Texturen komen als kleine uitsneden uit de stijlplaat. Geen reconstructie in Blender. De nieuwe generieke [build.py](../../bronnen/rekenhuis/productie/build.py) vervangt de hardgecodeerde 2×1/1×1-aannames door cataloguscontracten.

## Productie per collectie

1. Lees [inventaris](inventaris.md) en [machinegegevens](inventaris.json). Behoud goede beelden. Gebruik de huidige hybride Gaming-stoel en -bank ongewijzigd. Retro-beelden uit #407 niet opnieuw maken. Maak geen artikelen of prijzen op basis van een sfeerplaat.
2. Gebruik een bestaande hoogwaardige stijlreferentie; anders genereer één. Bewaar de ongewijzigde bron, exacte prompt, gebruikte referenties, datum en tool. Licht van linksboven, orthografisch isometrisch met 2:1-vloerprojectie. Een stijlreferentie is geen speelachtergrond met ingebakken meubels.
3. Schrijf per artikel een objectpaspoort: ID, echte breedte/diepte, materiaal, silhouet, vaste onderdelen, poten, arm-/rugsteunen en herkenbare details. Genereer ontbrekende voor-/achterrichtingen met dezelfde bron als referentie. Transparante achtergrond, geen tekst en geen andere artikelen op dezelfde plek. Spiegel alleen wanneer asymmetrie, tekst of functie daardoor niet misleidend wordt; vermeld bron en spiegeling per richting. Vier aparte bronnen zijn ook ondersteund.
4. Maak een JSON-specificatie voor build.py. `items` is een map met bestaande IDs; elk item heeft `width` (logische beeldbreedte), `material`, optioneel `contactInset`, en precies vier `views`. Een view heeft `source`, optioneel `crop:[left,top,right,bottom]`, `mirror`, `erode`, `alphaLow`, `alphaHigh`, `trimThreshold` en een expliciet `anchor:{x,y}`. Paden zijn vanaf de repositoryroot. `output` ligt onder `site/wiskunde/rekenhuis/assets/`; `module` onder dezelfde app; `export` is de ES-exportnaam. `limitations` beschrijft zichtbare AI-/spiegelafwijkingen. Optionele `materials` gebruikt dezelfde source/crop-structuur voor lokale textuurpixels. Bewaar specificatie en bronnen naast elkaar onder `bronnen/rekenhuis/productie/<stijl>/`.
5. Bouw met `python3 bronnen/rekenhuis/productie/build.py <spec.json>`. De uitvoer bevat vier WebP’s per ID, manifest en ES-module. Herhaal met `--check`: alle bytes moeten gelijk zijn. De bronhashes borgen bronherkomst; AI-generatie zelf is niet seed-reproduceerbaar. Alpha mag geen witte waas, gaten of ontbrekende onderdelen veroorzaken. Pas erosie niet blind toe op dunne metalen delen, bladeren of glas.
6. Integreer de ES-module in een geïsoleerd presentatieprofiel. Resolver retourneert alleen `href`, `size` en `anchor`; catalogus, spelregels en eigendom blijven leidend. Wandartikelen houden hun toegestane rotaties 0 en 3; vier exports zijn beschikbaar zonder twee extra spelrotaties te introduceren. Vloerkleden blijven vloerlaag, decoratie wandlaag; glas behoudt alpha, hout/stof/metaal blijven dekkend.
7. Gebruik echte `newGame`, `reward`, `buy`, `place`, `store`, `exportGame` en opslagtransacties voor de kamerfixture. Eigen opslagsleutel, veilige vensterterugval bij geblokkeerde/beschadigde opslag, gewone save nooit overschrijven. Voor/na gebruikt dezelfde fixture en camera. Bureau en monitor zijn afzonderlijk bezit. Gebruik #391 niet als algemene save-migratie zonder afzonderlijke contract-, migratie-, import-, hit-/diepte- en browserverificatie. Het bestaande geïsoleerde atelier uit #390 is een herbruikbare tussenstap, geen vrijgave van dragers in gewone saves.
8. Geef de kamer een samenhangende vloer, wanden, licht en contactschaduwen. Gebruik waar nuttig bestaande kamerschillen. Kleine verschillen in naden, licht of textuur zijn toegestaan. Verkeerde objecten, ernstige vervorming, zweven, verdwenen onderdelen, slechte bediening of dataverlies oplossen. Blender alleen na een concrete vergelijking waaruit blijkt dat dit beter is; #393/#398/#399/#402 tonen waarom standaard opnieuw modelleren hier geen goede productieroute is.
9. Test echte selectie, verplaatsing, sleepbeweging, toegestane rotaties, opbergen, terugplaatsen en herladen. Controleer inventaris/munten, gewone save bytegelijk, geblokkeerde/beschadigde opslag en ontbreken van externe/404-/paginafouten. Maak echte kamerbeelden op 390, 768 en 1280 px, vóór en na. Bekijk alle richtingen in de kamer en de totale compositie op mobiel. Hoogstens twee gerichte visuele correctierondes; functionele fouten blijven herstelplichtig.
10. Elke stijl eigen branch en concept-PR met proeflink/startcommando, complete artikellijst, screenshots, technische resultaten en beperkingen. Afzonderlijk mergebaar. Geen deploy, merge of hostingwijziging. Bij onvolledige levering: feitelijk overdrachtsrapport met uitgevoerde stappen, bestanden, bruikbare beelden, resterende blokkade, eerdere methodes en concrete overnameopdracht; geen nieuw algemeen onderzoeksvoorstel.

## Projectie en vloerankers

`world.mjs` projecteert een tegel naar `(300+40(x-y),100+20(x+y))`. Oneven rotaties wisselen catalogusbreedte/-diepte. Renderpositie is `project(x,y) - anchor`. De generieke onderrandbenadering uit #407 is `anchor.x = beeldbreedte/2 - 20(w-d)` en `anchor.y = beeldhoogte - (20(w+d)-contactInset)`. Dit centreert het silhouet boven de echte footprint en zet het laagste voetcontact op de voorrand. Gebruik een expliciet gemeten anker voor asymmetrische vormen, wanddecoratie of apparatuur; controleer dit visueel in de echte kamer. Metadata is geen wijziging aan opgeslagen coördinaten, footprint of hitbox.

## Validatie en inventaris verversen

```sh
node bronnen/rekenhuis/productie/catalog.mjs
# Inventarisgenerator gebruikt reeds opgehaalde PR-status en refs; zie inventory.mjs.
python3 bronnen/rekenhuis/productie/build.py bronnen/rekenhuis/productie/<stijl>/spec.json
python3 bronnen/rekenhuis/productie/build.py bronnen/rekenhuis/productie/<stijl>/spec.json --check
python3 bronnen/rekenhuis/bouw-browser.py --check
node --test bronnen/rekenhuis/tests/model.test.mjs
python3 tools/controleer.py
python3 -m http.server 8000 --directory site
```

Browsertests en screenshots zijn expliciet onderdeel van deze opdracht. Gebruik geïsoleerde Playwright-contexten, lokaal Chromium en de bestaande echte app. Geen nieuwe server-/runtimeafhankelijkheid voor spelers. Testverslagen benoemen werkelijk geteste engines; geen Safari-claim op basis van Chromium.
