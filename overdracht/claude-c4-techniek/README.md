# C4 · Techniek voor de onderbouw

Vier nieuwe onderdelen voor klas 1 en 2 (vmbo, havo, vwo). Er is geen bestaand bestand gewijzigd. De onderdelen staan nog niet op de startpagina; zie *Integratievoorstel*.

## Vindplaats en status

In de ideeënregisters (T-001 tot en met T-276) staat geen onderwerp dat hiermee samenvalt. Daarom is er geen T-ID en telt dit pakket niet mee in de techniekaudit.

| Issue | Onderdeel | Status | Inhoud |
|---|---|---|---|
| #1858 | [Technisch tekenen](../../site/techniek/technisch-tekenen/index.html) | Gebouwd, in ontwikkeling | Draaibaar blokjesmodel, drie aanzichten, zelf tekenen op hokjes en stippen, model terugbouwen, maatlijnen, schaal, doorsnede. Zeven oefenonderdelen. |
| #1859 | [Papieren brug](../../site/techniek/papieren-brug/index.html), [practicumblad](../../site/techniek/papieren-brug/practicum.html), [docentkaart](../../site/techniek/papieren-brug/docentkaart.html) | Gebouwd, in ontwikkeling | Ontwerpcyclus, eisen, zes profielen, testbank, eigen metingen, verbeteren. Materiaallijst, planning, veiligheid en rubriek op de docentkaart. |
| #1860 | [Materialen kiezen en verbinden](../../site/techniek/materialen-verbinden/index.html) | Gebouwd, in ontwikkeling | Elf materialen, zes proeven, elf producten met eisen, zes verbindingen in doorsnede. |
| #1861 | [Eerste stroomkringen](../../site/techniek/instap-elektriciteit/index.html) | Gebouwd, in ontwikkeling | Zaklamp in doorsnede met schema, fietslamp, geleiders, volt- en ampèremeter, storing zoeken. Verwijst naar vier bestaande elektriciteitsonderdelen. |
| #1857, #1863 | [Gereedschap en machines](../../site/techniek/gereedschap/index.html) | Nagekeken, niets gewijzigd | Zie hieronder. |

Gedeelde code staat in `site/techniek/onderbouw/`. Per lab bevat `kern.js` het model en de vragen, zonder scherm.

## Controle van Gereedschap en machines (#1857, #1863)

Er is geen aantoonbare fout gevonden. Vergeleken met bronnen:

