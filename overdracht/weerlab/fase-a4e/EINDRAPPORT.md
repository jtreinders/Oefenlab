# Weerlab A4e — validatie en productievoorbereiding

6 november 2026. **NO-GO voor reguliere ingebruikname van de regionale
onderzoeksomgeving. De expliciete proefroute blijft behouden.** De uitgevoerde
controles verbeteren de technische betrouwbaarheid en de uitleg, maar leveren
geen regionale ijking van ET, bodem- en afvoerparameters of echte leerlingvalidatie.
Wel geschikt om de transparant begrensde onderwijsproef verder te beoordelen.
Geen hosting gewijzigd en geen productiepublicatie gestart.

## Main, live en proef

Bij de start waren alle 63 gepubliceerde Weerlab-bestanden HTTP 200 en bytegelijk
aan main `7554cfc` (inhoudelijk A4d). De hercontrole op 2026-11-06T22:45:01Z
vergelijkt met Weerlab-code op main `43e570c`: alle 63 bestanden HTTP 200,
57 bytegelijk en 6 bewust gewijzigde publicatiebestanden nog verschillend:

- `didactiek/regionaal-onderzoek.js`
- `kern/regionaal-water.js`
- `regionaal-onderzoek.js`
- `watergrafiek.js`
- `wereld.html`
- `wereld.js`

Deze A4e-code staat op main; de gepubliceerde Weerlab-bestanden komen nog overeen
met de uitgangsversie. [Eerste bestandsaudit](live-bestanden.json),
[eindvergelijking](resultaten/live-bestanden-eind.json), [werkwijze](LIVE-AUDIT.md).
Alleen Weerlab is zo vergeleken, niet ieder ander lab. De bestaande workflow heeft
geen actief nachtschema; een merge is geen bewijs van publicatie.


De route blijft `wereld.html?proef=waterbalans#regio=amazone`, met ook `sahara`,
`griekenland`, `canada` en `groenland`. De gewone atlas, regenschaduwroute,
landschapsproef, Canadese maandroute en bestaande deeplinks blijven bestaan.
Een nieuwe sessie start in Vrij proberen; hervatten gaat vóór. Werkvormwissels
bewaren invoer en antwoorden. Een aangescherpte opdracht vraagt alleen om
herbeoordeling van de oude goedmelding; eigen teksten blijven staan.

## Fasering en pull requests

