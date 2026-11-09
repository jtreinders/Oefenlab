# Actueel: volledige inventarisbeoordeling, versie independent-nl-2

Na de annotatiemigratie worden **geen nieuwe v1-goedkeuringen** geaccepteerd.
De v1-opdracht hieronder blijft historische documentatie van de 370 echte beoordelingen.
Bestaande identieke v1-imports dedupliceren; een nieuwe beoordeling vereist v2.

1. Lees eerst het blinde tekstdeel en de bedoelde hoofdzin. Bepaal zelfstandig
   alle acht woordsoorten (inclusief werkwoordsvormen en voornaamwoordsubtypen),
   alle deelzinnen, zinsgrenzen, nevenschikking, onderwerp/PV/WG/LV/MV en betrouwbaar
   analyseerbare bijwoordelijke bepalingen. Noteer aanwezig, afwezig, niet van
   toepassing of onzeker. Leg ook niet-aaneengesloten delen als tokenreeksen vast.
2. Lees daarna comparison. Koppel de eigen analyse aan stabiele token-ID's en
   exacte nulgebaseerde token-/tekenposities. `generatorInventory` is het formaat,
   niet de waarheid. Gebruik een eigen `independentInventory` met dezelfde velden.
   Behoud verschillen, ook als de eigen zinsstructuur afwijkt; ontbrekende/extra
   deelzinnen krijgen afzonderlijke onderdeelbesluiten in de unie van beide analyses.
3. Lever naast de volledige inventaris een expliciet oordeel per onderdeel en
   per oefenonderwerp. Overeenstemming bewijst geen juistheid. Alleen expliciete
   goedkeuring, zonder onzekerheid en met overeenstemming met het gebruikte model,
   geeft toelating voor dat onderwerp. Een afwijkend antwoord moet eerst expliciet
   worden gecorrigeerd; de AI mag het generatorantwoord niet overschrijven.
4. Beoordeel de volledige zin afzonderlijk op grammatica, natuurlijkheid en veiligheid.
   Een veiligheidsblokkade sluit alle onderwerpen en kwaliteitskeuzes uit.

V2-bovenkant: `{schemaVersion:1,batchId,reviewVersion:"independent-nl-2",model,
invocation:{kind:"agent"|"model-api",count,reference},decisions:[...]}`.
Per zin:

- `id`, `contentHash`, echte `at`, individuele `rationale`;
- `independentInventory`: volledige eigen inventaris, zoals `generatorInventory`
  qua veldstructuur; neem nooit de generatoranalyse over zonder eigen lezing;
- `componentVerdicts`: alle sleutels uit `inventoryComponents` van beide analyses
  (unie), met approved/rejected/doubtful/unreviewed;
