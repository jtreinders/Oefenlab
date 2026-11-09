> De aanvullende volledige annotatie en goedkeuring per onderwerp zijn daarna voltooid: [GRAMMATICALAB-ANNOTATIE.md](GRAMMATICALAB-ANNOTATIE.md). De basis hieronder is als afzonderlijke commit e615090 bewaard; actuele gecombineerde tests: 159.

# Grammaticlab fase 4 — kwaliteit, veiligheid en onafhankelijke beoordeling

Voortgezet vanaf `8f08ba1` op `feat/nederlands-grammaticalab`, concept-PR
[#420](https://github.com/jtreinders/Oefenlab/pull/420). Datum: 9 november 2026.
Geen merge, publicatie, workflowwijziging of wijziging aan andere labs.

## Werkelijke aantallen

| Onderdeel | Aantal |
| --- | ---: |
| Kandidaten | 10.000 |
| Technisch gevalideerd | 10.000 |
| Onafhankelijk AI-beoordeeld | 370 |
| AI-goedgekeurd | 312 |
| AI-afgekeurd | 10 |
| Twijfelgevallen | 48 |
| Docentgoedgekeurd | 0 |
| Docentafgekeurd | 0 |
| Veiligheidsblokkades | 0 |
| Onafhankelijk veilig beoordeeld | 370 |
| Semantische veiligheid onbeoordeeld | 9.630 |
| Leerlingmeldingen | 0 |
| Beschikbaar experimenteel (website) | 2.112 |
| Beschikbaar AI/docent (website) | 312 |
| Beschikbaar docent (website) | 0 |

Volledige bank: 9.942 records voldoen aan experimentele toelating; de compacte
website-export bevat 2.112 zinnen: alle 312 werkelijk goedgekeurde plus maximaal
30 extra experimentele zinnen per constructie. De negen onderwerpen worden met
één zinsrecord en meerdere antwoordsets bediend; geen duplicatie per onderwerp.

## Beoordelingsbron en voortgang

**Daadwerkelijk uitgevoerd door twee onafhankelijke ChatGPT-agenttaken**, niet door
de generator/validator: `/root/independent_review` en `/root/independent_review_b`.
De exacte onderliggende modelnaam is niet beschikbaar en wordt niet verzonnen.
Geen externe model-API aangeroepen. De aantallen per taak zijn geen aantallen
API-verzoeken; scripts voor token-ID-koppeling/import tellen niet als beoordeling.

| Batch | Pakket | Werkelijk beoordeeld | Goedgekeurd | Afgekeurd | Twijfel | Nog te beoordelen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| A | 270 | 270 | 233 | 6 | 31 | 0 |
| B | 1.000 | 100 | 79 | 4 | 17 | 900 |
| C | 2.000 | 0 | 0 | 0 | 0 | 2.000 |
| D | 6.730 | 0 | 0 | 0 | 0 | 6.730 |

De **9.630 resterende zinnen zijn niet onafhankelijk beoordeeld**. Er bestaat geen
geautomatiseerde externe modeldienst in deze oplevering. Voor alle 10.000 zijn
versieerbare, niet-overlappende pakketten van maximaal 25 blinde teksten plus
aparte vergelijkingsbestanden beschikbaar. Iedere import wordt strikt en atomair
gecontroleerd; checkpoints tellen werkelijke imports. Conflicterende dubbele
beoordelingen worden geweigerd; identieke herhaling is idempotent. Behoud oude
manifesten; nieuwe inhoud vereist een nieuwe map en revisie.

[Resultaten A](../bronnen/grammaticalab/bank/ai-review-a.json),
[resultaten B](../bronnen/grammaticalab/bank/ai-results),
[pakketten en checkpoints](../bronnen/grammaticalab/bank/batches),
[concrete agentopdracht en formaat](../bronnen/grammaticalab/bank/AGENT-BEOORDELING.md).

De onafhankelijke agents bepaalden hun eigen zinsdelen en woordsoorten en
vergeleken daarna token-ID's en alle negen antwoordsets. Geen antwoordmodel is
overgeschreven. Bij deze 370 zijn geen antwoordverschillen gevonden; dit is geen
bewijs dat de engine overal grammaticaal juist is. Afkeuren/twijfels betreffen
onder meer plaatsvoorzetsels, objectbetekenis, adjectiefcombinaties en verwijzing.
`review-risks.mjs` signaleert verwante gevallen voor beoordeling zonder een
nieuw AI-oordeel of automatische inhoudelijke goedkeuring te verzinnen.

## Beleid en bediening

Technische validatie, inhoudelijk oordeel en veiligheid zijn drie afzonderlijke
dimensies. AI-besluiten staan in `aiReviews`; docentbesluiten in `teacherReviews`
en het bestaande auditlog. Bevestigde veiligheidsblokkades staan in `safetyReviews`.
Een inhoudelijke goedkeuring heft geen veiligheidsblokkade op. Afkeur/twijfel
worden niet stilzwijgend gewist door technische hercontrole. Een expliciete latere
docentherbeoordeling kan een AI-afkeur vervangen; de AI-historie blijft behouden.

Alle drie leerlingkeuzes doorlopen verplicht dezelfde woordenbank- en
combinatiecontrole bij export, laden en selectie. Regelcontrole levert nooit
fictief status “onafhankelijk veilig”: zonder zo'n beoordeling blijft die status
onbeoordeeld. Onbekende woorden worden niet toegelaten. Neutrale natuur-,
medische en historische formuleringen zijn apart getest. Het filter is beperkt
tot het gecontroleerde domein en **geen algemene semantische veiligheidsgarantie**.

Nieuwe sessies starten met AI/docentcontrole: alle 27 cellen leveren tien
verschillende geschikte zinnen. Een bewuste kwaliteitskeuze blijft lokaal bewaard.
Nieuwe vragen volgen direct die keuze; behaalde resultaten, hulp en voortgang
blijven bewaard. Geen terugval naar een minder strenge keuze. Uitgesloten zinnen
uit oude lokale snapshots worden niet opnieuw aangeboden; afgeronde resultaten
blijven bestaan, met verouderde/uitgesloten zintekst verborgen.

De reviewer toont AI-analyse naast het oorspronkelijke model, risicofilters,
individuele antwoordcontrole en toetsenbordacties Alt+G/A/O/N. Gerichte
steekproeven spreiden onderwerp, niveau, constructie, werkwoord, domein en batch;
steekproefherkomst wordt bij ieder besluit bewaard. Er zijn nog nul echte
steekproefbesluiten door docenten: omvang 0, foutpercentage `null`.
Een wijzigingsvoorstel vereist een nieuw volledig geannoteerd record via `amend`;
technische/veiligheidscontrole wordt herhaald en geen goedkeuring overgenomen.

“Ongepaste of kwetsende inhoud” wordt lokaal en zonder scoreverlies gemeld.
Import markeert de zin voor onderzoek. De bestaande begrensde hold beschermt
tegen leegmelding; bevestigde veiligheidsblokkades hebben geen plafond. Geen
accounts, leerlingnamen of persoonsgegevensvelden; vrije toelichting vraagt
uitdrukkelijk geen persoonsgegevens. Geen automatische verzending.

## Controle- en verbetercycli

1. Bestaande selectie- en exportregels gescheiden; 105 bestaande tests groen.
2. Strikte AI-import, hashverval en veiligheidsregressies toegevoegd. Afzonderlijke
   inhoudelijke agentlezingen leverden concrete semantische fouten op; verwante
   gevallen kregen gerichte controlesignalen.
3. Hervatten/kwaliteitswisseling en scorevrije veiligheidsmelding in echte controller
   via DOM-simulatie gecontroleerd. Oude snapshots worden opnieuw uit actuele
   export gelezen; geen onveilige lokale tekst wordt als actieve vraag vertrouwd.
4. Export begrensd voor downloadomvang; brondata blijven buiten de website.
   Extra tests beschermen expliciete docentherbeoordeling, blijvende veiligheids-
   blokkades, correcties en het voorkomen van onbedoeld bevriezen van bronrecords.

**142 Node-tests geslaagd** (81 model, 24 bank, 37 fase 4). Daarnaast:
405 echte productiecapaciteitscontroles; twee DOM-simulaties (leerling en docent);
volumetest 101.250 gevallen in 3.375 reeksen met nul herhaling binnen reeksen;
`python3 tools/controleer.py`: Alles in orde; `git diff --check`: geslaagd.

Alle 135 experimentele reekscombinaties zijn beschikbaar. AI/docent: 134/135;
alleen 30 BN-opgaven op 1F hebben onvoldoende unieke variatie. Docent: 0/135.
De interface meldt dat tekort en kiest geen ander niveau. Historie kan de
beschikbaarheid verder verkleinen; zij wordt niet stilzwijgend losgelaten.

[Machineleesbaar rapport](../bronnen/grammaticalab/bank/kwaliteit.json),
[dekking](../bronnen/grammaticalab/bank/dekking.md),
[capaciteit/performance](../bronnen/grammaticalab/bank/bruikbaarheid.json).
De Node-meting registreert 6,094,330 bytes export, 407 ms
laadvalidatie en maximaal 207.97 ms selectie. Heapdelta:
24,997,688 bytes tijdens de meting, inclusief tijdelijke selecties.
Dit is **geen meting van een echte telefoon** en sluit JS-parse/netwerk uit.

## Resterende risico's en vervolg

- 9.630 kandidaten missen onafhankelijke inhoudelijke/semantische veiligheidsreview;
  experimenteel kan daardoor taalfouten of ongewenste betekeniscombinaties bevatten.
- Geen docentgoedkeuringen of gemeten docentsteekproeffoutpercentage beschikbaar.
  De 370 agentoordelen blijven feilbaar; eigen analyseovereenstemming is geen bewijs.
- Geen browser gestart conform AGENTS.md §3/§9. Telefoonlayout, Safari, echte focus,
  schermlezers, browsernetwerk en mobiel geheugen moeten afzonderlijk worden getest.
- De compacte export is ongeveer 6,1 MB ongecomprimeerd. Bij verdere groei is
  lazy laden/opdeling nodig; geen server-/hostingwijziging in deze opdracht.
- Lokale actor-/agentherkomst is geen digitale handtekening. Importeer alleen
  vertrouwde nagekeken bestanden; inspecteer de repositorydiff vóór publicatie.
- Correcties vereisen volledige nieuwe annotaties; er is geen algemene vrije-
  tekstparser. Generator-/lexiconwijzigingen vereisen een expliciete migratie en review.

Commando's en toekomstige werkwijze staan bovenaan de
[README](../bronnen/grammaticalab/README.md). PR #420 blijft concept; niet mergen
of publiceren. De aanvullende annotatieopdracht is vervolgens op dezelfde ontwikkellijn verwerkt;
nieuwe beoordelingen vereisen het volledige v2-protocol.
