# Grammaticlab — volledige grammaticale annotatie en goedkeuring per onderwerp

Aanvulling op [fase 4](GRAMMATICALAB-FASE4.md), uitgevoerd na de geteste basiscommit
`e615090dc5b3fd33f5c36d7bc35177f433fbc3dc`, op dezelfde branch/PR #420.
Geen conflicterende parallelle implementatie, merge of publicatie.

## Werkelijke gegevens en behoud

**10.000 van 10.000 zinnen geïnventariseerd en gemigreerd.** Alle oorspronkelijke
zins-ID's, tokens, antwoorden en auditlogs zijn inhoudelijk ongewijzigd gebleven.
De 370 bestaande AI-beoordelingen zijn ongewijzigd behouden. Dat is gecontroleerd
tegen de basiscommit: [migration-audit.json](../bronnen/grammaticalab/bank/migration-audit.json).
Herhaalbaar met `node bronnen/grammaticalab/bank/migration-audit.mjs e615090 /tmp/audit.json`.

**Geen nieuwe onafhankelijke beoordeling uitgevoerd in deze aanvulling.** De eerdere
312 goedgekeurde zinnen hadden negen werkelijk beoordeelde antwoordsets. De migratie
legt die bestaande besluiten vast als 2.808 scopegebonden onderwerpbesluiten, inclusief
analyses van afwezige onderdelen. Dat zijn geen 2.808 nieuwe modelaanroepen of nieuwe
zinsbeoordelingen. Van deze modellen zijn er 2.495 geschikt voor een oefenvraag binnen
de bestaande onderwerp-/niveauregels. Volledige onafhankelijke v2-inventarisreviews:
**0**. De extra woordsoorten/werkwoordsvormen/BWB/structuur hebben generatorannotaties,
geen automatisch verzonnen AI- of docentgoedkeuring.

| Onderwerp | Technisch geschikte kandidaten | AI-goedgekeurd én geschikt | Docentgoedgekeurd |
| --- | ---: | ---: | ---: |
| pv | 10.000 | 312 | 0 |
| wg | 10.000 | 312 | 0 |
| og | 10.000 | 312 | 0 |
| lv | 8.890 | 278 | 0 |
| mv | 7.778 | 250 | 0 |
| zn | 10.000 | 312 | 0 |
| lw | 10.000 | 312 | 0 |
| bn | 4.780 | 141 | 0 |
| vn | 8.408 | 266 | 0 |

`og` is het bestaande gecombineerde onderwerp/gezegde-onderwerp. Eén zinsrecord
wordt door meerdere onderwerpindexen gedeeld. Geschikt is niet hetzelfde als
inhoudelijk goedgekeurd of definitief toegelaten; afkeur, veiligheid en kwaliteit
worden bij selectie opnieuw toegepast. De website houdt 2.112 records beschikbaar
voor experimenteel, 312 voor AI/docent en 0 voor docent. Nieuwe sessies starten met
AI/docent. Alle 27 cellen ondersteunen tien vragen; uitsluitend 30 BN-vragen op 1F
hebben binnen AI/docent nog onvoldoende unieke variatie.

Er blijven twee afzonderlijke open dekkingen: 9.630 zinnen missen iedere onafhankelijke
v1-inhoudsbeoordeling; **alle 10.000** missen nog een volledige onafhankelijke
v2-inventarisbeoordeling. De oude checkpoints meten v1-scope. Het nieuwe v2-pilotpakket
bevat 25 onbeoordeelde zinnen, zonder nieuwe aanroepen of goedkeuringen.

## Gegevensmodel

`grammar-inventory-1` is een afzonderlijke annotatieversie bovenop het bestaande
schema/generator/lexicon. Daardoor blijven zins-ID's en eerdere inhoudshashes intact.
`annotations.mjs` inventariseert acht woordsoorten (ZN/LW/BN/WW/VN/BW/VZ/VW), subtypen,
werkwoordsvormen, alle hoofd-/bijzinnen en onderwerp/PV/WG/LV/MV/BWB per deelzin.
Exacte nulgebaseerde tokenposities en UTF-16-tekenintervallen `[start,end)` wijzen
naar de oorspronkelijke tekst. Segmenten leggen gescheiden gezegdes vast. Zinsgrenzen,
leestekens en nevenschikking staan apart. Staten: present/absent/not-applicable/uncertain.
Bij ontbreken van betrouwbaar BWB-model volgt uncertain, geen geforceerde afwezigheid.

- `annotations`: expliciet generatorbron, nooit automatisch inhoudelijk goedgekeurd.
- `sentenceReviews`: grammatica/natuurlijkheid van de hele zin op teksthash.
- `topicReviews`: afzonderlijke AI-/docentbesluiten op antwoordscopehash, met beide
  analyses, overeenkomst/verschil, onzekerheid, bron, versie en datum.
- `componentReviews`: woordsoort-, vorm-, deelzin- en zinsdeelanalyses naast elkaar;
  expliciete onderdeelbesluiten, eventuele dubbelzinnigheid en scopehash.
- `topicOverrides` en `topicCorrectionHistory`: effectieve correctie naast de
  ongewijzigde generatoranalyse, met beoordelaar, reden en datum.
- `safetyReviews`/`safetyAssessments`: afzonderlijke veiligheid, altijd op zinsniveau.

