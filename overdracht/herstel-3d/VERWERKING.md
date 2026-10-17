# Herstel van 3D, tegels en animaties

Uitgangspunt: nieuwste main `129757a` (PR #8), eigen branch `chatgpt/herstel-3d-en-bediening`. De eerdere overdracht en de aangeleverde herstelopdracht zijn gelezen. Geen wijziging op Plesk, geen merge naar main.

## A — Startpagina

Niveau en soort activiteit hebben eigen, subtiele labels. De 31 tegels, links, afbeeldingen en volgorde blijven behouden. Alle 21 gevraagde niveaulabels zijn werkelijk gerenderd en zichtbaar gecontroleerd op 1280 en 390 px. De tekst is nu bijvoorbeeld **3 vmbo**, **2 vmbo / 2 havo-vwo** en **Havo-vwo**. Spel en Simulatie blijven afzonderlijke typeringen.

## B/C — Keuze per applicatie na herstel

Alle rijen behouden de oorspronkelijke 2D-inhoud en invoer. Bij behouden 3D verschijnt die op dezelfde plek als het bronbeeld, met dezelfde afmetingen. De bron blijft aanwezig om dezelfde toestand te berekenen; hij is onzichtbaar en niet met de aanwijzer te bedienen zolang 3D actief is. Waarden invoeren gebeurt in de bestaande invoerpanelen. Bij tekenwerk schakelt de leerling naar 2D.

| Applicatie / bestanden onder site | Besluit | Reden en werking |
|---|---|---|
| `natuurkunde/druk.html` | Verbeteren | Werkelijke blokken, sneeuwschoenen, fundering, mes en punaise. Contactoppervlakken volgen dezelfde verhouding als de bronwaarden. Krachtpijl eindigt op het voorwerp. Eén kader; vijf oppervlakteverhoudingen gecontroleerd. |
| `natuurkunde/hefbomen-katrollen.html` | Verbeteren | Volumetrische balk, steunpunt, last en katrollen behouden; losse kijksectie weg. Gereedschapsplaatjes krijgen geen kunstmatige 3D-extrusie meer. |
| `natuurkunde/krachten/krachten-tekenen.html` | Verbeteren | Alleen boot en helling hebben 3D. Gesloten romp met kiel, dek en opbouw; transparant, rustig bewegend water. Vrij proberen biedt massa en vloeistofdichtheid; 2D en 3D lezen dezelfde diepgang. Getekende krachtpijl volgt de eigen tekening, zonder het oefenantwoord vooraf te geven. |
| `natuurkunde/krachten/krachten-samenstellen.html` | Verwijderen | Vlakke vectorconstructie; draaien van een geëxtrudeerd schema voegt geen leerdoel toe. Tekenen, meten en uitleg blijven 2D. |
| `natuurkunde/verkeerslab.html` | Verbeteren | Volumetrische voertuigen en vaste wegafstanden verduidelijken snelheid. Zelfde ritdata; één kader. Bestaande 300 km/u en rembediening blijven behouden. |
| `natuurkunde/reflections*.html` (vier varianten) | Verwijderen | Spel blijft volledig 2D. Geen 3D-interface of nieuwe spelregels. Bronvermelding behouden. |
| `natuurkunde/schakelingenlab/{schakelingenlab,practicum}.html` | Verwijderen | Het bouw- en meetschema blijft 2D. Extra ruimtelijk diagram verwijderd; stroomanimatie krijgt pauze en herstart zonder schakeling te wissen. |
| `natuurkunde/straling/animatie.html` | Verwijderen | Onafhankelijke extra kernmodellen waren geen equivalente weergave van de oorspronkelijke zestien animaties. Originele speler behouden, met pauze en herstart. Toegangsvraag en toegangscode ongewijzigd. |
| `natuurkunde/gaslab.html` | Verbeteren | Ruimtelijke deeltjesbak volgt dezelfde aantallen, temperatuur, volume en beweging; één kader. Geen extra gaswet of solver. |
| `natuurkunde/materialenlab.html` | Verbeteren | Alleen echte deeltjes- en apparatuurmodellen. Capillaire werking en trekdraad behouden volume; vlakke formuleoverzichten blijven 2D. |
| `scheikunde/stoffenlab.html` | Verbeteren | Werkelijke deeltjesmodellen behouden. Geen 3D-knop bij foto's, tabellen of vlakke tekeningen. Ethanoldeeltje toont twee C, zes H en één O met verbindingen. |
| `scheikunde/scheidingslab.html` | Verbeteren | Volumetrische opstellingen bij geschikte proeven; dezelfde bronparameters. Bij het aanvankelijke mengselschema zonder opstelling blijft 2D actief. |
| `scheikunde/deeltjeslab.html` | Verbeteren | Bestaande ruimtelijke atoom-, molecuul- en roostermodellen hergebruikt in hetzelfde kader; geen SVG als surrogaat. |
| `scheikunde/meetlab.html` | Verwijderen | Aflezen en omrekenen blijven 2D. Instrumenten en onderdompelanimatie behouden; geen extra 3D-keuze. |
| `scheikunde/massalab.html` | Verbeteren | Dezelfde molecuulgeometrie, formuleverhoudingen en reactietijd; één kader. Berekeningen en oefenen blijven in de oorspronkelijke app. |
| `scheikunde/titreerlab.html` | Verbeteren | Buret en erlenmeyer vervangen uitsluitend het hoofdbeeld. Meniscusvergroting, deeltjesbak, invoer en grafiek blijven staan. 48 hergebruikte druppelobjecten volgen de werkelijk toegevoegde hoeveelheid van 0,05 mL per druppel; geen wijziging van pH- of concentratieberekeningen. Vloeistofvorm volgt de vernauwing van de fles. |
| `scheikunde/formulelab.html` | Behouden | Bestaande ruimtelijke modellen en bediening behouden; demonstraties en beweging gekoppeld aan de pauzeerbare klok. |
| `scheikunde/reactielab.html` | Behouden | Bestaande gezamenlijke 2D/3D-stage behouden; dezelfde pauzeerbare reactietijd. |
| Krachtenoverzicht en Straling-vraagpagina | Alleen 2D / navigatie | Geen simulatie; geen nieuwe 3D nodig. |

De volledige inventarisatie **vóór** aanpassing staat in `INVENTARISATIE.md`.

## D — Animatiebediening

`site/gedeeld/animatie-bediening.js` bevat een kleine, expliciet gebruikte klok. Bestaande animaties vragen daar hun frames, wachttijden en intervalacties aan. Geen overschrijving van browserfuncties of nieuwe rekenlaag. Pauze bevriest de huidige tijd en toestand; hervatten loopt verder zonder tijdsprong. CSS- en uitlegtransities worden eveneens gepauzeerd. De gedeelde 3D-viewer leest dezelfde pauzestatus. Herstart gebruikt de eigen reset van de app; bij uitleg wordt de eerste stap teruggezet.

De gemeenschappelijke knoppen staan bij het beeld. In schermvullende spelers staan ze over de visualisatie; bij Schakelingenlab boven de onderste balk, buiten het instellingenpaneel. Statische figuren krijgen geen voortdurende schijnbediening. Handmatige simulatie-invoer blijft beschikbaar. Reflections blijft een handmatig spel en krijgt deze klok niet.

## E — Druppels

Een druppel groeit niet uitsluitend als kleurflits: in 3D valt een herkenbaar druppellichaam van de buretpunt tot aan het actuele vloeistofniveau. De objectpool voorkomt nieuwe druppelgeometrie per frame. Een grotere echte toevoer veroorzaakt meer uitgiftes. Het aantal volgt het **werkelijk afgeronde toegevoegde volume** uit de oorspronkelijke simulatie. De vergrote zichtbare druppel is schematisch; hoeveelheid en chemie blijven bepaald door de bron. Bij 0,50, 20 en 40 mL zijn losse druppels, pauze en hervatting gecontroleerd en vastgelegd.

## F — Methode-onafhankelijk en onderhoud

Zichtbare H14- en 14.x.x-verwijzingen uit Druk en Hefbomen vervangen door inhoudelijke onderwerpen. Formules, eenheden en oefennummers behouden. Alle onderwerpen van beide apps zijn op zichtbare hoofdstukcodes gecontroleerd. De andere pagina's zijn geïnventariseerd; numerieke patronen in chemische formules, SVG-data en interne commentaren zijn niet blind verwijderd.

Bouwbronnen aangepast voor Druk, Hefbomen, Verkeerslab, de zes verwante labs en Schakelingenlab. Elf gebouwde HTML-bestanden zijn byte voor byte vergeleken met hun bronuitvoer. De overige gewijzigde apps hebben canonieke HTML. Ongebruikte SVGLoader en de omzetting van vlakke SVG's naar 3D zijn verwijderd, evenals de extra kern-/schakelschema- en indicator-kijkmodellen. Bestaande three.js en lokale lettertypen blijven in gebruik.

## Grenzen

De boot is een onderwijsmodel met spitse uiteinden en driehoekige dwarsdoorsnede, geen hydrodynamische simulator. Diepgang volgt massa = vloeistofdichtheid × verplaatst volume. Vrije invoer blijft binnen het drijvende bereik van deze romp. Golfjes, apparatuurafmetingen en de verdeling van deeltjes in de diepte zijn schematisch. Er is geen nieuwe 3D-tekeneditor toegevoegd.

De controle dekt alle gewijzigde pagina's en representatieve toestanden van gedeelde animatiemotoren. Niet iedere mogelijke opgave, apparaatinstelling of uitlegstap is afzonderlijk visueel beoordeeld. Een volledige didactische beoordeling door de docent en controle op echte telefoons/digiborden blijven open; zie het controleoverzicht. Hosting/Plesk is niet gewijzigd of getest.
