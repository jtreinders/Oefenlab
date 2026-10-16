# Hefbomen en katrollen en aanvullingen krachtenapps

## Doelgroep, versie en bestanden
Natuurkunde/NaSk1, leerjaar 4 vmbo-GT/TL, Nova H14.1–14.3. Versie 1 van 16 oktober 2026. Bestanden: `site/natuurkunde/hefbomen-katrollen.html`, `site/natuurkunde/krachten/krachten-tekenen.html`, `site/natuurkunde/krachten/krachten-samenstellen.html`.

## Keuzes, status en later
De gebruiker vroeg leerdoelen H14 uit het aangeleverde boek naast de bestaande krachtenapps te leggen en ontbrekende onderdelen aan te vullen, met een nieuwe app over hefbomen/katrollen. Bestaande sitevormgeving behouden, alleen gewijzigde pagina's leveren. Zes onderwerpen, 28 oefenvarianten, armconstructie met digitale geodriehoek, momenten, evenwicht, werktuigen, balkmassa en katrollen gebouwd; gerichte correcties in twee bestaande apps. Druk werd vervolgens apart gebouwd en zit nu eveneens in dit pakket. De oude opmerking hieronder dat druk een vervolgstap is, beschrijft de situatie vóór de druklevering.

Negen testgroepen voor de nieuwe app geslaagd; de oude apps alleen syntax en gerichte wijzigingen gecontroleerd, niet volledig opnieuw functioneel getest. Echte browser-/touch-/schermlezercontrole en integratie van kaarten blijven open. Geen vrije takeltekening vanaf een leeg vlak; de leerling werkt met gegeven opstellingen. Kantelen geeft begindraairichting weer, geen volledige rotatiedynamica. Katrollen zijn ideaal zonder massa/wrijving; g=10 N/kg. Alle details, bronnen, tests en beperkingen volgen hieronder integraal.

## Bronnen en licenties
Gebruikersbestand Nova Nask1 4TL, H14; geen boekafbeeldingen overgenomen. Eigen SVG-tekeningen; oorspronkelijke krachtenapps door gebruiker aangeleverd. Voor oorspronkelijk werk en uitbreidingen is geen afzonderlijke open-sourcelicentie vastgesteld. Gedeelde fonts/stijl behouden hun bestaande rechten.

## Tegels
| Vak | Onderwerp | Titel | Soort | Leerlingtekst |
|---|---|---|---|---|
| Natuurkunde | Krachten / Werktuigen | Hefbomen en katrollen | Oefenen | Onderzoek hoe je met een kleine kracht een grote last verplaatst. Oefen met momenten, zwaartepunten, hefbomen en katrollen. |
| Natuurkunde | Krachten | Krachten tekenen | Oefenen | Oefen met het tekenen van krachten en herken waar ze aangrijpen. |
| Natuurkunde | Krachten | Krachten samenstellen | Oefenen | Onderzoek de resulterende kracht en oefen met krachten samenstellen en ontbinden. |

De twee laatste kaartteksten zijn integratievoorstellen, geen gewijzigde startpagina. Bestaande kaartidentiteiten en routes behouden.

## Overdracht en behoud
Deze overdracht is samengesteld op 16 oktober 2026 voor repository `jtreinders/Oefenlab`. De hieronder genoemde sitebestanden zijn de complete laatste chatlevering, ongewijzigd gekopieerd. De live site en repository zijn niet als bron voor deze export gebruikt. Geen nieuwe appfuncties of reparaties zijn uitgevoerd. Alle gedeelde stijlen, lettertypen en terugknoppen moeten uit de bestaande repository blijven komen. De eigen appbronnen en oorspronkelijke overdracht zijn meegeleverd. SHA256SUMS.txt maakt controle op ongewijzigde bestanden mogelijk.

De volledige oorspronkelijke wijzigingenlijst volgt hieronder integraal en is onderdeel van deze overdracht. Oudere secties beschrijven eerdere uitbreidingen; de nieuwste sectie is leidend. De daarin beschreven tests zijn historische uitgevoerde controles, geen nieuw uitgevoerde browsercontrole tijdens het verpakken.

---

## Integrale oorspronkelijke overdracht

# Hefbomen en katrollen — versie 1

## Oplevering voor Claude

