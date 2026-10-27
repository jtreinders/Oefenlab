# Controle centrale leeromgeving en labkoppelingen

Controle: 26 oktober 2026. Branch `audit/centrale-leeromgeving`, vanaf opgehaalde
`origin/main` **b13870e8aaf70ce49d56935455955116973d41ac** (PR #245).
Afrondingscontrole op 27 oktober: branch bijgewerkt naar actuele `main`
**bd5c2987e43ac874d4b6d0f485b2e17cb1a7b03f**. De centrale leeromgeving,
gebruikte banken, gedeelde code en hier geregistreerde labs zijn tussen deze
twee commits ongewijzigd; de metingen blijven daarop van toepassing.

Dit is een controleverslag met meetbestanden en herhaalbare scripts. Er is geen
productiecode aangepast, geen tweede leersysteem gebouwd en niets gemerged.

De centrale leeromgeving is bruikbaar, maar nog niet overal correct gekoppeld.
Alle 15 registraties en hun 52 leerdoelverwijzingen bestaan; zes labs hebben een
zichtbare ingang. De ernstigste aangetoonde fout is een lege oefentoets voor
massapercentage. Daarnaast zijn er deeplink-, context- en toegankelijkheidsproblemen.

## Basis en reikwijdte

Gelezen: `AGENTS.md`, `overdracht/ONTWERPSTANDAARD.md`,
`ONTWIKKELAFSPRAKEN.md`, `toetslab.md`, de Toetslab-overdrachten fase 1–4,
de relevante beschrijvingen in `stoffenlab.md`, `massalab.md`,
`bloedsomlooplab.md`, `spijsverteringslab.md`, `krachten.md`, `hefbomen.md`,
`druk.md`, `vergelijkingen.md` en `vlakke-figuren.md`.
Ook geraadpleegd bij afronding: de inmiddels gemergde
`LABINVENTARISATIE-DIDACTISCHE-NAVIGATIE-20261027.md` en
`audit-mobiel-20261026/RAPPORT.md`. Hun 15/6-inventaris wordt bevestigd; dit
verslag vult de centrale strategie- en bestemmingscontrole aan. De eerdere
positieve modalproef bewijst Escape/terugfocus; onze Shift+Tab-proef toont de
afwijkende achtergrondfocus.

Bronnen: alle drie bestanden onder `site/leren/`, de zeven gebruikte
Toetslab-banken en hun formaatbeschrijving, gekoppelde labbestanden en scripts,
`site/terug.js` en de gedeelde CSS (alleen gelezen).
Oudere overdrachtstatussen zijn niet leidend boven de huidige bestanden op main.

Chromium via Playwright op een lokale HTTP-server; per lab een schone browsercontext
op 1280×900 en 390×900. Per leerdoel alle beschikbare strategieën geopend en de
vier stappen van begeleid inoefenen doorlopen; per lab een planning aangemaakt,
alle sessiestartknoppen aangeklikt en de originele lab-teruglink gevolgd.
Losse functietests onderzoeken invoer, feedback, opslag, agenda-export en dialoog.
Dit is geen volledige inhoudelijke certificering van iedere vraag of een volledige
WCAG-audit. Safari/iOS, fysieke touchapparaten, schermlezers, echte agenda-import en
printeruitvoer zijn niet getest. Geen live hosting-/publicatiecontrole.

## Registraties en zichtbare ingangen

Alle bestanden hieronder bestaan. Alle zes zichtbare ingangen zijn gewone
`<a href>`-links met de juiste `?lab=`-waarde, zonder `role="tab"`.
Ze zijn zichtbaar op beide geteste schermbreedten. ‘Zo leer je dit’ is dus een
aparte ingang en geen vierde werkvormtab.

| Lab-ID | Bestand binnen `site/` | Leerdoelen | Zichtbare ingang |
|---|---|---:|---|
| stoffenlab | scheikunde/stoffenlab.html | 9 | ja |
| scheidingslab | scheikunde/scheidingslab.html | 3 | ja |
| deeltjeslab | scheikunde/deeltjeslab.html | 5 | ja |
| meetlab | scheikunde/meetlab.html | 2 | nee |
| formulelab | scheikunde/formulelab.html | 2 | ja |
| reactielab | scheikunde/reactielab.html | 1 | ja |
| massalab | scheikunde/massalab.html | 1 | ja |
| bloedsomlooplab | biologie/bloedsomloop/bloedsomlooplab.html | 5 | nee |
| spijsverteringslab | biologie/spijsvertering/spijsverteringslab.html | 2 | nee |
| krachten-tekenen | natuurkunde/krachten/krachten-tekenen.html | 3 | nee |
| krachten-samenstellen | natuurkunde/krachten/krachten-samenstellen.html | 1 | nee |
| hefbomen-katrollen | natuurkunde/hefbomen-katrollen.html | 2 | nee |
| druk | natuurkunde/druk.html | 1 | nee |
| vergelijkingen | wiskunde/vergelijkingen/index.html | 9 | nee |
| vlakke-figuren | wiskunde/vlakke-figuren/index.html | 6 | nee |

De labkeuzepagina maakt alle 15 registraties bereikbaar. Een onbekende lab-ID
valt volgens de code terug op die keuzepagina. De bronzoekactie door alle HTML/JS
vond geen overige verwijzingen naar de centrale leeromgeving vanuit labs.
Nieuwe, niet-geregistreerde labs krijgen in dit verslag geen automatische koppeling:
daarvoor is eerst passende bankinhoud nodig.

## Leerdoelen en inhoud

De zeven banken bestaan en laden: `stoffen-en-mengsels`, `stoffen-en-deeltjes`,
`hart-en-bloedvaten`, `voeding-en-vertering`, `krachten`, `vergelijkingen` en
`vlakke-figuren`. Geen ontbrekende of dubbele lab-ID aangetroffen.
Alle 52 gekozen leerdoelverwijzingen bestaan en hebben vragen/templates.
`banken.json` geeft per lab en doel de volledige tekst, bank, vraagtypen,
aantallen en labbestemming.

De onderwerpkeuze past op hoofdlijnen: stofeigenschappen/mengsels bij Stoffenlab,
scheiden bij Scheidingslab, atoombouw/ionen bij Deeltjeslab, eenheden/percentages bij
Meetlab, zout- en molecuulnamen bij Formulelab, reactievergelijkingen bij Reactielab,
molecuulmassa/massapercentage bij Massalab, organen/vertering bij Spijsverteringslab,
omloop/hart/bloed/transport/afweer bij Bloedsomlooplab en de overeenkomstige
natuurkunde- en wiskundedoelen bij die labs. De selectie is geen volledige dekking
van alle labinhoud en bevat geen niveaukeuze in de centrale leerhulp.

De drie generatieve banken worden bewust alleen voor hun doelen geladen; voor de
toets verwijst de leerhulp naar het bestaande Toetslab. De Proxy-stubs in `leren.js`
zijn geen generatoren. Ze leveren in de geteste routes geen JavaScript-fout op.
De oude vaste banken ondersteunen hier slechts zes vraagtypen. Vooral rekenen en
open redeneringen vallen daardoor deels buiten de centrale oefentoets:
Stoffenlab/dichtheid heeft bijvoorbeeld 16 bankvragen maar slechts één bruikbare
centrale vraag; Meetlab/massapercentage heeft vier bankvragen en nul bruikbare.

## Reproduceerbare bevindingen en minimale voorstellen

### 1. Hoge prioriteit: lege oefentoets bij massapercentage

Open `leren/index.html?lab=meetlab`, selecteer alleen massapercentage en klik
**Oefentoets**. Resultaat: uitsluitend de kop ‘Oefentoets’, zonder vraag,
feedback of vervolglink (`functieresultaten.json`, `lege_toets`).
`bruikbareVraag()` sluit `bereken` en gegroepeerde vragen uit; alle vier vragen
voor `stoffen-en-mengsels:procent` vallen af. `beschikbaar()` controleert deze
lege pool niet en `toets()` keert zonder melding terug.

Minimaal voorstel binnen `site/leren/leren.js`: toon bij een lege lokale pool een
begrijpelijke melding met een link naar de bestaande juiste Toetslab-bank, of
schakel de strategie uit met reden. Geen berekenmotor kopiëren. Test dit doel,
een gemengde selectie en een gewone niet-lege toets als regressie.

### 2. Middelhoge prioriteit: negen geregistreerde labs missen hun ingang

Open de negen met ‘nee’ gemarkeerde labs op desktop of mobiel. Er staat geen
zichtbare link ‘Zo leer je dit’. De registratie alleen maakt de centrale hulp
niet vindbaar vanuit die labs. Bewijs: `browserresultaten.json` → `labknoppen`.

Voorstel: pas na controle/reparatie van de bestemmingen per lab één losse link
naast de werkvormen toevoegen; voor submappen is het pad `../../leren/index.html`.
Dit vergt labwijzigingen en is hier uitsluitend voorstel, geen uitvoering.

### 3. Middelhoge prioriteit: stapnaam garandeert geen juiste werkvorm

Open `leren/index.html?lab=bloedsomlooplab`, kies één doel en volg begeleid
inoefenen naar **Open het oefenen**. De gegenereerde URL eindigt op `#oefen`,
maar `bloedsomloop-app.js` leest bij openen alleen de opgeslagen `tab`, niet dit
fragment; een verse context opent Uitleg. De verwachte tab heet daar `oefenen`.
Bij Spijsverteringslab bestaat wel ondersteuning voor `#oefen` bij laden.

Ook de uitlegstap voor Formulelab en Massalab verwijst naar de kale lab-URL,
die in een verse context op Oefenen opent. Bij Druk en Hefbomen/katrollen is de
omgekeerde route zichtbaar: ‘Open het oefenen’ verwijst naar dezelfde kale URL
als uitleg en opent aanvankelijk Uitleg. De pagina bestaat, de bedoelde stap
wordt niet automatisch geopend.

Voorstel: per lab eerst het ondersteunde navigatiecontract vastleggen. Waar
bestaande parameters/fragments werken alleen de centrale configuratie aanpassen.
Waar het lab nog geen deeplink ondersteunt, voorlopig expliciet instrueren de
juiste werkvorm te kiezen; labcode alleen met afzonderlijke scope aanpassen.
Test elke bestemming vanaf een verse lading én met eerder opgeslagen tabkeuze.

### 4. Middelhoge prioriteit: Scheidingslab-doelen openen deels Stoffenlab

Open `leren/index.html?lab=scheidingslab`, selecteer ‘zuivere stof en mengsel’ of
‘oplossingen, suspensies en emulsies’, kies begeleid inoefenen en open de uitleg.
`uitlegLink()` neemt de eerste banklink over: `stoffenlab.html?onderdeel=zm` of
`onderdeel=mg`. Ook de oefenstap blijft daar en heeft `tab=uitleg`, omdat deze
registratie geen `oefen`-adapter heeft. Het doel is inhoudelijk verwant, maar de
leerling oefent hierdoor niet vanzelf in het oorspronkelijke Scheidingslab.

Voorstel: expliciet besluiten of dit bedoelde verwante uitleg is; dan benoemen.
Anders gebruikmaken van `LAB.uitleg`-overrides en een bewezen oefenroute binnen
de huidige centrale configuratie. De originele teruglink blijft wel correct.

### 5. Middelhoge prioriteit: planning kan een andere activiteit starten

Bij `leren/index.html?lab=vergelijkingen`: maak een planning tot 16 november
2026 en start een middensessie waarin meerdere vaardigheidsdoelen staan.
`tekenPlan()` vervangt `inoefenen` met meerdere doelen eerst door `flashcards`;
zonder kaarten wordt de fallback vervolgens `toets`. De geplande activiteit
‘Begeleid inoefenen’ opent dus een Toetslab-verwijzing. Bij gemengde sessies
start de knop bovendien alleen de eerste strategiegroep; de tekst noemt nog
andere activiteiten zonder die automatisch op te volgen.

Voorstel: behoud de geplande strategie en laat bij meerdere vaardigheidsdoelen
eerst één doel kiezen, of maak expliciete opeenvolgende taken. Geen nieuw
planningssysteem. Test meerdere vaardigheidsdoelen, gemengde doelen en één doel.
Daarnaast verdeelt `verdeel()` bewust alle labdoelen, ongeacht de actuele vinkjes;
maak dat zichtbaar als een selectie niet bedoeld is om de planning te beperken.

### 6. Middelhoge prioriteit: modale toetsenbordfocus is niet opgesloten

Open vanuit een braindumpvergelijking de uitleg in het labvenster. De focus staat
op ‘Terug naar je leersessie’. Druk herhaaldelijk Shift+Tab. De focus verlaat de
dialoog. Alleen `#app` krijgt `inert`; de door `terug.js` buiten `#app` geplaatste
homepage-link blijft focusbaar. Er is geen focuslus of native `showModal()`.
`aria-modal="true"` alleen houdt de focus niet binnen. Zie `dialoog_focus` in
de navigatiemetingen. Escape in het iframe sluit het venster wel en herstelt de
sessie; de focus krijgt bij sluiten weer een geldige bestemming.

Voorstel binnen de leeromgeving: focuslus en alle achtergrondbediening inert
maken, met herstel na sluiten. Test Tab/Shift+Tab, iframefocus, Escape en
terugfocus. Geen wijziging aan gedeeld `terug.js` nodig.

### 7. Aandachtspunt: Toetslab-overdracht verliest de gekozen doelbeperking

Selecteer bijvoorbeeld alleen Druk en klik Oefentoets. De URL is
`toetslab/toetslab.html?toets=krachten`. De juiste bank wordt geopend, maar de
URL draagt geen leerdoelkeuze over; de leerling krijgt de brede bankinstellingen.
Hetzelfde geldt voor de generatieve wiskundebanken. Dit werkt als bankingang,
maar is niet automatisch een toets uitsluitend over het aangevinkte doel.

Voorstel: eerst in de centrale melding zeggen welke doelen de leerling in
Toetslab moet aanvinken. Een echte doelparameter vergt een afzonderlijke
Toetslab-opdracht; hier geen tweede toetsselectiesysteem bouwen.

## Wat werkt en wat niet volledig bewezen is

- Alle 15 centrale pagina's en originele lab-teruglinks laden. De teruglink
  gebruikt het juiste `LAB.bestand`; hij bewaart geen oorspronkelijk subonderdeel,
  query of fragment. ‘Terug naar het oorspronkelijke lab’ werkt op bestandsniveau.
- Geen pageerrors, 404's of externe verzoeken in de 30 inventarisatieroutes.
  Alle gemeten centrale eindschermen zijn 390 px breed op 390 px viewport;
  ook de afzonderlijk geladen uitleg-/oefenbestemmingen hebben geen gemeten overloop.
  Niet iedere mogelijke vraagfiguur of toekomstige selectie is daarmee afgedekt.
- Braindump: schrijven, klok starten, vergelijken, zelfbeoordeling en gemiste
  kaartjes klaarzetten werken. Tekst blijft bij een tabwissel bestaan. De tekst
  wordt volgens het zichtbare label niet duurzaam opgeslagen.
- Flashcards: omdraaien, beoordelen en lokale kaartplanning werken voor het
  geteste veiligheidsdoel. Niet elk doel heeft kaartjes; de knop vermeldt dan
  terecht waarom hij uitstaat. Generatieve banken hebben hier geen flashcards.
- Vaste oefentoets: antwoord, verplichte zekerheid, nakijken, vervolgvraag en
  resultaat werken in de geteste route. De lege pool is de uitzondering hierboven.
- Begeleid inoefenen: stapwissels en zelfrapportage werken voor alle doelen;
  er is geen automatische controle dat werkelijk drie labopgaven goed gemaakt zijn.
- Planning: sessies verdelen, starten, afvinken en na herladen terugzien werken.
  ICS-download bevat sessies, tijden en duur. Import in agenda-app niet getest.
  Vandaag kan nog als sessiedag worden gepland met een inmiddels verstreken tijd;
  dit is een aanvullend aandachtspunt bij de planner, geen blokkade van export.
- Leerdoelkeuze, kaartstaat en planning blijven lokaal bewaard. Met een geblokkeerde
  `localStorage` werkt de geteste route zonder fout via het geheugenalternatief.
- De centrale tabs reageren op pijltjestoetsen. Labels, tabrollen en tekstfeedback
  zijn aanwezig. Een volledige contrast-/schermlezercontrole is niet uitgevoerd.
- De algemene repositorycontrole `python3 tools/controleer.py` eindigde met
  **113 html-bestanden gecontroleerd — Alles in orde.** Dat sluit de hierboven
  aangetoonde functionele fouten niet uit. De volledige sitebrede browsertest is
  niet gedraaid; de controle bleef bij de centrale omgeving en gekoppelde routes.

## Voorgestelde uitvoervolgorde en afbakening

Eerst de lege toets afhandelen; daarna de concrete centrale routes en dialoogfocus.
Vervolgens de planningsfallback verduidelijken/repareren. Behoud dezelfde banken,
opslagprefixen, strategieën, vrije navigatie en bestaande labbestanden.
Een toekomstige kleine reparatie-PR binnen `site/leren/` moet gerichte
regressieasserties bevatten voor het gekozen probleem én de werkende buurtroutes.
De scripts hier zijn observatie-/reproductiescripts, geen volledig regressienet.

Daarna pas per lab de negen ontbrekende losse ingangen en eventueel noodzakelijke
lab-deeplinks behandelen, elk met eigen akkoord en relevante labtests.
Geen brede wijziging aan labs, gedeelde CSS, homepage, Straling of Reflections.
In deze opdracht is gekozen voor uitsluitend een documentatie-PR: er zijn meerdere
problemen op de grens tussen centrale configuratie, banken en labnavigatie, dus
geen stilzwijgende reparatie van labs of verruiming van de opdracht.

## Herhalen

Vanuit de repositoryroot, met Node, Python, Playwright en `/usr/bin/chromium`:

```sh
node overdracht/controle-leeromgeving/banken.cjs
python3 overdracht/controle-leeromgeving/controle.py
python3 overdracht/controle-leeromgeving/functies.py
python3 overdracht/controle-leeromgeving/navigatie.py
python3 tools/controleer.py
```

De scripts starten zelf een tijdelijke lokale HTTP-server. De testdatum is
26 oktober 2026; de planningsvoorbeelden gebruiken 16 november 2026. Bij later
herhalen moet die datum naar een toekomstige toetsdatum worden aangepast.
`browserresultaten.json`, `banken.json`, `functieresultaten.json` en
`navigatieresultaten.json` zijn de vastgelegde waarnemingen. Toetsvolgorde en
flashcardvolgorde zijn willekeurig; exacte scores/kaart-ID's kunnen verschillen.
