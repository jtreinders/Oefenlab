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
