# Rekenlab bouwronde 4C — ontwerp basisprocenten

**Status:** ontwerp; nog geen nieuwe generatoren of actieve vaardigheden. Start vanaf actuele main met 42 actieve vaardigheden, generatorversie 2.5.0, na PR #216 en #221.

## Doel en afbakening

Deze ronde introduceert de basis van procentrekenen. De ontwerpbank `overdracht/rekenlab-vaardighedenbank-ontwerp/matrix.md` definieert de volgende vijf doelen:

| ID | Primaire meetbare handeling | Afbakening |
| --- | --- | --- |
| `rk.v.009` | Procent als honderdste interpreteren: juiste basis en aandeel aanwijzen, ook >100% | Geen percentage van een hoeveelheid uitrekenen |
| `rk.v.010` | Breuk, kommagetal, verhouding en procent aan elkaar koppelen | Niet alleen bestaande breuk↔decimaalvragen herhalen |
| `rk.v.011` | Percentage van een bekende hoeveelheid berekenen | Het gehele referentiebedrag is expliciet bekend |
| `rk.v.012` | Een bekend deel als percentage van een geheel uitdrukken | De basis/noemer moet juist worden gekozen |
| `rk.v.013` | Het onbekende geheel reconstrueren uit percentage en bekend deel | Omgekeerde procentvraag; het percentage hoort bij het deel |

De bank beschrijft voor .009 po7, .010 po7, .011 po7, .012 po8 en .013 po8. Dit zijn voorlopige inhoudelijke aanknopingspunten, **geen** bewezen leerjaar- of 1F/2F-normering. `rk.v.014` t/m `rk.v.018` (procentuele veranderingen, terugrekenen met groeifactor, opeenvolgende mutaties en procentpunten) vallen buiten 4C en zijn kandidaat voor 4D.

## Didactische differentiatie en overlap

- **.009 versus .012:** bij .009 duidt de leerling bijvoorbeeld aan welk geheel 100% vertegenwoordigt en dat 125% groter is dan dat geheel; bij .012 berekent de leerling expliciet 15 van 60 als 25%. Een kale procentberekening is geen bewijs voor .009.
- **.010 versus `rk.g.043`:** de actieve kommagetallenvaardigheid koppelt breuken en decimale notaties. .010 moet aantoonbaar vier representaties verbinden, waaronder de verhouding met ondubbelzinnige referentiebasis; slechts 1/4↔0,25 is onvoldoende.
- **.011 versus `b.quantity` en `rk.v.006`:** 25% van 80 is rekenkundig 1/4 van 80. Maak procentbetekenis, juiste 100%-basis en de verhouding met niet-triviale percentages daadwerkelijk onderdeel van de taak en dekking. Alleen 50% of 25% van eenvoudige veelvouden is onvoldoende om een zelfstandig nieuw bewijsdoel te dragen.
- **.012 versus `rk.v.001`:** .001 herkent deel/deel-geheel; .012 vraagt een exacte omzetting van deel/geheel naar procent met expliciete juiste basis.
- **.013 versus `rk.v.007`:** .007 reconstrueert het geheel uit een breukdeel. .013 heeft expliciet een procentdeel, een bijbehorende basis en herkenbare procentredenering. Geen zelfstandige credit uitsluitend omdat de opgave anders is verwoord.
- **.011 versus .013:** gegeven totaal→gevraagd deel tegenover gegeven deel→gevraagd totaal. Formuleer invoer en feedback asymmetrisch en toets verwisseling van deel en geheel.

Bij onvoldoende onderscheid in de werkelijke gegenereerde vragen volgt **NO-GO** voor het betreffende nieuwe doel en eerst herontwerp. Geen dubbele beheersingscredit voor één eerste antwoord, geen automatische mapping van bestaande mastery-status.

## Bouwvoorstel en vijf tiers

Iedere maker krijgt vijf oplopende, vaardigheidsspecifieke tiers; moeilijkheid moet in taakstructuur en representatie zitten, niet alleen in grotere getallen.

### rk.v.009 — Procent als honderdste
1. Herkennen dat 100% het expliciet genoemde geheel is, 50% de helft.
2. Honderdveld met gekleurd aandeel of percentages onder 100; ook complement.
3. Verschillende mogelijke bases: 20 van 80 is niet hetzelfde als 20 van 100.
4. Breukgedeelten zonder honderdveld en meer dan één zichtbare deelgroep.
5. Meer dan 100%, bijvoorbeeld 125% van dezelfde referentiegrootheid; niet doen alsof het geheel daardoor verandert.

Varianten: basis-aanwijzen en aandeel-duiden. Essentiële structuren: referentiebasis en groter/kleiner dan geheel.

### rk.v.010 — Vier representaties verbinden
1. Een halve of een kwart, maar met expliciete verhouding en 100%-basis.
2. Tienden/vijfden omzetten naar procent en kommagetal.
3. Niet-standaard breuken die wel in eindige decimalen kunnen worden uitgedrukt.
4. Verhouding deel:geheel versus deel:overig onderscheiden.
5. Waarden >1 en equivalente, verschillend ogende notaties.

