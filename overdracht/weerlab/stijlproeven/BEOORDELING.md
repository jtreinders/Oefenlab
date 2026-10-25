# Weerlab: drie stijlproeven — fase 2b, stap 1

24 oktober 2026. Ter gezamenlijke beoordeling; geen definitieve stijlkeuze en geen uitvoering van stap 2.

## Bekijken

Start in de repository-root `python3 -m http.server 8773` en open
`http://localhost:8773/overdracht/weerlab/stijlproeven/index.html`.
Elke proef heeft een eigen HTML-pagina: `a.html`, `b.html` en `c.html`.
De pagina's gebruiken lokale gedeelde bestanden en werken zonder bouwstap of internet.
Open via HTTP, niet via `file://` (ES-modules).

Alle schermafbeeldingen staan in `schermafbeeldingen/`: A, B en C op 1280 en 390 pixels,
het overzicht en de 2D-terugval van C. Het zijn volledige pagina-opnamen, geen achtergrondmateriaal.

## Scope en model

Nieuwe branch vanaf actuele `origin/main`, basis `7f3dc08`. PR #135 was op 24 oktober
om 08:24 UTC gemerged naar main (mergecommit `0a410f0`). De benodigde Weerlab-bestanden
zijn dus al aanwezig; er is niets uit een onvoltooide branch overgenomen.

`proef.mjs` roept de ongewijzigde kern eenmaal aan met 2500 m en aanlandige wind.
Overige instellingen zijn de bestaande standaard: 15 °C, 80% relatieve vochtigheid,
neerslagefficiëntie 1. De drie pagina's gebruiken dezelfde aanroep en punten.
Uitkomst: wolkenbasis circa 423 m, neerslag loef circa 3,6 g/kg droge lucht, lij 0 g/kg.
`window.stijlResultaat` maakt de volledige uitkomst inspecteerbaar.

Het hoogteprofiel, de plaats van neerslag en de schematische sneeuwgrens volgen het model.
Sneeuw wordt aangeduid bij pakkettemperatuur ≤ 0 °C. De kern bevat geen ijsfase of
sneeuwbalans; wit terrein is dus geen berekende sneeuwvoorraad. Ook vegetatie,
rivier en ondergrond zijn schematisch. De rivier loopt langs de afnemende terrein-
hoogte naar zee, grondwaterpijlen volgen een aangenomen drukverval naar de kust.
Zonlicht komt van linksboven en is illustratief: zonnestraling beïnvloedt deze kern niet.
Er is geen extra achtergrondgebergte dat een andere topografie suggereert.

## Technische afweging

| Aspect | A: SVG | B: Canvas | C: Three.js-blok |
|---|---|---|---|
| Beeld | Heldere vectoratlas, bossen, rotsbanden, sneeuw en volumineuze wolken | Dezelfde geometrie met veel fijne penseelstreken, terreintextuur en atmosferische sluier | Werkelijke extrusie van de doorsnede, doorsnijdingslagen, water, bomen en neerslag |
| Prestaties | Weinig vectoren; geen permanente tekenlus | Meer opbouw en rasterisatie bij openen, formaatwijziging en pijlen wisselen | Grootste bibliotheek en GPU-gebruik; gedeelde viewer, pixelratio maximaal 2 |
| Toegankelijkheid | Benoemd SVG-beeld, tekst en echte knoppen | Benoemd canvas; dezelfde beschrijving en waarden in HTML | Gedeelde toetsenbediening, camera- en labelknoppen; bruikbare 2D-terugval |
| Onderhoud | Eenvoudig vormen aanpassen en inspecteren | Gedeelde geometrie voorkomt verschillen; textuur is apart begrensd tot terrein | Extra geometrieën/materialen en camerastand onderhouden |
| Uitbreiding | Geschikt voor later benoemde deelgebieden en proceslagen | Geschikt voor rijk hoofdbeeld; toekomstige klikgebieden in toegankelijke HTML/SVG-laag | Geschikt voor bodem en ruimtelijk begrip; blijft een geëxtrudeerd profiel |

B rasteriseert de in code opgebouwde vectorscène via een tijdelijk SVG-data-URL naar
Canvas 2D. Er worden geen afbeeldingen ingelezen als landschapsmateriaal. De
schilderachtige textuur is deterministisch uit een vaste toevalreeks: herladen
verplaatst geen bomen of rotsen. A en B delen bewuste geometrie; B is een eerste
procedurele schilderproef, geen volledig penseelrenderingssysteem. De vergelijking
laat daardoor vooral het effect van textuur en afwerking zien.

