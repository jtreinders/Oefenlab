# Rekenlab — bouwronde 1a: zes gehele-getallenvaardigheden

Werkkaart: **Ter controle**. De eigenaar heeft na PR #66 akkoord gegeven op de beperkte 1a-implementatie. De uitvoering begon op main `8b5b200`, met PR #65, #66 en #67. Vóór oplevering is bijgewerkt naar `ac2496c` (Rekenhuis-PR #68); die gelijktijdige wijzigingen zijn alleen overgenomen en vallen buiten deze PR. Dit is de uitvoering van [het fase-38-voorstel](rekenlab-fase38-beoordeling.md). Module **G, Getallen**, biedt zes nieuwe primaire vaardigheden naast de twintig bestaande. Geen volledige centrale bank, geen 1b, geen nieuwe antwoordcomponent, geen Rekenhuis-wijziging en geen publicatie.

## Gedrag en afbakening

| Nieuwe runtime-ID | Inhoud | Varianten | Vereiste kernstructuren voor voorlopig bewijs |
|---|---|---|---|
| rk.g.003 | Plaatswaarde bij niet-negatieve gehele getallen tot en met 999999; cijferwaarde, ontbinden/samenstellen en eenvoudig hergroeperen. Geen decimale waarden of vrije getalnaamcorrectie. | digit-value, place-transform | digit-value, decompose, compose, regroup |
| rk.g.004 | Waarden van gehele niet-negatieve getallen vergelijken en ordenen; geen breuken, decimalen of negatieve waarden. Dezelfde vraag krijgt geen plaatswaardecredit. | compare, order | less, greater, equal, ascending, descending |
| rk.g.006 | Gehele niet-negatieve waarde afronden op opgegeven macht van tien; positieve halve gevallen naar de grotere buur. Contextueel verpakkingen afronden en decimalen blijven aparte doelen. | round-direct, choose-rounded | lower, upper, tie |
| rk.g.007 | Feiten en inverse optel-/aftrekrelaties tot en met 20; beschikbaarheid/correctheid zonder claim van memoriseren of snelheid. Deze kleine feiten niet als apart identiek g.008/g.009-bewijs dubbeltellen. | direct-fact, missing-number | sum, difference, missing-addend, missing-minuend, missing-subtrahend |
| rk.g.008 | Gehele optellingen buiten de kleine feiten tot 20; directe som en ontbrekende addend. Strategievarianten dienen hetzelfde hoofddoel, niet een extra eigen mastery-ID. | sum, missing-addend | no-carry, one-carry, chain-carry, missing-addend |
| rk.g.009 | Niet-negatieve gehele aftrekkingen buiten kleine feiten: verschil en beide onbekendrollen. Geen negatieve getallen, vrije algebra of apart beloond strategiegebruik. | difference, missing-number | no-borrow, one-borrow, zero-chain-borrow, missing-minuend, missing-subtrahend |

Kleine feiten (g.007) blijven binnen 20. Bij g.008 is de som groter dan 20; bij g.009 het aftrektal groter dan 20. Aftrekker en verschil mogen nul zijn. Iedere vraag heeft één primaire skillId. Een inversevraag, plaatswaardesubstap of strategiehint geeft geen extra beheersing voor andere IDs. Eindantwoorden bewijzen geen snelheid, memoriseren of werkelijk gebruikte strategie.

Gelijkheidsgevallen horen bij vergelijken. Bij ordenen zijn de waarden uniek en de richting expliciet. Plaatswaarde oefent ook nul, ontbinden/samenstellen en hergroeperen. Volledige ontbinding gebruikt de bestaande puntkomma-invoer. Afronden vermeldt de plaats en accepteert de positieve half-naar-boven-conventie; lagere/hogere/precies-halve gevallen blijven op de hogere tiers bereikbaar. Getoonde keuzeopties staan naast de bestaande vrije invoer. Geen nieuw knoppen-/sleep-/getallenlijncomponent.

## Vijf voorlopige tiers per vaardigheid

