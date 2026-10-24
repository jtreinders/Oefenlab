# Visuele beoordeling van synthetische browserbeelden

24 oktober 2026, Chromium 154, Playwright 1.62.1. Deze beelden bevatten alleen testopgaven en synthetische invoer. Geen leerlingfoto's of echte resultaten.

| Beeld | Controle en oordeel |
|---|---|
| [Grafiek desktop](beelden/rekenlab-desktop.png) | Tabelwaarden en lijn sluiten aan bij y=2x+1, punten op de lijn; schaal en invoer zichtbaar, feedback onder de bediening. Veel opeenvolgende handelingen; D04. |
| [Grafiek telefoon](beelden/rekenlab-mobiel.png) | Geen horizontale pagina-overloop; bediening stapelt. Grafiek blijft afleesbaar maar aslabels zijn klein, y-label staat dicht bij bovenste waarde. Lange verticale route; op echt apparaat lezen/scrollen toetsen vóór verbreding. |
| [Breuk boven één](beelden/rekenlab-g2-breuk.png) | Geheel 1/2/3 afzonderlijk gelabeld, steeds vijf gelijke delen; 12/5 zichtbaar. Geen verwarring tussen één strook en het totaal als geheel suggereren; observeer dat leerling “één geheel” begrijpt. |
| [Negatieve halve grafiek](beelden/rekenlab-g2-grafiek.png) | Dalende lijn en getekende coördinaten correct; kwartuitkomst −2,75 zichtbaar in puntenlijst. Aslabels op desktop leesbaar, bij veel roosterlijnen wordt het dicht. Toetsenbordinvoer is exact; puntnotatie in synthetisch ingevulde velden wordt geaccepteerd en assen tonen komma's. |
| [Decimale getallenlijn telefoon](beelden/kommagetallenlijn-390.png) | Plaats 7,005 tussen 6,99 en 7,01 over vier intervallen: derde interval vanaf links is correct. Labels op twee hoogten overlappen niet. Geen vooraf aangewezen antwoord, duidelijke tekst “Nog geen positie gekozen”, streepjesknoppen en tekstalternatief. |
| [Decimale getallenlijn desktop](beelden/kommagetallenlijn-1280.png) | Zelfde taak, overzichtelijke lijn en labels; toetsenbordroute vermeld. “Jouw positie” is een cursorlabel, geen verborgen getalwaarde. |

De eerste vier beelden komen uit de bestaande `bronnen/rekenlab/tests/browser.cjs`. De getallenlijnbeelden zijn via een synthetische `Practice` gestart: rk.g.037, tier 5, variantcyclusindex 4 (`plaatsen`), sessieseed 17, breedte 390/1280; opgeslagen vóór antwoord. Deze beelden ondersteunen het menselijke oordeel; de bestaande decimalensuite controleert ook labeloverlap, touch, toetsenbord en zelfstandigheidsregistratie op 375/390/430/1280 px.

Beeldinspectie toetst geen fysieke leesafstand, schermtoetsenbord of schermlezer. Er is geen volledige WCAG-audit uitgevoerd en er wordt geen fysieke touchproef geclaimd.
