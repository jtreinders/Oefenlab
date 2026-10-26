# Buffers 6 vwo — functioneel ontwerp en Codex-implementatieopdracht

Datum: 25 oktober 2026. Status: **ontwerp vastgesteld; implementatie en publicatie nog niet uitgevoerd**.
Doel: alleen de zelfstandige Buffers-module, niet de overige H17-onderdelen. Basis: bestaande lokale publicatiekandidaat v0.9, die nog **niet** in GitHub staat. Haal die eerst uit het door JT aangeboden ZIP-pakket; reconstrueer niet stilzwijgend een andere applicatie.

## 1. Bronnen en behoud van bestaande functionaliteit

Lees eerst `AGENTS.md`, `overdracht/titreerlab.md`, `overdracht/formulelab.md`, `overdracht/reactielab.md`, en de actuele HTML in `site/scheikunde/titreerlab.html`, `formulelab.html` en `reactielab.html`. Controleer tevens actuele `main`, open PR's en de publicatiecontrole in `overdracht/buffers-6vwo-publicatiecontrole.md`.

Behouden: alle bestaande Buffers-oefeningen, het stap-voor-stap-rekenleerpad, combinaties met `pH`, `[H3O+]`, `Kz`, `pKz`, de 6-vwo-opgaven, adaptieve feedback, vrij experiment en rekenkern. Gebruik gescheiden broncode (`bronnen/buffers/`) én statische sitebestanden (`site/scheikunde/buffers/`); leg kopieer-/buildstap vast. Houd de originele v0.9-tests en voeg nieuwe toe.

### Hergebruik (na inspectie)

- Titratielab: zijn SVG/canvas-deeltjesbeelden met H3O+, OH− en neutralisatie zijn de visuele referentie; niet letterlijk kopiëren zonder code- en toegankelijkheidscontrole. De documentatie noemt een H+/H3O+-schakelaar.
- Formulelab en Reactielab: inspecteer bestaande molecuulrendering / representatie van stoffen voor *statische* 2D-structuurbeelden; vermijd opnieuw bouwen van onnodige 3D-engine.
- Bestaande engines zijn niet per definitie geschikt voor chemisch exacte zuur-base-evenwichten. Buffers-rekenkern is gezaghebbend voor de simulatie.
- Volg huidige `site/gedeeld/oefenlab.css`, licht thema, scheikundeaccent, lokale fonts en scripts; geen externe CDN.

## 2. Scherm / interactie

Bestaande tabs **Oefenen · Vrij proberen · Uitleg** behouden. In Vrij proberen verschijnt een responsief dashboard:

