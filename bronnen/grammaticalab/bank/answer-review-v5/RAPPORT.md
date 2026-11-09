# Grammaticlab — fase 5: controle antwoordmodellen

## Uitkomst

Alle 100 voorlopig docentgoedgekeurde teksten zijn ongewijzigd gecontroleerd.
De **900 modellen voor de negen oefenonderwerpen zijn correct** volgens de
expliciete referentieanalyse. De volledige inventaris bevat daarnaast **25
ontbrekende bijwoordelijke bepalingen van tijd**: de functie van een `nadat`- of
`terwijl`-bijzin bij de hoofdzin. Deze modellen zijn gecorrigeerd in
`results.json.gz` → `decisions[].correctedInventory` en afzonderlijk vergeleken
met de referentie. Geen onopgeloste grammaticale onzekerheid in deze set.

De 25 oorspronkelijke BWB-modellen mogen niet ongewijzigd als volledige analyse
worden gebruikt. `inventory(zin, {subordinateAdverbials:true})` levert de
gecorrigeerde inventaris bij de oude teksten. Nieuwe generatie gebruikt die
volledige functie standaard. De oude standaardinventaris blijft voor bestaande
records reproduceerbaar. Er is geen productie-export vervangen en geen formele
docentgoedkeuring toegekend. Grammaticale bruikbaarheid na correctie is een ander
besluit dan publicatie of formele docentvrijgave.

## Werkwijze en begrenzing

Eén Codex-agent heeft alle 100 teksten gelezen en per deelzin onderwerp,
persoonsvorm, overige werkwoorden, LV en MV expliciet geannoteerd in `roles.txt`.
De acht woordsoorten zijn afzonderlijk vastgelegd met een gesloten lijst van
woordvormen in `reference.mjs`; werkwoorden worden door de handmatige rolkeuze
aangewezen. Onbekende woorden en ongedekte zinsdelen geven een fout. De
materialisator importeert geen generator, generatorlexicon, grammaticale regels,
antwoordfunctie of inventaris. `audit.mjs` vergelijkt daarna iedere analyse met
de opgeslagen antwoordmodellen en inventariscomponenten. Dit is onafhankelijk
afgeleid vanuit de tekst, maar **geen blinde tweede beoordelaar**: dezelfde agent
heeft ook de implementatie onderzocht en verbeterd. Geen externe taalparser of
niet-uitgevoerde modelreview wordt als bewijs opgevoerd.

Schoolgrammaticale conventies: zinsdeeloefeningen richten zich op de aangeduide
hoofdzin; woordsoorten op de hele zin. `og` combineert onderwerp en werkwoordelijk
gezegde. Het gezegde omvat ook hulpwerkwoorden en modale werkwoorden, ongeacht
hun afstand tot het hoofdwerkwoord. Een volledige naamwoordgroep vormt onderwerp,
LV of MV; de woordsoortoefening selecteert alleen de betrokken woorden.
Een tijdsbijzin is als geheel BWB bij de hoofdzin en heeft intern eigen zinsdelen.
De lokale deelzingrens beschrijft de eigen woorden zonder interpunctie; de
ondergeschikte zin wordt daarnaast als onderdeel van de hoofdzinfunctie gekoppeld.

Alle 133 deelzinnen zijn onderzocht, waaronder 25 tijdsbijzinnen en acht tweede
hoofdzinnen. De controles omvatten beide persoonsvormen, gescheiden gezegden,
vooropgeplaatste bijzinnen, inversie, vragen, deelwoorden en infinitieven.
`beschadigde` in “het beschadigde cadeau” is hier een bijvoeglijk gebruikt
kenmerk, geen onderdeel van het gezegde. Bij de zes tekstuele verwijzingen met
`hij`/`zij` is het antecedent respectievelijk tuinman, moeder, leraar, student,
speler en student (items 9, 12, 15, 42, 66, 96). `ik`/`jij` en `mij`/`jou`
verwijzen naar gespreksdeelnemers; hun naam hoeft niet in de zin te staan.

Afwezigheid is expliciet gecontroleerd, ook bij lege BN/VN/LV/MV-selecties en de
100 afwezige voorzetselmodellen. Dat is geen onzekerheid of leerlinggeschiktheid
voor een oefening die een positief voorbeeld verlangt. De inventaris heeft acht
woordsoorten; deze set bevat geen niet-ondersteunde categorie die daarin zou
moeten worden ondergebracht. De telling telt samengestelde componenten als één
model; de tokenrij omvat ook interpunctietokens. Overlappende oefen- en
inventarismodellen worden zichtbaar apart geteld, niet als unieke zinnen.

