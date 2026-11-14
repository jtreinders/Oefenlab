# Corpusrapport Grammaticalab (kwaliteitsronde 1)

Onderzocht: alle 152.829 zinnen in `bronnen/grammaticalab/corpus/data/` (`treebanks.jsonl` 6.295, `tatoeba.jsonl.gz` 146.534).
Reproduceerbaar met één commando (± 15 s, alleen standaardbibliotheek, wijzigt niets in `corpus/data/`):

```
python3 bronnen/grammaticalab/kwaliteit/corpus_analyse.py
```

Uitvoer: `kwaliteit/corpus-analyse.json` (aantallen, voorbeelden; deterministisch) en per zin `kwaliteit/uitvoer/signalen.tsv.gz` (niet in git; opnieuw te maken).
Alle originele gegevens zijn ongewijzigd. Elke zin houdt `beoordeling: null`: er is nog niets door een mens beoordeeld.

**Lees dit eerst:** de analyse bestaat uit regels die *signalen* geven. Een zin zonder signaal is **niet** "goed"; hij is alleen niet opgevallen.

## Indeling: hard, vermoed, handmatig

| Klasse | Betekenis | Aantal | Aandeel |
|---|---|---|---|
| hard | vrijwel zeker fout of niet bruikbaar (dubbele zin, licentie, onmogelijke ontleding, dubbel woord) | 452 | 0,3 % |
| vermoed | waarschijnlijk fout of ongeschikt (inhoud, werkwoord buiten gezegde, zeldzaam woord, bezittelijk zonder zn) | 26.591 | 17,4 % |
| handmatig | mens moet kijken (twijfelnaam, samengestelde zin, taalnaam, feestdag, cijfers) | 21.004 | 13,7 % |
| geen signaal | niets opgevallen (**geen kwaliteitsoordeel**) | 104.782 | 68,6 % |

Per set:

| Set | Zinnen | Hard | Vermoed | Handmatig | Geen signaal |
|---|---|---|---|---|---|
| open-aanbevolen | 1.832 | 1 | 387 | 421 | 1.023 |
| open-overig | 4.463 | 2 | 2.886 | 492 | 1.083 |
| tatoeba-aanbevolen | 68.165 | 175 | 4.494 | 13.986 | 49.510 |
| tatoeba-overig | 78.369 | 274 | 18.824 | 6.105 | 53.166 |

## 1. Herkomst en licenties

| Bron | Licentie | Zinnen |
|---|---|---|
| Alpino Treebank (UD v2) | CC BY-SA 4.0 | 3.065 |
| Lassy Small (UD v2) | CC BY-SA 4.0 | 2.812 |
| e-ANS-voorbeeldzinnen in Alpino | CC BY-SA 4.0 | 418 |
| Tatoeba | CC BY 2.0 FR | 146.501 |
| Tatoeba | CC0 1.0 | 33 |

- Elke zin heeft herkomst en licentie; de licentie past bij de set (0 uitzonderingen). Elke Tatoeba-zin heeft zin-id en bijdrager in `herkomst` (0 uitzonderingen).
- **Afwijking van de documentatie:** `LICENTIES.md` noemt 50 CC0-zinnen; in `data/` zijn het er 33. Uitzoeken of de rest is weggefilterd.
- **Naamsvermelding:** de tekst in `LICENTIES.md` zegt "een docent heeft ze beoordeeld". Voor de **ontleding** is dat niet het geval (de docent keek naar logica, niet naar ontleding). Pas die tekst aan voordat zinnen online komen.
- **Lesmethode:** `corpus/1-zinnen-uit-bron.csv` bevat 328 zinnen uit auteursrechtelijk materiaal en staat in de repository (die is privé). Die zinnen staan niet in de bank (test). 1 zin in `data/` is genormaliseerd gelijk aan een lesmethodezin (`zc-38ae11b304`, "Dit moet je zien."); het is een gewone Tatoeba-zin, maar sluit hem bij twijfel uit.
- Gelijk delen: bij gebruik van treebankzinnen valt de zinnenlijst onder CC BY-SA 4.0 (zie `LICENTIES.md`). In het beoordelingssysteem is "herkomst/licentie" een apart aspect.

## 2. Duplicaten en overlap

- Binnen het corpus: **355** zinnen komen eerder voor (genormaliseerd: kleine letters, zonder leestekens). Alleen het tweede en latere exemplaar telt als dubbel.
- Overlap met de live bank: **14.020** corpuszinnen staan al in de bank (14.014 bankzinnen; zes tellen dubbel door corpusduplicaten). De proefbatch bevat die niet.
- Overlap met de voorbeelden in `uitleg*.js`: 0 exact.

## 3. Taalfouten en onvolledige zinnen