Varianten: passende viertal kiezen en ontbrekende representatie. Laat antwoordcontrole uitsluitend juiste equivalente vierrelatie accepteren.

### rk.v.011 — Percentage van een hoeveelheid
1. 10%, 50%, 25% met expliciete basis, inclusief beredeneren van 100%.
2. Veelvouden van 5% en 20% via 10%/1%.
3. Percentages als 15%, 30%, 75% met een schaalstap.
4. Percentage boven 100%, decimalen en passende maateenheden.
5. Meerstapsachtige context met afleidende hoeveelheid, maar één ondubbelzinnige basis en exact antwoord.

Varianten: direct en context/basiscontrole. Vermijd uitsluitend breukoperator-vragen met procentteken erop.

### rk.v.012 — Deel als percentage
1. Eenvoudige deel-geheelcombinaties met expliciete basis.
2. Basis kiezen bij meerdere groepen.
3. Een deel dat niet makkelijk als standaardbreuk herkenbaar is.
4. Percentages boven 100%: vergelijking met een eerdere of andere expliciete basis.
5. Verschillende getallenformaten en misleidende noemers; exact of gespecificeerd afgerond.

Varianten: rekenen en basis-selectie. Geef bij afronden een expliciete precisie-instructie; toets exacte waarde waar haalbaar.

### rk.v.013 — Geheel uit procentdeel
1. 50%, 25% of 10% van onbekend totaal gegeven.
2. 20%, 40%, 75% met deel gegeven.
3. Geldbedragen en maten met exacte, realistische basis.
4. Niet-triviale percentages en verwisselbaar deel/geheel als foutafleider.
5. Context met meerdere aantallen, maar één expliciet aan het percentage gekoppelde referentiebasis.

Varianten: onbekend totaal en basiskeuze/verklaring. Aantallen vragen gehele oplossingen; geld indien nodig exact in centen; rationale waarden bij maten.

## Technische contracten

1. Werk uitsluitend in een nieuwe bronmap `bronnen/rekenlab/bouwronde4c/` en een eigen implementatie-PR. **Niet activeren in `site/`** tijdens generatorbouw.
2. Sluit aan op 4A/4B-makercontract, centrale `check()`, rationale kern, deterministische RNG, publieke vraagprojectie, hints en foutcategorieën; geen tweede engine.
3. Vijf tiers en meerdere inhoudelijk verschillende varianten per ID, drie oplopende hints, uitleg, expliciete antwoordvormen en Nederlandse leerlingtaal.
4. Onafhankelijke exacte BigInt-/breukorakels reconstrueren de antwoorden uit zichtbare opgaveteksten. Test seeds per tier/variant/structuur, afleiders, foutpatronen, antwoordlekken, contextwissels en bereikbaarheid van dekkingssleutels.
5. Iedere opgave draagt uitsluitend haar primaire vaardigheids-ID. Een opgave met een verborgen beroep op een andere vaardigheid levert daar geen mastery-credit voor op. Nieuwe mastery-policies moeten bij latere integratie per primaire denkhandeling worden vastgesteld.
6. Bestaande 42 vaardigheden, generatorversie 2.5.0, historische sessies, G1/G2/G3, eerste-antwoordregistratie, resultaatcontract 1.0 en Rekenhuis inclusief blijvende muntbonus blijven ongewijzigd.
7. `rk.v.008` blijft inactief en is géén voorwaarde voor procentgeneratoren.
8. Vóór een eventuele integratie: bevroren 2.5.0-fixture en oude saves vergelijken, browser-`.js` distributie genereren, Chromium/WebKit en mobiele invul- en keuzeroutes testen; kies dan pas een nieuwe productieversie.

## Samenloop, acceptatie en publicatie

- **PR #191:** bestaand acceptatiepakket is bewust gebonden aan 40 vaardigheden/2.4.0. Laat de branch intact; gebruik dit pakket niet als bewijs voor 42 of toekomstige procentvaardigheden.
- **PR #220:** aanvullende hercontrole van 42 vaardigheden, geen generatorwijziging. De laatst gecontroleerde CI-run was geannuleerd; niet stilzwijgend als geslaagd beschouwen.
- **PR #221:** Rekenhuis-herstel en integrale controles zijn al gemergd. Respecteer het herstel van asynchrone opslag, hints en wachtroutes.
- **Live hosting:** het integrale verslag van #221 constateert live commit `cdc1f4c` en SFTP-TCP-timeouts vóór authenticatie. Een merge naar main is geen publicatie. Geen hosting-/workflowaanpassingen zonder afzonderlijk akkoord.
- Didactische open punten D01–D07 blijven open. Nieuwe procentdoelen vragen een eigen leerlingproef en beoordeling van 1F/2F-dekking.

## Vrijgavebesluit

**GO voor zelfstandige ontwerpgeneratoren .009–.013**, onder voorbehoud van afzonderlijke overlapcontrole. **NO-GO voor automatische activering/publicatie** of claim van leerlijnvolledigheid op basis van deze ontwerp-PR.

De beoogde groei is **42 naar maximaal 47 actieve vaardigheden**, maar alleen na gecontroleerde generatorontwikkeling en een latere eigen integratie-PR. Procentuele verandering volgt in een aparte ronde.