1. **Instellingen:** dropdown met zuur / geconjugeerde base; twee afzonderlijke, gekoppelde slider-plus-nummerveld-paren `[HZ]` en `[Z−]` in mol/L; volume (mL), knoppen voor toevoeging van bekende mmol sterk zuur/base en verdunning. Maak expliciet onderscheid tussen beginwaarden en actuele evenwichtswaarden. Geef reset.
2. **Deeltjes in oplossing:** 2D SVG/canvas-bakje met zichtbare HZ, Z−, H3O+, OH−, legenda en optioneel pauze/start. **Deeltjesaantallen zijn schematisch**, niet letterlijk concentraties: bij een normale buffer is H3O+ vaak vele orden kleiner en hoort niet als even talrijk te worden getekend. Gebruik desnoods een apart ingezoomd H3O+/OH−-venster of indicator, met schaalvermelding. Toon protonoverdracht conceptueel, zonder te suggereren dat het opgeloste zuur volledig uiteenvalt.
3. **2D-structuren:** naast elkaar zuur- en basevorm met de plaats van protonoverdracht duidelijk aangegeven. Kleine ionen mogen schematisch als structuurformule; voor complexere soorten alleen valentie-/lading-correcte structuur, anders nette formulekaart. Geen automatisch gegenereerde onjuiste bindingen.
4. **Live rekenkaart:** toon `Kz=[H3O+][Z−]/[HZ]`, de omgeschreven vergelijking `[H3O+]=Kz·[HZ]/[Z−]` en `pH=pKz+log10([Z−]/[HZ])`. Vul `Kz`, `pKz`, beide **actuele evenwichtsconcentraties**, de breuk en de pH continu in, inclusief eenheden, significantie en passende wetenschappelijke notatie. Bij bufferuitputting / buiten toepassingsgebied de benadering markeren en de numeriek correcte rekenkernuitkomst gebruiken; geen delen door nul.
5. **Twee synchroon bestuurbare grafieken:** (a) concentraties van HZ en Z− versus samenstellingsparameter of toegevoegd volume/hoeveelheid, (b) pH versus dezelfde x-as. De grafieken volgen elkaar bij schuiven en bij zuur/base toevoegen. `[H3O+]`/`[OH−]` zijn veel kleiner en horen **niet ongekwalificeerd op dezelfde lineaire y-as** als HZ/Z−; gebruik optionele logaritmische schaal of afzonderlijke getalwaarden. Eenheden en x-asdefinitie helder. Live marker, toetsenbordbediening en tekstalternatief. Voor handmatige beginconcentraties: gebruik de verhouding `[Z−]/([HZ]+[Z−])` als scanparameter bij constante totale concentratie; bij titreren registreer werkelijk toegevoegde mmol als x-as en breek de serie correct bij reset.
6. **Inzichtmarkeringen:** pH=pKz bij een verhouding 1 (benadering, waar geldig), buffergebied `0,1 ≤ [Z−]/[HZ] ≤ 10` als *gebruikelijke vuistregel*, niet als harde chemische grens; bufferuitputting en grensgevallen duidelijk melden.
7. **Vergelijkingsmodus (secundair/inklapbaar):** twee geselecteerde bufferparen bij dezelfde verhouding en totaalconcentratie naast elkaar; toon verschillen in pH en pKz. Geen extra permanente derde grafiek.

Op mobiel: instellingen vóór visualisaties, grafieken onder elkaar; geen zijwaartse scroll. Digibord: grote bediening. Behulpzame uitleg blijft altijd bereikbaar vanuit vrij experiment.

## 3. Zuur-baseparen

Eerste keuzelijst (acht systemen; eerste versie):
- methaanzuur / methanoaat (HCOOH / HCOO−)
- ethaanzuur / ethanoaat (CH3COOH / CH3COO−)
- melkzuur / lactaat (C3H6O3 / C3H5O3−)
- benzoëzuur / benzoaat (C6H5COOH / C6H5COO−)
- ammonium / ammoniak (NH4+ / NH3)
- diwaterstoffosfaat / waterstoffosfaat (H2PO4− / HPO4^2−)
- waterstoffosfaat / fosfaat (HPO4^2− / PO4^3−)
- waterstofcarbonaat / carbonaat (HCO3− / CO3^2−)

Per record: stabiele id, Nederlandse namen, juiste notaties/ladingen, `Kz`, `pKz`, temperatuur en bronreferentie (editie/tabel indien beschikbaar), structuurinformatie plus controlestatus. **Verifieer waarden expliciet tegen de BINAS-editie van JT voordat de interface stelt dat die uit BINAS komen.** Neem niet ongetoetste internetwaarden over als BINAS. Leg `pKz=-log10(Kz)` rekenkundig vast. Een zuur kan in verschillende afzonderlijke zuur-baseparen voorkomen; geen automatische verwarring tussen opeenvolgende dissociatiestappen van meerwaardige zuren. Bij fosfaat/carbonaat: meldt dat dit een vereenvoudigd een-evenwichtmodel is; pH en samenstelling kunnen door andere evenwichten worden beïnvloed. Corrigeer het model of markeer beperkingen voordat je het als kwantitatief betrouwbaar presenteert.

## 4. Chemische betrouwbaarheid

