# Toetslab — Vergelijkingen, fase 3

Datum: 20 oktober 2026. Status: **ter controle**, nog geen releasegoedkeuring.
De eigenaar antwoordde expliciet: “Ja, start fase 3”. Werkbranch:
`codex/toetslab-vergelijkingen`, [PR #38](https://github.com/jtreinders/Oefenlab/pull/38),
basis actuele GitHub-main `f93de79`
(inclusief PR #35 en gemergede fase 2, PR #36). Deze fase voegt uitsluitend
vergelijkingen toe aan het bestaande Toetslab. Krachten (fase 4) is niet gestart.

## Inhoud en niveau

40 parametrische families voor TL, leerjaar 2–4. Per familie staan onderwerp,
leerdoel, leerjaar, moeilijkheid 1–3, RTTI, vaardigheid, punten en antwoordmodel
vast. Tien gevorderde families beginnen in leerjaar 3. RTTI: R 4, T1 20,
T2 10, I 6. Iedere familie heeft minstens twintig verschillende opgaveteksten
in de herhaalde generatietest; bij iedere nieuwe toets worden nieuwe seeds gekozen.

| Families | Inhoud |
|---|---|
| e01–e05 | Oplossing herkennen; lineair, negatief, decimalen, exacte breuken |
| b01–b05 | Letter aan beide kanten, negatieve coëfficiënt, breuken, geen/alle oplossingen |
| h01–h06 | Haakjes, mintekens, delingen, breuken aan beide kanten, distributiviteit |
| s01–s06 | Balansbewerking, vrije tussenstappen, fout herstellen, voorgeschreven eerste bewerking, volgorde |
| t01–t04 | Tabellen met gehele/halve waarden, leeglopen, foutieve cel herkennen |
| g01–g04 | Stijgende, horizontale en dalende lijnen en kostencontext |
| p01–p04 | Snijpunt berekenen, abonnementen, aflezen, evenwijdige/samenvallende lijnen |
| k01–k03 | Inklemmen bij stijgende/dalende formules, interval 0,1 of 0,01 |
| c01–c03 | Abonnementen, leeglopen en betekenis van een oplossing |

De bestaande vergelijkingenapp is opnieuw gelezen op de actuele main-basis:
`gen.js` (l2/l3/l4/haakjes/context), `pg.js` (genPair), `lib.js` (rationele
lineaire rekenaanpak), en de tableStep/plotStep/klemStep-aanpak uit grafieken.
De generatorpatronen zijn lokaal herwerkt. Hun globale lesbesturing, voortgang,
DOM en scripts worden niet geïmporteerd. Daarmee blijven de lesapps afzonderlijk
bruikbaar en ontstaan geen conflicterende globale namen. Leerdoellinks verwijzen
naar de bestaande lessen; geen TL-link naar de uitsluitend havo-les voor haakjes.

## Beoordeling en bediening

Zes extra invoertypen gebruiken de bestaande RENDER/SCORE/COLLECT-keten en een
klein register voor antwoordweergave. Meerkeuze en volgorde gebruiken hun oude
renderer. Geen tweede toetsensysteem, server, account of externe dependency.

- Exact getal: 1 punt; gehele getallen, punt/komma, breuken en gemengde breuken.
  `1/2`, `2/4` en `0,5` zijn gelijk. Exacte antwoorden worden niet afgerond:
  `0,3333333333` is geen exact `1/3`. De opdracht vraagt uitdrukkelijk exactheid.
- Tussenstappen: 2 punten voor een andere equivalente vergelijking (alle
  ingevulde regels moeten equivalent zijn), 1 voor de eindoplossing. Ook direct
  de eindvergelijking en elke andere geldige balansroute zijn toegestaan.
  Er wordt geen vaste tekenreeks of voorgeschreven volgorde afgedwongen.
  Alleen s05 vraagt expliciet een bepaalde eerste bewerking: 1 punt voor een
  geldige route, 1 apart procespunt voor die eerste bewerking, 1 voor de oplossing.
  Een andere correcte route krijgt 2/3 en wordt niet wiskundig fout genoemd.
  Een reeks identieke kopieën van de startregel telt niet als tussenstap.
- Tabel: 4 cellen, 1 punt per juiste cel; onafhankelijk opnieuw invullen.
- Grafiek: twee werkelijke leerlingpunten bepalen de getekende rechte. 1 punt
  voor het eerste juiste punt, 1 voor het tweede met andere horizontale waarde,
  1 voor de hele zichtbare lijn door die punten. De maximale afwijking
  wordt aan beide uiteinden van het zichtbare doellijnstuk gecontroleerd, zodat
  een foutieve helling door twee bijna samenvallende punten geen lijnpunt krijgt. Marge: 0,2 verticale roostereenheid.
  Alleen zichtbare punten en het contextdomein tellen. Dubbelen krijgen hoogstens
  1 punt. De eerste weergave toont geen modelpunten of modelantwoordlijn.
  Klik/tik plaatst op een half rooster, onafhankelijk van het goede antwoord.
  De leerling kan dezelfde coördinaten ook typen, inclusief breuken. Pijltjes
  verplaatsen het kruisje met 0,5; Enter/spatie plaatst. Wis herstelt punt 1
  en het beginkruisje. Foute punten en de lijn blijven zichtbaar tot wissen.
- Snijpunt: 1 punt per coördinaat; exact bij rekenen, absolute marge 0,15 bij
  aflezen. Kosten zijn euro's, horizontaal maanden.
- Inklemmen: 1 punt voor geordende insluitende grenzen, 1 voor maximale
  intervalbreedte, 1 voor minstens twee verschillende berekende proefwaarden
  met beide grenzen in de lijst. Een exacte treffer mag beide grenzen zijn
  mits ook een andere waarde is berekend. Alleen het interval raden levert
  hoogstens 2/3 op. De proefknop rekent uitsluitend de werkelijk ingevulde waarde
  uit; hij geeft geen volgende proef of verborgen goede grens.

Eenheden: maanden/maand en jaar/jaren bij abonnementen; minuten/minuut/min en
uur/uren/h bij tijd; euro/€ bij kosten. Omrekening is exact. Eenheden staan
bij de velden; invoer zonder herhaalde eenheid mag. Onpassende eenheden tellen
niet als getal. De oude algemene getal- en scheikundecontroles zijn niet vervangen.

Antwoorden en seeds blijven tijdens de toets behouden bij heen/terug navigeren.
Toetsmodus beoordeelt aan het eind; oefenmodus per vraag. Geschiedenis bevat
zoals voorheen de afgeronde scores, geen hervatbare volledige toets na herladen.
De proeflijst wordt tijdens de poging bewaard. Geen nieuwe leerlingopslag.

De `reken:true`-metadata laat de bestaande rekenreserve ook algebraïsche
rekenvragen meetellen. Open/gesloten filters blijven geldig: bij gesloten vragen
alleen gesloten rekenwerk, geen onverwachte tekenvelden. Voor oude banken telt
nog steeds alleen `type:'bereken'`; hun vraagkeuze en scores zijn ongewijzigd.

## Techniek en grenzen

`03-algebra.js`: exacte BigInt-breuken en begrensde parser voor lineaire
uitdrukkingen (geen eval). Maximaal 160 tekens/100 tokens/16 nestlagen,
12 cijfers per literal en begrensde tussenresultaten. Variabele noemers,
non-lineaire producten, delen door nul en uitvoerbare code worden afgewezen.
Geen algemene CAS; schrijf tussenstappen als vergelijkingen, niet als proza.

`04-vergelijkingen-generatie.js`: seedgestuurde families, JSON-veilige modellen.
`05-vergelijkingen-controle.js`: AST doorrekenen naast de genormaliseerde
formule, onafhankelijk de oplossing bepalen en meerkeuzemodellen controleren.
De productcontrole deelt exacte basisrekenfuncties, maar neemt het gekozen
antwoord niet als bewijs. De Node-test heeft daarnaast eigen breuken,
shunting-yard-tekstevaluatie en AST-evaluatie buiten de productcode.
`06-vergelijkingen-bediening.js`: toegankelijke invoer, lokale SVG en rendering.

Bouwbron, vragenbank en toetsen staan onder `bronnen/toetslab/`; de HTML en bank
onder `site/toetslab/` zijn gegenereerd. `engine.js` voegt alleen de nieuwe types,
rekenmetadata en weergavehooks toe; `style.css` bevat lokale alg-klassen.
`vlakke-figuren.cjs` krijgt uitsluitend een expliciete lijst oude banken voor
zijn historische motorvergelijking. Die oude motor laadt geen nieuwe bank.

Er is geen toets-PDF/exportfunctie toegevoegd; die bestond niet in de motor.
De twee punten tekenen een rechte lijn, geen vrije schets of sleepbare lijn.
De grens van twintig proefwaarden is zichtbaar toegelicht. Bestaande afbeeldingen,
referentielabs, gedeelde sitebestanden en de zelfstandige vergelijkingenapp
zijn niet aangepast.

## Controle

Commando's: zie `bronnen/toetslab/BOUWEN.md`.

- Node fase 3: 110.000 instanties over alle aangeboden jaren/niveaus;
  112.560 onafhankelijke tekstorakels inclusief 2.560 minimum-/maximumgevallen;
  800 foutieve antwoordmodellen afgewezen; geen reserves of generatiefallbacks.
- 1.920 filtercombinaties; correcte/onjuiste/deelantwoorden, exacte breuken,
  eenheden, alternatieve routes, verlies van oplossingen, onveilige invoer,
  dubbele/buiten-venster-punten en inklemproces gecontroleerd.
- Node fase 2: 103.000 instanties, 72.000 tekstorakels, 720 foutmodellen,
  1.344 filtercombinaties en 287 oude automatisch beoordeelde vragen geslaagd.
- Browserregressie fase 2: 36 families op 390/768/1280/1920 px en 683 oude
  vragen per niveau; filters, figuren, scores, eenheden, geschiedenis,
  gericht oefenen en geblokkeerde opslag geslaagd. Geen consolefouten/404/externe verzoeken.
- `python3 tools/controleer.py`: 72 HTML-bestanden, alles in orde.

- Browser fase 3: 40 families op 390/768/1280/1920 px; zes invoertypen,
  echte muis-/touch-/toetsenbordevents voor grafieken, toetsmodus, bewaren,
  terugnavigatie, exacte eenheden, deelpunten, geschiedenis, gericht oefenen en
  geblokkeerde opslag geslaagd. Geen consolefouten, 404 of externe verzoeken.

Screenshots/JSON zijn tijdelijke testartefacten buiten de repository.
Automatische touch is Chromium-emulatie. Geen fysiek iPad/telefoon, Safari,
schermlezer of handmatige docent-/leerlingacceptatie getest.


## Laatste GitHub-controle

Tijdens de uitvoering is PR #37 voor de zelfstandige vergelijkingenapp gemergd.
De nieuwe actuele main `7e179f8` en de wijzigingen aan graph.js, pg.js, pl.js,
lib.js en de fase-2-overdracht zijn opnieuw gelezen. Deze Toetslab-branch is
zonder conflicten op die main gezet; er zijn geen overlappende wijzigingen. De nieuwe lesapp biedt
nu ook zelfstandig tekenen. Het Toetslab houdt de hierboven beschreven compacte
toetsvariant (twee punten en hun rechte), met onafhankelijke beoordeling van de
hele zichtbare lijn. Die controle gebruikt dezelfde meetkundige redenering als
de recent gemergde lesapp: bij twee rechten ligt de grootste verticale afwijking
aan een van beide uiteinden. Geen gekoppelde lesvoortgang of runtime-imports.


## Definitieve brede sitecontrole

Na het bijwerken naar `7e179f8` en de laatste lijncontrole is
`tools/browsertest.py` opnieuw ongewijzigd uitgevoerd. Een tijdelijke
launch-wrapper koos het geïnstalleerde `/usr/bin/chromium`.
**57 pagina’s in orde**; uitsluitend de twee reeds bekende breedtewaarschuwingen
voor Schakelingenlab: practicum 567 px en schakelingenlab 615 px bij 390 px
schermbreedte. Die bestanden zijn niet gewijzigd. De gerichte fase-3-browserrun
op deze definitieve code is eveneens op alle vier breedtes geslaagd.
Repositorycontrole en diffcontrole zijn geslaagd. [PR #38](https://github.com/jtreinders/Oefenlab/pull/38)
is open voor beoordeling; niets samengevoegd of gepubliceerd.
