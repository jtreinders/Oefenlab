# Definitieve integratiecontrole PR #150

Datum: 24 oktober 2026. Werkbranch: `integratie/kwadratische-149-148`.
Geteste eindcommit: `d367eb6` (reparaties in `ceddc5e` en `d367eb6`). Dit document vervangt de historische openstaande
integratiecontroles in de eerdere overdrachten; die blijven als historie bewaard.
Geen merge, deployment of publicatie uitgevoerd.

## Reparaties

In `ceddc5e`:

- `browser.py` voert `integratie-browser.js` daadwerkelijk uit, controleert de
  teruggegeven 7.000 opgaven en minstens 14.000 parseraanroepen en drukt bewijs af.
  De test staat dus niet alleen op schijf. Voor de focustest wordt Oefenen zichtbaar gemaakt.
- De overgenomen massatest uit #151 verwachtte dat ongeldige syntaxis een
  beoordeelde fout was. Dat botste met #149 en de huidige app. De test volgt nu
  bewust #149: syntaxisfouten tellen niet; een wiskundig fout antwoord wel.
  Goed na Opnieuw telt met hulp. Geen syntaxisfout als wiskundige fout beoordelen.
- Opnieuw en Volgende wissen `aria-invalid`. Opnieuw zet de focus terug in het
  eerste antwoordvak. Hint en Opnieuw slaan de voortgang direct op, zoals in #151.
- Grafiek: schuiven wist niet langer de hulp-/fouthistorie of de eenmalige
  scoreregistratie. Een afgeronde parabool levert na heen en weer schuiven geen
  extra punten op. Volgende begint een nieuwe, zelfstandig te maken opgave.
- Methodekeuze maakt onderscheid tussen efficiënt, geldig maar omslachtig en niet
  rechtstreeks toepasbaar. Ontbinden met irrationale reële nulpunten wordt
  geaccepteerd, met uitleg dat eerst wortels bepalen omslachtig is. Bij D<0 zijn
  er geen reële lineaire factoren. Rechtstreeks worteltrekken bij een x-term
  vraagt eerst kwadraat afsplitsen, behalve bij een herkenbaar volledig kwadraat. Abc en kwadraat afsplitsen blijven geldig.
  Meerdere methoden kunnen efficiënt zijn; de toevallig gekozen generatorcategorie
  bepaalt niet meer als enige de efficiëntiefeedback.
- Het gecombineerde totaal heet nu 'Beoordeeld of afgerond': vergelijkingen tellen
  vanaf de eerste geldige beoordeling, grafiek/methode pas bij correcte afronding.
  Zelfstandig goed en goed met hulp blijven afzonderlijk en worden eenmaal geteld.

Aanvullend in `d367eb6`: worteltrekken wordt ook geaccepteerd na herkennen van
een volledig kwadraat (D=0), bijvoorbeeld x²+2x+1=0 → (x+1)²=0.
Een aanwezige x-term leidt dus niet automatisch tot afkeuren.

## Uitgevoerde controle

De exacte opdrachten en ruwe uitvoer staan in
`kwadratische-eindcontrole-pr150-resultaten.txt`; reproductie staat in het TESTPLAN.

- Node rekencontroles: 7/7. Zeven categorieën × 1.000 reproduceerbare opgaven,
  vergelijking onafhankelijk op vijf x-waarden geëvalueerd, wortels gesubstitueerd,
  exacte parser, scorepaden en parsergrenzen.
- Node exacte integratie: 3/3. Nogmaals 7.000 generatoropgaven plus vaste gevallen
  voor negatieve getallen/a, breuken, irrationale wortels en 0/1/2 oplossingen.
- Nieuwe Node eindcontrole: 2/2. 4.000 methodeopgaven, geldigheid versus efficiëntie,
  4.000 grafieken, beide richtingen en alle snijpuntaantallen.
- Chromium: alle vijf werkvormen op 390, 768, 1280 en 1920 px; geen horizontale
  overloop, JavaScript-fouten, externe verzoeken of ontbrekende bestanden.
  Enter, Tab, spatie en pijltjes, zichtbare sliderfocus, hints, fouten, herkansen,
  eenmalige scores, behoud bij werkvormwissels en alle drie voortgangsregisters
  na herladen gecontroleerd. Geblokkeerde localStorage verhindert oefenen niet.
- Op elke breedte aanvullend zes vaste grafiekgevallen (omhoog/omlaag × 0/1/2
  snijpunten), vaste assen, sliderdubbeltelling en zelfstandige volgende opgave;
  drie vaste methodesituaties met geldige alternatieven en herkansingsscore.
- Chromium massatest: 7.000 opgaven door de echte DOM-controleactie,
  14.018 parseraanroepen; numerieke oude controle gooit bewust een fout als zij
  wordt gebruikt. Eindscore `[7016, 7004, 12]` inclusief extra fixtures en foutpaden.
- Screenshots van vijf werkvormen op vier breedtes gemaakt in `/tmp/pr150-*`;
  grafiek op telefoon en methodekeuze op desktop visueel bekeken.
- Repositorycontrole: 97 HTML-bestanden, alles in orde.