De descriptoren komen ongewijzigd uit het goedgekeurde voorstel en staan ook in `skills.mjs`. Een hogere tier mag eenvoudiger ankers blijven bevatten. De bereikgrens is geen minimumgrootte en een tier is geen leerjaar of officieel referentieniveau.

| ID | Tier | Taakkenmerken |
|---|---|---|
| rk.g.003 | 1 | 0–99: eenheden/tientallen; standaardontbinding, samenstellen met gegeven posities, nul heeft waarde nul. |
| rk.g.003 | 2 | 0–999: honderden en nul op een positie; dezelfde opdrachtvormen met expliciet H/T/E. |
| rk.g.003 | 3 | 0–9999: wisselende doelpositie, meerdere nulposities en hergroepering zoals 3 honderden + 12 tientallen + 7 eenheden; alle bewijsstructuren bereikbaar. |
| rk.g.003 | 4 | 0–99999: standaard en niet-standaard ontbinding binnen gegeven plaatswaarden; terug van plaatswaarden naar getal zonder tussenposities te vergeten. |
| rk.g.003 | 5 | 0–999999: gecombineerde plaatswaardetransformaties met hergroepering over twee posities; eenvoudige ankers blijven mogelijk. |
| rk.g.004 | 1 | 0–20: twee waarden vergelijken, korte oplopende/aflopende lijsten en gelijkheid; geen onbekend rekenresultaat vergelijken. |
| rk.g.004 | 2 | 0–100: verschillend aantal cijfers, nul en getallen met omgewisselde cijfers; lijsten van drie. |
| rk.g.004 | 3 | 0–1000: zelfde/andere cijfers, eerste beslissende positie verder rechts, drie à vier waarden; alle vijf bewijsstructuren bereikbaar. |
| rk.g.004 | 4 | 0–10000: nabije waarden met interne nullen, vier à vijf waarden; richting expliciet en afwisselend. |
| rk.g.004 | 5 | 0–1000000: rangorde met lange gemeenschappelijke prefix, vier tot zes waarden; niet alleen grotere afstand tussen de waarden. |
| rk.g.006 | 1 | 0–100 op tientallen; beide buuruitkomsten en exacte veelvouden met duidelijke doeleenheid. |
| rk.g.006 | 2 | 0–1000 op tientallen of honderdtallen; de afrondingseenheid wisselt, ook overschrijding van een honderdgrens. |
| rk.g.006 | 3 | 0–10000: beslissend cijfer lokaliseren, verder-rechts-cijfers negeren voor halve grens; lager/hoger/precies-half allemaal bereikbaar. |
| rk.g.006 | 4 | 0–100000: doeleenheid als expliciete plaatswaarde in korte functionele context; leerling kiest niet zelf de nauwkeurigheid. |
| rk.g.006 | 5 | 0–1000000: verschillende afrondingseenheden en overgang naar nieuwe leidende plaatswaarde, bijvoorbeeld 999500 naar 1000000 op duizendtallen. |
| rk.g.007 | 1 | 0–5: samenvoegen, verschil en eenvoudige onbekende term; geen negatieve uitkomst. |
| rk.g.007 | 2 | 0–10: nul, verwisselde addenden en alle onbekendrollen met kleine waarden; geen twee vraagtekens. |
| rk.g.007 | 3 | 0–20: getalfamilies zonder moeilijke tientaloverschrijding, beide bewerkingen en alle drie onbekendrollen bereikbaar. |
| rk.g.007 | 4 | 0–20 met tientalovergang; strategie via tien mag als hint worden aangeboden, gebruik ervan wordt niet uit antwoord afgeleid. |
| rk.g.007 | 5 | Getalfamilies met dezelfde feiten in verschillende rolvragen en zonder contextsteun; één numeriek antwoord, geen nieuwe grotere getallen als enige differentiatie. |
| rk.g.008 | 1 | Uitkomst 21–100, meestal zonder tientaloverdracht; eenvoudige tientallen en eenheden, onbekende addend mogelijk. |
| rk.g.008 | 2 | Uitkomst <=100: één tientaloverdracht; compenseren zoals 39+6 of aanvullen wordt aangeboden, maar methode vrij. |
| rk.g.008 | 3 | Uitkomst <=1000: plaatswaardemenging, enkele/meervoudige overdracht (zoals 299+6) en inverse sommen; alle vier structuren bereikbaar. |
| rk.g.008 | 4 | Uitkomst <=10000: interne nullen en hergroepering over meerdere posities, gekozen getallen lokken splitsen/compensatie uit. |
| rk.g.008 | 5 | Uitkomst <=100000: gemengde korte toepassingen en ontbrekende term met selectie van hoogstens één relevant optelverband; geen meerstaps-contextclaim. |
| rk.g.009 | 1 | Aftrektal 21–100, aftrekker 0..aftrektal; vooral zonder lenen, verschil en onbekendrollen eenvoudig. |
| rk.g.009 | 2 | Aftrektal <=100 met één tientalwisseling en aanvullen als alternatief; ook verschil 0. |
| rk.g.009 | 3 | Aftrektal <=1000 met lenen door nul (zoals 400-27); direct en beide inversehandelingen bereikbaar. |
| rk.g.009 | 4 | Aftrektal <=10000: meerdere nullen en lange hergroepering, nabij elkaar gelegen waarden geschikt voor aanvullen. |
| rk.g.009 | 5 | Aftrektal <=100000: korte verschil-/aanvulcontext en gemengde onbekendrollen; algoritme vrij, geen negatieve uitkomst. |

