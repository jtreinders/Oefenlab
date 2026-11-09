# Zinnencorpus Grammaticalab

*9 november 2026. Gemaakt door Claude voor JT. Nog niet door een docent beoordeeld.*

Een verzameling echte Nederlandse zinnen voor het Grammaticalab. Bij elke zin staat al de woordsoort van elk woord en de
ontleding van de hoofdzin (onderwerp, persoonsvorm, gezegde, lijdend en meewerkend voorwerp). De zinnen zijn **kandidaten**:
een docent keurt ze goed voordat leerlingen ze zien. Deze map komt niet online (alleen `site/` komt online).

**Niet in deze map:** de 328 zinnen uit de aangeleverde lesmethode (*Grammatica theorie* en *Grammatica opdrachten*) en de
werkbestanden daarvan. Die blijven buiten de repository tot de rechten bij de uitgever zijn nagegaan.

## Mappen

| Map | Wat |
|---|---|
| `data/` | De zinnen. Csv om te beoordelen in Excel, JSONL voor scripts. |
| `scripts/` | Controleren en opnieuw opbouwen. |
| `LEESMIJ.md` | Dit bestand. |
| `LICENTIES.md` | Licenties en naamsvermelding. Lees dit vóór er iets online komt. |

### `data/`

| Bestand | Zinnen | Wat | Betrouwbaarheid zinsdelen |
|---|---|---|---|
| `treebanks-aanbevolen.csv` | 1832 | Uit de treebanks Alpino en Lassy Small, het beste deel. Bovenaan 322 voorbeeldzinnen uit de **e-ANS** (Algemene Nederlandse Spraakkunst). | Hoog (ongeveer 1 fout op 40) |
| `treebanks-overig.csv` | 4463 | Treebanks, de rest: langer, moeilijke woorden of minder zeker. | Wisselend |
| `tatoeba-aanbevolen.csv` | 68.165 | Tatoeba: korte, alledaagse zinnen. Twee taalmodellen zijn het eens over de ontleding. | Matig (ongeveer 1 fout op 10) |
| `meewerkend-voorwerp.csv` | 1023 | Alle zinnen mét een meewerkend voorwerp, uit alle sets. Apart, omdat ze schaars zijn. | Zie de set per zin |
| `treebanks.jsonl` | 6295 | Alle treebankzinnen, één record per regel. | |
| `tatoeba.jsonl.gz` | 146.534 | Alle Tatoeba-zinnen, ook de 78.369 minder zekere (*tatoeba-overig*), ingepakt. | |

De csv-bestanden: puntkomma, UTF-8. De kolommen **beoordeling** en **opmerking_docent** zijn leeg.
Vul in: `goed`, `aanpassen` of `afwijzen`.

**Advies voor het beoordelen:** begin met de e-ANS-zinnen bovenaan `treebanks-aanbevolen.csv`, dan `meewerkend-voorwerp.csv`.
Tatoeba is te groot om helemaal te beoordelen: kies per onderwerp en niveau een steekproef (bijvoorbeeld 50 zinnen).

### Per onderwerp (aantal zinnen dat geschikt lijkt)

| Onderwerp | Treebanks aanbevolen | Tatoeba aanbevolen |
|---|---|---|
| Werkwoordelijk gezegde (`wg`), onderwerp en gezegde (`og`), persoonsvorm (`pv`) | 1832 | 68.165 |
| Lijdend voorwerp (`lv`) | 1741 (645 met LV) | 57.219 (29.245 met LV) |
| Zinnen mét meewerkend voorwerp | 33 | 835 |
| Zelfstandig naamwoord (`zn`) | 1654 | 48.365 |
| Lidwoord (`lw`) | 1134 | 21.357 |
| Bijvoeglijk naamwoord (`bn`) | 604 | 10.155 |
| Voornaamwoord (`vn`) | 1239 | 57.057 |

"Geschikt voor lv/mv" betekent: de analyse is zeker genoeg. Het voorwerp kan ook afwezig zijn (lege selectie, vanaf 2F).
Niveau (1F/2F/3F) is een indicatie, geen officiële schaal: 1F = één zin, hoogstens 7 woorden, gewone volgorde, niet passief;
2F = één zin tot 12 woorden; 3F = langer of samengesteld.

## Herkomst

1. **Treebanks** (Universal Dependencies, Nederlands): zinnen die taalkundigen met de hand hebben ontleed.
   - **Alpino Treebank**: krantentekst, quizvragen en voorbeeldzinnen uit de e-ANS.
   - **Lassy Small**: zinnen uit Wikipedia.
   Van bijna 31.000 zinnen bleven er 6295 over. Een script zet de ontleding om naar de schoolgrammatica.
