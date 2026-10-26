# Overdracht: Vergelijkingen oplossen (met de Balansmethode-app)

Overdracht vanuit het Claude-project "Ombouwen tot HTML5". Dit project stopt. Het werk gaat verder in de repository jtreinders/Oefenlab.

> **Let op.** In dezelfde chat is ook de reeks **Vlakke figuren** gemaakt. Die heeft een eigen overdracht: `overdracht/vlakke-figuren.md`.

## Wat het is en voor wie
- **Vak:** wiskunde, klas 2.
- **Niveaus:** KGT (basis/kader/gemengd), vmbo-T en havo. De leerling kiest het niveau op de startpagina.
- **Inhoud:** een reeks van tien oefenpagina's over lineaire vergelijkingen, plus de losse app **Balansmethode oefenen** (`balansmethode.html`). Die app is ook in de lessen 2–4 ingebouwd met een iframe.
- **Basis:**
  - Zeven uitlegvideo's van WiskundeAcademie (balansmethode deel 1–3, termen overbrengen, haakjes; JT gaf transcripties en screenshots).
  - De leerboekhoofdstukken KGT H2 "Oplossen en formules" en TH H3 "Formules en vergelijkingen".
- **Opzet per pagina:** de tabbladen Oefenen, Vrij proberen en Uitleg. De Uitleg heeft een geanimeerd stap-voor-stapdeel.

## Versie en datum
- **Datum:** de bestanden in `site/wiskunde/vergelijkingen/` zijn laatst gebouwd op **14-10-2026**. Dat is de versie die JT op 14-10 als zip kreeg.
- **Versienummer:** er is geen formeel versienummer.
- **Herbouw-controle (16-10-2026):** de bronnen in `bronnen/vergelijkingen/` leveren een identieke build op (`diff` zonder verschillen).

**Plek op de site.** In dit gesprek stond de reeks steeds in een map `vergelijkingen/`. Volgens de afspraken hoort een app van meerdere bestanden in een eigen map onder het vak. Daarom staat hij hier in `site/wiskunde/vergelijkingen/`. Klopt dat niet met de echte site, verplaats dan de hele map. De bestanden verwijzen alleen naar elkaar (relatief), niet naar `../gedeeld` of `../terug.js`.

## Bestanden en niveaus

| Bestand | Titel | KGT | vmbo-T | havo |
|---|---|---|---|---|
| index.html | Startpagina met niveaukeuze en voortgang | ✓ | ✓ | ✓ |
| 1-oplossing.html | Wat is een vergelijking? | ✓ | ✓ | ✓ |
| grafieken.html | Oplossen met grafieken | ✓ | ✓ (+ snijpunt berekenen) | – |
| inklemmen.html | Inklemmen | ✓ | ✓ | ✓ |
| 2-balans.html | De balansmethode | ✓ | ✓ | ✓ |
| 3-minnen.html | Minnen en kommagetallen | ✓ (alleen een positief getal voor de letter) | ✓ | ✓ |
| 4-beide-kanten.html | x aan beide kanten | – | ✓ | ✓ |
| 5-overbrengen.html | Termen overbrengen (verdieping) | – | ✓ | ✓ |
| 6-haakjes.html | Vergelijkingen met haakjes | – | – | ✓ |
| lijnen.html | Formules en lijnen | ✓ begingetal/stijggetal | ✓ y = ax + b | ✓ + rc, opstellen, evenwijdig |
| 7-door-elkaar.html | Alles door elkaar | ✓ | ✓ | ✓ |
| balansmethode.html | Balansmethode oefenen (losse app) | ✓ | ✓ | ✓ |

**Volgorde.** Die volgt het boek: grafieken → inklemmen → balansmethode → formules.

**Navigatie.**
- Onder elke pagina staan "← vorige" en "volgende →", gefilterd op het gekozen niveau.
- Bovenaan staat "Onderdeel n van m · niveau X".

**Oefenonderdelen (tabjes, met het doel per tabje):**
- **1-oplossing:** klopt (4), bedek (4), zoek (5).
- **grafieken:** lezen (3), teken (2), kaart (3), bereken (3, alleen T/H).
- **inklemmen:** verg (4), klem (3), graf (3), kaal (3), mix (4).
- **2-balans:** b1, b2, b3, n1 (elk 3), verhaal (4), mix (4).
- **3-minnen:** b5, n2, n3 (elk 3), verhaal (4), mix (4).
- **4-beide-kanten:** b4, n4 (3), verhaal (4), mix (4).
- **5-overbrengen:** teken (5), over (4), mix (4).
- **6-haakjes:** weg (5), som (3), min (3), mix (4).
- **lijnen:**
  - KGT: grafiek, tabel (4), stijg (3).
  - T/H: teken (3), punt (4), missend (3).
  - H: rc, opstellen, even (elk 3).
- **7-door-elkaar:** mix (8).

**Opslag in de browser (localStorage, niets naar een server):**

