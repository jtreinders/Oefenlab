# Weerlab A4b — regionale scènegenerator

31 oktober 2026 · Claude · branch `claude/weerlab-a4b1-scenegenerator`, gebaseerd op main `f2ef976` (met A3, A3.1 en A4a).
Bouwronde 1 (A4b.1). Het gematigde landschap ziet er exact hetzelfde uit; er is nog geen regio gebouwd.

## 1. Wat er bestond

Het A3.1-landschap was al in lagen opgebouwd, maar de lagen hingen vast aan het gematigde voorbeeld:

| Laag | Was | Probleem voor regio's |
|---|---|---|
| Lucht, zee, kust | Vaste kleuren in `panorama.mjs` | Geen binnenland zonder zee mogelijk |
| Reliëf | Geschilderde strook + alpha-contour + talweg in `relief.mjs` | Geometrie is gematigd; een andere regio vraagt eigen contour, dal en registratie |
| Vegetatie | Profiel `GEMATIGD` in `klimaatprofielen.mjs` | Was al configureerbaar (zones, mengbreedte, dichtheid, soorten) |
| Rivier, bodem | Vaste kleuren en breedtes | Geen meer, wadi, smeltgeul of droog bed |
| Weer | Modelpunten via `modelPunt` | Gaat ervan uit dat de stuwingsregendoorsnede bij het beeld past |

## 2. Het profielcontract (`beeld/scene-contract.mjs`)

Elke scène is één object met precies vijf delen. De scheiding is het belangrijkste ontwerpbesluit.

| Deel | Wat erin staat | Mag de rekenkern bereiken? |
|---|---|---|
| `geo` | Verwijzing naar `klimaatlocaties.mjs` (`locatie: 'sahara'`), korte omschrijving. **Geen** coördinaten of Köppentype: die staan alleen in het register. | Nee |
| `illustratie` | Assets, geometrie (contour, dal, registratieankers), kleuren, dichtheden, wel/geen zee, kust, water, vegetatieprofiel. Altijd benoemd als *schematisch*. | **Nooit** |
| `model` | `koppeling` (`geen` of `stuwingsregen`), toegestane kerninvoer met standaard, bereik, soort (*klimaatgemiddelde* of *schematisch*) en bron, plus de lijst `ontbreekt`. | Alleen via `modelInvoer()` |
| `animatie` | Weergave van weer (`model`, `schematisch`, `geen`), overgangsduur, per proces een status en anker. | Nee |
| `didactiek` | Titel, afbakeningszin, tekst over begroeiing. | Nee |

**Hoe de scheiding wordt afgedwongen** (`valideerScene`, getest in `tests/scene.mjs`):

- In `illustratie` en `animatie` mag geen sleutel een natuurkundige naam hebben (`temperatuur`, `neerslag`, `wind`, `verdamping`, `debiet`, `smelt`, …). Een dichtheid van regenstrepen heet dus nooit `neerslag`.
- In `model` mag geen tekenterm staan (`kleur`, `asset`, `x`, `y`, `dichtheid`, …).
- `model.invoer` accepteert alleen de zes invoerwaarden die de kern echt gebruikt. Een veld als `neerslagMm: 2000` (GPCP) wordt geweigerd: een jaargemiddelde is geen invoer van de lokale kern.
- Elk modelgetal heeft een bron en een soort; *berekend* is daar niet toegestaan, want invoer is nooit een berekening.
- Koppeling `geen` → geen invoer, geen schuiven, weer niet als `model` en geen processen `uit-model`.
- Koppeling `stuwingsregen` → zee aanwezig én registratieankers `kust`, `top`, `land`. Zonder die ankers kan de doorsnede niet eerlijk op het beeld vallen.
- `modelInvoer(scene, keuzes)` is de enige brug naar `simuleer()`. Hij leest alleen `model`, begrenst op het bereik van de scène en laat technische rekenstappen weg. Een test verandert *alle* getallen in illustratie, animatie en didactiek en controleert dat de modelinvoer gelijk blijft.

## 3. De generator (`beeld/panorama.mjs`, `beeld/scenes.mjs`)

