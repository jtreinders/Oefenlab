# Controle Onderzoeken 1.2 — 18 oktober 2026

Basis: main `113a38c66f67db538bd690574c5f7a87e7c44150`, inclusief samengevoegde
PR #24 (1.1 A01–A04). Branch `feature/nask-startlab-12-onderzoeken`.

## Geslaagd

- Bouw en bron/site-check: 16 doelen, 174 vraagvarianten, 500 rondeverdelingen.
  De bestaande 500 aanvullende A-rondes blijven slagen.
- Nieuwe modeltest `onderzoeken.mjs`: 35 SVG-eenheden/cm, 280 eenheden per lijn,
  millimeterstreepjes, nul/rij/afleestolerantie, decimale komma, ongeldige invoer,
  alle zeven temperaturen van 22 tot en met 28 °C, bewijs zonder hulp,
  herhaalde vraag-ID telt niet dubbel, vier vraagtypen en alle vier B-doelen.
- Nieuwe `onderzoeken-browser.py`: volledige leerlingroutes op 1280, 768 en
  390 px. Fout uitlijnen/aflezen geeft hulp zonder het juiste getal; conclusie
  wacht op twee eigen waarden. Invoer wijzigen wist de bijbehorende uitkomst.
  Beide handen afzonderlijk, thermometer en eigen vastlegging getest.
  Temperatuur wijzigen wist voorspelling, handpositie, meetgegevens en conclusie.
  Scenario's, 5/6 met onvoldoende doelbewijs, opslag na herladen en foutterugval
  voor beelden, goedkeuring en localStorage geslaagd. Geen JS-fouten, 404's,
  externe aanvragen of horizontale scroll in de onderzochte routes.
- Bestaande Startlab-browserregressies inclusief ronde 1: alle uitleg/activiteiten,
  vijf veranderingen, twaalf materialen, brander, zes meetinstrumenten,
  omrekenen, vijf volledige oefenrondes, hints, opslag, 2D/3D, camera,
  traag laden, reduced motion en WebGL-terugval geslaagd.
- Alle zestien uitlegcontrolevragen: leeg/fout/goed, herkansen, herladen,
  toetsenbordfocus, mobiel en geblokkeerde opslag geslaagd.
- Onafhankelijke vergelijking bij vaste toevalsbron: alle A/C/D-vraagobjecten,
  leerdoeldefinities en rondeverdelingen exact gelijk aan de basis. Nieuwe
  B-varianten worden na de bestaande banken toegevoegd om hun generatie niet
  te beïnvloeden. Alle 156 bestaande vraag-ID's blijven aanwezig.
- Algemene afsprakencontrole `tools/controleer.py`: 72 HTML-bestanden in orde.
- Algemene browsertest: 57 pagina's in orde; uitsluitend de bestaande mobiele
  scrollwaarschuwingen bij Schakelingenlab/practicum (613/565 px op 390 px).
- Centrale selectiecontrole: goedkeuringsgrens, URL-beveiliging, herstelhashes,
  brilvoorkeur en atoomfallback geslaagd. Catalogus: 108 records en 108 WebP's,
  bestanden, manifesthashes en registraties in orde.
- Centrale browsercontrole: alle 108 URL's, Content-Type en echte afmetingen;
  filters/dialoog/focus, vier bestaande labkoppelingen, 3D, atoomfallback,
  geblokkeerde opslag, gelijktijdige aanvragen en ontbrekende catalogus
  geslaagd op 1280, 768 en 390 px, ook onder `/site/`.
- `git diff --check`: geslaagd. 18 screenshots opgeslagen in ronde2.

## Testomgeving en beperkingen

Windows, Python 3.13, Playwright 1.64 en Chromium 156. De oudere vastgepinde
Playwright 1.47 uit de bouwinstructie installeert hier niet met Python 3.13.
De CI blijft de bestaande inrichting gebruiken. `browser.py` gebruikt nu een
platformonafhankelijke tijdelijke uitvoermap en geeft de screenshotpaden door
aan de bestaande ronde-1- en nieuwe ronde-2-tests; geen A-testasserties gewijzigd.

De centrale controlemiddelen zijn niet gewijzigd. Een tijdelijke Windows-runner
normaliseerde voor de catalogusvergelijking alleen `\\` naar `/`. Bij de centrale
browsertest zijn de Linux-screenshotmap en lokale serverpoort aangepast in een
tijdelijke runner. De Node HTTP-client kreeg hier verbindingsweigeringen;
dezelfde status- en Content-Type-asserties zijn via browser-fetch uitgevoerd.
Alle inhoudelijke asserties bleven actief. De directe centrale catalogusopdracht
meldt op Windows anders ten onrechte verschillende paden door de scheidingstekens.

Geen fysieke telefoons/tablets, schermlezer, klassikale proef of volledige NOVA
Max-bron beschikbaar. Toetsenbord en mobiele afmetingen zijn in de browser
gecontroleerd; dat vervangt geen gebruikersproef. De temperatuurproef is een
vereenvoudigd model; de meetopdracht gebruikt virtuele centimeters. De liniaal
werkt via toegankelijke schuiven, niet door het SVG-object zelf te verslepen.
Er is niets samengevoegd of naar de openbare website gepubliceerd.
