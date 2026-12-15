## Gebruik in het Grammaticalab — stand 9 november 2026

- JT heeft de zinnen op **logica** gekeurd (kolom `beoordeling` = `goed`). De **ontleding** heeft JT niet bekeken.
- De ontleding is daarna apart gecontroleerd: strenge filters in `../bouw/kandidaten.py` en een
  zin-voor-zin-controle door Claude (`../bouw/review/oordeel.txt`). Zie `../README.md`.
- Alleen zinnen die door die controle komen, gaan naar de website. Zinnen uit `1-zinnen-uit-bron.csv`
  (lesmethode) gaan nooit mee; de test controleert dat.
- **Aanpassing 14-12-2026 (audit, besluit JT):** acht Tatoeba-zinnen met *klaarkomen* in seksuele betekenis zijn uit het
  corpus gehaald (ook uit `data/`); `../bouw/kandidaten.py` filtert zulke zinnen voortaan (`KLAARKOMEN`). In treebankzinnen
  zijn weggevallen trema's hersteld (*presidentiële, financiële, Israëlische, Italië, drieën*). De aantallen hieronder zijn
  van vóór deze aanpassing.
- De e-ANS-voorbeeldzinnen worden niet gebruikt: ze zijn vaak bedoeld als grammaticavoorbeeld en klinken onnatuurlijk.

---

# Zinnencorpus Grammaticalab

*Versie 2, 9 november 2026 (met Tatoeba). Gemaakt door Claude voor JT. Nog niet door een docent beoordeeld.*

Dit is een verzameling echte Nederlandse zinnen voor het Grammaticalab. Bij elke zin staat al een ontleding van de hoofdzin
(onderwerp, persoonsvorm, gezegde, lijdend en meewerkend voorwerp) en de woordsoort van elk woord.
De zinnen zijn **kandidaten**: een docent keurt ze goed voordat leerlingen ze zien.

Hoort in de repository in `bronnen/grammaticalab/corpus/`. **Niet in `site/`**: de zinnen uit het lesmateriaal zijn
niet vrij te publiceren, en nog niets is goedgekeurd.

## Wat zit erin

| Bestand | Zinnen | Wat | Betrouwbaarheid zinsdelen |
|---|---|---|---|
| `1-zinnen-uit-bron.csv` | 328 | Alle bruikbare voorbeeld- en opdrachtzinnen uit *Grammatica theorie* en *Grammatica opdrachten*. | Met de hand ontleed |
| `2-zinnen-open-aanbevolen.csv` | 1832 | Treebanks (zie onder), het beste deel. Bovenaan 322 voorbeeldzinnen uit de **e-ANS**, de officiële grammatica van het Nederlands. | Hoog (ongeveer 1 fout op 40) |
| `3-zinnen-open-overig.csv` | 4463 | Treebanks, de rest: langer, moeilijke woorden of minder zeker. | Wisselend |
| `4-zinnen-tatoeba-aanbevolen.csv` | 68.165 | Tatoeba: korte, alledaagse zinnen. Twee taalmodellen zijn het eens over de ontleding. | Matig (ongeveer 1 fout op 10) |
| `5-meewerkend-voorwerp-alle-bronnen.csv` | 1038 | Alle zinnen mét een meewerkend voorwerp, uit alle bronnen. Apart, omdat ze schaars zijn. | Zie de bron per zin |
| `zinnen.json` | 6623 | Bron + treebanks, met token-id's per woord (voor Codex). | |
| `zinnen-tatoeba.json.gz` | 146.534 | Alle Tatoeba-zinnen, ook de 78.369 minder zekere (*tatoeba-overig*), ingepakt. | |
| `werkbestanden/` | | Scripts en de handmatige ontleding, zodat alles opnieuw te maken is. | |

De csv-bestanden openen in Excel (puntkomma, UTF-8). De kolommen **beoordeling** en **opmerking_docent** zijn leeg.
Vul in: `goed`, `aanpassen` of `afwijzen`.

**Advies voor het beoordelen:** begin met `1-`, dan de e-ANS-zinnen bovenaan `2-`, dan `5-`. Tatoeba is te groot om helemaal
te beoordelen. Kies daaruit per onderwerp en niveau een steekproef (bijvoorbeeld 50 zinnen per cel), of laat de generator alleen
Tatoeba-zinnen tonen die een docent heeft goedgekeurd.

### Per onderwerp (aantal zinnen dat geschikt lijkt)