Deze uitbreiding hoort bij de bestaande statische Oefenlab-site. De zip bevat uitsluitend drie nieuwe/gewijzigde HTML-bestanden en deze overdracht als `WIJZIGINGEN.md`. Geen installatie, externe bibliotheken of bouwstap op de server nodig.

Plaats de bestanden op de hieronder genoemde locaties. De aangeleverde krachtenapps stonden in een map `krachten/`; binnen de volledige site is dat `natuurkunde/krachten/`. Die bestaande sitepaden zijn aangehouden. Eventuele kleine doorverwijsbestanden rechtstreeks onder `natuurkunde/` blijven ongewijzigd.

Verkeerslab staat geparkeerd en is niet aangepast. H14.4 Druk wordt een afzonderlijke vervolgstap en is niet opgenomen.

## Per bestand

### Nieuw: `natuurkunde/hefbomen-katrollen.html`

Eén HTML-bestand met eigen inline CSS, JavaScript en SVG-tekeningen. Gebruikt `../gedeeld/oefenlab.css` en `../terug.js`, met `body data-vak="natuurkunde"`.

Zes onderwerpen, elk met de tabs Oefenen, Vrij proberen en Uitleg:

1. **Draaipunt en arm:** werklijn, loodrechte arm, schuine krachten en een kracht waarvan de werklijn door D gaat. Leerlingen kunnen zelf een arm tekenen met twee aanwijzingen of met coördinatenvelden. Een verplaatsbare en draaibare digitale geodriehoek heeft een maatverdeling in meters van het model.
2. **Moment en draairichting:** M = F · l; onbekende kracht of arm; linksom en rechtsom; vrij variëren van kracht, aangrijpingspunt en richting.
3. **Hefboom in evenwicht:** momenten linksom en rechtsom, onbekende kracht/arm, ongelijke krachten in evenwicht. Extra brugopgave: twee tegengestelde krachten met somkracht nul kunnen toch samen een draaiend effect hebben.
4. **Werktuigen herkennen:** schematische tekeningen van flessenopener, steeksleutel, snoeischaar en notenkraker; enkele versus dubbele hefboom. Een dubbele hefboom bestaat uit twee verbonden hefbomen, niet simpelweg uit twee armen.
5. **De balk weegt mee:** zwaartepunt van een gelijkmatige rechte balk, Fz = m · g, draaipunt onder of naast Z, moment van de balkmassa en rekenen met drie krachten.
6. **Katrollen en takels:** vaste katrol, losse katrol, één vaste + één losse en twee vaste + twee losse. Doorlopende touwvoering, gekoppelde beweging van touw en last, markering van dragende touwdelen, krachtwinst en afstandsverhouding.

De app bevat **28 oefenvarianten**: vier per onderwerp 1–5 en acht voor katrollen. Ze komen in een vaste cyclus terug; bij momentopgaven variëren daarnaast getallen. Dit is geen onbeperkte bank met steeds nieuwe contexten.

Met hulp toont een passende aanwijzing; Zelfstandig verbergt die. Een hint, fout antwoord of bekeken uitwerking telt niet als zelfstandig goed. Afronding telt maximaal eenmaal per opgave. De leerling kan altijd verdergaan.

De uitleg loopt in vier stappen per onderwerp. Automatisch afspelen, pauzeren, handmatig verdergaan en opnieuw beginnen zijn mogelijk. De tekst en markeringen in de tekening veranderen per stap. Dit is visuele uitleg met tekst, geen gesproken audio. Daarnaast zijn er afzonderlijke bewegingsanimaties voor kantelen en hijsen.

### Gewijzigd: `natuurkunde/krachten/krachten-tekenen.html`

Gebaseerd op de door de gebruiker aangeleverde versie:

- De algemene uitspraak dat het zwaartepunt altijd in het midden ligt, is gecorrigeerd. Voor een rechte balk met gelijkmatige massaverdeling geldt dat wel.
- De plek van de resulterende normaalkracht is expliciet een vereenvoudiging voor de gebruikte symmetrische situaties.
- Een korte aansluiting naar werklijnen en momenten is toegevoegd, met een link naar de nieuwe app. De constructie van de arm wordt in de nieuwe app geoefend; er is geen tweede armconstructietool in de oude app ingebouwd.
- Externe Google Fonts vervangen door de gedeelde lokale stylesheet.
- Donkere stijlen verwijderd; hoofdvariabelen aangesloten op de gedeelde lichte sitekleuren en lettertypen. Diagramkleuren blijven onderscheidbaar.
- Meta description, vakkenmerk en gedeelde teruglink toegevoegd. Bestaande oefeningen en bediening zijn behouden.