Een onderwerp kan worden goedgekeurd terwijl een ander onderwerp onzeker blijft.
Toelating vereist ook het juiste volledige zinsoordeel voor docent/AI en dezelfde
verplichte veiligheidsregels. Een componentbesluit alleen verleent geen onbedoelde
bulkgoedkeuring aan andere antwoordmodellen. Overeenstemming tussen analyses is
nuttig, maar bewijst geen grammaticale juistheid.

Correctie van één antwoord invalideert alleen de relevante onderwerpgoedkeuringen
en gekoppelde componentbesluiten. Ook terugzetten naar een vroeger antwoord laat
oude goedkeuringen niet herleven. Het gecorrigeerde antwoord blijft tot expliciete
herbeoordeling uitgesloten, ook experimenteel. Andere gecontroleerde onderwerpen
blijven beschikbaar. Verandering van de zintekst invalideert het zinsoordeel en alle
tekstgebonden scopehashes. Een veiligheidsblokkade blijft voor de hele zin gelden.

## Selectie, index en leerlingomgeving

`annotationIndex` combineert onderwerp, stabiele ID, niveau, constructie, aanwezige
kenmerken, veiligheid en daadwerkelijk bruikbare onderwerpgoedkeuringen. De runtime
selecteert met dezelfde kwaliteit per onderwerp en controleert veiligheid steeds
opnieuw. De export bevat effectieve antwoorden. Gelijke rechten voor alle ondersteunde
onderwerpen worden compact opgeslagen; gedeeltelijke rechten blijven expliciet.

Oefenen filtert ook zijn tussenstappen op gecontroleerde antwoordmodellen. Alleen LV
gecontroleerd betekent alleen LV oefenen; een onbeoordeelde PV-/onderwerp-/WG-stap
wordt niet alsnog aangeboden. Vrij proberen gebruikt hetzelfde toelatingsbeleid.
Voortgang, antwoorden, score, adaptieve hulp en instellingen blijven werken.

## Beoordeling en toekomstige agents

De reviewer toont de volledige inventaris met posities, losse zin-/onderwerpbesluiten,
antwoordcorrecties, onzekerheid per extra grammaticaonderdeel en vergelijking met AI.
Per-onderwerp- en onderdeelbesluiten komen in `annotationDecisions` van de download.
Import: `cli.mjs annotation-review --input /pad/beoordelingen.json`. Oudere volledige
besluiten staan afzonderlijk in `decisions` en blijven via `review --decisions` werken.
Importeer een correctie, laad de bank opnieuw en laat het aangepaste model opnieuw
beoordelen; er is geen automatische goedkeuring na corrigeren. Complexe wijzigingen
in tekst/structuur vereisen een nieuw volledig geannoteerd record via `amend`.

Nieuwe AI-besluiten vereisen `independent-nl-2`: eerst zelfstandig volledig analyseren,
pas daarna met generator/effectief antwoord vergelijken. Alle acht woordsoorten,
alle deelzinnen/rollen/vormen en negen onderwerpbesluiten zijn verplicht. Afwijkende
zinsstructuren mogen als echte verschillen worden vastgelegd. V2-invoer met ontbrekende
inventaris, foutieve posities of goedkeuring bij een afwijkend/onzeker model wordt
atomair geweigerd. Alleen geraakte records worden gekloond om de hele bank niet dubbel
in geheugen te houden. Exacte herimport dedupliceert; conflicterende herimport vereist
een nieuwe batchrevisie. Nieuwe v1-goedkeuringen zijn na migratie geblokkeerd.

[Agentopdracht en formaat](../bronnen/grammaticalab/bank/AGENT-BEOORDELING.md),
[v2-pilot en checkpoint](../bronnen/grammaticalab/bank/annotation-pilot),
[CLI en werkwijze](../bronnen/grammaticalab/README.md).

## Validatie en grenzen

159 unieke Node-tests (81 model + 24 bank + 37 fase 4 + 17 annotatie) en 405 echte
productiecapaciteitscontroles. Drie DOM-simulaties: bestaande leerlingfunctionaliteit,
reviewer met gedeeltelijke besluiten en een afzonderlijke gedeeltelijk goedgekeurde
oefenreeks zonder onbeoordeelde tussenstappen. De eerdere 101.250 enginevolumegevallen
blijven groen; de engine is in de aanvulling niet gewijzigd. Alle echte gegevens zijn
opnieuw ingelezen en tegen de basiscommit gecontroleerd. Geen synthetische testbesluiten
zijn in de echte bank opgeslagen.

De huidige export is 6,275,449 bytes ongecomprimeerd. Node-laadvalidatie:
366 ms; maximale selectietijd in de gemeten matrix:
223.04 ms. Dit zijn geen mobiele browsermetingen. De volledige
inventaris blijft buiten `site/`; de bronbank is ongeveer 157 MB ongecomprimeerde JSON.
CLI-decompressie is begrensd op 250 MB; splits bij verdere groei de bronbank in plaats
van de limiet stilzwijgend te verhogen. Browser-/Safari-/schermlezer-/mobiel-geheugenchecks
blijven open conform AGENTS.md. Regelcontrole en generatorinventaris zijn geen
semantische veiligheidsgarantie of onafhankelijke taalkundige juistheidsverklaring.

PR #420 blijft concept; niet mergen of publiceren.
