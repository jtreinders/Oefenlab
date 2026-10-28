# Ontwikkelplan – Enzymen 6 vwo

**Status:** ontwerp, niet mergen of publiceren. Eigen applicatie en eigen tegel **Enzymen · Proefversie · 6 vwo** pas bij aantoonbaar werkende en didactisch geaccepteerde versie.

## Afbakening en positie
- Zelfstandige module in `site/scheikunde/enzymen/`, broncode en tests onder `bronnen/enzymen/`.
- Niet doorbouwen op de onderbouw-enzymquiz uit het Spijsverteringslab; die hoort bij biologie en een ander niveau.
- Vormgeving en terugnavigatie volgens AGENTS.md en bestaande Buffers-app.
- De precieze leerdoelen en paragraafindeling uit *Chemie Overal* moeten tegen de daadwerkelijke door de gebruiker gebruikte editie worden gecontroleerd. Zonder controle niet claimen dat het boek precies deze opgaven vraagt.

## Didactische kern
**Oefenen**
1. Enzym, substraat, product, actief centrum en enzym-substraatcomplex herkennen en verklaren.
2. Energiediagram van ongekatalyseerde en gekatalyseerde route lezen: lagere activeringsenergie, gelijke reactiewarmte en geen verandering van de ligging van het evenwicht.
3. Reactiesnelheid vergelijken bij variatie van substraatconcentratie, enzymhoeveelheid en remming.
4. Temperatuur en pH verklaren zonder 'hogere temperatuur = altijd sneller'; aantasting/denaturatie van het enzym als afzonderlijk verschijnsel.
5. Oefenen met gegevens, grafieken, meettabellen en conclusies op vwo6-niveau. Gegevensinterpretatie belangrijker dan formule invullen.

**Vrij proberen**
- Eén simulatie met duidelijk gescheiden bediening van [S], hoeveelheid enzym, temperatuur, pH en remming.
- Realtime reactiecurves en substraatomzetting als model, met schakelbare referentiesituatie.
- Schematisch 2D-deeltjesmodel voor binding, reactie en productafgifte; niet suggereren dat de animatie een moleculaire tijdschaal of werkelijk deeltjesaantal toont.
- Twee modi: (a) alleen kinetiek in optimale omstandigheden, (b) kwalitatieve omgevingsfactoren. Onderscheid expliciet.

**Uitleg**
- Stap-voor-stap proces van substraatbinding en katalyse, energiediagram, begrippen en aanpak van meetgrafieken.
- Contexten uit biochemie/levensmiddelen/industrie uitsluitend waar passend bij de gecontroleerde leerdoelen.

## Chemisch/wiskundig model
- Voor basale kinetiek optioneel (v_0=V_{max}[S]/(K_m+[S])), uitsluitend met de toelichting dat dit een vereenvoudigd model met aannames is en niet op elk enzym toepasbaar.
- Gebruik dimensie- en eenheidscontroles en fysisch zinvolle begrenzingen; geen negatieve concentraties of snelheden.
- Competitieve en niet-competitieve remming pas nadat het didactische niveau is vastgesteld; maak onderscheid tussen het onderwijsschema en formele kinetische mechanismen.
- Temperatuur-/pH-effect: niet automatisch kwantitatief voorspellen met willekeurige 'natuurwetten'; kies toetsbaar voorbeeldmodel, duidelijk aangeduid als illustratief.
- Evenwicht/activeringsenergie: katalysator versnelt voorwaartse én teruggaande reactie en verandert K niet.

## Interactie-ontwerp
- Begin bij Oefenen; daarnaast Vrij proberen en Uitleg, zoals Buffers.
- Eén primaire oefenactiviteit tegelijk zichtbaar, heldere navigatie en voortgang per vaardigheid.
- Antwoordcontrole op wetenschappelijke notatie, significante cijfers waar relevant, eenheden, redeneringen, hints en toetsvragen.
- Kleur/typografie via Oefenlab-tokens; voldoende contrast; mobiel zonder horizontaal scrollen.