| Sleutel | Inhoud |
|---|---|
| `vergelijkingen-niveau` | k, t of h (standaard t) |
| `vergelijkingen-voortgang` | `{pagina:{onderdeel:aantal}}` |

## Balansmethode-app (balansmethode.html)
**Tabbladen:**
- **Oefenen:** "Met balans" of "Zonder balans". Er is een schatstap ("hoeveel gewichtjes in één zakje?"), plus Hint, Terug, Opnieuw en Nieuwe som.
- **Vrij proberen:** zelf zakjes en gewichtjes neerzetten.
- **Uitleg:** geanimeerde demo's.

**Negatieve getallen** worden zichtbaar met **heliumballonnen**:
- +1 legt een gewichtje neer of haalt een ballon weg.
- −1 haalt een gewichtje weg of hangt een ballon aan.

**"In je schrift":** de leerling kiest de bewerking (+ − × :) die links en rechts gebeurt, en schrijft de nieuwe regel zelf of laat hem zien.

**"Voor de docent":**
- Een eigen som invoeren.
- Een link voor de klas maken met de huidige manier en het niveau.
- Een som vastzetten.
- De keuze van manier en niveau verbergen.

**Link-parameters (na `#`):**

| Parameter | Waarden |
|---|---|
| `view` | oefen, vrij of uitleg |
| `demo` | 1–3 |
| `m` | balans of notatie |
| `n` | 1–5 (niveau) |
| `som` | een eigen som |
| `xw` | waarde van een zakje |
| `vast` | 1 |
| `embed` | 1 |
| `kgt` | 1 (minnen-niveau zonder negatief getal voor de letter) |

**Ingebed in een iframe** stuurt de app twee berichten naar de pagina eromheen met `postMessage`:
- `{lv:'h', h}` voor de hoogte;
- `{lv:'solved', key, custom}` als een som is opgelost (telt mee in de voortgang).

## Belangrijke keuzes van JT (niet terugdraaien)
**Werkwijze en vorm**
- **Losse bestanden**, niet één groot bestand met alle pagina's.
- **Elke pagina:** Oefenen, Vrij proberen, Uitleg. In de uitleg zit minstens één geanimeerd stap-voor-stapdeel.
- **Animatieblokken:** elk blok heeft een subtiele **play/pauze-knop**. Als de animatie klaar is, wordt het een "opnieuw"-symbool.
- **Navigatie onderaan** is overal hetzelfde: "← vorige" en "volgende →".

**Balans**
- **Copyright:** balans, zakjes en gewichtjes zijn bewust *anders* vormgegeven dan in de video's.
- **Grootte:** getallen en zakjes zijn groot gemaakt.
- **Knoppen:** Terug, Hint enz. staan *boven* de balans.
- **Negatieve getallen** met ballonnen. Die blijven.

**Animaties**
- **Weghalen** (aan beide kanten hetzelfde weghalen, mingetallen, x aan beide kanten): het moet zichtbaar zijn *wat* er weggaat. Er wordt aandacht op gevestigd en het verdwijnt geleidelijk. Een blokje aan een ballon zweeft weg.
- **Termen overbrengen:** langzaam, en de tekenwissel wordt benadrukt (een "− wordt +"-ballonnetje).

**Notatie en teksten**
- **Notatie in het schrift:** JT besloot op 14-10: **onze pijlen opzij** met de bewerking erbij, *niet* de notatie uit het boek.
- **Titel les 1:** "Wat is een vergelijking?" (was "Wat is een oplossing").
- **Niveaukeuze** op de startpagina (14-10).
- **Letters:** wisselende letters (a, t, p, …), niet steeds x.

**Opgaven per niveau**
- Kommagetallen als antwoord vanaf vmbo-T.
- Haakjes-sommen op havo zonder breuken.
- In "Verhaaltjes" gebruikt de vraag de naam van de leerling uit het verhaal, niet "hij of zij".
- Bedragen staan met twee decimalen (eur-notatie).
- In de uitleg staat het werkschema in 5 stappen uit het boek.

**Afspraak in het project:** werk in een chat alleen aan de apps die in die chat gemaakt zijn.

## Wat af is en hoe het getest is
- **Klaar:** alle pagina's hierboven zijn af.
- **Automatische test (Playwright + Chromium):**
  - Per niveau (KGT, vmbo-T, havo) worden per onderdeel 6 tot 12 sommen automatisch opgelost met `window.__solve()`.
  - Daarbij wordt gecontroleerd op JavaScript-fouten en op de navigatie per niveau.
  - **Opnieuw gedraaid op 16-10-2026:** 12 sommen per onderdeel, alle niveaus, **0 fouten** (`tests/t12.js`).
- **Toegankelijkheid:** axe-core 4.10.2 gaf **0 overtredingen**, in licht en donker (getest 13/14-10).
- **Telefoonbreedte:** bekeken via schermafbeeldingen. Grafieken passen zich aan de breedte aan. Invulvakjes in tabellen zijn ≥ 44 px.
- **Niet getest:** op echte apparaten (iPad, iPhone, Chromebook) en door leerlingen.