## Hergebruik en werkelijk aangepaste code

- De canonieke productie-adapter staat in `bronnen/rekenlab/bouwronde1a/generators.mjs`. Hij gebruikt de cijferwaardemaker en plaatswaardehelpers uit PR #65, de vergelijkverzameling uit PR #65 en dezelfde afrondfunctie. Voor de smallere fase-38-scope zijn aanvullende nul-/gelijkheids-/hergroeperingsgevallen en de voorgeschreven kernstructuren geconstrueerd. De oude toevallige vergelijkmaker heeft een begrensd budget; zo nodig volgt een deterministische geldige verzameling. Geen eindeloze rejectionloop.
- Uit PR #67 worden de gedeelde kolom-, overdracht-, leen-, foutprocedure- en familiehashfuncties hergebruikt. De getalconstructies zijn aangepast aan de goedgekeurde **twee varianten**, nulranden en cumulatieve bewijssets. De bredere ontwerpvarianten met drie termen, voorgedane strategieën en tussenstapbeoordeling worden niet stilzwijgend onderdeel van 1a.
- De losse ontwerpindices 0.1.0 blijven buiten de app. Ze zijn geen ondersteunde sessieversie. Er is één canonieke bron voor de productie-adapter; `bouw.py` spiegelt zes noodzakelijke bronbestanden naar `site/wiskunde/rekenlab/getallen/`. De bron-/distributietest verhindert afwijkende kopieën. Geen bouwstap op de server.
- De bestaande façade, registry, corrector, sessie, worker en UI worden hergebruikt. `check.mjs` krijgt alleen feedbackteksten en expliciete versiegeschiktheid. De numerieke, sequence- en choice-correctie en geometrische tolerantie blijven gelijk. Oude A/B/C-rekenmakers zijn inhoudelijk niet gewijzigd.
- Alleen de Rekenlab-workflow is aangevuld met de broncontrole; algemene tools en andere apps blijven gelijk. De oude testmatrices gebruiken expliciet hun historische twintig-ID-cohort. De nieuwe matrix test de zes extra IDs afzonderlijk; geen oude assertion over rekenkundige juistheid of oude hash is uitgeschakeld.

## Inhoudelijk bewijs en routering

Per nieuwe skill blijft `minContents=6`; `minStructures` is exact de lengte van de gesloten keyset in de tabel. Onbekende/cosmetische keys tellen niet mee. Alle voor de claim benodigde keys zijn vanaf tier 3 bereikbaar; lagere tiers hebben passende beperkingen. Twaalf antwoorden in venster twintig, 85% correct, 70% zelfstandig, twee varianten en minstens tier 3 blijven daarnaast gelden. Hints en verbeterpogingen zijn geen zelfstandig eerste bewijs. Dit zijn **experimentele instellingen**, geen gevalideerde onderwijsnormen.