## Uitvoering
**Fase 1:** boekleerdoelen verifiëren; wireframe, datamodel en onafhankelijke rekenkern met tests.
**Fase 2:** SVG-animatie enzym-substraatproces, simulatie en grafieken; controle dat model en visualisatie consistent zijn.
**Fase 3:** stapsgewijze oefenopgaven, denkvragen, echte grafiekinterpretatie en feedback.
**Fase 4:** chemisch-inhoudelijke audit en modelgrenzen.
**Fase 5:** Node-tests, browseracceptatie desktop/tablet/mobiel, toegankelijkheid, screenshotreview, `tools/controleer.py`, CI, eigen tegel + kaartplaatje, docentacceptatie.
**Fase 6:** merge volgens AGENTS.md; automatische publicatie afzonderlijk controleren.

## Acceptatiecriteria
- Berekeningen zijn onafhankelijk geverifieerd tegen grenswaarden en eenheden; geen visuele animatie die chemisch onjuiste conclusies suggereert.
- De drie werkvormen zijn compleet en duidelijk verschillend; leerlingen krijgen voldoende zelfstandig oefenmateriaal.
- Geen andere labs gewijzigd; geen externe CDN of tracking.
- Screenshotvergelijking op drie schermformaten en testresultaten staan in `bronnen/enzymen/controle/`.
- Pas na acceptatie een tegel **Proefversie · 6 vwo**. Geen tegel voor een lege of demonstratieve versie.

## Samenwerking
Codex werkt parallel aan Amfolyten PR #202: verander die PR en `site/scheikunde/amfolyten/` niet vanuit deze branch. Buffers op main blijft ongewijzigd.

## Implementatie fase 1 – 25 oktober 2026
- `site/scheikunde/enzymen/index.html`: zelfstandige interface met Oefenen, Vrij proberen en Uitleg.
- `site/scheikunde/enzymen/model.mjs` en `app.mjs`: fasekeuze en eenvoudige SVG-weergave van E + S, ES en E + P; knoppen voor afspelen/pauzeren/reset, tempo en stop bij tabwissel. Verminderde beweging wordt gerespecteerd.
- `bronnen/enzymen/model.mjs` en `model.test.mjs`: modelbron en vier Node-tests opgesteld.
- Het door de docent aangeleverde referentiebeeld toont een enzym met een actief centrum, substraatbinding, ES-complex en productafgifte. De website bevat een eigen getekende, vereenvoudigde SVG-uitwerking; de afbeelding zelf is niet gekopieerd of gepubliceerd.
- In deze eerste illustratie is de enzymvorm nog statisch en de animatie is een opeenvolging van fasen, geen vloeiende beweging of natuurgetrouwe deeltjesreactie. Het reactiemechanisme E + S ⇌ ES → E + P is een didactische vereenvoudiging.
- **Nog nodig:** toets de visualisatie inhoudelijk en visueel, verbeter pasvorm van substraat/actief centrum, voeg vloeiende binding/productafgifte toe, voeg het energiediagram en kinetische simulatie toe, breid 6-vwo-vragen uit, voer Node-/browser-/websitecontroles uit en doe docentacceptatie. Geen tegel, geen publicatie, PR blijft concept.

## Implementatie fase 2 – energiediagram (25 oktober 2026)
- Een zelfstandig schematisch energiediagram is in het tabblad Vrij proberen toegevoegd, met de katalytische en ongekatalyseerde route, gelijke begin- en eindniveaus en lagere activeringsenergie bij de katalytische route.
- `site/scheikunde/enzymen/energie.mjs`: pure modelmodule, bronkopie in `bronnen/enzymen/energie.mjs`, vier Node-testgevallen in `bronnen/enzymen/energie.test.mjs`. `energie-ui.mjs`: SVG-tekening en tekstuele toelichting.
- Directe controle van eindpunten/modelwaarden uitgevoerd, vervolgens de eindpunten exact gelijk gemaakt om floatingpointverschillen te vermijden. Node-tests nog niet als volledige testreeks uitgevoerd; geen browseracceptatie.
- **Resterend:** vloeiende, didactisch kloppende beweging van substraat naar actief centrum en productafgifte; betere pasvorm en induced-fit-weergave; kinetische simulatie, inhoudelijke 6-vwo-opgaven en onafhankelijke chemische en technische tests. PR blijft een concept, niet mergen/publiceren.

