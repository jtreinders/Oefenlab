# Vragenbanken vakinhoudelijk nakijken (#2088)

Twee hulpmiddelen. Het zijn geen tests: ze helpen bij het lezen.

```sh
node bronnen/toetslab/nakijken/dump.cjs bronnen/toetslab/src/banken/<bank>.vragen.js
node bronnen/toetslab/nakijken/tolerantie.cjs bronnen/toetslab/src/banken/*.vragen.js
```

## Waar je per vraag op let
- Klopt het antwoord? Reken rekenvragen na.
- Is er precies één goed antwoord?
- Kloppen eenheid en significantie? Het netjes afgeronde antwoord moet binnen de marge `tol` vallen.
  `tol` is een vast getal in de eenheid van het antwoord, geen percentage. Zonder `tol` is de marge 2%.
- Past de uitleg bij het antwoord, met dezelfde getallen?
- Is de vraag op papier te begrijpen, zonder het lab of het scherm?

## Stand
| vak | stand | PR |
|---|---|---|
| natuurkunde (22 vaste banken, 668 vragen) | nagekeken 24-12-2026 | #2272; twijfelpunten in #2273 |
| scheikunde (37 vaste banken, 1414 vragen) | nagekeken 27-12-2026 | #2526; twijfelpunten uit #2525 verwerkt 27-12-2026 |
| wiskunde (26 vaste banken) | nagekeken 28-12-2026 | #2684 |
| biologie (27 vaste banken) | nagekeken 28-12-2026 | #2686 |
| aardrijkskunde (20 vaste banken) | nagekeken 28-12-2026 | #2687 |
| techniek (10 vaste banken van vóór #2671) | nagekeken 28-12-2026 | #2688 |
| Nederlands (9 vaste banken) | nagekeken 28-12-2026 | #2689 |
| Duits (2 vaste banken) | nagekeken 28-12-2026 | #2690 |
| Frans (3 vaste banken) | nagekeken 28-12-2026 | #2691 |
| hoger onderwijs (7 vaste banken) | nagekeken 28-12-2026 | #2692 |
| maatschappijleer (2 vaste banken) | nagekeken 28-12-2026 | #2692 |
| Engels (1 vaste bank) | nagekeken 28-12-2026, geen fouten | #2692 |
| natuurkunde, 3 banken van na #2272 (Drijven en vloeistofdruk, Energie en vermogen, Warmte) | nagekeken 28-12-2026, geen fouten | #2692 |
| de 30 techniekbanken uit #2671 | nagekeken 29-12-2026 | zie *Wat bij de 30 nieuwe techniekbanken is hersteld* |
| de 47 banken voor labs zonder oefentoets (geschiedenis, aardrijkskunde, biologie, natuurkunde, techniek, rekenen, talen, sport, koken, vaarbewijs) | bij het maken gelezen en nagerekend 1-1-2027; niet per vraag met een bron vergeleken | PR bij deze regel |

De banken met een generator (Krachten, Vergelijkingen, Vlakke figuren, Stoffenlab, Scheidingslab) hebben
eigen modeltests in `bronnen/toetslab/tests/`. Die zijn niet vraag voor vraag gelezen.

## Wat bij natuurkunde is hersteld
- **Te krappe marge** (het antwoord uit de eigen uitleg werd fout gerekend): Energiebanden eb02, eb08, eb15,
  eb16; Impuls ib16; Natuurwetten nw15; Relativiteit rl12; Krachten vwo 3 kv04, kv26, kv52.
- **Vakinhoud:** Relativiteit rl12 noemde 2,2 μs de halveringstijd van het muon; dat is de gemiddelde
  levensduur. Spectrum sp12: de uitkomst is 658 nm, niet 657 nm.
- **Eenduidig:** Gravitatie gr26 (baansnelheid in plaats van snelheid).
- **Op papier te begrijpen:** Geluid ge11 en ge27, Quantummechanica qm02, Starten met NaSk o2.

## Wat bij scheikunde is hersteld
- **Te krappe marge** (het netjes afgeronde antwoord werd fout gerekend): Amfolyten af07; Buffers bf03;
  Chemisch rekenen (havo/vwo) crv06; Chemisch evenwicht ev16, ev20; Elektrochemie ec18, ec19;
  Broeikaseffect br18; Stoffen en mengsels r6b.
- **Vakinhoud:** Stoffen en mengsels t6 noemde paraffine een zuivere stof met een stolpunt, terwijl ka2 in
  dezelfde bank paraffine (terecht) een mengsel met een smelttraject noemt; t6 gaat nu over stearinezuur.
  Verbrandingen vb2: de uitleg telde 78% + 21% + 1% + 0,04% op (#1974).
- **Besluiten van JT uit de audit Vakinhoud (#2269) doorgevoerd in de banken:** koper is halfedel (Metalen me05
  en leerdoel, Zuren en basen et2); de telvraag over zeven reactieverschijnselen is geschrapt (Ontleden on06,
  leerdoel en on05); elektronegativiteit volgens Binas (Bindingen bi24, bi25, bi38); Kz van azijnzuur
  1,7 × 10⁻⁵ (Zuren en basen havo/vwo zbv12, zbv20, zbv26); oudere namen zijn geen afleider meer
  (Organische naamgeving ng10, ng16, ng18).
- **Op papier te begrijpen:** Chemisch rekenen (havo/vwo) crv22, Chemisch evenwicht ev16 en Zouten (havo/vwo)
  zv11 verwezen naar "de vorige vraag", maar staan niet in een groep; de gegevens staan nu in de vraag zelf.
  Zouten (havo/vwo) zv04: M(H₂O) toegevoegd. Massa en chemisch rekenen (u-eenheid, aandeel-binasprecisie,
  zout-naam-bij-formule) en Reacties en reactievergelijkingen (controle-zilveroxide, fotosynthese-koolstofbron)
  noemden het lab bij naam.
- **Niet gelezen:** de zeven banken met `vak:'hoger-onderwijs'` (onder meer Additie) horen bij "de rest".

## Wat bij wiskunde is hersteld
De meeste wiskundebanken komen uit een generator (`bronnen/toetslab/wiskunde/`, `bronnen/toetslab/rekenen/`).
Herstel fouten dáár, niet in de bank.
- **Fout antwoord of fout gegeven:** Kans kan3-3 (14,25% werd 14,2 in plaats van 14,3); Eenheden een5-3 en
  een5-5 (0,0000091 stond er als 0,000009); Procenten pro7-4 (−6,25%); Lijnen lij10 (een boom met een
  negatieve lengte); Procenten pro14 (de tweede staaf was niet twee keer zo hoog).
- **Twee goede antwoorden:** Herleiden her8 (3√8 is ook √72); Parabolen par8-4; Vergelijkingen met complexe
  oplossingen com3 ("twee complexe oplossingen" klopt strikt genomen ook bij reële oplossingen).
- **Niet te beantwoorden zonder beeld of gegeven:** Gelijkvormigheid gel2, gel3 en gel7 t/m gel10; Kans kan9
  (het aantal kleuren ontbrak).
- **Haakjes en mintekens** bij kwadraten van negatieve getallen en bij delen in poolvorm.
- **Uitleg en foutmeldingen** die niet bij het antwoord pasten: Eenheden een6 t/m een8 (van klein naar groot
  deel je), Imaginaire getallen ima1, Complexe getallen com1, Vergelijkingen met complexe oplossingen com8.
- **Schrijfwijze:** = alleen als het precies uitkomt, anders ≈ met het gevraagde aantal decimalen; bedragen met
  centen; grote getallen met spaties; btw alleen 9% en 21%.

## Wat bij biologie is hersteld
- **Vakinhoud:** Ademhaling en verbranding v10 (een kaars gaat uit bij te weinig zuurstof, niet bij geen zuurstof);
  Bloedgroepen bg20 (de moeder maakt anti-D, niet het kind); Eiwitten in de cel eic13 (cholesterol is een vetachtige
  stof, geen vet); Voortplanting vpa71 (afmeting met "ongeveer").
- **Afronding:** Hart en bloeddruk hbd14, Haarvaten hv23 en Nieren ni22 keurden een goed afgerond antwoord af.
- **Op papier te begrijpen:** Ecosystemen ec16, ec25, ec26 en ec27 steunden op het lab of op een andere vraag;
  Voeding en vertering g5 vroeg om te klikken; Ademhaling en verbranding f3 verwees naar "je boek".

## Wat bij aardrijkskunde is hersteld
- **Vakinhoud:** Weer en klimaat wk06 en wk08 (achter een berg is er minder waterdamp, niet "bijna geen"); De stad
  ds05 en Wereldsteden in de VS us17 (de uitleg zei meer dan je uit de gegevens kunt halen).
- **Op papier te begrijpen:** Weer en klimaat wk17 verwees naar het Weerlab.
- **Punten:** Zuid-Amerika za14 gaf 3 punten voor twee koppels; dat zijn er nu 2.

## Wat bij techniek is hersteld
Alle rekenvragen kloppen.
- **Op papier te begrijpen:** Hydrauliek hy14, Warmtepomp wp11 en wp15 en PLC pl18 begonnen met "dezelfde krik",
  "hetzelfde toestel" of "dezelfde regel", terwijl de vorige vraag er niet altijd bij staat.
- **Vraagtekst:** Lassen ls16 vroeg "hoeveel meer", maar het antwoord is "hoeveel keer zo veel".

## Wat bij de 30 nieuwe techniekbanken is hersteld
Alle 906 vragen zijn gelezen en de rekenvragen nagerekend. Een steekproef van feiten en getallen is naast een bron gelegd;
de rest is alleen op vakkennis beoordeeld.
- **Dubbele antwoorden:** in aa30, la04, pn20, pn29, po24, rt05, rt30 en th06 stond twee keer bijna hetzelfde foute antwoord.
- **Twee goede antwoorden:** bs15 had "NIET A EN B", wat je ook als het goede antwoord kunt lezen; er staan nu haakjes.
- **Vakinhoud:** la18 (304L is roestvast staal met weinig koolstof, geen laag-koolstofstaal), pt26 (kristallen groeien in
  een oververzadigde stroop), ih15 (legionella groeit volgens het RIVM tussen 20 en 50 °C) en pn30 (rendement van
  perslucht volgens RVO ongeveer 5%).
- **Vraagtekst:** de14, fa12 en rt21.

## Wat bij Nederlands is hersteld
- **Vakinhoud:** Spelling ns09 noemde lachen een zwak werkwoord, maar het is gemengd (lachte, gelachen); de vraag gaat
  nu over maken. Grammatica gn42: het onderwerp staat meestal naast de persoonsvorm, niet altijd.
- **Twee goede antwoorden:** Spelling nf8 noemde "weg kunnen geven" fout; het is alleen minder prettig om te lezen.
- **Op papier te begrijpen:** Grammatica gn35 verwees naar het lab; de uitleg bij gn04 was niet te volgen.
- "Typ" in een vraag wordt op het papieren blad vanzelf "Noteer" (`word.js`).

## Wat bij Duits is hersteld
- **Twee goede antwoorden:** Grammatica dg37, dg38, dg41 en dg42 vroegen om "het lidwoord" zonder te zeggen welk; ook
  einem of eine paste. Er staat nu "(de)" bij.
- **Uitleg:** dg14 (musst krijgt alleen -t) en dg27 (die geldt voor het onderwerp, niet voor elke naamval).
- **Vraagtekst:** bij dg65 t/m dg67 staat keine nu ook als keuze genoemd.

## Wat bij Frans is hersteld
- **Vakinhoud:** Onderbouw fr26 en fr27: voor een bijvoeglijk naamwoord vóór het zelfstandig naamwoord wordt des
  meestal de; de zinnen gebruiken nu les.
- **Twee goede antwoorden:** Bovenbouw fb17: "le téléphone sonne" kon ook; de zin staat nu duidelijk in het verleden.

## Wat bij hoger onderwijs is hersteld
Alle rekenvragen en antwoorden kloppen. Alleen Additie ad17 verwees naar "het lab".

## Wat bij maatschappijleer is hersteld
Politiek en democratie pd42: de uitleg noemde elke bestuurslaag gekozen, maar een dijkgraaf wordt benoemd.
