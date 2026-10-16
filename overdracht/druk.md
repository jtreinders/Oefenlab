# Overdracht Druk — Oefenlab

## Doel en afbakening

Druk is een onderdeel van de educatieve site jtreinders.nl, bestemd voor `jtreinders/Oefenlab`, pad `site/natuurkunde/druk.html`. Vak Natuurkunde/NaSk1, leerjaar 4 vmbo-GT/TL, Nova H14.4. Leerlingen onderzoeken contactdruk en oefenen kracht, oppervlakte, druk en eenheden.

Dit document betreft **Druk**. Het uitgebreide pakket bevat daarnaast de rekenmachine, Ecosysteemlab, Verkeerslab, hefbomen en de gewijzigde krachtenapps, elk met een eigen overdracht.

## Versie en datum

Laatste opgeleverde versie van 16 oktober 2026; geen oorspronkelijk semantisch versienummer. Overdracht gemaakt op 16 oktober 2026. De HTML en alle zes oorspronkelijke bron-/hulpscripts zijn byte voor byte gekopieerd; er is geen inhoud gewijzigd. De oude wijzigingenlijst is eveneens integraal opgenomen. `SHA256SUMS.txt` legt de bestanden vast.

Eerdere levering: druk.html, WIJZIGINGEN-druk.md en druk-site.zip. De HTML in dit pakket is identiek aan de HTML in die zip. De repository en de live site zijn voor deze overdracht niet onderzocht; dit is de laatste chatlevering, geen claim over de huidige productieversie.

## Inhoud en keuzes behouden

De gebruiker wil uitbreidingen in de bestaande stijl van de site, losse HTML-pagina's plus concrete overdracht in plaats van steeds de hele site. Deze app bouwt voort op de krachtenapps en de analyse van H14. De gebruiker vroeg expliciet door te gaan met druk; onderstaande concrete invulling is vervolgens gebouwd, niet elk implementatiedetail is afzonderlijk door de gebruiker gekozen.

- Tabs **Oefenen**, **Vrij proberen** en **Uitleg**. De app opent op Uitleg.
- Vier onderwerpen: kracht en oppervlakte; rekenen met druk; eenheden omrekenen; druk in de praktijk.
- Dekking leerdoelen 14.4.1–14.4.5: effect kracht/oppervlak; definitie en eenheden; p=F/A, F=p·A, A=F/p; N/cm²↔Pa; toepassingen van grotere/kleinere druk.
- Nederlands en vmbo-taal, met Nederlandse getalweergave. Invoer accepteert decimale komma of punt, geen duizendtalscheiding.
- 22 vaste oefenvarianten, hulpniveau, hints, uitwerkingen en feedback. Rekenen met de totale oppervlakte, inclusief twee voeten; ook massa naar kracht.
- Proef A en B naast elkaar. Vijf voorbeelden: blokken, sneeuwschoenen, funderingen, snijvlak, punt. Kracht en oppervlak wijzigbaar; optioneel dezelfde kracht; massa-invoer alleen bij geschikte voorbeelden.
- Formules hanteren gemiddelde contactdruk. 1 N/cm² = 10.000 Pa; 1 m² = 10.000 cm². Bij massa-invoer g=10 N/kg, voorwerp in rust op horizontale ondergrond zonder overige verticale krachten.
- Indrukking is uitdrukkelijk een schematische illustratie, geen materiaalmodel, voorspelling van diepte of veiligheidsberekening. Grootteverhoudingen in de tekeningen zijn niet op schaal.
- Afspelen bestaat uit vier tekststappen per onderwerp, met markering in de tekening. Daarnaast bestaat een afzonderlijke indruk-animatie met pauze. Er is geen audio of spraakfunctie.
- Bestaande lichte Oefenlab-stijl, gedeelde lettertypen/CSS, natuurkundekleur #c2410c, zichtbare focus, tabnavigatie, statusfeedback en minder-beweginginstelling. Op smalle schermen is de tekening horizontaal verschuifbaar.
- Statische HTML, inline CSS/JavaScript en eigen SVG, geen framework/backend/CDN. Geen leerlinggegevens naar een server. `localStorage`-sleutel `druk_progress` voor vier tellers; tabel met maximaal vijf vergelijkingen alleen in de sessie.

## Af en getest

De pagina, vier uitlegonderwerpen, 22 oefeningen, vijf proefcontexten, instellingen, tabel en animatie zijn gebouwd. Zes testgroepen in `test.cjs` slaagden bij de laatste levering:

1. Referentieberekeningen, nul kracht, komma-invoer en ongeldige invoer.
2. Alle 22 correcte antwoorden en afscherming van antwoorden in het diagram; niet dubbel tellen binnen dezelfde poging.
3. Geen zelfstandige score na een fout, hint of getoonde oplossing.
4. Vrije invoer, equivalente oppervlakte-eenheden, massa en validatie.
5. Animatie, pauze/hervatten, reset, gewijzigde invoer, minder beweging en geblokkeerde opslag.
6. Contextwissels, tabel met maximum vijf regels, tabtoetsen en vier uitlegstappen.

JavaScript-syntaxis was gecontroleerd. Een montage van de SVG-tekeningen is visueel bekeken. Daarna zijn nog kleine wijzigingen aan punt/fundering/indrukkingscontour gedaan; de model-/bedieningstests zijn daarna opnieuw geslaagd. De definitieve aangepaste diagrammen zijn niet nogmaals als complete browserpagina gecontroleerd.

Bij deze overdracht is uitsluitend de integriteit gecontroleerd: kopieën, vergelijking met de vorige zip, complete bronbestanden en overeenstemming tussen broninhoud en HTML. Geen nieuwe inhoudelijke wijzigingen.

## Bekende fouten en zwakke plekken

- Volledige browser-/layouttest ontbreekt, met name de integratie met de gedeelde CSS, terugknop en weergave op 390, 1280 en 1920 pixels. jsdom bewijst geen visuele juistheid.
- Uitleg en proefcontext zijn niet inhoudelijk gekoppeld: de bestaande proef blijft bij een onderwerpwissel staan, terwijl uitlegteksten vaste voorbeelden gebruiken. Bij rekenen noemt de uitleg bijvoorbeeld 200 N/100 cm², ook als een leerling eerder andere waarden instelde.
- Automatische uitleg markeert kracht/oppervlak per stap, maar is geen volledige doorlopende animatieles die alle beschreven situaties vanzelf instelt. Geen gesproken uitleg.
- Schematische sneeuwschoenen zijn eenvoudige vormen; mesanimatie verandert de wigvorm bij het indrukken in plaats van een volledig star voorwerp te verplaatsen.
- In oefenmodus blijft het diagram een algemene illustratie, niet een opgave-specifieke scène. De opdrachtgegevens zijn leidend.
- Score telt geslaagde pogingen, geen unieke vragen of beheersing. Een opdracht opnieuw openen kan opnieuw meetellen. Een eerdere fout/hint kan door een nieuwe poging te starten worden verlaten; dit is geen beveiligd toetssysteem.
- Vragenbank is eindig en in vaste volgorde, geen willekeurige getallen of adaptieve selectie. Antwoordtolerantie is 0,1% (minimaal 1e-9).
- Bij zeer kleine waarden kan een eenhedenwissel JavaScript-exponentnotatie in een invoerveld zetten, terwijl de invoerparser die notatie niet accepteert. Bij een vervolgversie controleren; hier niet gerepareerd.
- Gewijzigde proefinvoer blokkeert animatie en bewaren tot Pas proef toe. Bij tab-/onderwerpwissels blijft dergelijke nog niet toegepaste invoer bestaan; dat kan uitleggebruik verwarren.
- De proefhistorie bewaart alleen getallen, niet de naam van de context, en verdwijnt bij herladen. Voortgang heeft geen ingebouwde resetknop en blijft alleen in dezelfde browser/origin.
- Geen koppeling met leerlingvolgsysteem, centrale voortgang of export. Niet als bewezen bug beschouwen dat zulke functies ontbreken; ze waren niet gebouwd.

## Openstaand en later

Voor Druk stond concreet nog open: plaatsing/integratie, startpaginategel, links controleren, volledige browsercontrole op genoemde breedtes en toegankelijkheidscontrole met echte bediening. Er was geen expliciet door de gebruiker goedgekeurde extra druk-uitbreidingslijst. De zwakke plekken hierboven zijn vervolgpunten, geen reeds uitgevoerde verbeteringen. Audio, materiaalmodellen of extra leerstof zijn niet toegezegd als onderdeel van deze levering.

De bredere chat bevatte de volgende andere projecten en wensen. Ze horen niet bij deze drukpagina; hun laatste volledige bestanden zijn nu elders in dit uitgebreide pakket opgenomen:

- **Hefbomen en katrollen / krachtenapps:** gevraagd H14 volledig naast de bestaande apps te leggen en ontbrekende onderdelen aan te vullen. Eerdere levering hefbomen-krachten-site.zip met hefbomen-katrollen.html en gewijzigde krachten-tekenen.html en krachten-samenstellen.html; zie de aparte overdracht/hefbomen.md in dit pakket. Druk is de daaropvolgende aanvulling H14.4.
- **Verkeerslab:** expliciet geparkeerd. Reactiesnelheid, reactieafstand, remweg en stopafstand met echte beweging; auto stad/snelweg, trein, fiets, hardloper. Variabelen remkracht, massa, versnelling/vertraging. Parcours met gemiddelde snelheid expliciet voor later. Niet stilzwijgend hervatten tijdens Druk-werk.
- **Ecologie:** bestaande simulatie onder Vrij proberen, onderzoeksopdrachten onder Oefenen; wens geanimeerde uitleg door de app later, destijds te groot. Dieravatars en een ecosysteembeeld dat reageert op extreme veranderingen besproken; Noordzee moet vergelijkbare uitwerking krijgen. Weide en sloot toegevoegd als gewenste leefomgeving: mest/stikstof, producent die positief en producent die negatief reageert, doorwerking in gespecialiseerde consumenten, reiger als verbinding tussen sloot en weide. Uitvoeringsstatus moet uit de eigen appbestanden worden vastgesteld, niet uit deze drukoverdracht.
- **Rekenmachinehelpdesk:** aanpassen aan Casio 82NL+, functies controleren aan handleiding, leerlingvragen zoals decimaal↔breuk en kwadraatknop, afspeelbare antwoorden, ruimte voor circa 15 extra veelgevraagde onderwerpen. Exacte huidige status niet uit deze drukbestanden af te leiden.

## Bronnen en licenties

Inhoudelijke bron: door gebruiker aangeleverde `Nask1 4TL.pdf`, Nova Nask 1 4 vmbo-GT, H14.4 leerdoelen boekpagina 109 (PDF-pagina 111), samenvatting boekpagina 130 (PDF-pagina 132). Editie/jaar niet betrouwbaar vastgelegd. Het boek is niet als vrij gelicentieerd vastgesteld en wordt niet in dit pakket heruitgegeven. De leerdoelen zijn in de app uitgewerkt in eigen formuleringen/opdrachten, geen ingescande boekafbeeldingen.

Alle apptekeningen zijn in deze chat gemaakte SVG-vormen. Er zijn geen stockfoto's, externe 3D-modellen of andere externe beeldbestanden gebruikt. Teksten, oefenvragen en code zijn tijdens het project opgesteld. Er is geen expliciete open-source-/Creative Commons-licentie afgesproken; dit pakket verleent niet namens derden aanvullende rechten. De repositorybeheerder kan voor het eigen werk een passende licentie vastleggen. Gedeelde sitestijl/lettertypen behouden hun bestaande herkomst en licentie. jsdom en sharp zijn alleen testhulpmiddelen, worden niet gebundeld in de leerlingpagina en zijn geen meegeleverde afhankelijkheden.

## Integratie en bestanden

- `site/natuurkunde/druk.html`: volledige laatste leerlingpagina.
- `bronnen/druk/druk-work/`: oorspronkelijke app.js, shell.html, style.css, build.py, test.cjs en render.cjs.
- `bronnen/druk/README.md`: reproduceerbare bouw- en testinstructies met de oude relatieve paden intact.
- `bronnen/druk/WIJZIGINGEN-oorspronkelijk.md`: oorspronkelijke overdracht integraal.
- `overdracht/druk.md`: dit document.

Bestaande afhankelijkheden in de repository: `site/gedeeld/oefenlab.css` en `site/terug.js`, inclusief eventuele door die gedeelde CSS gebruikte lettertypen. Die gedeelde bestanden zijn niet opnieuw geleverd of gewijzigd. Interne verwijzingen: `site/natuurkunde/hefbomen-katrollen.html` en `site/natuurkunde/krachten/krachten-tekenen.html`. Startpagina, indexen en redirects zijn niet aangepast. Bij uitpakken vanaf de repositoryroot sluit de site/-map direct aan.

## Tegel voor de startpagina

| Veld | Inhoud |
|---|---|
| Vak | Natuurkunde |
| Onderwerp | Krachten en druk · H14.4 |
| Titel | Druk |
| Soort | Interactieve oefenapp / simulatie |
| Doelgroep | Leerjaar 4 vmbo-GT/TL |
| Link vanaf site-root | natuurkunde/druk.html |
| Leerlingtekst | Onderzoek hoe kracht en contactoppervlakte de druk veranderen. Vergelijk sneeuwschoenen, funderingen en scherpe punten en oefen met druk berekenen en eenheden omrekenen. |