Inhoudssleutels zijn canoniek: addendenvolgorde, inversepositie, presentatie en context leveren geen extra getalfamilie. De opaque hash voorkomt rechtstreeks leesbare verborgen uitkomsten in de metadata; dit is geen beveiligde toetsomgeving. Vergelijkingsrichting en afrondingskeuze zitten in de essentiële dekking, niet als cosmetische variatie. De tests controleren zowel één herhaald geval als verzonnen verhaalkeys, volledige dekking en bereikbaarheid in echte gemengde sessies.

G1 blijft gelden. g.003/g.007 krijgen eigen ondersteuning; g.004/g.006 kunnen begrensd op g.003 terugvallen. Een tekenverwarring bij g.004 leidt eerst tot eigen uitleg. g.008/g.009 kunnen g.007 als tijdelijke hulp krijgen. Het blijven vermoedens, geen zekere diagnoses. Geen routes naar niet actieve g.001/.002/.005; geen recursieve keten. Bestaande succes-/pogingengrenzen, cooldown, hercheck en verdeling blijven behouden. Alle 26 IDs zijn getest met uiteenlopende tiers en herhalingsprioriteit.

## Versies, opslag en resultaatcontract

Nieuwe sessies gebruiken **2.1.0**. De expliciete kalibratielijst accepteert 2.0.0 en 2.1.0 voor hetzelfde inhoudelijke bewijs; onbekende versies krijgen geen generieke toestemming. Versie 1.0.0 en 2.0.0 behouden hun makers, variantlijsten en vraaguitvoer. Nieuwe rk.-IDs worden op die oude versies afgewezen. De vóór implementatie vastgelegde `v2-compat.json` bewaart 43.000-tuplehash, voorbeelden en actieve snapshots. De v1-fixture en haar oorspronkelijke hash zijn ongewijzigd.

Een oude actieve sessie blijft haar eigen versie gebruiken, ook na herladen en de volgende vraag. Nieuwe sessies starten 2.1.0. De registry laat herstel van de zes nieuwe IDs toe; er is geen destructieve opslagmigratie of reset. Historische a/b/c-feiten blijven onder hun eigen ID. Nieuwe/teruggewonnen actuele beheersing veroorzaakt geen tweede eerste feit. G3-herhaling, gedeeltelijke controles, event-/sessie-/vraag-IDs, dubbele indiening en herhaalde exports blijven werken.

Resultaatcontract **1.0** is ongewijzigd, met één echte vaardigheid per antwoord en precies tien eerste antwoorden bij completed. Nieuwe afgeronde gemengde exports zijn door de **ongewijzigde Rekenhuis-validator** geaccepteerd. Actieve exports blijven actieve, niet-afgeronde resultaten. Er is geen koppeling, beloningscode of automatische centrale-bankcredit toegevoegd.

## Daadwerkelijk gecontroleerd

