# Applicatie-index

Deze index legt actieve apps vast waarvoor een relevante relatie tussen
gepubliceerde uitvoer en bron-, generatie-, test- of beeldbestanden is
aangetoond. De tabelrijen zijn relaties, geen telling van afzonderlijke
homepagekaarten: één bronproject kan meerdere apps opleveren en een app kan
varianten hebben. Rekenlab is daarnaast actief, maar heeft geen kaart in de
huidige homepagecatalogus. De catalogus met 53 vermeldingen in 10 vakken blijft
uitsluitend beheerd in [`site/onderdelen.js`](../site/onderdelen.js).

De tabel bevat ook actieve apps met een gedeeltelijke bron- of testrelatie
waarvoor geen volledige outputroute is aangetoond. De sectie hierna noemt apps
die bewust buiten de tabel vallen: de gepubliceerde sitebestanden zijn zelf de
bron, alleen historische bouwbestanden bestaan, of de app staat nog niet in
`main`. Dit is dus geen volledige catalogus van alle site-apps.

Gecontroleerd in de PR-checkout op 14 november 2026 tegen de catalogus en
bouwinstructies in de repository. De index is een wegwijzer, geen vervanging
van de gelinkte bouwinstructies. “Onbekend” betekent dat de geraadpleegde
bestanden het niet vaststellen.