De losse oorspronkelijke basistests van #145 (exact en methodekeuze) en #146
(grafieken) zijn uit hun ongewijzigde Git-heads in tijdelijke mappen uitgevoerd:
alle drie geslaagd. De volledige repository-browsertest is eveneens werkelijk
uitgevoerd en afgerond met exitcode 0: 81 pagina’s in orde. Alleen de twee bekende
waarschuwingen buiten dit lab: Schakelingenlab (615 px) en practicum (567 px)
op 390 px. Deze bestanden zijn niet aangepast.

Alle gevraagde geautomatiseerde controles zijn geslaagd. PR #150 is technisch
gereed voor samenvoegen via de hieronder gecontroleerde route, na inhoudelijke
beoordeling door de eigenaar. De openstaande handmatige controles blijven
zichtbaar; er is geen release- of publicatiebesluit genomen.

## Behoud en didactiek

#144 en #147 zijn volledige voorouders. #149 (`1004e8b`) is eveneens volledig
opgenomen. `rekenen.js` en `exact.js` zijn ten opzichte van #149 ongewijzigd.
De exacte parser is bytegelijk aan de definitieve module uit #145.
De grafiekrekenmodule is bytegelijk aan #148; de bediening is verbeterd.
Alle bestaande uitlegvoorbeelden en zeven generatoren blijven aanwezig.
De uitlegvoorbeelden en hints zijn algebraïsch gecontroleerd; de getoonde
vergelijkingen worden aanvullend onafhankelijk door de tests geverifieerd.

#151 is inhoudelijk overgenomen, niet als mergecommit: de uitgebreide Node-test
is bytegelijk; de massatest wordt nu werkelijk aangeroepen. Gerichte invoerfeedback,
veldopmaak, toetsenbordfocus, uitleg en het opslaan na hints/Opnieuw zijn behouden.
De bewuste afwijking is de syntaxisfoutscore uit #149, zoals hierboven beschreven.
De nuloplossingenbediening uit #149 blijft behouden; #151 had die nog niet.

Dit lab is bruikbaar voor de gerealiseerde vaardigheden in 3 vwo, maar is geen
bewijs van volledige leerdoeldekking. De zeven generatoren leveren gehele
oplossingen en minstens één reële oplossing. Breuken, irrationale wortels en nul
oplossingen worden via vaste browserfixtures getest, niet door nieuwe oefenbanken.
Contexten, invoer van tussenstappen en aparte discriminantoefeningen ontbreken.
De parsergrenzen uit `kwadratische-integratie-exact.md` blijven gelden.
Herladen bewaart scoretotalen, geen onafgemaakte opgave of vrije grafiekinvoer.
Safari, schermlezer, echte mobiele apparaten en een lesproef blijven handmatig
openstaan; volledige WCAG-conformiteit is niet aangetoond.

## Precieze verwerking van #144–#151

Alle PR's waren bij controle open/concept. Bestaande bases blijven intact.
Aanbevolen volgorde, pas na beoordeling en expliciet merge-akkoord:

1. #145 → main, indien de losse bronmodules/testbestanden bewaard moeten worden.
2. #146 → main, indien de losse grafiekbronmodule/testbestanden bewaard moeten worden.
3. #149 → `feat/kwadratische-integratie-exact` (basis van #147).
4. #150 → dezelfde basis van #147. #150 bevat #149 al; de wijzigingen worden niet dubbel toegepast.
5. #147 → `feat/kwadratische-vergelijkingen-fase1` (basis van #144).
6. #144 → main. De actuele, geteste leerlingapp komt via deze laatste stap in main.
7. #148 en #151 als vervangen door #150 sluiten zonder merge, na beoordeling.
   Niet alsnog hun oudere pagina of tests over de integratie heen kopiëren.

#145/#146 zijn geen vereiste runtime-afhankelijkheden: de benodigde modules zijn
al in de leerlingapp gekopieerd. Hun volledige bron-/testmappen staan niet in #150.
Hun merge voegt alleen die losse bronbestanden toe en verandert de geteste app niet.
De methodebronmodule uit #145 is een historisch zelfstandig prototype; de leerlingapp
gebruikt de didactisch verbeterde `site/.../methodekeuze.js`.

Met `git merge-tree --write-tree` en tijdelijke, niet aan branches gekoppelde
commitobjecten is bovenstaande route doorgerekend, inclusief #145 en #146 vóór
de laatste stap. Alle zes merges zijn conflictvrij. De uiteindelijke app- en
testboom zijn bytegelijk aan de geteste HEAD. Er zijn geen echte merges verricht.
Als #144 eerst naar main gaat, kunnen #149, #150 en #147 daarna nog in dezelfde
onderlinge volgorde verwerkt worden, maar controleer de GitHub-bases opnieuw;
de hierboven gesimuleerde volgorde is de aanbevolen route.

#148 en #151 blind vooraf in de basis mergen is uitdrukkelijk niet conflictvrij:
#148 conflicteert in index, oefening en grafiekoverdracht; #151 in index, browser,
testplan en exacte overdracht. Hun functionaliteit/tests zitten al in #150 met de
hierboven beschreven correcties. De conclusie 'conflictvrij' geldt voor de
opgegeven route en gecontroleerde heads, niet voor elke willekeurige volgorde.
Bij latere commits of squash/rebase de simulatie opnieuw uitvoeren.