## Bekende fouten en zwakke plekken
- **Volgt de site-afspraken nog niet (belangrijkste open punt):**
  - De pagina's laden `../../gedeeld/oefenlab.css` en `../../terug.js` niet. Ze hebben eigen, ingebouwde CSS.
  - Ze bevatten het lettertype Atkinson Hyperlegible als base64 (`fonts.css`, ±47 kB per pagina), in plaats van `gedeeld/lettertypen.css`.
  - Ze volgen de **donkere modus** van het apparaat. De afspraak is "altijd licht". De Balansmethode-app volgt ook de donkere modus.
  - Er is een eigen link "← Alle onderdelen" naar `index.html` van de reeks. Als je `terug.js` toevoegt, staan er twee "Alle onderdelen"-links. In Vlakke figuren is dat opgelost met de naam "Vlakke figuren: overzicht".
- **Bestandsgrootte:** elke pagina is ±140 kB, omdat de volledige motor en het lettertype in elk bestand zitten.
- **Iframes:** de lessen 2–4 laden `balansmethode.html` in een iframe. De hoogte wordt via `postMessage` doorgegeven. Op een heel smal scherm kan de iframe even verspringen.
- **Niveau "havo":** in het TH-boek is dit hoofdstuk deels havo. Het havo-niveau is dus breder dan in Vlakke figuren (daar alleen KGT en vmbo-T).

## Nog te doen of "later"
- **Site-afspraken toepassen:** de reeks aanpassen aan AFSPRAKEN-oefenlab.css. Dat betekent:
  - `oefenlab.css` en `terug.js` laden, `data-vak="wiskunde"`, altijd licht;
  - de eigen terug-link hernoemen;
  - het ingebouwde lettertype weghalen.

  JT heeft dit nog niet expliciet gevraagd. Leg het eerst voor.
- **Soepketel-versie (idee van JT, niet gebouwd):** een ketel soep met blokjes van +1 °C en ijsblokjes van −1 °C. Een zakje is een onbekend aantal blokjes, positief of negatief. JT vond zelf dat dit geen balansmethode meer is, omdat er geen balans is. Hij wilde de huidige versie houden, de ballonnen als tabblad (dat is gedaan), en eventueel de ketel als aparte versie.
- **Aanvullingen uit de boekhoofdstukken:** na het lezen van KGT H2 en TH H3 zijn grafieken, inklemmen, verhaaltjes en formules/lijnen toegevoegd. Andere adviezen uit dat gesprek zijn niet bewaard. Vergelijk bij twijfel opnieuw met het boek.

## Bronnen en licenties
- **Teksten, opgaven, animaties en tekeningen:** zelf gemaakt in dit project. De uitleg is in eigen woorden, met eigen voorbeelden en eigen vormgeving.
- **Basis:**
  - De WiskundeAcademie-video's, alleen als inhoudelijke bron. Er zijn geen beelden of teksten letterlijk overgenomen en de balans is bewust anders getekend.
  - De leerboekhoofdstukken (KGT/TH) van JT, alleen als bron voor volgorde en soort opgaven.
- **Lettertype:** Atkinson Hyperlegible (Braille Institute), SIL Open Font License 1.1, ingebouwd als base64.
- **Externe bronnen:** geen. Er worden geen afbeeldingen of scripts van buiten geladen.

## Tegel voor de startpagina
- **Vak:** wiskunde
- **Onderwerp:** algebra / vergelijkingen
- **Titel:** Vergelijkingen oplossen
- **Soort:** Leerpad
- **Voor de leerling:** "Leer vergelijkingen oplossen: met grafieken, door inklemmen en met de balansmethode. Kies eerst je niveau en oefen stap voor stap."
- **Losse tegel (optioneel):** Balansmethode oefenen. Soort: Oefenen. Tekst: "Los vergelijkingen op met een balans: doe links en rechts steeds hetzelfde."

## Betrouwbaarheidscontrole fase 1 (19 oktober 2026)

Status: **Ter controle**, niet gemergd. Zie [het fase-1-rapport](vergelijkingen-fase1.md) voor generatorinventaris, reproduceerbare tests, bewezen fouten, minimale reparaties en resterende risico’s. Testcommando’s staan in `bronnen/vergelijkingen/tests/FASE1-LEESMIJ.md`. Fase 2 is niet gestart.

## Zelf tekenen — fase 2 (20 oktober 2026)

Nieuwe oefening **Zelf tekenen** bij Grafieken (K/T) en Formules en lijnen (T/H): eigen tabelwaarden kiezen, punten plaatsen en zelf de lijn bepalen. De begeleide oefeningen blijven staan. Zie [de fase-2-overdracht](vergelijkingen-fase2.md) voor gedrag, testresultaten, tolerantie en beperkingen. Status: **Ter controle**, afzonderlijke branch, niet gemergd. Reproduceerbare commando’s: `bronnen/vergelijkingen/tests/FASE2-LEESMIJ.md`.
