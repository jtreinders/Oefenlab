# Rekenlab fase 3A — didactische acceptatie en leerlingproef

Werkkaart: **Ter controle**. Eigen branch `codex/rekenlab-fase3a-leerlingproef`, basis main `afdab62` inclusief PR #121. Geen merge of publicatie; geen nieuwe generatoren of productiewijzigingen.

Het proefpakket bevat een [acceptatietestplan](rekenlab-fase3a/acceptatietestplan.md), [docentprotocol voor vijf leerlingen](rekenlab-fase3a/docentprotocol.md), [anoniem observatieformulier](rekenlab-fase3a/observatieformulier.md), [risico-/bevindingenrapport en GO/NO-GO](rekenlab-fase3a/bevindingen.md), [visuele beoordeling](rekenlab-fase3a/visuele-beoordeling.md) en [testverslag](rekenlab-fase3a/testresultaten.txt).

De [geautomatiseerde acceptatie](../bronnen/rekenlab/fase3a/acceptatie.mjs) levert 180 profielroutes / 3.960 antwoorden en 2.275 onafhankelijk gecontroleerde generatorgevallen. Alle 36 vaardigheden en vijf tiers staan in de [455 controlevoorbeelden](rekenlab-fase3a/opgavensteekproef.md). Productie is read-only met main vergeleken: 85/85 uitvoerbare bestanden gelijk. De bestaande decimalenbrowsertest heeft uitsluitend aanvullende foutdiagnostiek en een optionele breedtefilter gekregen.

**Beperkt GO voor een kleine begeleide proef op de geteste Chromium-route. NO-GO voor onvoorwaardelijke verbreding** tot de vijf observaties, fysieke mobiele en WebKit/Safari-controle en inhoudelijke beslispunten zijn afgerond. Een eerste browser-time-out is in twee vervolgproeven niet gereproduceerd; oorzaak blijft onbekend. Geen echte leerlingproef uitgevoerd, geen leerlinggegevens opgeslagen. Grotere didactische wijzigingen staan uitsluitend als voorstellen in het bevindingenrapport.