- `maakPanorama(hoogte, scene)` tekent dezelfde zeven lagen als voorheen (lucht, zee, reliëf, kust, water, vegetatie, bodem).
- Per laag kiest een **register van tekenaars** (`TEKENAARS`) de tekenfunctie op basis van `illustratie.<laag>.soort`. Een laag kan leeg blijven (geen zee, geen kust, geen water).
- Een regio levert een scèneprofiel en, alleen waar nodig, een nieuwe tekenaar (bijvoorbeeld `relief: 'duinen'`). Bestaande tekenaars veranderen dan niet. Dit is de bescherming tegen "vijf apps".
- De geometrie (`contourY`, `landPunt`, `rivierRoute`, `modelPunt`, registratie) zit in het profiel. Zo kan een regio een eigen dal en eigen ankers hebben zonder `relief.mjs` te wijzigen.
- `illustratie.mjs` krijgt de scène als optionele parameter en tekent het weer met de `modelPunt` van die scène. Zonder parameter: het gematigde voorbeeld, zoals altijd.
- Een test leest de broncode van `panorama.mjs` en faalt als de generator `model`, `animatie`, `didactiek` of de kern aanspreekt.

**Bewijs dat er niets veranderd is:** voor en na de omzetting zijn alle zeven lagen op 0, 1500 en 3000 m in Chrome getekend en per laag gehasht (SHA-256 van de PNG). Alle 21 hashes zijn gelijk. Dit is herhaald om te controleren dat het tekenen deterministisch is.

## 4. Plan A4b.2 — vijf regio's

### 4.1 Beeldmateriaal: Canvas nu, geschilderde assets later (voorstel)

Het gematigde reliëf en de boomatlas zijn **gegenereerde, geschilderde afbeeldingen** (zie `fase-a3-1/implementatie/HERKOMST.md`). Claude kan zulke afbeeldingen niet zelf maken. Daarom:

1. Claude tekent alle vijf regio's met nieuwe Canvas-tekenaars (reliëf, duinen, ijs, meren, kronendak) en hergebruikt waar het klopt de bestaande atlas: spar en den voor boreaal bos; struik, gras en rots voor Griekenland en de Sahara.
2. Elk profiel heeft `illustratie.assets`. Een later geschilderde reliëfstrook of atlas (door Codex of JT, volgens een briefing met registratiegids) vervangt de Canvas-tekenaar via dezelfde sleutel, zonder andere code te wijzigen.

Gevolg: de regio's zijn eerst minder schilderachtig dan het gematigde landschap. Het kronendak van de Amazone is het grootste risico. Wacht op akkoord van JT; tot dan route 1.

### 4.2 Keuzes per regio

| Regio (register) | Geometrie | Zee/kust | Water | Vegetatie | Koppeling · weer |
|---|---|---|---|---|---|
| Amazone, Af, −64,75 / −3,25 (midden-Amazonië, Solimões) | Vlak laagland, licht golvend *terra firme* met lage rivierterrassen | Nee (register `kust:false`) | Brede, bruine meanderende hoofdrivier, kronkelmeren, overstroomd oeverbos | Gelaagd regenwoud: kronendak, uitstekende reuzen, ondergroei; geen naaldbomen | `geen` · **schematisch**: hoge stapelwolken (convectie) in de middag, benoemd als schematisch |
| Sahara, BWh, 13,25 / 24,75 (Fezzan, tussen zandzeeën en rotsplateaus) | Rotsplateau met steile rand, puinvlakte, duinen (*erg*) | Nee | Droog rivierdal (*wadi*); geen permanent oppervlaktewater | Zeer schaars: enkele acacia's en struiken in het wadi | `geen` · **geen** weer standaard; wolkenloos. Neerslag als "zeldzaam" |
| Griekenland, Csa, 22,75 / 37,75 (Peloponnesos) | Kustgebergte met kalksteenhellingen, smalle kustvlakte | Ja | Kort, steil beekdal dat 's zomers bijna droog valt | Maquis/garrigue (struiken), olijfgaarden laag, enkele dennen; geen gesloten loofbos | `geen` in A4b (zie vraag 2) · **schematisch**, zomer/winter als twee beelden |
| Canada binnenland, Dfc, −105,25 / 58,75 (Noord-Saskatchewan, nabij het Athabascameer) | Laag, afgerond rotsland (Canadees Schild), veel meren | Nee | Meren met verbindende rivier | Boreaal naaldbos (spar, den), berken langs oevers, veen | `geen` · **schematisch**, zomer/winter (sneeuwdek als beeld, geen sneeuwvoorraadmodel) |
| Groenland, EF, −42,25 / 75,25 (binnenland ijskap, ±3000 m) | Vrijwel vlakke, iets glooiende ijskap | Nee | Geen vloeibaar water op de locatie (zie vraag 3) | Geen | `geen` · **schematisch**: sneeuwjacht/stuifsneeuw, geen regen |

