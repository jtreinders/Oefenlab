# Controleverslag ontwerpinventarisatie

Onderzoeksbasis: `88f3d64ef0b7cceb44b3b86cab79ce92df077fd6`, inclusief de gemergde G1/G2/G3- en fase-37-PR’s. Datum: 21 oktober 2026. Deze controles beoordelen gegevensintegriteit, bronherkomst en behoud van bestaande software. Zij valideren geen officiële leerjaarindeling of nieuwe toetsnorm.

## Uitgevoerd

| Controle | Daadwerkelijke uitkomst |
|---|---|
| Huidige ES-module-export onafhankelijk vergeleken met crosswalk | Exact twintig IDs/labels, 43 actuele variantnamen en de drie technische generator-ID’s komen overeen |
| Unieke ontwerpidentiteiten en tellingen | 162 unieke vaardigheids-IDs/labels, 44 unieke families, vier domeinen; tellers in manifest kloppen |
| Relaties | 342 getypeerde voorkennisrelaties verwijzen naar bestaande records; noodzakelijke deel acyclisch; wederkerige familie-/legacyrelaties gecontroleerd |
| Bronnen | Negen bronrecords, 52 unieke ankers, 327 record-bronlinks zonder onbekende verwijzing; officiële brondocumenten/secties gelezen. Relaties van eigen records naar brede doelen blijven voorlopig |
| CSV en leesweergaven | 162 rijen × 16 kolommen = 2.592 inhoudelijk gecontroleerde CSV-cellen; de vier Markdown-weergaven zijn uit canonieke JSON gemaakt |
| JSON Schema | Schema zelf en alle 162 records getoetst met Draft 2020-12, `jsonschema` 4.23.0 buiten de repository geïnstalleerd; geslaagd |
| Foutinjecties | Alle twaalf gevallen terecht afgewezen: dubbele ID; onbekende voorkennis; noodzakelijke cyclus; onbekend bronanker; ongeldig edgetype; activatie; bewijskopie; ongeldig jaar; onjuiste telling; onbekend familiedoel; verouderde CSV; verouderde hash |
| Reproduceerbaarheid | `maak_overzichten.py` opnieuw uitgevoerd; JSON-definities blijven gelijk en leesweergaven/hashes worden uit dezelfde gegevens gemaakt. Geen willekeurige ID-uitgifte |
| Bestaande Rekenlab-modelsuite | 70/70 testgroepen geslaagd, inclusief G1/G2/G3 en de bestaande onafhankelijke matrices met 20.000 versie-1- en 43.000 versie-2-parametersets |
| Statische repositorycontrole | `python tools/controleer.py`: 76 HTML-bestanden, 36 onderdelen, acht vakken; alles in orde |
| Algemene browsercontrole | Bestaand `tools/browsertest.py` via tijdelijke Edge-runner buiten de repository: 61 pagina’s in orde op de bestaande desktop-/mobiele controles; twee bekende horizontale-scrollwaarschuwingen bij Schakelingenlab/practicum |

De browserrunner kiest alleen de beschikbare Edge-installatie en begrenst/logt browserstart; assertions en pagina-inventaris van de repositorytool zijn behouden. Er zijn geen gewijzigde productpagina’s om opnieuw visueel te beoordelen. GitHub voert de bestaande Rekenlab-browser-/repositoryworkflows op de PR opnieuw uit; de actuele uitslagen staan bij die PR.

## Betekenis en grenzen

De 63.000 bestaande generatorparametersets zijn een controle van de twintig bestaande vaardigheden. **Er zijn nul nieuwe generatoren geïmplementeerd en nul nieuwe centrale vaardigheden in productie wiskundig gevalideerd.** De 162 voorbeeldteksten zijn redactionele ontwerpvoorbeelden, geen automatisch gevalideerde volledige opgavenbank. Bron- en relatiechecks kunnen geen verkeerde didactische interpretatie, ongeschikte leeftijdsplaatsing of ontbreken van praktijkvalidatie uitsluiten.

De schema-validator is optioneel voor lokaal gebruik en meldt expliciet of die stap is uitgevoerd. De zelfstandige relationele controles vereisen alleen Python. Geen dependency, workflow of script onder `site/`, `tools/` of Rekenhuis is voor de inventarisatie gewijzigd. De nieuwe Python-hulpen staan bij de documentatie en worden niet automatisch door de site uitgevoerd.

Er is geen leerlingvoortgang gemigreerd en geen nieuwe catalogus in opslag geladen. De compatibiliteitsgrens is sterk: alle productiecode, resultaatcontracten, huidige skillIds en bestaande tests blijven ongewijzigd. Een latere import moet opnieuw met echte G1/G2/G3-opslagsnapshots, oude generatorversies, reviewstatus, exports en idempotentie worden getest.

## Nog te beoordelen

De eigen 162-granulariteit, gecombineerde versus gescheiden handelingen, bron-subonderdelen, alle plaatsingsprofielen, exacte leerwegverschillen, noodzakelijke versus ondersteunende voorkennis, minimumvariatie en de 44 familiegrenzen wachten op inhoudelijke beoordeling. Ook docent-/leerlingproeven, schermlezerproeven van eventuele nieuwe invoer, fysieke meet-/constructievaardigheden en volledige procesbeoordeling zijn niet uitgevoerd.
