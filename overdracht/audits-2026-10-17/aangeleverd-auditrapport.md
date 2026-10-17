# Auditrapport Oefenlab – jtreinders.nl

17 oktober 2026 · Analyse van inhoud, vormgeving, functionaliteit en technische kwaliteit

## 1. Eerste bevindingen

De belangrijkste uitdaging voor Oefenlab is niet het toevoegen van nieuwe applicaties, maar het bewaken van de samenhang tussen de bestaande onderdelen.

Oefenlab bestaat uit verschillende educatieve applicaties die afzonderlijk zijn ontwikkeld. Dat brengt een risico met zich mee: leerlingen kunnen per applicatie andere navigatie, knoppen, instructies en manieren van oefenen tegenkomen.

De repository bevat inmiddels afspraken om dat te voorkomen. In `README.md` staat bijvoorbeeld dat applicaties dezelfde gedeelde CSS gebruiken, een terugknop hebben en werken met de tabbladen Oefenen, Vrij proberen en Uitleg.

Het is belangrijk onderscheid te maken tussen drie soorten bevindingen:

- Vastgesteld: rechtstreeks zichtbaar in de actuele GitHub-code.
- Risico: een technisch of didactisch probleem dat uit de architectuur kan voortkomen.
- Aanbeveling: een verbetering die ik adviseer, zonder dat er noodzakelijkerwijs een fout bestaat.

### Wat nu al opvalt

De startpagina gebruikt een eigen, herkenbaar ontwerp met ruitjespapier, vakgebonden kleuren, onderwerpkaarten en een indeling die zich aanpast aan de schermbreedte. Dat is een bruikbare basis.

Er zijn ook concrete aandachtspunten:

1. De startpagina heeft een uitgebreide eigen stylesheet, terwijl de applicaties volgens de projectafspraken een gedeelde stylesheet gebruiken. Dit creëert twee plaatsen waar de visuele identiteit wordt onderhouden.
2. De navigatie naar vakken werkt met URL-fragmenten (`#natuurkunde`, enzovoort). Dat is eenvoudig en functioneel, maar vereist aandacht voor terugnavigatie, browsergeschiedenis en de toegankelijkheid van verborgen onderdelen.
3. De startpagina kan onderdelen automatisch in de categorie Overig plaatsen als hun onderwerp niet correct geregistreerd is. Dat voorkomt dat onderdelen verdwijnen, maar kan ook fouten in de inhoudelijke indeling verhullen.
4. Bij ontbrekende kaartafbeeldingen wordt teruggevallen op een pictogram. Dat voorkomt kapotte afbeeldingen voor de gebruiker, maar kan een ontbrekend bestand minder zichtbaar maken tijdens kwaliteitscontrole.

Deze punten zijn gebaseerd op `site/index.html` en de repositorydocumentatie, niet op een volledige browsertest.

## 2. Inconsistenties die de repository zelf bevestigt

Bij het vergelijken van `AGENTS.md`, `onderdelen.js`, `oefenlab.css` en `controleer.py` worden de volgende afwijkingen concreet zichtbaar.

| Onderdeel               | Bevinding                                                      | Prioriteit |
| ----------------------- | -------------------------------------------------------------- | ---------- |
| Spijsverteringslab      | Eigen lettertypen of donkere modus toegestaan als uitzondering | Hoog       |
| Engelse literatuur      | Eigen lettertypen of donkere modus toegestaan                  | Middel     |
| Schakelingenlab         | Horizontaal scrollen op telefoons is bekend                    | Hoog       |
| Practicum elektriciteit | Eveneens horizontaal scrollen op telefoons                     | Hoog       |
| Stralingsanimatie       | Eigen vormgeving en terugnavigatie                             | Middel     |
| Vergelijkingenleerpad   | Zeven lessen zonder standaard teruglink                        | Middel     |
| Startpagina             | Ander basislettertype dan de gedeelde applicatiestijl          | Middel     |
| Toetslab                | Apart vak in de navigatie, hoewel het alle vakken omvat        | Middel     |

De eerste zes afwijkingen staan expliciet in de projectafspraken. Ze zijn dus niet per definitie programmeerfouten, maar wel uitzonderingen op de gewenste uniformiteit.