| Signaal | Aantal | Klasse |
|---|---|---|
| woord komt maar één keer voor in het hele corpus (typo-verdenking) | 11.959 | vermoed |
| dubbel woord (*je je*, *dat dat* gelden als vermoed) | 619 | hard of vermoed |
| geen zinseinde, kleine beginletter, minder dan 2 woorden, vreemd schrift, URL | 0 | hard |

Het corpus is al gefilterd op vorm, daarom vindt de analyse daar weinig. De zeldzame-woordenregel geeft veel valse alarmen (namen, samenstellingen)
en dient als voorselectie voor een AI-ronde, niet als oordeel.

## 4. Ongepaste of ongeschikte inhoud

| Signaal | Aantal |
|---|---|
| woordenlijst van `bouw/kandidaten.py` (`WEG`) | 5.749 |
| onafhankelijke lijst in `corpus_analyse.py` (`INHOUD_EXTRA`) | 1.012 |
| bronmarkering "thema politiek, religie of nieuws" | 6.116 |
| feestdag/religie (Kerstmis, Pasen, ...) | 498 |

Bewust ruim: een signaal betekent "bekijken". De lijsten overlappen deels. `corpus/markeringen.csv` (6.700 markeringen) is niet als oordeel gebruikt.

## 5. Betrouwbaarheid van annotaties

- **Tatoeba** (146.534): automatisch (spaCy nl_core_news_lg), alleen zinsdelen waar ook de md-versie hetzelfde vindt. Eerdere steekproef: ± 1 op 10 fout.
- **Treebanks** (6.295): UD-handmatig gelabeld, door script omgezet naar zinsdelen. Eerdere steekproef: ± 1 op 40 fout.
- Onafhankelijke regelcontrole (zonder generator):
  3.958 zinnen met een werkwoord buiten het gezegde (vermoed; veel zijn terecht, maar het is dezelfde foutklasse die in de live bank 65 fouten gaf);
  425 bezittelijk-zonder-zelfstandig-naamwoord; 63 *het meer* als telwoord; 139 lidwoorden met een ander label; 19 persoonlijke voornaamwoorden met een ander label;
  17.110 samengestelde zinnen waarvan alleen de hoofdzin is ontleed (handmatig).
- Eigennamen: 7.165 zinnen beginnen met een hoofdletterwoord dat nergens met kleine letter voorkomt (naam of soortnaam? handmatig);
  2.472 hebben een hoofdletter na lidwoord of bijvoeglijk naamwoord; 2.593 bevatten een taalnaam.
- Er is **geen** menselijke controle van de ontleding. Pas na een steekproef is een foutpercentage te noemen.

## 6. Geschikt per onderwerp en niveau

"Geschikt" is wat het corpus zelf aangeeft (`geschikt_voor`). In de tabel: zinnen / daarvan zonder signaal. Een zin telt voor elk onderwerp waarvoor hij is aangemerkt.

| Onderwerp | 1F | 2F | 3F |
|---|---|---|---|
| pv | 75.569 / 60.048 | 42.185 / 32.232 | 32.031 / 10.193 |
| wg | 45.582 / 37.100 | 27.243 / 21.345 | 21.829 / 2.683 |
| og | 45.582 / 37.100 | 27.243 / 21.345 | 21.829 / 2.683 |
| lv | 41.457 / 33.898 | 24.615 / 19.454 | 8.727 / 1.994 |
| mv | 40.249 / 32.883 | 23.413 / 18.554 | 8.437 / 1.948 |
| zn | 55.761 / 42.669 | 32.361 / 23.707 | 23.445 / 7.849 |
| lw | 25.342 / 18.966 | 19.101 / 13.264 | 11.910 / 4.099 |
| bn | 18.521 / 14.827 | 10.014 / 7.047 | 9.769 / 4.286 |
| vn | 56.959 / 47.994 | 32.675 / 26.020 | 29.036 / 9.590 |

De niveaus komen uit `niveau_indicatie` (1F 76.659, 2F 43.063, 3F 33.107), een heuristiek op zinslengte en bouw; het referentieniveau is **niet** beoordeeld.
De splitsing per set staat in `corpus-analyse.json` (`geschikt_voor_per_onderwerp_niveau_set`). 3F bevat relatief veel zinnen met handmatig-signalen
(samengestelde zinnen); 1F en 2F zijn ruim voorzien.

## Aanbevelingen

1. Sluit de 355 dubbelen en de 452 harde zinnen uit voor elke activatie.
2. Laat AI-agents eerst de klasse *vermoed* nakijken (zie `BEOORDELINGSVOORSTEL.md`); begin met de proefbatch.
3. Pas de naamsvermelding aan (ontleding niet door docent beoordeeld) en verifieer het aantal CC0-zinnen.
4. Beslis over taalnamen en feestdagen (zie `KRITIEKE-FOUTEN.md`) vóór activatie.
