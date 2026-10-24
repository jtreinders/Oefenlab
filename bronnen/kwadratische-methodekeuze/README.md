# Integratie- en controleafspraken — methodekeuze

Deze module is een **losse bronmodule** onder `bronnen/kwadratische-methodekeuze/`. Ze is nog niet gekoppeld aan de leerlinginterface en mag niet zelfstandig worden gepubliceerd.

## Wat er nu is
- `generator.js`: kwadratische vergelijkingen, discriminant, reële oplossingensets, aanbevolen en toepasbare oplossingsmethoden, gemengde reeksen.
- `generator.test.js`: deterministische tests voor 0/1/2 oplossingen, volgorde, ongeldige antwoorden en methoden.
- `generateMixed` spreidt vier oefencategorieën en mengt de volgorde.
- Alternatieve correcte methoden blijven wiskundig correct; efficiëntie is aparte feedback.

## Beperkingen
- Alleen numerieke oplossingen: exacte wortelvormen en equivalentie van symbolische uitdrukkingen nog niet ondersteund.
- Methodekeuze is een aanbeveling op basis van generatorcategorie; didactische geschiktheid is nog niet onafhankelijk geverifieerd.
- Sommige gegenereerde abc-opgaven zijn ook goed te ontbinden; de classificatie moet verfijnd worden.
- De module registreert nog geen leerresultaten of hints.
- De tests zijn in de GitHub-connectoromgeving nog niet daadwerkelijk uitgevoerd.
- De module is niet geïmporteerd in `site/wiskunde/kwadratische-vergelijkingen/`.

## Integratie na Codex
1. Inspecteer de actuele broncode, testarchitectuur en interface van PR #144.
2. Verifieer de bestaande testresultaten; voer `node bronnen/kwadratische-methodekeuze/generator.test.js` uit.
3. Bepaal een gedeeld interfacecontract voor exacte oplossingen, numerieke benaderingen en tussenstappen.
4. Integreer in een afzonderlijke, gecontroleerde wijziging zonder parallelle bewerking van Codex-bestanden.
5. Voeg onafhankelijke controle van methodegeschiktheid en misconceptfeedback toe.
6. Werk leerdoelenmatrix bij en voer alle tests uit.

**Niet mergen:** PR #145 is voorbereidende broncode; PR #144 blijft de hoofdapp. Integratie vereist een afzonderlijke review.
