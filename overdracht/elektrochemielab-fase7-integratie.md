# Elektrochemielab – fase 7: integratie en open kwaliteitswerk

## Integratiebranch
`codex/elektrochemielab-integratie-fase7` is gemaakt op de actuele `main`. De bestaande redoxkern uit #194 blijft behouden. Nieuwe code is uitsluitend gekopieerd uit de vier eigen prototypebranches:
- #195: Daniellcel en afzonderlijke oefenkern;
- #197: batterij, accu en PEM-brandstofcel;
- #198: energiedichtheid en rendement;
- #200: energietransitie.

De branch bevat één nieuw `bronnen/elektrochemielab/index.html` als startpunt met vier modulekaarten. De links verwijzen naar de meegekopieerde HTML-bestanden in dezelfde map. Er worden geen verwijzingen naar openbare of productie-URL's verzonnen en er zijn geen bestaande Oefenlab-pagina's gewijzigd.

## Reëel testresultaat
De aanwezigheid van de centrale pagina, vier HTML-prototypes en de belangrijkste bijbehorende modules is via de actuele GitHub-branch bevestigd. De imports zijn relatief en verwijzen binnen dezelfde bronmap.

**Niet uitgevoerd:** volledige Node-testcases, werkelijke desktop-/mobiele browsertests, sitecontrole, toetsenbord- en screenreadertests. Deze branch is dus niet mergeklaar.

## Open didactische en visuele eisen
1. Dit is een **leerroute-hub**, nog geen enkel doorlopend scherm met gedeelde voortgang. Per module wisselt ook de opmaak.
2. De Daniellcel kent nog geen afgeronde, gedocumenteerde browsertest. Controleer expliciet de geometrie van de elektronenanimatie en de KCl-zoutbrug.
3. De prototypes oefenen voor een aanzienlijk deel via meerkeuze of eenvoudige invulvragen. Open examengerichte opgaven, oorzaak-gevolgredeneringen en redoxvalidatie vereisen verdere uitwerking.
4. Energietransitie vergelijkt *fictieve* casusdata. Automatisch wordt alleen de aanwezigheid van de redeneringsonderdelen gecontroleerd, niet de vakinhoudelijke juistheid.
5. Onderzoek of didactische toegankelijkheid, responsive ontwerp, typografie en knoppen aan de gedeelde Oefenlab-ontwerpstandaard voldoen. De bronprototypes gebruiken voorlopig eigen CSS.
6. Maak pas na inhoudelijke review de definitieve bestanden in `site/scheikunde/` en de eventuele tegelregistratie in `site/onderdelen.js`. Vanwege automatische publicatie naar de livewebsite is dit een afzonderlijk vrijgavemoment.

## PR-volgorde en bronbeheer
Deze integratie is **niet** onafhankelijk van de inhoud van #195, #197, #198, #200; de code van die PR's is letterlijk op deze branch overgenomen, zonder ze te mergen. Er mag niet achteraf gedachteloos worden gemerged, omdat dezelfde bestanden dan dubbel worden toegevoegd. Eerst de integratie-PR toetsen en vervolgens één heldere mergevolgorde of het sluiten van vervangen PR's bepalen.

## Eerstvolgende concrete actie
Node-tests en echte browsertests draaien, bekende fouten oplossen, daarna één gedeelde navigatie + voortgang en een uniforme interactieve stijl. Tot die tijd alle prototypes als concept beschouwen.
