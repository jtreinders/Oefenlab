# Bevolkingslab — controlerapport

Gecontroleerd op 20 november 2026. De proef gebruikt fictieve scenario’s in een statische webapp. De controles vonden plaats op een lokale webserver. Het publicatiebesluit staat los van de technische oplevering.

## Model en oefeningen

- 13 geautomatiseerde tests geslaagd. Ze verifiëren geboorte, sterfte, migratie, cohortveroudering, afronding, extreme instellingen, lege bevolkingen, reproduceerbaarheid, jaarbalans, leeftijdsgroepen en grafiekdata.
- 2.560 vraaginstanties gecontroleerd op twee niveaus. De controle berekent de antwoorden onafhankelijk en toetst invoer, hints, feedback en verbetering na een fout. Een afzonderlijke test controleert de beheersingsdrempel en het bewaren van een eerdere betere score.
- De browsercontrole loopt één havo/vwo-ronde volledig door. Een foutieve poging telt mee, de modeluitkomst verschijnt na het juiste antwoord en 9 van 10 eerste juiste antwoorden geven beheersing. Na herladen staat de beheersing nog bij het goede niveau. Geblokkeerde opslag verhindert oefenen niet.

## Browser en toegankelijkheid

| Controle | Chromium 156 | WebKit 27.2 |
| --- | --- | --- |
| 390, 768, 1024, 1280 en 1920 px | Geslaagd | Geslaagd |
| Start, pauze, hervatten, jaarstappen, beginstand, tijdsprong | Geslaagd | Geslaagd |
| Aanraken van leeftijdsbalk, toetsenbord, namen van bedieningselementen en grafieken | Geslaagd | Geslaagd |
| Verminderde beweging en alle acht uitlegvoorbeelden | Geslaagd | Geslaagd |
| Cohortmarkering, jaarvergelijking, scenariovergelijking en grafiekwaarden | Geslaagd | Geslaagd |
| Werkvormwisseling en opgeslagen voortgang | Geslaagd | Geslaagd |
| Axe in alle drie werkvormen | 0 overtredingen | 0 overtredingen |
| Consolefouten, ontbrekende bestanden, externe appverzoeken, horizontale overloop | Geen | Geen |

De schermlezertoets controleerde de toegankelijke rollen en namen in de browser. Er was geen praktijktest met VoiceOver of NVDA. De 390 px-test gebruikt een aanraakprofiel in beide browserengines. Er is geen meting op fysieke telefoons of digiborden.

## Vakinhoudelijke controle

| Begrip | Waar een leerling het kan controleren |
| --- | --- |
| Een brede basis kan samengaan met krimp. | De vmbo-TL-voorspellingsvraag laat een jonge bevolking krimpen door meer emigratie. |
| Vergrijzing gaat over het aandeel 65-plussers. Het aantal jongeren kan tegelijk stijgen. | De uitleg over leeftijdsopbouw en de oefeningen over aandelen en aantallen gebruiken deze twee maten. |
| Extra geboorten verhogen het aantal 20–64-jarigen niet direct. | Het verschil verschijnt eerst in 0–4. Havo/vwo verklaart ook waarom het aandeel 20–64 daardoor daalt als de overige stromen gelijk blijven. |
| Immigratie verandert de leeftijdsopbouw en kan samengaan met vergrijzing. | In het uitgewerkte havo/vwo-voorbeeld groeit het aandeel 65+ in vijftien jaar van ongeveer 27% naar 30,5%, ondanks jaarlijkse instroom. |
| De piramide is een momentopname. Een scenario toont de gevolgen van aannames. | De peildatum staat bij de piramide. De laatste uitleg vergelijkt twee mogelijke ontwikkelingen uit dezelfde beginbevolking. |
| Langer overleven volgt uit leeftijds- en geslachtsspecifieke sterftekansen. | Het voorbeeld over natuurlijke groei verlaagt de sterftekansen. De tabel toont de ingestelde kansen. |
| Gemiddeld kindertal en jaarlijks geboortecijfer hebben verschillende noemers en perioden. | Het uitlegvoorbeeld koppelt kindertal aan vrouwelijke leeftijden 15–49 en legt het jaarlijkse aantal geboorten per 1.000 inwoners uit. |