| Applicatie | Vak | Gepubliceerd onder `site/` | Bron of bronlocatie | Bouw en uitvoer | Tests en `--check` | Status / overdracht |
|---|---|---|---|---|---|---|
| Amfolyten | Scheikunde | [`scheikunde/amfolyten/`](../site/scheikunde/amfolyten/) | `bronnen/amfolyten/` is de volledige appbron | `python3 bronnen/amfolyten/build.py`; kopieert appbestanden naar die map | `python3 bronnen/amfolyten/build.py --check`; tests en extra controles staan in [`README`](../bronnen/amfolyten/README.md) | Actief; [overdracht](../overdracht/amfolyten.md) |
| Buffers | Scheikunde | [`scheikunde/buffers/`](../site/scheikunde/buffers/) | `bronnen/buffers/` | `python3 bronnen/buffers/build.py`; alleen HTML en runtime-modules worden gekopieerd | `python3 bronnen/buffers/build.py --check`; `node --test --test-isolation=none bronnen/buffers/*.test.mjs` (Node 24; zie README) | Actief; [README](../bronnen/buffers/README.md), [overdracht](../overdracht/buffers.md) |
| Bloedsomlooplab | Biologie | [`biologie/bloedsomloop/`](../site/biologie/bloedsomloop/) | De appbestanden in `site/` zijn gewone HTML/CSS/JS; bronnenmap bevat deelbestanden voor figuren | Geen bouwstap voor de pagina. `bronnen/bloedsomlooplab/BOUWEN.md` beschrijft de torso- en toetsfiguren | Tests en commando's: [BOUWEN.md](../bronnen/bloedsomlooplab/BOUWEN.md); geen complete app-`--check` vastgesteld | Actief; [overdracht](../overdracht/bloedsomlooplab.md) |
| Boerenlab | Aardrijkskunde | [`aardrijkskunde/boerenlab-sahel.html`](../site/aardrijkskunde/boerenlab-sahel.html), [`boerenlab-groningen.html`](../site/aardrijkskunde/boerenlab-groningen.html) | `bronnen/boerenlab/` | Vanuit de bronmap: `cd bronnen/boerenlab && python3 build.py`; daarna moeten de HTML-uitvoeren volgens [BOUWEN.md](../bronnen/boerenlab/BOUWEN.md) klaargemaakt en gekopieerd worden | BOUWEN.md beschrijft modelsimulaties; geen `--check`-ondersteuning vastgesteld | Actief; [overdracht](../overdracht/boerenlab.md) |
| Ecosysteemlab | Biologie | [`biologie/ecosysteemlab.html`](../site/biologie/ecosysteemlab.html) | De actuele bron staat in `bronnen/ecosysteemlab/bron/`; bestanden direct in de bovenliggende map zijn historische input | `python3 bronnen/bouw-overdracht.py ecosysteemlab --uit /tmp/oefenlab-bouw`; oorspronkelijke bouwroute: `python3 bronnen/ecosysteemlab/bron/build.py`. De README meldt een byte-identieke vergelijking met de site-uitvoer | `node bronnen/ecosysteemlab/bron/test-meadow.cjs`; geen `--check`-optie vastgesteld | Actief; [README](../bronnen/ecosysteemlab/README.md), [overdracht](../overdracht/ecosysteemlab.md) |
| Elektrochemielab | Scheikunde | [`scheikunde/elektrochemielab/`](../site/scheikunde/elektrochemielab/) | Zeven bron-`.mjs`-modules zijn bytegelijk aan sitebestanden; `bronnen/elektrochemielab/` bevat daarnaast prototype- en testmodules | Geen complete builder of syncroute vastgesteld; `index.html` verschilt tussen bronmap en site | `node --test bronnen/elektrochemielab/*.test.mjs` | Actief; gedeeltelijke bronspiegel, canonieke richting en outputroute onbekend |
| Enzymlab | Scheikunde | [`scheikunde/enzymen/`](../site/scheikunde/enzymen/) | Vijf `.mjs`-modelmodules in `bronnen/enzymen/` zijn bytegelijk aan de siteversies | Geen aparte build/synchronisatie beschreven; gepubliceerde interface staat in `site/` | `node --test bronnen/enzymen/*.test.mjs` | Actief; modellen en tests in bronmap, geen builder-`--check` |
| Gaslab | Natuurkunde | [`natuurkunde/gaslab.html`](../site/natuurkunde/gaslab.html) | `bronnen/stoffenlab/` bouwt ook deze app | De Stoffenlab-builder maakt `out/site/natuurkunde/gaslab.html`; bouw in een tijdelijke bronkopie | Zie [BOUWEN.md](../bronnen/stoffenlab/BOUWEN.md); `python3 bronnen/stoffenlab/build.py --check` | Actief; onderdeel van de Stoffenlab-bronbuild |
| Deeltjeslab | Scheikunde | [`scheikunde/deeltjeslab.html`](../site/scheikunde/deeltjeslab.html) | `bronnen/stoffenlab/` bouwt ook deze app | De Stoffenlab-builder maakt `out/site/scheikunde/deeltjeslab.html`; bouw in een tijdelijke bronkopie | Zie [BOUWEN.md](../bronnen/stoffenlab/BOUWEN.md); `python3 bronnen/stoffenlab/build.py --check` | Actief; onderdeel van de Stoffenlab-bronbuild |
| Grammaticalab | Nederlands | [`nederlands/grammaticalab/`](../site/nederlands/grammaticalab/) | `site/` bevat de app; `bronnen/grammaticalab/` bevat corpus, reviewdata en de generator voor zinnenbanken | `python3 bronnen/grammaticalab/bouw/kandidaten.py`, daarna `python3 bronnen/grammaticalab/bouw/bouw_bank.py`; schrijft `zinnen-*.js` in de site-app | `python3 bronnen/grammaticalab/bouw/bouw_bank.py --check`; `node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs` | Actief; [bron-README](../bronnen/grammaticalab/README.md). Deellabs uit PR #450 zijn nog niet in main opgenomen |
| Hefbomen en katrollen | Natuurkunde | [`natuurkunde/hefbomen-katrollen.html`](../site/natuurkunde/hefbomen-katrollen.html) | `bronnen/hefbomen/` | De bouwcode staat in `bronnen/hefbomen/hefbomen-work/build.py` | Script bevat `--check`; zie [README](../bronnen/hefbomen/README.md). Exacte lokale tests staan daar | Actief; [overdracht](../overdracht/hefbomen.md) |
| Materialenlab | Natuurkunde | [`natuurkunde/materialenlab.html`](../site/natuurkunde/materialenlab.html) | `bronnen/stoffenlab/` bouwt ook deze app | De Stoffenlab-builder maakt `out/site/natuurkunde/materialenlab.html`; bouw in een tijdelijke bronkopie | Zie [BOUWEN.md](../bronnen/stoffenlab/BOUWEN.md); `python3 bronnen/stoffenlab/build.py --check` | Actief; onderdeel van de Stoffenlab-bronbuild |
| Meetlab | Scheikunde | [`scheikunde/meetlab.html`](../site/scheikunde/meetlab.html) | `bronnen/stoffenlab/` | De Stoffenlab-builder maakt `out/site/scheikunde/meetlab.html`; bouw in een tijdelijke bronkopie | Zie [BOUWEN.md](../bronnen/stoffenlab/BOUWEN.md); `python3 bronnen/stoffenlab/build.py --check` | Actief; onderdeel van de Stoffenlab-bronbuild |
| NaSk-startlab | Natuurkunde | [`natuurkunde/nask-startlab/`](../site/natuurkunde/nask-startlab/) | `bronnen/nask-startlab/src/` | `python3 bronnen/nask-startlab/build.py`; kopieert de bronmap naar de site-app | `python3 bronnen/nask-startlab/build.py --check`; `node bronnen/nask-startlab/tests/dekking.mjs` | Actief; [BOUWEN.md](../bronnen/nask-startlab/BOUWEN.md), [overdracht](../overdracht/nask-startlab.md) |
| Veilig werken en practicummateriaal | Natuurkunde | [`natuurkunde/veilig-werken/`](../site/natuurkunde/veilig-werken/) | De site-map is de bron: `index.html` (werkvormen), `kern.js` (leerstof en vragen), `beeld.js` (tekeningen) | Geen bouwstap | `node --test bronnen/tests/veilig-werken.test.mjs` | Actief sinds 17-12-2026; afgesplitst van NaSk-startlab |
| Meetinstrumenten aflezen | Natuurkunde | [`natuurkunde/meetinstrumenten/`](../site/natuurkunde/meetinstrumenten/) | De site-map is de bron: `index.html` (werkvormen), `kern.js` (leerstof, schalen en vragen), `beeld.js` (tekeningen) | Geen bouwstap | `node --test bronnen/tests/meetinstrumenten.test.mjs` | Actief sinds 17-12-2026; afgesplitst van NaSk-startlab |
| Onderzoeken | Natuurkunde | [`natuurkunde/onderzoeken/`](../site/natuurkunde/onderzoeken/) | De site-map is de bron: `index.html` (werkvormen), `kern.js` (proefmodellen, leerstof en vragen), `beeld.js` (tekeningen en grafiek) | Geen bouwstap | `node --test bronnen/tests/onderzoeken-lab.test.mjs` | Actief sinds 17-12-2026; vervangt straks module Onderzoeken van NaSk-startlab (#1788) |
| Rekenhuis | Rekenen | [`rekenen/start/`](../site/rekenen/start/) en de appbestanden in [`wiskunde/rekenhuis/`](../site/wiskunde/rekenhuis/) | De spelcode en canonieke `.mjs`-modules staan in `site/wiskunde/rekenhuis/`; `bronnen/rekenhuis/` bevat tests en aanvullende productie-/assetgereedschappen | `python3 bronnen/rekenhuis/bouw-browser.py` maakt `.js`-browserkopieën vanuit de canonieke modules. `bronnen/rekenhuis/productie/build.py <specbestand> [--check]` verwerkt beeldassets en manifest | `python3 bronnen/rekenhuis/bouw-browser.py --check`; `node --test bronnen/rekenhuis/tests/model.test.mjs`. De productie-builder heeft `--check` en vereist een specbestand | Actief; [testinstructies](../AGENTS.md#3-werkwijze-en-opleveren) en [rekenhuis-overdrachten](OVERDRACHT-INDEX.md) |
| Rekenlab | Rekenen | [`wiskunde/rekenlab/`](../site/wiskunde/rekenlab/) | De appkern staat in `site/wiskunde/rekenlab/`; `bronnen/rekenlab/` bevat canonieke bronnen voor onderdelen en bouwrondes | `python3 bronnen/rekenlab/bouwronde1a/bouw.py` synchroniseert een expliciete set modules; `python3 bronnen/rekenlab/bouw-browser.py` maakt browser-`.js`-kopieën uit de site-`.mjs`-modules | Beide builders ondersteunen `--check`; snelle set: `sh bronnen/rekenlab/tests/snel.sh`; zie ook [`LEESMIJ.md`](../bronnen/rekenlab/LEESMIJ.md) en [`AGENTS.md`](../AGENTS.md#3-werkwijze-en-opleveren) | Actief; veel fasestukken staan in [overdracht](OVERDRACHT-INDEX.md) |
| Quantummechanicalab | Natuurkunde | [quantummechanicalab.html](../site/natuurkunde/quantummechanicalab.html) | `site/natuurkunde/quantummechanicalab/` | Geen bouwstap | `node --test bronnen/quantummechanicalab/model.test.mjs` | [Overdracht](../overdracht/quantummechanicalab.md) |
| Practicum elektriciteit / Schakelingenlab | Natuurkunde | [`natuurkunde/schakelingenlab/`](../site/natuurkunde/schakelingenlab/) | `bronnen/schakelingenlab/` bevat de bron voor beide HTML-apps en `practicum-levels.js` | `sh build.sh` vanuit een tijdelijke kopie van `bronnen/schakelingenlab/`; vergelijk de uitvoer met de gepubliceerde bestanden | De beschreven Playwright-tests gebruiken historische paden; geen builder-`--check` | Actief; [LEESMIJ](../bronnen/schakelingenlab/LEESMIJ.md), [overdracht](../overdracht/schakelingenlab.md) |
| Schaal van het universum | Natuurkunde | [`natuurkunde/schaal-universum/`](../site/natuurkunde/schaal-universum/) | `bronnen/schaal-universum/` bevat generatoren voor JSON-datasets | `python3 bronnen/schaal-universum/maak-sterren.py <HYG-csv>` en `python3 bronnen/schaal-universum/maak-sterrenstelsels.py <dwarf_all.csv> <2mrs_1175_done.fits>` schrijven data naar de site; tweede builder vereist astropy | Geen tests of `--check` aangetroffen; bouw is afhankelijk van externe bronbestanden | Actief; alleen data-output is reproduceerbaar met de genoemde invoer |
| Spijsverteringslab | Biologie | [`biologie/spijsvertering/spijsverteringslab.html`](../site/biologie/spijsvertering/spijsverteringslab.html) | `bronnen/spijsverteringslab/src/` en bijbehorende assets | Vanuit een bronkopie: `sh build.sh`; maakt `uit/spijsverteringslab.html`. De algemene `bronnen/bouw-overdracht.py spijsverteringslab --uit <map>` bouwt buiten `site/` | Geen builder-`--check`; BOUWEN.md noemt optioneel `node --check` op uitgenomen scripts | Actief; [BOUWEN.md](../bronnen/spijsverteringslab/BOUWEN.md), [overdracht](../overdracht/spijsverteringslab.md) |
| Scheidingslab | Scheikunde | [`scheikunde/scheidingslab.html`](../site/scheikunde/scheidingslab.html) | `bronnen/stoffenlab/` bouwt ook deze app | De Stoffenlab-builder maakt `out/site/scheikunde/scheidingslab.html`; bouw in een tijdelijke bronkopie | Tests staan in [`BOUWEN.md`](../bronnen/stoffenlab/BOUWEN.md); `python3 bronnen/stoffenlab/build.py --check` | Actief; onderdeel van de Stoffenlab-bronbuild |
| Stoffenlab (bovenbouw en onderbouwvariant) | Scheikunde | [`scheikunde/stoffenlab.html`](../site/scheikunde/stoffenlab.html) | `bronnen/stoffenlab/` | De builder maakt `out/site/scheikunde/stoffenlab.html`; de onderbouwkaart gebruikt dezelfde app met `?niveau=onder` | `python3 bronnen/stoffenlab/build.py --check`; overige tests in [`BOUWEN.md`](../bronnen/stoffenlab/BOUWEN.md) | Actief; [overdracht](../overdracht/stoffenlab.md) |
| Stoffenonderzoekslab | Natuurkunde | [`natuurkunde/stoffenonderzoekslab/`](../site/natuurkunde/stoffenonderzoekslab/) | `bronnen/stoffenonderzoekslab/` | `python3 bronnen/stoffenonderzoekslab/build.py`; kopieert bronnen naar de site-map | Modeltests staan in [`BOUWEN.md`](../bronnen/stoffenonderzoekslab/BOUWEN.md); geen `--check` vastgesteld | Actief; [overdracht](../overdracht/stoffenonderzoekslab.md) |
| Toetslab | Alle vakken | [`toetslab/`](../site/toetslab/) | `bronnen/toetslab/src/` en `bronnen/toetslab/banken/` | `python3 bronnen/toetslab/build.py`; gegenereerde `out/site/toetslab/`-bestanden worden naar `site/toetslab/` overgenomen | `build.py` ondersteunt **geen** `--check`; vergelijk de uitvoer bytegewijs en behoud `index.html`. Node- en browsercommando's staan in [BOUWEN.md](../bronnen/toetslab/BOUWEN.md) | Actief; [bouwinstructies](../bronnen/toetslab/BOUWEN.md), [overdracht](../overdracht/toetslab.md) |
| Vlakke figuren | Wiskunde | [`wiskunde/vlakke-figuren/`](../site/wiskunde/vlakke-figuren/) | `bronnen/vlakke-figuren/` | `python3 bronnen/vlakke-figuren/build_vf.py /tmp/vlakke-figuren-bouw`; uitvoer staat onder `wiskunde/vlakke-figuren/` in die map | `python3 bronnen/vlakke-figuren/build_vf.py --check` (acht HTML-bestanden + instrument); `info.html` handmatig beheerd. Zie [LEESMIJ](../bronnen/vlakke-figuren/LEESMIJ.md) | Actief; acht HTML-pagina's en het koershoekmeter-instrument worden gebouwd |
| Weerlab | Aardrijkskunde | [`aardrijkskunde/weerlab/`](../site/aardrijkskunde/weerlab/) | `bronnen/weerlab/` | `python3 bronnen/weerlab/build.py`; kopieert naar `site/aardrijkskunde/weerlab/` | Diverse modeltests staan in [BOUWEN.md](../bronnen/weerlab/BOUWEN.md); `python3 bronnen/weerlab/build.py --check` | Actief; [BOUWEN.md](../bronnen/weerlab/BOUWEN.md), [overdracht](../overdracht/weerlab/LEESMIJ.md) |
| Rekenmachinehelpdesk fx-82NL+ | Wiskunde | [`wiskunde/rekenmachine.html`](../site/wiskunde/rekenmachine.html) | `bronnen/rekenmachine/` bevat de overgenomen bouwbestanden; de huidige HTML staat in `site/` | De beschreven builder maakt een kopie in een werkmap binnen `bronnen/`, niet rechtstreeks naar de site | README meldt byte-identieke reconstructie bij overdracht; geen `--check` of actuele testprocedure | Actief; [README](../bronnen/rekenmachine/README.md), [overdracht](../overdracht/rekenmachine.md) |
| Vergelijkingen oplossen | Wiskunde | [`wiskunde/vergelijkingen/`](../site/wiskunde/vergelijkingen/) | `bronnen/vergelijkingen/`; `balansmethode.html` is een expliciete uitzondering en handgeschreven | `PYTHONDONTWRITEBYTECODE=1 python3 bronnen/vergelijkingen/build2.py /tmp/vergelijkingen-bouw`; controleer site-integratie apart | DOM-test staat in [LEESMIJ](../bronnen/vergelijkingen/LEESMIJ.md), vereist externe jsdom-installatie en is niet uitgevoerd | Actief; [LEESMIJ](../bronnen/vergelijkingen/LEESMIJ.md), [overdracht](../overdracht/vergelijkingen.md) |

## Catalogusapps buiten de bevestigde buildrelaties

Dit zijn bewuste uitsluitingen uit de tabel, niet ontbrekende catalogusvermeldingen:

- **Sitebestanden zijn de appbron, zonder afzonderlijke build:** Geodriehoek,
  Koershoekmeter (het instrumentbestand wordt wel met Vlakke figuren gebouwd),
  Kwadratische vergelijkingen, Procentenlab, Waterlab, Bewegingslab, Krachten tekenen,
  Veren en krachtmeters, Krachten samenstellen, Reflections, Reflections Kleur,
  Animatie Straling, Heelallab, Gravitatielab, Formulelab, Reactielab,
  Reactiesnelheidslab, Verbrandingslab, Massalab, Titreerlab,
  Presentatielab, Engelse literatuur en Kracht-en-bewegingslab. Bij Kracht-en-
  bewegingslab stelt de [bron-README](../bronnen/kracht-en-beweging/README.md)
  expliciet dat de gepubliceerde pagina de bron is. Bij enkele andere apps
  bestaan in `bronnen/` tests of losse modellen, maar geen aangetoonde actuele
  outputroute.
- **Alleen historische bouwbestanden:** Druk en Verkeerslab. De gepubliceerde
  sitebestanden zijn leidend; gebruik de oude builders niet om ze te vervangen.
- **Nog niet in `main`:** Taallab (PR #454 en #459) en de Grammaticalab-deellabs
  uit PR #450. Deze voorstellen zijn niet als gepubliceerde appbron opgenomen.

## Overige bronmappen

`kwadratische-grafieken/README.md` en
`kwadratische-methodekeuze/README.md` noemen modules die nog niet op de
leerlinginterface zijn aangesloten. `lab-sjabloon/` en `labstijl/` zijn
ondersteunend; `bronnen/tests/` is een gedeelde testmap, geen app. Mappen als
`bewegingslab`, `gravitatielab`, `krachten` en `kwadratische-vergelijkingen`
bevatten tests of losse modellen, geen aangetoonde appbuilder. `schaal-universum`
genereert wel datasets, zoals hierboven beschreven. Leid actieve status of een
outputpad niet alleen af uit een overeenkomstige mapnaam.

## Bijwerken

Werk deze index bij als een bronmap, gepubliceerde app, buildcommando, outputpad,
testcommando of `--check`-gedrag verandert. Controleer eerst de actuele bron- en
bouwinstructie, daarna de publicatiekaart in `site/onderdelen.js`. Voeg geen
tweede kopie van kaarttitels, teksten of niveaumetadata aan deze index toe.