| Fase / onderwerp | PR | Status |
| --- | --- | --- |
| A/B: live bestandsaudit, wetenschappelijke broncontrole en acceptatiepoorten | [#371](https://github.com/jtreinders/Oefenlab/pull/371) | gemergd `af4fac6` |
| C: onafhankelijke dag-, maand- en reeks-eigenschappen | [#372](https://github.com/jtreinders/Oefenlab/pull/372) | gemergd `042cf27` |
| D: browser-/toegankelijkheidscontrole en grafiekbeschrijving | [#373](https://github.com/jtreinders/Oefenlab/pull/373) | gemergd `1a783a4` |
| E: verklarende opdrachten, korte hulp en behoud van antwoorden | [#374](https://github.com/jtreinders/Oefenlab/pull/374) | gemergd `ef7887d` |
| F: uitgewerkt integratievoorstel, geen activering | [#375](https://github.com/jtreinders/Oefenlab/pull/375) | gemergd `2acf9b7` |
| G: drie direct bruikbare leerlingtests | [#376](https://github.com/jtreinders/Oefenlab/pull/376) | gemergd `169b189` |
| B/C: aanvullende correctie ontbrekende dagobjecten | [#377](https://github.com/jtreinders/Oefenlab/pull/377) | gemergd `480333f` |
| D/H: waarschuwing en herstel bij opslagweigering | [#380](https://github.com/jtreinders/Oefenlab/pull/380) | gemergd `43e570c` |
| H: eindregressie, metingen, screenshots en centrale overdracht | [#381](https://github.com/jtreinders/Oefenlab/pull/381) | deze overdracht; definitieve mergestatus via GitHub |

De extra model- en opslag-PR's zijn afzonderlijk gehouden omdat de fouten later
in de validatie aantoonbaar werden. Iedere merge volgt controle van actuele main,
open PR's, diff, relevante lokale tests en geslaagde niet-concept-CI. Conceptjobs
met SKIPPED tellen niet als groen bewijs. De CI-browser-/zipjobs zijn volgens de
bestaande inrichting overgeslagen; de browsers zijn lokaal werkelijk uitgevoerd.

Startpunt `7554cfc` bevatte A4d #360–#366. Open #308–#310 betroffen beeldwerk;
#348–#350/#370 Rekenlab en waren geen noodzakelijke voorgangers. Tussentijdse
#378 voegde een ander lab en een cataloguskaart toe; geen Weerlab-overlap.
Nieuwere wijzigingen zijn vóór merges opnieuw gecontroleerd. Gedeelde bestanden,
workflows, hosting en andere labs zijn door deze ronde niet gewijzigd.

## Wetenschappelijke conclusie en modelcorrecties

[Wetenschappelijk rapport](WETENSCHAP.md) onderscheidt gepubliceerde gegevens,
afgeleide grootheden, modelaannames en didactische parameters. Vijf echte
[NASA POWER/MERRA-2-responsen](bronnen/nasa-samenvatting.json) bevatten elk
360 geldige maandwaarden voor temperatuur en neerslag, 1991–2020, op de vijf
kaartcoördinaten. URL's, eenheden, periode, schaal, metadata en hashes zijn bewaard.
Reanalyse is geen lokale meting. Ook FAO 56, Copernicus/ECMWF, Baker et al.,
PROMICE/GEUS, ECCC, HNMS en ESA WorldCover zijn op bruikbaarheid en schaal beoordeeld.

Warm/nat Amazone, droge Sahara, mediterrane seizoenen en sneeuwopslag bij kou zijn
richtingmatig verdedigbaar. Vooral de Canadese en Groenlandse wintervoorbeelden
verschillen van de opgehaalde maandnormalen. Potentiële ET is opgelegd; bedekking,
beginwater, capaciteit, stress en afvoercoëfficiënten blijven expliciete onderwijskeuzes.
Geen meetwaarden verzonnen, geen onzekerheidsintervallen gefingeerd en geen
parameters passend gemaakt aan één bron. Er is onvoldoende onafhankelijke basis
om deze fluxen als regionaal gekalibreerde uitkomsten te presenteren.

De massabalans blijft **P = ET + Q + ΔS**, over hetzelfde gebied en dezelfde periode.
Infiltratie, percolatie en smelt zijn interne overdrachten. Een sluitende balans
bewijst consistentie, geen plaatselijke voorspellende kwaliteit.

De [aanvullende modelcorrectie](MODELCORRECTIE.md) voorkomt dat een ontbrekend
object in een expliciete dagreeks stilzwijgend +20 °C en 60 mm smelt uit 100 mm
sneeuw oplevert. Ontbrekende/sparse dagen worden geweigerd. Bewust gekozen `{}`-
defaults blijven geldig. Alle acht geldige standaardprofielen zijn vóór/na exact
gelijk: SHA-256 `0d2be94a322603b9c0c6ffa0e49f29ddd50c1c435d41bb9ce70d84d29105a22b`.

## Model-, browser- en toegankelijkheidsresultaten

Alle zestien relevante Node-testbestanden slagen, inclusief de oorspronkelijke
kern met 1241 eigen controles en de nieuwe eigenschappen. Verschillende soorten
controle-eenheden worden niet opgeteld. De onafhankelijke reeks test 8.784
expliciete dagstappen naast herhalingen en maandherstarts: vijf regio's/acht
profielen, lege en verzadigde voorraden, droogte, 100 mm/dag regen, −50/0/+45 °C,
sneeuw/dooi en overgangen. Externe balansen sluiten op dag-, maand- en reeksniveau
binnen 1e-8 mm. Ook vloeibaar aanbod, verdampingsvraag, smeltvoorraad, niet-negatieve
voorraden, determinisme en ongewijzigde invoer zijn gecontroleerd.
[Toelichting](MODELTESTS.md), [modelresultaten](resultaten/modeltests.json).

| Browsercontrole | Werkelijk resultaat |
| --- | --- |
| Gewone route, landschapsproef, A3, A3.1 en wereldkaart | vijf historische programma's geslaagd |
| Bestaand regionaal onderzoek / opslagfoutpaden | geslaagd |
| A4d grafieken/beginbodem | afzonderlijk herhaald: 15 regio/breedtecombinaties geslaagd |
| Algemene / regionale opdrachten | 36 / 45 uitvoeringen geslaagd |
| Werkvormen, eigen tekst, toetsenbord, focus, gericht contrast, reduced motion | drie breedtes geslaagd |
| Seizoenen, doorlopende dooi en regiovergelijking | drie bestaande programma's geslaagd |
| Feedbackbehoud en herbeoordeling | drie breedtes geslaagd na aanpassing van de verouderde tekstverwachting |
| Landschapsregressie | 70 baseline-/actuele lagen en zeven fallbacklagen bytegelijk; cache/gedeelde opbouw/herstel geslaagd |
| Gewone regionale matrix | 54 controles, Chromium/Firefox/WebKit × drie breedtes, geen fouten of overgeslagen engines |
| Lokale regionale onderzoeksproef Firefox/WebKit | 40 controles, geen fouten of ontbrekende engines |
| Opslagweigering en herstel | 18 controles, drie engines × drie breedtes × twee fouttypen |
| Definitieve Chromium-matrix | 20 controles geslaagd, geen fouten of ontbrekende engines |
| Definitieve homepage tot regionale opdracht | drie breedtes geslaagd; oude beoordeling ongeldig, eigen conclusie behouden |
| Automatische toegankelijkheidscontrole | 27 scans zonder automatische overtredingen; drie touch-/toetsenbord-/focus-/reduced-motionproeven geslaagd |

Bronnen/uitvoer: [resultaten](resultaten/), [browserwerkwijze en installatie](BROWSERS.md),
[opslagcorrectie](OPSLAG.md). Chromium 156.0.8078.79, Firefox 153.0 en
Playwright WebKit 26.5 op Linux. Viewports 390, 768 en 1280 px. Zeven berekende
grafieken en dagtabellen zijn gecontroleerd; zichtbare ET-dagwaarden komen overeen
met opnieuw berekende kernwaarden binnen 0,0051 mm afrondingstolerantie.

Eerdere gelijktijdige runs hadden navigatietime-outs; afzonderlijke herhalingen
zijn apart vastgelegd. Een omgevingsherstart onderbrak een matrix: niet geslaagd
verklaard. De eerste extra routefixture schreef een oude beoordeling in een actieve sessie.
De definitieve fixture gebruikt een verse browsercontext met een opgeslagen oude
sessie en controleert zowel herbeoordeling als behoud van de conclusie.
Een bestaande test verwachtte nog de oude herbeoordelingstekst; de
verwachting is bijgewerkt naar de bedoelde nieuwe melding, met behoud van de
controle dat oude goedmeldingen verdwijnen.

Live Chromium doorliep de volledige audit. Extra live Firefox miste de bestaande
systeem-CA's in zijn tijdelijke profiel; met die bestaande publieke CA's geïmporteerd
slaagde een gerichte hercontrole (vier controles). TLS-verificatie bleef aan.
Extra live WebKit kreeg voor drie bestanden HTTP 503; later waren alle drie
HTTP 200 en bytegelijk en slaagde een gerichte WebKit-hercontrole (vier controles).
Deze fouten zijn bewaard; de brede aanvullende live reeks geldt niet als volledig
geslaagd. De bestaande root-favicon geeft HTTP 404; browserfixtures beantwoorden
uitsluitend dat verzoek met 204. Er is geen hostingreparatie gedaan.

Dit is geen volledige WCAG-conformiteitsverklaring. Geen fysieke iPhone, echte
Safari-app, echte schermlezer of praktijkonderzoek met leerlingen getest.
Touch is browseremulatie. Automatische axe-controles en toegankelijke namen
bewijzen geen werkelijk schermlezerbegrip.

## Didactiek en zelfstandig gebruik

[Beoordeling](DIDACTIEK.md) en [controlematrix](DIDACTIEK-MATRIX.md) behandelen alle
27 definities/45 regionale plaatsingen. Basis vraagt herkennen en beschrijven,
Gevorderd procesverklaring, Verdieping rekenen en modelkritiek. Drie zwakke
begripsvragen verbinden nu getallen met wateraanbod, beginvoorraad en smelt.
Vrij proberen heeft korte contextuele hulp voor variabele, uitkomst en conclusie.
Gekozen perioden en beginvoorraden worden niet als metingen gepresenteerd.

Een juiste keuze/berekening is geen onafhankelijke beoordeling van de eigen
conclusie. Die tekst wordt bewaard en moet met docent/leerling worden besproken.
Meerkeuzeantwoorden bewijzen geen transfer of leerwinst. De nieuwe opslagmelding
voorkomt een stilzwijgende suggestie dat mislukte opslag toch gelukt is.

## Prestaties tegenover A4d

A4d `ff36812831eb3de0d74b25c879ac08ee6794e4b4` en de geïntegreerde A4e-kandidaat,
zelfde Chromium/cloudomgeving, 390×1000 en reduced motion. Drie afwisselende
koude browsercontexten per versie, dezelfde onderschepping van lokale tekstbestanden,
geen andere eigen browserproeven tegelijk. Gemiddelden:

| Meetproxy | A4d | A4e |
| --- | ---: | ---: |
| Eerste inhoud (FCP), ms | 465.33 | 361.33 |
| Navigatie tot gereed landschap/fonts, ms | 2662.52 | 2434.79 |
| Invoerhandler, ms | 6.20 | 6.73 |
| Invoer tot tweede beeldframe, ms | 33.51 | 30.35 |
| Grafiekhandler, ms | 3.53 | 3.33 |
| Grafiek tot tweede beeldframe, ms | 30.45 | 30.55 |
| JS-heap na GC vóór navigatiereeks, MiB | 14.42 | 14.42 |
| Chromium-RSS vóór navigatiereeks, MiB | 560.29 | 560.67 |
| JS-heap na tien regionavigaties + GC, MiB | 55.40 | 55.41 |
| Regionavigatie inclusief GC, ms | 1519.35 | 1612.53 |

Nieuwe invoerwaarden rekenen in beide versies één gewijzigde reeks van 30 dagen;
herhaalde waarden, dagkiezer en pauze rekenen niet opnieuw. Geen overschrijding
van de vooraf gekozen regressiegrenzen waargenomen. De invoerhandler kost circa
0,53 ms meer; het tweede beeldframe en grafiekupdates verslechteren niet merkbaar
in deze meting. De lagere gemiddelde laadtijd bewijst geen optimalisatie: n=3
en cloudvariatie zijn daarvoor onvoldoende.

De heap groeit bij het bezoeken van andere regio's door cache-/beeldopbouw van
circa 14,42 naar 55,4 MiB. De tweede ronde blijft in dezelfde band als A4d; geen
extra groei door A4e waargenomen binnen tien navigaties. Dit bewijst geen onbeperkte
lekvrijheid. RSS betreft Linux-Chromiumprocessen, geen afzonderlijk GPU-/VRAM-geheugen.
Twee beeldframes zijn een meetproxy, geen fysieke scherm-/telefoonmeting.
[Ruwe zes runs en navigatiereeks](resultaten/prestaties.json).


## Screenshots en leerlingvalidatie

Werkelijke browseruitsneden van de volledige homepage-route, met geautomatiseerde
testinvoer en een afgehandelde regionale opdracht. Dit is geen echt leerlingwerk
of fictieve praktijkvalidatie. Geen historische screenshotarchieven overschreven.

| Viewport | Landschap | Grafiek | Opdracht |
| --- | --- | --- | --- |
| 390 px | [beeld](screenshots/landschap-390.png) | [beeld](screenshots/grafiek-390.png) | [beeld](screenshots/opdracht-390.png) |
| 768 px | [beeld](screenshots/landschap-768.png) | [beeld](screenshots/grafiek-768.png) | [beeld](screenshots/opdracht-768.png) |
| 1280 px | [beeld](screenshots/landschap-1280.png) | [beeld](screenshots/grafiek-1280.png) | [beeld](screenshots/opdracht-1280.png) |


[Direct bruikbaar leerlingmateriaal](leerlingvalidatie/LEESMIJ.md): drie sessies
van 10–15, 15–20 en 20–25 minuten, ieder met leerlingblad, vier of vijf taken,
docentobservatie, vragenlijst en rubric. Markdown én afdrukbare PDF's. De PDF's
zijn niet volledig getagd; de tekstbronnen blijven beschikbaar.
**Praktijkvalidatie met echte leerlingen moet nog plaatsvinden.** Geen fictieve
leerlingen, ingevulde observaties, leerwinst of acceptatiescores opgevoerd.

## Integratiebesluit en resterende grenzen

Het [integratievoorstel](INTEGRATIEVOORSTEL.md) beschrijft de eenvoudige route,
compatibele URL's, hervatten, opslag, werkvormen en het implementatie-/testpakket.
Het voorstel is geleverd; de gewone onderzoeksroute is niet geactiveerd en de
proef-URL is niet verwijderd.

**NO-GO voor reguliere ingebruikname; behoud de expliciete onderwijsproef.**
De [vooraf vastgelegde poorten](ACCEPTATIE.md) vragen ook voldoende inhoudelijke
onderbouwing van de regionale interpretatie. T/P-broncontrole en technische
massaconsistentie valideren niet automatisch ET, bodemwater, afvoer en sneeuw op
het kaartpunt. Aanvullende regionale bandbreedten, gevoeligheid en docent-/leerling-
interpretatie moeten de volgende stap onderbouwen. Een operationeel klimaatmodel
is niet vereist; niet betrouwbaar vastgestelde parameters mogen onderwijskeuzes
blijven, mits de productclaim en conclusies die beperking voldoende duidelijk maken.

Verder ontbreken onder meer energiebalans, atmosferische vochtrecycling,
bevroren bodem, afzonderlijke wortel-/bovenlaag, interceptie, sublimatie,
herbevriezing en berekend oud landijs. De proef voorspelt geen echte bui,
ontbossingsneerslag, lokaal rivierdebiet, ijskapverlies of zeespiegelbijdrage.
Een reeks navigaties bewijst geen onbeperkte lekvrijheid. Publicatie en eventuele
latere promotie vereisen een nieuwe expliciete handeling; deze ronde publiceert niet.
