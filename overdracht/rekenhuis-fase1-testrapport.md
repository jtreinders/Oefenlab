# Rekenhuis v1.0 – eindcontrole fase 1

Status: **technisch gecontroleerd, ter beoordeling**. Geen opdracht tot fase 2 uitgevoerd. De blokmeubels en het zichtbare raster zijn uitsluitend tijdelijke testbeelden; zij leggen de definitieve spelstijl niet vast.

## Actuele basis en wijzigingen

De afronding is gebaseerd op GitHub `main` **3865f9b**: inclusief Presentatielab PR #49, de buiten deze uitvoering samengevoegde Rekenhuis PR #48 en Rekenlab G1 PR #50. `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, de eerdere Rekenhuis-overdracht en de gewijzigde Rekenlab-overdracht/LEESMIJ zijn gelezen. De ontwikkelafspraken zijn ongewijzigd. Resultaatcontract 1.0 blijft na G1 gelijk; de interne planner wordt niet naar Rekenhuis geëxporteerd.

De eerdere Rekenhuis-branch is niet overschreven. Deze afronding staat op `fix/rekenhuis-fase1-afronding` en krijgt een afzonderlijke PR. De eigenaar/een andere uitvoering had het niveaulabel **Voorkennis** en de telling van 22 kaartlabels al toegevoegd; beide zijn uit main behouden. Geen merge naar main of publicatie vanuit deze afronding.

Eén productcorrectie: bij twee identieke inventarisvoorwerpen gebruikte toetsenbordfocus voorheen dezelfde tekst als sleutel. Opnieuw tekenen kon daardoor de focus naar het eerste voorwerp verplaatsen. De sleutel gebruikt nu het unieke instantie-ID; de keuze en focus blijven bij hetzelfde voorwerp.

De eigen browserproef kiest voortaan een vrije poort via het OS en wacht op de startmelding van de zelf gestarte server. Zo kan een oude server op de vroegere vaste poort niet als gereedheidsbewijs dienen. Laadfouten worden bovendien in de diagnose opgenomen. Dit verhelpt een zwakte in de proefopstelling; de precieze oorzaak van de eerdere lokale laadtimouts is niet bewezen.

## Resultaten

| Controle | Uitkomst en dekking |
| --- | --- |
| Muntregels | Geslaagd: 99 combinaties van 0–10 juiste antwoorden, drie niveaus en geen/×2/×3. Tien goed levert onder/passend/hoger 20/30/40 op; met ×2 20/50/70; met ×3 20/70/100, zonder beheersingsbonus. |
| Eerste beheersing | Geslaagd: +20 eenmaal per vaardigheid/gebeurtenis, ook bij herhaling over sessies en herstel. Geen vermenigvuldiging van deze bonus. |
| Boosters | Geslaagd: uitsluitend goede passende/hogere antwoorden worden vermenigvuldigd. Maximaal één actief, geen verbruik bij lagere of afgebroken reeks; voorraad/actieve duur blijven behouden na export/import. |
| Dubbele sessie | Geslaagd: herindienen, gewijzigd uitvoer-eventId en herindienen na herladen/import veranderen saldo, ontvangstbewijs of boosterduur niet. De sessie-ID is leidend. |
| Aankopen | Geslaagd: correcte afschrijving, te weinig munten, onbekend product en dubbele instantie-ID. Startmunten blijven buiten verdiende munten. |
| Plaatsing | Geslaagd: zes objecten × vier draaiingen, volledige voetafdruk, grens/overlap, verplaatsen en opbergen. Ongeldige plaatsing laat de staat intact. |
| Muis/toetsenbord | Geslaagd in Edge/Chromium op 390/768/1280 px: klikken, coördinaten, pijltjes, Enter en spatie. Extra regressie voor twee gelijke meubels en behouden focus. |
| Touch | Geslaagd met geëmuleerde touch op 390 px: kopen, inventariskeuze, plaatsen, draaien, verplaatsen en opbergen allemaal met `tap()`. Geen fysieke-tabletclaim. |
| Opslag en bestanden | Geslaagd: localStorage/herladen, echte JSON-download, vervangende voortgangsimport, resultaatimport, ontdubbeling na herstel, foutieve JSON/versie/saldi/posities, geblokkeerde opslag en tweede tabblad. |
| Rekenlab na G1 | Geslaagd: 24 bestaande groepen, inclusief 20.000 generatorinstanties en zestien G1-groepen. Een echt `Practice.summary()` wordt nog steeds ontvangen. |
| Eigen modeltests | Geslaagd: 12 groepen; samen met de 24 Rekenlab-groepen **36 unieke testgroepen**. De G1-test wordt al vanuit de modeltest geïmporteerd; niet dubbel als extra dekking geteld. |
| Weergave versus plaatsing | Geslaagd: vervangen van kleur, visuele hoogte, assetversie en synthetische metadata voor vier beelden/animatie verandert de opgeslagen plaatsing en botsingen niet. Dit is een logische isolatieproef, geen bewijs van al werkende WebP- of animatierendering. |
| Pagina en bronnen | Eigen browserproef geslaagd zonder JavaScript-fouten, mislukte bronverzoeken, 404, externe verzoeken of horizontale pagina-overloop. |
| Statische repositorycontrole | Geslaagd: 35 onderdelen in 8 vakken, 75 HTML-bestanden, **Alles in orde**. |
| Controleregels zelf | Geslaagd: `audit-controles.py` bewijst dat een nieuwe ongeldige stijluitzondering en een onbekend catalogusonderwerp worden afgekeurd. |
| Algemene paginaproef | Geslaagd op de bijgewerkte checkout: **60 pagina's in orde** op 1280 en 390 px. Uitsluitend twee reeds bekende waarschuwingen: Schakelingenlab 613 px en practicum 565 px bij een viewport van 390 px, zoals vastgelegd in AGENTS.md. |

