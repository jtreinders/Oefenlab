# Weerlab — grafische bouwstenen (fase 2b, stap 3)

Stap 3 is via PR #226 op 26 oktober 2026 naar `main` gemerged door `jtreinders`.
De oorspronkelijke basis was `6bf4fe6`, inclusief PR #177 en #183.
De herstelcontrole hieronder vertrekt vanaf `main` `07f6809`.
Uitsluitend deze map is toegevoegd. Geen wijziging aan rekenkern, productiebeeld,
`site/`, bouwscript of workflows. Dit is een bibliotheek met een werkbank; geen nieuwe app.
Stap 4 (decorlaag) en stap 5 (hertekenen van de app) zijn niet uitgevoerd.

## Bekijken

Start vanuit de repository-root `python3 -m http.server 8773` en open
`http://localhost:8773/overdracht/weerlab/bouwstenen/index.html`.
Gebruik HTTP wegens ES-modules. Alle bestanden, lettertypen en vergelijkingsbeelden
zijn lokaal. De referentie en oudere screenshots staan uitsluitend in de vergelijking,
niet onder de landschapstekening. Geen externe afbeeldingen, CDN, opslag of trackers.

## Bibliotheek gebruiken

De zelfstandige modules staan in `lib/`; geen module behalve de demo importeert de
rekenkern. Er is geen globale tekenstatus, DOM-afhankelijkheid of animatielus in de
bouwstenen. Iedere Canvas-bouwsteen bewaart en herstelt de context, ook na een fout.
Canvas wordt direct getekend; er is geen SVG-rasterisatie of ingelezen beeldmateriaal.

```js
import {boom} from './lib/vegetatie.mjs';
import {wolk} from './lib/wolken.mjs';
boom(context, {x:120, y:200, schaal:.8, soort:'loof', seed:17});
wolk(context, {x:300, y:80, breedte:200, hoogte:70, type:'bui', seed:8});
```

Alle afmetingen zijn logische tekenpunten; `x`, `y` en `schaal` gelden voor alle
Canvas-bouwstenen. De voet van een boom/huis/rots ligt op `(x,y)`; zee en ondergrond
beginnen linksboven. Canvas-y neemt naar beneden toe. Een vaste `seed` geeft hetzelfde
beeld, zonder springende bomen bij een nieuwe berekening. Geef iedere instantie een
eigen seed voor variatie. `canvasKader` begrenst de pixelratio op 2.

| Module | Export en invoer naast positie/schaal |
| --- | --- |
| `basis.mjs` | `palet`, `random(seed)`, `canvasKader(canvas,w,h)` en tekenhulpen |
| `wolken.mjs` | `wolk`: type stapel/laag/bui, breedte, hoogte, seed |
| `terrein.mjs` | `berg`: punten, bodem, seed; `rots`; `sneeuwAccent`: punten, koud per punt, seed; `ondergrond`: breedte, hoogte, grondwater (0–1 of null), seed |
| `vegetatie.mjs` | `boom`: soort den/loof/slank, seed; `struik`: seed; `gras`: breedte, seed |
| `water.mjs` | `zee`: breedte, hoogte, seed; `golf`: breedte, hoogte, kleur, dikte; `rivier`: punten in stroomrichting, breedte; `neerslag`: breedte, hoogte, intensiteit 0–1, sneeuw, seed |
| `mens.mjs` | `huis`; `akker`: seed |
| `pijlen.mjs` | `procesPijl`: soort water/vegetatie/energie/lucht, punten, unieke id, breedte; geeft een SVG-fragment terug |
| `modelbeeld.mjs` | `modelbeeld(resultaat,{breedte,zeeniveau,meterschaal})`: gesorteerde kopieën met schermpositie, nat/koud en oorspronkelijke T/regen |

Tekenfuncties verwachten eindige maten en een geldige Canvas2D-context. De demo vangt
ontbrekende Canvas af voordat ze tekent. `rivier` weigert omhooglopende segmenten.
SVG-pijlen valideren soort, marker-id en coördinaten. Houd marker-id's uniek per pagina.
Pijlen hebben een vaste schermlijndikte; namen en uitleg horen in toegankelijke HTML.
Voor een andere modelschaal pas je de projectie aan, niet de materiaalcode.

## Wetenschappelijke grenzen

- Het silhouet wordt uitsluitend door het ingelezen profiel bepaald. Geen extra
  achtergrondbergen, geen decoratieve wijziging aan de modelhoogte.
- Regen en sneeuwval verschijnen alleen bij `regen > 0,003 g/kg` boven land. Dit is
  een zichtbaarheidsondergrens; hoeveelheden staan onverkort in de HTML-modelwaarden.
  Neerslagkolommen eindigen vóór hun eigen terreinpunt. Vlokken volgen `T ≤ 0 °C`.