De getoonde evenwichtsconcentraties en pH moeten uit **één consistente solver** komen. Scheid ingevoerde samenstelling (analytische concentraties/hoeveelheden) van berekende evenwichtssamenstelling. Voor eenvoudige éénprotische systemen: massabalans + ladingsbalans + `Kz` + `Kw`; geen uitsluitend Henderson-Hasselbalch-solver bij sterk zuur/base, extreme verdunning of bufferuitputting. Zorg dat berekende totalen, ionen en eventuele tegenionen van ingevoerde zouten kloppen. Additionele zuur/base-eenheden en volume consequent. Voor meerwaardige soorten: beperk het kwantitatieve bereik en licht vereenvoudiging toe, of implementeer expliciet het complete relevante systeem. Gebruik geen visuele effecten die de deeltjesverhoudingen onjuist doen lijken.

Een animatie is *schematisch*: geen claim dat zij direct moleculaire tijdschalen, reactiesnelheden of absolute deeltjesaantallen afbeeldt.

## 5. Didactiek en acceptatie

Leerling kan: een paar kiezen; [HZ] en [Z−] afzonderlijk veranderen; grafisch de verhouding en pH volgen; voorspellen of pH stijgt/daalt; breuk en Kz invullen; van pH naar [H3O+] rekenen; molecuulbeelden koppelen aan HZ ⇌ Z−; effecten van H3O+/OH− en verdunning uitleggen; twee systemen vergelijken.

Voeg opgaven toe met voorspelling **vóór** het tonen van de nieuwe toestand; geen vrij experiment blokkeren. Bestaande 6-vwo-opgaven behouden, voldoende hulp voor stapgewijs rekenen en zelfstandig pad.

Tests minimaal: 34 bestaande tests; dataset `Kz/pKz` consistent; chemische massabalans en ladingsbalans; volledige gebruikersflow voor ieder van acht paren; ratio 1; ratio 0,1/10; tegenionen, extreme verdunning, kleine/zeer grote zuur/base-toevoeging en bufferuitputting; grafieken en formules synchroon; deeltjeslegenda/schaal; mobiel 390×844 en desktop 1280×900, consolefouten, toetsenbord en reduced motion; geen onbedoelde verandering aan bestaande tabs of oefeningen; `python3 tools/controleer.py`; relevante browsertests. Noteer wat niet getest kon worden.

## 6. Uitvoering door Codex — concrete opdracht

1. Lees vooraf de genoemde GitHub-bestanden en de lokale v0.9-ZIP. Als ZIP niet aanwezig is: **niet** op eigen houtje een nieuwe Buffers-app veronderstellen; vraag de ZIP of werk eerst aan een afzonderlijk technische prototype met heldere blokkade.
2. Zet v0.9 in `bronnen/buffers` en `site/scheikunde/buffers` op een nieuwe branch op actuele `main`. Schrijf bron/teststructuur en leg bouwstap vast.
3. Implementeer achtereenvolgens: (a) gevalideerde zuurparenlijst en solver-tests; (b) invoer en live rekenkaart; (c) gekoppelde grafieken; (d) correcte geschaalde deeltjesvisualisatie; (e) 2D-structuurkaarten; (f) vergelijking, inzicht- en hulpmarkeringen. Commits per samenhangend onderdeel; geen shortcuts ten koste van chemische juistheid.
4. Test gericht en regressiebreed. Laat tests aantoonbaar slagen vóór Ready for review.
5. Open één **draft PR** voor Buffers. Voeg pas na geslaagde integratietests de startpaginategel in `site/onderdelen.js` toe, conform `AGENTS.md`, en vermeld de proefversie-status zolang leerlingacceptatie ontbreekt.
6. Merge **uitsluitend** als aan het autonome mergebeleid van `AGENTS.md` is voldaan, inclusief actuele CI- en regressietests en publicatiegevolgen. Anders draft-PR laten staan met concreet open punt.
7. Vul `overdracht/buffers.md` aan met gegevensbron, modeleigenschappen, testen, huidige status en licenties.

## 7. Besluiten

Geen wijzigingen aan Titreerlab, Formulelab of Reactielab zelf. Geen wijzigingen aan gedeelde styles/scripts zonder apart overleg. Geen publicatie terwijl browsertest of BINAS-verificatie ontbreekt. Nieuwe module moet uitsluitend statische clientbestanden in `site/` opleveren en in de bestaande Oefenlab-vormgeving passen.
