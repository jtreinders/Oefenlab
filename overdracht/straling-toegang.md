# Disclaimer, footer en toegang Straling — herstel 24 oktober 2026

Basis: main `2b2a462` (PR #129). Branch: `herstel/disclaimer-straling-toegang`. Geen merge, publicatie of hostingwijziging uitgevoerd.

## 1. Wat was afgesproken (issue #99, 23 oktober 2026)

| Onderdeel | Afspraak |
|---|---|
| Footer | © 2026 Oefenlab · Disclaimer & privacy · Contact · siteversie. Op de homepage **en, waar technisch passend, in alle labs via gedeelde configuratie**. Compact op mobiel. |
| Disclaimer | Aparte pagina `disclaimer.html`: educatief gebruik, aansprakelijkheid, auteursrecht en meldadres, voorlopige privacytekst (geen absolute claims), externe links. |
| Straling-tekst | Gebaseerd op Flash/Shockwave-toepassing via TU Delft Stralingsonderwijs; door JT naar HTML5 omgezet; geen bezwaar tegen gebruik in eigen lessen (28-09-2026); HTML5-versie met TU Delft gedeeld; geen algemene toestemming; toegang voor eigen leerlingen beperkt. |
| Straling-toegang | Zichtbare vraag vervangen door een neutraal, gemaskeerd veld "Voer je toegangscode in" met contactverwijzing. **Huidige code voorlopig behouden.** Later: nieuwe willekeurige code en serverzijdige afscherming onderzoeken. |
| Siteversie | Hoogste gepubliceerde PR-nummer (v0.129 enz.), alleen bijwerken bij geslaagde publicatie. |

## 2. Wat stond op main en wat staat online

- **Publicatie:** de tag `gepubliceerd` wijst naar `2b2a462`; "Publicatie Mijndomein" van 23-10 23:06 is geslaagd. Het publicatiescript uploadt álle bestanden uit `site/`, dus ook `disclaimer.html`, de nieuwe `index.html` en `homepage.js`. De workflow sluit niets uit.
- **Live niet zelf gecontroleerd:** jtreinders.nl is vanuit deze werkomgeving niet bereikbaar (geblokkeerd door de netwerkinstelling van de sessie). De publicatielogboeken waren om dezelfde reden niet leesbaar. Zie de acceptatiechecklist.

## 3. Oorzaak: disclaimer en footer

1. **Footer staat alleen op de homepage, helemaal onderaan.** Onder de volledige catalogus (80 kaarten): ruim 10 schermhoogtes naar beneden op 1280 px, ruim 20 op een telefoon. Lokaal gemeten.
2. **Geen footer in de labs.** De afspraak "alle labs via gedeelde configuratie" is niet uitgevoerd. Wie een app opent, ziet geen disclaimer.
3. **Siteversie ontbreekt.** `homepage.js` leest `siteversie` uit `versie.json`, maar het publicatiescript schrijft dat veld niet. De footer toont dus nooit een versie.
4. Mogelijk: oude pagina in de browsercache, of gekeken vóór 23:06.
5. Klein: op `disclaimer.html` stonden twee terug-links (een eigen link en die van `terug.js`).

## 4. Oorzaak: toegang Straling

- De afgesproken stap (gemaskeerd veld, neutrale tekst) was niet uitgevoerd: de vraag noemde nog wat het antwoord is.
- **Het antwoord stond leesbaar in `site/LEESMIJ.txt`.** Dat bestand wordt meegepubliceerd en is voor iedereen op te vragen. Dat is een echte omweg.
- De drempel is alleen JavaScript. `vraag.js` bevat de onherkenbare vorm van de code; wie de broncode leest, kan `animatie.html` met die vorm achter `#` openen. `animatie.html` bevat de hele animatie en is zonder code te downloaden. Dit kan alleen op de server worden opgelost.
- De code is een kort getal en dus snel te raden.
- Homepage, sitemap en robots.txt omzeilen niets: de tegel wijst naar de vraagpagina; Straling staat niet in de sitemap. Geen andere links naar `animatie.html` gevonden.
- Onbekend (hosting): of de oude map `natuurkunde/straling/ruffle/` nog op de server staat. Het publicatiescript verwijdert nooit iets.

## 5. Wat in deze PR is veranderd (GitHub, veilig terug te draaien)

| Bestand | Wijziging |
|---|---|
| `site/natuurkunde/straling/index.html` | Tekst "alleen voor eigen leerlingen", veld gemaskeerd (`type=password`), meldingen over "code", contactregel. Code, controle en `#maak=` ongewijzigd. |
| `site/natuurkunde/straling/vraag.js` | Label "Voer je toegangscode in"; uitleg in het commentaar. Code ongewijzigd. |
| `site/LEESMIJ.txt` | Antwoord verwijderd; uitleg bijgewerkt met verwijzing naar dit document. |
| `site/onderdelen.js`, `site/homepage.js` | Tegeltekst en label "met toegangscode" in plaats van "met vraag". |
| `site/disclaimer.html` | Dubbele terug-link weg; Straling-tekst aangevuld met de twee afgesproken zinnen uit #99. |

`animatie.html` (de simulatie) en de bronvermeldingen zijn niet aangeraakt.

## 6. Echte afscherming: wat in Plesk moet (alleen na besluit van JT)

GitHub kan dit niet regelen. Het publicatiescript raakt de Plesk-instelling niet aan, omdat Plesk die buiten `httpdocs` bewaart.

1. Plesk → Websites & Domeinen → jtreinders.nl → **Met wachtwoord beveiligde mappen** → Beveiligde map toevoegen.
2. Map: `/natuurkunde/straling` (niet `httpdocs` zelf). Titel bijvoorbeeld "Animatie Straling".
3. Gebruiker toevoegen, bijvoorbeeld per klas of per schooljaar één gedeelde naam en wachtwoord. Geen leerlingnamen.
4. Controleer in een privévenster: `…/natuurkunde/straling/`, `index.html`, `animatie.html`, `vraag.js` en `…/natuurkunde/straling/ruffle/` vragen allemaal om het wachtwoord (code 401).
5. Werkt de beveiliging niet voor `animatie.html` (kan bij "statische bestanden via nginx"), meld het dan; dan is een andere instelling nodig.
6. Controleer of `…/natuurkunde/straling/ruffle/` bestaat. Zo ja: weghalen in Plesk (LEESMIJ zegt al dat het weg mag).

Gevolgen: leerlingen krijgen een inlogvenster van de browser vóór de codepagina. Het is één gedeelde code, geen account, en er gaan geen leerlinggegevens naar de server. De nachtelijke browsertests draaien lokaal en blijven werken.

## 7. Open besluiten voor JT

1. Footer ook in de labs (afspraak #99) via `terug.js`? Dat raakt alle labs; viel buiten deze opdracht.
2. Plesk-wachtwoord op `natuurkunde/straling` ja/nee.
3. Nieuwe, langere toegangscode (via `#maak=`).
4. Siteversie in de footer: publicatiescript laten schrijven (issue #99 §5 / #100), aparte PR.
