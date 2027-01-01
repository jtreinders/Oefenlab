# Uitleghulp: twee hulpknoppen onder een uitlegstap

Begonnen als proef in zes labs (#2233). Sinds 24-12-2026 geldt dit voor alle labs met leerstof: zie `LABSTIJL.md` §7a. Onder een stap in *Uitleg* kunnen twee knoppen staan:

- **Ik snap het nog niet**: dezelfde stof anders uitgelegd (kleinere stappen, een voorbeeld, een beeld).
- **Leg me meer uit**: echte verdieping (mechanisme, verband, uitzondering, toepassing).

De hulp is vooraf geschreven en vrijwillig. Er klapt niets vanzelf open. Een stap zonder hulptekst krijgt geen knop.
Het labsjabloon (`bronnen/lab-sjabloon/`) heeft de knoppen ook, met één uitgewerkte stap en animatie als voorbeeld.

| Wat | Waar |
|---|---|
| De knoppen, het uitklappen, animaties en terugkomen | `site/gedeeld/uitleghulp.js` (uitleg bovenin het bestand) |
| Relativiteit | `site/natuurkunde/relativiteit/uitleghulp.js` |
| Chemisch evenwicht | `site/scheikunde/evenwicht/uitleghulp.js` |
| Zenuwcellen en impulsen | `site/biologie/zenuwcellen/uitleghulp.js` (via `biologie/labschil.js`, optie `hulp`) |
| Rekenen met complexe getallen | `bronnen/wiskundelab/labs/complexe-getallen/hulp.js` (gebouwd met `bouw.py`); bovenin staat de animatie *De halve draai* |
| Passé composé of imparfait | `site/frans/grammatica/hulp/passe-compose-imparfait.js` |
| Taallabs op `gedeeld/taallab.js` (uitrol #2277): Engels, Frans, Duits en de spellinglabs van Nederlands | `hulp/<lab>.js` naast het databestand (`site/<vak>/<map>/`). Zie *Een taallab* hieronder. `controle.mjs` vindt het lab daarna vanzelf |
| Franse teksten door de eeuwen | `site/frans/teksten-door-de-eeuwen/uitleghulp.js`; de stappen staan in `WALK` in `inhoud.js` |
| Literaire begrippen (Frans) | `site/frans/literaire-begrippen/uitleghulp.js`; de stappen staan in `WALK` in `inhoud.js` |
| Platentektoniek en aardbevingen | `site/aardrijkskunde/platentektonieklab/uitleghulp.js` |
| Aardrijkskunde op `fotolab.js` (begonnen met Vulkanen) | `uitleghulp.js` in de map van het lab; de stappen staan met een `id` in `UITLEG` in `inhoud.js`. Geef in `lab.js` `hulp: HULP` mee aan `startLab`; `controle.mjs` vindt het lab daarna vanzelf |
| Biologie vwo op `labschil.js` (uitrol #2275): Gaswisseling en hemoglobine, Hormonen en regelkringen, Nieren, Afweer, Hart en bloeddruk, Kringlopen en omslagpunten, Vertering, opname en lever, Bloedgroepen en transplantatie, Haarvaten, lymfe en stolling, Zenuwstelsel en reflexen, Zintuigen, DNA kopiëren en lezen, Van DNA naar eiwit, Genen aan en uit, DNA veranderen en veredelen, Dissimilatie, Eiwitten in de cel, Spieren, Fotosynthese van dichtbij, Transport in planten | `uitleghulp.js` in de map van het lab (`site/biologie/<lab>/`), via `lab.js` met optie `hulp` |
| Natuurkunde vwo (uitrol #2275): Energiebanden en halfgeleiders, Kern- en deeltjesprocessen, Natuurwetten en modellen | `uitleghulp.js` in de map van het lab (`site/natuurkunde/<lab>/`); de stappen staan in `REEKSEN` in `index.html` |
| Spectrum van waterstof | `site/natuurkunde/spectrumlab/uitleghulp.js`; de stappen staan in `WALK` in `app.js` |
| Gravitatie, Impuls en botsingen (uitrol #2275) | `uitleghulp.js` in de map van het lab (`site/natuurkunde/<lab>/`); de stappen staan in `REEKSEN` in `index.html`. Bij Gravitatie krijgen de stappen van Newtons kanon hun ID via `kanon('id', …)` |
| Quantummechanica | `site/natuurkunde/quantummechanicalab/uitleghulp.js`; de stappen staan in `lesstof.js`, met de ID als vierde veld van elke stap. De pagina is `natuurkunde/quantummechanicalab.html`: links in de hulp zijn relatief vanaf die pagina |
| Scheikunde havo/vwo (uitrol #2275): Analysetechnieken, Materialen, Bindingen en roosters (stap-ID heet daar `uid`), Energie bij reacties, Industriële chemie, Organische naamgeving, Organische reacties, Reactiemechanismen, Polymeren, Chemie van het leven (`biochemie`), Redoxreacties | `uitleghulp.js` in de map van het lab (`site/scheikunde/<lab>/`); de stappen staan in `WALK` in `app.js` |
| Elektrochemie | `site/scheikunde/elektrochemielab/uitleghulp.js`; de stappen staan in `WALK` in `index.html` |
| Enzymen (uitrol #2275, ronde 8) | `site/scheikunde/enzymen/uitleghulp.js`; de stappen staan in `WALK` in `index.html` |
| Poolvorm en Euler, Vergelijkingen met complexe oplossingen (ronde 8) | `hulp.js` in `bronnen/wiskundelab/labs/<id>/`, met de animaties erboven; daarna `bouw.py`. In `controle.mjs` één regel `wis('Naam', 'id')` |
| Hoger onderwijs, mechanica: Bewegingsvergelijkingen, Potentiële energie en stabiliteit, Draaien van starre lichamen, Statica, Sterkteleer, Demping, koppeling en Lagrange | `uitleghulp.js` in de map van het lab (`site/hoger-onderwijs/<lab>/`), animaties in `hulpbeelden.js` daarnaast; de stappen staan in `WALK` in `uitleg.js`. Deze labs draaien op `gedeeld/stappenlab.js` |
| Hoger onderwijs (ronde 8): Stereochemie, Conformaties, Substitutie en eliminatie | `uitleghulp.js` in de map van het lab (`site/hoger-onderwijs/<lab>/`); de stappen staan in `WALK` in `index.html`. Deze labs hebben zelf al een `HULP` (de hulpstanden bij Oefenen): importeer de teksten als `UITLEG_HULP`, anders start het lab niet. In `controle.mjs` één regel `hoger('Naam', 'map')` |
| Buffers (drie pagina's) | Bron: `bronnen/buffers/uitleghulp.mjs`, `titratie-uitleghulp.mjs` en `bloed-uitleghulp.mjs`; daarna `python3 bronnen/buffers/build.py`. De stappen staan in `STAPPEN` in `uitleg-ui.mjs`, `titratie-uitleg.mjs` en `bloed-uitleg.mjs`. De knoppen komen in `#stap-hulp`; `gedeeld/uitleghulp.js` wordt als gewoon script geladen, zodat de Node-tests blijven werken |
| Amfolyten | Bron: `bronnen/amfolyten/uitleghulp.mjs`; daarna `python3 bronnen/amfolyten/build.py`. Alle amfolyten delen dezelfde zeven stappen en dus dezelfde hulp, met een verzonnen zuur H₂X als voorbeeld |
| Periodiek systeem: ontstaan en grenzen | `site/scheikunde/periodiek-systeem/uitleghulp.js`; de stappen staan in `ONDERDELEN` in `inhoud.js` |
| NaSk-start (uitrol #2276, ronde 1): Starten met NaSk, Veilig werken, Meetinstrumenten, Onderzoeken, Gereedschap en machines | `uitleghulp.js` in de map van het lab; de stappen staan per onderdeel in `UITLEG` in `kern.js`. Starten met NaSk wordt gebouwd: pas `bronnen/nask-startlab/src/uitleghulp.js` aan |
| Dichtheid | `site/natuurkunde/dichtheid/uitleghulp.js`; de stappen staan in `WALK` in `index.html` |
| Rest onderbouw (uitrol #2276, ronde 2): Stoffen (alle niveaus), Scheidingsmethoden, Meten en eenheden | Eén bron: `bronnen/stoffenlab/src/uitleghulp.js`, met de `uid` van de stap als sleutel. De animaties van Stoffen (en van Volume bepalen) staan in `site/scheikunde/stoffen-hulpbeelden.js`; `bronnen/tests/uitleghulp-stoffen.test.mjs` eist er een bij elke hulptekst. Daarna bouwen (`bronnen/stoffenlab/BOUWEN.md`). Volume bepalen (`ev-…`) staat in twee labs |
| Scheikunde vmbo (uitrol #2276, ronde 3): Atomen en ionen, Materiaaleigenschappen | Zelfde bron als Stoffen: `bronnen/stoffenlab/src/uitleghulp.js`; de stappen staan in `deeltjes.js`, `deel3d.js`, `isotopen.js` en `walks.js`. Daarna bouwen. De animaties gebruiken `site/scheikunde/uitlegbeeld.js` (`HULP_BEELD` in `build.py`) |
| Formules en namen, Reactievergelijkingen (ronde 3) | `site/scheikunde/formulelab-uitleghulp.js` en `reactielab-uitleghulp.js`; de stappen staan in `FL_WALK` en `RL_WALK` in de html. Een zelfgekozen stof of reactie gebruikt dezelfde stap-ID's, dus schrijf de hulp zo dat hij bij elke stof klopt |
| Verbranden en blussen, Ontleden en aantonen (ronde 3) | `uitleghulp.js` in de map van het lab (`site/scheikunde/<lab>/`); de stappen staan in `WALK` in `index.html`. In `controle.mjs` één regel `skIndex('Naam', 'map')` |
| Massa en massapercentage (uitrol #2276, ronde 9) | `site/scheikunde/massalab-uitleghulp.js`; de stappen staan met een `uid` in `ML_WALK` in `massalab.html`. In `controle.mjs` één regel `skLos(…)` |
| Zouten, Metalen, Zeep en schoonmaken, Aardolie en kunststoffen, Broeikaseffect (ronde 9) | `uitleghulp.js` in de map van het lab (`site/scheikunde/<lab>/`; Zeep is `schoonmaak`, Aardolie is `koolstof`); de stappen staan in `WALK` in `index.html`. In `controle.mjs` één regel `skIndex('Naam', 'map')`. Zouten voor havo/vwo heeft een eigen bestand: `zouten/vwo-uitleghulp.js`, met de stappen in `vwo-app.js` |
| Reactiesnelheid, Chemisch rekenen, Zuren en basen (uitrol #2276, ronde 14) | Per niveau een bestand in de map van het lab (`site/scheikunde/<lab>/`): `uitleghulp.js` (vmbo) en `vwo-uitleghulp.js` (havo/vwo en hbo/wo). De stappen staan in `WALK` in `index.html` en `vwo-app.js`; Zuren en basen heeft voor 3TL ook `WALK3`. Bij Chemisch rekenen (vmbo) komen de stappen uit `kern.js` en geeft `STAPPEN` in het hulpbestand de ID's per soort voorbeeld |
| Titreren (ronde 14) | `site/scheikunde/titreerlab-uitleghulp.js`; de stappen staan met een `uid` in `TL_WALK` in `titreerlab.html` |
| Hoger onderwijs, elektromagnetisme: Wet van Gauss, Potentiaal en condensatoren, Magnetisch veld van stromen, Inductie en zelfinductie, Wisselstroom met complexe getallen, Maxwell en elektromagnetische golven | Zelfde opzet als bij thermodynamica hieronder |
| Hoger onderwijs, thermodynamica: Kinetische gastheorie, Kringprocessen, Entropie, Fasediagrammen | `uitleghulp.js` in de map van het lab (`site/hoger-onderwijs/<lab>/`), animaties in `hulpbeelden.js` daarnaast; de stappen staan in `WALK` in `uitleg.js`. Deze labs draaien op `gedeeld/stappenlab.js` |
| Hoger onderwijs (uitrol #2275): Spectroscopie, Additie aan alkenen, Aromatische substitutie, Orbitalen en elektronenconfiguratie | `uitleghulp.js` in de map van het lab (`site/hoger-onderwijs/<lab>/`); de stappen staan in `WALK` in `index.html`. Het lab heeft zelf al een `HULP` (de hulpstanden van Oefenen): de teksten worden daarom geïmporteerd als `UITLEGHULP` |
| Logische schakelingen | De stappen staan per niveau in `WALK` in `site/techniek/logische-schakelingen/index.html`, met ID's `sb-…` (Systeembord), `ba-…` (Booleaanse algebra) en `dt-…` (Digitale techniek). Teksten: `uitleghulp-basis.js` (`HULP1` en `HULP2`, ronde 10) en `uitleghulp.js` (niveau 3). Elk niveau heeft een eigen `vervolg` |
| Techniek (uitrol #2276, ronde 10): Verbrandingsmotoren, Stoom en warmte, Warmtepomp en koelkast, Lassen, Besturen met een PLC | `uitleghulp.js` in de map van het lab (`site/techniek/<lab>/`); de stappen staan in `WALK` in `index.html`. In `controle.mjs` één regel `techWalk('Naam', 'map')` |
| Water | `site/natuurkunde/waterlab/uitleghulp.js`; de stappen staan in `WALKS` in `waterlab.js` |
| Cellen | `site/biologie/cellen/cellen-uitleghulp.js` (gewoon script); de stappen staan in `cellen-uitleg.js` |
| Drijven en zinken | `site/natuurkunde/drijvenlab/uitleghulp.js`; de stappen staan in `WALK` in `index.html` |
| Techniek (uitrol #2276, ronde 7): Overbrengingen, Hydrauliek | `uitleghulp.js` in de map van het lab (`site/techniek/<lab>/`); de stappen staan in `WALK` in `index.html`. In `controle.mjs` één regel `techWalk('Naam', 'map')` |
| Lagers, koppelingen en mechanismen, Pompen (ronde 7) | `uitleghulp.js` in de map van het lab; de stappen staan in `steps` per module, met de ID's ernaast in `stapIds`. In `controle.mjs` één regel `machines('Naam', 'map')` |
| Fiets (ronde 7) | `site/techniek/fietstechnieklab/uitleghulp.js`; de stappen staan in `demo` in `proeven.js`, met de ID in het vierde element: `{id:'…'}` |
| Kranen, takels en liften (ronde 7) | `site/techniek/hijstechnieklab/uitleghulp.js`; de stappen staan in `examples` in `content.js`, met de ID als vijfde element van elke stap |
| Techniek (uitrol #2276, ronde 11): Turbines en centrales, Perslucht en pneumatiek, Productielijn en kwaliteit, Draaien, frezen en CNC, Gieten, vormen en 3D-printen | `uitleghulp.js` en `uitleganimaties.js` in de map van het lab; de ID's staan in `stapIds` bij `steps` per module (ook in de losse modulebestanden, zoals `wkk.js`). In `controle.mjs` één regel `machines('Naam', 'map')` |
| Trein en spoor (ronde 11) | `site/techniek/spoorwegtechnieklab/uitleghulp.js`; de stappen staan in `demo` in `proeven.js`, met de ID in het vierde element, net als bij Fiets |
| Techniek (uitrol #2276, ronde 16): Installaties in huis (warmte), Auto, Zonnepanelen, wind en waterstof, Beton, balken en bruggen, Elektrische auto, Procestechniek | `uitleghulp.js` en `uitleganimaties.js` in de map van het lab. Deze labs hebben een eigen `app.js`. De ID's staan in `stapIds`, naast de stappen in `lessen.js`, `lesstof.js` (Beton) of `inhoud.js` (Procestechniek); bij de Elektrische auto per voorbeeld. In `controle.mjs` één regel `techLessen('Naam', 'map', 'bestand', m => onderdelen)` |
| Techniek (uitrol #2276, ronde 17): Schepen, Vliegtuig en helikopter, Robotica, Regeltechniek, Storingzoeken, Sensoren en meettechniek | `uitleghulp.js` en `uitleganimaties.js` in de map van het lab; de ID's staan in `stapIds` (of `STAP_IDS`) in `lessen.js`. Schepen en Vliegtuig delen `werkbank.js`: pas `bronnen/scheepvaart-luchtvaarttechniek/werkbank.js` aan en draai `bouw.py`. Robotica, Regeltechniek en Storingzoeken starten met `start(modules, {hulp: HULP})` uit `mechatronica/lab.js`. Bij Storingzoeken staan de drie ID's in `app.js`, omdat elke installatie dezelfde stappen heeft |
| Biologie onderbouw en vmbo (uitrol #2276, ronde 6): Fotosynthese, Hart en bloedsomloop, Ademhaling, Voortplanting | `uitleghulp.js` in de map van het lab, met de animaties in `hulpbeelden.js` (gewone scripts). De stappen staan met een `id` in `ademhaling-uitleg.js`, `vp-uitleg.js`, `bloedsomloop-uitleg.js` en `bloedsomloop-vwo.js`; bij Fotosynthese is de id het vierde veld van een stap in `lessen` |
| Spijsvertering (ronde 6) | Teksten en animaties los in `site/biologie/spijsvertering/` (`uitleghulp.js`, `hulpbeelden.js`); de stappen staan in `STEPS` in `bronnen/spijsverteringslab/src/d_svs.js`. Daarna bouwen |
| Ecosystemen (ronde 6) | `site/biologie/ecosysteemlab-hulp/`. Elk blok van *Uitleg* heeft een `data-hulp` in `bron/shell.html`; de voedselketen heeft `keten-1`, `keten-2` en `keten-3`. Daarna bouwen |
| Wiskunde (uitrol #2276, ronde 5): Geodriehoek, Oppervlakte, Statistiek, Kans | `site/wiskunde/<lab>-uitleghulp.js` (gewoon script, zet `HULP_…`) en `site/wiskunde/kanslab/uitleghulp.js`; de stappen staan in `STEPS`, `WALKS` of `lessons`. In `controle.mjs` één regel `wisLos(…)` |
| Vlakke figuren (ronde 5) | Bron: `bronnen/vlakke-figuren/uitleghulp.js`, één bestand voor zeven pagina's; daarna `build_vf.py`. Onder een stuk uitlegtekst staat `<div data-hulp="vf-…">` (in `build_vf.py`), de stappen van de speler hebben een `id` in `vf1.js` t/m `vf4.js` |
| Stelling van Pythagoras (ronde 5) | `hulp.js` in `bronnen/wiskundelab/labs/pythagoraslab/`, daarna `bouw.py`. Een lab dat de tekenhulp nodig heeft, zet `"scripts": ["uitlegbeeld.js"]` in `meta.json` |
| Ruimtefiguren, Afronden en omrekenen, Imaginaire getallen (uitrol #2276, ronde 12) | `hulp.js` in `bronnen/wiskundelab/labs/<id>/`, daarna `bouw.py`. In `controle.mjs` één regel `wis('Naam', 'id')` |
| Lijnen en stelsels, Parabolen, Ongelijkheden, Herleiden, Rekenen met letters, Groei (uitrol #2276, ronde 15) | Zelfde opzet als de regel hierboven. Grafieken tekenen met `site/wiskunde/uitlegrooster.js` (`"scripts": ["uitlegbeeld.js", "uitlegrooster.js"]` in `meta.json`) |
| Periodieke functies en machten, Gelijkvormigheid, Sinus/cosinus/tangens (uitrol #2276, ronde 16) | Zelfde opzet: `bronnen/wiskundelab/labs/<lab>/hulp.js` |
| Kwadratische vergelijkingen (ronde 16) | `site/wiskunde/kwadratische-vergelijkingen/uitleghulp.js`. Elk uitgewerkt voorbeeld in `uitleg.js` krijgt een eigen blok; `STAPPEN` geeft de ID's per onderwerp, in de volgorde van de voorbeelden |
| Meetkundig construeren (ronde 16) | `site/wiskunde/construeren/uitleghulp.js` (module). Stappen in `WALK` in `app.js` |
| Staartdelen, Priemgetallen, Klassiek cijferen, Negenproef en elfproef, Klassiek rekenen met breuken, Worteltrekken (uitrol #2277) | `site/rekenen/klassiek-uitleghulp.js` (module), één bestand voor zes labs: `HULP[lab][stap]`. Bij Staartdelen bepaalt `staartStap` de stap-ID uit de som |
| Machten van 10 (uitrol #2277) | `site/natuurkunde/schaallab/uitleghulp.js` (module). De sleutel is de route en het stapnummer uit `routes` in `werkvormen.js`, bijvoorbeeld `kosmos-1`. Voeg je een stap toe, schuif dan de sleutels mee |
| Procenten (ronde 12) | `site/wiskunde/procentenlab/uitleghulp.js`; de stappen staan in `VOORBEELDEN` in `index.html`. De ID's `kaart-…` horen bij twee vaste blokken onder de stappen |
| Koershoekmeter (ronde 12) | `site/wiskunde/koershoekmeter-uitleghulp.js`; de stappen staan in `STEPS` in `koershoekmeter.html`, `koers-kaart` hoort bij de lijst eronder |
| Vergelijkingen oplossen (ronde 12) | Bron: `bronnen/vergelijkingen/uitleghulp.js`, één bestand voor tien pagina's; daarna `build2.py`. Een stuk uitleg krijgt `H('id')` in `build2.py`, een stap van een voorbeeld een `hid` in `p1.js` t/m `pl.js`. De balansmethode zelf (`balansmethode.html`, in een iframe) heeft geen knoppen |
| Natuurkunde (uitrol #2276, ronde 4): Warmte, Magnetisme, Energie en vermogen, Bewegingsdiagrammen | `uitleghulp.js` in de map van het lab; de stappen staan in `WALK` in `index.html` (Bewegingsdiagrammen: `app.js`). In `controle.mjs` één regel `walk('Naam', 'pagina', 'hulpbestand')` |
| Natuurkunde, labs op `gedeeld/stappenlab.js` (december 2026): Elektriciteit in huis, Licht en schaduw, Schakelingen berekenen | `uitleghulp.js` in de map van het lab; de stappen staan in `WALK` in `uitleg.js` |
| Geluid | `site/natuurkunde/geluidlab-uitleghulp.js`; de stappen staan in `WALK` in `geluidlab.html` |
| Druk | `site/natuurkunde/druk-uitleghulp.js`; de teksten staan in `lessons` in `druk.html` (vijf onderwerpen van vier stappen). `STAPPEN` in het hulpbestand geeft ze in dezelfde volgorde een ID. De knoppen komen in `#uitleghulp`, onder de theorie |
| Krachten (uitrol #2276, ronde 8): Veren en krachtmeters | `site/natuurkunde/krachten/veren-uitleghulp.js`; de stappen staan met een `id` in `WALK` en `WALK_VWO`. De pagina is een gewoon script: een module onderaan geeft de teksten door met `VK.hulp(HULP)` |
| Krachten tekenen (ronde 8) | `site/natuurkunde/krachten/krachten-tekenen-uitleghulp.js`. De uitleg is één blad met kopjes: onder elk stuk staat `<div data-hulp="…">`, de module onderaan de pagina vult die |
| Krachten samenstellen, Hefbomen en katrollen (ronde 8) | `krachten/krachten-samenstellen-uitleghulp.js` en `hefbomen-uitleghulp.js` in `site/natuurkunde/`. Eén hulpblok per onderdeel, onder de theorie. Het voordoen in de tekening kiest zelf een opgave en heeft geen eigen knoppen. Hefbomen wordt gebouwd: pas `bronnen/hefbomen/hefbomen-work/` aan |
| Kracht, beweging en energie, Remweg en veiligheid (ronde 8) | `kracht-en-beweging/uitleghulp.js` en `verkeerslab-uitleghulp.js` in `site/natuurkunde/`; de stappen staan in `WALK` in `app.js` en `verkeerslab-app.js` |
| Stroomnet en transformator, Rekenen met formules, Oefenen in Binas, Bruggen en constructies, Elektromotoren (uitrol #2276, ronde 16) | `uitleghulp.js` in de map van het lab (Elektromotoren staat onder `site/techniek/`). Bij het Stroomnet is de id het vierde veld van een stap in `modules.js`; bij Binas staan de id's in `STAP_IDS`; bij de andere drie in `WALK` of `walkStappen()` |
| Lenzen, Radioactief verval, Kernsplijting en kernfusie, Schaal van het universum, Sterren en planeten, Gassen en druk (uitrol #2276, ronde 17) | `uitleghulp.js` in de map van het lab. De id's staan in `WALK` in `index.html`; bij de twee kernlabs in `STAPPEN` in `inhoud.js`. Gassen en druk: teksten in `bronnen/stoffenlab/src/uitleghulp-gas.js` (daarna bouwen), animaties in `site/natuurkunde/gaslab-hulpbeelden.js` |
| Osmose (uitrol #2276, ronde 13) | `uitleghulp.js` en `hulpbeelden.js` in `site/biologie/osmose/`; de id is het vierde veld van een stap in `inhoud.js`. Een les kan in twee niveaus staan: `gaNaarStap` in `osmose.js` zoekt eerst in het gekozen niveau |
| Temperatuurregeling (ronde 13) | `temperatuur-uitleghulp.js` en `temperatuur-hulpbeelden.js` in `site/biologie/ademhaling/`; de id is het vierde veld van een stap in `lessen` in `temperatuur.js`. De knoppen komen eronder met `koppelProefHulp` uit `biologie-proeven/hulpknoppen.js` |
| Sluizen, dijken en polders, Bevolking, Rivier, kust, gletsjer en bodem (ronde 13) | `uitleghulp.js` en `hulpbeelden.js` in `site/aardrijkskunde/waterbouwlab/`, `bevolkingslab/` en `verdieping/`. De ID's staan in `steps` in `inhoud.js` (derde veld), in `lessons.js` en in `step('id', …)` in `inhoud.js`. In `controle.mjs` één regel `aard('Naam', 'map', stappen)`. De pagina `verdieping` heeft vier thema's met samen negen proeven; alle 27 stappen staan in hetzelfde hulpbestand |
| Voetbal, Volleybal, Basketbal, Handbal, Hockey, Korfbal (#2276) | `uitleghulp.js` in `site/lo/<sport>/`; elke kaart in `kaarten` in `inhoud.js` heeft een `id`. `lo/sportapp.js` toont de knoppen (`hulp: HULP` in `app.js`). De animaties maak je met `site/lo/hulpveld.js` (`maakVeld`: spelers en bal in meters op het echte veld) en `site/gedeeld/scenebeeld.js` |
| Sportbewegingen, Tactiek bij teamsporten, Trainen en conditie (#2276) | `uitleghulp.js` in `site/natuurkunde/bewegingsanalyselab/`, `site/natuurkunde/tactieklab/` en `site/biologie/trainingslab/`; de ID's staan in `inhoud.js` en `kaarten.js`. Bij Tactiek geeft `vulAan` elke stap zonder hulp een reden, op basis van de soort stap |
| Teksten lezen, Taal herkennen, Tekstverbanden, Verhalen lezen, Stijlfiguren in gedichten (#2276) | `uitleghulp.js` in `site/nederlands/<lab>/`; de stappen staan in `dias()` in het script van het lab, met de ID in `uid`. Kleine figuren (vel papier, gezicht, huis) staan in `site/nederlands/leesbeeld.js`. In `controle.mjs` één regel `lees5(…)` |
| Bronnen en reclame (#2276) | `site/nederlands/spelling/bronkaarten/uitleghulp.js`; de ID is het derde veld van een stap in `uitleg` in `bronnen-en-reclame-bronnen.js`. Deze pagina draait niet op `taallab.js` |
| Franse literatuur (#2276) | `site/frans/literatuur/uitleghulp.js`; de ID is het vierde veld van een stap in `VERHAAL` in `gegevens.js` |
| Engelse literatuur (#2276) | `site/engels/engelse-literatuur-uitleghulp.js` (gewoon script). Het lab heeft geen *Uitleg*: de knoppen staan onder de blokken van *Overzicht*, in `<div data-hulp="el-…">` |
| Zetels verdelen, Hoe een wet ontstaat, Bestuurslagen, De gemeente, Nieuws en desinformatie, De Rijksbegroting (#2276) | `uitleghulp.js` in `site/maatschappijleer/<lab>/`; de stappen staan in `WALK` (bij de wet: `STAPPEN`) in `index.html`. Test: `bronnen/tests/uitleghulp-maatschappijleer.test.mjs` |
| Grenzen door de tijd, Handelsroutes, Industriële revolutie (#2276), Koude Oorlog (#2896) | `uitleghulp.js` in `site/geschiedenis/<lab>/`; de stappen staan in `lessons` in `oefenen.js`. `app.js` geeft `HULP` door aan `mount()` in `site/geschiedenis/lab.js`, dat de knoppen neerzet. Test: `bronnen/tests/uitleghulp-geschiedenis-weer.test.mjs` |
| Weer en klimaat (#2276) | Bron: `bronnen/weerlab/uitleghulp.mjs`; de stappen staan in `UITLEG` in `didactiek/basis.mjs` (onderzoek *Berg en regen*). Bouw daarna met `python3 bronnen/weerlab/build.py`. De andere onderzoeken hebben geen stappen, dus geen knoppen |
| Topografie | Doet niet mee: dit onderdeel heeft geen *Uitleg*, alleen *Vrij proberen* en *Oefenen*. Het ?-knopje bij de kaart blijft zoals het is (`LABSTIJL.md` §7a) |

## Een lab toevoegen

1. Geef elke uitlegstap een vaste `id` (in Chemisch evenwicht `uid`, omdat `id` daar al de reactie is).
2. Schrijf per stap `snap` en/of `meer`, of `geen: 'reden'`. Richtlijn: ongeveer 100 woorden, B1, één struikelpunt per tekst.
   Verklap nooit het antwoord van een oefenvraag: gebruik eigen getallen.
3. Roep in de tekenfunctie van Uitleg `UitlegHulp.html(id, HULP, { titel, laatste })` aan en daarna `UitlegHulp.koppel({ gaNaar })`.
4. Zet het lab in `LABS` in `controle.mjs`.

Een biologielab op `labschil.js` gaat korter: geef de stappen in `REEKSEN` een `id`, schrijf `uitleghulp.js` in de map van het lab,
geef `hulp: HULP` mee in `lab.js` en zet in `controle.mjs` één regel `bio('Naam', 'map')`. Zet een tabel in een hulptekst in
`<div class="tabelvak">`: dan past hij ook op een telefoon. De opmaak daarvoor staat in `gedeeld/uitleghulp.js` en werkt in elk lab.

Een natuurkundelab met de uitleg in `index.html` (zoals Relativiteit) gaat zo: geef de stappen in `REEKSEN` een `id`, schrijf
`uitleghulp.js` in de map van het lab, importeer `../../gedeeld/uitleghulp.js` en `./uitleghulp.js`, zet `UitlegHulp.html(…)` onder de
tekst van de stap, roep aan het eind van `renderUitleg` `UitlegHulp.koppel({ gaNaar: gaNaarStap })` aan en laat de start
`UitlegHulp.hervat()` lezen. In `controle.mjs` is dat één regel `nat('Naam', 'map')`.

Een scheikundelab met de uitleg in `WALK` in `app.js` (zoals Analysetechnieken en Materialen) gaat zo: geef de stappen in `WALK`
een `id`, schrijf `uitleghulp.js` in de map van het lab, importeer in `app.js` `../../gedeeld/uitleghulp.js` en `./uitleghulp.js`, zet
`UitlegHulp.html(…)` onder de `.wstep` (niet erin: die heeft `aria-live`), roep aan het eind van `renderUitleg`
`UitlegHulp.koppel({gaNaar: gaNaarStap})` aan en laat de start `UitlegHulp.hervat()` lezen. Een stap met `vwo: true` zet bij een sprong
het niveau op vwo. In `controle.mjs` is dat één regel `sk('Naam', 'map')`.

Een lab van Hoger onderwijs met de uitleg in `WALK` in `index.html` (zoals Spectroscopie) gaat zo: geef de stappen in `WALK` een `id`,
schrijf `uitleghulp.js` in de map van het lab, importeer `../../gedeeld/uitleghulp.js` en `{HULP as UITLEGHULP}` uit `./uitleghulp.js`
(de naam `HULP` is in deze labs al bezet), zet `UitlegHulp.html(…)` onder de `.wstep`, roep aan het eind van `renderUitleg`
`UitlegHulp.koppel({gaNaar: gaNaarStap})` aan en laat de start `UitlegHulp.hervat()` lezen. In `controle.mjs` is dat één regel
`hoger('Naam', 'map')`. De oefenvragen van deze labs trekken uit de lijsten in `kern.js` (alle moleculen, alkenen, substraten):
gebruik in de hulp stoffen die daar niet in staan.

Bouwt een lab de uitleg op met DOM-elementen in plaats van met een html-tekst (Quantummechanica), zet de uitvoer van
`UitlegHulp.html(…)` dan in een eigen `<div>` tussen de staptekst en de knoppen *Vorige* en *Volgende*.

Staat de uitleg op één blad met kopjes, of kies je er een onderwerp (Krachten tekenen, Krachten samenstellen, Hefbomen)? Zet dan de ID's in
`STAPPEN` in het hulpbestand en gebruik in `controle.mjs` de regel `blad(…)`. Teken het hulpblok alleen opnieuw als het onderwerp wisselt:
anders klapt open hulp dicht bij elke stap van het voordoen.

Opent een lab bij het laden vanzelf *Vrij proberen* met het losse beginscript (Gravitatie), stuur dan bij het hervatten eerst
`window.dispatchEvent(new Event('keydown'))`: het beginscript slaat zijn klik over zodra het een toets heeft gezien.

Bij eenvoudige stof (onderbouw en vmbo, besluit JT 26-12-2026) is de hulp **spaarzaam**: *Ik snap het nog niet* alleen bij een echt
struikelpunt, in ongeveer 50 woorden; *Leg me meer uit* alleen als er iets verrassends te vertellen is; een stap die alleen iets
benoemt of één duidelijke regel geeft, krijgt geen knop maar een reden (`geen`). Een lab met `UITLEG` per onderdeel in `kern.js`
is in `controle.mjs` één regel `kern('Naam', 'vak/map')`. *Alle uitleg afspelen* (`gedeeld/uitlegbalk.js`) wacht zodra een leerling een hulpknop opent.

### Een taallab

De uitleg van een taallab heeft geen losse stappen. De knoppen staan daarom op drie vaste plekken: `wat` (onder de uitleg en de tabel), elk voorbeeld
(de `id` van het voorbeeld, zoals `vb-apple`) en `zo-doe-je-het` (onder het stappenplan en *Let op*). Heeft het lab een beslisboom, geef dan ook `boom` een reden.

1. Geef elk voorbeeld in `uitleg.voorbeelden` een vaste `id`.
2. Schrijf `hulp/<lab>.js` naast het databestand en zet in het databestand `import HULP from './hulp/<lab>.js';` en `hulp: HULP`.
3. Spaarzaam, met een animatie bij **elke** tekst (JT, 28-12-2026). Gebruik eigen zinnen: de test weigert een zin die ook in Oefenen staat.
4. Teken met `site/gedeeld/taalbeeld.js`. `Z(y, 'he swim +s*2')` zet woordkaartjes op een rij; een kaartje dat zijn naam houdt, schuift naar zijn nieuwe plek
   en springt over een ander heen. Zo zie je een uitgang verhuizen of een woordvolgorde veranderen. Er zijn ruim 70 beeldjes (hond, huis, klok, mond …)
   en een `tijdlijn`. De uitleg staat bovenin het bestand.
5. Draai `node bronnen/uitleghulp/controle.mjs` en `node --test bronnen/tests/uitleghulp-taal.test.mjs`, en bekijk elk beeld.

Het **Grammaticalab** (`nederlands/grammaticalab/`) heeft een eigen `app.js`. Alle hulp staat per onderwerp in `uitleghulp.js` in die map, met vier vaste plekken
(`wat`, `stappen`, `niveau`, `herken`). Knoppen staan alleen onder `wat` (de uitleg) en `herken` (*Zo herken je het*). De test is `bronnen/tests/uitleghulp-grammaticalab.test.mjs`.

**NT2, Gesprekken voeren, Uitspraak en Klankmaker** draaien op `nederlands/taallabs/taal.js`. Een lab geeft `hulp: HULP` mee aan `lab({ … })` en
per uitlegstap de ID in `hulp` bij wat `teken()` teruggeeft. De teksten staan in `uitleghulp.js` naast `app.js`; de test is `bronnen/taallabs/uitleghulp.test.mjs`.
De hulp bij NT2 is in heel eenvoudig Nederlands, zonder vertaling.

### Animaties met `gedeeld/scenebeeld.js`

`SceneBeeld.maak(sleutel, {naam, h, duur, scenes, teken})` maakt een animatie uit een rij scènes `[zin, staat]`. Een staat is een rijtje getallen,
plekken `[x, y]` of teksten; wat je niet noemt, blijft zoals het was. `teken(s, nu)` tekent één moment: de motor schuift de getallen van scène naar
scène en houdt elke zin bij zijn eigen beeld. Er zijn bouwstenen voor een persoon (`mens`, `lijf`), pijl, vink, kruis, denkwolk en kaartje.
Voor een sportveld gebruik je `maakVeld(sport)` uit `lo/hulpveld.js`: je geeft alleen plekken in meters. Een gewone pagina laadt `scenebeeld.js` met een
`<script>`; een module importeert het bestand. Keur elke animatie met `keur()` uit `bronnen/tests/animatie-keuring.mjs`.

### Een technieklab

De technieklabs hebben vier soorten uitleg. Kijk eerst welke het is:

- **`WALK` in `index.html`** (Overbrengingen, Hydrauliek, Verbrandingsmotoren, Stoom, Warmtepomp, Lassen, PLC; allemaal klaar): geef de stappen een `id`, zet `UitlegHulp.html(…)`
  boven de knoppen *Vorige* en *Volgende* en roep `UitlegHulp.koppel(…)` aan onder `const ga2`. Vraag `hervat()` onderaan **één keer** op en bewaar het
  antwoord: een tweede aanroep geeft niets meer.
- **`machines/app.js`** (Pompen, Lagers, Turbines, Perslucht, Productielijn, Draaien en frezen, Gieten): zet per module `stapIds` naast `steps` en in
  `index.html` vóór `start(modules)`: `hulpknoppen(modules, HULP)` uit `techniek/mechanismenlab/uitlegknoppen.js`. `machines/app.js` zelf blijft ongewijzigd.
- **`fietstechnieklab/werkbank.js`** (Fiets, Trein en spoor): geef elke stap in `demo` een `{id:'…'}` als vierde element, importeer in `app.js`
  `gedeeld/uitleghulp.js` en geef `hulp: HULP` mee aan `startLab`.
  Zonder `hulp` verandert er niets.
- **Een eigen `app.js`** (Kranen): volg `renderLesson` en `goToStep` in `hijstechnieklab/app.js`. Voor een lab met `stapIds` naast de stappen
  (Auto, Procestechniek): volg `naarStap` in `procesindustrielab/app.js`.

Bouwstenen voor animaties in de technieklabs staan in `techniek/mechanismenlab/animatiebasis.js` (`maak`, pijl, maatlijn, poppetje).
Getekende voorwerpen staan in `techniek/mechanismenlab/animatiedelen.js`: veer, tandwiel, wiel, auto, hand, vlam, klok, lamp, vat, staaf, grafiek en stromende bolletjes.
`op([a, b, c, d], k)` geeft per beeld een waarde en loopt daar vloeiend tussen.

### Een rekenlab

Rekenen heeft **één knop per vaardigheid** (besluit JT 26-12-2026), niet per stap: de stappenspeler laat de stappen al los zien. De knop
staat direct onder het uitgewerkte voorbeeld, boven *Let op*. `app.mjs` zet hem daar vanzelf; per lab hoef je alleen teksten te schrijven.

1. Zet in `site/wiskunde/rekenlab/uitleg/hulp.mjs` per vaardigheid uit `site/rekenen/labs.js` een `snap` of `geen: 'reden'`.
   Voorbeelden: *Hele getallen*, *Breuken* en *Procenten*.
2. Lees eerst de bestaande uitleg van de vaardigheid. Herhaal die niet: kies het ene punt waar het vaak misgaat en leg dat **anders** uit,
   met iets om je heen (geld, pizza, een reep) en met andere getallen dan in de uitleg en de opgaven. Ongeveer 50 woorden.
3. Maak er een animatie bij, tenzij er echt niets te laten bewegen is (zie *Animaties in Rekenen* hieronder). Reken na dat het beeld bij de tekst klopt.
4. Een sprong in `voorkennis` (`stap`) kan alleen naar een vaardigheid uit hetzelfde lab. Naar een ander rekenlab gaat met `naar`, gerekend
   vanaf `site/rekenen/`. Staat dezelfde vaardigheid ook in het volledige Rekenlab, dan klopt zo'n pad daar niet: gebruik `naar` dus nog niet.
5. Zet het lab in `REKENLABS` in `controle.mjs`. Draai `python3 bronnen/rekenlab/bouw-browser.py`, `sh bronnen/rekenlab/tests/snel.sh` en
   `node bronnen/uitleghulp/controle.mjs`, en bekijk elke tekst op 1280 en 390 px.

### Animaties in Rekenen

**Besluit JT 27-12-2026:** de animaties in de rekenlabs zijn te summier. Ze krijgen zoveel mogelijk aandacht, bij de gewone uitleg
(stappenspeler) én bij de extra uitleg onder de knop. Voortgang en volgorde: #2455. Uitwerking:

- **Laat de handeling zien**, niet alleen het begin en het eind: een pizza wordt gesneden, blokjes schuiven samen, tien staafjes worden één
  honderdveld, een punt loopt over de getallenlijn. Alleen getallen of tekst laten verschijnen telt niet als animatie.
- **Zoveel beelden als de stof vraagt.** Vier is geen norm. Eén denkstap per beeld, en de tekst en het beeld veranderen samen.
- **Som en beeld horen bij elkaar.** Laat zien welk getal bij welk stuk hoort en wat er in de som verandert als het beeld verandert.
- **Onder de knop een ander beeld** dan in de stappenspeler, met eigen getallen. Gebruik `UitlegHulp.animaties` (zie *Animaties*).
  De teksten blijven kort: het beeld doet het werk.
- **Een tweede kleur als er twee dingen zijn** (besluit JT 27-12-2026, `LABSTIJL.md` §8.5): twee getallen, deel en rest, lengte en breedte.
  Gebruik `tint: 2` (oranje) of `tint: 3` (roze) op `stuk`, `taartpunt`, `fiche`, `poppetje` en `springer`, en `vlak: 1`, `2` of `3` op een
  `tekst`, `breuk` of `getal` in de som. Gaat het om één ding, dan blijft alles blauw.
- **Geen versiering.** Elke beweging legt iets uit. De regels uit `LABSTIJL.md` §7a en §8 blijven gelden: pauze, opnieuw, stil bij
  *minder beweging*, leesbaar op 390 px, en geen antwoord van een oefenvraag.
- Een vaardigheid zonder echte animatie krijgt een korte reden in de pull request.

Zo bouw je ze (voorbeeld: *Breuken*, in `site/wiskunde/rekenlab/uitleg/`):

- `bouwstenen.mjs`: een geheel in stukken (`delen`), snijden (`sneden`), tellen (`tel`) en na elkaar bewegen (`beurt`). Een geheel is een
  strook of een taart; dezelfde reeks werkt met allebei. Nieuwe tekenfuncties komen in `beelden.mjs`.
- `beelden-*.mjs`: de stappenspeler. Zet `maat: MAAT` (400 × 240) op de eerste scène, dan is tekst op een telefoon leesbaar. Een scène mag
  een eigen `duur` hebben. Een stuk dat hetzelfde `id` houdt, beweegt vanzelf naar zijn nieuwe plek. `begin` en `fase` staan bij `mengScenes`.
  Pas de `stappen` in de vakuitleg mee aan: altijd één beeld meer dan er stappen zijn.
- Uit `beelden.mjs` ook bruikbaar: `fiche`, `kubus`, `getal` (telt mee tijdens de beweging), `heuvel`, `springer`, `poppetje`; uit
  `bouwstenen.mjs` het honderdveld (`hokjes`) voor procenten en honderdsten.
- Voor sommen: `somrij` zet losse delen van een som op een rij, zodat ze kunnen schuiven en een kleur kunnen krijgen. `kolomsom` rekent
  onder elkaar, met `tinten` per regel.
- Sommen met breuken: `breuksom` (een deel `['id', ['3', '4'], extra]` wordt een breuk). Getallenlijn: `getallenlijn({min, max, per, kort})` geeft
  `items` en `pos(v)`; `hop` springt van x1 naar x2, ook naar links (zet altijd `v:1`, met `begin:{v:0, zicht:1}`). `klok(cx, cy, r, uur, min)` tekent een klok met wijzers, `doos` een balk in scheve projectie en `ovaal` een grondvlak of bol. Een `veelhoek` met `kleur` en `tint` kleurt als een `stuk` en kan van vorm veranderen. Verder `thermometer`, `streep`, `kader` en `metMaat`.
- Een item dat verdwijnt, wordt bovenop getekend. Geef lege vakjes dus `wit:0`, anders dekken ze even de kleur af. Verandert een som van vorm, geef
  de delen dan nieuwe id's: dan vervaagt de oude som in plaats van door de nieuwe heen te schuiven.
- `hulp-animaties-<lab>.mjs`, samengevoegd in `hulp-animaties.mjs`: de animaties onder de knop. Een lijst scènes met elk een korte zin; zet ze met `anim('naam')` in `hulp.mjs`.
- `bronnen/rekenlab/tests/uitleganimaties.test.mjs` controleert aantallen, dubbele id's, of alles op het vel past en of kleur en breuk kloppen.
- Bekijk ook de tussenbeelden, niet alleen het begin en het eind van een stap.

## Een animatie voor meer labs

Hoort een animatie bij meer dan één lab, zet de tekenfunctie en het rekenmodel dan in één bestand naast de labs (voorbeeld:
`site/biologie/tegenstroom.js`, `site/biologie/klepregel.js`, `site/biologie/terugkoppeling.js`, `site/biologie/verdubbelen.js`, `site/biologie/badkuip.js` en `site/biologie/manchetdruk.js`) en laat elk lab haar onder een eigen naam registreren. Hoort ze bij één lab, zet het bestand dan in de map van dat lab
(voorbeelden: `site/scheikunde/evenwicht/spuit.js`, `site/natuurkunde/energiebanden/niveaus-erbij.js`). Verschillen (namen, richting) zijn een
instelling, geen kopie. Houd het model vrij van de DOM, zodat een test elk getal in elk beeld kan narekenen.
Zorg dat de tijden 0, 1/(fasen − 1), … , 1 elk een eigen, af beeld geven: dat zijn de beelden bij *minder beweging*.

## Controleren

```sh
node bronnen/uitleghulp/controle.mjs            # elke stap heeft hulp of een reden, elke link bestaat
node bronnen/uitleghulp/controle.mjs --verslag  # ook de stappen zonder knop, met de reden
```

De controle draait nog niet in GitHub Actions; een workflow aanpassen vraagt akkoord van JT.

## Animaties

**Besluit JT 27-12-2026:** *"Als de woorden een beeld oproepen wil ik dat je probeert een animatie ervan toe te voegen."* Dat geldt ook voor
simpele vergelijkingen (LABSTIJL §7a). Lees elke hulptekst na op zulke woorden. Voorbeelden: `beeldspraak.js` in de map van
*Continenten op drift*, *Gesteentekringloop* en *Vulkanen*. De bouwstenen (hand, pijl, tijdvakken) staan in `site/aardrijkskunde/beeldspraak-basis.js`;
`bronnen/tests/beeldspraak-aardrijkskunde.test.mjs` controleert elk lab met zo'n bestand vanzelf.

- *De driehoek van de lichtklok* (Relativiteit, stap De gammafactor): één heenweg van het licht, getekend voor ongeveer 0,8·c.
  Het lichtpuntje gaat in de stilstaande en in de bewegende klok even snel over het scherm.
- *Tijdlijn* (Passé composé of imparfait): een balk voor wat bezig was, een stip voor één gebeurtenis.
- *Tegenstroom en meestroom* (Nieren, stappen Tegenstroom en Meestroom; Gaswisseling en hemoglobine, stap Tegenstroom): twee buizen
  met een wand ertussen en de concentratie op zes plekken. Eerst dezelfde kant op, dan tegen elkaar in. De code en het rekenmodel
  staan in `site/biologie/tegenstroom.js`; elk lab registreert de animatie met eigen namen bij de buizen (`stroomAnimatie(naam, instelling)`).
  De getallen komen uit het model en zijn vastgelegd in `bronnen/tests/tegenstroom.test.mjs`.
- *De klepregel* (Hart en bloeddruk, stap Diastole): twee drukmeters aan weerszijden van één klep in een buis. De klep gaat open
  zodra de wijzer vóór de klep die erachter passeert, en slaat dicht als hij er weer onder zakt. De code en het rekenmodel staan in
  `site/biologie/klepregel.js`; een lab registreert de animatie met `klepAnimatie(naam, instelling)`. De instelling bevat de namen
  van de twee ruimtes, de klep en de vloeistof, en eventueel andere getallen voor het model (bijvoorbeeld voor een aderklep).
  De drukken komen uit het model en zijn vastgelegd in `bronnen/tests/klepregel.test.mjs`.
- *Het leesraam* (Van DNA naar eiwit, stappen Het begin en Het leesraam verschuift): de zin ZIE DAT DIT KAN NOU zonder spaties, met
  een kader om elk groepje van drie en eronder de telcijfers 1, 2, 3. Eén letter doet niet meer mee: bij *Het leesraam verschuift*
  valt de A van DAT weg en schuiven de letters erna aan, bij *Het begin* wordt de Z overgeslagen en schuiven de kaders op. Daarna
  wordt opnieuw geteld en krijgt elk groepje een oordeel (klopt of onzin). De code en de rekenregel staan in
  `site/biologie/dna-naar-eiwit/leesraam.js`; het lab registreert de animatie met `raamAnimatie(naam, instelling)`. De instelling
  bevat `soort` (`weg` of `laat`), de plek van de letter en eventueel een andere zin. De indeling wordt nergens ingevuld: ze volgt
  uit *elke drie letters begint een nieuw groepje*, en is vastgelegd in `bronnen/tests/leesraam.test.mjs`.
- *Terugkoppeling* (Hormonen en regelkringen, stappen Negatieve terugkoppeling en Positieve terugkoppeling): één kring met vier
  vakken (waarde, meten, regelcentrum, reactie) en een signaal dat drie keer rondgaat. Eerst met omkering: de waarde komt terug bij
  de norm. Dan dezelfde kring zonder omkering: de waarde loopt steeds verder weg. De code en het rekenmodel staan in
  `site/biologie/terugkoppeling.js`; een lab registreert de animatie met `kringAnimatie(naam, instelling)`. De instelling kan de
  getallen van het model veranderen (norm, start, sterkte). De getallen zijn vastgelegd in `bronnen/tests/terugkoppeling.test.mjs`.
- *Verdubbelen* (Afweer, stap De eerste keer): een vak met witte bloedcellen waarvan er een paar passen. Alleen die delen zich,
  elke 12 uur, van 3 naar 3072 in vijf dagen. Bovenin loopt een dagteller mee, onderaan komt na elke deling een staafje.
  De code en het rekenmodel staan in `site/biologie/verdubbelen.js`; een lab registreert de animatie met
  `verdubbelAnimatie(naam, instelling)`. De instelling bevat de namen van de cellen en eventueel andere getallen
  (hoeveel cellen er passen, hoeveel andere er getekend zijn, de tijd tussen twee delingen).
  De aantallen komen uit het model en zijn vastgelegd in `bronnen/tests/verdubbelen.test.mjs`.
- *De badkuip* (Kringlopen en omslagpunten, stappen Voorraden en Uit balans; Eiwitten in de cel, stap Aanmaak en afbraak): een bad
  met een kraan en een afvoer. Eerst stroomt er evenveel in als uit en blijft het peil gelijk. Daarna gaat er een extra kraantje
  open en stijgt het peil (Kringlopen), of gaat de kraan dicht en halveert het peil elke vijf minuten (Eiwitten in de cel). De code
  en het rekenmodel staan in `site/biologie/badkuip.js`; een lab registreert de animatie met `badAnimatie(naam, instelling)`. De
  instelling `model` bepaalt het beginpeil, de afvoer (vast of meegroeiend met het peil), het extra kraantje en of de kraan
  dichtgaat. Het peil wordt nergens ingevuld: het volgt uit *erbij uit de kranen, eraf door de afvoer*. De animatie loopt naar een
  rond moment, staat daar even stil en loopt door; die ronde momenten zijn de beelden bij *minder beweging*.
  De getallen zijn vastgelegd in `bronnen/tests/badkuip.test.mjs`.
- *De manchetdruk zakt door de drukgolf* (Hart en bloeddruk, stap Kloppen): een grafiek met de bloeddruk als golf en de manchetdruk
  als lijn die langzaam zakt. Het stuk van de golf boven de manchetdruk licht op. Eronder staat een streepje bij elke klop en de
  slagader onder de manchet, die open is zolang de bloeddruk hoger is. Het kloppen begint bij de top van de golf en stopt bij het dal.
  De code en het rekenmodel staan in `site/biologie/manchetdruk.js`; een lab registreert de animatie met
  `manchetAnimatie(naam, instelling)`. De instelling kan de getallen van het model veranderen (sterkte van de hartslag, begin- en
  einddruk van de manchet, aantal slagen). De drukken komen uit het model en zijn vastgelegd in `bronnen/tests/manchetdruk.test.mjs`.
- *Drie cirkels* (Platentektoniek en aardbevingen, stap Gebruik het tijdsverschil, onder *Leg me meer uit*): een kaart met drie
  meetstations. Rond elk station groeit een cirkel tot de afstand die bij zijn tijdsverschil tussen P- en S-golf hoort
  (7,5 s → 63 km, 12,5 s → 105 km, 17,5 s → 147 km). Twee cirkels laten twee plekken over, de derde wijst er één aan. De code en
  het rekenmodel staan in `site/aardrijkskunde/platentektonieklab/driecirkels.js`; het lab registreert de animatie met
  `cirkelAnimatie(naam, instelling)`. De instelling `model` bevat de plek van de bron, de plekken van de stations en de breedte
  van de kaart. De afstanden worden nergens ingevuld: ze volgen uit de aankomsttijden, met de golfsnelheden uit `model.js` van
  het lab. De plek van het epicentrum in het beeld volgt uit de drie cirkels, niet uit de bron.
  De getallen zijn vastgelegd in `bronnen/platentektonieklab/tests/driecirkels.test.mjs`.
- *Meer oppervlak* (Vertering, opname en lever, stap Meer oppervlak): een blokje dat in elke richting doormidden wordt gesneden,
  eerst tot 8 en dan tot 64 blokjes. Een teller toont het totale oppervlak; de buitenkant die er al was is geel, de nieuwe
  snijvlakken zijn roze (de kleuren van het vet en van lipase in het lab). Staafjes laten na elke ronde zien hoeveel er van elk is.
  De code en het rekenmodel staan in `site/biologie/vertering/meer-oppervlak.js`; het lab registreert de animatie met
  `blokjesAnimatie(naam, instelling)`. De instelling bevat de namen (blokje, blokjes, de stof) en eventueel een andere ribbe.
  De oppervlakken komen uit het model en zijn vastgelegd in `bronnen/tests/meer-oppervlak.test.mjs`.
- *Stijghoogte* (Transport in planten, stap Niet genoeg voor een boom): twee glazen buisjes in een bak water, een nauw (30 µm) en een
  wijd (150 µm), naast een maatstreep in centimeters. Het water stijgt tot het gewicht even groot is als de trek van de wand: in het
  wijde buisje tot 10 cm, in het nauwe tot 50 cm. Twee balken tonen hoe ver het gewicht is. Daarna gaat het beeld naar de schaal van
  een boom van 30 m: de maatstreep telt in meters, de buisjes zijn een streepje en een pijl toont wat er nog ontbreekt (29,5 m).
  De code en het rekenmodel staan in `site/biologie/transport-in-planten/stijghoogte.js`; het lab registreert de animatie met
  `stijgAnimatie(naam, instelling)`. De instelling `model` kan de stralen en de hoogte van de boom veranderen. De hoogtes worden
  nergens ingevuld: ze volgen uit *trek van de wand = gewicht van het water* (met de oppervlaktespanning van water), en zijn
  vastgelegd in `bronnen/tests/stijghoogte.test.mjs` (ook tegen de vuistregel van het lab en tegen de oefenvragen).
- *Gelijktijdigheid* (Relativiteit, stap Gelijktijdigheid is relatief): een lamp midden in een wagon gaat aan. Boven gezien vanuit de
  trein: de wagon staat stil en het licht is na 40 ns tegelijk bij beide wanden. Onder gezien vanaf het perron: de wagon rijdt met
  0,6·c, het licht is na 20 ns bij de achterwand en pas na 80 ns bij de voorwand. Het licht gaat in beide delen even snel over het
  scherm, net als bij de lichtklok. De code en het rekenmodel staan in `site/natuurkunde/relativiteit/gelijktijdigheid.js`; het lab
  registreert de animatie met `gelijktijdigAnimatie(naam, instelling)`. De instelling `model` kan de snelheid en de lengte van de
  wagon veranderen. De tijden worden nergens ingevuld: ze volgen uit *het licht en de wand zijn op dezelfde plek*, en zijn
  vastgelegd in `bronnen/tests/gelijktijdigheid.test.mjs` (ook tegen de lorentztransformatie van het lab).
- *De spuit met NO₂* (Chemisch evenwicht, stap Volume kleiner, onder *Leg me meer uit*): een afgesloten spuit met het bruine mengsel
  2 NO₂ ⇌ N₂O₄. De zuiger gaat erin: het gas wordt donkerder (dezelfde moleculen in de helft van de ruimte) en daarna iets lichter
  (twee NO₂ vormen één kleurloos N₂O₄), maar blijft donkerder dan aan het begin. Drie kleurstalen onder de spuit bewaren de kleur
  van het begin, van vlak na het indrukken en van het nieuwe evenwicht. De code en het rekenmodel staan in
  `site/scheikunde/evenwicht/spuit.js`; het lab registreert de animatie met `spuitAnimatie(naam, instelling)`. De instelling `model`
  bepaalt K, de beginconcentratie, het volume, hoe ver de zuiger erin gaat en hoeveel mmol één getekend molecuul voorstelt.
  Het model heeft twee stappen: indrukken zonder dat er iets reageert, daarna reageren bij een vast volume (heen min terug).
  De concentraties zijn die van het rekenvoorbeeld in dezelfde stap en zijn vastgelegd in `bronnen/tests/spuit-no2.test.mjs`.
- *EPSP's optellen* (Zenuwcellen en impulsen, stap Samen over de drempel, onder *Leg me meer uit*): een neuron met twee stimulerende
  synapsen en daaronder de potentiaal bij het begin van het axon. Vier keer hetzelfde beeld met één verschil: synaps A vuurt twee
  keer ver uit elkaar (geen impuls) en twee keer snel achter elkaar (impuls), daarna vuren A en B na elkaar (geen impuls) en
  tegelijk (impuls). De stippellijnen zijn de losse EPSP's, de dikke lijn is de som. De code en het rekenmodel staan in
  `site/biologie/zenuwcellen/summatie-animatie.js` (in de map van het lab, want ze hoort bij één lab); het lab registreert haar met
  `summatieAnimatie(naam, instelling)`. De instelling bevat de letters van de synapsen en eventueel andere getallen. Het model is
  één regel: *erbij door open synapsen, eraf door weglekken*. Een instelling waarbij de zinnen niet meer kloppen, wordt geweigerd.
  De getallen zijn vastgelegd in `bronnen/tests/summatie-animatie.test.mjs`.
- *De dode ruimte* (Gaswisseling en hemoglobine, stap Dode ruimte): één teug lucht als kolom in twee kleuren, vers en gebruikt.
  De kolom schuift door de luchtwegen de longblaasjes in en weer naar buiten. Eerst gaat de gebruikte lucht uit de luchtwegen
  terug, dan komt de verse lucht, en het laatste stuk van de teug blijft in de luchtwegen staan en gaat ongebruikt naar buiten.
  Overal is de buis even hoog: een lengte is een volume. De code en het rekenmodel staan in het lab zelf,
  `site/biologie/gaswisseling/dode-ruimte.js`; het lab registreert de animatie met `doodAnimatie(naam, instelling)`. De
  instelling `model` verandert de teug en de dode ruimte. De volumes zijn vastgelegd in `bronnen/tests/dode-ruimte.test.mjs`.
- *PCR in drie rondes* (DNA kopiëren en lezen, stap PCR, onder *Leg me meer uit*): één stuk DNA met een gele strook tussen twee
  primers. Elke ronde gaan de strengen los, hecht op elke streng een primer en groeit daar een nieuwe streng uit, tot het eind van
  het voorbeeld. Een teller telt de strengen per soort: oorspronkelijk, aan één kant te lang, precies tussen de primers. De code en
  het rekenmodel staan in `site/biologie/dna-kopieren/pcr-rondes.js` (in de map van het lab, want ze hoort bij één lab); het lab
  registreert haar met `pcrAnimatie(naam)`. Het model kent alleen de regel voor één kopie; de aantallen zijn geteld.
  Ze zijn vastgelegd in `bronnen/tests/pcr-rondes.test.mjs`.
- *De spierpomp* (Haarvaten, lymfe en stolling, stappen Kleppen in aders en Vooruit): een vat met twee kleppen boven elkaar en een
  spier ernaast. De spier knijpt: de druk tussen de kleppen stijgt, de onderste klep wordt dichtgeduwd en de bovenste gaat open.
  De spier ontspant: de bovenste klep valt dicht, de onderste gaat open en het vat vult zich van onderaf. De code en het rekenmodel
  staan in `site/biologie/haarvaten/spierpomp.js` (in de map van het lab, want ze hoort bij één lab); het lab registreert haar twee
  keer met `pompAnimatie(naam, instelling)`: voor de ader en, met de instelling `LYMFE`, voor het lymfevat. De klepregel zelf, de
  heuvel voor de spierkracht en de schrijfwijze van een druk komen uit `site/biologie/klepregel.js`. De druk tussen de kleppen wordt
  nergens ingevuld: ze volgt uit hoe hard de spier knijpt en hoe vol het vat is.
  De getallen zijn vastgelegd in `bronnen/tests/spierpomp.test.mjs`.
- *Scherpstellen* (Zintuigen, stap Scherpstellen): kringspier, lensbandjes en lens samen in beeld, links van voren en rechts van
  opzij, van ver naar dichtbij. De spier is een ring: trekt hij samen, dan wordt de opening nauwer, hebben de bandjes lengte over
  en veert de lens terug naar zijn eigen bolle vorm. Het beeld valt eerst achter het netvlies en schuift ernaartoe. De code en het
  rekenmodel staan in `site/biologie/zintuigen/scherpstellen.js`; het lab registreert de animatie met
  `scherpstelAnimatie(naam, instelling)`. De instelling bevat de naam van de spier en eventueel andere getallen (`model`: de opening,
  de lengte van een bandje, de eigen vorm en de stijfheid van de lens). De bolling van de lens wordt nergens ingevuld: ze volgt uit
  *trekkracht van de bandjes = veerkracht van de lens*, en de plek van het beeld uit de lensformule. De veranderingen zijn 2,5 keer
  zo groot getekend; de getallen in het beeld zijn die van het model. Vastgelegd in `bronnen/tests/scherpstellen.test.mjs`.

- *De buren splitsen het signaal* (Spectroscopie, stap Splitsing: de n+1-regel): één lijn van een NMR-signaal. Er komt steeds één
  buur-H bij. Elke lijn splitst dan in twee halve lijnen, een halve koppeling naar links en naar rechts. Stukjes die op dezelfde
  plek uitkomen, stapelen: 1 : 1, 1 : 2 : 1 en 1 : 3 : 3 : 1. Onder de lijnen staat hoeveel stukjes er op elkaar staan. De code en
  het rekenmodel staan in `site/hoger-onderwijs/spectroscopie/splitsing.js`; het lab registreert de animatie met
  `splitsAnimatie(naam)`. De verhoudingen worden nergens ingevuld: ze volgen uit *elke buur splitst elke lijn in twee*, en zijn
  vastgelegd in `bronnen/tests/splitsing-nmr.test.mjs` (ook tegen `pascal` en `MULT` van het lab).
- *Hokjes vullen* (Orbitalen en elektronenconfiguratie, stap Regel van Hund): de drie hokjes van een p-subniveau. De elektronen
  komen er één voor één bij: eerst in elk hokje één pijl omhoog, daarna pas de pijlen omlaag. Twee tellers tonen het aantal
  elektronen en het aantal ongepaarde. De code staat in `site/hoger-onderwijs/orbitallab/hokjes-vullen.js`; het lab registreert de
  animatie met `hokjesAnimatie(naam, instelling)`. Met de instelling `{ sub: '3d' }` vult ze vijf hokjes. De bezetting komt uit
  `hokjes` in `kern.js` van het lab en is vastgelegd in `bronnen/tests/hokjes-vullen.test.mjs`.
- *Latch en flipflop naast elkaar* (Digitale techniek, stap Latch en flipflop): een tijdvolgordediagram met de klok, de ingang D en
  de uitgang van een D-latch en van een D-flipflop. Een streep loopt van links naar rechts. De latch volgt D zolang de klok hoog
  is; de flipflop verandert alleen op een flank (streepjeslijn). D verandert één keer terwijl de klok hoog is en geeft één korte
  puls tussen twee flanken. De code en het rekenmodel staan in `site/techniek/logische-schakelingen/latch-flipflop.js`; het lab
  registreert de animatie met `latchAnimatie(naam)`. De uitgangen worden nergens ingevuld: ze volgen uit de klok en D, de flipflop
  met `ffVolgende` uit `kern.js`. Vastgelegd in `bronnen/tests/latch-flipflop.test.mjs`.

- *De raaklijn* (Natuurwetten en modellen, stap De raaklijn): een grafiek van een voorwerp dat optrekt (x = 0,2·t²) met een lijn door
  twee punten. De punten schuiven naar t = 2 s toe en de lijn draait mee, tot hij de raaklijn is. De steilheid van de lijn staat
  er steeds bij: van 1,20 m/s naar 0,80 m/s. Een balk op de tijd-as laat zien hoe kort het stuk tussen de punten nog is. De code
  en het rekenmodel staan in `site/natuurkunde/natuurwetten-modellen/raaklijn.js`; het lab registreert de animatie met
  `raaklijnAnimatie(naam, instelling)`. De instelling `model` bevat de grafiek (a), het moment, hoe ver de punten links en rechts
  liggen en de afstand in elk van de zes beelden. De steilheden worden nergens ingevuld: ze zijn Δx/Δt tussen de twee punten, en
  zijn vastgelegd in `bronnen/tests/raaklijn.test.mjs` (ook tegen de oefenvraag over de raaklijn).
- *De halve draai* (Rekenen met complexe getallen, stap Let op het kwadrant): het complexe vlak met twee punten recht tegenover
  elkaar, 5 − 4i en −5 + 4i. Beide geven de breuk −0,8, dus tan⁻¹ geeft één hoek: −38,7°. Een wijzer draait daarheen en wijst naar
  het punt rechts. Een tweede wijzer draait een halve draai verder, naar het punt links: 141,3°. Een tabel onder het vlak loopt mee.
  De code en het rekenmodel staan in `bronnen/wiskundelab/labs/complexe-getallen/hulp.js`, boven de hulpteksten, in één naam
  (`HALVEDRAAI`): `bouw.py` zet dat bestand in de pagina, dus er is geen los modulebestand. Een variant is
  `HALVEDRAAI.registreer(naam, { punt: [a, b] })`, met het punt rechts van de imaginaire as. De hoeken worden nergens ingevuld: ze
  volgen uit `machine` (tan⁻¹ van de breuk) en `hoek` (links 180° erbij). De getallen zijn vastgelegd in
  `bronnen/tests/halve-draai.test.mjs`.
- *Annihilatie en impuls* (Kern- en deeltjesprocessen, stap Impuls, onder *Leg me meer uit*): een elektron en een positron vliegen
  op elkaar af en verdwijnen, gezien vanuit het standpunt waarin ze samen stilstaan. Boven het toneel met de impulspijlen, onder
  een balans met drie regels (vóór, na met één foton, na met twee fotonen) waarin de pijlen kop aan staart komen te staan. Met één
  foton is de impuls na de botsing 1,28 MeV/c en niet 0; met twee fotonen die tegen elkaar in wegvliegen is hij weer 0. De code
  en het rekenmodel staan in `site/natuurkunde/kern-deeltjesprocessen/annihilatie.js`; het lab registreert de animatie met
  `annihilatieAnimatie(naam, instelling)`. De instelling `model` kan de snelheid van de deeltjes veranderen. De energie van de
  fotonen is nergens ingevuld: ze volgt uit behoud van energie en impuls. De getallen zijn vastgelegd in
  `bronnen/kern-deeltjesprocessen/tests/annihilatie.test.mjs`.
- *Niveaus erbij* (Energiebanden en halfgeleiders, stap Heel veel atomen): links twee stroken met energieniveaus (n = 1 en n = 2), rechts
  een vak met atomen. Er komt steeds één atoom bij, en dan komt er in elke strook één niveau tussen de andere in. De randen van
  de strook blijven staan, de niveaus komen dichter op elkaar, tot de strepen niet meer los te zien zijn: een band. Een teller
  toont het aantal atomen en het aantal niveaus per strook (1, 4, 9, 18, 36 en 72 in de stilstaande beelden). De code staat in
  het lab zelf, `site/natuurkunde/energiebanden/niveaus-erbij.js`; het lab registreert de animatie met
  `niveausAnimatie(naam, instelling)`. De instelling `model` verandert de afstand tussen de atomen en de zes aantallen. De plek
  van de niveaus komt uit `banden()` in `model.js` van het lab: hetzelfde model als het labbeeld ernaast. Een instelling waarbij
  de zinnen niet meer kloppen (de strepen raken elkaar niet waar de zin dat zegt), wordt geweigerd.
  De plekken zijn vastgelegd in `bronnen/tests/niveaus-erbij.test.mjs`.
- *Het methylpatroon doorgeven* (Genen aan en uit, stap Doorgeven): twee strengen DNA vlak na het kopiëren. De oude streng heeft
  methylgroepen, de nieuwe niet. Een enzym loopt langs en stopt bij elke C van de oude streng. Staat die C vóór een G en heeft ze
  een methylgroep, dan komt er een groep bij op de nieuwe streng, op de C tegenover die G. Bij een C zonder G erna en bij een CG
  zonder groep gebeurt er niets. Onder de strengen staat per CG een vakje voor de oude en een voor de nieuwe streng; aan het eind
  zijn de rijen gelijk. De code en de regel staan in `site/biologie/genen-aan-uit/methylpatroon.js`; het lab registreert de
  animatie met `methylAnimatie(naam, instelling)`. De instelling `model` bevat de oude streng en de plekken met een methylgroep.
  Waar de nieuwe streng een groep krijgt, wordt nergens ingevuld: dat volgt uit `krijgtGroep`. De regel is vastgelegd in
  `bronnen/tests/methylpatroon.test.mjs`, voor alle strengen van zes basen en op twee manieren geteld.
- *Opstaan uit bed* (Zenuwstelsel en reflexen, stap De regelkring): de regelkring van de bloeddruk met vier vakken (bloeddruk,
  drukreceptor, hersenstam, hart en vaten) en in het midden iemand die opstaat. De bloeddruk daalt van 12,0 naar 9,0 kPa, de
  receptor geeft minder impulsen, de hersenstam stuurt meer orthosympatische en minder parasympatische impulsen, het hart klopt
  sneller (65 → 78 per minuut), de slagadertjes worden nauwer en de bloeddruk komt terug. De impulsen zijn bolletjes die over de
  drie zenuwen lopen; minder impulsen per seconde geeft vanzelf meer ruimte ertussen. De code en het rekenmodel staan in
  `site/biologie/zenuwstelsel/regelkring-bloeddruk.js`; het lab registreert de animatie met `drukkringAnimatie(naam, instelling)`.
  De instelling `model` kan de getallen veranderen (norm, hoeveel bloed wegzakt, hartslag in rust, sterkte van het bijsturen).
  Het model: druk = terugstroom × hartslag × weerstand; de twee zenuwen zijn een vertraging; de hersenstam stuurt bij zolang er te
  weinig impulsen binnenkomen. Een instelling waarbij de druk doorschiet of niet terugkomt, wordt geweigerd. Het begin speelt
  vertraagd af. De getallen zijn vastgelegd in `bronnen/tests/regelkring-bloeddruk.test.mjs`.
- *Hoeveel stukken?* (DNA veranderen en veredelen, stap Hoeveel stukken?): een ring en een rechte streng DNA naast elkaar. Ze krijgen
  dezelfde zes knippen, één voor één, op dezelfde plekken; een schaar wijst de plek aan. Onder elk staat een teller. De eerste knip
  maakt de ring alleen open, daarna loopt de ring één stuk achter. De code en de rekenregel staan in het lab zelf,
  `site/biologie/dna-veranderen/stukken.js`; het lab registreert de animatie met `stukkenAnimatie(naam, instelling)`. De instelling
  bevat de namen onder de tekeningen en `model.plekken`: de knippen, in de volgorde waarin ze vallen. Het aantal fasen volgt uit het
  aantal knippen. De tellers zijn het aantal getekende stukken; de rekenregel (`aantal`) is vastgelegd in
  `bronnen/tests/stukken-tellen.test.mjs`, ook tegen `stukkenRond` en `stukkenRecht` van het lab.
- *De resustijdlijn* (Bloedgroepen en transplantatie, stappen Het eerste kind en Het volgende kind): één tijdlijn over twee
  zwangerschappen. Bovenaan een balk per kind, daaronder de hoeveelheid anti-D in het bloed van de moeder en een strook met haar
  B-cellen die op antigeen D passen. Bij de eerste geboorte komt er bloed van het kind bij de moeder; het anti-D komt pas daarna.
  Er blijven geheugencellen over. In de tweede zwangerschap lekt er een beetje bloed: de geheugencellen delen meteen, er komt
  vier keer zo veel anti-D en dat gaat door de placenta naar het kind. De code en het rekenmodel staan in
  `site/biologie/bloedgroepen/resus-tijdlijn.js`; het lab registreert de animatie met `resusAnimatie(naam, instelling)`. De
  instelling `model` kan de weken en de aantallen cellen veranderen; een instelling waarbij de zinnen niet kloppen, wordt geweigerd.
  De volgorde en de tijden worden nergens ingevuld: ze volgen uit *na een contact delen de passende cellen zich zes keer*, en zijn
  vastgelegd in `bronnen/tests/resus-tijdlijn.test.mjs`.
- *De cyclus sluiten* (Fotosynthese van dichtbij, stap De cyclus sluiten): de boekhouding van C-atomen in de calvincyclus, met
  één bolletje per C-atoom. Drie CO₂ komen erbij, de drie moleculen C6 breken doormidden tot zes C3, één C3 gaat eruit en de
  vijf die overblijven worden weer drie C5. Drie tellers lopen mee: C-atomen in de cyclus, erbij gekomen en eruit gegaan.
  De code en de rekenregel staan in het lab zelf, `site/biologie/fotosynthese-vwo/cyclus-sluiten.js`; het lab registreert de
  animatie met `cyclusAnimatie(naam, instelling)`. De instelling bevat de namen van de moleculen (`c5`, `c6`, `c3`). De
  aantallen worden nergens ingevuld: ze volgen uit *binden, breken, eruit, verdelen* (`stadia`) en zijn vastgelegd in
  `bronnen/tests/cyclus-sluiten.test.mjs`. De oefenvraag over het aantal C3-suikers rekent daarom niet meer met drie CO₂.
- *NAD⁺ als taxi* (Dissimilatie, stap NAD⁺ raakt op): zes taxi's rijden een rondje tussen de glycolyse, waar ze twee elektronen
  laden, en het mitochondrium, waar ze die afgeven. Een lege taxi is NAD⁺, een volle NADH. Met zuurstof wordt er steeds één
  geladen en één gelost: drie leeg, drie vol. Dan is de zuurstof op. De volle taxi's blijven in een rij staan, er komt geen lege
  meer terug en de glycolyse staat stil. De code en het rekenmodel staan in `site/biologie/dissimilatie/nad-taxis.js` (in de map
  van het lab, want ze hoort bij één lab); het lab registreert haar met `taxiAnimatie(naam, instelling)`. De instelling bevat de
  namen (lege en volle taxi, het proces, de plek) en eventueel andere getallen (aantal taxi's, het moment waarop de zuurstof op is).
  Het model is een dienstregeling per taxi met twee regels: laden kan altijd, lossen alleen met zuurstof. De aantallen zijn geteld
  uit de taxi's en vastgelegd in `bronnen/tests/nad-taxis.test.mjs`.
- *Impulsen optellen* (Spieren, stappen Meer impulsen en Vloeiend bewegen): de spanning van één spiervezel in één seconde, met een
  streepje voor elke impuls. Eerst één impuls, dan 2, 9, 18 en 55 per seconde: losse trekkingen, optellen, een kartelrand en één bijna
  vlakke lijn. Een streepjeslijn blijft op de top van één trekking staan. Onder de grafiek trekt de vezel aan een veer. De code staat
  in `site/biologie/spieren/impulsen-optellen.js` (in de map van het lab); het lab registreert haar één keer met
  `impulsAnimatie(naam, instelling)` en gebruikt haar in beide stappen. De instelling `model` verandert de vier tempo's. De spanning
  komt uit `spanning()` in `model.js` van het lab, hetzelfde model als het labbeeld ernaast. Een instelling waarbij de zinnen niet
  kloppen, wordt geweigerd. De getallen zijn vastgelegd in `bronnen/tests/impulsen-optellen.test.mjs`.

- **Scheikunde, ronde 7** (issue #2266). Elke module heeft `teksten`, `toestand` en `beeld` zonder DOM. De getallen volgen uit een
  rekenmodel en worden in het beeld nageteld. Gedeelde keuring: `bronnen/tests/animatie-keuring.mjs`.
  - *Twee bakjes* (Elektrochemie, stappen Alleen een draad en De zoutbrug): `elektrochemielab/zoutbrug.js`, `brugAnimatie(naam, { brug, links, rechts })`.
    De ladingsteller is de som van de getekende ionen. Test: `zoutbrug.test.mjs`.
  - *De energiebalk* (Elektrochemie, Kwaliteit van energie): `elektrochemielab/energiebalk.js`, `balkAnimatie(naam, { start, rendement })`.
    Bruikbaar voor elke keten van twee stappen. Test: `energiebalk.test.mjs`.
  - *De spons voor H⁺* (Buffers, Er komt zuur bij, Er komt base bij, Op is op): `bronnen/buffers/spons.mjs`,
    `sponsAnimatie(naam, { base, zuur, erbij, deeltje, namen, volume })`. Leeg gaatje = base, gaatje met H = zuur.
  - *Steeds dezelfde druppel* (Bufferpracticum, De bufferzone): `bronnen/buffers/druppel.mjs`, `druppelAnimatie(naam, { half, laat })`.
  - *Het zwembad en het glaasje* (Buffer in je bloed, Een nieuw evenwicht): `bronnen/buffers/zwembad.mjs`, `zwembadAnimatie(naam)`.
    De peilen komen uit `bloed-evenwicht.mjs`. Test van deze drie: `buffers-animaties.test.mjs`.
  - *Twee vingers* (Redoxreacties, Sterkste oxidator en reductor): `redox/vingers.js`, `vingerAnimatie(naam, { tabel, aanwezig })`.
  - *Vier weegschalen* (Redoxreacties, Halfreacties zelf opstellen): `redox/weegschalen.js`, `weegAnimatie(naam, { hoofd, standen })`.
    Vijf beelden. De tellingen komen uit de formules. Test van deze twee: `redox-animaties.test.mjs`.
  - *Openklappen* (Polymeren, Additiepolymerisatie): `polymeren/openklappen.js`, `klapAnimatie(naam, { naam, groep, koolstof })`.
  - *Spaghetti en visnet* (Polymeren, Thermoplast of thermoharder): `polymeren/spaghetti.js`, `spaghettiAnimatie(naam)`.
    Test van deze twee: `polymeren-animaties.test.mjs`.
  - *De vinger op de rij* (Amfolyten, Bereken Kz en Bereken Kb): `bronnen/amfolyten/vinger.mjs`, `ladderAnimatie(naam, { rol, vormen, pKz })`.
    Test: `amfolyten-animaties.test.mjs`.
  - *Potloden in een doos* (Chemie van het leven, Verzadigd en onverzadigd): `biochemie/potloden.js`, `potloodAnimatie(naam)`.
  - *Het telefoonsnoer* (Chemie van het leven, Vouwen en Denatureren): `biochemie/telefoonsnoer.js`, `snoerAnimatie(naam, { soort })`.
    Test van deze twee: `biochemie-animaties.test.mjs`.

- **Ronde 8** (issue #2275). Zelfde opzet: `teksten`, `toestand` en `beeld` zonder DOM. Test van alles, ook van de getallen in de hulpteksten:
  `bronnen/tests/uitleghulp-ronde-8.test.mjs`. R en S in de hulpteksten: `bronnen/stereolab/controleer-hulpteksten.py` (RDKit).
  - *Kassa's* (Enzymen, Verzadiging): `enzymen/kassas.js`, `kassaAnimatie(naam, { tempo, beelden })`. Bruikbaar bij elke verzadiging.
  - *De bergpas* (Enzymen, Lagere activeringsenergie): `enzymen/bergpas.js`, `pasAnimatie(naam, { begin, eind, top, pas })`.
  - *Het telefoonsnoer* uit Chemie van het leven staat ook bij Enzymen (Denaturatie, Eiwitten als enzymen).
  - *Drie wijzers* (Drie wortels) en *Kleine stapjes* (e^(iφ)): in één naam `POOLANIM` in `poolvorm-euler/hulp.js`.
  - *Loslaten* (Probeer het zelf): `LOSLATEN` in `complexe-vergelijkingen/hulp.js`. De twee oplossingen terwijl de parabool omhoog schuift.
  - *De glasplaat* (Stereochemie, R of S en De wig-streeptekening): `stereolab/glasplaat.js`, `glasAnimatie(naam)`.
  - *Langs de binding* (Conformaties, De Newman-projectie): `conformaties/langs-de-binding.js`, `langsAnimatie(naam)`.
  - *De paraplu* (Substitutie en eliminatie, SN2: inversie): `reactiemechanismen/paraplu.js`, `parapluAnimatie(naam)`.
  - *Twee poortjes* (SN1): `reactiemechanismen/poortjes.js`, `poortAnimatie(naam, { deel, perHulp, beelden })`. Bruikbaar bij elke snelheidsbepalende stap.

Alle animaties spelen één keer, alleen nadat de leerling de hulp opent en pas als ze voor de helft in beeld zijn, met *Pauzeren*; na afloop wordt die knop ↻ *Opnieuw afspelen*. Bij *minder beweging* staan ze stil
en bladert de leerling zelf door de beelden.
- *Sprongen op een schaal* (Meetinstrumenten aflezen, stap Tel de stukjes): een stip springt van 60 naar 80 en telt de sprongen, niet
  de streepjes. Code: `site/natuurkunde/meetinstrumenten/sprongen.js`; registreren met `sprongAnimatie(naam, { van, tot, stukjes })`.
- *Eerlijk verdelen* (Onderzoeken, stap Reken het gemiddelde uit): blokjes verhuizen van de hoogste naar de laagste stapel tot alles
  gelijk is. Code: `site/natuurkunde/onderzoeken/verdelen.js`; registreren met `verdeelAnimatie(naam, [7, 3, 5])`. Het gemiddelde moet een
  heel getal zijn. Beide zijn getest in `bronnen/tests/uitleghulp-nask-start.test.mjs`.
- *Kubusjes in 1 dm³* (Volume bepalen, stap cm³ en dm³): een rij van 10, een laag van 100 en dan 10 lagen. Code: `bronnen/stoffenlab/src/uitleghulp.js`,
  getest in `bronnen/tests/uitleghulp-onderbouw.test.mjs`.
- **Techniek, ronde 7** (issue #2276). Alle animaties staan in `uitleganimaties.js` in de map van het lab, op de bouwstenen uit
  `mechanismenlab/animatiebasis.js`. Test, ook van de getallen in de hulpteksten: `bronnen/tests/uitleghulp-techniek.test.mjs`.
  - *Eén traprondje* en *De liniaal op het potlood* (Fiets, Zwaar verzet, Vertragen en Versnellen).
  - *De tas*, *De schaduw van een plank*, *Drie kabeldelen* en *Twee wc-rollen* (Kranen, takels en liften).
  - *De draaimolen* (Overbrengingen, Synchroniseren).
  - *Met je ogen dicht* en *De paperclip* (Lagers, Stappen tellen en Draaien en buigen).
  - *Vakjes van 1 cm²* en *De spuit* (Hydrauliek, De wet van Pascal en De last bepaalt de druk).
  - *Eén blok vloeistof*: `hydraulieklab/volumeblok.js`, `volumeblok({ a1, l1, a2, … })`. Ook gebruikt in Pompen (Volg het water).
  - *De rij wagons* (Pompen, Waterslag, De klep remt de vloeistof).
- **Techniek, ronde 16 van #2276.** Elke hulptekst met een beeld in de woorden heeft een animatie (afspraak JT 28-12-2026): 99 in zes labs, in `uitleganimaties.js`
  van het lab, met de voorvoegsels `inst-`, `auto-`, `duur-`, `bouw-`, `ev-` en `proces-`. Na de animatie staat één zin die het beeld terugbrengt naar het lab.
  Test, ook van de getallen: `bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs`. Let op: noem in die slotzin nooit het antwoord van een onderzoeksopdracht.
- **Techniek, ronde 17 van #2276.** In totaal 114 animaties in zes labs, weer op `maak` en `animatiedelen.js`. Labs lenen van elkaar door het bestand van de ander te importeren:
  Regeltechniek gebruikt `lucht-trapwind`, Sensoren gebruikt `regel-theetijd` en `ev-dynamo`. Hernoem zo'n animatie dus niet.
- **Techniek, ronde 18 van #2276.** Hulpteksten uit de eerste technieklabs (ronde 7, 10 en 11, NaSk ronde 1) die nog geen beeld hadden, kregen er een: 103 animaties in 19 labs.
  Ze staan in `hulpanimaties.js` in de map van het lab, naast `uitleganimaties.js` (bij Gereedschap: alleen `uitleganimaties.js`). Nieuw in `animatiedelen.js`: `strooi`, deeltjes gelijkmatig
  verspreid zonder toeval. Test: `bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs`.
- **Techniek, ronde 19 van #2276.** Ventilatie, riool en isolatie (`techniek/gebouwinstallatielab/`), de tweede helft van Installaties in huis: 48 hulpteksten met elk een eigen beeld bij 46 stappen, 15 stappen bewust zonder knop.
  Drie pagina's (`index.html`, `lucht-en-warmte.html`, `beveiligingen.html`) delen één `uitleghulp.js`; de beelden staan per pagina in `uitleganimaties.js`, `-lucht.js` en `-beveiliging.js`.
  De vaste stap-ID's staan naast `steps`. Vergeleken met het lab: de geleiding van steenwol, het dauwpunt en de lekstroom bij 230 V. Test: `bronnen/tests/uitleghulp-techniek-ronde-19.test.mjs`.
- **Techniek, ronde 20 van #2276.** Gelijkrichten, PWM en omvormers (`techniek/vermogenselektronicalab/`), het laatste technieklab: 37 hulpteksten bij 36 stappen, 6 stappen bewust zonder knop.
  34 nieuwe beelden in `uitleganimaties.js` (diode tot en met H-brug) en `uitleganimaties-omvormers.js`. Drie beelden (contactor, omschakelpauze, gateplateau) komen uit de tekening van het lab, via `registreerHulp`.
  De vaste stap-ID's staan in `lessen.js` en `uitbreiding.js`. Test: `bronnen/tests/uitleghulp-techniek-ronde-20.test.mjs`.
- **Techniek, ronde 10** (issue #2276). Zelfde opzet: `uitleganimaties.js` in de map van het lab. In `animatiebasis.js` staan nu ook `popje` (geschaald poppetje) en
  `thermometer`. Test, ook van de getallen in de hulpteksten: `bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs`.
  - Verbrandingsmotoren: *De nokkenas* (half zo snel), *Dieselpomp* (samenpersen maakt heet), *De knijpfles* (carter als pomp).
  - Stoom en warmte: *Van water naar stoom* (12 × 12 × 12), *De dampbel* (druk en kookpunt), *De munt op een spijker* (excentriek), *De trapper* (dode punt),
    *Tegendruk* (condensor), *De sjaal* (regenerator).
  - Warmtepomp en koelkast: *Het blikje* (verdamper), *Damppomp* (compressor), *De spuitbus* (expansieventiel), *Blokjes van 1 kJ* (energiebalans), *De emmer* (temperatuurverschil).
  - Lassen: *Elektronen* (plus en min bij TIG), *Duwend of trekkend* (inbranding), *Het strijkijzer* (warmte-inbreng).
  - Besturen met een PLC: *Foto's* (scan), *Ophaalbruggen* (EN en OF), *Twee wegen* (zelfhouding).
  - Logische schakelingen: *De meetlat* (comparator), *Ophaalbruggen* (OF), *Bel en lichtschakelaar* (geheugencel), *Betalen met munten* (teller), *De traplamp* (XOR), *Twee stoelen* (De Morgan).
  - Herbruikbaar: `motorenlab/fietspomp.js` (`pomp({ ruimte, graden, … })`: een gas samenpersen, met thermometer) en `plclab/bruggen.js` (`bruggen({ beelden })`: contacten als ophaalbruggen, EN en OF).
- **Biologie onderbouw en vmbo, ronde 6 van #2276.** De bouwstenen staan in `site/biologie/hulpbeeld.js`. Een animatie is
  `HulpBeeld.maak('naam', { naam, h, teksten: ['zin 1', 'zin 2'], teken: p => '…' })`: één zin per beeld, en bij `p = 1` is beeld 2 af.
  De tijd, het stilstaan per beeld en de beelden bij *minder beweging* gaan vanzelf. Alles is getest in
  `bronnen/tests/uitleghulp-ronde-6.test.mjs`, ook de sommen in de hulpteksten.
  - Fotosynthese: *boom op de weegschaal*, *sluitcellen*, *fietsen bouwen* (beperkende factor), *munten* (netto), *kleuren*.
  - Spijsvertering: *papier* (mechanisch en chemisch), *vetdruppel*, *darmvlokken uitrollen*, *donut*.
  - Ademhaling: *spuit*, *touw* (middenrif), *twee lokalen* (van veel naar weinig), *bus* (koolmonoxide), *kieuwplaatjes*, *twee straten* (vogel).
  - Hart en bloedsomloop: *baan in een 8*, *beek*, *kuitspier*, *omdraaien* (links en rechts), *tankwagen* (kransslagaders), *drie namen*.
  - Voortplanting: *ontvanger* (hormoon), *terugtellen*, *theezakje* (placenta). Ecosystemen: *van 100 naar 1*, *legosteentjes*.
- **Een lab op `biologie-proeven/proef.js`** (Fotosynthese; ook Osmose en Temperatuurregeling): dat bestand kent de hulpknoppen niet.
  `koppelFotosyntheseHulp` in `fotosynthese/uitleghulp.js` hangt ze na het tekenen onder de stap en stopt *Speel alles af*.
  Sinds ronde 13 staat dezelfde code voor elk lab in `biologie-proeven/hulpknoppen.js`: `koppelProefHulp(lab.lessen, HULP)`.
- **Biologie en aardrijkskunde, ronde 13 van #2276.** Alles is getekend met `biologie/hulpbeeld.js` en getest in `bronnen/tests/uitleghulp-ronde-13.test.mjs`,
  ook de getallen in de hulpteksten.
  - Osmose: *winkel* (netto) en *evenveel* (evenwicht) uit één bouwer, *fietsband* (stevig), *infuus*, *vergiet* (semipermeabel), *tegel* (turgor),
    *deeltjes* (osmol), *limonade* (volume en concentratie), *ladder* en *ladder-druk* (waterpotentiaal).
  - Temperatuurregeling: *vacht* (kippenvel), *thermos* (isoleren), *nat* (verdampen), *thermostaat*, *fiets* (negatieve terugkoppeling), *koorts*, *was* (vochtige lucht).
  - Sluizen, dijken en polders: *slang*, *olifanten* (kracht op een sluisdeur), *duik*, *glijbaan* (verhang), *tunneltje* (piping), *boot* (balans), *compost* (veen), *zwembad*
    (droogmakerij), *kattenluik* (eb en vloed), *slacentrifuge* (pomp), *wasstraat* (verblijftijd).
  - Bevolking: *honderd* (aandeel), *dorpen* (kindertal en geboortecijfer), *klas* (aantal en aandeel), *klasfoto* (cohort), *sparen* (prognose).
  - Rivier, kust, gletsjer en bodem en de andere thema's: *bad*, *duwtrek*, *ballon*, *draaimolen* (corioliseffect), *deken*, *pan*, *bocht*, *sneeuwbol*,
    *zigzag* (zand langs de kust), *sneeuwbal*, *loopband* (gletsjertong), *knikkers*.

- **Wiskunde, ronde 5 van #2276.** Tekenhulp: `site/wiskunde/uitlegbeeld.js` (`WisBeeld`). Je schrijft scènes `[zin, getallen]` en één tekenfunctie; tussen twee scènes
  lopen de getallen in elkaar over. Bouwstenen voor lijnen, bogen, hoeken, draaien en een punt dat een route loopt. Uitleg staat bovenin dat bestand.
  Test van elk beeld en elk rekenvoorbeeld: `bronnen/tests/uitleghulp-wiskunde.test.mjs`.
  - Geodriehoek: `geo-papier`, `geo-benen` (langere benen, zelfde hoek), `geo-kanten` (van rechts of van links tellen).
  - Vlakke figuren: `vf-dozen`, `vf-latjes` (omtrek gelijk, oppervlakte kleiner), `vf-potlood` (gestrekte hoek), `vf-lijnen` (hoogtelijn, zwaartelijn, deellijn,
    middelloodlijn), `vf-wereldbol`, `vf-klok` (360 min de hoek), `vf-krijtje` (waarom een boog), `vf-brug` (bestaat de driehoek?), `vf-ladder`, `vf-waaier`.
  - Oppervlakte: `op-tuin` (omtrek en oppervlakte), `op-strookjes` (eenheden gelijk maken), `op-helft`, `op-toren`, `op-kaarten`, `op-hoekjes`, `op-wiel` (π),
    `op-pizza`, `op-klimmer`, `op-etiket`, `op-schil`.
  - Pythagoras: `py-draaien`, `py-bewijs`, `py-water`, `py-touw`, `py-nul`, `py-paal`, `py-gras`.
  - Statistiek: `st-as`, `st-laden`, `st-nacht`, `st-honderd`, `st-delen`, `st-zakjes` en `st-weging` (zelfde bouwer), `st-lengte`, `st-zakgeld`, `st-elastiek`.
  - Kans: `ka-siroop`, `ka-stenen`, `ka-bakje`, `ka-handen`, `ka-routes`.
- **Wiskunde havo/vwo, ronde 15 van #2276.** Ook met `WisBeeld`. Test: `bronnen/tests/uitleghulp-ronde-15.test.mjs`.
  - **Assenstelsel met grafiek** staat als bouwsteen in `site/wiskunde/uitlegrooster.js`: `WisRooster.stelsel({x:[van,tot], y:[van,tot], h, ystap})` geeft
    `X`, `Y`, `raster({xs, ys, xnaam, ynaam})` en `graf(f, opties, van, tot)`. De grafiek wordt afgeknipt op de rand van het rooster. Laad het na `uitlegbeeld.js`.
  - Lijnen en stelsels: `li-trap`, `li-helling`, `li-terug`, `li-assen`, `li-taxi`, `li-doos`, `li-paren`.
  - Parabolen: `pa-haakjes`, `pa-benen`, `pa-smal`, `pa-top`, `pa-nul`, `pa-schuif`, `pa-familie`, `pa-knop`, `pa-d`.
  - Ongelijkheden: `on-spiegel`, `on-interval`, `on-onder`, `on-dal`, `on-zweef`.
  - Herleiden: `he-zakjes`, `he-bek`, `he-streep`, `he-delen`, `he-wortel`, `he-afsplits`, `he-omweg`.
  - Rekenen met letters: `le-zakjes`, `le-vierkant`, `le-tegels`, `le-groepjes`, `le-strook`, `le-komma`.
  - Groei: `gr-honderd`, `gr-sneeuwbal`, `gr-tabel`, `gr-dubbel`, `gr-half`.
- **Complexe getallen en losse aanvullingen, ronde 17 van #2276.** Met `WisBeeld` en `site/wiskunde/uitlegvlak.js` (`WisVlak`): het complexe vlak met assen, pijlen, punten en
  hoeken. Laad het na `uitlegbeeld.js`; de uitleg staat bovenin dat bestand. Test: `bronnen/tests/uitleghulp-ronde-17.test.mjs`.
  - Rekenen met complexe getallen: `cg-lopen`, `cg-omkeren`, `cg-vakken`, `cg-kwart`, `cg-draairek`, `cg-vijver`, `cg-weg`, `cg-afsnijden`, `cg-klim`, `cg-rondje`, `cg-rechtzetten`, `cg-terugdraaien`, `cg-omgekeerd`.
  - Vergelijkingen met complexe oplossingen: `cv-zoeken`, `cv-getallen`, `cv-kwartslagen`, `cv-weegschaal`, `cv-halveren`, `cv-rondje`, `cv-hoek`, `cv-schuiven`, `cv-lagen`, `cv-omgekeerd`, `cv-aflezen`, `cv-vouwen`, `cv-optellen`, `cv-vier`.
  - Poolvorm en Euler: `pe-lopen`, `pe-rondje`, `pe-schaduw`, `pe-kwartslag`, `pe-taart`, `pe-touw`, `pe-baan`, `pe-halverond`, `pe-rekken`, `pe-omkeren`, `pe-maal`, `pe-waaier`, `pe-spiraal`, `pe-stappen`, `pe-meedraaien`, `pe-touwtrekken`, `pe-rond`.
  - Los aangevuld: `geo-schuif`, `geo-samen`, `ka-enveloppen`, `op-hectare`, `op-knippen`, `op-lijst`, `op-eenheid`, `st-ruimte`, `st-blaadjes`, `st-schoenen`, `st-doormidden`, `st-diepte`,
    `vf-rails`, `vf-schuin`, `vf-verdeel`, `vf-naast`, `ve-spiegel`, `py-tegels`, `py-wortel`.
- **Klassiek rekenen en Machten van 10 (#2277).** Ook met `WisBeeld`. Test, ook van de rekenvoorbeelden: `bronnen/tests/uitleghulp-klassiek-rekenen.test.mjs`.
  - Klassiek rekenen: `kl-geld`, `kl-past`, `kl-nul`, `kl-komma`, `kl-terug`, `kl-rijen`, `kl-laatste`, `kl-cijfersom`, `kl-viertallen`, `kl-poort`, `kl-tegels`, `kl-kikker`, `kl-paren`, `kl-breek`, `kl-bomen`, `kl-ladder`, `kl-stapel`, `kl-touw`, `kl-venn`, `kl-toren`, `kl-vierkanten`, `kl-onthouden`, `kl-lenen`, `kl-nullen`, `kl-tuin`, `kl-klok`, `kl-elf`, `kl-ronde`, `kl-dozen`, `kl-strepen`, `kl-pizza`, `kl-plak`, `kl-bekers`, `kl-rooster`, `kl-broodjes`, `kl-plein`, `kl-rand`, `kl-zoom`, `kl-paar`.
  - Machten van 10: `mt-rij`, `mt-groei`, `mt-klein`, `mt-schuif`, `mt-komma`, `mt-stapel`, `mt-eenheid`, `mt-trap`, `mt-mist`, `mt-paar`, `mt-klei`, `mt-maan`, `mt-licht`, `mt-brood`.
- **Wiskunde havo/vwo, ronde 16 van #2276.** Ook met `WisBeeld` en `WisRooster`. Test: `bronnen/tests/uitleghulp-ronde-16.test.mjs`.
  - Periodieke functies en machten: `vb-rad`, `vb-dobber`, `vb-sprong`, `vb-tekenen`, `vb-plat`, `vb-draai`, `vb-schuif`, `vb-uitpakken`, `vb-kwart`, `vb-kubus`, `vb-vis`, `vb-vierkant`, `vb-klem`, `vb-tegels`, `vb-trap`.
  - Gelijkvormigheid: `gv-foto`, `gv-factor`, `gv-kruis`, `gv-schaar`, `gv-fschuif`, `gv-zdraai`, `gv-zandloper`, `gv-los`, `gv-strook`, `gv-hoeken`, `gv-letters`, `gv-brug`, `gv-schaal`, `gv-tegels`, `gv-kubus`, `gv-muis`, `gv-zijvlak`, `gv-vier`, `gv-balans`, `gv-drie`, `gv-waarom`.
  - Sinus, cosinus, tangens: `go-lamp`, `go-wissel`, `go-fiets`, `go-procent`, `go-groei`, `go-trap`, `go-ruil`, `go-stok`, `go-co`, `go-machine`, `go-ladder`, `go-oog`, `go-vouw`, `go-doos`, `go-vloer`, `go-kies`, `go-rad`.
  - Kwadratische vergelijkingen: `kv-balans`, `kv-bordje`, `kv-knip`, `kv-rechthoek`, `kv-kwijt`, `kv-aanvullen`, `kv-bagdad`, `kv-afstand`, `kv-boven`, `kv-pm`, `kv-kaarten`, `kv-d`, `kv-stoelen`, `kv-deuren`, `kv-product`, `kv-hoogte`, `kv-zakken`, `kv-terras`, `kv-bal`.
  - Meetkundig construeren: `mc-touw`, `mc-kant`, `mc-opening`, `mc-even`, `mc-vouw`, `mc-bal`, `mc-mast`, `mc-stomp`, `mc-ballon`, `mc-liniaal`, `mc-potlood`, `mc-lood`, `mc-ruit`.
  - In een tekening is `<` een teken van svg: schrijf `&lt;` in tekst die je met `T(...)` tekent.
- **Wiskunde onderbouw, ronde 12 van #2276.** Ook met `WisBeeld`. Test: `bronnen/tests/uitleghulp-ronde-12.test.mjs`.
  - **De echte koershoekmeter en geodriehoek** (wens JT 27-12-2026) staan als bouwsteen in `site/wiskunde/meetinstrumenten.js` (`WisMeet`). Gebruik ze als er in een
    animatie een hoek wordt gemeten. Laad het bestand na `uitlegbeeld.js`; voor de koershoekmeter ook `koershoekmeter-instrument.js`. Zet de uitkomst groot ernaast.
    Voorbeelden: `ko-wijzer`, `ko-lang` (met vergrootglas), `ru-plank` (90°) en `im-optellen` (45°).
  - Ruimtefiguren: `ru-tent` (een prisma dat ligt), `ru-lagen` (ribben tellen), `ru-vouw` (uitslag vouwen, echt in 3D), `ru-plat` (vooraanzicht), `ru-rails`
    (verdwijnpunt), `ru-plank` (diagonaalvlak), `ru-lift` (coördinaten), `ru-water` (hoogtelijnen), `ru-vijf`. `RUIMTEANIM.kijk` draait een punt in de ruimte.
  - Afronden en omrekenen: `ee-heuvel`, `ee-seconden` (miljoen en miljard), `ee-komma`, `ee-plank`, `ee-kubus` (1000 blokjes), `ee-tegels`, `ee-klok`, `ee-loper` (3,6).
  - Imaginaire getallen: `im-halverwege`, `im-omdraaien`, `im-schat`, `im-hoekje` (waar de min vandaan komt), `im-optellen`, `im-groepjes`.
  - Procenten: `pr-euro`, `pr-honderd`, `pr-reep`, `pr-terug`, `pr-plant` (interpoleren), `pr-baby` (extrapoleren), `pr-punt` (procentpunt), `pr-snoep`.
  - Koershoekmeter: `ko-weegschaal`, `ko-wijzer`, `ko-lang` (groter dan 180°), `ko-baan` (baannummers).
  - Vergelijkingen: `ve-doosjes`, `ve-pakje` (volgorde), `ve-schuld`, `ve-glazen`, `ve-zakjes`, `ve-verhuizen`, `ve-tassen` (haakjes), `ve-inhalen` (snijpunt), `ve-raad`,
    `ve-kaars` (dalend), `ve-taxi`, `ve-trap` (richtingscoëfficiënt).
- **Scheikunde vmbo, ronde 3 van #2276.** Deze vergelijkingen zijn gemaakt met `site/scheikunde/uitlegbeeld.js`: je schrijft scènes met één zin en een lijst dingen
  (`blok`, `bol`, `tekst`, `lijn`, `pijl`, `mens` of een eigen soort). Een ding met hetzelfde id schuift naar zijn nieuwe plek. Uitleg staat bovenin dat bestand.
  Test van alles, ook van de rekenvoorbeelden: `bronnen/tests/uitleghulp-ronde-3.test.mjs`. Gebruik in de eigenschappen van een ding niet de namen `s`, `x`, `y` en `o`.
  - Atomen en ionen: `sv-bouwsels` (scheiden of ontleden), `ps-kalender` (groep en periode), `at-zoom` (knikker tot 1 km), `at-theater` (ringen vullen),
    `gam-wip` (gewogen gemiddelde), `io-fiches` (min weg, plus over), `io-trap` (kortste weg naar 0 of 8), `sz-barst` (een zout breekt).
  - Materiaaleigenschappen: `co-keten` (capillaire werking), `spa-touwtjes` (spanning).
  - Formules en namen: `fn-torens`, `fn-dambord`, `fn-tasjes`. Reactievergelijkingen: `rv-fietsen`, `rv-pakken`, `rv-recept`.
    De torens komen uit `UitlegBeeld.torens({ a, b, … })`: bruikbaar bij elk kleinste gemeenschappelijke veelvoud.
  - Verbranden en blussen: `vb-kruk` (branddriehoek), `vb-co` (CO₂, CO of roet), `vb-bus` (CO in je bloed) en `vb-oppervlak` (*Meer oppervlak* uit Vertering, met steenkool).
- **Scheikunde vmbo, ronde 9 van #2276.** Ook met `site/scheikunde/uitlegbeeld.js`, in het hulpbestand van het lab. Test van alles, ook van de rekenvoorbeelden: `bronnen/tests/uitleghulp-ronde-9.test.mjs`.
  - Gedeeld: `site/scheikunde/fietsdelen.js` geeft een los frame en losse wielen, en `fietsenAnimatie(naam)` voor overmaat (5 frames, 6 wielen).
  - Massa: `ma-ballen` (aantal of massa), `ma-recept` (factor), `ma-fietsen` (overmaat), `ma-pot` (kaars met en zonder deksel).
  - Zouten: `zt-geleiden`, `zt-fiets` (oplosvergelijking), `zt-dans` (nieuwe combinaties), `zt-tribune`, `zt-vlam`; havo/vwo: `zv-fietsen`, `zv-overmaat`, `zv-siroop` (verdunnen).
  - Metalen: `mt-koud`, `mt-lagen` (brons), `mt-karaat`, `mt-kwik` (ophopen), `mt-roest`, `mt-kras` (zink of tin), `mt-blikjes`.
  - Zeep: `sm-magneet` (polair), `sm-bacterien` (99%), `sm-luier` (gel).
  - Aardolie: `ks-trap` (destillatie), `ks-trein` (2n + 2), `ks-handen` (dubbele binding), `ks-kraken`, `ks-plastic`; uit Polymeren: *Openklappen* en *Spaghetti en visnet*.
  - Broeikaseffect: `bk-schommel` (ritme van infrarood), `bk-deken`, `bk-bad` (nieuw evenwicht), `bk-piep` (versterkt zichzelf), `bk-zwaar` (12 wordt 44).
  - **Bijschriften in het beeld:** geef de tekst onderin in elke scène hetzelfde id en dezelfde plek. Dan wisselt hij in één keer; met een nieuw id lopen de oude en de nieuwe tekst even door elkaar.
- **Scheikunde, ronde 14 van #2276.** De bouwstenen staan in `site/scheikunde/hulpbouw.js`: `hekAnimatie` (ballen over een hek: energie van botsingen), `inGlas` (verdunnen), `vangAnimatie`
  (gooien en vangen van H⁺), `parenAnimatie` (H⁺ en OH⁻ in paren) en `KNIKKERS` (1 op zoveel). Elke hulptekst met een concreet beeld heeft een animatie (afspraak JT 28-12-2026). Test, ook van elk rekenvoorbeeld: `bronnen/tests/uitleghulp-ronde-14.test.mjs`.

- **Natuurkunde, ronde 4** (issue #2276). Getekend met `scheikunde/uitlegbeeld.js`. `site/natuurkunde/hulpbeeld.js` geeft de kleuren van natuurkunde, een
  meelopende teller (`getal`) en een klok (`klok.s`) voor dingen die blijven bewegen. Noem een eigen getal in een ding niet `s`, `x`, `y` of `o`: die gebruikt de motor zelf.
  Test: `bronnen/tests/uitleghulp-ronde-4.test.mjs`.
  - Warmte: *De rij kinderen* (geleiding), *Sneeuwpop met een jas* (isoleren), *Blokjes van 2 J* (Q berekenen), *Pakketjes warmte* (Q op = Q af).
  - Geluid: *De wave* (tussenstof), *Harder of hoger* (amplitude), *Stofzuigers* (decibel).
  - Magnetisme: *De gebroken magneet* (magneten), *De kraan op de schroothoop* (elektromagneet).
  - Energie en vermogen: *Twee kranen* (E = P × t), *Hometrainer* (kWh), *Koeriers met een rugzak* (spanning).
  - Bewegingsdiagrammen: *Hamer en veer* (vallen), *Remweg* (vertraagd), *Eén rit, drie grafieken*.
  - Druk: *Kracht verdelen* (groter oppervlak), *Een vierkante meter vullen*, *Het spijkerbed*.
- **Natuurkunde, bouwdoos** (ronde 16, issue #2276). `site/natuurkunde/hulpbouw.js` maakt van een animatie een paar regels: `film(naam, titel, hoogte, wat blijft staan,
- **Natuurkunde, animaties bij bestaande hulpteksten** (issue #2276). In `hulpbeelden.js` naast `uitleghulp.js` staan de animaties van labs die al hulpteksten hadden. Voorvoegsels: Dichtheid `di-`, Drijven `dv-`, Veilig werken `vw-`, Meetinstrumenten `mi-`, Onderzoeken `oz-`, Starten met NaSk `ns-` (bron in `bronnen/nask-startlab/src/`). Water `wt-`, Warmte `wa-`, Magnetisme `mg-`, Energie en vermogen `ev-`, Schakelingen berekenen `sr-`, Licht en schaduw `ls-`, Elektriciteit in huis `eh-`, Natuurwetten `nw-`, Quantum `qu-`, Kern- en deeltjesprocessen `kd-`, Gravitatie `gv-`, Impuls en botsingen `im-`, Energiebanden `en-`, Relativiteit `rl-`, Spectrum `sp-`, Materiaaleigenschappen `ma-`. Labs die al animaties in `uitleghulp.js` hadden, houden hun voorvoegsel: Bewegingsdiagrammen `be-`, Druk `dr-`, Geluid `ge-`, Veren `vk-`, Kracht `kb-`, Hefbomen `hk-`, Remweg `rv-` (daar heet het bestand `<lab>-hulpbeelden.js`).
  [zin, dingen], [zin, dingen], …)` en daarna `beeld(naam)` in de hulptekst. Er zijn zo'n dertig kant-en-klare dingen (persoon, auto, huis, lamp, stroomkring met
  lopende deeltjes, golf, deeltjesvat, thermometer, magneet, spoel, atoomkern, planeet, grafiek, lens, wip); een lab kan met `{ soorten }` eigen dingen toevoegen.
  De voorvoegsels: `en-` Stroomnet, `rf-` Rekenen met formules, `bi-` Oefenen in Binas, `br-` Bruggen, `mo-` Elektromotoren.
  Test: `bronnen/tests/uitleghulp-natuurkunde.test.mjs` (elk beeld gekeurd, elke som nagerekend, geen animatie die nergens staat).
- **Scheikunde, ronde 6** (issue #2266). Elf animaties in zes labs, elk in de map van het lab, met het rekenmodel in hetzelfde bestand.
  Tests: `bronnen/tests/<lab>-animaties.test.mjs` (bindingen, energie, industriele-chemie, naamgeving, organische-reacties, reactiemechanismen).
  - Bindingen: *Dezelfde duw* (`zelfde-duw.js`, bij Metalen zijn vervormbaar én Zouten zijn bros: één registratie, twee stappen),
    *Eerlijk delen* (`eerlijk-delen.js`, formele lading van NH₂⁻) en *Kop aan staart* (`kop-aan-staart.js`, CF₄ en CH₃F).
  - Energie bij reacties: *De omweg via zeeniveau* (`omweg.js`, wet van Hess; instelling `{ begin, eind }`).
  - Industriële chemie: *De fabriek start op* (`opstarten.js`, recyclestroom; instelling `{ vers, omzetting }`) en
    *Stap voor stap minder* (`stap-voor-stap.js`; instelling `{ start, rendement: [a, b] }`).
  - Organische naamgeving: *De vinger* (`vinger.js`, langste keten) en *Het spiegelbeeld* (`spiegelbeeld.js`).
  - Organische reacties: *De knip* (`knip.js`, kraken).
  - Reactiemechanismen: *De estafette* (`estafette.js`, propagatie) en *De rij bij de kassa* (`kassa.js`, snelheidsbepalende stap).
  - **Fasen op een vast ritme.** Deze bestanden delen één opzet: `faseVan(t)` en `naar(t, k)`. Elk beeld krijgt een even lang stuk
    van de tijd: eerst staat het vorige beeld stil, dan wisselt de zin, dan loopt de beweging, en het laatste stuk staat het nieuwe
    beeld stil. Zo klopt elk stilstaand beeld vanzelf met zijn zin (de keuring in `animatie-keuring.mjs` controleert dat).
  - **Een tetraëder in 2D.** `kop-aan-staart.js` en `spiegelbeeld.js` rekenen met echte richtingen in 3D en tekenen die schuin van
    voren (`plat`). `spiegelbeeld.js` heeft de twaalf draaiingen van een tetraëder (`draaiingen`, `gedraaid`): bruikbaar voor elk
    idee over spiegelbeelden of R en S.
  - **Een getal in een atoom.** In *De vinger* krijgt een geteld atoom zijn nummer in plaats van de C. Een los nummer ernaast
    botst op een telefoon met de zijtak.
  - **Let op bij tests die een breedte uit de svg lezen:** zoek op ` width="` met een spatie ervoor, anders lees je `stroke-width`.
- **`hervat()` wist zichzelf.** Lees hem één keer in een variabele en zoek daarna de stap; niet binnen `findIndex`.
- **Natuurkunde vwo, ronde 5 van #2266** (Impuls en botsingen, Gravitatie, Quantummechanica). Twaalf animaties, elk in een eigen
  bestand in de map van het lab, met een rekenmodel zonder DOM dat op `model.js` van het lab bouwt. Elk bestand exporteert `FASEN`,
  `teksten(instelling)` en `beeld(t, instelling)`, zodat `keur()` uit `bronnen/tests/animatie-keuring.mjs` het kan keuren.
  De getallen staan vast in `bronnen/tests/impuls-animaties.test.mjs`, `gravitatie-animaties.test.mjs` en `quantum-animaties.test.mjs`.
  - Impuls en botsingen: *De overboeking* (`overboeking.js`, stap Impulsbehoud: blokjes impuls gaan tijdens de botsing van A naar B;
    de snelheden komen uit `botsing()`), *Platstrijken* en *Breder en lager* (`stootvlak.js`, stappen Oppervlakte onder de grafiek en
    Airbag en kreukelzone: de bult van `stoot()`; de oppervlakte wordt geteld uit strookjes), *Kop aan staart* (`kop-aan-staart.js`,
    stap Impuls als vector: de pijlen uit `schuin()` sluiten de driehoek).
  - Gravitatie: *Vallen en wegbuigen* (`vallen-en-wegbuigen.js`, stap Precies snel genoeg; de bocht is overdreven en dat staat in het
    beeld), *De overgangsbaan* (`overgangsbaan.js`, stap Nog sneller, onder Leg me meer uit: twee stoten, met `vCirkel` en `visviva`),
    *De perkenwet* (`perken.js`: twee vlakken die tegelijk worden geveegd; de oppervlakte is opgeteld uit driehoekjes),
    *Een te grote tijdstap* (`tijdstap.js`: `modelStap()` van het lab met 12, 50 en 500 stappen) en *De bal en de trein*
    (`bal-en-trein.js`, stap Gezien vanaf de zon: dezelfde botsing in twee stelsels, met één klok en één schaal).
  - Quantummechanica: *Twee golven* (`twee-golven.js`, stap Twee doorgangen: de som wordt gemeten aan de opgetelde lijn en past bij
    `spleetProfiel`), *De hardlopers* (`hardlopers.js`, stap Het pakket wordt breder: negen lopers met de spreiding van het pakket uit
    `pakketMaten`; dat de groep even breed wordt als het pakket is een uitkomst) en *De bolschil* (`bolschil.js`, stap Plaats en
    afstand: |Ψ|² uit `orbitaalGolf`, zonder getallen op de assen omdat de afstand van de top bij de verdieping hoort).
  - Niet gebouwd: *Een piek uit golven* (`ob-piek`). Het labbeeld telt de golven bij die stap al op, met een eigen schuif.
  - Een stilstaand beeld (t = 0, 1/(fasen − 1), …) mag niet midden in een overgang vallen: laat een stoot of een schuif af zijn
    vóór dat moment, anders staat er bij *minder beweging* een tussenwaarde naast een zin met de eindwaarde.
- **Scheikunde, de ideeën uit ronde 5** (issue #2266): negen animaties, elk in een eigen bestand in de map van het lab, met een rekenmodel zonder DOM.
  Tests: `bronnen/tests/analyse-animaties.test.mjs`, `materialen-animaties.test.mjs` en `periodiek-systeem-animaties.test.mjs`.
  - Analysetechnieken: *Afbuigen* (`afbuigen.js`, stap Een massaspectrometer): drie ionen maken elk een eigen halve cirkel; de straal volgt uit
    versnellen en afbuigen. *De winkelstraat* (`winkelstraat.js`, Chromatografie): links de wandeltocht, rechts het papier, met één functie
    (`afstand`) voor wandelaar en vlek. *Wisselgeld* (`wisselgeld.js`, Terugtitratie): twee balken van twintig blokjes; het model rekent heen en terug.
  - Materialen: *Een laag opschuiven* (`laag-schuiven.js`, Waarom is keramiek bros?): metaal en ionrooster naast elkaar, met de kleuren van `opbouw`
    in `tekening.js`; wat er boven elkaar staat is geteld. *Rekken en loslaten* (`rekken.js`, Kunststoffen): elke keten houdt zijn eigen lengte,
    de golfhoogte volgt uit de afstand tussen de uiteinden.
  - Periodiek systeem: *Knippen en stapelen* (`stapelen.js`, Een patroon): eerst de kalender, dan de elementen van 1869 uit `gedeeld/elementen.js`;
    `periode` zoekt zelf waar geknipt wordt. *Buren en paren* (`paren.js`, Lood is de grens): lijnen geteld, niet berekend. *Halveren* (`halveren.js`,
    Steeds korter): 64 kernen met elk een eigen moment; de klok staat stil op elke halveringstijd. *Optellen op de kernkaart* (`optellen.js`,
    Er komen is lastig): kernen uit `gedeeld/nucliden.js`, alles in beeld via `opKaart(N, Z, zoom)`.
  - Niet verklappen, getest: de massa's zijn geen pieken uit de spectra, de loopverhoudingen geen Rf-waarden van de kleurstoffen, de fusie
    (calcium-48 op curium-248) is geen oefenvraag en de naam van element 116 staat nergens, en bij Halveren staan aantallen in plaats van percentages.