### Belangrijke technische inconsistentie

De repository stelt dat elke applicatie de gedeelde stylesheet moet gebruiken. De automatische controle maakt echter uitzonderingen voor hele mappen en meerdere losse applicaties.

Daaronder vallen onder meer Reflections, Schakelingenlab, onderdelen van Scheikunde, de krachtensimulaties en de rekenmachine.

Daardoor kan een nieuwe wijziging in een uitgezonderde applicatie afwijken van de ontwerpstandaard zonder dat de controle daarop afkeurt.

Aanbeveling: maak onderscheid tussen bestaande, geaccepteerde afwijkingen en nieuwe afwijkingen. Laat de automatische controle vooral voorkomen dat het aantal uitzonderingen groeit.

## 3. Inhoud en vakdidactiek

De inhoudelijke opbouw van Oefenlab is breed: van eenvoudige meet- en rekenvaardigheden tot simulaties met meerdere variabelen.

Daarbij ontbreekt op de startpagina één belangrijk gegeven: het beoogde onderwijsniveau.

Sommige kaarten noemen vmbo, havo of vwo, andere niet. Bij Engelse literatuur staat vwo 6 expliciet, terwijl bij bijvoorbeeld Druk, Reactielab en Krachten tekenen niet onmiddellijk zichtbaar is voor welke leerlingen de toepassing bedoeld is.

Dat is didactisch relevant. Een leerling moet vóór het openen kunnen bepalen of een onderdeel past bij zijn niveau en leerdoel.

Mijn voorstel is om iedere applicatie in `onderdelen.js` te voorzien van vaste metadata:

- Onderwijsniveau en eventueel leerjaar.
- Hoofdleerdoel.
- Type activiteit: uitleg, oefenen, onderzoeken of toetsen.
- Voorkennis, uitsluitend wanneer die noodzakelijk is.

Toon hiervan op de startpagina alleen de informatie die helpt bij de keuze. Maak de kaarten niet voller dan nodig.

### 3.1 Leerpad versus losse oefening

De bestaande labels Leerpad, Oefenen, Simulatie en Spel zijn nuttig, maar zeggen niet altijd wat een leerling daadwerkelijk gaat doen.

Een simulatie kan bijvoorbeeld vrij onderzoek ondersteunen, maar ook gerichte opdrachten bevatten. Een spel kan een leerdoel hebben of vooral bedoeld zijn om te experimenteren.

Aanbeveling: behoud de bestaande labels, maar leg per applicatie een expliciet leerdoel vast. Controleer vervolgens of de activiteit daadwerkelijk oefent wat het leerdoel belooft.

### 3.2 Feedbackkwaliteit

De gedeelde stylesheet bevat al verschillende feedbackstijlen voor goed, fout, hint en informatie. Dat is een goede technische basis, maar uniforme kleuren betekenen nog geen uniforme feedbackkwaliteit.

Voor oefenapplicaties adviseer ik een vast didactisch model:

1. Geef aan of het antwoord juist is.
2. Benoem bij een fout welke denkstap aandacht nodig heeft.
3. Geef zo nodig een hint die de leerling verder helpt zonder het antwoord weg te geven.
4. Laat de leerling opnieuw proberen of een vergelijkbare opgave maken.

Bij natuurkunde en scheikunde moet daarnaast gecontroleerd worden of feedback onderscheid maakt tussen een rekenfout, een foutieve eenheid, een verkeerde formule en een conceptuele denkfout.

Voor het Toetslab zou dit onderscheid later ook gebruikt kunnen worden voor feedback over leerdoelen.

## 4. Vormgeving: concrete verschillen

Een vergelijking tussen Meetlab, Druk, Hefbomen en katrollen en Toetslab laat zien dat de gedeelde stylesheet nog niet overal leidend is.

### 4.1 Meetlab overschrijft de centrale vormgeving

In `site/scheikunde/meetlab.html` wordt eerst `oefenlab.css` geladen, waarna dezelfde CSS-variabelen opnieuw worden gedefinieerd. Vervolgens krijgt de applicatie eigen variabelen voor achtergrond, tekst, kaarten en kleuren.