Gebruikte opdrachten vanuit de repositoryroot:

```sh
node --test bronnen/rekenhuis/tests/model.test.mjs bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenhuis/tests/browser.cjs
python tools/controleer.py
python tools/browsertest.py
git diff --check
```

Lokale browseromgeving: Node 24.19.0, de beschikbare gebundelde Node-Playwright en geïnstalleerde Microsoft Edge. `NODE_PATH` verwijst naar het ontwikkelpakket; `REKENHUIS_BROWSER` kiest Edge. Voor het bestaande Python-paginascript gebruikt een tijdelijke runner buiten de repository dezelfde Edge-browser en logt voortgang. Het script in `tools/` blijft ongewijzigd. Browserpakketten zijn uitsluitend testgereedschap, geen site-afhankelijkheden.

## Bouwengine en verwisselbare beelden

**Conclusie: de plaatsingslogica hoeft niet opnieuw te worden geschreven voor andere isometrische afbeeldingen of animaties met dezelfde logische voetafdruk.** `world.mjs` toetst catalogusbreedte/diepte, gehele tegelcoördinaten, kamer-ID, rotatie en bezetting. Het gebruikt geen beeld-URL, pixelafmetingen, kleur of animatieframe. Opslag bewaart catalogus-/instantie-ID en plaatsing. `art.mjs` tekent de tijdelijke objecten; de vloer/wanden en objectvolgorde worden nu in `app.mjs` getekend.

De renderer is nog geen complete algemene assetrenderer. Er zijn nu geen beeldbestanden per draaiing, pixelankers, spriteframes, assetcache, animatieklok of uitgebreide occlusieregels. De eenvoudige x+y-volgorde en hardcoded testvormen zijn voldoende voor de proefkamer, maar geen garantie voor hoge/overhangende meubels. Voor fase 2 zijn daarom een expliciet visueel assetcontract en rendereruitbreiding nodig, terwijl `fits`, `place`, `store` en de beloningsengine gelijk kunnen blijven. Verandert ook de logische meubelmaat, dan is een catalogus-/opslagmigratie nodig; dat is geen loutere beeldwissel.

## Resterende problemen en grenzen

- Geen bekende open functionele fout binnen de uitgevoerde fase-1-proeven. Dit is geen volledige handmatige toets van iedere handeling in alle bestaande labs.
- Fysieke touchapparaten, Safari/Firefox, schermlezers en de klassentest ontbreken. De muntbalans en betekenis van een geschikte reeks blijven voorlopig.
- Livebezorging vanuit Rekenlab ontbreekt; de expliciete resultaatimport werkt. Alleen definitieve completed/aborted-resultaten worden beloond.
- Lokale opslag/JSON is geen beveiligde beloningsautoriteit. Een oude backup zet het hele spel terug; er is geen identiteit tussen apparaten. Ontvangstbewijzen groeien mee; bij opslaglimieten moet de leerling exporteren.
- Het raster, blokmeubels, één 6 × 6-kamer en elf voorlopige stijl-ID's zijn technische proefvoorzieningen. Er is geen definitieve catalogus, stijlkeuze of fase-2-voorbeeldkamer gebouwd.
- Rekenlab noemt afzonderlijke resterende G2/G3-auditpunten, onder andere inhoudsvariatie en actieve exports. Die zijn geen nieuwe regressies door deze afronding; de engine is hier niet gewijzigd. Rekenhuis weigert actieve exports en rekent de door de generator aangeleverde moeilijkheidsrelatie niet opnieuw uit.

Het begrensde voorstel voor de volgende stap staat in [rekenhuis-fase2-voorstel.md](rekenhuis-fase2-voorstel.md). Uitvoering vereist een nieuwe opdracht.