De oefeningen bouwen op van aflezen en rekenen naar vergelijken en voorspellen. De uitwerking levert een controleerbare kern voor een les of een zelfstandige opdracht. De proef is nog niet met leerlingen gevalideerd.

## Schermbeelden

### Desktop, 1280 px

Merenburg in 2055. De gestippelde omtrek toont hetzelfde uitgangspunt zonder immigratie. Het gemarkeerde cohort was 25–29 jaar in 2025 en is nu 55–59 jaar.

![Bevolkingslab op desktop met een scenariovergelijking en gemarkeerd cohort](../bronnen/bevolkingslab/controlebeelden/desktop.jpg)

### Mobiel, 390 px

Vrij proberen opent met de piramide en directe jaarbediening. Instellingen blijven beschikbaar onder het beeld.

![Bevolkingslab op mobiel met bevolkingspiramide en jaarbediening](../bronnen/bevolkingslab/controlebeelden/mobiel.jpg)

## Productiestoring en herstel op 21 november 2026

De browser weigert `app.mjs` als ES-module: HTTPS geeft 200 met `application/octet-stream`. Ook met een nieuw verzoek blijft dat MIME-type gelijk. `charts.mjs`, `questions.mjs` en `lessons.mjs` hebben hetzelfde type. `model.mjs` en `practice.mjs` geven `text/plain`. Chromium 156 en WebKit 27.2 met iPhone 13-profiel reproduceren de lege interface met nul scenario-opties, leeftijdsopties, sliders en SVG-balken. Zelfs de eerste keuzelijst krijgt daardoor geen waarden. De gedeelde animatieklok is bereikbaar als `application/javascript` en de browser bereikt de aanroep ervan in de oude versie niet. De eerdere lokale HTTP-server serveerde modules als JavaScript en verborg het hostingverschil.

Het [Actions-pakket van fa003b87](https://github.com/jtreinders/Oefenlab/actions/runs/44914401174) bevat de acht labbestanden. Hun SHA-256 komt overeen met het ZIP-manifest. De live bestanden komen byte voor byte overeen met deze ZIP en met de oorspronkelijke labbestanden op main. Het live `versie.json` is identiek aan het ZIP-manifest. Voor deze labbestanden zijn geen afwijkingen, ontbrekende paden of hoofdletterverschillen gevonden. De huidige SFTP-code neemt gewone bestanden onder `site/` mee, inclusief modules. Na overdracht kiest de host het MIME-type.

De browser start via `start.js` en laadt de volledige moduleketen als `.js`. De bestaande `.mjs`-paden verwijzen naar dezelfde implementatie voor bestaande imports. De werkvormen verschijnen zodra model, opties, regelaars, piramide en indicatoren zijn opgebouwd. Een fout in de scripts laat een Nederlandstalige melding met **Opnieuw laden** zien. De piramide is bij openen al gevuld. De mobiele lees- en focusvolgorde begint met werkvormen, piramide en tijdlijn. Scenariokeuze, instellingen en trendgrafieken volgen.

De regressiesuite controleert Chromium en WebKit op 375, 390, 430, 768, 1024, 1280 en 1920 px. De eerste weergave vereist 42 SVG-balken met positieve zichtbare afmetingen, 21 groepen, zes scenario’s, de jaarreeks 2025–2055 en alle overige keuzemenu’s en instellingen. Verder toetst de suite bediening, jaarbalans, trendupdates per parameter, cohort, vergelijkingen, oefenronde en herstel bij een onjuist MIME-type of ontbrekend startscript of animatiescript. Controle met 13 Node-tests, toegankelijkheidsscans en de basiscontrole.

Gebruik `tools/maak-site-zip.py`, pak de ZIP uit en serveer de uitgepakte bestanden voor de browsercontrole. Gebruik tijdens deze proef `application/javascript` voor `.js` en `application/octet-stream` voor `.mjs` om het hostinggedrag na te bootsen. Start `node bronnen/bevolkingslab/tests/browser.cjs` met Playwright en axe. Gebruik `BASE_URL` voor de testserver of voor de live URL na publicatie. `De simulatie kon niet starten` met verborgen bediening is de verwachte uitkomst bij de geïnjecteerde laadfouten. De oorspronkelijke live versie blijft onbruikbaar totdat het herstel is gepubliceerd. Een echte iPhone was in de Linux-testomgeving niet beschikbaar. Controleer Safari op een fysieke iPhone na publicatie.
