# Speelbare Retro Arcade-proef — levering A

De drie bestaande artikelen zijn interactief in het echte Rekenhuis geïntegreerd, achter `?retroproef=1`. Geen nieuwe catalogus, economie of productiecollectie. De gebruiker beoordeelt nu de werkende kamer; dit is geen voorstel voor nog een onderzoeksronde. Niet gemergd of gepubliceerd.

## Openen

Vanaf de repositoryroot, op branch `feature/rekenhuis-retro-arcade-delivery-sprint-20261108`:

```sh
python3 -m http.server 8000 --directory site
```

**[Open de proef](http://localhost:8000/wiskunde/rekenhuis/?retroproef=1)** · [Dezelfde opgeslagen kamer met bestaande beelden](http://localhost:8000/wiskunde/rekenhuis/?retroproef=1&retrovergelijk=1).

Kies een meubel, draai het, sleep het of kies een vrije tegel. Opbergen en opnieuw plaatsen blijven beschikbaar. Voor toetsenbordbediening: Tab naar een meubel, Enter, gebruik Draai 90°; Tab naar de vloer, pijltjes en Enter. Ook het bestaande formulier met rij/kolom werkt. Herlaad om opslag te controleren. Proefwijzigingen worden automatisch bewaard onder `rekenhuis_retro_voorbeeld_v1`; de normale sleutel `rekenhuis_v1` wordt niet gelezen of geschreven door de proefloader. De vergelijkingslink gebruikt dezelfde proefsave.

## Werkelijke browserbeelden

| Schermbreedte | Voorzijde | Achterzijde |
|---|---|---|
| 390 px | [Kamer](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/room-390.png) | [Kamer](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/rear-390.png) |
| 768 px | [Kamer](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/room-768.png) | [Kamer](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/rear-768.png) |
| 1280 px | [Kamer](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/room-1280.png) | [Kamer](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/rear-1280.png) |

[Bestaande vormgeving, dezelfde drie artikelen](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/baseline-1280.png) · [Richting 1](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/view-1-1280.png) · [Richting 3](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/view-3-1280.png) · [Mobiele bediening](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/interaction-390.png) · [Desktopbediening](../../bronnen/rekenhuis/retro-arcade-delivery/screenshots/interaction-1280.png) · [Korte echte schermopname](../../bronnen/rekenhuis/retro-arcade-delivery/video/retro-interactie-1280.webm).

Dit zijn Chromium-screenshots van de echte spelrenderer, geen samengestelde illustraties. De vooraanzichten tonen de beginindeling, de achteraanzichten de daadwerkelijk verplaatste/opgeslagen indeling na interactie. De retrocamera is iets dichter gekaderd dan de standaardcamera; het projectieraster blijft exact 2:1.

## Bronnen en methode

Rechtstreeks overgenomen uit [PR #402](https://github.com/jtreinders/Oefenlab/pull/402), commit `6313fc9f79ec2b93e250dabc8d89e706356d9294`: [originele PNG's en contactbladen](../../bronnen/rekenhuis/retro-arcade-pilot/references/) en [oorspronkelijke prompts](../../bronnen/rekenhuis/retro-arcade-pilot/prompts/). De nieuwe proef gebruikt `sofa-main.png`, `desk-main.png`, `pc-main.png` en `style-arcade-revision.png` daadwerkelijk als pixelbronnen. Geen nieuw procedureel bureaumodel.

Eén aanvullende image_gen-aanroep met dezelfde drie hoofdbeelden en vaste objectpaspoorten leverde [drie achteraanzichten](../../bronnen/rekenhuis/retro-arcade-delivery/rear-source.png). De [exacte prompt](../../bronnen/rekenhuis/retro-arcade-delivery/rear-prompt.txt) is bewaard. [build.py](../../bronnen/rekenhuis/retro-arcade-delivery/build.py) snijdt uit, schoont alpha op, spiegelt en exporteert twaalf lossless WebP's. De oorspronkelijke bronnen blijven intact. [Manifest](../../site/wiskunde/rekenhuis/assets/retro-trial/manifest.json) bevat bronhashes, richting, formaat en vloeranker. Hout- en wandmateriaal zijn echte uitsneden uit de sfeerplaat; wandlichtbakken, verlichting, tegelinleg en contactschaduwen zijn spelpresentatie. Er is geen arcadekast toegevoegd of als bezit voorgesteld.

| ID | Echte footprint | Bestaand catalogusanker | Proefregistratie |
|---|---|---|---|
| `sofa` | 2 × 1 | (160,180), canvas 320² | gecentreerd op echte footprint, voorste voet op voorrand |
| `desk` | 2 × 1 | (160,180), canvas 320² | idem; nieuwe beeldmetadata, geen wijziging in speldata |
| `gaming-pc` | 1 × 1 | (160,180), canvas 320² | idem |

Oneven rotaties wisselen breedte/diepte volgens `world.mjs`. Positie blijft `project(x,y) − assetAnchor`. De logische footprint, hitbox, plaatsingsregels, prijzen en IDs zijn ongewijzigd; alleen de proefresolver kiest andere beeldmetadata. De echte `buy`, `reward`, `place`, `store`, savevalidatie en transactie-/Web-Lock-opslag worden hergebruikt. De fixture betaalt zijn drie artikelen met echte gesimuleerde rekenresultaten binnen zijn eigen voorbeeldspel.

Richting 0 gebruikt de opgeschoonde originele voorzijde; richting 1 dezelfde bron gespiegeld. Richting 2 gebruikt het AI-achteraanzicht gespiegeld; richting 3 dat achteraanzicht zelf. Dit levert vier zichtbare richtingen met werkelijke kwartslagplaatsing, geen vier geometrisch identieke 3D-renders. Lichtzijde, kussens, groeven, pootocclusie en perspectief kunnen enigszins afwijken. Dit staat ook in de proef. De bron-pc heeft zes sleuven en kan aan een retro-radio doen denken; de glazen hardwarezijde blijft zichtbaar.

## Begrensde correcties

1. Na de eerste speelbare kamer en vergelijking met de standaardbeelden: twee verkeerde materiaaluitsneden vervangen (lampdetail in wand en vloerkleed in hout); vloercontact toegevoegd en kamer groter gekaderd. De grootste winst zit in de directe AI-meubelbeelden, stof, hout, messing en warm verlichte omgeving.
2. Bij controle van alle exports: de bijna dekkende AI-achteraanzichten genormaliseerd naar volledig dekkende objectpixels, met transparante buitenruimte. Geen derde visuele correctieronde.

Een functionele browserfout is ook opgelost: de bestaande vertrekbeveiliging behandelde de vergelijkingslink alsof de proef werd verlaten. Wisselen binnen dezelfde proefsave vraagt nu geen vertrekbevestiging; waarschuwingen voor onbewaard werk blijven gelden. Een door een voorliggend pc-raakvlak onderschept testmiddelpunt is vervangen door een werkelijk bereikbaar punt in het vaste bureau-raakvlak; geen geforceerde klik of gewijzigde hitbox.

## Controles en reproduceerbaarheid

```sh
python3 bronnen/rekenhuis/retro-arcade-delivery/build.py
python3 bronnen/rekenhuis/bouw-browser.py
node --test bronnen/rekenhuis/tests/model.test.mjs bronnen/rekenhuis/retro-arcade-delivery/retro.test.mjs
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 tools/controleer.py
# Met de lokale HTTP-server actief:
node bronnen/rekenhuis/retro-arcade-delivery/capture.cjs
```

Ontwikkelgereedschap: Python 3.12/Pillow, Node 24, Playwright en lokaal Chromium; geen nieuwe browser- of hostingafhankelijkheid. `REKENHUIS_URL` en `REKENHUIS_BROWSER` kunnen server/browser aanpassen. Voor schermopname is Playwright FFmpeg nodig (`npx playwright install ffmpeg`); het aanvankelijk ontbrekende opnamebestand is geïnstalleerd en de opname is daarna werkelijk gemaakt.

Resultaat: **105/105 modeltests geslaagd** (101 bestaande + 4 gerichte proefregressies); 46 browsermodules actueel; algemene controle meldt **Alles in orde**. Alle twaalf exports hebben alpha 0 én 255. De bronhashes en export zijn reproduceerbaar vanuit de bewaarde bronnen; de AI-generatie zelf is niet seed-reproduceerbaar.

[Machineleesbare browserresultaten](../../bronnen/rekenhuis/retro-arcade-delivery/browser-results.json): op 390, 768 en 1280 px alle drie artikelen met pointer/touch en toetsenbord gekozen, elk viermaal gedraaid, alle drie verplaatst, pc werkelijk gesleept, bank opgeborgen en opnieuw geplaatst; inventaris/plaatsing na herladen gelijk. Gewone save voor/na bytegelijk. Geen pagina-/HTTP-fouten, externe verzoeken of horizontale overloop. Geblokkeerde en beschadigde proefopslag apart getest: speelbare vensterproef, oorspronkelijke opslag niet overschreven. Combineren met andere proefparameters blijft binnen de retrosave.

Niet geclaimd: Safari/Firefox, fysieke telefoons, volledige sitebrowsermatrix, onafhankelijke visuele goedkeuring of uitrol naar alle stijlen. Deze proef betreft één 6×6-voorbeeldkamer met vaste retroafwerking; raam-/deurarchitectuur, uitbreidingen en andere catalogusartikelen zijn niet in deze stijl uitgewerkt. De gewone spelmodus houdt zijn bestaande architectuur en vormgeving. De AI-bronnen leveren geen aanvullende licentie-/exclusiviteitsverklaring; bestaande herkomstbeperkingen uit #402 blijven gelden.

## Eerdere pogingen gelezen en benut

#393 bouwde een consistente Blender-stoel, maar stof en licht bleven achter. #394 leverde sterke AI-hoofdbeelden, met te grote geometrieverschillen tussen richtingen. #398 en #399 verbeterden een gamingbed in Blender, maar bleven steken op stoffering, naden en mobiele kwaliteit. #402 leverde de nu rechtstreeks gebruikte retrobeelden; zijn opnieuw opgebouwde 3D-bureau haalde hun materiaalniveau niet. Deze levering vermijdt die reconstructielus en accepteert zichtbare, beschreven AI-verschillen voor een werkelijk werkende proef. Omdat levering A gerealiseerd is, is het volledige noodoverdrachtsdossier van levering B niet nodig.
