# Integratie- en controleafspraken — methodekeuze

Deze module is een **losse bronmodule** onder `bronnen/kwadratische-methodekeuze/`. Ze is nog niet gekoppeld aan de leerlinginterface en mag niet zelfstandig worden gepubliceerd.

## Wat er nu is
- `generator.js`: kwadratische vergelijkingen, discriminant, reële oplossingensets, aanbevolen en toepasbare oplossingsmethoden, gemengde reeksen.
- `generator.test.js`: deterministische tests voor 0/1/2 oplossingen, volgorde, ongeldige antwoorden en methoden.\n- `exact.js` en `exact.test.js`: eerste symbolische parser en equivalentietests voor exacte antwoorden.
- `generateMixed` spreidt vier oefencategorieën en mengt de volgorde.
- Alternatieve correcte methoden blijven wiskundig correct; efficiëntie is aparte feedback.

## Beperkingen
- Er is nu een **losse eerste exacte antwoordparser** (`exact.js`) met breuken en één wortelterm; deze kan nu uit coëfficiënten exacte oplossingsvormen genereren en beoordelen, maar is nog niet gekoppeld aan `generator.js` of de leerlinginterface.\n- Ondersteunt onder meer `√8 = 2√2`, `(1+√5)/2 = 1/2+√5/2` en volgorde-onafhankelijke oplossingensets. Exacte modus weigert decimale benaderingen; aparte afrondmodus controleert opgegeven decimalen. Complexere algebraïsche expressies, meerdere verschillende worteltermen en wortels in de noemer worden nog niet ondersteund.
- Methodekeuze is een aanbeveling op basis van generatorcategorie; didactische geschiktheid is nog niet onafhankelijk geverifieerd.
- Sommige gegenereerde abc-opgaven zijn ook goed te ontbinden; de classificatie moet verfijnd worden.
- De module registreert nog geen leerresultaten of hints.
- De bestaande modulebasistests zijn op 24 oktober 2026 uitgevoerd in een geïsoleerde JavaScript-runtime met een Node-assert-compatibiliteitslaag: beide testsuites geslaagd. Dit is geen volledige Node-, browser- of CI-test.
- De module is niet geïmporteerd in `site/wiskunde/kwadratische-vergelijkingen/`.

## Integratie na Codex
1. Inspecteer de actuele broncode, testarchitectuur en interface van PR #144.
2. Verifieer de bestaande testresultaten; voer `node bronnen/kwadratische-methodekeuze/generator.test.js` en `node bronnen/kwadratische-methodekeuze/exact.test.js` uit.
3. Koppel `checkQuadraticAnswers(coefficients, antwoorden, "exact" | "afgerond", decimalen)` aan de interface; kies de modus expliciet per opgave. Bepaal daarnaast een gedeeld interfacecontract voor tussenstappen.
4. Integreer in een afzonderlijke, gecontroleerde wijziging zonder parallelle bewerking van Codex-bestanden.
5. Voeg onafhankelijke controle van methodegeschiktheid en misconceptfeedback toe.
6. Werk leerdoelenmatrix bij en voer alle tests uit.

**Niet mergen:** PR #145 is voorbereidende broncode; PR #144 blijft de hoofdapp. Integratie vereist een afzonderlijke review.