- Een wit bergaccent betekent alleen een koud pakketje op die plek. De kern heeft
  geen ijsfase, sneeuwvoorraad of smeltwaterberekening. Ook in een droog voorbeeld
  kan een koud accent zichtbaar zijn; het is geen claim over een sneeuwdek.
- Wolkhoogte en omvang zijn schematisch bij natte punten geplaatst en staan niet
  voor een berekende wolkendikte. De wolkenbasis staat apart als berekende waarde.
- De beek volgt de afnemende loefhelling richting zee. Geen berekende afvoer; bos,
  boomgrens (1550 m), huizen, akkers en grondwaterniveau zijn schematische aankleding.
- De grondwaterpijl toont een aangenomen drukverval naar de kust. De opwaartse
  waterpijl betekent verdamping; de aparte luchtpijl betekent luchtverplaatsing.
  Energie en vegetatie zijn eveneens schematische processen, zonder berekende flux.

## Visuele vergelijking

[Volledige pagina 1280 px](schermafbeeldingen/overzicht-1280.png) ·
[Volledige pagina 390 px](schermafbeeldingen/overzicht-390.png) ·
[Losse bouwstenen 1280 px](schermafbeeldingen/bouwstenen-1280.png) ·
[Losse bouwstenen 390 px](schermafbeeldingen/bouwstenen-390.png)

| Eerdere stijl B | Nieuwe proefcompositie |
| --- | --- |
| ![Stijl B](../stijlproeven/schermafbeeldingen/b-1280.png) | ![Nieuwe compositie](schermafbeeldingen/landschap-1280.png) |

De demo toont ook de [goedgekeurde referentie](../referentie/chatgpt-visueel-ontwerp-2.jpg).

| Materiaal | Stijl B → stap 3 | Afstand tot referentie |
| --- | --- | --- |
| Wolken | Losse bolletjes → één contour met interne zachte volumeverschillen; drie vormen | Minder fijn opgebouwde randen en turbulentie dan het referentiebeeld |
| Berg | Herhaalde gebogen banden → onregelmatige lichtfacetten en fijne rotskorrel | Doorsnede blijft bewust zichtbaar; geen fictieve grillige bergkam |
| Vegetatie | Eén herhaalde den → drie silhouetten, struiken, gras, zaden per exemplaar | Bomen blijven illustratief; beoordeling op digibordafstand nodig |
| Water | Rechte streepjes → Bézier-rimpels met variabele lengte; beek bergaf | Geen fotorealistische golfslag of perspectivisch rivierdal |
| Ondergrond | Grote egale banden → lagen, inclusies en aparte grondwaterzone | Geen berekende geologie of hydrologie |
| Pijlen | Eén lijnsoort → vier lijnstijlen in losse SVG-laag | Scherp op beide breedtes; namen staan buiten het beeld |

Licht komt linksboven; schaduwvlakken liggen rechts. De vlakke lichte achtergrond is
alleen een neutrale werkbank. Een zon, verre bergketens, atmosferische decorlaag,
nieuwe appbediening en landschapsintegratie zijn buiten deze stap gehouden.
De beelden zijn visueel bekeken. Het referentieniveau is een kwaliteitsdoel, geen
behaalde certificering; het oordeel over materiaalrijkdom blijft bij de docent.

## Prestaties en toegankelijkheid

De volledige metingen staan in [browser-resultaten.json](browser-resultaten.json).
Het betreft desktop-Chromium, 12 wisselingen per breedte/bewegingsvoorkeur. Tijden
meten alleen de synchrone Canvas-landschapsopbouw (`performance.now`), niet modelrekentijd,
netwerk, compositing of de eerste paginalaad. Geen FPS- of oudere-telefoonbenchmark.
Er is geen permanente tekenlus. Een proceskeuze ververst alleen SVG; een modelkeuze
of breedtewijziging ververst Canvas. De catalogus tekent alleen bij breedtewijziging.
Acht canvassen gebruiken samen 1.205.000 rasterpixels bij DPR 1 (circa 4,6 MiB ruwe
RGBA-opslag), maximaal viermaal dat bij DPR 2; browser- en GPU-overhead komen erbij.

- 17 px HTML-tekst; geen kleine ingebakken labels. Op 390 px staan catalogus en
  waarden onder elkaar. De volledige doorsnede schaalt mee; afzonderlijke materialen
  zijn op hun eigen kaarten groter te bekijken.
- Echte benoemde selectvelden, bediening met toetsenbord, doelhoogte ≥44 px,
  zichtbare focus van 3 px; de test controleert dit.
- Processen verschillen in lijnstijl, kleur én naam. SVG boven het landschap is
  decoratief voor hulptechnologie; dezelfde procesnaam staat in de bediening.
- Canvas heeft een beeldrol en naam; beschrijving, materiaalnamen, modelwaarden en
  wetenschappelijke beperkingen blijven als HTML beschikbaar bij Canvas-uitval.
