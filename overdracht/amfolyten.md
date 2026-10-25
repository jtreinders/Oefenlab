# Amfolyten 6 vwo – overdracht fase 1

Status: **ontwikkelversie, niet publiceren en niet mergen**. Zelfstandige app: \`site/scheikunde/amfolyten/index.html\`, met \`app.mjs\`. Geplaatst op aparte branch. De eigen startpaginategel wordt pas toegevoegd wanneer de module volledig getest en docent-geaccepteerd is.

## Leerdoelen en scope
Gericht op §17.1 van Chemie Overal 6 vwo:
- herkennen en uitleggen waarom HCO3−, H2PO4− en HPO4²− als zuur én base kunnen reageren;
- beide protonoverdrachtsreacties met water kunnen opstellen;
- gedrag voorspellen uit pKz-waarden en interpretatie van de verdelingsfracties;
- rekenen met de verhouding [base]/[zuur] bij opgelegde pH en de relatie [H3O+]=10^(-pH).

### Wat er nu werkt
Tabs Oefenen, Vrij proberen, Uitleg. Vier begripsvragen met feedback. Instelbare pH tussen 0 en 14, twee zuur-base-systemen, alle protoneringsvormen met relatieve fracties, interactieve grafiek en reactievergelijkingen. Bij het koolzuursysteem is pKz1=6,35 expliciet aangeduid als schijnbaar omdat CO2(aq) en H2CO3 zijn samengenomen.

### Wat er nog ontbreekt
Zelf antwoorden invoeren, veel meer 6-vwo-opgaven en controle van leerboekdekking, volledige pH-solver voor een bereid amfolytmengsel, animatie van protonoverdracht, BINAS-verificatie van alle getallen, volledige browser-/mobiele regressie, kaartplaatje en eigen tegel. Geen hergebruik van buffer-engine zonder verificatie van massabalans/ladingbalans. Volg AGENTS.md en voer tests uit voordat PR ready wordt.

## Technische beperking
De grafiek is een evenwichtsVERDELING bij extern gekozen pH, niet de pH van de oplossing. Activiteitscorrecties en gasuitwisseling ontbreken. Geen externe scripts of CDN. Gedeelde site-stijl en terug.js worden lokaal geladen. Geen bestaande labs gewijzigd.

## Fase 2
1. Broncode en tests organiseren onder bronnen/amfolyten.
2. pKz-dataset volgens gebruikte BINAS-editie controleren.
3. Numerieke 6-vwo-opgaven: Kz, Kb, [H3O+], dominante vorm, dubbelrol, reactievergelijkingen, stap-voor-stap feedback.
4. Volledige massa-/ladingsbalans voor een zelfgemaakte amfolytoplossing (start met fosfaat).
5. Deeltjesvisualisatie plus schematische protonoverdracht.
6. Desktop/mobiel/toegankelijkheid, regressies en onafhankelijke controle.
7. Pas daarna tegel met label Proefversie en merge volgens AGENTS.md.

## Fase 2 – rekenleerpad toegevoegd (25 oktober 2026)
- Zes numerieke opgavetypen (acht gecontroleerde tussenstappen) voor 6 vwo in het tabblad Oefenen.
- Pure rekenmodule `site/scheikunde/amfolyten/rekenen.mjs` en bronkopie `bronnen/amfolyten/rekenen.mjs`.
- Nieuwe UI `reken-ui.mjs` met antwoorden in wetenschappelijke notatie, hints, controle per stap en feedback.
- `bronnen/amfolyten/rekenen.test.mjs`: negen onafhankelijke testgevallen geschreven voor rekenregels, inhoud, foutafhandeling; uitvoering nog vereist.
- Expliciet onderscheid: een opgelegde pH en relatieve verdeling versus berekende pH vanuit een bereid mengsel. Laatste is nog niet beschikbaar.
- Geen browser- of regressietests uitgevoerd en nog geen BINAS-controle. **Niet mergen of publiceren.**
- Nog open: grotere opgavenbank conform §17.1, numerieke solver bij samenstellen, tests uitvoeren, bestanden consistent opbouwen vanuit `bronnen/`, 2D-deeltjesweergave, tegel/kaart na acceptatie.

## Fase 3 – contexten, bereiding en deeltjesmodel (25 oktober 2026)
- Drie nieuwe samengestelde fosfaatcontexten met zes numerieke tussenstappen.
- `site/scheikunde/amfolyten/fosfaat-model.mjs`: volledige fosfaatverdeling met drie pKz-waarden; voor NaH₂PO₄ wordt pH opgelost via fosfaatmassabalans, Na⁺-tegenion, ladingsbalans en waterautoprotolyse. Numerieke grenzen: concentratie 0–3 M (exclusief 0), 25 °C, ideaal gesloten watermodel.
- `site/scheikunde/amfolyten/fosfaat-ui.mjs`: eigen concentratie-invoer en berekende pH, schematische aantallen protoneringsvormen, contextvragen met hints en voortgang per tussenstap.
- `bronnen/amfolyten/fosfaat-model.mjs` en `fosfaat-model.test.mjs`: bronkopie plus 6 testgroepen voor fracties, massa/ladingsbalans, pH-range, invoer en contexten.
- De stippenvisualisatie is nadrukkelijk niet op één schaal met H₃O⁺, OH⁻, water en tegenionen. Geen kinetische reactiemodellering.
- **Open:** tests daadwerkelijk draaien, onafhankelijk chemisch valideren, visuele browsertests, een volwaardige deeltjesanimatie van protonoverdracht, uitbreiding op leerboekniveau, export/bronbuildconsistentie, BINAS-verificatie, leerlingenacceptatie. Dus draft houden, niet mergen en niet publiceren.

## Fase 4 — schematische protonoverdracht in 2D
- Nieuwe module `site/scheikunde/amfolyten/proton-animatie.mjs` en bronkopie onder `bronnen/amfolyten/`.
- Selecteer fosfaat (H₂PO₄⁻) of carbonaat (HCO₃⁻), en of de amfolyt als zuur of als base reageert.
- De getoonde vergelijking en vorm wisselen mee. Proton wordt schematisch overgedragen, met afspelen/pauzeren/reset, pauze bij verborgen tab en respect voor verminderde beweging.
- Nieuwe testbron `bronnen/amfolyten/proton-animatie.test.mjs` met controles van de vier reactierichtingen.
- Bewust geen model van microscopische kinetiek en geen gelijke verhouding van getekende moleculen met werkelijk zeer kleine [H₃O⁺]/[OH⁻]. Deze animatie is een chemisch schema naast de afzonderlijke evenwichtsgrafiek.
- **Openstaande tests:** de Node-tests en Chromium-regressie zijn hier nog niet uitgevoerd. De app is nog een ontwerp-/ontwikkelversie, niet mergen of publiceren.
- **Belangrijk volgende kwaliteitsronde:** de getoonde labels en eindtoestand grafisch chemisch nalopen, broncode voor gehele app onder `bronnen/amfolyten/` synchroniseren, onafhankelijke fosfaatberekening verifiëren en §17.1-opgavenset uitbreiden.

## Kwaliteitsronde 25 oktober 2026
- Fout verholpen: bewegend H⁺ keerde in het oude animatieverloop onbedoeld terug; nieuwe weergave eindigt bij producten en stopt vanzelf, met herstart, pauze en stop bij tabwissel.
- Bron `bronnen/amfolyten/proton-animatie.mjs` is bijgewerkt naar dezelfde inhoud als de siteversie.
- 81 directe JS-controles op de daadwerkelijk uit de branch opgehaalde reken- en reactiefuncties geslaagd. Deze controleren onder andere pH↔[H3O+], verdelingsfracties 0–14, massa- en ladingsbalansen bij zes NaH2PO4-concentraties, vier reactierichtingen en numerieke oefenantwoorden.
- Dit is **geen volledige uitvoering van de Node-testbestanden of browsertests**: de DOM-interactie, mobiele weergave en animatieframes zijn niet onafhankelijk in Chromium getest. Houd de PR draft en laat Codex/CI die alsnog draaien.
- Nog te doen: integraal controleleerpad, vergroten van de examenachtige opgavenbank en docentacceptatie.

## Fase 5 – geïntegreerde vwo-casus
- Drie originele samengestelde casussen met totaal twaalf stappen (keuze van reactie, Kz/Kb, concentratieverhouding, pH, massabalans en interpretatie), in het bestaande Oefenen-tabblad.
- Model: `casussen.mjs` en `casus-ui.mjs`; zuivere modelkopie en Node-tests onder `bronnen/amfolyten/`.
- Antwoordcontrole blokkeert een volgende stap totdat het huidige antwoord correct is; iedere stap heeft een hint en feedback.
- Het rekenen vanuit NaH₂PO₄-bereiding verwijst naar dezelfde fosfaat-solver. Opgaven zijn nieuw geformuleerd, niet gekopieerd uit een boek.
- Verplichte vervolgcontrole: `node --test bronnen/amfolyten/*.test.mjs`, repositorycontrole, Chromium desktop/mobiel, visuele beoordeling; daarna beslist docent over een eigen Proefversie-tegel. De code is nog **niet** integraal getest; PR blijft draft.

## Publicatievoorbereiding – 25 oktober 2026
- Herhaalbare controles toegevoegd: `python3 bronnen/amfolyten/controleer.py` controleert vier gedeelde bron/runtime-modules, alle lokale module-imports en alle scripts in HTML.
- `python3 bronnen/amfolyten/browser-regressie.py` start een lokale HTTP-server en test in Chromium drie weergaven (desktop, tablet, mobiel), pH-berekening, tabs, casussen en protonanimatie; slaat screenshots op.
- Relevante Node-tests: `node --test bronnen/amfolyten/*.test.mjs`. Daarnaast `python3 tools/controleer.py` en de algemene website-browsertest draaien.
- **Nog niet uitgevoerd:** bovenstaande tests, Chromium-screenshots en CI. De repository is privé en de werkomgeving kan haar branchbestanden niet rechtstreeks als checkout uitvoeren; geprogrammeerde tests mogen niet als groen worden gerapporteerd voordat ze zijn gedraaid.
- Blokker: browseracceptatie + Node/websitecontrole, chemische docentacceptatie en centrale tegel/kaartplaatje. PR #202 blijft draft: nog NIET mergen of publiceren.