| Onderwerp | Bron | Treebanks aanbevolen | Tatoeba aanbevolen |
|---|---|---|---|
| Werkwoordelijk gezegde (`wg`) | 244 | 1832 | 68.165 |
| Onderwerp en gezegde (`og`) | 244 | 1832 | 68.165 |
| Persoonsvorm (`pv`) | 316 | 1832 | 68.165 |
| Lijdend voorwerp (`lv`) | 179 (116 met LV) | 1741 (645 met LV) | 57.219 (29.245 met LV) |
| Meewerkend voorwerp: zinnen mét MV | 15 | 33 | 835 |
| Zelfstandig naamwoord (`zn`) | 277 | 1654 | 48.365 |
| Lidwoord (`lw`) | 192 | 1134 | 21.357 |
| Bijvoeglijk naamwoord (`bn`) | 107 | 604 | 10.155 |
| Voornaamwoord (`vn`) | 229 | 1239 | 57.057 |

"Geschikt voor lv/mv" betekent: de analyse is zeker genoeg. Het voorwerp kan ook afwezig zijn (lege selectie, vanaf 2F).

Niveau (1F/2F/3F) is een indicatie, geen officiële schaal: 1F = één zin, hoogstens 7 woorden, gewone volgorde, niet passief;
2F = één zin tot 12 woorden; 3F = langer of samengesteld. Tatoeba: 34.237 × 1F, 18.813 × 2F, 15.115 × 3F.

## Waar de zinnen vandaan komen

1. **Aangeleverde bron** (`1-`). Alle 60 pagina's tekst gelezen. De tekst kwam uit OCR en was vaak kapot;
   elke zin is met de hand hersteld. Weggelaten: uitlegzinnen over grammatica, onvolledige zinnen (krantenkoppen, "Papa slapen"),
   onzinwoorden, citaten uit gedichten en liedjes, en de samenvatting over bedrust (een citaat uit een ander artikel).
   *Zinsdelen:* door mij met de hand ontleed, volgens de regels van het boek (een vaste uitdrukking hoort bij het werkwoordelijk
   gezegde, "aan Jim" is meewerkend voorwerp). *Woordsoorten:* automatisch, daarna de opvallende fouten met de hand verbeterd.
2. **Treebanks** (`2-`, `3-`): Universal Dependencies Nederlands. Zinnen die taalkundigen met de hand hebben ontleed.
   - **Alpino Treebank**: krantentekst, quizvragen en 593 voorbeeldzinnen uit de **e-ANS** (Algemene Nederlandse Spraakkunst).
   - **Lassy Small**: zinnen uit Wikipedia.
   Van bijna 31.000 zinnen bleven er 6295 over. De ontleding is met een script omgezet naar de schoolgrammatica.
3. **Tatoeba** (`4-`, json): 201.505 Nederlandse zinnen, geschreven door vrijwilligers. Na de filters bleven er 146.534 over.
   Tatoeba heeft geen ontleding. Daarom hebben twee taalmodellen (spaCy, middel en groot) elke zin ontleed. Een zinsdeel telt
   alleen als beide modellen hetzelfde vinden. Daarna nog regels die bekende fouten tegenhouden (zie onder).

**Filters voor alle open zinnen:** 3 tot 16 woorden; hoofdletter aan het begin en . ? of ! aan het eind; geen cijfers, haakjes,
aanhalingstekens of afkortingen; geen woorden over geweld, dood, misdaad, seks, drugs, alcohol, ziekte, liefde en relaties,
scheldwoorden en vergelijkbare thema's (bij Tatoeba 14.070 zinnen weg). Dit filter is ruim: het gooit ook onschuldige zinnen weg.

## Hoe betrouwbaar

- **Bron:** zinsdelen met de hand ontleed; een tweede blik van een docent is nodig. 12 zinnen zijn twijfelgevallen in de
  schoolgrammatica (bijvoorbeeld "Eten doe je maar in de pauze.") en staan op *niet gebruiken voor zinsdelen*.
  Eén zin is bewust fout (de broodrooster-zin uit opdracht 10) en is voor niets geschikt.
- **Treebanks:** steekproef van 40 aanbevolen zinnen: 5 fouten, vooral werkwoordelijke uitdrukkingen (*in gebruik nemen*,
  *deel uitmaken van*). Daarvoor zijn regels toegevoegd; 4 van de 5 worden nu uitgesloten.