2. **Tatoeba**: 201.505 Nederlandse zinnen van vrijwilligers; 146.534 bleven over. Tatoeba heeft geen ontleding. Twee taalmodellen
   (spaCy `nl_core_news_md` en `nl_core_news_lg`) ontleden elke zin; een zinsdeel telt alleen als beide hetzelfde vinden.
   Daarna houden regels bekende fouten tegen.

**Filters:** 3 tot 16 woorden; hoofdletter aan het begin en . ? of ! aan het eind; geen cijfers, haakjes, aanhalingstekens of
afkortingen; geen woorden over geweld, dood, misdaad, seks, drugs, alcohol, ziekte, liefde en relaties, scheldwoorden en
vergelijkbare thema's. Dit filter is ruim: het gooit ook onschuldige zinnen weg.

## Betrouwbaarheid

- **Treebanks:** steekproef van 40 aanbevolen zinnen: 5 fouten, vooral werkwoordelijke uitdrukkingen (*in gebruik nemen*,
  *deel uitmaken van*). Regels sluiten er nu 4 van de 5 uit.
- **Tatoeba:** steekproef van 40 aanbevolen zinnen: 3 à 4 fouten. Een meewerkend voorwerp telt alleen als er ook een lijdend
  voorwerp is, het geen wederkerend voornaamwoord is en het geen bezittelijk *je/jullie* kan zijn. Steekproef van 25 zinnen
  met een meewerkend voorwerp: daarna nog 1 à 2 twijfelgevallen. Een enkele zin klinkt niet natuurlijk; zo'n 10.000 gaan over "Tom".
- **Bekende zwakke plekken** (per zin in *aandachtspunten*): werkwoordelijke uitdrukkingen; meewerkend voorwerp met *aan/voor*;
  bijwoordelijk gebruikt bijvoeglijk naamwoord (`bn?`); *veel/meer/weinig* zijn onbepaalde hoofdtelwoorden;
  in samengestelde zinnen geldt de ontleding alleen voor de hoofdzin.

## Voor Codex

**Werk in batches.** Laad nooit alle zinnen tegelijk in je context. Lees eerst dit bestand en de structuur, en verwerk de
data daarna met een script dat de JSONL regel voor regel leest.

- Eén record per regel. Velden: `id`, `set`, `bron`, `herkomst`, `licentie`, `zin`, `aantal_woorden`, `niveau_indicatie`,
  `tokens[]` (`i`, `tekst`, `woordsoort`, `subtype`), `analyse_hoofdzin` (lijsten token-id's: `onderwerp`, `persoonsvorm`,
  `werkwoordelijk_gezegde`, `werkwoordelijk_deel`, `naamwoordelijk_deel`, `lijdend_voorwerp`, `meewerkend_voorwerp`;
  `[]` = afwezig, `null` = niet bepaald), `geschikt_voor[]`, `aandachtspunten[]`, `annotatie`, `beoordeling` (null).
  Tatoeba heeft ook `tatoeba` (`id`, `bijdrager`, `toegevoegd`).
- `set`: `open-aanbevolen`, `open-overig` (treebanks), `tatoeba-aanbevolen`, `tatoeba-overig`.
- Token-id's zijn 1, 2, 3 … binnen de zin; leestekens zijn eigen tokens. Naar het tokenmodel van het lab (`s…-0`): `i − 1`.
- Woordsoortcodes: `zn lw bn vn ww bw vz vw tw tsw lt`, plus `bn?` (twijfel). Voornaamwoorden hebben een subtype: persoonlijk,
  bezittelijk, wederkerend, wederkerig, aanwijzend, betrekkelijk, vragend, onbepaald.
- **Gebruik in het lab alleen zinnen met `beoordeling == "goed"` én het onderwerp in `geschikt_voor`.** Lees de beoordeling uit de
  csv terug op `id` (een hash van de zin; verandert niet).
- Neem de naamsvermelding uit `LICENTIES.md` op in *Voor de docent*.

## Scripts

```sh
python3 bronnen/grammaticalab/corpus/scripts/controleer_corpus.py   # snelle controle, ongeveer 3 seconden
```
`controleer_corpus.py` leest de JSONL regel voor regel en controleert velden, sets, licenties, unieke id's, token-verwijzingen
en of elke csv-regel bij een record hoort.

Opnieuw opbouwen (`ontleed.py`, `bouw.py`, `tatoeba.py`, `exporteer.py`): nodig zijn `spacy`, `wordfreq`, de spaCy-modellen
`nl_core_news_md` en `nl_core_news_lg`, de UD-repositories `UD_Dutch-Alpino` en `UD_Dutch-LassySmall` en de Tatoeba-bestanden
`nld_sentences.tsv`, `nld_sentences_detailed.tsv` en `nld_sentences_CC0.tsv`. De paden in de scripts wijzen naar de werkmap van
Claude (`/home/claude/...`); pas ze aan. `bouw.py` verwerkt ook de boekzinnen; die invoerbestanden staan bewust niet in de repository.
