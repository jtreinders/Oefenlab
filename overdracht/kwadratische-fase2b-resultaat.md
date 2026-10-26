# Fase 2B — uitbreiding oefengeneratoren

Datum: 24 oktober 2026. Ontwikkelbranch: `feat/kwadratische-fase2b-generatoren`.
Integratiebasis: `feat/kwadratische-fase2a-tussenstappen`, commit `a3ecd5a` (PR #157).

## Controle afhankelijkheden

GitHub is vóór wijzigingen gecontroleerd: #154 staat Draft/open op `b2fdf6d`;
#157 staat Draft/open op `a3ecd5a`, gericht op de fase-1-branch. #157 heeft geen
latere commits, opmerkingen of reviews. De fase-2A-implementatie en het testbewijs
zijn technisch afgerond; inhoudelijke acceptatie is nog niet vastgelegd. Dit is
geen claim dat Draft gelijkstaat aan acceptatie. Fase 2B staat op een aparte branch
boven die stabiele commit en wijzigt #157 niet. De nieuwe Draft-PR richt zich op
de fase-2A-branch. Geen merge, deployment of publicatie.

## Wat is uitgebreid

Zeven oefencategorieën: herleiden, bordjes, gemeenschappelijke factor, merkwaardige
producten, ontbinden, kwadraat afsplitsen en abc-formule. Gemengd oefenen kiest
hieruit zonder de methode te tonen. Nieuwe `niveaus.js` bouwt op de bestaande
basisgeneratoren; `rekenen.js` en `exact.js` blijven ongewijzigd.

- **Basis:** vertrouwde vormen met gehele oplossingen, inclusief bestaande
  volledige kwadraten en één oplossing waar die al voorkwamen.
- **Gevorderd:** niet-gehele rationale oplossingen, gebroken coëfficiënten,
  irrationale oplossingen en 0/1/2 reële oplossingen waar passend bij het onderwerp.
- **Uitdaging:** daarnaast eerst herleiden, termen aan beide kanten en breuken
  wegwerken. Meerdere bewerkingen en antwoordcomplexiteit bepalen de moeilijkheid;
  de getallen blijven bewust klein (geteste gehele normalisatiecoëfficiënten ≤ 100).

Ontbinden en gemeenschappelijke factoren krijgen rationale oplossingen; ze geven
geen onmogelijke opdracht om een vergelijking zonder reële wortels in reële lineaire
factoren te ontbinden. Gemeenschappelijke-factoropgaven hebben terecht c = 0.
Merkwaardige producten zijn volledige kwadraten of verschillen van kwadraten.
Bordjes houden hun herkenbare kwadraatvorm, met bij Uitdaging ook een constante
aan beide kanten. Bij afsplitsen, abc, herleiden, bordjes en gemengd komen ook
irrationale wortels en negatieve discriminanten voor.

De niveaukeuze hoort bij deze vergelijkingsreeksen. De bestaande zelfstandige
Discriminant-, Methodekeuze- en Grafiekwerkvormen blijven beschikbaar zonder nieuwe
niveauknoppen; hun bestaande generatoren en scoreregisters zijn behouden.

## Exact rekenen en tussenstappen

De opgave bewaart de zichtbare linker- en rechterkant met exacte rationale
coëfficiënten. Een equivalente gehele normalisatie dient als basis voor de
bestaande exacte oplossingscontrole. Dit verandert de oplossingen niet; het
numerieke discriminantgetal kan door schalen veranderen, het teken niet.
Exacte antwoorden worden nooit op een tolerantie of afgerond getal beoordeeld.
Er zijn geen nieuwe afrondopgaven toegevoegd.

Fase 2A is doelgericht uitgebreid, niet vervangen:

- Rationale factoren en equivalente geschaalde factoren worden geaccepteerd.
- Worteltrekstappen ondersteunen nu exacte irrationale constanten, bijvoorbeeld
  `2x+1=√3` en `x=(-1+√3)/2`, inclusief verwisselde kanten en volgorde.
- Opgaven die eerst herleid moeten worden krijgen een gecontroleerde beginstap:
  haakjes uitwerken, alles links en breuken wegwerken, met 0 rechts. Gehele
  proportionele vergelijkingen zijn geldig. Daarna staat de gebruikte
  vereenvoudigde vergelijking zichtbaar boven de volgende stappen.
- De bestaande vier hintniveaus en fouten-/scorehistorie blijven functioneren.
  Bij een negatief kwadraat of negatieve D volgt correct geen reële oplossing;
  in de eindantwoordroute gebruikt de leerling het bestaande vakje.

Niveaus hebben aparte sessietoestanden. Een niveauwissel bewaart gedeeltelijke
antwoorden, opgave, feedback, hints en goedgekeurde tussenstappen. Alle velden en
statusblokken hebben unieke namen, ook als meerdere niveaus in geheugen bestaan.
Er blijft één beoordeling en maximaal één goedscore per opgave. Hints, fouten en
Opnieuw betekenen goed met hulp. Totalen blijven na herladen behouden; het bewaren
van onafgemaakte opgaven na herladen is nog geen functionaliteit.

## Testbasis en onafhankelijkheid

`niveaus.test.cjs` test **1.000 opgaven per onderwerp per niveau: 21.000 totaal**.
Elke categorie is een afzonderlijke test. De getoonde vergelijking wordt in de
test onafhankelijk geëvalueerd op vijf x-waarden en vergeleken met de opgeslagen
linker- en rechterkant. De exacte substitutie van wortels gebruikt aparte BigInt-
breuken: zowel het rationale deel als de wortelcoëfficiënt van de uitkomst moet
nul zijn. De discriminant wordt onafhankelijk uit de zichtbare coëfficiënten
berekend; het teken bepaalt 0/1/2 verschillende oplossingen. Equivalentiecontrole
uit de app wordt niet gebruikt als bewijs dat de wortels voldoen.

De test controleert tevens alle tekenvariaties waar zinvol, breukcoëfficiënten,
rationale breukantwoorden, irrationale antwoorden, herleidingsvormen en begrensde
formulelengte. Voor ontbinden, afsplitsen en abc worden ook alle gegenereerde
controleerbare tussenstappen doorlopen. Extra vaste gevallen testen equivalente
irrationale lineaire vergelijkingen en foutieve/dubbele wortelmogelijkheden.

`niveaus-browser.js` beantwoordt per breedte **140 nieuwe eindantwoordopgaven en
60 volledige tussenstapreeksen** via de echte DOM-acties. Het test hints,
zelfstandig/met hulp, 0/1/2 oplossingen, geen dubbele scores, behoud bij niveauwissels
en unieke veldnamen. De tussenstaptest volgt de vier zichtbare hints en gebruikt
het getoonde antwoord van hint 4; dit bewijst de samenhang van hint, formulier en
gradering. Het onafhankelijke wiskundige bewijs staat in de Node-eigenschapstests.

De oorspronkelijke Node- en Chromiumregressies blijven actief, inclusief de
7.000-opgavenmassatest, grafieken, methodekeuze, opslag, geblokkeerde opslag en
zichtbare discriminantopgaven. Het fase-2A-testgeval dat irrationale ontbinding
terecht weigert verwacht nu “rationale wortels” in plaats van “gehele wortels”;
het blijft een echte afwijzingstest. Historische screenshots blijven behouden.

Alle gerichte controles zijn geslaagd op 390, 768, 1280 en 1920 px, zonder
horizontale overloop, consolefouten, externe verzoeken of 404. Node: nieuwe suite
22/22; bestaande suites 7/7, 3/3, 2/2, 8/8 en losse bronregressies geslaagd.
De oude massatest rapporteert 7.000 opgaven, 14.018 parseraanroepen en score
`[7016, 7004, 12]`. Repositorycontrole: 97 HTML-bestanden, alles in orde.
Volledige repository-browsertest: exitcode 0, 81 pagina's in orde; alleen de twee
bekende overloopwaarschuwingen buiten dit lab (Schakelingenlab 615 px, practicum
567 px op 390 px). Deze bestanden zijn niet aangepast.

Screenshots: [mobiel/desktop](screenshots/kwadratische-fase2b/LEESMIJ.md).
Mobiele tussenstappen en desktop gemengd zijn visueel bekeken.

Reproductie: `bronnen/kwadratische-vergelijkingen/TESTPLAN.md`.
Ruwe uitvoer: [testresultaten](kwadratische-fase2b-testresultaten.txt).

## Grenzen en beoordeling

De algebra-invoer is geen algemene CAS. Rationale polynomen tot graad twee blijven
ondersteund. Bij irrationale wortelvergelijkingen werkt een eenvoudige lineaire
x-term per kant met exacte wortelconstanten; ingewikkelder verpakte equivalente
invoer kan om herschrijven vragen, zonder als wiskundige fout te worden geteld.
De exacte parsergrenzen voor wortels in noemers of wortels van breuken blijven
gelden; equivalenten met gehele radicanden en rationale factoren zijn invoerbaar.

De uitbreiding levert oefenbanken, geen volledige leerdoeldekking. Contexten,
domeinrestricties, voorgeschreven afronding, verdere adaptiviteit en voortgang per
vaardigheid blijven vervolgwerk. Directe controle tegen de ontbrekende boekscan,
echte Safari/iPhone, schermlezer en een lesproef blijven open. De eigenaar beoordeelt
de didactiek; de PR blijft Draft.
