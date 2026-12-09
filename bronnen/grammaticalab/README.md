# Grammaticalab — bron en bouw

De app staat in `site/nederlands/grammaticalab/`:

| Bestand | Wat |
|---|---|
| `index.html`, `grammaticalab.css` | pagina en lab-eigen opmaak (verder `gedeeld/lab.css`) |
| `app.js` | bediening: Oefenen, Vrij proberen, Uitleg, voortgang, meldingen |
| `uitleg.js` | vakinhoud: onderwerpen, stappenplannen, eigen voorbeeldzinnen, stap-voor-stap-teksten |
| `uitleg-niveaus.js` | uitleg per onderwerp en niveau (1F/2F/3F): twee voorbeelden met markering, veelgemaakte fouten, controlevraag. **Met de hand onderhouden**; de tests bewaken dat alle cellen (11 onderwerpen × 3 niveaus) compleet zijn |
| `zinnen-1F.js`, `zinnen-2F.js`, `zinnen-3F.js` | de zinnenbank, **gebouwd**; niet met de hand aanpassen |

## Kleine labs per onderwerp (deellabs)

Naast het hele lab (`index.html`) is er per onderwerp een kleine pagina: `zelfstandig-naamwoord.html`,
`lidwoord.html`, `bijvoeglijk-naamwoord.html`, `voornaamwoord.html`, `werkwoord.html`, `voorzetsel.html`, `persoonsvorm.html`,
`werkwoordelijk-gezegde.html`, `onderwerp.html`, `lijdend-voorwerp.html`, `meewerkend-voorwerp.html`, `telwoord.html` en `voegwoord.html`.
Het is dezelfde app met `<body data-onderwerp="…">`: het onderwerp staat vast en de keuzelijst is weg.

```sh
python3 bronnen/grammaticalab/bouw/bouw_deellabs.py           # bouwt de deellabs uit index.html
python3 bronnen/grammaticalab/bouw/bouw_deellabs.py --check
```

- Verander je `index.html`, bouw dan de deellabs opnieuw. Pas de deellabs niet met de hand aan.
- Opslag: het hele lab gebruikt `grammaticalab-staat`, een deellab `grammaticalab-staat-<id>`.
  De voortgang (gehaald, beste score) wordt bij het openen samengevoegd, in beide richtingen.
- Elk deellab heeft een eigen tegel (onderwerp *Woordsoorten* of *Zinsdelen*) en kaartplaatje `img/grammatica-<naam>.jpg`.
- Onder elk lab staat *Meer grammatica: leerjaar 2*: links naar de losse taallabs in `nederlands/spelling/` (soorten werkwoorden, naamwoordelijk gezegde, samengestelde zin, zinsdeelzinnen enzovoort). De lijst staat in `LEERJAAR2` in `bouw_deellabs.py`; het blok in `index.html` moet daar precies mee overeenkomen (`--check` controleert dat).

## Zinnenbank bouwen

```sh
python3 bronnen/grammaticalab/bouw/kandidaten.py      # corpus -> kandidaten.json.gz (strenge filters)
python3 bronnen/grammaticalab/bouw/bouw_bank.py       # kandidaten + oordeel -> site/.../zinnen-*.js
python3 bronnen/grammaticalab/bouw/bouw_bank.py --check
node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs
```

1. **Corpus** (`corpus/`, zie LEESMIJ daar): Tatoeba en UD-treebanks met een automatische ontleding.
   JT heeft alle zinnen op logica goedgekeurd (kolom `beoordeling`). De ontleding was niet gecontroleerd.
2. **Filters** (`bouw/kandidaten.py`): alleen enkelvoudige zinnen; per onderwerp wordt een zin
   weggelaten als de ontleding foutgevoelig is (er-zinnen, te + werkwoord, koppelwerkwoorden,
   vaste uitdrukkingen, omzettingen als *de kamer uit*, voorzetsels in onderwerp of lijdend voorwerp,
   tijdsbepalingen, rangtelwoorden en graadwoorden als bijvoeglijk naamwoord, een verborgen bijzin
   of tweede hoofdzin, enzovoort).
   Ook een inhoudsfilter (geweld, ziekte, politiek, religie, alcohol, relaties, scheldwoorden).
   Eigen niveau-indeling: 1F kort en eenvoudig, 2F vragen/inversie/meer werkwoorden, 3F lang.