- **Tatoeba:** steekproef van 40 aanbevolen zinnen: 3 à 4 fouten (bijvoorbeeld "We aten samen lunch": lijdend voorwerp gemist;
  "wetenschappelijk onderzoek in Soedan": *in Soedan* hoort niet bij het lijdend voorwerp). Bij het meewerkend voorwerp maakte
  het model veel fouten (*Dat maakt **me** bang*, *Ik voelde **me***). Nu telt een meewerkend voorwerp alleen als er ook een
  lijdend voorwerp is, het geen wederkerend voornaamwoord is en het geen bezittelijk *je/jullie* kan zijn.
  In een nieuwe steekproef van 25 MV-zinnen zaten daarna nog 1 à 2 twijfelgevallen (zoals "Dat kan mij niets schelen").
  Tatoeba-zinnen zijn door vrijwilligers geschreven; een enkele zin klinkt niet helemaal natuurlijk.
  Veel zinnen gaan over "Tom" en "Mary" (zo'n 10.000).
- **Bekende zwakke plekken** (staan per zin in *aandachtspunten*):
  - werkwoordelijke uitdrukkingen ("een hekel hebben aan", "een bad nemen") worden niet altijd herkend;
  - meewerkend voorwerp met *aan* of *voor*: die zinnen tellen niet als geschikt voor `mv`;
  - bijvoeglijk naamwoord dat bijwoordelijk gebruikt wordt ("Hij loopt **snel**") staat als `bn?`; die zinnen tellen niet voor `bn`;
  - *veel, meer, weinig* zijn onbepaalde hoofdtelwoorden, geen voornaamwoorden;
  - in samengestelde zinnen geldt de ontleding alleen voor de hoofdzin.
- **Inhoud:** krantenzinnen gaan soms over politiek of nieuws (gemarkeerd, en niet in *aanbevolen*). Kies bij het beoordelen
  ook op "leuk en herkenbaar voor een leerling".

## Licenties — lees dit vóór publicatie

| Bron | Licentie | Wat moet |
|---|---|---|
| Aangeleverd lesmateriaal | Auteursrecht van de uitgever | **Niet publiceren zonder toestemming.** Dit is geen juridisch advies. Veilig alternatief: de zinnen alleen gebruiken als voorbeeld voor eigen zinnen. |
| Treebanks (UD Dutch-Alpino, UD Dutch-LassySmall) | **CC BY-SA 4.0** | Naamsvermelding, en de zinnenlijst die online komt valt dan ook onder CC BY-SA 4.0 (gelijk delen). |
| Tatoeba | **CC BY 2.0 FR** (50 zinnen CC0) | Naamsvermelding: Tatoeba, met link. Zin-id en bijdrager staan per zin in de kolom *herkomst*. |

Voorstel voor *Voor de docent*:
> Een deel van de oefenzinnen komt uit Tatoeba (tatoeba.org, CC BY 2.0 FR) en uit de Alpino Treebank en Lassy Small
> (Universal Dependencies, Nederlands; G. Bouma, G. van Noord e.a.; CC BY-SA 4.0). De zinnen zijn omgezet naar de schoolgrammatica
> en door een docent beoordeeld. De zinnenlijst van het Grammaticalab valt onder CC BY-SA 4.0.

## Voor Codex: gebruik in de generator

- `zinnen.json` en `zinnen-tatoeba.json.gz` → `records[]`. Elk record: `zin`, `tokens[]` (`i`, `tekst`, `woordsoort`, `subtype`),
  `analyse_hoofdzin` (lijsten token-id's: `onderwerp`, `persoonsvorm`, `werkwoordelijk_gezegde`, `werkwoordelijk_deel`,
  `naamwoordelijk_deel`, `lijdend_voorwerp`, `meewerkend_voorwerp`; `[]` = afwezig, `null` = niet bepaald), `geschikt_voor[]`,
  `aandachtspunten[]`, `niveau_indicatie`, `set`, `bron`, `licentie`, `beoordeling` (null). Tatoeba heeft ook `tatoeba` (id, bijdrager, datum).
- Token-id's zijn 1, 2, 3 … binnen de zin, leestekens zijn eigen tokens. Mapping naar het tokenmodel van het lab (`s…-0`): `i − 1`.
- Neem alleen records op met `beoordeling == "goed"` én het onderwerp in `geschikt_voor`. Lees de beoordeling uit de csv terug
  op `id` (een hash van de zin; verandert niet).
- Woordsoortcodes: `zn lw bn vn ww bw vz vw tw tsw lt`, plus `bn?` (twijfel). Subtypen van voornaamwoorden: persoonlijk,
  bezittelijk, wederkerend, wederkerig, aanwijzend, betrekkelijk, vragend, onbepaald.

## Opnieuw maken

```sh
pip install spacy wordfreq
pip install https://github.com/explosion/spacy-models/releases/download/nl_core_news_md-3.8.0/nl_core_news_md-3.8.0-py3-none-any.whl
pip install https://github.com/explosion/spacy-models/releases/download/nl_core_news_lg-3.8.0/nl_core_news_lg-3.8.0-py3-none-any.whl
git clone --depth 1 https://github.com/UniversalDependencies/UD_Dutch-Alpino ext/UD_Dutch-Alpino
git clone --depth 1 https://github.com/UniversalDependencies/UD_Dutch-LassySmall ext/UD_Dutch-LassySmall
# Tatoeba: nld_sentences.tsv, nld_sentences_detailed.tsv, nld_sentences_CC0.tsv (tatoeba.org → Downloads)
python3 werkbestanden/bouw.py && python3 werkbestanden/tatoeba.py && python3 werkbestanden/exporteer.py
```
De paden in de scripts wijzen nu naar `/home/claude/...`; pas ze aan.
`bronzinnen.tsv` = de herstelde zinnen uit de pdf's met pagina; `handmatig.txt` = mijn ontleding per zin.

## Nog niet gedaan

- **Beoordeling door een docent.**
- Woordsoorten in de bronzinnen zijn automatisch; per zin nakijken.
- **Wikiwijs** (lesmateriaal van docenten met CC BY-licentie, met antwoorden) kon ik niet ophalen. Lever je die bestanden
  (docx/pdf) aan, dan verwerk ik ze ook; per arrangement moet de licentie gecheckt worden.

## Uitbreiding: `data/` (zinnencorpus uit PR #421)

De map `data/` bevat een nieuwere opbouw van dezelfde bronnen (Alpino, Lassy Small, Tatoeba), met per zin de woordsoort per
woord en de ontleding van de hoofdzin: 152.829 zinnen in vier sets (`open-aanbevolen` 1832, `open-overig` 4463,
`tatoeba-aanbevolen` 68.165, `tatoeba-overig` 78.369). De 328 zinnen uit de lesmethode staan hier niet in.

- **Status:** niet-beoordeeld. In `data/` is de kolom `beoordeling` overal leeg en dat blijft zo tot een docent iets invult. Dat
  is dus niet hetzelfde als de `goed` in `2-` tot `5-` hierboven: die gaat over de logica van de zin, de ontleding in `data/` is
  nooit door een mens bekeken. Er is geen enkele automatische promotie naar docentgoedgekeurd.
- **Geen verbinding met de app.** `bouw/bouw_bank.py` leest `bouw/kandidaten.json.gz` en `review/`, niet `data/`. De zinnen in
  `zinnen-1F/2F/3F.js` veranderen er dus niet door.
- **Overlap:** de zinnen uit de drie `aanbevolen`-sets en bijna alle `open-overig`-zinnen staan ook in `2-` tot `4-`; `data/` voegt
  de betere ontleding toe, niet nieuwe zinnen. Eén Tatoeba-zin is gelijk aan een lesmethode-zin.
- **Markeringen:** `python3 corpus/scripts/markeer_corpus.py` schrijft `markeringen.csv` (naast dit bestand) met 6700 zinnen die extra aandacht
  nodig hebben: dubbele zinnen (352), lesmethode-overlap, mogelijk ongeschikte of beladen inhoud (zelfde lijst als `bouw/kandidaten.py`),
  twee gelijke woorden achter elkaar (soms terecht) en vormfouten. Een markering is een signaal, geen oordeel; niets is verwijderd.
- **Controle:** `python3 corpus/scripts/controleer_corpus.py` (velden, licenties, unieke id's, tokens, csv ↔ jsonl).
- **Opnieuw opbouwen:** `scripts/bouw.py`, `ontleed.py`, `tatoeba.py`, `exporteer.py` (zie de kop van elk script voor invoer).
- **Licenties en naamsvermelding:** `LICENTIES.md`. Lees die vóór er iets online komt. Deze map komt niet online.

Aanbevolen volgorde om te beoordelen: de e-ANS-zinnen bovenaan `data/treebanks-aanbevolen.csv`, dan `data/meewerkend-voorwerp.csv`
(1023 zinnen), daarna een steekproef uit Tatoeba per onderwerp en niveau. Een steekproef van 50 zinnen toonde nog kleine
oneffenheden in de treebankzinnen (bijvoorbeeld "Het zelfde geldt voor de faculteit." en een bijzin die niet bij de hoofdzin past).
