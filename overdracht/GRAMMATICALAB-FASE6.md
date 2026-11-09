# Grammaticlab — overdracht fase 6

Negen basisuitlegmodules en acht uitbreidingsmodules werken in het bestaande
Uitleg-tabblad. Elke module heeft twee zelfstandig geschreven, gemarkeerde
voorbeelden en een controlevraag met feedback. De negen oefenonderwerpen en de
leerlingexport blijven intact. Bronbestanden **Grammatica theorie** en
**Grammatica opdrachten** ontbreken; afstemming daarop is nog niet mogelijk.

De aparte generator implementeert hoofd-/bijzin, nevenschikking, onderschikking,
betrekkelijke en beknopte bijzin, passief, naamwoordelijk gezegde en
voorzetselvoorwerp/bepalingen, binnen de expliciet beschreven beperkte scope.
Nieuwe constructies krijgen eigen annotaties en antwoordcontrole; er is geen
koppeling met de oude productie-export.

[Constructierapport, kwaliteitsbesluiten en grenzen](../bronnen/grammaticalab/bank/phase6/RAPPORT.md).
[50 geselecteerde zinnen met antwoorden en docentvelden](../bronnen/grammaticalab/bank/phase6/SELECTIE-50.md).
[Machineleesbare selectie](../bronnen/grammaticalab/bank/phase6/selected-50.json).
[Testrapport antwoordmodellen](../bronnen/grammaticalab/bank/phase6/TESTRAPPORT.md).

200 unieke kandidaten: 80 bestaande en 120 nieuwe constructies. Vijf controles
apart vastgelegd. 164 inhoudelijk bruikbaar voor verdere review; 36 twijfelgevallen
uitgesloten van die set. Geen nieuwe docentbesluiten. De auteur deed ook de
inhoudelijke beoordeling en schreef de tweede rolreferentie: geen blinde review.
107 kandidaten vallen buiten de bestaande gesloten veiligheidswoordenbank.
Alle 200 blijven buiten de leerlingexport, inclusief inhoudelijk bruikbare zinnen.

De 100 voorlopig docentgoedgekeurde zinnen, alle historische beoordelingen en
`production.mjs` zijn behouden. De fase-5-behoudstests controleren de historische
bestanden; deze fase schrijft alleen nieuwe bestanden onder `bank/phase6`.
Geen gedeelde sitebestanden, andere labs, workflows of hosting aangepast.

Validatie: 181 Node-tests geslaagd; DOM-simulatie met alle 17 uitlegmodules en
27 oefencellen geslaagd; reproductie, repository- en diffcontrole geslaagd.
Geen browsertests conform AGENTS.md.

Voor vervolg: ontbrekende documenten toevoegen, scope en didactiek afstemmen,
50 zinnen beoordelen met afzonderlijke besluiten per controle, twijfelgevallen
opnieuw ontwerpen in een volgende batch, veiligheidswoordenbank gecontroleerd
uitbreiden en bankintegratie met migratie en expliciete vrijgave uitvoeren.
Browsertests alleen na afzonderlijke opdracht conform AGENTS.md §3/§9.
PR #420 blijft concept. Geen merge of publicatie zonder expliciete toestemming.
