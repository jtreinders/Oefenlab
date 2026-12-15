# Overdracht ontwikkelmarathon · sessie 19

Werkpakket R uit [#1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [#622](https://github.com/jtreinders/Oefenlab/issues/622) · [#536](https://github.com/jtreinders/Oefenlab/issues/536) · branch `codex/schaallab-sterrenkunde-uitbreiding`.

[Pull request #1314](https://github.com/jtreinders/Oefenlab/pull/1314) · startbasis `518bcc63`, herbaseerd op `11941ae6` en vóór review bijgewerkt met `95c043f4`.

## Leerlingroutes

- [Schaallab](../../site/natuurkunde/schaallab/index.html) opent in **Vrij proberen**. Doorlopende logaritmische zoom van exponent −35,3 tot 27, schaalbalk, zoeken, categorieën, soorten maten, favorieten in de browser, bronpanelen en een tweepuntsvergelijking. **Uitleg** heeft vier routes. **Oefenen** heeft twee rondes van zes vragen, met aangepaste hulp en inhoudelijke feedback.
- [Beweging en tijd in Schaal van het universum](../../site/natuurkunde/schaal-universum/index.html#kosmische-proeven) heeft vier onderzoeken, een uitlegroute en oefeningen op twee niveaus. De twee voorbeeldbanen van de Lokale Groep delen één tijdschuif. Gebruikers kunnen dwarsbeweging, aanwezigheid van M33 en de Grote Magelhaense Wolk, speeltempo en kijkhoek veranderen. Het afzonderlijke getijdenmodel volgt teststerren in twee schijven. De roodverschuivingsproef toont spectra, afstanden, terugkijktijd en de nabije Hubble-Lemaître-benadering. De tijdlijn koppelt belangrijke tijdperken aan de schaalfactor en geeft toegang tot het bestaande 3D-kosmische web.
- [Zon, maan en sterren](../../site/natuurkunde/heelallab/index.html) verwijst naar de verdieping. De bestaande afstanden-, zonnestelsel-, sterren-, Melkweg-, Lokale Groep-, Laniakea- en heelalmodellen zijn beschikbaar op hun oorspronkelijke routes.

## Cataloguscontrole en beeldinventaris

**336 catalogusitems** in 19 categorieën, inclusief de twintig referentie-items uit de prototypecatalogus (sommige met een preciezere meetdefinitie). Op 12 december 2026 zijn voor alle 336 de maatdefinitie, SI-waarde, bron en meetstatus gecontroleerd als overgenomen brongegeven of afgeronde voorbeeldmaat. De datatest controleert ook unieke ID’s, categoriedekking, geldige lengtes en regressiewaarden. Dit is ontwikkelcontrole. De catalogus heeft nog geen onafhankelijke vakredactie doorlopen.

| Meetstatus | Aantal |
| --- | ---: |
| Gemeten of uit waarnemingen afgeleid | 171 |
| Geschat of typische voorbeeldmaat | 148 |
| Vastgelegde referentiemaat | 10 |
| Theoretische lengteschaal | 7 |
| **Totaal** | **336** |

- De bulkselecties zijn afgeleid uit Cordero e.a. (covalente straal met spreiding), de gepubliceerde IAEA-kernladingsstralen van Angeli & Marinova, JPL planetaire en satellietparameters, en de JPL Small-Body Database. Bij de manen is de diameter tweemaal de gemiddelde straal, met dezelfde factor op de onzekerheid. Bij atoomkernen staat RMS-ladingsstraal als maat. Voor diffuse grenzen en variabele biologische maten staat een bandbreedte, afgeronde voorbeeldwaarde of toepassingsgrens. Een sterrenstelselafstand en de breedte van zijn schijf hebben aparte catalogusregels.
- **4 items met eerder goedgekeurde WebP-beelden**, byte-identiek aan de vier beelden uit de beeldpilot van [#624](https://github.com/jtreinders/Oefenlab/pull/624). De oorspronkelijke SVG's blijven terugvalbestanden. **12 extra items met beeld** gebruiken acht reproducties op basis van Solar System Scope-texturen (CC BY 4.0) en vier ESA/Hubble-opnamen (CC BY 4.0). Voor deze twaalf is nog geen afzonderlijke JT-goedkeuring vastgelegd. De Hubble-opnamen staan bij de details, omdat hun uitsnede geen juiste meetcontour vormt.
- **320 items zonder apart beeldbestand**. Daarvan krijgen 6 deeltjes- en referentieschalen bewust alleen een schaalmarkering. Voor de overige 314 bevat de [beeldinventaris](beeldinventaris.csv) per object de gewenste weergave, resolutiedoel en voorgestelde naam. Een bron of licentie die nog niet is vastgesteld staat als zodanig aangegeven. De schaalmotor gebruikt een maatstreep voor items zonder beeld.
- Het schaalbeeld plaatst maximaal twintig zichtbare maten en bewaart maximaal twaalf schaalbeelden. De browser schaalt de zichtbare beelden rechtstreeks. Elk beeld wordt pas bij plaatsing opgevraagd. Achtergrondhoudende waarnemingsbeelden laden lokaal en lui in het geselecteerde informatiepaneel. Zoeken en vergelijken werken ook zonder afbeeldingen.

## Modelgrenzen

De Local Volume Database levert de startposities. De vereenvoudigde baanberekening gebruikt een vaste tijdstap van 5 miljoen jaar, zwaartekracht van verzachte halo’s en voor de begeleiders benaderde snelheden. De twee instellingen komen uit op circa 39 en 392 kpc als kleinste afstand met begeleiders. De kans op samensmelting komt uit onderzoek, niet uit de lesbanen. Sawala e.a. (2025) vinden rond 50% binnen 10 miljard jaar, Wu e.a. (2026) rond 90% in hun voorkeursmodel. Zhou e.a. (2026) onderzoeken in een geïdealiseerd model de invloed van lokale kosmologische termen. De schematische getijdenproef volgt 1700 teststerren onder twee centra, zonder gas en zonder zelfzwaartekracht van de schijven. De proef toont een ontmoeting en uitgerekte sterrenstromen.

De roodverschuivingsproef gebruikt vlak ΛCDM met straling, materie en donkere energie. De wet van Hubble-Lemaître is beschikbaar voor de gemiddelde uitdijing bij kleine roodverschuiving. De meetwaarden geven afzonderlijk terugkijktijd, afstand bij uitzending, afstand nu en lichtreistijd maal lichtsnelheid. De simulaties zijn ontworpen voor lesonderzoek. De gevoeligheid voor eigenbeweging, massa, projectie en modelgrenzen staat in de app bij **Voor de docent**.

## Registratievoorstel

Voeg bij de eerstvolgende catalogusintegratie onder Natuurkunde → Heelal de volgende tegel toe. Het beeldbestand is aanwezig.

```js
{
  vak: "natuurkunde", onderwerp: "heelal",
  titel: "Schaallab",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Zoom van de plancklengte tot het heelal. Zoek en vergelijk maten op dezelfde schaal.",
  zoektekst: "Maak een logaritmische schaalreis door 336 objecten, maten en afstanden. Bekijk bronnen, verzamel favorieten en oefen met machten van tien.",
  plaatje: "img/schaallab.jpg",
  bestand: "natuurkunde/schaallab/index.html"
}
```

| Register | Voorgestelde registratie na integratie |
| --- | --- |
| #622 · Schaallab | Functionele schaalverkenning gerealiseerd onder `natuurkunde/schaallab/`. Beeldproductie deels gerealiseerd. Bewaar #622 als verwijzing voor de verdere beeldronde en praktijkkeuring. |
| #536 · Lokale Groep | Uitbreiding gerealiseerd onder `natuurkunde/schaal-universum/#kosmische-proeven`. Bevestig na review van de nieuwe proeven. |
| I-006 · Sterrenkundelab | Deels gerealiseerd. Registreer de bestaande dekking onder `natuurkunde/heelallab/` en `natuurkunde/schaal-universum/`, inclusief deze PR. De sessie breidt beweging en kosmologie uit. Beoordeel de overige I-006-doelen bij de centrale statusactualisatie. |
| #1290 · werkpakket R | Registreer deze PR als uitvoering van de twee bovenstaande onderdelen. |
| Techniekregister | Geen toepasselijke T-ID. |

De herkomst van de eerdere zoommotor en beeldpilot blijft traceerbaar via #624. De sessiebranch draagt de uitgebreide opvolger. #624 is bij aanvang en vóór oplevering op overlap gecontroleerd.

## Controles en screenshots

- `node --test bronnen/schaallab/tests/model.test.mjs` · vijf tests geslaagd.
- `python3 tools/controleer.py` · geen fouten. Bestaande waarschuwing voor de pauzeknop van Stereolab.
- `node bronnen/schaallab/tests/browser.cjs` · gerichte browserproeven vanaf een lokale server op poort 3000. De browserproef gebruikt Playwright en Chromium via `CHROMIUM` of `/usr/bin/chromium`. Kies WebKit met `SCHAALLAB_BROWSER=webkit`, één viewport met `SCHAALLAB_PROFIEL` en een screenshotmap met `SCHAALLAB_SCREENSHOTS`.
- Getest in Chromium 156 op 1440 × 900, 768 × 1024 en 390 × 844. WebKit 26.5 is aanvullend op het tabletprofiel getest. Chromium gebruikt CDP-aanraakinput voor tweevingerzoom. De WebKit-proef gebruikt synthetische pointergebeurtenissen voor hetzelfde gebaar. De mobiele proeven omvatten rotatie en controle op overloop bij 320 px. Gemeten onderdelen zijn zoeken, favorieten na herladen, vergelijken, WebP-laden, schaalgrenzen, les en oefenfeedback, scenariowissel, tijd, tijdlijn en bestaande 3D-routering. Fysieke iPad- en telefoonhardware, schermlezers en piekgeheugen op echte toestellen vallen buiten deze tests.

- Een gerichte proef met 120 zoomupdates rond de planeetschaal op DPR 2 haalde gemiddeld 60,0 fps in headless Chromium op telefoonformaat en 23,5 fps in headless WebKit op tabletformaat. WebKit registreerde een p95-frame-interval van 59 ms. Dat is een beperking van de gemeten tabletproef.

[Schaallab desktop](schermen/schaallab-desktop.webp) · [Schaallab mobiel](schermen/schaallab-mobiel.webp) · [Banen en afstandsgrafiek](schermen/lokale-groep-desktop.webp) · [Getijdenstaarten](schermen/getijden-desktop.webp) · [Kosmische tijdlijn mobiel](schermen/tijdlijn-mobiel.webp).
