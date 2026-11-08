# Weerlab — publicatiecontrole 5 november 2026

Geteste main-basis: `77deaca` (met #345). De definitieve merge-SHA van deze
publicatiecontrole staat bij PR #346 en in de oplevering. De 53 bedoelde
publicatiebestanden zijn exact vastgelegd in `publicatie-bestanden.sha256`.

## Wijzigingen en PR’s

- #313 (Amazone) en #314 (Sahara) waren al gemergd; beide verbeteringen aanwezig.
- #345 daadwerkelijk getest, verbeterd met wachten op voltooide landschaplagen,
  zes screenshots beoordeeld, CI groen en gemergd als `77deaca`.
- #346 herstelt mobiele regiovergelijking: vóór herstel werd 390 px verbreed tot
  458 px. Gridkolom en vergelijkingstabel passen nu binnen de pagina. Bron-CSS
  en gebouwde CSS samen aangepast. Geen landschap, kern of ander lab gewijzigd.
- De oude Sahara-test mat bij diepte .70 vrijwel langs de nieuwe duinruggen:
  18,26 tekeneenheden in plaats van de oude eis >25. De test bewaakt daar >15
  en daarnaast >25 op vier doorsneden (.65/.72/.75/.80). Geen model- of
  terreinaanname aangepast; de oorspronkelijke run had 10 goed / 1 fout,
  na herstel 11 goed / 0 fout / 0 overgeslagen.
- Nieuwe `regio-browser.py` en `prestaties-browser.py`, plus actuele instructies
  in `bronnen/weerlab/BOUWEN.md`. Geen CI-workflow toegevoegd of aangepast.
- Concepten #308/#309/#310 bekeken: assetcontrole/archief/implementatiekader;
  niet nodig voor deze ronde en ongemoeid gelaten.

## Uitgevoerde controles

| Controle | Geslaagd | Mislukt | Overgeslagen |
|---|---:|---:|---:|
| Rekenkern `model.mjs` (afzonderlijke controles) | 1241 | 0 | 0 |
| Node-tests, acht overige suites | 53 | 0 | 0 |
| Officiële build | 1 | 0 | 0 |
| Python-structuurcontrole, incl. modulesyntax en bron = site | 1 | 0 | 0 |
| Algemene websitecontrole | 1 | 0 | 0 |
| Algemene browsercontrole: pagina’s (elk op twee breedtes) | 103 | 0 | 0 |
| Gewone browserroute: controlegroepen | 20 | 0 | 0 |
| Landschapsproef: controlegroepen | 16 | 0 | 0 |
| Waterkringloop: controlegroepen | 9 | 0 | 0 |
| A3.1: controlegroepen | 4 | 0 | 0 |
| Wereldkaart: controlegroepen | 4 | 0 | 0 |
| Regionale matrix: regio/breedte-combinaties | 18 | 0 | 0 |
| Sahara #345: breedtes | 3 | 0 | 0 |
| Canada: werkelijk afspelen/pauzeren/hervatten, breedtes | 3 | 0 | 0 |
| Firefox- en WebKit-matrices (binaries ontbreken) | 0 | 0 | 2 |

De Node-verdeling is illustratie 8, waterkringloop 8, landschap 4, scène 8,
regio 11, sneeuw 5, fase 4 en wereld 5. De kern controleert daarnaast 216
rastergevallen binnen zijn eigen rapport. Bovenstaande eenheden worden niet
opgeteld tot één kunstmatig testaantal. Zeven Weerlab-browsersuites uitgevoerd,
alle zeven geslaagd in systeem-Chromium. Overgeslagen browsers tellen niet mee.

De bestaande matrices controleren onder meer muis, echte touch/pinch,
toetsenbord, alle kaartlaagcombinaties, zoom, regioselectie, alle drie
werkvormen, oefeningen/feedback, invoer- en voortgangbehoud, herladen,
beschadigde en geblokkeerde opslag, reduced motion, pauze/hervatten,
modelregistratie, losse illustratielagen en ontbrekende-asset-foutpaden.
De nieuwe matrix voegt alle regio’s, beide seizoenen, vergelijking en Canadese
jaarbediening toe. Geen onverwachte consolefouten, externe aanvragen,
ontbrekende beelden of HTTP-fouten in de Weerlab-proeven. Alleen de bestaande
ontbrekende favicon wordt in browserfixtures met 204 afgehandeld.

`card.py`, `rapport.mjs` en `maak-werelddata.py` zijn generatoren; kaartplaatje,
historische modelrapporten en brondata hoefden niet opnieuw gemaakt te worden.
De algemene lichte controle meldt één bestaand aandachtspunt buiten Weerlab:
Meetlab mist een leerhulpknop. De algemene browsercontrole slaagt op alle 103
pagina’s (206 pagina/breedte-combinaties), met alleen de twee in AGENTS.md
bekende overflowwaarschuwingen van Schakelingenlab. Andere labs zijn niet
aangepast. Omdat de Playwright-Chromiumdownload ontbreekt, is de algemene
browsercontrole in het geheugen met `executable_path` naar systeem-Chromium
gestart; `tools/browsertest.py` zelf is niet gewijzigd.

## Visuele controle

24 afzonderlijke landschapsbeelden gemaakt en bekeken als vergelijkingsbladen:
[390 px](regios-390.jpg), [768 px](regios-768.jpg), [1280 px](regios-1280.jpg).
Elke breedte bevat Amazone, Sahara, Griekenland zomer/winter, Canada zomer/winter,
Groenland en oorspronkelijk A3.1. Viewporthoogte 1000, schaalfactor 1 en reduced
motion. Canada: juli en februari van het bestaande maandmodel. De oorspronkelijke
A3.1-browsermatrix gebruikt daarnaast haar bestaande 900px-viewporthoogte.

Amazone: gesloten gevarieerd kronendak met uitstekende reuzen; bruine meanderende
Solimões, verschillende oevers, donker uiterwaardmeer. Geen bergen, opvallend
raster of onbedoelde bosgaten gezien. Sahara: zandsteenplateau en tafelbergen,
duidelijk afzonderlijke grindvlakte en zandzee, gevarieerde duinruggen, droog
wadi met spaarzame planten; geen permanent water of opvallende geometrische
artefacten. Overige regio’s: seizoensverschillen herkenbaar, geen nieuwe visuele
regressies gezien. Hun tekenaars zijn ongewijzigd.

## Prestaties en beperkingen

In deze gedeelde cloudomgeving, met andere browsercontroles actief, kostte de
koude Amazonegenerator vóór #313 5,67 / 6,15 s en actueel 4,74 / 6,99 s.
Gemiddelden circa 5,91 versus 5,86 s: geen structurele vertraging door #313
vastgesteld. De drie runs van het definitieve prestatiescript maten daarnaast 4,38 / 6,09 /
10,73 s; de spreiding bevestigt de invloed van gelijktijdige belasting.
Cacheherhaling retourneerde telkens hetzelfde resultaat in minder
dan de meetresolutie (0 ms gerapporteerd). Het volledige eerste regiobezoek
in de belaste matrix varieerde van 10,6 tot 21,9 s, inclusief navigatie en
beelddecodering. Deze absolute tijden zijn geen telefoonbenchmark.

Actuele JS-heap in de vergelijkingsproef circa 19–20 MiB, totale Chromium-RSS
circa 565–572 MiB tegenover 524–527 MiB vóór #313. RSS omvat browser-, renderer-
en hulpprocessen; geen aparte GPU-meting of bewijs van een geheugenlek. De
koude start blijft een aandachtspunt op zwakke apparaten. Geen fysieke telefoon
of Safari getest. De herbruikbare generatorcache blijft begrensd tot vier
composities; geen beeldkwaliteit verlaagd om een meting te halen.

## Hosting en resterende publicatiestap

`Publicatie Mijndomein` (`publiceer.yml`) publiceert handmatig via SFTP met
expliciete PUBLICEREN-bevestiging. `Nachtcontrole en publicatie`
(`publiceer-automatisch.yml`) kan dat ook, maar de cron staat uit sinds 27 oktober.
Een normale merge start momenteel geen publicatie.

Laatste zichtbare succesvolle automatische workflow: run `40595659330`,
27 oktober, inclusief geslaagde SFTP-publicatiestap. Tag `gepubliceerd` verwijst
nog naar `e4c6416e058fae0b54fc7db55e71974ebadfdbe3`. De laatste zichtbare aparte
handmatige SFTP-run (`40586372353`) mislukte op 27 oktober. Deze historische
gegevens bewijzen niet dat SSH nu bereikbaar is; geen nieuwe SFTP-run gestart.

Live HTTPS-vergelijking van **alle 53** lokale Weerlab-bestanden: 53 antwoorden
HTTP 200, 52 bytegelijk, alleen `wereld.css` verschilt door de correctie in #346.
De actuele Amazone- en Sahara-code staat dus al live, ondanks de oude
publicatietag. Herkomst van die latere upload is niet uit deze Actions-historie
vast te stellen. Voor de volledige bedoelde versie moet de gewijzigde CSS nog
via de bestaande, afzonderlijk toegestane publicatieroute worden gepubliceerd.
Daarna opnieuw de 53 hashes vergelijken. Geen handmatige productiepublicatie
uitgevoerd of hostinginstelling gewijzigd.

## Oordeel en Actions

**GO voor publicatie van de gecontroleerde Weerlab-bestanden.** De gevonden
mobiele regressie en achterhaalde hoogtetoets zijn hersteld; de noodzakelijke
lokale controles zijn uitgevoerd en geslaagd. Geen bekende kritieke
Weerlab-fout over. Koude rendertijd is een middelzwaar aandachtspunt; de
ontbrekende favicon is laag en valt buiten deze app. Firefox/WebKit en fysieke
mobiele hardware zijn niet getest en worden niet als geslaagd aangemerkt.

De live Amazone is aanvullend in Chromium op 390 px geopend: scène klaar,
geen scriptfouten of overflow. De console meldt uitsluitend de bestaande
`https://jtreinders.nl/favicon.ico`-404; dit betreft geen Weerlab-asset.

PR #345: Actions-run `42122663815`, lichte controle geslaagd; browser en zip
in CI overgeslagen, browser lokaal uitgevoerd. Voor #346 geldt de actuele
[CI-status op GitHub](https://github.com/jtreinders/Oefenlab/pull/346/checks).
Conform AGENTS.md pas mergen na groene vereiste CI, opnieuw gelezen diff en
controle van actuele main/open PR’s. Nieuwe concepten #347–#350 betreffen
Rekenhuis/Rekenlab en overlappen deze wijziging niet.

Dit GO is een oordeel over de geteste publicatieversie; de live CSS-update
blijft een afzonderlijk te autoriseren productiehandeling. De automatische
nachtpublicatie is uitgeschakeld. Geen workflow handmatig gestart.