| Regel in het lab | Bron | Uitkomst |
|---|---|---|
| Werkstuk vast in de machineklem bij de kolomboor | [TU Delft, Veiligheid](https://wbmt2.tudelft.nl/werkplaatsen/IWS/Veiligheid.pdf) | Klopt |
| Geen handschoenen bij draaiende machines | TU Delft en [Stigas](https://www.stigas.nl/agroarbo/bijlage-aanwijzingen-veelgebruikte-arbeidsmiddelen-machines-en-apparaten-de-werkplaats/) | Klopt |
| Lang haar vast, bril op, sleutel uit de klauwplaat, spanen pas weg als de machine stilstaat | TU Delft | Klopt |
| Bovengeleiding van de lintzaag vlak boven het werkstuk, duwhout bij kleine stukken | [NBvT, lintzaag](https://tools.nbvt.nl/system/files/downloads/lintzaag.pdf) | Klopt. De bron voegt toe: alleen instellen als de machine stilstaat |
| Schuren op de helft van de schijf die omlaag draait, afzuiging aan | [University of Auckland](https://www.auckland.ac.nz/assets/health-safety-wellbeing/health-safety-topics/machinery-plant/swi-sander-belt-disc-v2.pdf) | Klopt |
| Steunplaat dicht bij de slijpsteen, niet op de zijkant slijpen | [LSU](https://lsu.edu/eng/mie/cuf/ammf/safetyrules/GrindersSanders.php) | Klopt. De bron noemt hoogstens 1/16 inch (1,6 mm) |
| Soldeerbout ongeveer 350 °C | [RS](https://www.rs-online.com/designspark/size-really-matters-soldering-tips) | Klopt als richtwaarde. RS begint bij 320 °C (met lood) en 360 °C (loodvrij) |
| Afzuiging bij solderen | [HSE, INDG249](https://www.hse.gov.uk/PUBNS/indg249.pdf) | Klopt. De damp kan astma veroorzaken |

De werkvolgordes zijn alleen op samenhang nagelezen; daar is geen aparte bron bij gezocht. De brochure van Voion over praktijklokalen was niet te openen. Open blijft wat #1863 zelf vraagt: een blik van een collega techniek en de vraag welke machines er in het eigen lokaal staan.

## Animatie en simulatie

- **Essentiële componenten en leerdoelen.** Technisch tekenen: model, kijkrichting, aanzicht, maatlijn, snijvlak. Brug: profiel, oplegging, last, druk- en trekzone. Materialen: proefstuk per eigenschap en de verbinding in doorsnede. Stroomkringen: batterij, veer, strip, schakelaar, lampje, accu en meters.
- **Geanimeerde werking en details.** Het model draait en wordt doorgesneden. De brug buigt en bezwijkt. Schroef, spijker, lijm, klinknagel, soldeer en las worden stap voor stap gemaakt en daarna belast. Onderdelen van de zaklamp zijn aanklikbaar en ook met Tab en Enter te kiezen. Elke uitlegstap heeft een hulptekst; waar die een beeld oproept, hoort er een animatie bij.
- **Stromen.** Bolletjes tonen de afgesproken stroomrichting van plus naar min, met een legenda. Ze lopen alleen als het model stroom geeft. Bij de fiets hebben de twee takken een eigen kleur.
- **Geometrie.** Aanzichten, isometrie en doorsnede komen uit hetzelfde blokjesmodel. Tekening en schema van de zaklamp gebruiken dezelfde berekening. De tests controleren de spanningswet in elke stand, de optelling van de takken en geldige coördinaten in alle beelden. Aansluitingen zijn daarnaast met het oog nagekeken.
- **Vereenvoudigingen.** Zie *Modelgrenzen*. Doorbuiging, papierdikte en de snelheid van de bolletjes zijn uitvergroot of vertraagd.
- **Visuele test.** Chromium, 1280 en 390 px, alle oefenonderdelen en de meeste proeven, tijdens beweging en na omschakelen. Begin- of uitlegpagina ook op 320 px. Geen fouten in de console, geen verzoeken naar buiten en geen horizontale scrollbalk. [Beelden van de belangrijkste standen](../../bronnen/techniek-onderbouw/tests/beelden.webp).
- **Ontbrekende detailanimaties.** Geen die een leerdoel blokkeren. Praktijkfoto's ontbreken nog.

### Acceptatiechecklist

- [x] Essentiële onderdelen zijn herkenbaar en bewegen waar dat voor het leerdoel nodig is.
- [x] De werking is te begrijpen zonder lange uitleg. Details van de zaklamp zijn aanklikbaar en lopen gelijk met het schema.
- [x] Aansluitingen kloppen; een open schakelaar, losse veer of kapot lampje is als gat te zien. Leidingen en wanddoorvoeren zijn niet van toepassing.
- [x] Bolletjes volgen de getekende draad en staan stil bij een open kring. Kleppen en gescheiden media zijn niet van toepassing.
- [x] Draden en routes gebruiken dezelfde punten. Kleuren staan in de legenda.
- [x] Bediening, beeld en meetwaarden komen uit hetzelfde model. Vereenvoudigingen staan bij *Voor de docent*.
- [x] Aan en uit, omgekeerde batterij, te veel spanning, elke storing, kapotte fietslampjes, bezwijken van de brug en lege modellen zijn getest.
- [x] Bekeken in een echte browser op 1280 en 390 px.

## Modelgrenzen

- **Technisch tekenen.** Alleen blokjes in een raster van hoogstens 3 × 3 × 3. Geen schuine of ronde vormen. Het zijaanzicht is het linkerzijaanzicht en staat rechts, volgens de Europese methode (NEN-EN-ISO 5456-2).
- **Papieren brug.** De draagkracht is een **ruwe schatting** uit de vorm van de doorsnede en knik van dun papier. Er is geen bron gevonden met gemeten draagkracht van deze profielen. De volgorde van de profielen is bruikbaar, de grammen niet als norm. De site zegt dat de eigen meting telt.
- **Materialen.** Afgeronde richtwaarden (Ansys/Granta-materiaaltabel, NEN-EN 338 voor vurenhout, NEN-EN-ISO 10456 voor warmte). Hout en composiet verschillen sterk per soort en richting.
- **Stroomkringen.** Vaste lampweerstand, batterijen zonder inwendige weerstand, meters zonder invloed op de kring. Een lege batterij kan zonder belasting nog bijna 1,5 V aanwijzen; dat staat bij *Voor de docent*.

## Tests

- `node --test bronnen/techniek-onderbouw/tests/*.test.mjs`: modellen, honderden gemaakte vragen (één goed antwoord, geen dubbele opties, tekst en voorbeeld kloppen), uitlegstappen, hulpteksten en alle beelden.
- `python3 tools/controleer.py`.
- Toetsenbord: tabbladen met pijltjes, alle bediening met Tab, *Doe alles voor* en *Volgende vraag* met Enter. De pagina's starten ook als lokale opslag geblokkeerd is.

Niet getest: schermlezer, echte telefoon, andere browsers, afdrukken op papier en gebruik in de klas.

## Resterende tekortkomingen

- **Praktijkfoto's.** Er zijn twaalf kandidaten met licentie gevonden op Wikimedia Commons, maar de server weigerde vrijwel alle downloads (te veel verzoeken). Niets is ongezien gebruikt. Zie #2674.
- **Draagkracht van de brug** ijken met eigen metingen. Zie #2675.
- **Integratie** op de startpagina, hieronder. Zie #2673.

## Integratievoorstel

Niet uitgevoerd, omdat deze bestanden centraal worden bijgehouden.

1. **`site/onderdelen.js`**, na *Gereedschap en machines*. De kaartplaatjes staan al in `site/img/`.

```js
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Technisch tekenen", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Teken aanzichten van blokjesmodellen en werk met maatlijnen, schaal en doorsneden.",
    zoektekst: "Vooraanzicht, zijaanzicht, bovenaanzicht, isometrisch tekenen, ruimtelijk inzicht, maatlijn, schaal, doorsnede.",
    plaatje: "img/technisch-tekenen.jpg",
    bestand: "techniek/technisch-tekenen/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Papieren brug", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Ontwerp een brug van één vel papier, test hem en maak hem beter.",
    zoektekst: "Ontwerpcyclus, programma van eisen, profiel, druk en trek, prototype, testen, practicum, docentkaart, rubriek.",
    plaatje: "img/papieren-brug.jpg",
    bestand: "techniek/papieren-brug/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Materialen kiezen en verbinden", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Test materialen, kies er een bij een product en verbind ze op de goede manier.",
    zoektekst: "Hout, metaal, kunststof, glas, composiet, eigenschappen, schroeven, spijkeren, lijmen, klinken, solderen, lassen.",
    plaatje: "img/materialen-verbinden.jpg",
    bestand: "techniek/materialen-verbinden/index.html"
  },
  {
    vak: "techniek", onderwerp: "basis",
    titel: "Eerste stroomkringen", soort: "Lab",
    schooltype: "beide", bouw: "onderbouw", kwaliteitsstatus: "ontwikkeling",
    tekst: "Kijk in een zaklamp en een fietslamp, meet de spanning en zoek de storing.",
    zoektekst: "Zaklamp, fietslamp, batterij, schakelaar, gesloten stroomkring, geleider, isolator, voltmeter, ampèremeter, storing zoeken.",
    plaatje: "img/instap-elektriciteit.jpg",
    bestand: "techniek/instap-elektriciteit/index.html"
  },
```

2. **Sitemap en canonical**: na stap 1 `python3 tools/vindbaarheid_site.py` draaien. Dat voegt de vier labs toe. De pagina's hebben nu bewust nog geen canonical, omdat de controle dan ook een sitemapregel eist.
3. **`bronnen/uitleghulp/controle.mjs`**: de vier labs toevoegen. Stappen staan in `WALK` (`uitleg.js`), hulp in `HULP` (`uitleghulp.js`).
4. **`.github/`**: `bronnen/techniek-onderbouw/tests/` opnemen in een controle. Dat vraagt akkoord van JT.
5. **Links terug** vanuit *Gereedschap en machines* naar *Materialen kiezen en verbinden*, en vanuit *Schakelingen bouwen* naar *Eerste stroomkringen*.
6. **Zo leer je dit** (`leren/labs.js`): pas toevoegen als er een oefentoets met leerdoelen is.
7. **Gedeelde code.** `onderbouw/route.js` doet deels hetzelfde als `gedeeld/stappenlab.js`, omdat dat geen eigen vraagsoorten toelaat. Later samenvoegen kan.

### Teksten voor het openbaar logboek

- `techniek-technisch-tekenen` (nieuw): **Technisch tekenen.** Draai een blokjesmodel, teken het vooraanzicht, zijaanzicht en bovenaanzicht en oefen met maatlijnen, schaal en doorsneden.
- `techniek-papieren-brug` (nieuw): **Een brug van papier.** Kies een vorm, belast je brug in de testbank en bouw hem daarna echt. Met practicumblad en docentkaart.
- `techniek-materialen-verbinden` (nieuw): **Materialen kiezen en verbinden.** Test hout, metaal, kunststof, glas en composiet. Bekijk van binnen hoe een schroef, lijmlaag of las vasthoudt.
- `techniek-eerste-stroomkringen` (nieuw): **Eerste stroomkringen.** Kijk in een zaklamp en een fietslamp. Meet de spanning en zoek uit waarom het lampje niet brandt.
