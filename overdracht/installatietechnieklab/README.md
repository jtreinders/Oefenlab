# Installatietechnieklab

Cluster D van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290). [Leerlingingang](../../site/techniek/installatietechnieklab/index.html). De standaardwerkvorm is **Vrij proberen**. Een fragment als `#wisselaar/uitleg` opent de gekozen module en werkvorm. De routes hieronder kunnen worden aangevuld met `/vrij`, `/uitleg` of `/oefenen`.

| ID | Status voor het register | Modulepad | Leerdoel en virtuele storingsproef |
|---|---|---|---|
| T-074 | In ontwikkeling | [Airconditioning](../../site/techniek/installatietechnieklab/index.html#airco/vrij) | Volg de split-unitkringloop, sluit de energiebalans en verklaar minder koelvermogen bij verminderde luchtstroom buiten. |
| T-075 | In ontwikkeling | [Cv-ketel](../../site/techniek/installatietechnieklab/index.html#cv/vrij) | Volg aanvoer en retour, vergelijk condensatiewinst en onderzoek minder circulatie bij een pompstoring. |
| T-076 | In ontwikkeling | [Warmtewisselaars](../../site/techniek/installatietechnieklab/index.html#wisselaar/vrij) | Vergelijk meestroom, tegenstroom en plaatpakket, meet uitgangen en verklaar verlies van warmtedoorgang. |
| T-077 | In ontwikkeling | [Warmtenet](../../site/techniek/installatietechnieklab/index.html#warmtenet/vrij) | Volg warmtebron, leidingen, afleverset en woningen. Koppel grotere temperatuurdaling aan slechtere isolatie. |
| T-078 | In ontwikkeling | [Zonneboiler](../../site/techniek/installatietechnieklab/index.html#zonneboiler/vrij) | Vergelijk instraling, circulatie en opslag. Herken stilgevallen circulatie aan een hete collector en nul debiet. |

## Onderwijs en overlap

- Vmbo volgt componenten, stroomrichting en temperatuurkleuren. Mbo vergelijkt meetreeksen, berekent vermogens en onderbouwt diagnoses. De rekenvoorbeelden in Uitleg geven aanknopingspunten voor hbo, waaronder ε-NTU, exponentieel leidingverlies en vergelijking met de Carnotgrens.
- Uitleg heeft vier stappen per module met een gemarkeerd onderdeel. Vrij proberen heeft drie beginsituaties per module, een voorspeltip, instelbare parameters, gepaarde storingsmetingen en grafieken met tabellen. Oefenen biedt zes vragen per ronde, adaptieve hints en een diagnosetabel op de laatste vraag. De beste afgeronde rondes blijven lokaal bewaard. Vrije instellingen en een actieve ronde blijven tijdens werkvormwissels bewaard.
- [Warmtepomp en koelkast](../../site/techniek/warmtepomplab/index.html) bevat al een algemene aircostand. Het Installatietechnieklab importeert daaruit het toestelprofiel, de warmtewisselaartemperaturen, de energiekern en componentuitleg. De uitbreiding toont de split-unit in een kamer, voegt een tijdsafhankelijke warmtelast en buitenventilatorstoring toe en vergelijkt model-COP en ideale grens.
- [Stoom en warmte](../../site/techniek/stoomlab/index.html) behandelt de omzetting van warmte in arbeid bij stoommachines, Stirlingmotoren en turbines. Cluster D volgt warmte door gebouwinstallaties. [Regeltechnieklab](../../site/techniek/regeltechnieklab/index.html#temperatuur/vrij) behandelt het vergelijken en afstellen van regelaars. Cv en airco gebruiken een ingebouwde aan-uitregeling met hysterese als onderdeel van de installatie.
- Voor bronverwijzingen en modulegrenzen zie ook **Voor de docent** op de leerlingpagina. Storingsproeven bestaan uit fictieve scenario’s en metingen.

## Model en weergave

| Module | Belangrijkste aannames |
|---|---|
| Cv | Gesloten waterkring, constante soortelijke warmte, stationaire radiator met effectiviteit `1 − exp(−UA/C)`, begrensd ketelvermogen en één thermische capaciteit voor de kamer. In het model geeft een HR-ketel onder 55 °C retour extra rendement op bovenwaarde. |
| Wisselaar | Stationaire ε-NTU-relaties voor gelijke en ongelijke warmtecapa­citeitsstromen en een analytisch lokaal profiel. Het platenpakket is tegenstroom met 1,65 maal de ingestelde UA. |
| Net | Elke leiding koelt exponentieel af met lengte en warmtedoorgang. Eén afleverset stelt de wijk voor. Het verschil tussen bronvermogen en wijkafgifte is het verlies in beide leidingen. |
| Zon | De collector absorbeert 72% van de instraling en verliest warmte evenredig met oppervlak en temperatuurverschil. De spiraal draagt warmte over aan één volledig gemengd vat. Een verschilthermostaat stuurt de circulatie. |
| Airco | De bestaande koelkringkern levert de ideale referentie. Het installatiemodel gebruikt een vaste fractie van 30% voor de koel-COP en werkt met één kamertemperatuur. De buitenluchtstoring voegt 8 K toe aan de condensatiebenadering. |

De tijdstap is 10 modelseconden, bij afspelen ongeveer eenmaal per 0,8 echte seconde. Cv, zonneboiler en airco tonen tijdgrafieken. De wisselaar en het warmtenet tonen stationaire temperatuurprofielen langs het traject. De SVG-doorstroming geeft richting en relatieve intensiteit aan. De pijlen leggen geen afstanden op installatieschaal af. Bij verminderde beweging start het beeld gepauzeerd. Een leerling kan het model dan stap voor stap bedienen.

## Gerichte controle

Draai vanuit de repositoryroot:

```sh
node --test bronnen/installatietechnieklab/tests/model.test.mjs bronnen/tests/warmtepomplab.test.mjs
python3 tools/controleer.py
python3 -m http.server 3000 --bind 0.0.0.0 -d site
```

Draai in een tweede terminal met Python Playwright en Chromium:

```sh
python3 bronnen/installatietechnieklab/tests/browser.py
```

De modeltests toetsen balans, monotonie, profielen, schakelgrenzen, instellingenhoeken en storingen. De browserproef omvat alle vijf modules en drie werkvormen op 1280, 390 en 320 px, toetsenbordbediening, pauze en stappen, grafieken, diagnose, een volledige oefenronde, lokaal onthouden voortgang en werken zonder opslag. De PR vermeldt de uitgevoerde controles. De bestaande verplichte workflows gelden ook voor deze branch.

De modellen hebben vaste parameters en vervangen geen ontwerp-, dimensionerings- of veiligheidsberekeningen. De modelgetallen en uitleg zijn nog niet in een les met vmbo-, mbo- of hbo-leerlingen beproefd. De gerichte Chromium-proef dekt geen apart Safari- of schermlezeronderzoek. Volg praktijkbevindingen onder [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).

## Registratievoorstel voor de integratie-PR

Voeg één item toe onder **Techniek → Energie en installaties** in `site/onderdelen.js`. De afbeelding is een 480 × 240 JPEG van de eigen cv-doorsnede. De catalogus heeft geen afzonderlijk mbo-label. De beschrijving vermeldt mbo en de niveaulabels gebruiken vmbo en hoger onderwijs. Genereer na toevoeging van de tegel de sitemap en bijbehorende canonical met `python3 tools/vindbaarheid_site.py`. Werk daarna het blok Over dit onderdeel bij met `python3 tools/over_onderdeel.py` en voer de basiscontrole uit.

```js
{
  vak: "techniek", onderwerp: "installaties",
  titel: "Installatietechnieklab",
  schooltype: "vmbo", hogeronderwijs: true, bouw: "geen", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Kijk in een cv-ketel, warmtewisselaar, warmtenet, zonneboiler en airco.",
  zoektekst: "Volg water en koudemiddel in vijf installaties voor gebouwen. Meet temperaturen en vermogens, lees grafieken en onderzoek storingen. Voor vmbo, mbo en hbo.",
  plaatje: "techniek/installatietechnieklab/tegel.jpg",
  bestand: "techniek/installatietechnieklab/"
},
```

Neem de vijf regels T-074–T-078 uit de tabel over in `overdracht/ideeenregister-techniek.md`, elk met het bijbehorende modulepad en de implementatie-PR. De catalogusstatus blijft *In ontwikkeling* tot JT de tegel vrijgeeft. Zie [#1290](https://github.com/jtreinders/Oefenlab/issues/1290).

### Openbaar logboek

Voeg bij de catalogusregistratie het concept `installatietechnieklab-nieuw` toe aan `overdracht/logboek.json`. Vul bij `prs` de implementatie- en integratie-PR in.

| Veld | Waarde |
|---|---|
| titel | Nieuw: Installatietechnieklab |
| omschrijving | Kijk in vijf installaties voor verwarming en koeling. Volg de warmte, vergelijk metingen en oefen met het herkennen van storingen. |
| vak | `techniek` |
| lab | `techniek/installatietechnieklab/` |
| onderdeel, url | `null` |
| type | `nieuw` |
| status | `concept` |
| publicatiedatum, publicatiebewijs | `null` |
| bewijsbestanden | `techniek/installatietechnieklab/index.html`, `techniek/installatietechnieklab/model.js`, `techniek/installatietechnieklab/app.js`, `techniek/installatietechnieklab/beeld.js`, `techniek/installatietechnieklab/lessen.js` |
