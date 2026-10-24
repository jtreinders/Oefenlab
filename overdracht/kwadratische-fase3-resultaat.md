# Fase 3 — zelfstandig toepassen en contextopgaven

Datum: 24 oktober 2026. Ontwikkelbranch: `feat/kwadratische-fase3-toepassen`.
Basis: `feat/kwadratische-fase2b-generatoren`, commit `296ed65`, Draft-PR #158.
De nieuwe Draft-PR richt zich op de fase-2B-branch. #154, #157 en #158 worden niet
gewijzigd. Geen merge, deployment of publicatie.

## Methode kiezen, onderbouwen en toepassen

Methode kiezen opent standaard **Kiezen en toepassen**. De leerling kiest zelf
een aanpak, kiest een wiskundige reden en kan die in eigen woorden aanvullen.
Daarna volgt een controleerbare methodestap en tenslotte het werkelijk oplossen
van de vergelijking. Alle drie niveaus zijn beschikbaar.

De methodestap hangt af van de keuze:

- Abc: D zelf berekenen.
- Kwadraat afsplitsen: bordje en rechterlid van het volledige kwadraat vormen.
- Worteltrekken: het kwadraat isoleren en de kwadraatwaarde bepalen.
- Ontbinden: de lineaire nulvergelijkingen bij de reële factoren opstellen.

De laatste stap controleert alle verschillende oplossingen exact, inclusief één
of geen reële oplossing. Een geldige maar langere methode blijft correct en kan
zelfstandig goed opleveren. De feedback onderscheidt geldig/efficiënt/geldig maar
mogelijk omslachtig en noemt andere correcte methoden. Niet rechtstreeks
worteltrekken bij een x-term vraagt eerst kwadraat afsplitsen; dat onderscheid uit
de bestaande methodebeoordeling blijft behouden.

De onderbouwing is een gecontroleerde keuze uit wiskundige redenen, passend bij
de methode en de vergelijking. De optionele vrije toelichting wordt bewaard en
getoond, maar niet met trefwoorden als automatisch wiskundig bewijs beoordeeld.
De eerdere keuze-oefening blijft als **Alleen kiezen oefenen** bereikbaar, met haar
bestaande controle en regressietests. Ze wordt niet verwijderd of dubbel gescoord.

## Gemengde reeksen en afronding

Gemengd oefenen biedt per niveau reeksen van veertien opgaven met verschillende
vormen uit de zeven bestaande banken. De volgorde wordt geschud, zonder vaste
methoderotatie. Bij Gevorderd/Uitdaging bevat elke reeks 0/1/2 oplossingsgevallen;
Basis behoudt de vertrouwde gehele oplossingen en de bestaande één-/tweewortelgevallen.
De opgave-instructie toont de positie in de reeks, maar noemt geen methode.
Een hint mag uiteraard een aanpak aanreiken nadat de leerling hulp vraagt.

De leerling kan **Exact**, **Afgerond op 1 decimaal** of **Afgerond op 2 decimalen**
kiezen. De opgave vermeldt expliciet welke vorm wordt gevraagd. Exacte opgaven
houden de bestaande exacte parser; alleen expliciete benaderingsopgaven gebruiken
de decimale controle. Komma en punt zijn toegestaan bij benaderingen. Er wordt
pas aan het einde afgerond. Een correct exact wortelantwoord wordt in een exacte
opgave niet afgekeurd vanwege de introductie van afrondopgaven.

De controle vergelijkt de ingestuurde decimale waarde met de afgeronde doelwaarde,
niet met een brede tolerantie. Extra niet-nul cijfers die van de gevraagde
benadering afwijken zijn fout. Gelijkwaardige notatie zoals 2,5 en 2,50 wordt
geaccepteerd als beide de correcte gevraagde waarde voorstellen.

## Oorspronkelijke contextopgaven

Nieuw onderwerp **Contextopgaven**, met eigen uitleg, twee uitgewerkte voorbeelden,
foutbespreking en drie reeksen op elk niveau:

1. **Oppervlakte:** korte/lange zijde van een terras; bij Uitdaging ook een pad
   rondom het terras. De onbekende is de korte zijde, niet de oppervlakte.
2. **Beweging:** een expliciet hoogtemodel voor een karretje op een baan, met tijd
   vanaf de start. Er kunnen twee geldige tijden zijn, een negatieve tijd die
   afvalt of een onbereikbare gevraagde hoogte.
3. **Opbrengst:** toegangsprijs en verwacht aantal kaarten; bij Uitdaging een
   prijsverhoging ten opzichte van een bestaande prijs. Het is uitdrukkelijk een
   schattingsmodel, zonder extra eis van een geheel verwacht aantal kaarten.

Elke context heeft vier afzonderlijk gecontroleerde stappen:

- Een vergelijking uit het verhaal opstellen. Er wordt nog geen modelantwoord
  boven de invoer getoond. Equivalente uitgewerkte of nog niet uitgewerkte
  vergelijkingen worden exact herkend.
- Alle algebraïsche oplossingen exact vinden. Een negatieve wortel mag hier
  juist niet voortijdig verdwijnen.
- De geldige waarden kiezen én de domeinselectie onderbouwen. Negatieve lengtes,
  negatieve tijden en verboden prijsverhogingen vallen af; bij opbrengst wordt
  ook het verwachte aantal kaarten op niet-negativiteit gecontroleerd.
- Alleen de geldige uitkomsten geven met de gevraagde eenheid en eventueel
  voorgeschreven afronding. De ingevoerde waarden en gekozen eenheid vormen een
  zichtbare antwoordzin. Vrije proza-antwoorden worden niet semantisch beoordeeld.

Bij geen reële of geen geldige uitkomst gebruikt de leerling `geen`. Basis vraagt
exacte uitkomsten. Gevorderd wisselt exacte en op één decimaal afgeronde eindantwoorden
af; Uitdaging vraagt twee decimalen. De algebraïsche oplossingsstap blijft steeds
exact, ook als de context uiteindelijk om een benadering vraagt.

## Score, hints en behoud

De bestaande stapmotor ondersteunt nu ook geselecteerde redenen/eenheden en lokale
contextcontroles. Een methodekeuze kan pas scoren nadat ook de methodestap en de
oplossingen kloppen. Eén volledige context is één opgave, niet vier losse punten.
Een wiskundige fout, hint of Opnieuw maakt de afronding goed met hulp; een langere
maar geldige aanpak geldt niet als fout. Ongeldige/lege invoer krijgt invoerfeedback
zonder wiskundige beoordeling. Herhalen van een afgeronde reeks telt niet dubbel.

Elke stap heeft vier oplopende hints. Onderwerp-, tab-, niveau-, contexttype- en
antwoordvormwissels bewaren de bestaande invoer, opgave, goedgekeurde stappen,
feedback, eigen toelichting en hulphistorie. De methodekeuze gebruikt haar bestaande
voortgangssleutel; contexten tellen bij de bestaande vergelijkingentotalen. Ook
geblokkeerde localStorage verhindert de nieuwe werkvormen niet. Herladen bewaart
scoretotalen, geen onafgemaakte opgave (bestaande beperking).

## Testopzet en onafhankelijkheid

Nieuwe Node-suite `toepassen.test.cjs`:

- 9.000 contextopgaven: drie typen × drie niveaus × 1.000. De test leidt de
  coëfficiënten onafhankelijk uit de verhaalparameters af, controleert alle
  algebraïsche wortels met afzonderlijke BigInt-breuken en toetst het aantal via D.
  Het domein wordt onafhankelijk opnieuw toegepast, inclusief negatieve lengtes,
  negatieve tijden, de bovengrens bij kaartverkoop en onbereikbare doelen.
- 3.000 methode-opgaven, plus het doorlopen van iedere andere geldige aanpak,
  onderbouwing, efficiëntiesignaal, onjuiste keuzes, een fout na een correcte stap,
  hints en dubbele scores.
