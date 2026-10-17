## Analyse: koershoekmeter bij ‘Driehoeken tekenen’

Ik heb de actuele GitHub-code van beide toepassingen vergeleken:

- [Zelfstandige koershoekmeter](https://github.com/jtreinders/Oefenlab/blob/main/site/wiskunde/koershoekmeter.html?utm_source=chatgpt.com)
- [Vlakke figuren – Driehoeken tekenen](https://github.com/jtreinders/Oefenlab/blob/main/site/wiskunde/vlakke-figuren/driehoeken-tekenen.html?utm_source=chatgpt.com)

Je constatering klopt: er bestaan twee afzonderlijke implementaties van de koershoekmeter. De versie binnen Driehoeken tekenen is niet simpelweg de volledige koershoekmeter die in de andere toepassing wordt hergebruikt.

Mijn advies is om uiteindelijk één gedeelde koershoekmeter te gebruiken, maar de volledige zelfstandige app niet rechtstreeks in de driehoekenmodule te plaatsen.

### 1. Verschillen tussen de toepassingen

| Functionaliteit                | Zelfstandige app  | Driehoeken tekenen                 |
| ------------------------------ | ----------------- | ---------------------------------- |
| Koershoekmeter verplaatsen     | Ja                | Ja                                 |
| Hele meter draaien             | Ja                | Ja                                 |
| Rode lijn afzonderlijk draaien | Ja                | Ja                                 |
| Nauwkeurig draaien met knoppen | Ja                | Ja                                 |
| Vergrootglas                   | Ja                | Ja, eigen implementatie            |
| Hoeken meten                   | Aparte oefenmodus | Gericht op construeren             |
| Hoeken tekenen                 | Aparte oefenmodus | Onderdeel van driehoeksconstructie |
| Koershoeken op kaart           | Ja                | Nee                                |
| Vrij oefenen                   | Ja                | Binnen de figurenmodule            |
| Stapsgewijze uitleg            | Uitgebreid        | Gericht op de constructie          |

De basisbediening komt dus meer overeen dan op het eerste gezicht lijkt. Het grootste verschil zit in de oefenmogelijkheden, uitleg en zelfstandige bediening.

### 2. Belangrijkste technische verschillen

Bij het lezen van de code vallen drie zaken op.

1\. De meters worden onafhankelijk getekend.

De zelfstandige app gebruikt `buildMeter()` en `buildScale()`. De driehoekenmodule gebruikt `drawKoers()`.

Beide tekenen zelf de schaalverdeling, noordpijl, draaiknop en rode lijn. Daardoor kunnen verschillen ontstaan wanneer je één versie aanpast.

2\. De zelfstandige app heeft meer zelfstandige bedieningsmogelijkheden.

Bijvoorbeeld een magnetische functie die je kunt in- en uitschakelen, een aparte vrije oefenomgeving en meer ondersteuning voor het leren aflezen van hoeken.

De driehoekenmodule heeft eveneens magnetisch vastklikken, maar dit is rechtstreeks ingebouwd en niet afzonderlijk instelbaar.

3\. De driehoekenmodule bevat waardevolle eigen functionaliteit.

De leerling moet daar niet alleen de meter goed leggen, maar ook het roze punt op de juiste plaats zetten om daadwerkelijk een driehoek te construeren.

Die functionaliteit mag bij het vervangen van de meter niet verdwijnen.

### 3. Een inhoudelijk aandachtspunt

Er is ook iets dat ik belangrijker vind dan alleen het verschil in uiterlijk.

De driehoekenmodule controleert bij het tekenen van een hoek onder andere de richting van het getekende been. In de huidige code wordt specifiek gecontroleerd of dit been boven de referentiezijde ligt.

Dat verdient nader onderzoek: de correcte richting moet afhangen van de concrete constructie, niet van een algemene aanname dat het derde hoekpunt boven een zijde ligt.

Daarnaast is de controle van de positie van de koershoekmeter niet in alle gevallen bepalend voor het goedkeuren van het antwoord. Daardoor kan een leerling mogelijk een juiste eindhoek tekenen zonder de meter correct te gebruiken.

Dit zijn concrete punten voor een functionele test.

## 4. Mijn advies: één meetinstrument, verschillende leeromgevingen

Gedeelde koershoekmeter

Eén broncode voor schaal, draaien, verplaatsen, vergrootglas en nauwkeurige bediening

Zelfstandige app

Hoeken meten, tekenen, koershoeken oefenen en vrij proberen.

Driehoeken tekenen

Hetzelfde instrument gebruiken binnen constructieopgaven, met behoud van de liniaal, passer en antwoordcontrole.

Ik zou dit in drie stappen laten uitvoeren:

1. De zelfstandige koershoekmeter als uitgangspunt nemen. Het bestaande gedrag en uiterlijk daarvan behouden.
2. De meter losmaken van de oefenlogica. Een gedeelde JavaScript-module maken die in beide applicaties kan worden ingeladen.
3. De driehoekenmodule daarop aansluiten. De bestaande constructieopgaven en het tekenen van het roze punt behouden, maar de bediening en weergave laten verzorgen door de gedeelde meter.

De zelfstandige app moet tijdens deze aanpassing ongewijzigd blijven functioneren. Pas na vergelijkende tests zou ik de dubbele code verwijderen.

## 5. Prioriteit

Mijn oordeel is dat dit een zinvolle verbetering met hoge prioriteit is, vooral vanwege de consistentie voor leerlingen en het toekomstige onderhoud.

Ik zou echter niet simpelweg de zelfstandige app via een iframe in Driehoeken tekenen plaatsen. Dan worden de interacties tussen koershoekmeter, driehoek, liniaal en passer onnodig ingewikkeld.

Een gedeelde instrumentmodule is structureel beter. De huidige code bevat al voldoende overeenkomstige functies om die aanpak realistisch te maken, al moet eerst worden vastgesteld hoe de verschillende coördinatenstelsels en draairichtingen op elkaar aansluiten.

De aanpassing kan dan ook als afzonderlijke GitHub-branch en pull request worden uitgevoerd, zonder de bestaande goed werkende koershoekmeter in gevaar te brengen.