## Implementatie fase 3 – kinetiek (25 oktober 2026)
- Michaelis-Menten-model `site/scheikunde/enzymen/kinetiek.mjs` met invoer [S], [E] en vaste modelparameters Km = 2 mmol/L, kcat = 5 min⁻¹. Het resultaat is een illustratieve beginsnelheid v₀ in mmol/(L·min).
- Vrij proberen heeft nu schuifregelaars voor substraat- en enzymconcentratie, een interactief snelheidsdiagram en een Vmax-indicatie.
- Rekenkern gekopieerd naar `bronnen/enzymen/kinetiek.mjs`; vijf Node-testgevallen in `bronnen/enzymen/kinetiek.test.mjs`.
- Dit model gebruikt standaard aannames van eenvoudige Michaelis-Menten-kinetiek en voorspelt niet automatisch de effecten van temperatuur, pH, productremming of alle mogelijke enzymmechanismen. De waarden zijn niet afkomstig uit het leerboek of metingen.
- **Open:** volledige tests nog uitvoeren; animatie verfijnen tot vloeiende binding en vrijgave; uitgebreider rekenleerpad, browser-/toegankelijkheidscontrole, zelfstandig onderwijskundig oordeel. PR blijft draft, geen tegel, geen publicatie.

## H17 – ontwikkelronde omgevingsfactoren (26 oktober 2026)
- Nieuwe illustratieve rekenmodule `omgeving.mjs` in `bronnen/enzymen/` en `site/scheikunde/enzymen/` met onafhankelijke temperatuur- en pH-factoren. Instelbaar referentieoptimum: 37 °C, pH 7,0. De getoonde Gaussvorm is een ontworpen didactische curve, geen algemene natuurwet of exacte denaturatiekinetiek.
- `omgeving-ui.mjs` en een eigen paneel in `index.html` toegevoegd. Leerlingen kunnen temperatuur en pH onafhankelijk regelen. De bestaande beginsnelheid uit Michaelis–Menten wordt vermenigvuldigd met de **illustratieve** relatieve factor; referentiesituatie en geselecteerde omstandigheden worden als getallen getoond.
- UI gekoppeld aan bestaande tabs en de sliders voor [S] en [E]. De bestaande modules blijven behouden.
- `omgeving.test.mjs`: tests toegevoegd voor optimum, afwijkingen, randwaarden en ongeldige waarden. Rechtstreeks gecontroleerd op 1.479 combinaties met begrensde eindige factoren; drie site-JavaScriptmodules op syntaxis gecontroleerd.
- Open: Node-testreeks en Chromium/browseracceptatie daadwerkelijk uitvoeren; screenshotreview, leerboekafstemming en docentacceptatie. **Geen merge/publicatie** voordat alle vereiste tests groen zijn. Volgende inhoudelijke ronde: induced-fit-visualisatie, daarna wetenschappelijk verantwoorde remmingsmodellen en grafiekinterpretatie.

## H17 animatieronde – induced fit (26 oktober 2026)
- Toegevoegd: zuiver interpolatiemodel `animatie.mjs` in bron en website met posities van het substraat, mate van passing van de flexibele rand en vrijgave van het product. Drie fasen blijven behouden.
- `app.mjs` tekent tussenliggende beeldstappen, inclusief bewegend substraat en zichtbaar aanpassende rand van actief centrum. Bestaande faseknoppen, snelheidskeuze, pauze, reset en tabbladstop zijn behouden; bij verminderde beweging wordt direct de eindfase getoond.
- Aanvullende `animatie.test.mjs` toegevoegd voor fasegrenzen, interpolatie en ongeldige waarden.
- Dit is een schematische *induced-fit*-illustratie, geen structureel correct 3D-eiwitmodel of moleculaire dynamica. 3D is bewust nog niet ingebouwd: eerst de leesbaarheid van deze 2D-versie beoordelen.
- Open acceptatie: Node en echte Chromiumtests, visualisatie/screenshotreview en leerboek-/docentcontrole; niet mergen vóór groen resultaat.
