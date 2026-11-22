# Overdracht: Toetslab

## Scheidingslab voor vmbo BB, KB en TL (#646, fase 4)

De oefentoets **Scheidingsmethoden** geeft 105 unieke families voor leerjaar 2–3.
BB heeft 56 vragen, KB 85 en TL 102. Scheidingslab heeft een directe oefentoetslink.
Zie [leerdoelen, hergebruik en tests](toetslab-scheidingslab.md).

## Stoffenlab voor vmbo BB, KB en TL (#646, fase 3)

De toets Stoffenlab biedt 82 families voor BB, 116 voor KB en 110 voor TL.
De bank gebruikt ook bestaande vragen over stofeigenschappen, massa, volume
en dichtheid. Zie [inhoudelijke dekking, overlap en controles](toetslab-stoffenlab.md).

## Reactielab voor vmbo-TL 3–4 (#646, fase 2)

**Reacties en reactievergelijkingen** bevat 100 vaste vragen over acht
leerdoelen. Leerjaar 3 biedt 67 vragen en leerjaar 4 alle 100. Zie
[leerdoelen, antwoordmodellen en controles](toetslab-reactielab.md).

## Massalab voor vmbo-TL 3–4 (#646, fase 1)

De bank **Massa en chemisch rekenen** bevat 105 vaste vragen over zeven
leerdoelen. Leerjaar 3 biedt 77 vragen, leerjaar 4 alle 105. Zie
[dekking, overlap en tests](toetslab-massalab.md).

## Vraagselectie voor uitbreiding van de vmbo-banken (#645)

