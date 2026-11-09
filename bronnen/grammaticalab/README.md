# Grammaticalab — bron en bouw

De app staat in `site/nederlands/grammaticalab/`:

| Bestand | Wat |
|---|---|
| `index.html`, `grammaticalab.css` | pagina en lab-eigen opmaak (verder `gedeeld/lab.css`) |
| `app.mjs` | bediening: Oefenen, Vrij proberen, Uitleg, voortgang, meldingen |
| `uitleg.mjs` | vakinhoud: onderwerpen, stappenplannen, eigen voorbeeldzinnen, stap-voor-stap-teksten |
| `zinnen-1F.js`, `zinnen-2F.js`, `zinnen-3F.js` | de zinnenbank, **gebouwd**; niet met de hand aanpassen |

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
De eerste versies (generator, kwaliteitslagen, audit fase 8) staan op de branches van PR #420–#423.
Die code is niet meegenomen: de app gebruikt nu alleen het nagekeken corpus.
