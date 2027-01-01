# LABSTIJL — zo ziet een Oefenlab-lab eruit

> **Aanvulling JT, 31 oktober 2026.** Start bij labs met de drie werkvormen standaard op **Vrij proberen** (PR #316). Een expliciete URL-keuze, hervatte sessie of gedocumenteerde didactische uitzondering gaat vóór de standaardstart. De volgorde van de knoppen is **Vrij proberen · Uitleg · Oefenen** (besluit JT, 16 december 2026); de beginwerkvorm staat dus vooraan. Het automatische na-laad-klikscript uit #316 is een tijdelijke implementatie en moet bij gerichte labwerkzaamheden worden vervangen door rechtstreekse eerste initialisatie, zonder dubbele render en zonder verlies van toestand. Behoud werkvormspecifieke antwoorden, hints, pogingen, feedback en vrije-proefinstellingen bij wisselen. *Zo leer je dit* is een aparte leerstrategie-ingang (niet een vierde werkvormtab), *Uitleg* behandelt vakinhoud en *Hulp* ondersteunt de actieve handeling. Pas dit niet automatisch op spellen, leerpaden, Rekenen, Weerlab met parallel werk, Straling of Reflections toe; behoud bestaande functies. Publicatie en regressiechecks moeten afzonderlijk worden geverifieerd.

> **Startkeuze (besluit JT, 1 januari 2027).** Op de startpagina kan een leerling kiezen waarmee labs openen: *Zelf proberen*, *Eerst uitleg* of *Meteen oefenen*. Zonder keuze blijft **Vrij proberen** de start. `site/gedeeld/startkeuze.js` regelt dit voor alle labs; een lab hoeft er zelf niets voor te doen, als de drie tabbladen knoppen zijn met de vaste namen en `aria-selected`. Volgorde: een link met `?tab=vrij`, `?tab=uitleg` of `?tab=oefen` (werkt nu in elk lab), dan een andere link naar een vaste plek (`#…`, `?stap=`), dan de nieuwe startkeuze, dan wat het lab zelf onthoudt. Bouwt een lab zijn tabbladen pas na het laden op, zet dan zolang `aria-busy="true"` op `<main>`.

*Vastgesteld door JT op 28 oktober 2026. Gebaseerd op de labs die JT het prettigst vindt:
**Formulelab, Reactielab, Stoffenlab, Titreerlab en Buffers**. Meetlab, Deeltjeslab en Scheidingslab
zijn uit dezelfde familie. Dit zijn voorbeelden, geen beschermde labs (besluit JT, 23 december 2026). Dit document is leidend voor Codex, Claude en andere assistenten
(AGENTS.md §6 verwijst ernaar).*

**Snel beginnen:** kopieer `bronnen/lab-sjabloon/index.html` (zie de README daar), laad
`gedeeld/oefenlab.css` + `gedeeld/lab.css`, en gebruik voor bewegende deeltjes `gedeeld/deeltjes.js`.
Bij twijfel over **stijl**: open het sjabloon of Buffers. Bij twijfel over **didactiek**: open Formules en namen, Reactievergelijkingen of Stoffen.

**De vier keuzes van JT (28-10-2026)**
1. Actiekleur = **vakkleur** (variant B).
2. **Kalam** in de titel **én** in de kopjes (h2, h3).
3. Tabbladen als **losse knoppen**; de gekozen tab is gevuld met de vakkleur.
4. **?-knopjes** voor extra uitleg en een ingeklapt blok **Voor de docent** horen in elk lab.

---

## 0. In het kort (lees dit als je weinig tijd hebt)

1. **Eén scherm, twee helften.** Links het werkblad (vraag, stappen, knoppen). Rechts het beeld
   (deeltjes, glaswerk, grafiek) dat blijft staan als je scrollt. Op een telefoon staat het beeld bovenaan.
2. **Drie tabbladen rechtsboven**, als losse knoppen: Vrij proberen · Uitleg · Oefenen. Daarnaast de knop *Zo leer je dit*.
3. **Titel en kopjes in Kalam**, de titel met een markeerstreep en een klein onderschrift. Alle andere tekst in Atkinson Hyperlegible.
   Actiekleur = vakkleur.
4. **Oefenen = een leerpad.** Genummerde stappenkaarten van veel naar weinig hulp. Een ronde is 10 vragen
   (8 foutloos = beheerst) of 6 vragen (5 foutloos) bij kortere onderdelen. De hulp past zich aan: goed gaat → minder hulp, fout → weer meer hulp.
5. **Elke vraag in stappen**, met per stap een nummerbol, een korte instructie en een hint.
6. **Vrij proberen = geen score.** Een opvallende keuzelijst ("Kies een stof"), zelf bouwen, eerst voorspellen.
7. **Uitleg = Stap voor stap.** Een paar voorbeelden, stipjes voor de voortgang, *Alle uitleg afspelen*, Vorige/Volgende.
   Het beeld rechts loopt mee.
8. **Het beeld laat het mechanisme zien**, niet alleen de uitkomst: atomen hergroeperen, een H⁺ springt over,
   een geel kringetje waar iets reageert. Altijd pauzeerbaar; met "minder beweging" staat het stil.
9. **Het beeld verklapt nooit het antwoord** voordat de leerling het zelf heeft gegeven.
10. **Rustig:** lichte achtergrond, witte kaarten, dunne lijnen, één actiekleur, geen decoratie.
11. **Weinig tekst in beeld:** extra uitleg achter een **?-knopje**, modelgrenzen en bronnen in **Voor de docent** (ingeklapt).

---

## 1. Kleur: vakkleur (besluit JT, 28-10-2026)

Alle labs gebruiken de **vakkleur** als actiekleur: `--vak` en `--vak-soft` (scheikunde `#6d28d9`).

- Achtergrond `--ol-bg` `#f3f6fb`, witte kaarten met een rand van 1 px en radius 10.
- Hoofdknop en gekozen tab: gevuld met de vakkleur. Tabs zijn losse pillen.
- Koppen h2 en h3 in Kalam.
- Weinig lijnen, één actiekleur.

De oude groene variant (labgroen `#17703f`, zwarte hoofdknop) bestaat niet meer in deze labs. Gebruik hem niet.
Kom je hem nog in een ander lab tegen, zet dat lab dan om als je er toch aan werkt.

In dit document staan kleuren als variabelen (`--green`, `--wash`), zoals in de bestaande code.
`gedeeld/lab.css` koppelt die aan `--vak` en `--vak-soft`, dus `--green` *is* de vakkleur.

---

## 2. Pagina-opbouw

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ← Terug naar Scheikunde                                     (terug.js)       │
│ Formulelab  zouten & moleculen     [score]  [niveau]  (Vrij|Uitleg|Oefenen) [Zo leer je dit] │
├───────────────────────────────────────┬──────────────────────────────────────┤
│ .left  (werkblad, kaarten onder elkaar)│ .viewer-card  (sticky)               │
│ ┌───────────────────────────────────┐ │ ┌──────────────────────────────────┐ │
│ │ .card  Leerpad / vraag / stap      │ │ │ #stage   het beeld               │ │
│ └───────────────────────────────────┘ │ │  (3D, canvas of SVG)             │ │
│ ┌───────────────────────────────────┐ │ ├──────────────────────────────────┤ │
│ │ .card  volgende stap               │ │ │ .vbar  [Eén deeltje][Stof] … [Symbolen] │
│ └───────────────────────────────────┘ │ │ .legend  ● positief ion ● negatief ion │
│                                       │ ├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┤ │
│                                       │ │ .caption  Al₂(SO₄)₃ · uitleg in 1–2 zinnen │
│                                       │ └──────────────────────────────────┘ │
└───────────────────────────────────────┴──────────────────────────────────────┘
```

- **Breedte:** `.wrap` max 1240 px, zijmarge 16 px, boven 14 px, onder 40 px.
- **Kop** (`header.top`): flex, wrap, gap 12×20 px. Volgorde: logo · score · (niveau-schakelaar) · tabbladen (rechts uitgelijnd, `margin-left:auto`) · *Zo leer je dit*.
- **Twee kolommen** (`.layout`): `minmax(0,1.05fr) minmax(0,1fr)`, gap 20 px, `align-items:start`. Het werkblad is net iets breder.
- **Werkblad** (`.left`): grid, gap 14 px. Alles staat in `.card`s.
- **Beeldkaart** (`.viewer-card`): `position:sticky; top:10px`. Het beeld (`#stage`) is `min(62vh,520px)` hoog, minstens 260 px.
- **Onder 880 px** (tablet staand, telefoon): één kolom, beeldkaart bovenaan (`order:-1`), beeld 300 px hoog.
  - Tijdens een vraag wordt het beeld klein (150 px) en blijft het bovenin plakken; bijschrift en legenda verdwijnen.
  - Bij Vrij proberen: beeld 190 px en plakkend, zodat je ziet wat je bouwt.
- **Geen horizontaal scrollen** op 390 px. Brede tabellen (periodiek systeem) krijgen een eigen scrollvak met een hint.

## 3. Vormgeving

### 3.1 Kleuren (variabelen in `:root`)

| Variabele | Waarde | Gebruik |
|---|---|---|
| `--paper` | `#fbfcf8` (A) / `--ol-bg` (B) | achtergrond van de pagina en invoervelden |
| `--card` | `#ffffff` | kaarten, knoppen |
| `--ink` | `#1d211c` (A) / `--ol-ink` `#16233b` (B) | tekst, randen van deeltjes, hoofdknop (A) |
| `--muted` | `#5b6558` / `--ol-soft` | kleine tekst, labels |
| `--line` | `#d9e2d3` / `--ol-line` | randen, scheidingslijnen |
| `--green` | `#17703f` / `--vak` | actiekleur, hintregels, gekozen chip |
| `--wash` | `#e3f0dd` / `--vak-soft` | vlak achter de vraag, gekozen kaart, markeerstreep |
| `--red` | `#b3261e` | **nummerbollen** van stappen en niveaus, pijl in reactievergelijking |
| `--good` / `--bad` | `#17703f` / `#b3261e` | ✓ en ✗, randen van goed/fout |
| `--badwash` | `#fbe5e4` | achtergrond van een fout gekozen optie |
| `--cat` / `--an` | `#8cc4ec` / `#a9da8e` | positief ion (blauw) / negatief ion (groen) |
| `--metal` / `--nonmetal` | `#a9cbe8` / `#f3df7a` | metaal (blauw) / niet-metaal (geel) in tabellen en chips |

Regels:
- **Eén actiekleur per lab.** Rood alleen voor nummerbollen, de reactiepijl en ✗. Dit gaat over knoppen, tabbladen en tekst;
  voor kleur in tekeningen en animaties geldt §8.5.
- Kleur nooit als enige drager van betekenis: altijd ✓/✗, tekst of een vorm erbij.
- Contrast tekst ≥ 4,5 : 1. Lichte vulkleuren (wash, cat, an) alleen achter donkere tekst.
- **Altijd licht.** Geen `prefers-color-scheme: dark`. Zet `color-scheme:light` in `:root`.

### 3.2 Letters

- **Atkinson Hyperlegible** voor alles: tekst, knoppen, koppen. Basis 17 px (`html{font-size:106.25%}` bij een basis van 16 px), regelafstand 1,5.
- **Kalam (700)** voor de **titel** (`.logo`, 2,1 rem; 1,85 rem onder 480 px), het onderschrift (`small`, 0,5 em, actiekleur)
  **en de kopjes** h2 en h3 (besluit JT). Nooit voor lopende tekst, hints, knoppen of feedback.
  - Markeerstreep onder de titel: `background:linear-gradient(transparent 62%, var(--wash) 62%)`.
- Koppen in Kalam: h2 1,7 rem in een gewone kaart, h3 1,35 rem met een nummerbol ervoor.
- Tekstblokken maximaal **68 tekens** breed (`max-width:68ch`).
- Getallen die naast elkaar staan: `font-variant-numeric: tabular-nums`.
- Formules met echte tekens: H₂O, SO₄²⁻, NH₄⁺ (Unicode sub/sup), geen `<sub>` als het in een `<select>` of canvas moet.

### 3.3 Vormen en ruimte

- Kaarten: wit, rand 1 px `--line`, radius 10 px (`--r`), binnenruimte 16×18 px. (Variant A had 2 px en 14 px.)
- Knoppen en chips: volledig rond (`border-radius:999px`) voor chips, tabs en segmentknoppen; 10 px voor gewone knoppen.
- Alles wat je kunt aanklikken is **minstens 44 px hoog**.
  Uitzondering (besluit JT 17-12-2026, #1727): de stapstipjes (`.wdots`) zijn 28 px. *Vorige* en *Volgende* bieden dezelfde route.
- Focus: 3 px omlijning in de inktkleur, 2 px afstand. Nooit wegpoetsen.
- Geen schaduwen, behalve de dunne lijn onder de gekozen tab en de schaduw onder een plakkend beeld op de telefoon.
- Scheiding tussen beeld en bijschrift: een **gestippelde** lijn (`2px dashed var(--line)`).

## 4. Componenten (met klassennamen uit de code)

| Component | Klasse | Hoe het eruitziet en wanneer |
|---|---|---|
| Tabbladen | `nav.tabs` + `button[role=tab][aria-selected]` | Losse ronde knoppen met rand; gekozen = gevuld met de vakkleur, witte tekst. Vrij proberen · Uitleg · Oefenen. Altijd deze namen. |
| Zo leer je dit | `a.leren-link` | Ronde omlijnde knop rechts van de tabs → `../leren/index.html?lab=<id>`. |
| Score | `.score` | Vet, actiekleur, `aria-live`. Alleen tijdens een ronde. |
| Niveauknoppen | `.nivwrap > .seg#niv` | Vaste plek in de kop, tussen de titel en de tabbladen. Regels en namen: §4a. |
| Kaart | `.card` | Alles op het werkblad staat in een kaart. |
| Leerpadlijst | `ol.path > li` | Per niveau: nummerbol `.lvnum` (rood; ✓ groen als beheerst), titel, één zin, voorbeeld in actiekleur (`.lvtxt .ex`), rechts *Start* + stand ("nog niet gedaan"). Het eerstvolgende niveau `li.next` heeft actiekleur-rand en wash-vlak, en een gevulde Start-knop. Stoffenlab: groepskopjes in actiekleur en per niveau de links *Uitleg · Vrij proberen*. |
| Vraagkop | `.qhead` | "1. Moleculaire stoffen · vraag 1 van 10", label `.tag` (bijv. *naam → formule*), hulpstipjes `.sup` (●●● Met hulp / ●●○ Minder hulp / ●○○ Zelfstandig), rechts link *Stoppen*. |
| Vraag | `.prompt` | Wash-vlak, gecentreerd: korte vraag (vet, actiekleur) en daaronder het onderwerp heel groot (`clamp(1.7rem,4.5vw,2.5rem)`). Eventueel een kenmerkregel in kleine hoofdletters. |
| Stapkaart | `.card.step` + `h3 > .num` | Rode nummerbol + titel ("Bouw de stof met deeltjes"), één regel hint, dan de invoer. Een afgeronde stap krijgt een groene bol. |
| Keuzeknoppen | `.choice` / `.opt` | Grote omlijnde knoppen, vet. Na kiezen: goede rand groen + wash (`.ok`), foute rand rood + `--badwash` (`.no`), alle knoppen uit. |
| Invoer | `.inrow input` | Groot (1,25 rem), rand 2 px, achtergrond `--paper`. Live voorbeeld eronder (`.preview`). Enter = controleren (zet invoer en knop in een `<form>`). |
| Knoppen | `.btn` / `.btn.sec` | Hoofdknop gevuld met de vakkleur, tweede knop wit met rand. Volgorde: **Controleer** – Hint – Opnieuw – Volgende. |
| Feedback | `.fb.good` / `.fb.bad` / `.fb.info` / `.fb.hint` | Eén blok onder de invoer, linkerrand 5 px. Begint met ✓ of ✗ (via `::before`), dan een vet oordeel ("**Goed!**" / "**Niet goed.**"), wat er mis is en wat je nu doet. Leeg blok = onzichtbaar. |
| Hint | `.hand` / `.hintbtn` | Drie standen, afhankelijk van de hulp: *zichtbaar* (Met hulp), *achter een knop "Hint"* (Minder hulp), *weg* (Zelfstandig). |
| Volgende | `#nextwrap` | Na een goed antwoord: knop **Volgende vraag →** (laatste vraag: *Bekijk je resultaat*), plus een melding als de hulp verandert. |
| Resultaat | `.sumgrid` + `.reslist` | Drie grote getallen (goed · fout · hints), daaronder elke vraag met ✓/✗. Bij 8 van 10: onderdeel beheerst; anders "Nog niet gehaald … Oefen dit onderdeel nog een keer." |
| Keuzelijst Vrij proberen | `.pick` | Opvallend vak: wash, rand 2 px actiekleur. Kopje "Kies een stof (169 stoffen)", één uitlegzin, rij **← [grote keuzelijst] →**. |
| Segmentknop | `.seg` / `.vseg` | Twee tot vier keuzes in één pil ("Een zout (ionen) / Een molecuul (atomen)"). Gekozen = vol of wash met rand. |
| Chips bij het beeld | `.vbar .chipbtn` | Klein, rond: *Eén deeltje / Stof (veel deeltjes)*, *2D / 3D*, *Symbolen*, *Draaien*. Gekozen = wash + actiekleur. |
| Legenda | `.legend` / `.plegend` + `.dot`/`.pk` | Gekleurde bolletjes met een woord. Klein, onder het beeld. |
| Bijschrift | `.caption` | Onder de stippellijn: de formule groot en vet, daaronder 1–2 zinnen in actiekleur die zeggen wat je ziet. |
| Lege staat beeld | `.stage-msg` | Grote lichte **?** met "Hier verschijnen de deeltjes" of "Kies deeltjes. Ze verschijnen hier." |
| Stap voor stap | `.walk` | Kaart met actiekleur-rand: voorbeeldchips (`.wex`), "Stap 1 van 6" + stipjes (`.wdots`, klikbaar), wash-vlak met de stap (`.wstep`), knoppen ← Vorige · **Volgende →**. Rechts van "Stap 1 van 6" staat vanzelf ▶ *Alle uitleg afspelen* (§7). |
| Beslisschema | `.decide` | Twee vlakken naast elkaar in metaal-blauw en niet-metaal-geel: "Metaal + niet-metaal → ionen → zout" tegenover "Alleen niet-metalen → moleculen". |
| Tabel | `.uitleg table` | Kop in kleine hoofdletters, grijs; lijnen alleen onder de rijen. |
| ?-knopje | `.kop` + `details.info` | **Verplicht patroon.** Rond vraagteken naast een kop; klapt een wash-vlak met extra uitleg open. Voor tekst die niet iedereen nodig heeft. Het mag nooit een antwoord verklappen. |
| Hulpknoppen bij een uitlegstap | `.uhulp` uit `gedeeld/uitleghulp.js` | **Verplicht patroon in Uitleg** (besluit JT 24-12-2026). Twee omlijnde knoppen onder de stap: *Ik snap het nog niet* en *Leg me meer uit*. Standaard dicht. Zie §7a. |
| Voor de docent | `details.card.docent.uitklap` | **Verplicht in elk lab.** Ingeklapt blok onderaan met modelgrenzen, bronnen en hoe het beeld telt. |
| Onderdeel-navigatie | knoppen onder de kaart | (Stoffenlab) "← 1. Veilig werken" en "3. Dichtheid →" om door onderdelen te bladeren. |

## 4a. Niveaus (besluit JT, 28 december 2026)

Eén lab per onderwerp. Splits alleen als minder dan de helft van de uitleg gedeeld is.

| Situatie | Keuze |
|---|---|
| Uitleg en oefeningen zijn voor iedereen gelijk | Eén lab **zonder** niveauknop |
| Alleen de vragen worden moeilijker | Eén lab. De keuze heet **Moeilijkheid** en staat bij Oefenen, niet in de kop |
| Een hoger niveau krijgt extra stappen en minstens de helft van de uitleg is gedeeld | Eén lab **met** niveauknoppen |
| Minder dan de helft van de uitleg is gedeeld | Een eigen pagina per niveau, achter **dezelfde tegel** (zoals Zouten) |
| Het is een ander onderwerp met een eigen naam | Een **eigen tegel** (zoals Arbeid en energie) |

- **Plek:** in de kop, tussen de titel en de tabbladen. Het niveau zijn knoppen; het onderdeel kies je lager met het menu met pijlen. Bij meer dan vier niveaus is ook het niveau een menu.
- **Namen, van laag naar hoog:** *klas 1-2 · vmbo · havo · vwo · mbo · hbo/wo*. *Basis*, *kader* en *gl/tl* alleen als ze verschillen. Zijn twee niveaus gelijk, voeg ze samen tot één knop (*havo/vwo*). Hoort stof bij één leerjaar, dan mag dat erbij (*vwo 3*).
- **Regel onder de kop:** *Extra op havo/vwo: …* noemt in gewone woorden wat er vergeleken met het laagste niveau bij komt. Het laagste niveau heeft geen regel.
- **Label** (`.nivlabel`) bij elke uitlegstap en elk onderdeel van het leerpad dat niet op het laagste niveau voorkomt: *havo/vwo* of *vanaf kader*. Staat dat onderdeel in het leerpad al onder een kopje als *Verder voor vwo*, dan is het label daar niet nodig.
- **Eén keer kiezen:** de site onthoudt het niveau (`oefenlab_niveau`). Volgorde bij openen: `?niveau=` in de link, de keuze op de site, de laatste keuze in dit lab, het laagste niveau.
- **Tegel:** `schooltype` in `onderdelen.js` is precies wat het lab aanbiedt. `tools/controleer.py` controleert dit voor labs met `#niv`.
- **Voortgang en links blijven werken.** Bij samenvoegen houdt een niveau de oude id's in `ook`. Bij splitsen blijft de oude pagina bestaan en sturen oude links met `?niveau=` door.
- **Code:** `gedeeld/niveau.js`. *Moeilijkheid* bij Oefenen zet je met `Niveau.moeilijkheid(TAB === 'oefen')`, niveaus op een eigen pagina met `Niveau.paginas(…)`. Labs met `gedeeld/stappenlab.js` hoeven alleen `extra` in te vullen bij `NIVEAUS` in `kern.js`; met `pagina` erbij wordt de niveauknop een link naar een eigen pagina (voorbeeld: `natuurkunde/elektrische-velden/`).

## 5. Oefenen

**Opbouw van het tabblad**
1. Kaart **Leerpad** met één zin: *"Werk van boven naar beneden. Je begint met veel hulp. Gaat het goed, dan wordt de hulp minder. Maak je een fout, dan krijg je weer meer hulp."*
2. De lijst met niveaus (4 tot 7). Het laatste niveau is vaak **Alles door elkaar**.
3. Ingeklapt: **Eigen mix** met instellingen (Formulelab). Openen/dicht onthouden.

**Een ronde**
- Formulelab en Reactielab: 10 vragen (`ROUND_LEN=10`), **8 foutloos** (`MASTER=8`) = beheerst.
  Stoffenlab, Meetlab, Deeltjeslab, Scheidingslab, Massalab: 6 vragen, 5 foutloos.
  Beheerst → ✓ in de lijst en het volgende niveau licht op.
- **Adaptieve hulp** (`adapt()`): drie standen *Met hulp → Minder hulp → Zelfstandig*.
  2 goed op rij (vanaf Met hulp) of 3 goed op rij (vanaf Minder hulp) → één stand minder hulp.
  Eén fout → één stand meer hulp. De leerling ziet dit aan de stipjes en krijgt een zin:
  *"Goed bezig! Bij de volgende vraag krijg je minder hulp: Minder hulp."*
- **Elke vraag in stappen.** Eerst begrijpen/bouwen (deeltjes kiezen, atomen tellen), dan het antwoord geven.
  Bij minder hulp vallen tussenstappen weg; de eindvraag blijft.
- **Stoppen** kan altijd (link rechts in de vraagkop).
- Voortgang in `localStorage`, sleutel `<lab>-voortgang` (bijv. `formulelab-voortgang`), altijd in `try{}catch{}`.
  Instellingen apart (`<lab>-instellingen`).

**Vragen maken**
- Vragen worden gegenereerd uit een databank (stoffen, reacties), niet met de hand uitgeschreven.
- Beide richtingen oefenen (naam → formule én formule → naam) met een label dat zegt welke.
- Afleiders zijn echte denkfouten (bijv. getal vergeten, verkeerde voorvoegsel), geen onzin.
- Nakijken is vergevingsgezind voor vorm (hoofdletters, spaties, komma/punt) en streng voor inhoud.

### 5a. Meer oefenen: oefentoets en oefenblad in Word (1 januari 2027)

Een lab met een vragenbank kan onder Oefenen de kaart *Meer oefenen* krijgen: een link naar de oefentoets met de
leerdoelen van het lab, en een oefenblad in Word waarvoor je zelf leerdoelen aanvinkt.

- Eén regel boven `terug.js`: `<script src="../gedeeld/meer-oefenen.js" data-na=".layout" defer></script>`.
  Een kleine pagina over één onderdeel van een groter lab geeft `data-lab` (het grote lab) en `data-ld` (de leerdoelen) mee.
  `data-na` is het blok waar de kaart onder komt. Zonder `data-na` komt hij onderaan het paneel van Oefenen.
- `bronnen/toetslab/zet_meer_oefenen.py <pagina>` zet die regel erin. Pas bij een gebouwde pagina ook de bron aan.
- Het lab moet in `leren/labs.js` staan met `banken`. Het lab-id komt uit de link *Zo leer je dit*, of uit `data-lab`.
- Zorg voor minstens vijf verschillende vragen per leerdoel en niveau (besluit JT, 1 januari 2027).
  Dezelfde som met andere getallen (zelfde `familie`) telt mee: het oefenblad neemt eerst van elke soort één vraag en
  vult daarna aan met andere getallen. Streef naar minstens twee soorten vragen per leerdoel.
  `node --test bronnen/toetslab/tests/oefenblad.cjs` controleert elke pagina met de kaart.
  `bronnen/toetslab/voeg_vragen_toe.py <bestand>` voegt vragen toe aan bestaande banken en rekent de rekenvragen na.

### 5b. Hulp die verdwijnt: voorbeeld, stappen, eindvraag (1 januari 2027)

Bij rekenvragen verdwijnt de hulp in drie stappen. De bouwstenen staan in `gedeeld/oefensteun.js`.

1. **Voorbeeld vooraf.** Bij *Met hulp* en *Minder hulp* staat onder de vraag de knop **Bekijk eerst een voorbeeld**. Dat is een andere
   opgave van dezelfde soort, stap voor stap voorgedaan. De knop is vrijwillig en telt niet als fout.
2. **Vraag in stappen.** Bij *Minder hulp* zit de hint achter een knop.
3. **Alleen de eindvraag.** Bij *Zelfstandig* vallen de tussenstappen weg. Met **Deel de vraag op in stappen** komen ze terug.
   Na twee foute antwoorden gebeurt dat vanzelf; het antwoord wordt dan nog niet gegeven.

- Een lab met `gedeeld/stappenlab.js` doet mee met `export const TUSSEN = [...]` in `kern.js`: patronen voor de tussenstappen, vergeleken
  met `level|vraag`. Een lege lijst geeft alleen de voorbeelden. Zonder `TUSSEN` verandert er niets.
- Stappen vallen alleen weg als de laatste stap een getal vraagt. Bij een keuzevraag kan de leerling anders gokken zonder te rekenen.
- Laat een stap staan als de eindvraag zonder die stap onduidelijk is, of als die stap zelf het leerdoel is.
- Verwijst de eindvraag naar een vervallen stap ("Reken om naar kWh."), geef hem dan `kort`: een vraag die op zichzelf staat.
- `node --test bronnen/tests/oefensteun.test.mjs` controleert of elk patroon bij een echte stap past.

## 6. Vrij proberen

- Begint met de zin: *"Hier zijn geen opgaven en geen score."* + wat je hier kunt doen.
- **Opvallende keuzelijst** (`.pick`) met het aantal ("106 reacties") en pijlen om te bladeren.
- **Zelf bouwen** (deeltjes kiezen met chips, getallen met − en +), het beeld bouwt live mee.
- Een **tabel die meetelt** (atoomsoort · vóór · na · ✓/✗) of een lading die naar 0 moet.
- Hulpknoppen: *Geef een tip*, *Alle getallen op 1*, *Maak de reactie kloppend*.
- **Voorspel eerst** voordat een animatie afspeelt (Reactielab): drie of vier keuzes, plus *Sla over en speel af*. Voorspellen is nooit verplicht.
- Bij labs met meerdere onderdelen: het menu met pijlen uit §7 (*Kies een onderdeel*), onderaan *Uitleg* en *Oefenen*, en ← vorige / volgende → onderdeel.
- Bij labs met meerdere weergaven (Buffers): één segmentknop in de beeldkaart (*Deeltjes · Grafieken · Berekening · Structuur*). Instellingen blijven staan als je wisselt.

## 7. Uitleg

- **Stap voor stap** bovenaan (`.walk`): 2–3 voorbeelden als chips + "Andere … kiezen".
  "Stap 1 van 6" met klikbare stipjes. Elke stap: genummerde titel, 2–3 korte zinnen, vetgedrukte kernwoorden.
  Knoppen ← Vorige · **Volgende →**. Pijltjestoetsen werken ook.
- **Alle uitleg afspelen (besluit JT 28-12-2026):** elke uitleg met twee of meer stappen heeft deze knop. Hij staat **boven, rechts naast "Stap 1 van 6"**
  (op de telefoon eronder als er geen plek is), omlijnd in de vakkleur met ▶ ervoor. Niet gevuld en niet knipperend: *Volgende* blijft de hoofdknop.
  - De knop speelt alle stappen van het gekozen onderdeel af: ▶ *Alle uitleg afspelen* → ‖ *Pauzeren* → ▶ *Verder afspelen* → ↻ *Opnieuw afspelen*.
    Bladert de leerling zelf, opent hij hulp of zet hij het beeld stil, dan wacht de uitleg.
  - Je bouwt hem niet zelf. `gedeeld/uitlegbalk.js` (via `terug.js`) zet hem neer zodra er een teller "Stap 1 van 6" (`.wprog`) en een knop *Volgende* zijn.
    Elke stap blijft lang genoeg staan om de tekst te lezen. Duurt de animatie langer, zet dan `data-duur="12"` (seconden) op het blok van de stap.
- **Onderdelen kiezen (besluit JT 28-12-2026):** heeft de uitleg meer onderdelen, dan kies je die altijd met **een menu met pijlen**, ook bij twee of drie:
  *Kies een onderdeel (9 onderdelen)* met daaronder **← [menu] →**. Op de telefoon staan de pijlen onder het menu. Geen rij knoppen of tabbladen.
  Schrijf alleen `<select data-onderdeel aria-label="Kies een onderdeel">`; kop, vak en pijlen komen uit `gedeeld/uitlegbalk.js`.
  Voorbeelden *binnen* één uitleg (`.wex`) mogen knoppen blijven.
- Het beeld rechts **loopt mee**: bovenin een korte titel van de stap, het beeld past zich per stap aan.
- Daaronder naslagkaarten: stappenplan (genummerde lijst), beslisschema (`.decide`), tabellen, ionenlijst.
- Voorbeelden in de tekst zijn klikbaar (`.see`) en tonen de stof in het beeld.
- Stoffenlab: per onderdeel een *Samenvatting* ("alles van dit onderdeel op een rij"); foto's van echte stoffen met een eerlijk bijschrift.

## 7a. Hulpknoppen bij een uitlegstap (besluit JT, 24 december 2026)

Na een proef in zes labs (#2233) geldt dit voor **alle labs met leerstof**. Spellen, hulpmiddelen en de Speelhal doen niet mee.

Onder de tekst van een uitlegstap staan, altijd op dezelfde plek en standaard dicht, hoogstens twee knoppen:

| Knop | Wanneer | Wat erin staat |
|---|---|---|
| **Ik snap het nog niet** | Bij elke stap waar een leerling kan vastlopen. | Het struikelpunt benoemd, en **dezelfde stof anders uitgelegd**: kleinere denkstappen, een herkenbaar of uitgewerkt voorbeeld, een schema, een tabel of een animatie. Laat zien *waarom* het zo gaat. |
| **Leg me meer uit** | Alleen bij echte verdieping. | Het mechanisme, een verband met andere stof, een uitzondering of een toepassing. Meer moeilijke woorden is geen verdieping. Basisstof hoort in de gewone uitleg. |

**Regels**
- De hulp is vooraf geschreven en vrijwillig. **Er klapt nooit iets vanzelf open**, ook niet na een fout, na een tijd of bij *Alle uitleg afspelen*. De site doet niet alsof ze meet of een leerling het begrijpt.
- Een stap zonder knop is goed. Geen lege knoppen, opvulteksten of standaardteksten. Leg de reden vast in het hulpbestand (`geen: '…'`).
- **Verklap nooit het antwoord** van een oefen- of toetsvraag. Gebruik in voorbeelden eigen getallen en eigen zinnen.
- Richtlijn: ongeveer 100 woorden per tekst, B1. Vraagt de stof om precieze vaktaal (bovenbouw vwo), gebruik die dan en leg haar uit. Vereenvoudig de inhoud niet.
- **Eenvoudige stof (onderbouw en vmbo, besluit JT 26-12-2026): spaarzaam.** *Ik snap het nog niet* alleen bij een echt struikelpunt, in ongeveer 50 woorden. *Leg me meer uit* alleen als er iets verrassends te vertellen is. Een stap die alleen iets benoemt, krijgt geen knop.
- **Beeld en animatie:** zoek bij elke hulptekst of een beeld meer helpt dan woorden. Een animatie toont het echte mechanisme, start pas als de leerling de hulp opent, speelt één keer, heeft één knop (*Pauzeren*, na afloop ↻ *Opnieuw afspelen*) en staat stil bij *minder beweging* (de leerling bladert dan zelf). Ze volgt §8 en de [simulatiestandaard](docs/SIMULATIESTANDAARD.md). Hergebruik eerst het beeld en de bouwstenen van het lab zelf.
- **Woorden die een beeld oproepen (besluit JT 27-12-2026):** *"Als de woorden een beeld oproepen wil ik dat je probeert een animatie ervan toe te voegen."* Dit geldt ook voor simpele vergelijkingen en voorbeelden, zoals een krant die je verscheurt of een continent dat als een deken werkt, en onder beide knoppen. Zo'n animatie helpt de leerling de aandacht bij de tekst te houden. Teken wat er in de zin staat, in dezelfde volgorde en met dezelfde woorden, en laat zien waar de vergelijking voor staat (de deken is het continent). Lukt het niet of voegt het niets toe, laat haar dan weg en noem dat in de pull request.
- **Voorkennis** (*Eerst iets herhalen?*): een link naar een eerdere stap of een bestaand lab, met één zin waarom dat helpt. De leerling komt terug bij de stap waar hij was.
- **Vervolg:** bij de laatste stap *Waar kun je hierna verder mee?* met één tot drie links naar bestaande stof die er echt op aansluit. Is er niets passends, laat het blok weg. Geen "Uitbreiding volgt" en geen oproep om te mailen; ontbrekende onderwerpen gaan naar #2265.
- **Per vak op orde (#2810, opdracht JT 29-12-2026):** elk lab wijst naar minstens één ander lab met voorkennis (of is een beginlab) en naar één tot drie labs die erop volgen. Een lab is nooit allebei. `node bronnen/uitleghulp/controle.mjs --verbanden <vak>` toont de stand; vakken in `OP_ORDE` in dat bestand worden streng gecontroleerd. Gaat een link van een vmbo-lab naar havo of vwo, begin de zin dan met *Voor havo en vwo:*.
- Een bestaand **?-knopje bij een uitlegstap** gaat op in deze knoppen, zonder dat er inhoud verloren gaat. Andere ?-knopjes (bij een kop, bij Vrij proberen) blijven.
- De gewone uitleg herschrijf je niet in dezelfde wijziging. Voorstellen daarvoor gaan in een issue.
- Geen vierde werkvorm, chatbot, quiz, invoerveld of score. *Vrij proberen*, *Oefenen*, voortgang, deeplinks en *Zo leer je dit* blijven werken zoals ze waren.

**Techniek**
- De knoppen komen uit `gedeeld/uitleghulp.js`. Bouw geen eigen versie. De uitleg staat bovenin dat bestand en in `bronnen/uitleghulp/README.md`.
- De teksten staan **per lab**, gekoppeld aan een **vaste stap-ID** (geen volgnummer als het anders kan).
- Zet het lab in `bronnen/uitleghulp/controle.mjs` en draai die controle: elke stap heeft hulp of een reden, elke link bestaat, elke animatie tekent.
- Een blok *Leg uit: wat zie je in het beeld?* onder een stap is de legenda van het beeld. Noem het bij een wijziging *Wat zie je in het beeld?*, zodat het niet op *Leg me meer uit* lijkt.

## 8. Het beeld en de animaties

Volg bij nieuwe of gewijzigde simulaties ook de [simulatiestandaard](docs/SIMULATIESTANDAARD.md).

### 8.1 Soorten beeld
| Soort | Labs | Techniek |
|---|---|---|
| 3D-moleculen en ionen | Formulelab, Reactielab, Stoffenlab | three.js 0.160 via importmap (`../gedeeld/three/…`), OrbitControls |
| 2D-moleculen (reactie) | Reactielab | SVG; *2D / 3D* schakelaar |
| Bewegende deeltjes in een vat | Titreerlab, Buffers, Stoffenlab | `<canvas>`, klasse `Box` (Titreerlab) |
| Glaswerk | Titreerlab, Buffers | SVG: statief, buret met maatstreepjes, erlenmeyer, vergroting van de meniscus |
| Schematisch / grafiek | Buffers, Stoffenlab | SVG |

### 8.2 Deeltjes tekenen (vaste afspraken)
- **Bolletjes met een donkere rand** (1,3–1,5 px `--ink`), plat gekleurd, symbool erin als *Symbolen* aan staat.
- **Atoomkleuren** (zoals Formulelab/Reactielab): H `#f4f4f0` · C `#4a4a4a` · N `#4d8fe0` · O `#ef6a6a` · F `#b6e88f` · S `#f1d03a` · Cl `#5cc35c` · Br `#a8503a` · I `#8a4cc4` · P `#a77ce0` · Na `#b48ce6` · Fe `#d9824f` · Cu `#c98a4a`.
- **Ionen in een rooster:** positief ion in een blauw kringetje (`--cat`), negatief in groen (`--an`), lading als klein label.
- **Deeltjesvat (Titreerlab/Buffers):** wit vlak met dikke zwarte rand (2,5 px).
  watermolecuul = rood bolletje met twee witte H'tjes · H⁺ = klein wit bolletje · H₃O⁺ = water met drie H'tjes en een + ·
  OH⁻ = rood met één H · Cl⁻ = paars · Na⁺ = groen · zwak zuur = blauw duo met H · geconjugeerde base = blauw duo met −.
  Schakelaar **H⁺ / H₃O⁺** linksboven het vat; de keuze wordt onthouden.
- Onder het vat: **legenda** en een **telling** ("23 × zuurvorm · 17 × basevorm · 1 deeltje = 1 mmol").
  Zeg altijd wat één getekend deeltje voorstelt. Water is achtergrond en wordt niet geteld.
- Een indicator kleurt **het vat**, niet de deeltjes.

### 8.3 Beweging
- Deeltjes zweven rustig (willekeurige duwtjes, maximaal ~22 px/s), botsen tegen de wand.
- Een deeltje dat gaat reageren **vliegt gericht** naar zijn partner (~70 px/s). Nieuwe deeltjes komen **bovenin** binnen, alsof ze uit de buret of pipet vallen.
- Waar iets reageert: een **geel kringetje** (`rgba(240,180,20)`) dat in ongeveer drie seconden vervaagt.
- Reactie afspelen (Reactielab): atomen laten los en hergroeperen in ±2,6 s.
- Stap-voor-stap-uitleg: het beeld wisselt per stap; *Alle uitleg afspelen* loopt de stappen vanzelf door.
  (Natuurkunde- en wiskunde-apps gebruiken daarvoor `gedeeld/uitleg-animatie.js`.)

### 8.4 Regels
- **Elke animatie toont het mechanisme.** Geen decoratieve beweging, geen confetti.
- **Eén afspeelknop, overal gelijk (besluit JT 28-12-2026):** ▶ *Afspelen* als het beeld stilstaat, ‖ *Pauzeren* als het loopt en
  **↻ *Opnieuw afspelen* als de animatie is afgelopen**. `gedeeld/afspeelknop.js` (via `terug.js`) zet het teken erbij en maakt de woorden gelijk; zet zelf alleen
  'Afspelen' of 'Pauzeren' op de knop, zonder teken. Een startknop met een eigen woord (*Rij over de brug*) houdt dat woord en krijgt na afloop ↻.
  Springt zo'n knop onderweg niet op 'Pauzeren', meld het einde dan met `window.OefenlabAfspeel?.klaar('#knop')`. Een animatie die eindeloos doorloopt, houdt *Pauzeren*.
- **Alles tegelijk pauzeren** via `gedeeld/animatie-bediening.js` (`<script src="../gedeeld/animatie-bediening.js" data-animatie-anchor="#stage">`).
  Gebruik de klok `OefenlabAnimatie.now()/timeout()/frame()`, dan pauzeert alles tegelijk.
- **Minder beweging** (`prefers-reduced-motion`): duur ≈ 0, deeltjes staan stil, reacties worden direct afgerond.
- Animatie loopt alleen als het beeld zichtbaar is (verborgen tab, verborgen pagina = stilstand).
- **Niet verklappen:** toont een beeld het antwoord (een percentage, een verhouding), laat het dan pas zien
  nadat de leerling het antwoord gegeven heeft, of zet vraagtekens op de plek van de getallen.
- Aantallen in het beeld kloppen met de berekening (zelfde rekenkern), binnen de schaal die eronder staat.

### 8.5 Kleur in een uitlegtekening (besluit JT, 27 december 2026)
Voor schema's, rekenbeelden en andere getekende uitleg, in de gewone uitleg en onder de hulpknoppen.
- **De vakkleur is de basis.** Gaat het beeld over één ding, dan blijft het bij één kleur.
- **Een tweede kleur komt erbij als de leerling twee dingen uit elkaar moet houden:** twee breuken, deel en rest, lengte en breedte.
  Een derde kleur alleen als er echt drie dingen zijn. Meer kleuren gebruik je niet.
- **Elke kleur heeft één betekenis**, en houdt die in de hele animatie.
- **Beeld en som krijgen dezelfde kleur.** Het getal in de som krijgt een vlakje in de kleur van het stuk waar het bij hoort.
- **Kleur is nooit het enige verschil.** Er staat ook een getal, woord of andere vorm bij.
- **Rood en groen niet** voor gewone onderdelen: die betekenen al fout en goed.
- **Vaste kleuren in Rekenen:** 1 = vakkleur (60%), 2 = oranje `#f4b03c`, 3 = roze `#e39bc4`. Donkere tekst is op alle drie goed leesbaar.
  Oranje en blauw blijven ook bij rood-groenkleurenblindheid duidelijk verschillend. Bruin `#8a5a00` is voor wat er in deze stap verandert
  (lijnen en losse tekst op wit, niet op een gekleurd vlak).
- Vaste kleuren uit een vak gaan voor, zoals de atoomkleuren (§8.2). Bestaande tekeningen pas je aan als je er toch aan werkt.

## 9. Taal en tekst

- Nederlands, **B1**: korte zinnen, je-vorm, actief, één instructie per zin.
- Vakterm bij eerste gebruik uitleggen: *"Een geconjugeerde base is het zuur zonder één H⁺."*
- Zinnen in de hint- en bijschriftstijl zijn kort en concreet: *"Tel de bolletjes per kleur, links en rechts van de pijl."*
- Vaste knopteksten: **Start** · **Controleer** · **Hint** · **Volgende vraag →** · **Bekijk je resultaat** · **Stoppen** ·
  **← Vorige** · **Volgende →** · **▶ Alle uitleg afspelen** · **▶ Afspelen** · **‖ Pauzeren** · **↻ Opnieuw afspelen**. *Opnieuw* betekent: terug naar het begin.
- Feedback: ✓ **Goed!** + waarom · ✗ **Niet goed.** + wat er mis is + wat je nu doet · ! voor een hint of waarschuwing.
- Getallen: komma als decimaalteken, wetenschappelijk als **1,7 × 10⁻⁵** (invoer met `e` mag wel), pH in 2 decimalen.
- Geen "proefversie", "ontwikkelversie" of technische modeltaal in beeld voor leerlingen; dat hoort in *Voor de docent*.

## 10. Telefoon en toegankelijkheid

- Getest op 390 px en 1280 px. Onder 880 px gestapeld; onder 520 px vallen knoppen in een leerpadkaart onder de tekst.
- Alles met het toetsenbord: tabs (← → wisselen van tab), chips, stipjes, keuzes; Enter controleert; ← → bladeren in de uitleg (Stoffenlab).
- `aria-live` op feedback, score en telling. `role="img"` + `aria-label` op canvas en SVG.
- **Voorlezen (besluit JT 06-12-2026: de hele site moet voor te lezen zijn).**
  - Elk beeldvlak heeft een naam die zegt wát je ziet ("Deeltjesmodel van water bij 80 °C"), niet alleen "Grafiek".
  - Verandert het beeld, dan verandert er ook tekst mee: een onderschrift `.caption` met `aria-live="polite"` dat de toestand in woorden geeft, of een `aria-label` dat wordt bijgewerkt. Werk die tekst alleen bij als er echt iets verandert (niet elk beeldje).
  - Zitten er knoppen in het beeld (klikbare organen, punten), gebruik dan `role="group"` in plaats van `role="img"`; anders slaat een schermlezer de knoppen over.
  - `gedeeld/voorlezen.js` (geladen via `terug.js`) is een vangnet: het geeft naamloze beelden "Beeld bij <titel>", maakt een `role="img"` met knoppen tot groep en maakt scrollende tabellen bereikbaar. Het vervangt een goede eigen beschrijving niet.
  - Invoervelden en keuzelijsten hebben een `label` of `aria-labelledby`; randen van invoervelden `--ol-veldrand` (minstens 3:1).
  - Geen `alert()` of `confirm()`; meldingen komen in de pagina met `role="status"`.
- Ook op 320 px breed geen horizontaal scrollen (zoom 400 % op een laptop), behalve de bekende uitzonderingen in AGENTS.md §10.
- Gekozen toestand via `aria-pressed` / `aria-selected`, niet alleen via kleur.

## 11. Techniek

- Eén html-bestand per lab (Formulelab, Reactielab), of een map met bron en bouwstap (Buffers, Stoffenlab-familie).
- Gewone JavaScript, geen framework. Patroon:
  - één object met de toestand, en per tab een tekenfunctie: `renderOefen()`, `renderVerken()`, `renderUitleg()`;
  - de tabs roepen `render()` aan; `$()` als kortschrift voor `querySelector`; `esc()` voor tekst in HTML;
  - databanken (`LEVELS`, `IONS`, `RX`, …) bovenin als constante.
- Laadt `../gedeeld/oefenlab.css`, dan **`../gedeeld/lab.css`**, dan alleen nog eigen opmaak voor wat écht bij dit lab hoort.
  `lab.css` bevat alle componenten uit §4 met dezelfde klassennamen. Oudere labs hebben die opmaak nog als kopie
  met een blok `site-afspraken`; die zetten we per lab om.
- Bewegende deeltjes: `import {maakBuffervenster, Box} from '../gedeeld/deeltjes.js'` (zie de uitleg bovenin dat bestand).
  Bouw geen eigen deeltjesvat. Een nieuw soort deeltje voeg je toe in dezelfde tekenstijl.
- Klein beeld op de telefoon tijdens een vraag, met alleen de pauzeknop in de hoek: zet `beeld-klein` op `.viewer-card` en `pauzeknop`
  op de knop in `.vbar` (`knop-links` = linksboven). Laad `gedeeld/vraag-in-beeld.js` en roep `vraagInBeeld()` aan na elke nieuwe vraag.
- Getallen nakijken: `import {getalGoed} from '../../gedeeld/nakijken.js'`. Een goed afgerond antwoord is dan ook goed. Bouw geen eigen versie.
- Animaties met tijdstappen (`setTimeout`, reeksen): gebruik `gedeeld/animatie-bediening.js`, dan krijg je pauze en opnieuw.
- `localStorage` per lab met een eigen voorvoegsel, altijd in `try{}catch{}`; de app werkt ook zonder.
- Niets van buiten laden. Lettertypen via `oefenlab.css`; three.js uit `gedeeld/three/`.

## 12. Omgezette voorbeeldlabs (16 december 2026)

Buffers, Formules en namen, Reactievergelijkingen, Stoffen, Massa en Titreren zijn omgezet: `lab.css`, vakkleur, Kalam in de koppen, ?-knopjes, *Voor de docent*,
*Doe alles voor*, *Alle uitleg afspelen* en rechtstreeks starten op Vrij proberen, zonder klikscript.
Het sjabloon zelf heeft nog geen *Doe alles voor*; kijk daarvoor in Formules en namen.

**Geleerd bij het omzetten**
- Zet antwoorden van meerkeuzevragen altijd in willekeurige volgorde. In Buffers stond het goede antwoord overal bovenaan.
- Gebruik geen hoofdletteropmaak bij formules, eenheden en pH: PbO wordt anders PBO en mL wordt ML.
- Eerste fout: een aanwijzing die bij de fout past. Tweede fout: het antwoord met uitleg.
- *Doe alles voor* telt niet mee als foutloos.
- Begin bij elke vraag en elke uitlegstap met een schoon beeld. Anders loopt de vorige reactie nog door.
- Het eigen werk bij Vrij proberen blijft staan als Oefenen of Uitleg hetzelfde beeld gebruikt.
- Waterstof in water is wit.
- Controleer getallen in de uitleg met een test tegen het rekenmodel, en constanten met Binas.

## 13. Checklist voor een nieuw of vernieuwd lab

- [ ] Laadt `gedeeld/oefenlab.css` én `gedeeld/lab.css`; eigen opmaak alleen voor wat bij dit lab hoort.
- [ ] Titel in Kalam met markeerstreep en onderschrift; kopjes (h2, h3) in Kalam; actiekleur = vakkleur.
- [ ] Tabs *Vrij proberen · Uitleg · Oefenen* als losse knoppen; *Zo leer je dit* als het lab in `leren/labs.js` staat.
- [ ] Werkblad links, beeld rechts en plakkend; onder 880 px beeld bovenaan.
- [ ] Oefenen: leerpadlijst, rondes van 10 (of 6), 8 (of 5) foutloos = beheerst, adaptieve hulp met stipjes, vragen in stappen, *Stoppen*.
- [ ] Vrij proberen: "geen opgaven en geen score", opvallende keuzelijst, zelf bouwen, voorspellen optioneel.
- [ ] Uitleg: Stap voor stap met voorbeelden, stipjes, Vorige/Volgende, beeld loopt mee. *Alle uitleg afspelen* staat naast "Stap 1 van …" en loopt door tot ↻.
- [ ] Meer onderdelen: het menu met pijlen (`data-onderdeel`), geen rij knoppen.
- [ ] Beeld: deeltjesvat uit `gedeeld/deeltjes.js` of dezelfde kleuren uit §8, legenda, bijschrift, "1 deeltje = …", geel kringetje bij een reactie.
- [ ] Kleur in tekeningen volgens §8.5: een tweede kleur waar je twee dingen uit elkaar moet houden, met dezelfde kleur in de som.
- [ ] De afspeelknop toont ▶, ‖ en na afloop ↻ (§8.4).
- [ ] Animatie pauzeerbaar (eigen pauzeknop of `animatie-bediening.js`), stil bij minder beweging, verklapt geen antwoord.
- [ ] Feedback met ✓/✗/!, vet oordeel en volgende stap; knoppen ≥ 44 px; focus zichtbaar.
- [ ] Komma's, × 10⁻ⁿ, B1, geen ontwikkeltaal in beeld; modelgrenzen in *Voor de docent*.
- [ ] Extra uitleg achter ?-knopjes; ingeklapt blok *Voor de docent* onderaan.
- [ ] Uitleg: per stap *Ik snap het nog niet* en waar het kan *Leg me meer uit* (§7a), of een vastgelegde reden waarom niet; `bronnen/uitleghulp/controle.mjs` slaagt.
- [ ] Hulpteksten: roepen de woorden een beeld op, dan is geprobeerd er een animatie van te maken, ook bij een simpele vergelijking (§7a).
- [ ] Altijd licht, niets van buiten, `localStorage` met voorvoegsel in try/catch.
- [ ] Bekeken op 390 en 1280 px.
- [ ] Bij een nieuwe of gewijzigde simulatie is de [acceptatiechecklist voor simulaties](docs/SIMULATIESTANDAARD.md#10-acceptatiechecklist) afgerond.

---

## 14. Hoe dit is vastgelegd

| Wat | Waar | Waarvoor |
|---|---|---|
| Dit document | `LABSTIJL.md` (root, niet online) | Eén bron van waarheid, met voorbeelden en klassennamen. |
| Verwijzing | `AGENTS.md` §6 | Elke assistent leest het automatisch. |
| Gedeelde opmaak | `site/gedeeld/lab.css` | Nieuwe labs laden de stijl in plaats van hem na te bouwen. |
| Gedeeld deeltjesvat | `site/gedeeld/deeltjes.js` (tests: `bronnen/tests/deeltjes.test.mjs`) | Zelfde deeltjes en beweging in elk lab. |
| Sjabloon | `bronnen/lab-sjabloon/` | Werkend voorbeeld met alle onderdelen; kopiëren en invullen. |
| Controle | `tools/controleer.py` (waarschuwingen *LET OP*) | Meldt afwijkingen bij elke pull request. |
| Referentiebeelden | `bronnen/labstijl/` | Schermafbeeldingen van voorbeeldlabs en het sjabloon. |

**In je opdracht aan Codex** volstaat één zin: *"Volg LABSTIJL.md; begin vanuit bronnen/lab-sjabloon."*

**Bestaande labs** worden per lab omgezet als er toch aan gewerkt wordt, niet in één keer.
Volgorde van werk bij omzetten: lab.css laden → eigen kopie van de opmaak weghalen → kopjes in Kalam →
tabs als losse knoppen → ?-knopjes en Voor de docent → controleren op 390 en 1280 px.