De motor verdeelt vragen over de gekozen leerdoelen, trekt per poging één
variant per familie en toont vooraf de lengte van een verkorte toets. De
rekenreserve volgt de instelling van een bank of leerdoel. Zie
[selectiegedrag, bankformaat en regressietest](../bronnen/toetslab/BOUWEN.md#vraagselectie-per-leerdoel-645).

## Hart en bloedvaten — controle 15 november 2026

De bestaande bank is gekoppeld aan de nieuwe Presentatielab-presentatie.
Alle vragen, figuren, niveaufilters en antwoordmodellen blijven behouden.
Alleen de vijf lablinks verwijzen nu gericht naar Uitleg en het bijbehorende
onderwerp. Bron en sitebank zijn samen bijgewerkt. BB heeft 53 beschikbare
vragen, Kader 61, TL en havo elk 62; alle zeven leerdoelen zijn op elk
bankniveau gedekt. Vwo bestaat alleen in het lab, niet in deze bank.
Zie [controle, hergebruik en beperkingen](presentatie-hart-en-bloedvaten.md).


## Actuele aanvulling: krachten, fase 4 — 20 oktober 2026

**Status: ter controle; fase 4 nog niet samengevoegd of gepubliceerd.**
Expliciete opdracht: “Start fase 4”. Werkbranch `codex/toetslab-krachten`,
vanaf actuele GitHub-main `16226f2`, inclusief de door de eigenaar gemergde
fase 3 (PR #38).

Nieuw: 56 parametrische TL-vraagfamilies over krachtbegrip, meten, pijlen en
schalen, resultanten en ontbinden, zwaartekracht en veren, momenten, takels,
druk en gecombineerde toepassingen. Punt- en pijlvragen werken met muis,
touch, pen en toetsenbord; coördinateninvoer is gelijkwaardig.
Zie [`toetslab-krachten-fase4.md`](toetslab-krachten-fase4.md) voor inhoud,
beoordeling, marges, hergebruik en testresultaten.
Ter controle: [PR #39](https://github.com/jtreinders/Oefenlab/pull/39).

## Eerdere aanvulling: vergelijkingen, fase 3 — 20 oktober 2026

**Status: samengevoegd via PR #38.**
De eigenaar heeft expliciet fase 3 goedgekeurd. Werkbranch:
`codex/toetslab-vergelijkingen`, gestart op actuele GitHub-main `f93de79`
(inclusief de gemergde fase 2, PR #36, en de verbeterde vergelijkingenapp, PR #35).
Voor oplevering bijgewerkt naar `7e179f8`, inclusief de nieuw gemergde PR #37.

Nieuw: 40 parametrische TL-vraagfamilies voor leerjaar 2–4 binnen dezelfde
Toetslab-motor. Exacte antwoorden, equivalente balansroutes, tabellen,
grafieken via twee leerlingpunten, snijpunten, inklemmen en contextvragen.
Zie [`toetslab-vergelijkingen-fase3.md`](toetslab-vergelijkingen-fase3.md).
Samengevoegd: [PR #38](https://github.com/jtreinders/Oefenlab/pull/38).

## Eerdere aanvulling: vlakke figuren, fase 2 — 20 oktober 2026

**Status: samengevoegd via PR #36.** De eigenaar
heeft na het fase-1-rapport expliciet opdracht gegeven fase 2 uit te voeren.
De werkbranch is `codex/toetslab-vlakke-figuren`, gestart op GitHub-main
`b4b9ed6` (inclusief PR #31 en het gemergede fase-1-rapport, PR #32).

Nieuw binnen de bestaande app: een TL-bank Vlakke figuren voor leerjaar 2–4,
36 gegenereerde vraagfamilies met lokale SVG, leerjaar/moeilijkheidsfilters,
vaste opgavegegevens per poging, onafhankelijke coördinatencontroles,
meetkundige formule-equivalentie en passende maat-/eenhedencontrole.
De drie oude banken en hun score-/opslagsleutels blijven behouden.

Volledig wijzigings-, bouw- en testverslag:
[`toetslab-vlakke-figuren-fase2.md`](toetslab-vlakke-figuren-fase2.md).
De informatie hieronder beschrijft de oorspronkelijke banken en blijft als
historische en inhoudelijke overdracht staan. De aparte uitbreidingen voor
vergelijkingen en krachten zijn in deze fase niet uitgevoerd.

Deze overdracht hoort bij `overdracht-toetslab.zip`. Het Toetslab is in dezelfde chat gemaakt als de Stoffenlab-familie, maar het is een aparte app.

## 1. Wat het is en voor wie

Het Toetslab is een **algemene app met oefentoetsen per onderwerp**, voor alle vakken. Een leerling kiest vak, leerjaar en niveau, en daarna een toets.

**Per toets kiest de leerling:**
- het niveau (vmbo-bb/kb, vmbo-kgt, vmbo-gt/tl, havo/vwo);
- **oefentoets** (nakijken per vraag) of **toets** (alles aan het eind);
- open en gesloten vragen, alleen gesloten of alleen open;
- het aantal vragen (10, 15, 25 of alle);
- welke leerdoelen meedoen.

**Na de toets ziet de leerling:**
- punten, percentage en cijfer (punten ÷ max × 9 + 1);
- een balk per leerdoel, met een link naar het passende lab-onderdeel;
- een nakijkoverzicht;
- eerdere pogingen;
- maximaal 3 adviezen op basis van patronen in de fouten.

**De vragenbanken in deze versie:**

| Bank | Vak | Leerjaar | Niveaus | Vragen |
|---|---|---|---|---|
| Stoffen en mengsels | scheikunde | 2–3 | vmbo-gt/tl, havo/vwo | 107 vmbo / 128 havo, 12 leerdoelen |
| Voeding en vertering | biologie | 2 | bk, kgt, gt, havo | 93 (63 op bk), 8 leerdoelen |
| Stoffen en deeltjes | scheikunde | 4 | vmbo-gt/tl | 112, 9 leerdoelen |

## 2. Versie en datum

- **Versie 16-10-2026.** Het Toetslab-artifact op claude.ai is versie 6.
- `site/toetslab/toetslab.html` is opnieuw gebouwd uit `bronnen/` en is gelijk aan de bron.
- Wat er op 16-10-2026 bij kwam:
  - de bank "Stoffen en deeltjes";
  - exact nakijken bij woordvragen (`exact:'formule'` en `exact:'naam'`).

## 3. Belangrijke keuzes van JT (niet terugdraaien)

### Opzet
- **Geen database en geen gebruikersgegevens.** Leerlingen oefenen zelf. Scores en geschiedenis blijven in de browser (localStorage).
  - Daarom bestaat het Toetslab uit één app (`toetslab/toetslab.html`) plus per onderwerp een vragenbank als los `.js`-bestand in `toetslab/banken/`.
  - Een database bij Mijndomein is overwogen en bewust niet gekozen.
- Toetsen heten naar het **onderwerp**, nooit naar een hoofdstuknummer.
- **Het Toetslab wordt alleen in deze chat bijgewerkt**, en straks in het nieuwe project. Vragen die in een andere chat zijn gemaakt, worden hier samengevoegd. Dat is gebeurd met 40 biologievragen op 14-10-2026.
- Site-afspraken:
  - `../gedeeld/oefenlab.css` en `../terug.js`;
  - altijd licht;
  - niets van buiten in de siteversie;
  - de vakkleur wisselt mee met de gekozen toets.

### Berekeningen
- **Rekenonderwerpen kunnen een rekenreserve instellen.** Bij die onderwerpen
  mikt de motor op minstens twee rekenvragen of 20% (afgerond), tot het aantal
  geschikte rekenfamilies en beschikbare plaatsen. Drie-stapsberekenvragen
  blijven beschikbaar bij beide vraagfilters.
- Een berekenvraag (type `bereken`) heeft drie stappen, elk 1 punt:
  1. de formule opschrijven;
  2. de getallen invullen;
  3. de uitkomst met eenheid.
- De knop "Makkelijker: met tegels" laat de leerling klikken of slepen in plaats van typen. Bij "alleen gesloten" staat de tegelmodus standaard aan.
- **Standaardformules**, op verzoek van JT:
  - massa% = m(deel) : m(totaal) × 100%
  - m(deel) = massa% : 100 × m(totaal)
  - volume% idem
  - ρ = m : V
- Dus níet "massa zeewater" of "massa zout". De leerling bepaalt zelf uit de context wat het deel en wat het totaal is.
- De app rekent een **omgedraaide formule** (m : V = ρ) en **verwisselde factoren** ook goed. Dit was een fout die JT meldde en die is opgelost.

### Feedback na de toets
- JT koos **RTTI** als indeling van het vraagniveau. Het is een vereenvoudigde versie van zijn classificatiesysteem uit ChatGPT; 6 categorieën was te veel voor toetsen van 10 tot 15 vragen.
- **Labels per vraag:**
  - `rtti`: R, T1, T2 of I.
  - `vaard`: kennen, rekenen, bron of uitleggen. Meestal leidt de app dit af.
  - `ftag`: de foutsoort als het antwoord fout is. Bij meerkeuze kan dat per afleider.
- **Foutsoorten:**
  - Algemeen: verwisseling, redenering, aflezen, begrip, onvolledig.
  - Bij berekeningen bepaalt de app ze zelf per stap: formule, invullen, rekenen, eenheid, omrekenen.
  - Per bank:
    - Stoffen en mengsels: deeltjesmodel.
    - Stoffen en deeltjes: lading, soortstof, naamgeving, sig.
- **Regels voor een advies:**
  - Een foutsoort komt in het advies bij minstens 2 fout beantwoorde vragen.
  - Een soort vraag komt in het advies bij minstens 3 vragen, minstens 25 procentpunt onder de rest en onder 70%.
  - Bij bronvragen kijkt de app of dezelfde onderwerpen zonder bron wél goed gaan. Zo ziet hij of het aan het lezen ligt of aan de leerstof.
  - Maximaal 3 adviezen, elk met de knop "Oefen 5 vragen hierover". Die mini-toets telt niet mee in de geschiedenis.
  - Melding "Dit zag je ook bij een vorige toets" (op basis van de laatste 4 pogingen).

### Inhoud
- De vragen zijn grotendeels **eigen vragen**, gemaakt naar de leerdoelen en het niveau van de toetsen die JT aanleverde:
  - Nova NaSk2 3gt H1;
  - Nova SK 3h H1;
  - Vivo biologie H7/H8 leerjaar 2;
  - de open toets "Klas 2vmbo TL stoffen";
  - schooltoetsen voeding;
  - de methode NaSk2 4TL "Stoffen en deeltjes".
- Methodevragen zijn **niet letterlijk** overgenomen.
- **Uitzondering:** de examen-contextvragen "Popcorn" (20, 21, 24, 25) en "Verkleurde medaille" (34–36) zijn op verzoek van JT letterlijk opgenomen. Vraag 23 is herschreven zonder afbeelding; vraag 22 is weggelaten (geen leerstof).
- **Exact nakijken** (16-10-2026): formules en namen worden zonder typfoutmarge nagekeken. Bij formules tellen de hoofdletters (CO goed, Co fout).
  - Reden: met de oude typfoutmarge telden Sn(NO3)3, ijzer(III) en zwaveldioxide als goed.
- In de bank "Stoffen en deeltjes":
  - "Waarom significante cijfers" zit erin met JT's voorbeeld: een maatcilinder van 35 mL, 1000 keer gevuld.
  - Moleculaire stoffen **delen** elektronen; zouten **geven** en **nemen** elektronen. Dit sluit aan bij het Deeltjeslab.

## 4. Wat af is en getest

Alle drie de banken zijn af. Getest met Playwright en Chromium; de scripts staan in `bronnen/toetslab/tests/`.

| Test | Wat hij doet | Uitslag |
|---|---|---|
| `tl1.js` | Statische controle van alle vragen (ids, leerdoelen, velden). Elke bank op elk niveau helemaal goed beantwoord. | 16-10-2026: maximale score overal, geen fouten |
| `tl4.js` | Minstens 2 berekenvragen per toets; deelpunten; 1100 en 390 px zonder horizontaal scrollen | in orde |
| `tl5.js` | Formulecontrole (omgedraaid, verwisseld) en gericht oefenen | in orde |
| `tl6.js` | Feedbackscenario's en adviezen | in orde |
| `tl7.js` | Mobiel | in orde |
| `tl8.js` | Exact nakijken (CO/Co, Sn(NO3)2/Sn(NO3)3, ijzer(II)/(III), I2(s)) en schermafbeeldingen van de figuurvragen | in orde |

- `build.py` toont per bank hoeveel vragen een RTTI-label en een foutsoort hebben.
- Stoffen en deeltjes: R 31, T1 54, T2 15, I 12. Bij 44 van de 46 meerkeuzevragen staat een foutsoort.

## 5. Bekende fouten en zwakke plekken

- **De antwoorden staan in de broncode.** Prima voor oefenen, niet geschikt voor echte toetsen.
- De geschiedenis staat alleen in de browser. Wist de leerling die, of gebruikt hij een ander apparaat, dan is de geschiedenis weg.
- **Open vragen kijkt de leerling zelf na** per scorepunt.
- Exact nakijken is streng. Een kleine typfout in een naam ("distikstofmonooxide") kost het punt. Alternatieve spellingen moeten in `a:[…]` staan.
- **Inconsistentie in ionnamen:** de bank vraagt bij CuCl₂ om koper(II)chloride. Het Deeltjeslab volgt het boek: koperion zonder Romeins cijfer.
- In "Stoffen en deeltjes" staan de atoommassa's afgerond in een tabel bij de vraag (H 1,0, Cl 35,5 enzovoort), niet met Binas-precisie.
- De bank "Stoffen en deeltjes" is nog niet door JT inhoudelijk nagelopen.
- **Oefenlinks bij de leerdoelen:**
  - Ze werken pas als de doel-apps op de site staan, onder meer het Deeltjeslab en het nieuwe Meetlab-onderdeel.
  - Formulelab en Massalab worden zonder onderdeel geopend: hun parameters zijn onbekend.
- De vragen bij de verteringsplaat (o38–o40) gebruiken `../biologie/spijsvertering/spijsvertering-plaat.jpg` van het **Spijsverteringslab** (andere chat). Dat bestand zit niet in `site/`. In de losse versie wordt het ingebouwd uit `bronnen/toetslab/media/`.
- **De losse versie** (artifact) laadt Google Fonts. De siteversie niet.
- De nieuwe bank staat alfabetisch eerst in de lijst. De testscripts zoeken banken nu op id.

## 6. Nog op de lijst / "later"

- **Plek op de startpagina** (`onderdelen.js`) afstemmen. Eerder ging dat via de site-chat.
- **Meer banken toevoegen.** De havo-toetsen 3h H2 tot H6 liggen klaar bij JT.
- Figuurvragen bij biologie hebben eigen plaatjes nodig.
- Meer berekenvragen bij biologie (nu 4, vooral energie).
- De bank "Stoffen en deeltjes" eventueel ook voor havo of andere niveaus.
- De ionnamen tussen bank en Deeltjeslab gelijktrekken.
- Video's van JT bij leerdoelen koppelen, zoals bij het Deeltjeslab "later" afgesproken.

## 7. Bronnen en licenties

**Vragen en teksten**
- Eigen vragen van JT en Claude, naar de leerdoelen van de genoemde methodes (Nova, Vivo, NaSk2 4TL). Geen letterlijke methodevragen.
- **Uitzondering, letterlijke examenteksten:** "Popcorn" en "Verkleurde medaille". Die komen uit centrale examens NaSk2 (CvTE / College voor Toetsen en Examens). Ze zijn alleen voor gebruik in de klas; bronvermelding toevoegen als de site openbaar is.
- **Biologievragen o1–o40:** gemaakt in een andere chat op basis van JT's schooltoetsen. De tabellen (champignons, beschuit, Hendriks, fluoride) komen uit die toetsen.

**Afbeeldingen**
- **Gevarensymbolen** (`banken/_beelden.js`): GHS-pictogrammen zoals in Binas. Dit zijn internationale standaardsymbolen (VN-GHS).
- **Verteringsplaat** (`media/spijsvertering-plaat.jpg`): uit het Spijsverteringslab (andere chat). Zie de overdracht van die app voor de bron.
- **Tekeningen in "Stoffen en deeltjes"**: zelf gemaakt in SVG, in het bankbestand. Het gaat om het atoom, het schillenmodel, Na → Cl, H₂O met gedeelde elektronenparen en een klein periodiek systeem.
- Overige figuren (deeltjesmodel, temperatuur-tijddiagram): zelf getekend in `engine.js`.

**Lettertypen**
- Via `gedeeld/oefenlab.css` (SIL Open Font License).

## 8. Tegel voor de startpagina

```js
{ vak:"algemeen" /* of per vak een tegel; plek nog afstemmen */, onderwerp:"toetsen", titel:"Toetslab", soort:"Toets",
  tekst:"Oefentoetsen per onderwerp. Kies je vak, leerjaar en niveau, maak de toets en krijg tips over wat je nog kunt oefenen.",
  bestand:"toetslab/toetslab.html" },
```

De velden `vak` en `soort` zijn een voorstel. Het Toetslab dekt meerdere vakken; het hoofdmenu van de site heeft er misschien nog geen plek voor.

## 9. Opnieuw bouwen en een bank toevoegen

Zie `bronnen/toetslab/BOUWEN.md` en `bronnen/toetslab/src/banken/LEESMIJ.txt`. Daarin staat het formaat van een bank, met alle vraagsoorten en labels.