3. **Nagekeken** (`bouw/review/`): Claude heeft (stand 9-11-2026) 2.160 zinnen met hun ontleding gelezen, in drie rondes
   (`review/*.txt`) en per zin een oordeel gegeven in `review/oordeel.txt`
   (`x` = weg, `-lv` = alleen dat onderwerp weg). Ruim 1.500 zinnen bleven over. Alleen deze komen in Oefenen. Nieuwe rondes maak je met `nieuwe_ronde.py`.
   **Eigennamen** zijn zelfstandige naamwoorden van het subtype *eigennaam* (besluit JT, issue #457). Codes in `p`:
   `e` = eigennaam, `z` = soortnaam; de zn-vraag telt beide mee en de uitleg noemt het subtype
   (*Emma: eigennaam (zelfstandig naamwoord)*, *fiets: soortnaam*). Een hoofdletter alleen is geen bewijs:
   bij twijfel (`naam_soort()` geeft `twijfel`) vervalt de zin voor zn, lw en bn. Op 1F krijgt 1 op 7 zinnen met een naam de zn-vraag.
4. **Vrij proberen** krijgt daarnaast per niveau ruim 3.500 zinnen die de filters doorkomen maar niet
   één voor één zijn gelezen (veld `n` ontbreekt). In steekproeven zat daarin ongeveer 1 fout op 15 à 20.
   De app toont het label *nog niet nagekeken* en een meldknop.

Een onderwerp kan alleen als de stappen ervoor ook kloppen: lijdend voorwerp vraagt eerst gezegde en
onderwerp (`afhankelijk()` in `bouw_bank.py`).

### Meer zinnen nakijken
Kies nieuwe zinnen (bijvoorbeeld met de functie `regel()` uit `kies_review.py`), voeg ze toe aan
`review/index.json` met een eigen sleutel, zet het oordeel in `review/oordeel.txt` en bouw opnieuw.
Meldingen van leerlingen (export in *Voor de docent*) kun je zo ook verwerken: zoek de zin op en zet
er `x` bij.

## Geschiedenis
De eerste versies (generator, kwaliteitslagen, audit fase 8) stonden op de branches van PR #420–#423. Die zijn samengevoegd op
de huidige app (zie `docs/KWALITEITSAUDIT-INTEGRATIE.md`):

- **Overgenomen uit #420:** de uitleg per niveau (`uitleg-niveaus.js`), aangepast aan de eigennaam-regel en aan de bediening van
  deze app.
- **Overgenomen uit #421:** het zinnencorpus als losse map `corpus/data/` (niet-beoordeeld, niet gekoppeld aan de app).
- **Overgenomen uit #423:** de bevindingen van de audit, opnieuw gecontroleerd op de huidige app.
- **Niet overgenomen:** de generator-engine, de lexicons, de 10.000 historische oefenrecords en de 100 voorlopig
  goedgekeurde zinnen. Ze passen niet bij de bank van deze app (die uit het nagekeken corpus komt). Ze blijven te vinden via de
  tag `archief/grammaticalab-engine-420`.

## Werkwoord en voorzetsel (december 2026)

De woordsoorten **werkwoord** (`ww`, code `w`) en **voorzetsel** (`vz`, code `p`) zijn later toegevoegd. De oudere nakijkrondes
keken ze niet na. Daarom geldt in `bouw_bank.py`:

- Een zin krijgt `ww` of `vz` alleen als hij door strenge regels komt (`ww_ok`, `vz_ok`): geen zelfstandig gebruikt werkwoord
  (*het zwemmen*), geen deelwoord als bijvoeglijk naamwoord, geen scheidbaar werkwoord (*belt … op*), geen *te*, geen
  *er/daar/hier/waar … voorzetsel* en geen voorzetsel zonder woordgroep erachter.
- Een **nagekeken** zin krijgt `ww` of `vz` alleen als hij in `review/ww-vz.txt` is goedgekeurd (Claude, 7-12-2026: 45 per niveau
  per woordsoort). Ongeziene zinnen in Vrij proberen krijgen ze als ze door de regels komen.

## Telwoord en voegwoord (december 2026, leerjaar 2)

De woordsoorten **telwoord** (`tw`, code `t`) en **voegwoord** (`vg`, code `c`) werken zoals werkwoord en voorzetsel:

- Strenge regels in `bouw_bank.py` (`tw_ok`, `vg_ok`). Telwoord: getallen, rangtelwoorden (*eerste, tweede* …; in het corpus
  gelabeld als bijvoeglijk naamwoord, hier code `t`) en onbepaalde hoofdtelwoorden (*veel, weinig, enkele, de meeste*) alleen
  met een zelfstandig naamwoord erachter. *Een*, *meer*, *minder* en *genoeg* gaan niet mee (lidwoord of bijwoord?).
  Voegwoord: alleen *en, of, maar, noch, zowel, dan*. Het corpus heeft alleen enkelvoudige zinnen, dus onderschikkende
  voegwoorden (*omdat, als, dat*) zitten er niet in; dat staat in de uitleg.
- Eigen nakijkronde: `review/tw-vg.txt` (Claude, 9-12-2026, 50 kandidaten per niveau per woordsoort, 16 afgekeurd).
  Deze zinnen tellen alleen voor tw of vg als nagekeken (`alleen_extra` in `compact`).
- Omdat telwoorden en voegwoorden weinig voorkomen, vult de bouw Vrij proberen aan tot minstens `MIN_EXTRA` zinnen per niveau.
