# Onafhankelijke inhoudelijke beoordeling

Twee aparte agenttaken per set; blind voor generatorcode en antwoordmodellen. Afkeur en twijfel apart. Per zin telt de strengste van de twee beoordelingen voor de gezamenlijke percentages.

## semantic-review (100 zinnen)

| Beoordelaar | Grammatica goed | Betekenis goed / twijfel / afkeur | Natuurlijkheid goed / twijfel / afkeur |
|---|---:|---:|---:|
| independent-agent-a | 100 | 86 / 14 / 0 | 50 / 49 / 1 |
| independent-agent-b | 100 | 71 / 26 / 3 | 51 / 49 / 0 |

| Constructietype | n | Afkeur (een van beiden) | Afkeur of twijfel (een van beiden) |
|---|---:|---:|---:|
| hoofdzin:transitive | 17 | 5.88% | 11.76% |
| inversie:transitive | 15 | 6.67% | 33.33% |
| nadat:transitive | 7 | 0% | 100% |
| terwijl:transitive | 8 | 12.5% | 100% |
| hoofdzin:ditransitive | 17 | 0% | 17.65% |
| inversie:ditransitive | 2 | 0% | 50% |
| nadat:ditransitive | 2 | 0% | 100% |
| vraag:transitive | 15 | 0% | 46.67% |
| coordination:transitive | 6 | 0% | 100% |
| vraag:ditransitive | 1 | 0% | 100% |
| terwijl:ditransitive | 1 | 0% | 100% |
| nadat-first:transitive | 7 | 0% | 100% |
| nadat-first:ditransitive | 1 | 0% | 100% |
| coordination:ditransitive | 1 | 0% | 100% |

## semantic-review-v2 (100 zinnen)

| Beoordelaar | Grammatica goed | Betekenis goed / twijfel / afkeur | Natuurlijkheid goed / twijfel / afkeur |
|---|---:|---:|---:|
| independent-agent-a | 100 | 94 / 6 / 0 | 70 / 30 / 0 |
| independent-agent-b | 100 | 95 / 5 / 0 | 70 / 30 / 0 |

| Constructietype | n | Afkeur (een van beiden) | Afkeur of twijfel (een van beiden) |
|---|---:|---:|---:|
| hoofdzin:transitive | 14 | 0% | 7.14% |
| inversie:transitive | 5 | 0% | 40% |
| nadat:transitive | 2 | 0% | 100% |
| vraag:transitive | 5 | 0% | 0% |
| terwijl:transitive | 2 | 0% | 0% |
| hoofdzin:ditransitive | 13 | 0% | 0% |
| nadat-first:transitive | 3 | 0% | 100% |
| hoofdzin:intransitive | 14 | 0% | 0% |
| coordination:transitive | 3 | 0% | 100% |
| inversie:ditransitive | 4 | 0% | 50% |
| coordination:intransitive | 2 | 0% | 100% |
| nadat:ditransitive | 3 | 0% | 100% |
| terwijl:ditransitive | 3 | 0% | 33.33% |
| nadat-first:ditransitive | 3 | 0% | 100% |
| coordination:ditransitive | 3 | 0% | 33.33% |
| terwijl:intransitive | 3 | 0% | 66.67% |
| nadat-first:intransitive | 3 | 0% | 66.67% |
| vraag:ditransitive | 4 | 0% | 50% |
| nadat:intransitive | 3 | 0% | 66.67% |
| inversie:intransitive | 4 | 0% | 25% |
| vraag:intransitive | 4 | 0% | 0% |

## semantic-review-v3 (100 zinnen)

| Beoordelaar | Grammatica goed | Betekenis goed / twijfel / afkeur | Natuurlijkheid goed / twijfel / afkeur |
|---|---:|---:|---:|
| independent-agent-a | 100 | 100 / 0 / 0 | 91 / 9 / 0 |
| independent-agent-b | 100 | 99 / 1 / 0 | 88 / 12 / 0 |

| Constructietype | n | Afkeur (een van beiden) | Afkeur of twijfel (een van beiden) |
|---|---:|---:|---:|
| hoofdzin:transitive | 14 | 0% | 0% |
| inversie:transitive | 5 | 0% | 20% |
| nadat:transitive | 2 | 0% | 0% |
| vraag:transitive | 5 | 0% | 0% |
| terwijl:transitive | 2 | 0% | 0% |
| hoofdzin:ditransitive | 13 | 0% | 7.69% |
| nadat-first:transitive | 4 | 0% | 0% |
| hoofdzin:intransitive | 14 | 0% | 0% |
| coordination:transitive | 3 | 0% | 33.33% |
| inversie:ditransitive | 4 | 0% | 0% |
| nadat-first:ditransitive | 3 | 0% | 0% |
| nadat:ditransitive | 2 | 0% | 100% |
| terwijl:ditransitive | 3 | 0% | 33.33% |
| coordination:ditransitive | 3 | 0% | 0% |
| terwijl:intransitive | 3 | 0% | 0% |
| nadat-first:intransitive | 3 | 0% | 66.67% |
| vraag:ditransitive | 4 | 0% | 25% |
| coordination:intransitive | 2 | 0% | 0% |
| inversie:intransitive | 4 | 0% | 0% |
| nadat:intransitive | 3 | 0% | 100% |
| vraag:intransitive | 4 | 0% | 0% |

## Grenzen van dit bewijs

- Ontwikkelmeting, geen aselecte populatieschatting of toets op een verborgen testset.
- De twee sets hebben verschillende constructieverdelingen; percentages zijn geen gecontroleerd causaal effect.
- Per exacte constructie een kleine steekproef, soms slechts één zin; geen betrouwbare foutkans voor alle mogelijke zinnen.
- De oorspronkelijke 25 docentbeoordelingen met volledige IDs ontbreken; de gemelde 68% afkeur kan niet per constructie worden herberekend.
- Antwoordmodellen zijn niet onafhankelijk beoordeeld; geen formele docentgoedkeuring.

Alle 60 exacte constructies, afzonderlijke beoordelaars, aantallen en percentages staan in `report.json`. De individuele redenen blijven in de twee onafhankelijke beoordelingsbestanden staan. Geen van deze oordelen is geïmporteerd als v2-antwoordgoedkeuring.
