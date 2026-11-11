# Toetslab: acceptatiecontrole van 96 families

11 november 2026. Eindbasis: actuele `main` **01c60cceef4b8359f6f27ff775675851aa44c92e**
(eerste onderzoeksbasis `5fb86c20bd7600df220dc7965f34d85a37b9ed88`).
De 40 vergelijkingen- en 56 krachtenfamilies zijn gecontroleerd. Twee
beoordelingsfouten zijn gereproduceerd en gericht hersteld. Geen merge of publicatie.

- [Acceptatiematrix: alle 96 families](acceptatiematrix.csv), één rij per familie.
- [Foutenrapport en didactische wensen](foutenrapport.md).
- [Testverslag, reproduceerbaarheid en grenzen](testverslag.md).

De matrix bevat per familie leerdoel, leerjaar, RTTI, type, maximumscore,
antwoordmodel bij seed 2026, correcte/foutieve antwoorden, deelpunten,
didactische beoordeling en testdekking. Het antwoordmodel is een voorbeeld;
de families wisselen hun getallen en soms situatie. `Ja` bij onafhankelijk
gecontroleerd verwijst naar de externe tekst-/SVG-orakels en inhoudelijke
controle, niet uitsluitend naar de ingebouwde validator.

Testcodes in de matrix (alle paden vanaf `bronnen/toetslab/tests/`):

| Code | Test | Wat dit bewijst |
|---|---|---|
| VG | `vergelijkingen.cjs` | Eigen exacte breuken, tekstparser en AST-orakel; vergelijkingen, tabellen, grafieken, keuzes en nu ook modeltussenregels/volgorderegels |
| KR | `krachten.cjs` | Rekenen vanuit vraagtekst/SVG; touwlengte/virtuele arbeid, componenten, momenten, druk; daarnaast begripscontroles |
| VB | `vergelijkingen-browser.py` | Weergave en bediening, zes invoertypen, vier breedtes, toetsmodus, navigatie, geschiedenis, geblokkeerde opslag |
| KB | `krachten-browser.py` | Vijf invoertypen, vier breedtes, muis/touch/pen/toetsenbord, pijlherstel, capture/cancel, zoomen, opslag |
| A | `acceptatie.cjs` | 3.294 expliciet getelde beoordelingsgevallen, systematische afleiders/fout/ongeldig/deel/gevolg van verkeerde eenheid, grenswaarden en twee regressies |
| AB | `acceptatie-browser.py` | Alle 96 families in toetsmodus, oudere geschiedenis behouden, totaalscore/foutanalyse, herhaald inleveren en p02-regressie via echte invoervelden |

VG/KR controleren eerst onafhankelijk het antwoordmodel. A gebruikt daarna
het gecontroleerde model als juiste referentie voor scorercontracten en
verandert antwoorden gericht. Dat zijn aanvullende beoordelingscontroles,
geen tweede onafhankelijk bewijs van hetzelfde antwoordmodel. A voegt wel
onafhankelijke berekeningen van getallen in vier meerkeuzefamilies toe.
Browser-smoketests die `q.a` invullen bewijzen de weergave-/scoreketen, niet
de inhoudelijke correctheid van `q.a`.

Er zijn geen bekende resterende reken- of beoordelingsfouten binnen deze
controles. De beperkingen van browseremulatie, RTTI-oordelen en een statische
clienttoets blijven expliciet onderdeel van het [testverslag](testverslag.md).
