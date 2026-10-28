# Weerlab A3.1 — landschapsconcepten ter keuze

**Oplevering 1, 28 oktober 2026. Geen technische integratie, merge of publicatie.** JT kiest eerst A, B, C of een combinatie. De afbeeldingen zijn ontwerpstudies, geen screenshots van een werkende nieuwe simulatie.

**Vervolg:** JT gaf daarna akkoord op het voorstel A + B + C. De conceptfase hieronder blijft historisch bewaard. Zie [oplevering 2: geïntegreerd landschap, architectuur, screenshots en tests](implementatie/LEESMIJ.md). Geen merge of publicatie uitgevoerd.

## Basis en afhankelijkheid

PR [#283](https://github.com/jtreinders/Oefenlab/pull/283) was bij aanvang open en niet gemerged. Deze zelfstandige branch `codex/weerlab-a3-1-landschapsconcepten` begint daarom op de actuele A3-head `f7cdb58fe8c99946756f7e3229814e9738e0df90`. De draft-PR richt zich voorlopig op `codex/weerlab-a3-waterkringloop`: zo toont de review uitsluitend A3.1-conceptbestanden. Na afhandeling van #283 moet de basis opnieuw worden gecontroleerd en de PR naar main worden omgezet; niet zelfstandig over de afhankelijkheid heen mergen.

Actuele main bij voorbereiding: `a439e1ced65644898e200c712fc0f65a29cabfb9`. Main en A3 zijn afzonderlijk gelezen, inclusief AGENTS.md, OVERDRACHT.md, stijlgids, referenties, A2/A2.1/A3 en het A4-ontwerp. Het A4-document staat al op main maar nog niet op de A3-basis; dit wordt niet met een tweede kopie overschreven. Andere open PR's bij controle: #285 (labstijl), #277 en #276 (Reken & Bouw). Geen wijziging aan hun bestanden of gedeelde stijl.

## De beelden

![Drie landschapsconcepten naast elkaar](concepten/overzicht.png)

| Variant | Ontwerpverschil | Sterkte | Aandachtspunt |
| --- | --- | --- | --- |
| [A — Natuurlijk rivierdal](concepten/concept-a.png) | Breed dal, meanders en beboste uitlopers; bergmassief achter het laagland | Rivierroute en overgang naar de kust zijn goed te volgen | De hoogtezones zijn minder nadrukkelijk dan bij B |
| [B — Bergachtig landschap](concepten/concept-b.png) | Meer beeldruimte voor kammen, zijhellingen, hogere begroeiing en rotsen | Hoogteverschillen en vegetatieopbouw zijn het duidelijkst | Bergdetail vraagt op mobiel een eigen focusgebied |
| [C — Panoramisch landschap](concepten/concept-c.png) | Zee, kustvlakte, dal en bergketen vormen een breed geheel | Sterke ruimtelijke samenhang en diepte | Losse details en procesankers worden klein in het totaalbeeld |

**Voorstel: A als basis, met de berg- en vegetatiedetaillering van B en de ruimtelijke samenhang van C.** Houd het brede dal en de rustige kustvlakte van A; laat de berg niet opnieuw tot aan het strand oprukken. Beperk voorgronddetail waar proceslabels moeten komen.

### Gelijke uitgangssituatie en grenzen

Alle varianten zijn aangevraagd met dezelfde uitgangssituatie: gematigd maritiem berglandschap in de zomer, nominale top 3000 m, zee links, kustvlakte en laagland in het midden, gebergte rechts/achter, licht linksboven en rivier naar zee. De nadruk van de compositie verschilt; B heeft geen andere modelhoogte dan A of C. Het brede overzicht is bedoeld voor een digibord; kust-, dal- en bergfocus blijven nodig op telefoon.

**Schematisch perspectief, geen schaalvaste hoogtedoorsnede.** De gegenereerde toppen zijn niet geregistreerd op het bestaande Gaussprofiel (kust 12 km, kam 26 km, doorsnede 50 km). De concepten bewijzen dus nog niet dat alle hoogte-instellingen correct kunnen worden weergegeven. In integratie blijft de exacte modeldoorsnede beschikbaar, met een zichtbare toelichting bij perspectief/hoogteoverdrijving. Decoratieve ruggen mogen geen andere berekende stuwingsroute suggereren.

De rivier is een ontwerproute van bergdal naar laagland en verbrede monding, geen berekende hydrologie. Ook begroeiing is een schematische klimaatillustratie. Eventuele witte bergaccenten en luchtstreken in de generatie zijn geen berekende sneeuwvoorraad of wolkenzone en worden niet als vaste weerlaag geïntegreerd. Geen zichtbare waterdamp. Een windwissel verandert geen klimaat of bos.

## Voorstel voor integratie na JT's keuze

Geen nieuwe rekenkern. Eén landschapsrenderer met onafhankelijke lagen; geen vijf gekopieerde scènes. De bestaande adapter blijft de enige bron voor berekende wolk- en neerslagankers.

| Onderdeel | Gedeeld contract | Later per regio verwisselbaar |
| --- | --- | --- |
| Reliëf | Hoogteprofiel, projectie en benoemde ankers; modeldoorsnede blijft exact | Ruggen, dalvorm, uitlopers en rotsmateriaal binnen het gevalideerde hoogtebeeld |
| Vegetatie | Plaatsing op terreinhoogte/helling; vaste variatiezaadwaarde | Boomsoorten, struiken, dichtheid en ecotoonbreedte per klimaatprofiel |
| Bodem | Losse schematische doorsnedelaag, zonder waterbalansclaim | Textuur, kleur, laagopbouw; hydrologische parameters pas met een model |
| Oppervlaktewater | Aangesloten talweg naar zee; geen stijgende hoogte langs afvoerrichting | Rivierbreedte, oevervorm en eventuele meergeometrie, expliciet schematisch |
| Kust | Mondingsanker en zeeniveau gedeeld met rivier/reliëf | Strand, duinen, kustvegetatie, rotskust of geen kust |
| Atmosfeer | Alleen modelpunten bepalen aanwezigheid en locatie van weer | Luchtpalet en decoratief afstandscontrast; geen ingebakken neerslag |
| Klimaatprofiel | Benoemde beginsituatie en herkomst van elke parameter | Gematigd, tropisch, droog, mediterraan, continentaal en polair; nu alleen gematigd uitwerken |
| Procesanimaties | Bestaande zeven processen, labels, pauze en reduced motion | Ankers via laagcontract; geen regio-eigen kopieën van bediening/didactiek |

Vegetatieprofiel: benoemde zones met instelbare overgangsbanden, soortmengsels, dichtheid en spreiding. Gebruik geen universele vaste metergrenzen. Het gematigde voorbeeld krijgt laagland/loofbos → gemengd bos → naaldbos → subalpiene struiken/weiden → alpiene lage vegetatie/rots. Hoogte, helling en plaatsvariatie laten zones in elkaar grijpen. Dit is geen voorspelling van bosgroei bij het veranderen van de actuele pakkettemperatuur of RV. Sneeuw/ijs vraagt een aparte afbakening: de bestaande kern heeft geen ijsfase of sneeuwvoorraad.

### Abrupte veranderingen: bevinding en voorstel

De huidige renderer verwijdert en herbouwt SVG-groepen bij invoer; illustraties bestaan alleen voor 500/3000 m. Tussenhoogtes schakelen naar de modeldoorsnede. Wolken en neerslag verschijnen direct volgens de nieuwe modelpunten; windrichting verplaatst de berekende loefzijde. CSS animeert procespijlen, maar interpoleert geen reliëf of weerlagen.

Na keuze eerst een continu of expliciet gevalideerd hoogtebeeld ontwerpen. Niet simpelweg een 3000m-plaatje uitrekken. Nieuwe modelwaarden en procesaanwezigheid gelden meteen. Hoogstens materiaalaccenten en decoratieve lagen kort laten overvloeien; geen oude regen op een inmiddels droge positie laten staan. Hoogtebeweging die tijdelijk een andere modeltoestand suggereert vermijden, of tijdens een duidelijk aangegeven visuele overgang de modeldoorsnede leidend houden. Pauze stopt overgangen; reduced motion toont het eindbeeld direct. Exacte overgangstijden pas toetsen in de integratie.

## Controles en vervolg

Op de ongewijzigde A3-basis geslaagd: 1241 modelcontroles/216 rastergevallen, 8 adaptertests, 8 A3-tests, structuur/syntax/bron-site-pariteit en `python3 tools/controleer.py` (Alles in orde). Logs staan in `controles/`.

Deze oplevering voegt alleen documenten en conceptbeelden toe. Geen build nodig en geen browserregressie of 1280/768/390-screenshots van een geïntegreerde A3.1 uitgevoerd: die horen na de visuele keuze bij oplevering 2. Statische conceptbeelden zijn visueel gecontroleerd; zij bewijzen geen mobiele bediening, pauze of fysische registratie. Er wordt geen claim gedaan dat de acht eindcriteria al zijn gehaald.

**Wacht op JT: kies A, B, C of een combinatie.** Daarna pas bronimplementatie, build, model- en A3-regressies, browsercontroles op 1280/768/390, rivier/vegetatie/overgangen/pauze/reduced-motion-controles en bijgewerkte overdracht. Nu GO voor conceptbeoordeling; nog geen GO voor A4-landschappen of publicatie.