Ook wordt de standaardtekstgrootte van 17 px weer op 16 px gezet.

Gevolg: toekomstige wijzigingen in de gedeelde stylesheet zullen niet automatisch overal in Meetlab zichtbaar worden.

Dit is een vastgestelde inconsistentie, geen hypothetisch risico.

Aanbeveling: verwijder dubbele algemene stijldefinities, behoud uitsluitend applicatiespecifieke opmaak en controleer daarna de volledige vormgeving. Doe dit niet met een eenvoudige zoek-en-vervangactie: sommige lokale stijlen zijn waarschijnlijk bewust gekozen.

### 4.2 Druk en Hefbomen delen veel opmaak

De twee applicaties bevatten grotendeels dezelfde CSS voor de onderwerpen, tekenomgeving, werkruimte, bediening en oefenpanelen.

Dat biedt een duidelijke mogelijkheid voor hergebruik. Een gedeelde stylesheet voor natuurkundige teken- en onderzoekssimulaties zou onderhoud eenvoudiger maken.

Daarbij moet de eigen functionaliteit van beide applicaties behouden blijven.

### 4.3 Horizontaal scrollen is niet altijd een fout

Bij Druk en Hefbomen en katrollen is een tekenveld van minimaal 720 px ingesteld. Op smalle schermen kan de leerling het tekenveld horizontaal verschuiven.

Voor het aflezen van een natuurkundige tekening is dat verdedigbaar. De volledige tekening verkleinen zou de leesbaarheid kunnen verminderen.

Mijn advies is daarom niet om alle horizontale scrollmogelijkheden te verwijderen. Controleer wel of de leerling begrijpt dat de tekening verschuifbaar is en of de bediening op een telefoon bruikbaar blijft.

### 4.4 Focuskleuren verschillen

In de gedeelde stylesheet is de focusrand donkerblauw. Druk gebruikt lokaal een felblauwe focusrand.

Beide kunnen zichtbaar zijn, maar het gedrag is niet uniform.

Dit is een kleine inconsistentie die relatief eenvoudig te herstellen is.

## 5. Functionaliteit en betrouwbaarheid

### 5.1 De bestaande controles geven geen volledige zekerheid

`tools/controleer.py` controleert onder andere of HTML-bestanden een correcte basisstructuur hebben, of bestanden bestaan, of externe bronnen worden geladen en of de terugnavigatie aanwezig is.

Dat is nuttig, maar het controleert niet automatisch of:

- een berekening natuurkundig correct is;
- een oefening daadwerkelijk werkt;
- een knop de juiste toestand verandert;
- een leerling met alleen het toetsenbord een opdracht kan afronden;
- een afbeelding of simulatie inhoudelijk klopt;
- de vormgeving tussen applicaties overeenkomt.

De controles mogen daarom niet worden geïnterpreteerd als bewijs dat de volledige site functioneel en didactisch correct is.

### 5.2 Specifiek aandachtspunt: automatische controles

In `controleer.py` worden ontbrekende onderdelen en afbeeldingen uit `onderdelen.js` als fout gemeld. Dat is goed.

Maar ontbrekende gedeelde CSS wordt bij veel applicaties niet eens gecontroleerd vanwege de uitzonderingsregels. Bij andere applicaties wordt een ontbrekende stylesheet slechts als waarschuwing behandeld.

Aanbeveling: onderscheid harde fouten, bekende uitzonderingen en waarschuwingen. Laat GitHub een rapport publiceren met de resultaten per applicatie.

### 5.3 Publicatie naar Plesk

Er is nog een operationeel risico: de versie in GitHub en de versie op jtreinders.nl kunnen verschillen.

De repository beschrijft dat GitHub na een wijziging in `main` een nieuwe ZIP maakt. Vervolgens moet die ZIP handmatig in Plesk worden uitgepakt.

Een geslaagde GitHub-controle betekent dus niet dat de juiste versie online staat.

Aanbeveling: voeg een versienummer of commitidentificatie toe aan het publicatiepakket. Controleer na het uitpakken of de online versie overeenkomt met de laatste release. Dit is extra relevant gezien de eerdere problemen met Druk en Katrollen bij het uitpakken.