## Kwaliteit per onderwerp

| Onderwerp | Gecontroleerd | Volledig correct | Gecorrigeerd | Onzeker | Niet vrijgeefbaar na correctie |
|---|---:|---:|---:|---:|---:|
| Persoonsvorm (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Werkwoordelijk gezegde (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Onderwerp + gezegde (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Lijdend voorwerp (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Meewerkend voorwerp (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Zelfstandige naamwoorden (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Lidwoorden (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Bijvoeglijke naamwoorden (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Voornaamwoorden (oefenmodel) | 100 | 100 | 0 | 0 | 0 |
| Inventaris: zelfstandige naamwoorden | 100 | 100 | 0 | 0 | 0 |
| Inventaris: lidwoorden | 100 | 100 | 0 | 0 | 0 |
| Inventaris: bijvoeglijke naamwoorden | 100 | 100 | 0 | 0 | 0 |
| Inventaris: werkwoorden | 100 | 100 | 0 | 0 | 0 |
| Inventaris: voornaamwoorden | 100 | 100 | 0 | 0 | 0 |
| Inventaris: bijwoorden | 100 | 100 | 0 | 0 | 0 |
| Inventaris: voorzetsels | 100 | 100 | 0 | 0 | 0 |
| Inventaris: voegwoorden | 100 | 100 | 0 | 0 | 0 |
| Deelzingrenzen | 133 | 133 | 0 | 0 | 0 |
| Hoofdzin/bijzin | 133 | 133 | 0 | 0 | 0 |
| Onderwerp per deelzin | 133 | 133 | 0 | 0 | 0 |
| Persoonsvorm per deelzin | 133 | 133 | 0 | 0 | 0 |
| Gezegde per deelzin | 133 | 133 | 0 | 0 | 0 |
| LV per deelzin | 133 | 133 | 0 | 0 | 0 |
| MV per deelzin | 133 | 133 | 0 | 0 | 0 |
| Bijwoordelijke bepaling per deelzin | 133 | 108 | 25 | 0 | 0 |
| Woordsoort/subtype/werkwoordsvorm per token | 916 | 916 | 0 | 0 | 0 |
| Nevenschikking | 100 | 100 | 0 | 0 | 0 |
| Zinsgrenzen/interpunctie | 100 | 100 | 0 | 0 | 0 |

Totaal: **3.880 onderwerp-/componentbesluiten**, waarvan 3.855 direct correct en
25 gecorrigeerd. Deelzinbinding per token en de lijsten hoofd-/bijzinnen zijn
bovendien per zin gecontroleerd. Nul onzekere en nul onopgeloste modellen na
correctie; de oude 25 BWB-modellen blijven als originele afwijking bewaard.

## Bewijs per model

- [PER-ZIN.md](PER-ZIN.md): alle 100 teksten, negen antwoorden, alle lokale rollen,
  woordsoorten en vormen, afwijkingen en onzekerheden, met IDs en inhoudshashes.
- [roles.txt](roles.txt): 100 handmatige annotaties in tekstvolgorde; velden zijn
  onderwerp | persoonsvorm | overige werkwoorden | LV | MV. `/` scheidt deelzinnen.
- [reference.mjs](reference.mjs): aparte materialisatie uit tekst en annotatie.
- [results.json.gz](results.json.gz): per model origineel, referentie, afwijkingen,
  onzekerheden, status, oorspronkelijke componenthash en gecorrigeerde hash;
  volledige gecorrigeerde inventaris per zin. `release` betekent grammaticaal
  bruikbaar met deze analyse, geen automatische toelating in de leerlingbank.
- [summary.json](summary.json): reproduceerbare telling en SHA-256-behoudsbewijs.

## Generatorverbeteringen

Nieuwe versie: `grammaticalab-4.0-scenario-nl-3`, met nieuwe lexiconvingerafdruk.
Persoonskenmerken als “behulpzaam” en “geduldig” worden niet meer willekeurig
toegevoegd. Kenmerken komen uit een beperkte lijst bij het gekozen voorwerp,
zoals een kort artikel, een stevige tas of een verse boterham. Hoogstens één
kenmerk per groep; herhaalde naamwoordgroepen verliezen het kenmerk. Dit is een
schrijfregel, geen garantie van natuurlijkheid. Expliciete grammaticale
referentievoorbeelden via `lexemes` blijven mogelijk.

Herhaalde niet-persoonlijke voorwerpen krijgen `die` (de-woord/meervoud) of `dat`
(het-woord/enkelvoud), uitsluitend bij één eerder genoemd passend antecedent.
Het antecedent wordt met token-ID opgeslagen en bij bankopslag correct omgezet.
Bij twee mogelijke antecedenten, een persoon of een niet eerder genoemd voorwerp
blijft de naamwoordgroep staan. Grammaticale validatie en semantische validatie
controleren de binding afzonderlijk. `die/dat` zijn zelfstandig aanwijzende
voornaamwoorden, geen lidwoord of betrekkelijk voegwoord in deze constructies.
De bestaande conservatieve persoonsverwijzingen blijven bestaan.

Nevenschikking maakt de volgorde expliciet: “Jij hebt de nieuwe jas gekocht en
daarna heb jij die gedragen.” Beide deelzinnen houden een expliciet onderwerp en
een eigen persoonsvorm; geen nieuwe samentrekking met gedeelde of verzwegen
antwoordposities. Inversie na `daarna` wordt meegenomen. Een losse nevenhandeling
wordt gekoppeld aan de bestaande verhaalschema's en wordt geen causale claim.

Bijvoeglijk-naamwoordreeksen kiezen constructies met een bruikbaar voorwerp;
zo worden niet opnieuw willekeurige persoonskenmerken ingevoerd om een
intransitieve constructie koste wat kost te vullen. Alle 60 constructies blijven
in algemene generatie ondersteund. Alle 27 onderwerp/niveaucellen leveren nog
steeds reproduceerbare reeksen van 30 verschillende oefeningen.

## Behoud en herbeoordeling

De 10.000 oorspronkelijke records, 100 goedgekeurde teksten, docentbesluiten,
audits en bestaande AI-beoordelingen zijn niet herschreven. De historische
lexiconvingerafdruk blijft expliciet leesbaar; IDs worden met de eigen
historische versie gecontroleerd. SHA-256-waarden zijn tegen de oorspronkelijke
Git-commit `8b727a5f5b098603610e174e463d546ab4823828` gecontroleerd. De
leerlingexport `production.mjs` is bytegelijk. De 100 teksten, inhoudshashes en
voorlopige docentbeoordelingen zijn behouden; antwoordbewijzen staan ernaast,
zonder bestaande besluiten te vervangen of hun scope te vergroten.

Nieuwe formuleringen worden nieuwe kandidaten met nieuwe IDs/inhoudshashes en
zonder overgenomen docent- of AI-oordelen. Bestaande beoordelingspakketten mogen
niet met de nieuwe generator worden overschreven; geef `semantic-set.mjs` een
nieuwe uitvoermap. Deze nieuwe generatie is nog niet onafhankelijk op alle
antwoordmodellen beoordeeld. De bevestiging in dit rapport geldt uitsluitend
voor de 100 vastgezette teksten en hun genoemde correcties.

## Regressie en reproductie

```sh
node bronnen/grammaticalab/bank/answer-review-v5/audit.mjs --check
node --test bronnen/grammaticalab/tests/*.test.mjs
python3 tools/controleer.py
git diff --check
```

De negen fase-5-tests controleren referentiedekking, hoofd-/bijzinscope,
BWB-correctie zonder payloadmutatie, historisch behoud, verwijzing en ID-omzetting,
verkeerde/ontbrekende/dubbelzinnige antecedenten, docentfeedback/variatie en
nevenschikking met inversie en het genereren van een nieuw beoordelingspakket
met 100 kandidaten en alle 60 constructies. Alle bestaande model-, bank-, veiligheids-,
beoordelings- en leerlingtests blijven vereist. Geen browsertests uitgevoerd
conform AGENTS.md §3/§9; er zijn geen interfacewijzigingen. Geen merge of publicatie.

Uitgevoerd: **175 Node-tests geslaagd**, referentieaudit reproduceerbaar,
`python3 tools/controleer.py`: Alles in orde; `git diff --check`: geslaagd.
