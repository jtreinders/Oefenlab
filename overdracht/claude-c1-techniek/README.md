# Opdracht C1: motoren, overbrengingen en thermische machines


## Wat er was en wat erbij is gekomen

| T-ID | Onderwerp | Vindplaats (in `site/techniek/`) | Status |
|---|---|---|---|
| T-001–003, 027, 028 | Tweetakt, viertakt, diesel, nokkenas, kruk | `motorenlab/index.html` | Was er al. Alleen gelezen, niet gewijzigd |
| T-004 | Wankelmotor | `motorenlab/wankel.html#wankel/vrij` | **Nieuw** |
| T-005, 006 | Stirling, stoommachine met schuif | `stoomlab/index.html` | Was er al |
| T-007 | Compound-stoommachine | `stoomlab/compound.html#compound/vrij` | **Nieuw** |
| T-019, 021, 023 | Tandwielen, handbak, differentieel | `transmissielab/index.html` | Was er al |
| T-020 | Planeetwielstel | `transmissielab/aandrijflijn.html#planeet/vrij` | **Nieuw** (was deels, als fietsnaaf) |
| T-022 | Automaat en koppelomvormer | `transmissielab/aandrijflijn.html#automaat/vrij` en `#omvormer/vrij` | **Nieuw** |
| T-024 | Plaatkoppeling | `mechanismenlab/#koppeling/vrij` | Was er al, buiten C1. Alleen een link |
| T-025 | CVT | `transmissielab/aandrijflijn.html#cvt/vrij` | **Nieuw** |
| T-026 | Riem en ketting | `transmissielab/aandrijflijn.html#riem/vrij` | **Nieuw** (ketting was deels, bij de fiets) |
| T-031 | Lagers en smering | `transmissielab/aandrijflijn.html#glijlager/vrij` | **Uitgebreid** met een glijlager met oliefilm. Kogellager blijft in mechanismenlab |
| T-072, 073 | Warmtepomp, koelkast | `warmtepomplab/scroll-en-ventiel.html` | **Uitgebreid** met scrollcompressor en thermostatisch expansieventiel |

T-013–018, 029, 030, 032–036, 074–080 en 085–091 horen bij andere labs. Ze zijn alleen in het register opgezocht.

## Modelgrenzen

- **Planeetwielstel en automaat:** regel van Willis, geen verliezen. De automaat is een Simpson-stelsel met drie versnellingen.
- **Koppelomvormer:** vereenvoudigde versterkingskromme (2,1 naar 1).
- **CVT:** loopstralen uit vaste bandlengte. De knijpkracht is een schatting.
- **Riem:** Euler-Eytelwein, zonder riemgewicht en middelpuntvliedende kracht.
- **Glijlager:** korte-lagertheorie (Ocvirk), één olietemperatuur. De speling is sterk vergroot getekend.
- **Wankel:** echte epitrochoïde. De druk volgt p·V^1,32. De uitkomst is het vermogen van het gas, zonder wrijving.
- **Compound:** p·V = constant, constante receiverdruk uit de stoombalans. Wandcondensatie zit alleen in de uitleg.
- **Scroll:** evolventen met volumeverhouding 2,0 en p·V^1,13. Geen lek of vulverlies. Oldham-koppeling en contragewicht zijn niet getekend.
- **Expansieventiel:** stationair krachtenevenwicht. Pendelen zit niet in het model.

## Bronnen

- [NACA Report 1157](https://ntrs.nasa.gov/citations/19930092184), Ocvirk en DuBois: titel en auteurs nagekeken.
- [Larsen en Busch, History of Thermostatic Expansion Valve](https://assets.danfoss.com/documents/57285/BE343678564414en-010101.pdf): drie krachten op het membraan nagekeken.
- [Mazda 13B](https://en.wikipedia.org/wiki/Mazda_13B): 105 mm, 15 mm, 80 mm en 654 cc nagekeken.
- Uit vakkennis, niet online nagekeken: Yamamoto (*Rotary Engine*), het patent van Creux, de gasgegevens van de stuwstoffen en de versterkingskromme van de koppelomvormer.

## Tests

- `node --test bronnen/techniek-c1/model.test.mjs`: 12 tests geslaagd. Onder meer vermogensbalans, bandlengte, integratie van de filmdruk, topveren op de huiswand, stoombalans, schuifstand tegen fase, massabehoud in de straalpijp, sluitende raakpunten van de scroll, elke instelling op zijn grenzen, oefenvragen, hulpteksten en animaties.
- Bestaande techniektests rond de vijf labs: 166 van 172 geslaagd. Dezelfde 6 mislukken ook op `main` (#2650).
- `python3 tools/controleer.py`: geen fouten.
- Niet gedaan: een volledige oefenronde in de browser, bediening met alleen het toetsenbord, 320 px, schermlezer en andere browsers.

### Animatie en simulatie

- Essentiële componenten en leerdoelen per component: zie de uitlegstappen (`steps`) per proef.
- Stof- en energiestromen: olie, stoom, verbrandingsgas, stuwstof, koelstroom en koudemiddel hebben eigen routes. Bij dichte kleppen of poorten stroomt er niets.
- Geometrische controles: topveren, raakpunten van de scroll, bandlengte en schuifpoorten automatisch; overige aansluitingen visueel.
- Modelvereenvoudigingen: zie *Modelgrenzen*.
- Visuele resultaten: zie *Tests*. Screenshots zijn volgens AGENTS.md §3 niet opgeslagen.
- Ontbrekend: details zijn via een keuzelijst te openen, niet door op het onderdeel in de tekening te tikken.

### Acceptatiechecklist (SIMULATIESTANDAARD §10)

- [x] Essentiële onderdelen herkenbaar en geanimeerd.
- [ ] Te begrijpen zonder lange uitleg, details bereikbaar en synchroon. *Deels: details zijn niet aanklikbaar in de tekening.*
- [x] Deeltjes volgen geldige routes en stoppen bij gesloten kleppen.
- [x] Leidingen en routes delen waar mogelijk dezelfde geometrie.
- [x] Grenswaarden en storingen automatisch getest.
- [ ] Browsercontrole op 1280 en 390 px. *Gedaan, maar zonder opgeslagen screenshots.*

## Integratievoorstel (voor de integratiesessie)

1. `site/sitemap.xml`: vier nieuwe pagina's toevoegen (`motorenlab/wankel.html`, `stoomlab/compound.html`, `transmissielab/aandrijflijn.html`, `warmtepomplab/scroll-en-ventiel.html`). Zet dan ook in elke pagina de regel `<link rel="canonical" href="https://jtreinders.nl/techniek/...">`. Die is nu weggelaten, omdat de controle een canonical alleen toestaat als de pagina in de sitemap staat.
3. `overdracht/logboek.json`: één bericht per lab, met deze PR als referentie.
4. `bronnen/uitleghulp/controle.mjs`: vier pagina's aanmelden met `HULP` uit `wankelhulp.js`, `compoundhulp.js`, `aandrijfhulp.js` en `scrollhulp.js`.
5. Techniekregister en dekkingsaudit: statussen uit de tabel hierboven overnemen.
6. `site/leren/labs.js`: leerdoelen voor de nieuwe proeven, als er een vragenbank komt.
7. Actions: `bronnen/techniek-c1/model.test.mjs` opnemen in de techniekcontrole. Dit wijzigt een workflow en vraagt akkoord van JT.

Open punten: #2677 (centrale integratie) en #2678 (ontbrekende foto's).
