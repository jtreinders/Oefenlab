# Rekenlab fase 3A — didactische acceptatie en leerlingproef

**Versiegebonden historie (36 doelen / 2.3.0).** Voor actuele main met 40 doelen en generator 2.4.0 geldt het [bijgewerkte acceptatiepakket](rekenlab-fase3a-40.md). De onderstaande uitkomsten worden niet achteraf naar 40 doelen omgeschreven.

Werkkaart: **Ter controle in PR #174**. Eigen branch `codex/rekenlab-fase3a-leerlingproef`, basis main `afdab62` inclusief PR #121. Geen nieuwe generatoren of productiewijzigingen. De oorspronkelijke oplevering was zonder merge; de vervolgopdracht staat afronding en merge na groene controles toe. Zie [afrondingsverslag](rekenlab-fase3a/afronding.md) en de actuele PR-status.

Het proefpakket bevat een [acceptatietestplan](rekenlab-fase3a/acceptatietestplan.md), [docentprotocol voor vijf leerlingen](rekenlab-fase3a/docentprotocol.md), [anoniem observatieformulier](rekenlab-fase3a/observatieformulier.md), [risico-/bevindingenrapport en GO/NO-GO](rekenlab-fase3a/bevindingen.md), [visuele beoordeling](rekenlab-fase3a/visuele-beoordeling.md) en [testverslag](rekenlab-fase3a/testresultaten.txt).

De [geautomatiseerde acceptatie](../bronnen/rekenlab/fase3a/acceptatie.mjs) levert 180 profielroutes / 3.960 antwoorden en 2.275 onafhankelijk gecontroleerde generatorgevallen. Alle 36 vaardigheden en vijf tiers staan in de [455 controlevoorbeelden](rekenlab-fase3a/opgavensteekproef.md). Productie is read-only met main vergeleken: 85/85 uitvoerbare bestanden gelijk. De bestaande decimalenbrowsertest heeft uitsluitend aanvullende foutdiagnostiek en een optionele breedtefilter gekregen.

**Beperkt GO voor een kleine begeleide proef op de geteste Chromium-route. NO-GO voor onvoorwaardelijke verbreding** tot de vijf observaties, fysieke mobiele en specifieke decimalencontrole op WebKit/Safari en inhoudelijke beslispunten zijn afgerond. Bij afronding is een reproduceerbare testsynchronisatiefout achter een herhaalde time-out gericht hersteld. De allereerste ongediagnosticeerde time-out blijft beperkt reconstrueerbaar. Geen echte leerlingproef uitgevoerd, geen leerlinggegevens opgeslagen. Grotere didactische wijzigingen staan uitsluitend als voorstellen in het bevindingenrapport.