- 3.000 gemengde reeksen (42.000 opgaven), met controle op schudding, vormvariatie,
  positie en alle oplossingsgevallen bij de hogere niveaus.
- Exact/afgerond, komma/punt, verkeerde nauwkeurigheid, equivalente modellen,
  ongeldige domeinselecties en foute eenheden.

De nieuwe browsercontrole doorloopt per breedte 72 volledige contexten,
36 methodekeuzes met toepassing en 126 gemengde antwoorden (exact/1/2 decimalen).
Ze controleert foutieve modellen, domeinselecties, eenheden, afronding,
onderbouwingen, geldige omslachtige methoden, scores, behoud en unieke veldnamen.
De nieuwe werkvormen worden ook met geblokkeerde opslag uitgevoerd.
De UI-tests gebruiken taakgegevens voor de correcte invoer; het onafhankelijke
wiskundige bewijs zit in de Node-eigenschapstests hierboven.

Alle eerdere Node- en browserregressies blijven actief. De oude methodekeuzetest
kiest nu expliciet Alleen kiezen oefenen; geen relevante assertions verwijderd.
De navigatietest verwacht terecht negen onderwerpen en toetst ook de nieuwe uitleg.
Historische screenshots uit voorgaande fasen worden niet overschreven.

Alle controles zijn geslaagd. Nieuwe Node-suite: 18/18; bestaande suites:
7/7, 3/3, 2/2, 8/8 en 22/22, plus de losse exact-/methode-/grafiekbronregressies.
Chromium slaagt op 390, 768, 1280 en 1920 px, inclusief geblokkeerde opslag.
De bestaande DOM-massatest draait werkelijk: 7.000 opgaven, 14.018 parseraanroepen,
score `[7016, 7004, 12]`. Geen overloop, consolefouten, externe verzoeken of 404.
Repositorycontrole: 97 HTML-bestanden in orde. Volledige site-browsertest:
exitcode 0, 81 pagina's in orde; alleen de twee bekende overloopwaarschuwingen
buiten dit lab (Schakelingenlab 615 px, practicum 567 px bij 390 px). Die bestanden
zijn niet aangepast. Screenshots van mobiele context/afronding, desktopmethodekeuze
en mobiele gemengde invoer zijn visueel bekeken.

Reproductie: `bronnen/kwadratische-vergelijkingen/TESTPLAN.md`.
Ruwe uitvoer: [fase3-testresultaten](kwadratische-fase3-testresultaten.txt).
Screenshots: [mobiel en desktop](screenshots/kwadratische-fase3/LEESMIJ.md).

## Resterende beperkingen

- De vrije toelichting bij methodekeuze vraagt nog inhoudelijke beoordeling door
  docent/leerling; de automatische controle toetst de geselecteerde wiskundige reden.
- De methodestap controleert één kenmerkende algebraïsche stap en het eindantwoord,
  geen willekeurig volledig uitgeschreven bewijs of handschrift.
- Er zijn drie oorspronkelijke contextfamilies met variabele gegevens. Geen brede
  methodebank of adaptieve leerlijn, en nog geen voortgang per deelvaardigheid.
- De opbrengstcontext gebruikt een continu schattingsmodel. Discrete verkoopaantallen,
  winst met vaste kosten en optimalisatie zijn geen getoetste leerdoelen hier.
- Geen algemene CAS: de bestaande invoergrenzen voor ingewikkelde irrationale
  algebra, wortels van breuken of wortels in noemers blijven gelden. Equivalenten
  met gehele radicanden zijn invoerbaar. Afronding is beperkt tot 1/2 decimalen;
  significante cijfers en meetonzekerheid worden niet geoefend.
- Boekscan, echte Safari/iPhone, schermlezer, volledige WCAG-audit en lesproef
  blijven open. Er wordt geen volledige leerdoeldekking of didactische acceptatie
  geclaimd. De nieuwe PR blijft Draft voor inhoudelijke beoordeling.