### Gewijzigd: `natuurkunde/krachten/krachten-samenstellen.html`

Gebaseerd op de door de gebruiker aangeleverde versie:

- Bij krachten op één lijn is het onderscheid tussen somkracht nul en draaievenwicht toegevoegd, met verwijzing naar het vrij onderzoek in de nieuwe app.
- Bij de kop-staartmethode wordt verduidelijkt dat het verschuiven van een kopie een vectorconstructie is. In een echte situatie kan het verplaatsen van een aangrijpingspunt het moment veranderen.
- Dezelfde integratie met lokale lettertypen, gedeelde lichte stijl, vakkenmerk, meta description en teruglink als hierboven.
- Bestaande oefeningen voor tekenen, rekenen, samenstellen en ontbinden blijven aanwezig.

## Leerdoelen en herkomst

Bron: de door de gebruiker aangeleverde *Nova Nask 1, 4 vmbo-GT, deel B*. De leerdoelen staan op boekpagina 72, 88 en 100; het overzicht op 128–129. De PDF-paginanummers liggen twee hoger.

| Leerdoelen | Verwerking |
|---|---|
| 14.1.1–14.1.2 | Uitleg moment en arm, armconstructie, rekenen met M/F/l, vrij variëren |
| 14.1.3–14.1.4 | Evenwicht voorspellen, onbekende kracht en arm, vergelijking van momenten |
| 14.1.5 | Vier werktuigen herkennen als enkele/dubbele hefboom |
| 14.2.1–14.2.2 | Uitleg zwaartepunt, plaats Z bij de modelbalk bepalen |
| 14.2.3 | Verklaren waarom het moment van Fz wel/niet meetelt |
| 14.2.4 | Berekening van evenwicht inclusief balkmassa |
| 14.3.1–14.3.2 | Vaste/losse katrol en vier getekende opstellingen met bewegende onderdelen |
| 14.3.3–14.3.4 | Dragende touwdelen, krachtwinst, touwlengte, hijsafstand en onbekende lastkracht |
| 14.4.1–14.4.5 | Niet opgenomen: Druk wordt een aparte app |

Op boekpagina 88 is het tweede leerdoel foutief opnieuw 14.2.1 genoemd. De taxonomietabel daaronder geeft 14.2.2; die nummering is hier gebruikt.

De leerdoelen zijn in uitleg, oefeningen of vrij onderzoek verwerkt. Een leerling tekent nog niet zelf een volledige takel vanaf een leeg vlak. De app is een ondersteuning van het leerdoel uitleggen met een tekening, geen automatische beoordeling van zo’n vrije ontwerptekening. Er zijn geen boekafbeeldingen gekopieerd; alle apptekeningen zijn eigen SVG-schematiseringen.

## Belangrijke modelkeuzes

- Lengte in meter, kracht in newton, moment in N·m, g = 10 N/kg.
- De arm wordt geometrisch bepaald als loodrechte afstand van D tot de werklijn. Bij de armopgaven wordt ook de getekende constructie gecontroleerd, met een tolerantie van 0,07 m voor de eindpunten in het model.
- De modelbalk is 3 m lang, recht, overal even dik en van hetzelfde materiaal. Z ligt op 1,5 m vanaf links. De steunkracht door D heeft geen moment om D.
- De kantelanimatie toont de richting van het beginmoment. Hoeksnelheid en rotatiedynamica worden niet fysisch doorgerekend. De getoonde momenten horen bij de horizontale beginstand, zoals expliciet vermeld bij de tekening.
- Voor katrollen worden wrijving en de massa van touw en katrollen verwaarloosd. De beschreven krachten gelden bij langzaam hijsen met constante snelheid, niet tijdens de aanloop.
- In hetzelfde ideale touw is de spanning gelijk. Voor n verticale dragende delen geldt Ftrek = Flast/n en stouw = n·h.
- Het aantal katrollen is geen algemene vervanging voor het aantal dragende touwdelen. De losse katrol en de takel met één extra vaste omloopkatrol hebben allebei n = 2. De vergelijking daarvan is onderdeel van de oefeningen.
- De geodriehoek gebruikt modelmeters, niet fysieke schermcentimeters. De schermgrootte heeft daardoor geen invloed op de berekende afstand.