De proeven animeren niet. A en B tekenen alleen bij wijziging; de gedeelde 3D-viewer
houdt zijn bestaande frame- en controlelus, ook voor een statisch blok. Die overhead
is een aandachtspunt voor een latere productiekeuze. De viewer ruimt zijn GPU-materiaal
op bij vervangen en verlaten. Er zijn geen opslag, cookies of netwerkdiensten.

Een aparte lokale steekproef (`prestaties.json`, 1280 px) mat tot het eerste gereedstaande
beeld: A 491 ms, B 1091 ms, C 1440 ms. A bevat 715 SVG-elementen; C telt in de
beginstand 192 tekencalls en 17.573 driehoeken. Dit is één desktoprun, met software-
WebGL en een gelijktijdige regressietest; gebruik deze cijfers alleen als indicatie.

De metingen in `browser-resultaten.json` zijn lokale tijden inclusief een vaste
wachttijd van 1800 ms, schermafbeelding en interacties. Dit zijn controlemetingen,
geen FPS-benchmark of prestaties op een oudere telefoon. De test gebruikt desktop-
Chromium en software-WebGL; een echte telefoon en een digibord bij daglicht moeten
nog door de docent worden beoordeeld. Geen WCAG-certificering: toetsenbediening,
HTML-tekst, zichtbare focus, doelgroottes en overloop zijn gecontroleerd; een
screenreader- en volledige contrastaudit zijn nog niet uitgevoerd.

Op 390 px wordt het beeld hoger getoond en staan de modelwaarden onder elkaar.
Er staan geen kleine tekstlabels in het 2D-landschap. C heeft schakelbare labels en
zoom. De schermtekst blijft 17 px; knoppen hebben minimaal 44 px hoogte.
Bij WebGL-initialisatiefout én contextverlies wordt automatisch hetzelfde 2D-beeld
zichtbaar met een statusmelding. Reduced motion is getest; er is geen autonome beweging.

## Aanbeveling ter bespreking

B is de voorlopige voorkeur voor het hoofdbeeld: rijker oppervlak en zachte lichtval,
met behoud van een herkenbare doorsnede. A is een zinvol alternatief als maximale
scherpte en eenvoud op het digibord zwaarder wegen. C helpt bij de ondergrond en kan
later een tweede kijkstand zijn; de extra bediening maakt het minder geschikt als
standaardbeeld. De referentie blijft ambitieuzer in ruimtelijke rijkdom; deze proeven
houden bewust de berekende doorsnede zichtbaar en laten de artistieke afweging open.

Beoordeel gezamenlijk eerst de drie pagina's. Daarna pas een stijl kiezen.
Er is geen `stijlgids.md` gemaakt en niets gewijzigd in de bestaande website of kern.

## Verificatie

- `node bronnen/weerlab/tests/model.mjs`: 1241 controles geslaagd, 216 rastergevallen.
- `python3 bronnen/weerlab/tests/structure.py`: in orde.
- `python3 tools/controleer.py`: 97 HTML-bestanden, alles in orde.
- Eigen Playwright-test: alle vier pagina's op beide breedtes, geen overloop,
  paginafouten, externe verzoeken of ontbrekende bestanden; knoppen via toetsenbord,
  camera herstellen, WebGL-uitval tijdens gebruik en mislukte WebGL-initialisatie.
- De prestatiesteekproef is herhaalbaar met `test-prestaties.py` bij dezelfde lokale server.
- Herhaalbaar: start bovengenoemde server en voer `python3 overdracht/weerlab/stijlproeven/test-browser.py` uit.
- Bestaande Weerlab-browsercontrole: inhoudelijke assertions doorlopen, maar eindigt
  met één browserconsole-404. De bestaande pagina vraagt automatisch een favicon;
  serverlogging bevestigt `GET /favicon.ico` als enige 404 bij openen. Geen wijziging aan de site om dit te verhullen.
- Sitebrede browsercontrole: standaardopdracht mist de Playwright-browserinstallatie;
  aanvullende run met aanwezige `/usr/bin/chromium`: geslaagd, 81 pagina’s in orde.
  Alleen de twee bekende mobiele overloopwaarschuwingen van Schakelingenlab blijven staan.

De bestaande regressietest schrijft fase-2-afbeeldingen opnieuw. Die uitvoer is
hersteld; alleen de nieuwe map stijlproeven hoort bij deze oplevering.