Voor elke regio gelden de bestaande procespijlen met een status per proces, bijvoorbeeld: Sahara `afstroming: zeldzaam`, Groenland `transpiratie: niet-van-toepassing`, Canada `afstroming: seizoensgebonden`. De bediening toont processen met `niet-van-toepassing` niet.

### 4.3 Wat níet gebeurt in A4b

- Geen nieuwe fysica. Wolken en neerslag in regio's zijn *schematisch* en staan zo in beeld.
- De stuwingsregenkern rekent niet voor de Amazone of de Sahara: daar is geen zee-berg-doorsnede en de oorzaken (convectie, dalende lucht) zitten niet in de kern.
- GPCP-neerslag wordt alleen getoond als *klimaatgemiddelde* in het informatiepaneel, nooit als neerslagintensiteit in het beeld.

## 5. Plan A4b.3 — route en vergelijken

*Bijgesteld in ronde 4: het landschap staat op de regiopagina van de atlas, niet in de A3-proef. Zie RONDE4-INTEGRATIE.md.*

- `wereld.html#regio=<id>` toont het profiel (bestaat al) en krijgt de knop **Bekijk het landschap**.
- Het regionale landschap opent in de bestaande pagina: `index.html?proef=landschap&regio=<id>&van=wereld`. Dezelfde tabs, dezelfde bediening. Alleen instellingen uit `instelbaar(scene)` zijn zichtbaar; geen schuif zonder gevolg.
- **Terug naar de wereldkaart** gaat naar `wereld.html#regio=<id>`. Kaartlagen en zoom staan al in `weerlab_v1.atlas`; de regio wordt daar als laatst bekeken bijgehouden. Geen nieuwe opslagsleutel.
- **Vergelijken:** een keuzelijst "Vergelijk met" zet twee regio's naast elkaar (beeld en de kenmerken uit het register: Köppentype, GPCP-klimaatgemiddelde, overheersende wind, waterbeschikbaarheid). Alleen gegevens met een soortlabel.
- Tabs: **Uitleg · Oefenen · Vrij proberen** en de knop **Hoe leer ik dit?**, zoals nu in de proef.

## 6. Vragen voor JT

1. **Beeldmateriaal (§4.1):** akkoord met Canvas nu en een slot voor geschilderde assets later? Wil je dat ik een briefing en registratiegids maak voor Codex?
2. **Griekenland en de stuwingsregenkern.** Een kustgebergte met winterwind van zee past bij de bestaande doorsnede. Ik kan de kern daar laten rekenen, met de zin "schematische doorsnede, geen gemeten Grieks reliëf; alleen het winterhalfjaar". Mijn advies: in A4b nog niet, pas in A4c samen met seizoenen. Anders lijkt het alsof de kern ook de droge zomer verklaart.
3. **Groenland.** De locatie ligt midden op de ijskap (≈ 3000 m, EF). Daar zijn geen rotskusten en vrijwel geen smeltwater. De overdracht noemt wel rotsachtige kustgebieden en smeltwaterstromen; die horen bij de ijsrand, honderden kilometers verder (vaak ET). Voorstel: de voorgrond is de ijskap op de locatie; op de achtergrond loopt de ijskap af naar een ijsrand met rotstoppen (nunatakken) en in de zomerweergave smeltwatergeulen, met het bijschrift "ijsrand, honderden kilometers verderop". Het register blijft `kust:false`.