## 6. Inhoudelijke controle van natuurkunde

Ik heb de zichtbare vakinhoud van Druk en Hefbomen en katrollen nader bekeken.

Bij Hefbomen en katrollen staan de momentenwet, de loodrechte arm, de krachten bij een ideale katrol en de relatie tussen krachtwinst en afgelegde afstand beschreven.

Positief is dat de aannames van het model expliciet zijn gemaakt. Er staat bijvoorbeeld dat wrijving en de massa van touw en katrollen worden verwaarloosd. Ook wordt terecht onderscheid gemaakt tussen het aantal katrollen en het aantal dragende touwdelen.

Bij Druk wordt vermeld dat de indrukking schematisch is en niet als berekende vervorming mag worden geïnterpreteerd. Dat voorkomt een mogelijke misconceptie.

Wat nog afzonderlijk gecontroleerd moet worden, zijn de gegenereerde opgaven en de nakijklogica. Juist daar kunnen fouten optreden die bij het lezen van de uitleg niet zichtbaar worden.

Ik zou daarbij minimaal controleren op correcte eenheden, afronding, alternatieve antwoordnotaties, fysisch onmogelijke invoer en de consistentie tussen tekening en berekening.

## 7. Prioriteiten voor verbetering

Voorgestelde volgorde van aanpak

| P1 | Functionele en inhoudelijke tests voor alle applicaties, met nadruk op berekeningen en nakijken. |
| -- | ------------------------------------------------------------------------------------------------ |
| P1 | Betrouwbare ZIP-publicatie en controle of GitHub en de online site overeenkomen.                 |
| P2 | Meetlab en andere uitzonderingen geleidelijk laten aansluiten op de centrale vormgeving.         |
| P2 | Mobiele bediening en toegankelijkheid testen, vooral bij interactieve tekenvelden.               |
| P2 | Onderwijsniveau en leerdoel consequent zichtbaar maken.                                          |
| P3 | Gedeelde componenten ontwikkelen voor tabbladen, feedback, voortgang en bediening.               |
| P3 | De navigatie en categorisering van Toetslab evalueren.                                           |

## 8. Eindbeoordeling

De repository bevat een duidelijke ontwerpstandaard en technische kwaliteitsafspraken. De grootste inconsistentie die ik daadwerkelijk in de code heb vastgesteld, is dat applicaties die standaard slechts gedeeltelijk volgen. Vooral Meetlab illustreert dit: de gedeelde stylesheet wordt geladen, maar belangrijke onderdelen worden lokaal opnieuw gedefinieerd.

De tweede structurele zwakte is dat de kwaliteitscontroles vooral bestandsstructuur en technische randvoorwaarden beoordelen. Ze garanderen niet dat een leerling een opdracht correct kan uitvoeren of dat de vakinhoud klopt.

Mijn belangrijkste aanbeveling is daarom om eerst de kwaliteit van bestaande applicaties systematisch te toetsen, voordat de site verder wordt uitgebreid. Niet alle applicaties hoeven visueel identiek te worden; de bediening, feedback, toegankelijkheid en didactische uitgangspunten moeten wel consequent zijn.

### Reikwijdte van deze audit

Ik heb de actuele GitHub-bestanden `README.md`, `AGENTS.md`, `site/index.html`, `site/onderdelen.js`, `site/gedeeld/oefenlab.css`, `tools/controleer.py` en delen van verschillende applicaties onderzocht.

Dit is een gerichte code- en architectuuraudit, nog geen volledige sitebrede acceptatietest. Ik heb niet alle HTML- en JavaScriptbestanden doorgelopen, geen interactieve browsersessies uitgevoerd en geen complete reeks gegenereerde opgaven doorgerekend. Daarom geef ik geen verzonnen foutpercentages of kwaliteitscijfers per applicatie.

De bevindingen zijn terug te vinden in de [GitHub-repository Oefenlab](https://github.com/jtreinders/Oefenlab?utm_source=chatgpt.com), met name in `site/` en `tools/`.

De hoogste opbrengst ligt nu bij het terugdringen van afwijkingen tussen applicaties en het uitbreiden van automatische controles met daadwerkelijke functionele en vakinhoudelijke tests.