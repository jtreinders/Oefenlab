# Grammaticlab — semantische generator en onafhankelijke ontwikkelmeting

Voortgezet in concept-PR #420 vanaf `7bdc6133`, 9 november 2026. Geen merge,
publicatie, workflowwijziging of nieuwe runtime-afhankelijkheid. De leerlingexport
is niet vervangen door de nieuwe kandidaten.

## Resultaat en bereik

De generator kiest eerst een situatie en de deelnemers, daarna de grammaticale
constructie en formulering. `scenarios.mjs` bevat school, thuis, sport, winkel,
natuur, vervoer en werk. Alle 66 hoofdwerkwoorden hebben een expliciete rolverdeling
met toegelaten deelnemers/voorwerpen. Rollen onderscheiden onder meer handelende
persoon, waarnemer, ervaarder, bewegende deelnemer, inhoud, stimulus, thema en ontvanger.
De bestaande lexicale categorieën en valentie blijven een tweede grens; een
scenario kan geen grammaticaal onverenigbare combinatie toestaan.

Voor samengestelde zinnen bestaan 16 verhaalschema's met een hoofdhandeling,
voorafgaande handeling, gelijktijdige handeling en vervolghandeling. Dezelfde
personen en voorwerpen blijven gekoppeld. Voorbeelden: controleren → repareren →
controleren; planten → verzorgen/groeien; tonen → kopen → dragen. De tweede deelzin
kan nu ook transitief of ditransitief zijn. `nadat`, `terwijl` en `en` krijgen een
expliciete tijdsrelatie. Een tijdsvolgorde wordt niet als bewezen oorzaak gepresenteerd:
`causalClaim:false` is verplicht; een afwijkende causale claim wordt afgewezen.
Er wordt geen willekeurige `omdat`-verbinding toegevoegd. Causale interpretatie en
natuurlijkheid blijven daarnaast expliciete onderwerpen van de onafhankelijke review.

Adjectieven hebben smallere lexicale beperkingen: bijvoorbeeld geen rijpe boterham,
vierkante fiets of lang schrift. Standaardgeneratie gebruikt een beperkte passende
keuze en hoogstens één kenmerk per naamwoordgroep; herhaalde verwijzingen herhalen
het adjectief niet. Een persoonlijk voornaamwoord vervangt een eerder genoemd
onderwerp alleen bij een ondubbelzinnige antecedent. Voor sorteren, tellen,
verzamelen en vergelijken wordt een meervoudig voorwerp gekozen. Plurale onderwerpen,
inversie, vragen, verleden tijd, voltooid en modaal gezegde blijven ondersteund.

De expliciete `lexemes`-ingang blijft beschikbaar als grammaticale realisator voor
vaste referentievoorbeelden. Hij krijgt zonder scenario geen semantische vrijgave.
`semantic-set.mjs` en normale generatie gebruiken de scenarioselectie. Deze
beperkte scenarioverzameling is geen algemene wereldkennis of vrije tekstparser.

## Onafhankelijk gemeten kwaliteit

Twee afzonderlijke beoordelingsagenten hebben ieder alle 100 teksten van drie
ontwikkelrondes gelezen, blind voor generatorcode, antwoordmodellen en elkaars
besluiten. Er zijn 600 afzonderlijke zinsbeoordelingen vastgelegd; dat zijn geen
600 externe API-aanroepen. Exacte modelnamen zijn niet beschikbaar en worden niet
verzonnen. Dezelfde beoordelaars zijn na wijzigingen opnieuw ingezet; dit is geen
onafhankelijke verborgen eindtoets.

| Ronde | Natuurlijkheid goed, A / B | Betekenis goed, A / B | Grammatica goed, A / B | Afkeur of twijfel door minstens één beoordelaar |
|---|---:|---:|---:|---:|
| Eerste scenarioselectie | 50 / 51 | 86 / 71 | 100 / 100 | 52% |
| Verhaalschema's | 70 / 70 | 94 / 95 | 100 / 100 | 32% |
| Eindset, betere verwijzingen | 91 / 88 | 100 / 99 | 100 / 100 | 12% |

De eindset heeft **nul expliciete afkeuren**, maar **12 zinnen met twijfel** bij
minstens één beoordelaar. Alle 100 zijn door beiden veilig beoordeeld. De resterende
twijfels betreffen vooral omslachtige herhalingen en contextarme kenmerken, bijvoorbeeld
een ingewikkelde uitnodiging. Deze twijfels zijn niet weggefilterd uit de set.
De afzonderlijke dimensies en alle redenen blijven zichtbaar.

[Het volledige rapport](../bronnen/grammaticalab/bank/semantic-review-v3/RAPPORT.md)
en `report.json` geven afkeur- en twijfelpercentages per exact constructiesignatuur,
constructiefamilie/valentie en niveau, met afzonderlijke aantallen per beoordelaar.
De sets verschillen qua constructieverdeling; de percentages zijn geen gecontroleerde
causale vergelijking of populatieschatting. Soms is slechts één zin van een exacte
constructie beoordeeld. Generatorregels gelden nooit als onafhankelijk bewijs.

## Nieuwe beoordelingsset en import

De eindset staat uitsluitend buiten `site/` in `bank/semantic-review-v3/`:

- `candidates.json.gz`: 100 volledige records, inventarissen en antwoordmodellen;
- `blind.json`: 100 teksten met volledige zins-ID's;
- [EERSTE-25.md](../bronnen/grammaticalab/bank/semantic-review-v3/EERSTE-25.md): eerste 25 in dezelfde volgorde, leesbaar beoordelingsformulier;
- `teacher-decisions.json`: machineleesbare koppeling van iedere volledige ID aan
  inhoudshash en tekst, met lege afzonderlijke beoordelingsvelden;