## Bediening en privacy

- Geodriehoek: slepen; pijltjes verplaatsen; A/D draaien; daarnaast een schuifregelaar voor de hoek.
- Arm: twee plaatsen aanwijzen of eindpuntcoördinaten invoeren; D is bij de coördinateninvoer automatisch het beginpunt.
- Sliders, keuzelijsten en knoppen zijn met toetsen te bedienen. Tabs ondersteunen links/rechts, Home en End.
- Bij de voorkeur voor minder beweging worden de bewegingsanimaties direct op hun eindstand gezet. De uitleg kan nog steeds stap voor stap worden gelezen.
- Op smalle schermen kan de tekening binnen een apart, focusbaar vlak horizontaal worden verschoven zodat de schaal en labels leesbaar blijven. De pagina zelf gebruikt een enkele kolom.
- Alleen aantallen afgeronde en zelfstandig goede oefeningen worden lokaal bewaard onder `hefbomen_progress`, met try/catch. Geen accounts, leerlingnamen of serveropslag. Verwijdering van browseropslag wist deze voortgang.

## Controles

Negen geautomatiseerde testgroepen op de nieuwe HTML, met jsdom en een gecontroleerde klok, zijn geslaagd:

1. Loodrechte afstand, projectie op de werklijn, momenten en tekens.
2. Evenwicht inclusief balkmassa en het krachtenkoppel met somkracht nul.
3. Referentie-uitkomsten van katrollen en behoud van kracht × afstand.
4. Alle 28 oefenvarianten: antwoorden, armconstructies en eenmaal tellen van scores.
5. Afwijzen van onjuiste armconstructies; hints en uitwerkingen leveren geen zelfstandige score.
6. Tonen/verbergen van de SVG-geodriehoek, verplaatsen met toetsen en draaien.
7. Beweging voor de vier katrolopstellingen, pauzeren/hervatten en afbreken bij onderwerpwissel.
8. Verminderde beweging en functioneren met geblokkeerde localStorage.
9. Herstellen van voortgang met opnieuw ingelezen opslag en vier uitlegstappen voor ieder onderwerp.

JavaScript-syntaxcontrole voor alle drie de HTML-bestanden is geslaagd. De bronbestanden bevatten geen externe fontverwijzingen of donkere mediastijlen meer. Representatieve SVG-tekeningen zijn apart gerenderd en visueel gecontroleerd: schuine arm, balkmassa, vierdragende takel, losse katrol, snoeischaar en krachtenkoppel.

**Nog niet uitgevoerd:** echte browsercontrole van de volledige pagina’s, touch-sleepbediening, vloeiendheid, schermlezeruitvoer, netwerklijst en weergave op 390/1280/1920 px. De beschikbare omgeving biedt hiervoor geen toegestane browsercontrole. De twee bestaande apps zijn op syntax en de gerichte wijzigingen gecontroleerd, niet volledig opnieuw functioneel getest. Controleer deze punten voor publicatie.

## Integratievoorstel voor Claude

Voeg de nieuwe app toe aan de startpagina en aan het bestaande krachtenoverzicht. Deze indexbestanden zijn niet gewijzigd.

- Vak: **Natuurkunde**
- Onderwerp: **Krachten / Werktuigen**
- Titel: **Hefbomen en katrollen**
- Soort: **Oefenen**
- Pad: `natuurkunde/hefbomen-katrollen.html`
- Leerlingtekst: **Onderzoek hoe je met een kleine kracht een grote last verplaatst. Oefen met momenten, zwaartepunten, hefbomen en katrollen.**

Voor de kaart in `natuurkunde/krachten/index.html` is de link `../hefbomen-katrollen.html`.

De wijzigingen aan de twee bestaande apps zijn gebaseerd op de bijgevoegde zip. Als Claude inmiddels nieuwere versies heeft, neem dan de gerichte inhouds- en integratiewijzigingen over in die versies; overschrijf geen later werk blind.

Niet gewijzigd: algemene startpagina, onderdelen.js, terug.js, gedeeld/, bestaand krachtenoverzicht, doorverwijspagina’s, Verkeerslab en andere apps.