- Modelverzameling: **99/99 geslaagd** (70 bestaande, twaalf 1a-regressies en zeventien behoudtests van de losse PR-65/67-ontwerpen).
- Nieuwe basismatrix: **12.000 unieke parametersets** = zes skills × vijf tiers × twee varianten × 200 opeenvolgende/gespreide seeds. Onafhankelijk rekenorakel, juiste/foute/equivalente invoer, taaktekst versus zichtbare getallen, bounds, carry/borrow, alle toegelaten keys en replay.
- Historische matrices: 20.000 v1- en 43.000 v2-gevallen met de bestaande orakels. Daarnaast 43.000 v2-tuples exact tegen de vóór wijziging vastgelegde SHA-256. Dit zijn extra compatibiliteitscontroles, geen 43.000 extra unieke opgaven.
- Losse ontwerpsuites: 23.750 getalbegrip- en 25.500 optel/aftrekgevallen in hun eigen 0.1.0-namespace, met eigen orakels. Geen uitvoering van de ruimere oude 3000-seeds-claim verondersteld.
- Aanvullend 40.000 paren voor canonieke sleutels over vier IDs/twee varianten (80.000 generaties); 10.000 kleine-feitgeneraties tonen alle 121 ongeordende getalfamilies met totaal ≤20. Deze overlappen deels met de basismatrix en zijn niet als extra unieke gevallen opgeteld. Een aanvullende deterministische run van 100.000 generaties toont alle 231 geordende kleine getalfamilies in zes antwoordrollen; de unieke onbekende is telkens onafhankelijk uitputtend gezocht binnen 0–20. Ook die run is niet als volledig extra unieke matrix geteld. Expliciete halve afrondingsranden, 1499→1000 en 999500→1000000 gecontroleerd.
- Drie vaste gemengde sessiestromen met zestig antwoorden per nieuwe skill, onderbrekingen/herstel, verlies/herwinnen en behoud van de ledger; daarna aanvullende G3-herhaling met fout/hint en opnieuw bewijs. Profiel H, sterke/zwakke skills, begrensde hulp/terugkeer, duplicaten, contractacceptatie en alle 26 geselecteerde skills afzonderlijk getest.
- Rekenlab-browser: volledige matrix **379 vaardigheid/tier/variant/schermcombinaties**, plus bestaande G1/G2/G3-bediening. Aanvullend module-G-keuze, 24 mobiele tier-3/5-variantgevallen, zichtbare keuzeopties, hint/verbetering/afbreken, geblokkeerde opslag en drie v2-snapshots via echte workers. Geen consolefouten, 404 of externe verzoeken. Edge gebruikt via bestaande Playwright-inrichting.
- Repositorycontrole: 77 HTML-bestanden, 36 onderdelen, acht vakken: geslaagd. De herhaalde algemene browsercontrole op de actuele basis: 62 pagina's in orde; alleen twee bekende Schakelingenlab-breedtemeldingen (565/613 px bij 390 px). Die apps zijn niet gewijzigd. De GitHub-resultaten worden bij de PR vermeld.
- `bouw.py --check` en de bron-/distributietest: zes bestanden gelijk. Centrale ontwerpbank en alle bestaande twintig skillId-waarden ongewijzigd.

De definitieve GitHub-controles worden bij de PR vermeld. De lokale browsertests gebruiken de gebundelde Node/Playwright en Edge; de algemene Python-browsercontrole gebruikt de aanwezige Playwright-installatie. Geen nieuwe runtime-afhankelijkheid of browserinstallatie in het product.

## Herhalen en grenzen

```text
python bronnen/rekenlab/bouwronde1a/bouw.py --check
node --test bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenlab/tests/browser.cjs
python tools/controleer.py
python tools/browsertest.py
```

Mobiele ontbindingsinvoer en desktop-keuzepresentatie zijn ook visueel gecontroleerd met screenshots op 390/1280 px. Geen echte klas, fysieke tablet, Safari/Firefox of afzonderlijke schermlezerproef uitgevoerd. Keuzeantwoorden gebruiken zichtbare opties met de bestaande tekstinvoer; getalnamen/getallenlijn en de bredere PR-67-strategievormen volgen pas in een afzonderlijk beoordeelde ronde. Groeps-/leerwegkoppelingen en de volledige bank blijven ontwerpdata. De bron-/familiebevinding rk.b.012 uit fase 38 blijft buiten deze 1a-codewijziging.

Advies voor een eerste proef: korte reeksen met plaatswaarde, vergelijken en plus/min, enkele leerlingen met uiteenlopende voorkennis, observeer de puntkomma-invoer en hergroeperingsuitleg. Controleer het terugkeren na hulp en vraag leerlingen hun strategie mondeling toe te lichten. Gebruik de voorlopige beheersingslabels niet als officiële norm of beslissing over schoolniveau. Beoordeel deze PR vóór merge of publicatie; vervolgwerk 1b vraagt apart akkoord.