- Geen animaties bij normale of verminderde beweging. Geen pauzeknop nodig.
- Tekstkleur `#17383b` op wit: 12,61:1; op achtergrond `#f5f4ee`: 11,44:1.
  Accenttekst `#665326` op achtergrond: 6,73:1; links `#285e77`: 6,44:1.
  Proceskleuren zijn geen tekstkleuren. Volledige screenreader-audit, echte oudere
  telefoon en digibord bij daglicht zijn nog niet getest.

## Herhalen van de controles

```sh
node overdracht/weerlab/bouwstenen/test-modelbeeld.mjs
python3 overdracht/weerlab/bouwstenen/test-browser.py  # server 8773 actief
node bronnen/weerlab/tests/model.mjs
python3 bronnen/weerlab/tests/structure.py
python3 tools/controleer.py
python3 bronnen/weerlab/tests/run-browser.py
python3 tools/browsertest.py
```

`test-modelbeeld.mjs` controleert 48 scenario's op onveranderde modeluitkomsten,
plaats van natte/koude punten en aflopende beek. De browsercontrole test beide
breedtes, beide bewegingsvoorkeuren, model- en proceskeuzes, focus, doelgroottes,
Canvas-uitval, overloop, console, ontbrekende bestanden en externe verzoeken.
Screenshots en metingen worden door die test bijgewerkt.

## Resultaten van de oorspronkelijke oplevering

- Eigen browsercontrole: geslaagd op 1280 en 390 px, normale en verminderde
  beweging; geen consolefouten, ontbrekende bestanden of externe verzoeken.
- Canvas-opbouw: medianen 13,7–30,15 ms, maxima 26,4–50,1 ms in de toenmalige
  run (vóór de verfijningscommits). De sitebrede browsercontrole liep tegelijk: dit is een indicatie
  onder gedeelde desktopbelasting, geen vast prestatiebudget voor een telefoon.
- Adaptertest: 48 scenario's geslaagd. Bestaande kern: 1241 controles en
  216 rastergevallen geslaagd. Structuurcontrole en `tools/controleer.py`: in orde.
- Bestaande Weerlab-browsercontrole: alle inhoudelijke assertions doorlopen,
  maar eindassertie faalt op de al bij PR #177 beschreven console-404 (favicon).
  Deze bestaande sitepagina is niet aangepast; gegenereerde fase-2-screenshots
  zijn hersteld en horen niet bij de diff.
- De standaard sitebrede browseropdracht mist zijn Playwright-browserinstallatie.
  Dezelfde controle is aanvullend gestart met `/usr/bin/chromium`, via een tijdelijke
  launcher buiten de repository; geen wijziging aan test of workflows.

Bij de oorspronkelijke oplevering bleef de PR concept voor visuele beoordeling.
PR #226 is inmiddels door de eigenaar gemerged. Een echte telefoon en een werkelijk
digibord blijven nog te controleren; stap 4 en 5 zijn niet gestart.

De aanvullende sitebrede run is afgerond: **94 pagina's in orde**. Alleen de twee
bekende mobiele overloopwaarschuwingen van Schakelingenlab/practicum blijven staan.
Geen fouten. De eigen bibliotheekcontrole en deze regressie wijzigen geen productiecode.


## Herstelcontrole na de merge van #226

De drie aanvullende verfijningscommits maakten wolken, neerslag en bergtextuur
zachter. Daarbij ontbrak in `lib/terrein.mjs` een sluitend aanhalingsteken achter
`#304c4126`. Hierdoor kon de demo niet starten, terwijl de algemene controle groen
was: die controle omvat de modules van deze werkbank niet.

De herstelbranch voegt uitsluitend dat aanhalingsteken toe en behoudt alle
verfijningen. `test-browser.py` controleert nu vóór de browserstart met `node --check`
alle `.mjs`-bestanden in deze map. De zes screenshots en `browser-resultaten.json`
zijn bijgewerkt; de vergelijking hierboven toont daardoor de verfijnde versie.

- Syntaxcontrole en eigen browsercontrole slagen op 1280 en 390 px, met normale
  en verminderde beweging, toetsenbediening, focus en Canvas-uitval. Geen overloop,
  consolefouten, ontbrekende bestanden of externe verzoeken.
- Adaptertest: 48 scenario's; bestaande kern: 1241 controles / 216 rastergevallen.
  Structuurcontrole en repositorycontrole slagen (113 HTML-bestanden).
- Nieuwe desktopmeting: medianen 12,35–28,9 ms, hoogste meting 59,5 ms.
  Dit blijft een indicatieve meting op een gedeelde desktop, geen telefoonbudget.
- De oorspronkelijke sitebrede run en de bekende favicon-melding staan hierboven
  als historische resultaten. Ze zijn voor deze geïsoleerde syntaxisreparatie
  niet opnieuw uitgevoerd; `site/` en de kern zijn ongewijzigd.

De herstel-PR blijft concept voor beoordeling en wordt niet automatisch gemerged.
Geen uitvoering van stap 4 of 5.
