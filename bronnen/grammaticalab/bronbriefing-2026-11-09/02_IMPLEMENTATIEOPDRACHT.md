# Codex — Grammaticlab fase 6: brongeïnformeerde uitleg en zinsgenerator

Repository: `jtreinders/Oefenlab`; huidige concept-PR #420 op `feat/nederlands-grammaticalab`. Lees de actuele bestanden in GitHub, `AGENTS.md`, `overdracht/GRAMMATICALAB-FASE5.md`, `overdracht/GRAMMATICALAB-SEMANTIEK.md`, de bank-README en de relevante code vóór wijzigingen. Andere agents kunnen de branch wijzigen: verifieer HEAD en voorkom overschrijven.

## Input

`01_BRONNEN_EN_LEERLIJN.md` (samenvatting van twee schoolboekbronnen, 44 + 16 pagina's), `03_LEERDOELEN.json` (gestructureerde inhoudskaart). De originele pdf's zijn **niet** in de Codex-omgeving. Verzin daarom geen letterlijke bronpassages, voorbeeldzinnen of exacte regels die de briefing niet bevat. De gebruiker heeft een afzonderlijke extractie met 879 ruwe kandidaten om zelf te bewerken; deze mogen niet rechtstreeks in de oefenbank worden opgenomen.

## Werkpakket A — uitleg

1. Inventariseer bestaande uitleg en leerlinginterface; behoud alle bestaande functies.
2. Schrijf **eigen** Nederlandse uitleg voor de bestaande negen onderwerpen (`pv`, `wg`, `og`, `lv`, `mv`, `zn`, `lw`, `bn`, `vn`). Controleer vakinhoudelijke juistheid en consistentie met huidige antwoordmodellen.
3. Per onderwerp: korte definitie, herkenningsstrategie, minstens twee nieuwe contextueel natuurlijke voorbeelden met visuele annotatie, veelgemaakte fout, een controlevraag met inhoudelijke feedback.
4. Gebruik niveaudifferentiatie 1F/2F/3F passend bij de bestaande architectuur; verwissel referentieniveaus niet met formele leerjaarindelingen.
5. Bouw nieuwe leerdoelen (hoofd-/bijzin, betrekkelijke/beknopte bijzin, actief/passief, modaliteit, woordvorming) eerst als **uitbreidingsvoorstel** of aparte niet-gepubliceerde module. Maak geen onbewezen koppeling aan de negen bestaande antwoordmodellen.
6. Test toegankelijkheid, mobiel gedrag en regressie op bestaande oefenstromen voor zover in repo-testbeleid toegestaan.

## Werkpakket B — generator

1. Analyseer bestaande semantische scenario's en constructies. Prioriteer betekenisvolle combinaties boven willekeurige lexicale substitutie.
2. Beperk bijvoeglijke naamwoorden tot informatieve, natuurlijke kenmerken. Introduceer variatie zonder herhaalde 'leerling/docent/schrift'-patronen.
3. Vervang herhaalde naamwoordgroepen door ondubbelzinnige verwijzingen waar dat natuurlijk is; behoud expliciete antecedentregistratie en grammaticale validatie.
4. Bewaak temporele/logische relaties tussen deelzinnen. 'En', 'terwijl', 'nadat', 'omdat' zijn niet onderling uitwisselbaar; voeg causaliteit alleen toe bij een aantoonbaar passende situatie.
5. Bouw nieuwe constructies achter een afzonderlijke feature-flag of kandidaatstatus, met volledige token- en zinsdeelannotatie en onafhankelijke controlemogelijkheid.
6. Genereer 200 **nieuwe** kandidaten, gestratificeerd naar niveau, onderwerp en constructie; maak 50 blinde beoordelingszinnen met volledige ID's, inhoudshashes, herkomst en afzonderlijke antwoordmodellen.
7. Vergelijk antwoorden onafhankelijk van de generator; rapporteer verschillen per grammaticaonderwerp en onzekerheden. Geen automatische docentgoedkeuring.

## Behoud en oplevering

- Behoud 10.000 historische records, 370 eerdere AI-beoordelingen, 100 voorlopig docentgoedgekeurde zinnen, alle hashes, statusvelden, veiligheidsgates en productie-export tenzij een expliciete, afzonderlijk geteste wijziging noodzakelijk is.
- Geen letterlijk boekmateriaal in repo of website. Bronverwijzing mag de boekonderdelen beschrijven, maar niet suggereren dat de boeken vrij herbruikbaar zijn.
- Lever een korte inhoudsmatrix per leerdoel, werkende uitleg voor de negen bestaande onderwerpen, code/tests, kwaliteitsrapport, 50-zinnenbeoordelingsbestand en bijgewerkte overdracht.
- Houd PR #420 concept. **Niet mergen of publiceren** zonder toestemming.
- Indien een noodzakelijk detail ontbreekt in de briefing, documenteer de lacune; vul niet op met verzonnen broninhoud.