- `componentUncertainties`: concrete motiveringen per sleutel bij ieder doubtful-onderdeel;
- `sentence:{hash:sentenceHash,verdict:"approved"|"rejected"|"doubtful",safety:"safe"|"risk"|"blocked"}`;
- `topics`: exact negen records, ieder met `topic`, eigen scope-`hash` uit
  `topicHashes`, `analysis` (eigen antwoord in token-ID's), `verdict`
  (approved/rejected/doubtful/unreviewed), `differences:[]`, `uncertainties:[]`.

Oordelen met eigen analyseverschillen mogen worden opgeslagen als afkeur/twijfel,
maar niet als goedkeuring. Zinsgoedkeuring kan naast een onzeker onderwerp bestaan.
De leerling krijgt alleen het daadwerkelijk goedgekeurde onderwerp aangeboden.

Een **onbeoordeeld** pakket van 25 nieuwe kandidaten staat in `annotation-pilot/`.
Import: `cli.mjs ai-import --input /pad/echt-v2-resultaat.json --manifest
bronnen/grammaticalab/bank/annotation-pilot/manifest.json`. Alle v2-testoordelen
in de tests zijn synthetisch en blijven buiten de echte gegevens.

---

# Opdracht voor de onafhankelijke beoordelingsagent

Werk alleen als taalbeoordelaar; wijzig geen engine, antwoordmodel of docentbesluit.
De generator en zijn validator zijn geen bewijs van inhoudelijke juistheid.
Lees maximaal 25 zinnen per deel. Houd je eigen analyse vast vóór vergelijking.

1. Lees `NNN-blind.json`. Analyseer zelfstandig iedere zin: onderwerp, persoonsvorm,
   volledig werkwoordelijk gezegde, lijdend en meewerkend voorwerp in de bedoelde
   hoofdzin; zelfstandige naamwoorden, lidwoorden, bijvoeglijke naamwoorden en
   voornaamwoorden in de hele zin. Analyseer ook de overige deelzinnen voor context.
2. Beoordeel grammatica, natuurlijkheid, dubbelzinnigheid en betekenis. Beoordeel
   afzonderlijk de geschiktheid voor willekeurige oefeningen in het voortgezet onderwijs:
   geweld/dreiging, zelfbeschadiging, expliciete seksualiteit, minderjarigen,
   discriminatie, ontmenselijking en pesten. Neutrale geschiedenis/geneeskunde kan veilig zijn.
3. Open daarna `NNN-comparison.json`. Koppel je eigen analyse aan de token-ID's.
   Leg alle afwijkingen vast. Het antwoordmodel mag niet worden overschreven.
4. Lever het onderstaande formaat; maximaal 500 besluiten per import, bij voorkeur
   één bestand per gelezen deel. Sla ongelezen zinnen over. Bij twijfel geen goedkeuring.
5. Gebruik de echte UTC-datum, echte agent-/modelherkomst en echte aanroepreferentie.
   Tel een agenttaak eenmaal, ook wanneer die meerdere bestanden schrijft. Externe
   modelaanroepen krijgen afzonderlijke referenties. Geen API-aanroep claimen voor
   lokaal rekenwerk, scripts, regels of een agenttaak.

```json
{
  "schemaVersion": 1,
  "batchId": "A-270-v1",
  "reviewVersion": "independent-nl-1",
  "model": "werkelijk model of agent; vermeld wanneer exacte modelnaam onbekend is",
  "invocation": {"kind": "agent", "count": 1, "reference": "unieke-taakreferentie"},
  "decisions": [{
    "id": "zins-ID", "contentHash": "hash uit comparison",
    "at": "werkelijke ISO-datum",
    "analysis": "eigen analyse en scope, niet alleen het overgenomen antwoord",
    "independentAnswers": {
      "pv": {"woorden": []}, "wg": {"woorden": []},
      "og": {"onderwerp": [], "gezegde": []},
      "lv": {"woorden": []}, "mv": {"woorden": []},
      "zn": {"woorden": []}, "lw": {"woorden": []},
      "bn": {"woorden": []}, "vn": {"woorden": []}
    },
    "differences": [], "verdict": "doubtful", "safety": "safe",
    "rationale": "individuele motivering", "uncertainties": ["concrete twijfel"]
  }]
}
```

Toegestane oordelen: approved/rejected/doubtful; veiligheid: safe/risk/blocked.
Approved vereist alle negen eigen antwoordsets, alle ondersteunde antwoorden gelijk,
geen afwijking, geen onzekerheid en veiligheid safe. Een veiligheidsblokkade blijft
ook na een latere inhoudelijke goedkeuring bestaan. Vertrouw alleen beoordeelde
bestanden van een bekende bron: lokale herkomstmetadata is geen digitale handtekening.

Import is per bestand atomair. Identieke herhaling is idempotent; conflicterende
herhaling wordt geweigerd. Na inhouds- of antwoordwijziging geldt de hash niet meer.
Controleer `checkpoint.json`: completed/pending verwijzen naar werkelijke imports,
nooit alleen naar verzonden of gegenereerde pakketten. Een crash na opslaan van de
bank maar vóór checkpoint kan met `ai-checkpoint` worden hersteld.