- `independent-a.json` en `independent-b.json`: echte individuele taalbeoordelingen;
- `teacher-source-status.json`: vindplaatsprobleem oorspronkelijke docentfeedback;
- `history-audit.json`: bytegelijk behoud van de oude bank en leerlingexport.

De 100 zinnen zijn verspreid over alle 27 onderwerp/niveaucellen (3–4 per cel),
alle **60 bestaande constructies**, enkelvoud/meervoud, negen grammaticaonderwerpen
en drie niveaus. De eerste 25 zijn geen selectie van uitsluitend goede of eenvoudige
zinnen. `reviewAssignment` is de geplande beoordelingstaak; ieder record behoudt
alle negen antwoordmodellen. Nieuwe generatie heeft versie
`grammaticalab-4.0-scenario-nl-2`; oude ID's en goedkeuringen worden niet overgenomen.
`generatedAt` is de vaste reproduceerbare batchdatum, niet het gemeten uitvoertijdstip.
De bankcontainer blijft compatibel met schema v1 en ondersteunt oude en nieuwe records.

Reproductie weigert een bestaand pakket te veranderen. Kies bij gewijzigde inhoud
altijd een nieuwe uitvoermap; bewaar oude besluiten.

```sh
node bronnen/grammaticalab/bank/semantic-set.mjs
# Of naar een nieuwe map onder bank/:
node bronnen/grammaticalab/bank/semantic-set.mjs semantic-review-volgende
node bronnen/grammaticalab/bank/semantic-report.mjs
```

Vul in `teacher-decisions.json` per daadwerkelijk beoordeelde zin
`provisionalTeacherVerdict` met `provisional-approved` of `rejected`, plus
`reviewer`, `at` en `reason`. Grammatica, betekenis, natuurlijkheid en veiligheid
blijven afzonderlijk. Onbeoordeelde regels blijven `null`. Verander de volledige ID,
tekst en contentHash niet. `formalTeacherApproval` moet `false` blijven.

```sh
node bronnen/grammaticalab/bank/cli.mjs teacher-feedback \
  --bank bronnen/grammaticalab/bank/semantic-review-v3/candidates.json.gz \
  --input /pad/docentbesluiten.json
```

De import valideert eerst het hele bestand, schrijft atomair en bewaart de historie;
identieke herimport dedupliceert, conflicterende of gewijzigde gegevens worden geweigerd.
Voorlopig goed geeft **geen** formele docentgoedkeuring. Afkeur sluit de zin uit;
veiligheidsblokkades blijven staan. Voor antwoordgoedkeuring blijft de bestaande
volledige v2-annotatieprocedure nodig. De nieuwe taalreviews zijn niet geïmporteerd
als antwoordgoedkeuring of formele docentgoedkeuring.

## Oorspronkelijke 25 docentbeoordelingen: nog niet herleidbaar

De gebruikersopdracht meldt 8 voorlopig goede en 17 afgekeurde zinnen. In de actuele
bank, overdracht, PR-gesprekken, PR-reviews en inlinecommentaren staan die individuele
besluiten niet. De oorspronkelijke bron met teksten/volledige ID's is opgevraagd.
Er zijn daarom **geen** 25 individuele docentbesluiten verzonnen, geen ID's gegist
en geen formele docentgoedkeuringen toegekend. De genoemde 68% is alleen een door de
gebruiker gemeld totaalcijfer; het is geen opnieuw gemeten afkeurpercentage.

De oorspronkelijke 10.000 records, hun teksten, ID's, auditlogs, inventarissen en
370 AI-beoordelingen zijn bytegelijk behouden, evenals de leerlingexport. Zodra de
bron beschikbaar is, kunnen de 8 voorlopige besluiten en 17 afkeuren met de strikte
import worden vastgelegd en de 17 echte teksten als negatieve regressievoorbeelden
worden toegevoegd. **Dit onderdeel van de opdracht is nog niet voltooid.**

De beschikbare onafhankelijke tussenmeting levert drie echte negatieve voorbeelden
in `independent-negative-examples.json`; die worden uitdrukkelijk niet als de 17
docentvoorbeelden gepresenteerd. De onderliggende gevonden oorzaken zijn wel getest:
te brede categorieën, enkelvoud bij verzamel-/vergelijkhandelingen, willekeurige
vervolghandelingen, losse deelnemers, ongecontroleerde tijd en adjectiefcombinaties.

## Validatie en grenzen

166 Node-tests geslaagd: bestaande 159 plus zeven semantiek-/import-/historietests.
De semantische tests controleren alle werkwoordrestricties en alle 60 constructies,
verkeerde deelnemers/werkwoorden/tijd/rollen, adjectieven, setdekking, behoud van
beoordelingen en atomair voorlopige feedback zonder formele toelating.
`python3 tools/controleer.py`: Alles in orde. Reproductie van de eindset is identiek;
`git diff --check` geslaagd. Geen browsertests conform AGENTS.md §3/§9; er zijn geen
interfacewijzigingen. Geen claim over nieuwe browser-, mobiele of schermlezercontrole.

Semantische regelcontrole is afzonderlijk van de grammaticale validator en de
onafhankelijke beoordelingen. Nieuwe records met een semantische afkeur kunnen
niet door productie-export worden toegelaten. Oude bankversies blijven leesbaar;
geen oude goedkeuring is naar nieuwe zinnen gekopieerd. De eindset is beoordelingsmateriaal,
geen gepubliceerde of formeel docentgoedgekeurde oefenbank. PR #420 blijft concept.
