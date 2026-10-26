# Reken & Bouw 6A-5B — voorstel gedeelde spelnavigatie

Status: **ontwerp ter goedkeuring; geen implementatie**. Onderzocht op 26 oktober
2026, vanaf main `b026cf6d71738ee76ebddfa9e31cfbdc243b5634`. Eigen branch:
`ontwerp/reken-bouw-6a-5b-navigatie`. Alleen deze overdrachtsmap verandert.
Geen app-, engine-, stijl-, opslag-, workflow- of hostingwijzigingen.

## 1. Uitgangssituatie en voorgangers

Gelezen: volledige `AGENTS.md`, overdrachten `reken-bouw-6a-5a/`,
`rekenhuis-fase5a.md`, `rekenhuis-fase5b.md`, `rekenhuis-fase5g-1.md`,
`rekenhuis-fase5g-2.md`, `rekenlab-bouwronde4b-integratie.md`,
`rekenlab-42-acceptatievoorstel.md` en `integrale-herstelronde-20261026/`.
De HTML, scripts en stijlen van start, rekenen, huis en album zijn leidend;
de kern van sessies/herstel en de opslag-/transactieroute zijn onderzocht.

### PR #223

[#223](https://github.com/jtreinders/Oefenlab/pull/223) is op 26 oktober om
18:14:34 UTC gemergd als `302d71b5fbe290daf41c30861a48ceff63a86d1f`.
Deze commit is een voorouder van de onderzochte main. Alle 14 bestanden uit
de merge, inclusief `site/ontwerp/tests/homepage-b.cjs`, zijn geïntegreerd.
De startpagina, homepageverwijzing, catalogusverwijzing en homepagetest zijn
op deze main bytegelijk aan de merge. CI-run
[40375650732](https://github.com/jtreinders/Oefenlab/actions/runs/40375650732)
op head `a4132a2` is geslaagd. Het oude commentaar over de rode homepagecontrole
beschrijft dus een inmiddels herstelde toestand.

**Uitzondering:** de PR-beschrijving noemt ook een aanvullende teruglinktestcommit
`452463a`, gemaakt ná de externe merge. Die hoort niet bij de geïntegreerde
merge en staat niet in deze main. De gemergde homepagetest verwacht bij de
centrale teruglink nog de oude vakhash. Dit is relevant voor #225, geen ontbrekende
startpaginafunctie. Historische testverslagen in 6A-5A noemen nog de oude
blokkade; herschrijf dat bewijsmateriaal niet. Nieuwe verificatie staat in
[verificatie.md](verificatie.md).

### PR #225 en parallel werk

[#225](https://github.com/jtreinders/Oefenlab/pull/225), head `f962e76`, is bij
onderzoek open, geen concept, niet gemergd en technisch samenvoegbaar.
De enige wijziging is `site/terug.js`: `#vak-<vak>` en “Terug naar <vak>”.
De bijzondere koppeling van Rekenhuis en rekenmachine aan Rekenen blijft.
Rekenlab valt onder Wiskunde; de gezamenlijke start onder Rekenen. Dit verschil
bestaat al en wordt niet door deze fase stil gecorrigeerd.

CI op die head: Controle en zip **failure**, Rekenhuis **failure**, Rekenlab
**cancelled**, Leerinhoud en laadherstel **success**. Het commentaar van Claude
noemt verouderde hash-/tekstasserties in homepage, Rekenhuis en Weerlab en de
tekst in AGENTS §9. Broninspectie bevestigt die verwachtingen. Samenvoegbaar
betekent hier niet vrijgegeven. Laat #225 zelf de bijbehorende tests herstellen;
kopieer zijn centrale navigatiewijziging niet naar deze branch.

De open-PR-zoekactie leverde op dit moment alleen #225 op. Oudere overdrachten
noemen o.a. #191, #220, #222 en #207; hun historische status is geen actuele
open-PR-inventaris. Controleer vóór implementatie opnieuw main, alle open PR's,
head-SHA's en bestandsdiffs, ook bij werk vanuit andere chats/Claude/Codex.
Geen branch van een ander aanpassen, geen force-push en geen samenvoeging in
deze ontwerpfase. #225 is geen afhankelijkheid voor dit document; zijn definitieve
contract is wel een integratievoorwaarde voor de implementatie.

## 2. Routes, knoppen en toestand die blijven bestaan

Paden hieronder zijn vanaf `site/`; te genereren links blijven relatief.

| Bestaande route | Huidige navigatie en functie | Voorstel bestemming |
| --- | --- | --- |
| `index.html` | Algemene homepage; Rekenen-tegel en Rekenhuis-kaart openen gezamenlijke start; overige vakfilters en zoeken blijven | Buiten de vijf spelbestemmingen |
| `rekenen/start/index.html` (ook map-URL) | Start rekenen, Naar mijn huis, Hoe werkt het?, introductie, `#uitleg` | Start |
| `wiskunde/rekenlab/index.html` | Oefenen / Vrij proberen / Uitleg; Start tien opgaven; Hint, Opnieuw, Controleer, Volgende, Stop deze reeks; resultaat met Naar mijn Rekenhuis, retry, JSON-export en Nog een reeks | Rekenen |
| `wiskunde/rekenhuis/index.html` (ook map-URL) | Terug naar rekenen; Winkel openen, Inventaris openen, paneel sluiten; Mijn kamer, voorbeeldstijlen; Huis / Landgoed & tuin; verdieping, kamer, huisoverzicht, uitbreiden, kavels/projecten; camera, plaatsen, draaien, opbergen, licht; boosters; import/export | Huis; winkel krijgt eigen weergave hieronder |
| `wiskunde/rekenhuis/album.html` | Terug naar je huis; level, XP, sets, rechten en permanente bonus; hetzelfde album ook uitklapbaar in huis | Album |
| `rekenen/info.html`, `wiskunde/rekenmachine.html` | Bestaande uitleg respectievelijk rekenmachine, algemene teruglink | Blijven direct bereikbaar, geen zesde bestemming |
| `wiskunde/rekenhuis/ontvangst.html` | Verborgen resultaatontvanger, link naar Rekenlab; postMessage-protocol | Geen spelnavigatie toevoegen aan transportiframe |
| `wiskunde/rekenhuis/docenttest.html` | Begeleide docenttest vanuit Testlab | Hulproute blijft |
| `wiskunde/rekenhuis/boomvergelijking.html`, `tuinvergelijking.html` | Visuele vergelijkingsproeven en terugkeer | Hulproutes blijven |
| Huis `?tuinproef=1`, `?boomproef=1`, `?ontwerpproef=1` | Afzonderlijke proefcontexten; tuinproef heeft eigen opslag; vergelijkingslinks en terug naar gewone spel | Geen ongemerkte overstap naar gewone winkel/album; toon proefcontext en expliciete terugkeer |

Alle vier hoofdschermen laden `terug.js`. Deze algemene Oefenlab-uitgang blijft
naast de spelnavigatie bestaan, met zijn eigen vak-/hashcontract. Start in de
spelbalk betekent uitsluitend Reken & Bouw, nooit de algemene homepage.
Bestaande links en app-tabbladen blijven bruikbaar; geen bestanden hernoemen.
Interne tabs, kamerkeuze en inventaris zijn geen extra hoofdbestemmingen.

## 3. Sessies en opslag: wat gebeurt er werkelijk bij vertrek?

`rekenlab/app.mjs` ontvangt een snapshot bij ieder workerantwoord en schrijft
die via `save()` naar `rekenlab_v1`. Bij laden herstelt `recovery.mjs` geldige
leerlinggegevens en de sessie; een actieve sessie opent de lopende vraag.
Dit omvat seed, versie, vraagidentiteit, eerdere antwoorden en hulpregistratie.
Een navigatielink roept momenteel geen `abort` aan. `Practice.start()` breekt
wel een nog actieve reeks af als een nieuwe reeks wordt gestart. Expliciet
Stop deze reeks gebruikt `abort`; dat is niet hetzelfde als even naar Huis gaan.

Belangrijke grenzen:

- `render()` zet lokale invoer, grafiekpunten/-schaal, feedbackweergave en
  lokale hintindex opnieuw op. Gewone niet-ingediende invoer en grafiekwerk zijn
  geen volledige sessiesnapshot. Reeds geregistreerde antwoord-/hulpfeiten
  blijven wel staan. Na submit maar vóór Volgende kan de terugkeerweergave
  afwijken: test deze grens afzonderlijk; beloof geen volledig schermherstel.
- Alleen `rekenlab_remainder_draft` en `rekenlab_ratio_draft` bewaren momenteel
  bepaalde conceptvelden op vraag-ID. Ook hun writes kunnen mislukken.
- Bij geblokkeerde opslag of quota blijft het actuele werk alleen in geheugen;
  `save()` toont een waarschuwing maar houdt geen bevestigde opslagstatus voor
  navigatie bij en doet geen readback. Een normale vertrekklik kan dan verlies geven.
- Vrij proberen heeft geen beloonde reeks; losse voorbeeldvraag en invoer zijn
  vluchtig. Wisselen naar Uitleg is in dezelfde pagina en hoeft de reeks niet te stoppen.
- Een voltooide reeks wordt via `delivery.mjs` en `ontvangst.html` overgedragen.
  Tijdens vertrek kan dit iframe verdwijnen. Herladen kan dezelfde reeks opnieuw
  aanbieden; ontvanger ontdubbelt op sessie-ID. Bewaar retry en JSON-export bij
  mislukte/onzekere ontvangst. Nieuwe navigatie mag nooit zelf munten toekennen.
- Rekenlab heeft geen gedeelde schrijfvergrendeling over twee oefentabs; een
  nieuw geopende tweede rekenpagina is geen veilige pauze-/hervatstrategie.

### Voorstel vertrekcontract (goedkeuring nodig)

Geen `abort`, `start`, `submit`, `next` of beloningsactie vanuit navigatie.
Voeg uitsluitend in de UI-laag een kleine navigatieadapter toe die de actuele
snapshot, openstaande RPC's, opslagbevestiging en vluchtige invoer kent.
Tijdens een RPC wacht een vertrekverzoek tot die actie klaar is; daarna opnieuw
beoordelen. Bij mislukking blijft de gebruiker op de pagina. Geen tweede klik
die alsnog direct weggaat.

Bij een actieve reeks toont vertrek naar een andere pagina een in-page
bevestiging met standaardfocus op **Blijf rekenen**. Bij bevestigde snapshot:
“Je reeks blijft bewaard. Losse invoer op deze vraag kan verdwijnen.” met
**Verder naar [bestemming]**. Bij niet bevestigde opslag:
“Je reeks is niet opgeslagen. Als je weggaat, kun je voortgang verliezen.”
Alleen een afzonderlijke expliciete **Toch verlaten** mag dan weggaan.
Een bewaarde snapshot verifiëren door exact dezelfde JSON terug te lezen,
zonder engine-/sessieformaatwijziging. Geen claim dat losse invoer bewaard is.

Bij niet afgeronde beloningsoverdracht vertrek uitstellen tot bevestiging of
zichtbare fout; bij fout retry/export en expliciete vertrekkeuze aanbieden.
Bij vluchtige Vrij proberen-invoer dezelfde eerlijke verliesmelding. Zonder
risico gewoon navigeren. Bij Huis eerst lopende `transactionBusy` afwachten;
een onbetaald bouwplan is vluchtig en krijgt een melding als het verloren gaat.
Ook een niet bewaarde huiswijziging krijgt export-/blijfadvies.

De adapter geldt voor alle links die de pagina verlaten, inclusief bestaande
Naar mijn Rekenhuis en de door `terug.js` ingevoegde algemene link; wijzig
`terug.js` hiervoor niet. Contextuele uitleg blijft in dezelfde pagina.
Browser terug, herladen, adresbalk en tab sluiten vallen aanvullend onder een
conditionele native `beforeunload`-waarschuwing bij onveilig/vluchtig werk;
de browser bepaalt tekst en beschikbaarheid. Blokkeer geschiedenis niet met
kunstmatige history-loops. Nieuwe tabs/gewijzigde klikken mogen de huidige
reeks niet veranderen en vormen geen garantie tegen gelijktijdige oefentabs.

Geen nieuwe algemene conceptopslag in 6A-5B: volledige opslag van grafieken,
antwoorden en feedback zou een aparte scope en herstelcontract vragen.

### Opslagafhankelijkheden die navigatie niet mag dupliceren

| Eigenaar | Opslag / contract | Eis |
| --- | --- | --- |
| Start | `rekenbouw_intro_v1` | Alleen introductievoorkeur; geen speldata lezen/schrijven |
| Rekenlab | `rekenlab_v1`, `rekenlab_recovery_v1`, twee genoemde draftkeys | Bestaande schema's, herstelkopie en historische versies behouden |
| Resultaattransport | contract 1.0; same-origin iframe; request/session-ID en broncontrole | Alleen bestaande ontvangst, retry en eenmalige uitbetaling |
| Huis en album | `rekenhuis_v1`, schema 6, migratie 1–5 | Eén save voor munten, XP, bonnen, bonusrest, claims, inventaris, huis en landgoed |
| Alle huis-schrijvers | Web Lock `rekenhuis:save:v1`, expected-raw/readback | Nieuwe winkel uitsluitend via bestaande transacties; stale tabs weigeren |
| Synchronisatie | IndexedDB `rekenhuis-opslagsynchronisatie-v1`, store `commits` | Hashmetadata behouden; geen tweede save of backup toevoegen |
| Tuinproef | `GARDEN_KEY` uit `garden-review.mjs` | Geïsoleerd houden; geen aankopen/claims in gewone save laten belanden |

Het album is niet uitsluitend een passieve lezer: `album-page.mjs` doet na load
een vergrendelde `updateGame`, onder meer voor bestaande migratie/claims. Geen
eigen saldo-/XP-kopie in de navigatiebalk. Een algemene koppeling “alleen
localStorage nodig” is onjuist: veilige huistransacties vereisen ook Web Locks,
Web Crypto en IndexedDB op HTTPS (localhost voor tests).

## 4. Schermindelingen en toegankelijkheid

Voorstel: dezelfde vijf labels op alle vier hoofdschermen. Bestaande lichte
Oefenlab-tokens en lokale lettertypen; geen nieuwe huisstijl. Desktop vanaf
760 px een balk in de normale paginastroom boven de inhoud; onder 760 px één
vaste onderste balk met vijf gelijke vakken. Het huidige huis gebruikt 760 px
al als mobiele paneelgrens. Bij zoom geldt de beschikbare CSS-breedte.

```text
Desktop
[bestaande algemene Oefenlab-teruglink]
Reken & Bouw / huidige omgeving                 [Hoe werkt het?]
[ Start | Rekenen | Huis | Winkel | Album ]
[bestaande inhoud; eigen tabs/gereedschap blijven]

Mobiel
[algemene teruglink, eigen vrije ruimte]
Omgeving                         [Hoe werkt het?]
[bestaande inhoud; ruimte voor virtueel toetsenbord]
[laatste inhoud + ruimte ter hoogte van de balk]
=================================================
 Start | Rekenen | Huis | Winkel | Album
             + safe-area-inset-bottom
```

De mobiele uitlegknop blijft bovenaan sticky bereikbaar, buiten de onderste
vijf bestemmingen. Reserveer bovenruimte voor de vaste algemene terugknop
(z-index 9999) op Start/Rekenen; de huidige `.wrap` op Huis/Album geeft daar
een normale terugregel. Geen overlap met uitleg, feedback, dialogen,
cataloguspaneel of invoer. Onderaan padding en scroll-padding gelijk aan
de echte balkhoogte plus safe area; bij schermtoetsenbord moeten invoer,
Controleer en feedback in beeld kunnen worden geschoven. Geen automatisch
verdwijnende balk of iconen zonder label.

Actief: exact één link met `aria-current="page"`, zichtbaar kader/onderstreping
en vet label naast kleur. `nav` heet “Reken & Bouw”; gewone links met echte
hrefs, geen tablist voor paginaroutes. Minimaal 44 px aanraakhoogte, 3 px focus,
tekstcontrast 4,5:1, skiplink naar inhoud. Op 390 px passen vijf korte labels;
controleer ook 320 px, 200% zoom en 400% reflow. Verberg de desktopbalk op mobiel
ook voor focus/hulptechnologie; nooit twee bereikbare kopieën.

| Omgeving | Inhoud onder de navigatie | Hoe werkt het? |
| --- | --- | --- |
| Start | Bestaande introductie, illustratie en twee grote keuzes | Bestaande rekenen → verdienen → kopen → bouwen-uitleg |
| Rekenen | Bestaande drie tabs, setup / vraag / resultaten | Bestaande uitleg tonen zonder reeks te stoppen of antwoord te controleren; terug naar vorige tab met invoer intact |
| Huis | Bestaande kamer, landgoed, inventaris, bouwgereedschap, backup en boosters | Kopen versus plaatsen; geleende versus eigen meubels; tuin en bewaren |
| Winkel | Ruime catalogus, filters, saldo, koopfeedback; duidelijke knop naar inventaris in Huis | Munten sparen, aankopen, daarna plaatsen; geen verkoop/nieuwe beloningen |
| Album | Bestaande level-, XP-, set- en bonusweergave | Verschil XP/munten, ontbrekende artikelen, blijvende setclaims, bonus en toekomstige inhoud |

Uitleg opent op verzoek in een bestaande of nieuwe in-page detailssectie,
met focus op de kop/summary en een terugknop naar de oproepende knop/werkcontext.
Geen popup bij laden en geen hashwijziging die de winkel sluit. Op Rekenen
gebruikt de UI-adapter de bestaande uitlegweergave, zonder de engine te raken.
Een link naar de uitleg blijft als fallback beschikbaar bij laadproblemen.

## 5. Winkel als eigen omgeving zonder tweede spel

**Voorkeur: `wiskunde/rekenhuis/index.html#winkel`.** Dit is een nieuwe
routeweergave van dezelfde pagina, geen nieuwe winkelapp. De bestaande URL
zonder fragment blijft Huis. `#winkel` opent na succesvolle initialisatie het
bestaande winkelpaneel als hoofdinhoud, met titel Winkel en actief Winkel in
de gedeelde balk. Dezelfde catalogus, filters, `buy`, `transact`, inventaris,
spelinstantie, lock en save blijven eigenaar. De winkel wisselt uitsluitend
presentatie, nooit `state.design`, munten of mode om hem te kunnen tonen.

Binnen dezelfde huispagina routewisselen met normale fragmentgeschiedenis en
`hashchange`; Huis activeert de huisweergave, terug/vooruit herstelt de juiste
omgeving. Winkel openen in het huis gaat naar dezelfde route; paneel sluiten
gaat naar Huis. Een onbekend fragment houdt de bestaande huispagina bruikbaar.
`#uitleg` op Start blijft ongewijzigd. De generieke navigatie bepaalt de actieve
bestemming via een expliciete pagina-ID plus de winkelroute; geen prefixcheck
die Winkel en Album ten onrechte Huis noemt.

De winkel behoudt binnen/buiten-context uit het bestaande huis. Toon deze als
zichtbare keuze/context, zodat tuinartikelen bereikbaar blijven. Alleen een
expliciete contextwissel gebruikt de bestaande handeling; routewisselen op
zichzelf mag geen opgeslagen huis-/camerakeuze veranderen. Na aankoop geeft
“Plaats in mijn huis” toegang tot dezelfde inventaris in de juiste omgeving.
Kopen plaatst niet automatisch. Voorbeeldkamers blijven herkenbaar geleend;
echte aankopen blijven eigen bezit. Bouwprojecten blijven hun bestaande
plaatsings- en fasebetaling volgen; geen tweede koopknop die dat omzeilt.
Boosters blijven in deze fase op hun bestaande plek in Huis.

Afgewezen voor deze fase: HTML van huis kopiëren naar `winkel.html` (dubbele
DOM/initialisatie), tweede opslagmodel, iframe-winkel of nieuwe SPA-container
om alle apps. Een aparte HTML-route met gedeelde controller kan later, maar
vraagt nu onnodig opsplitsen van het grote `app.mjs` en meer regressierisico.

## 6. Betrokken bestanden bij latere implementatie

Dit is een wijzigingsplan, geen toestemming om nu code te wijzigen.

| Bestand(en) | Beoogde beperkte wijziging |
| --- | --- |
| Nieuw `site/rekenen/navigatie.js`, `navigatie.css` | Spelspecifieke navigatie/presentatie, route-ID, uitlegknop; geen opslag-/economiemodel; gewone lokale scripts, geen framework |
| `site/rekenen/start/index.html`, `start.js`, `start.css` | Balk invoegen en bestaande help koppelen; introductievoorkeur behouden |
| `site/wiskunde/rekenlab/index.html`, `app.mjs`, `style.css` | Alleen UI-adapter, vertrekstatus en uitleg-/balkintegratie; geen Practice- of generatorwijziging |
| `site/wiskunde/rekenhuis/index.html`, `app.mjs`, `style.css` | Winkelroute/-presentatie, context en transactievertrekadapter; bestaande koophandlers hergebruiken |
| `site/wiskunde/rekenhuis/album.html`, `album-page.mjs` | Balk en contextuele uitleg; bestaande albumtransactie behouden |
| `site/wiskunde/rekenlab/browser/app.js`, `site/wiskunde/rekenhuis/browser/{app,album-page}.js` | Alleen opnieuw genereren met bestaande bouwscripts; nooit handmatig afwijkend aanpassen |
| Nieuwe spelnavigatie-browserproef onder `bronnen/rekenhuis/tests/` | Routes, vertrek, behoud en layout; aansluiten op bestaande testingang, geen nieuwe workflow |
| Bestaande browseringangen en nieuwe overdrachtsmap | Gerichte regressies en reproduceerbaar bewijs; historische fixtures niet vernieuwen |

`site/index.html`, `homepage.js`, `onderdelen.js`, `terug.js`, `site/gedeeld/`,
AGENTS, workflows en bouwscripts hoeven voor dit ontwerp niet te veranderen.
De nieuwe gedeelde spelbestanden staan bewust onder `rekenen/`, geen wijziging
van sitebrede vormgeving. Als implementatie toch een centrale aanpassing nodig
blijkt te hebben, eerst concreet aan eigenaar voorleggen conform AGENTS §2.

## 7. Behoudmatrix

| Te behouden | Borging en regressiecriterium |
| --- | --- |
| 42 actieve vaardigheden en 2.5.0 | Registry/versies bytegelijk; .005/.007 actief, .008 uit; historische 40/2.4.0-fixtures ongewijzigd |
| Engine, generatoren, hints, adaptatie en beheersing | Geen diff in session/worker/recovery/check/adaptive/generators/skills of makers; alleen UI-wiring; bestaande model-/historietests |
| Actieve reeks | Vertrek roept geen abort/start aan; zelfde session-ID, seed, pending-vraag, resultaten en hulp na terugkeer; eerlijke melding voor vluchtige invoer |
| Ontvangst en munten | Contract 1.0, dezelfde iframe-ontvanger, receipt en retry; dubbele ontvangst geeft nul tweede betaling |
| XP, levels, bonussen en bonusrest | Bestaande regels/snapshots/bonketen bytegelijk; navigeren kent niets toe |
| Inventaris, aankopen en setclaims | Eén `buy`- en transactieroute; geen duplicaat-ID's; album en winkel tonen hetzelfde bezit |
| Huis, tuin, projecten en camera | Bestaande plaatsingen/fasen/rechten blijven; routewissel geen reset of ongevraagde save-mutatie |
| Migratie, import/export, locks en metadata | Zelfde sleutels/schema 6, bestaande merge-/readback-/fence-regels; geen nieuwe spelopslag |
| Directe URL's en hulproutes | Geen hernoeming/redirect; oude routes en proefquery's blijven; transportiframe krijgt geen balk |
| Algemene Oefenlab-navigatie | `terug.js` behouden; uiteindelijke #225-contract apart testen, geen dubbele algemene teruglink |
| Vormgeving en toegankelijkheid | Bestaande tokens/fonts; focus, labels, uitleg en scrollruimte op klein scherm; oude appbediening blijft |

## 8. Risico's, testplan en uitvoering na akkoord

| Risico | Aanpak / vereiste proef |
| --- | --- |
| Geblokkeerde/quota/silent-write opslag | Actieve reeks + invoer, mislukte write/readback: blijven standaard; geen onterechte bewaarmelding; expliciet vertrek; huisexport bereikbaar |
| Klik tijdens async werk | Vertrek tijdens start/hint/submit/Volgende/ontvangst/koop: wachten op uitkomst, geen dubbele actie of afgebroken betaling |
| Vluchtige invoer | Gewoon getal, keuzeknop, rest, verhouding, grafiek/schaal; waarschuwing en annuleren bewaart exact huidige UI; bevestiging stopt reeks niet |
| Herstel na antwoord | Voor submit, na fout/goed, na hint, na submit vóór Volgende, na tiende antwoord en resultaat; zelfde feiten en geen dubbel bewijs/betaling |
| Stale tabs | Twee huis-/winkeltabs kopen/ontvangen; bestaande weigering behouden; album meldt externe wijziging; geen saldo uit navigatiecache |
| Winkelroute en huiscontext | Direct #winkel, refresh, intern openen/sluiten, terug/vooruit, onbekende hash, tuin/voorbeeldkamer; geen reset/automatische plaatsing |
| Mobiele balk bedekt inhoud | 320/375/390/430/768/1280/1920, portrait/landscape, 200%/400%, keyboard en safe area; laatste kaart, feedback en Controleer bereikbaar |
| #225-samenloop | Huidige main én definitieve #225-versie; algemene vaklink, beide homepagehashfamilies, daadwerkelijke catalogusinhoud, tekst/a11y-label en terug/vooruit |

Testlagen na implementatie:

1. Controleer diffgrenzen, 42 registry-ID's en historische fixtures; voer
   `python3 tools/controleer.py`, beide browserbouwchecks en
   `python3 bronnen/rekenlab/bouwronde1a/bouw.py --check` uit.
2. Voer bestaande `node --test bronnen/rekenlab/tests/model.test.mjs` en
   `node --test bronnen/rekenhuis/tests/model.test.mjs` uit. Geen fixtures
   aanpassen om een regressie groen te maken.
3. Nieuwe navigatiematrix: alle vijf bestemmingen vanaf elk hoofdscherm,
   actuele bestemming exact één keer, dezelfde pagina niet herladen, directe
   links, uitleg openen/sluiten met focusherstel, toetsenbord en touch.
4. Bovenstaande vertrek-/opslagmatrix in Chromium en WebKit, met werkelijk
   gestarte actieve sessies en onafhankelijke antwoorden uit zichtbare vragen.
   Normale opgeslagen feiten voor/na vergelijken; leg verliesgrenzen eerlijk vast.
5. Koop één meubel via dezelfde winkelhandler, controleer munten/inventaris/claim,
   plaats en berg op in Huis; herlaad Album; export/import en oude saves 1–5;
   ontvang dezelfde echte reeks twee keer en controleer één bon/XP/bonusrest.
6. Bestaande `browser.cjs`, `browser-phase5a.cjs`, `browser-phase5b.cjs`,
   `browser-phase5g.cjs` (Rekenhuis), Rekenlab `browser.cjs`, `browser-mobile.cjs`
   en `browser-language.cjs`; homepage `site/ontwerp/tests/homepage-b.cjs` en
   algemene `tools/browsertest.py`. Bestaande testingangen omvatten bredere
   suites; voer ze werkelijk uit en rapporteer niet alleen toegevoegde testcode.
7. Screenshotmatrix, axe, handmatige tabvolgorde en schermlezerproef; geen
   externe requests/404/consolefouten. Automatische tests zijn geen fysieke
   iOS-/leerlingacceptatie. Geen nieuwe workflow of handmatige publicatie.

Na akkoord implementeren in kleine stappen op een nieuwe actuele main:
eerst UI-adapters en vertrekbeveiliging, dan balk/help, dan winkelroute, dan
volledige regressies. Eén onderwerp-PR, eerst concept. Main en #225 opnieuw
controleren vóór review/merge; geen implementatie in deze ontwerpbranch.

## 9. Besluiten die de eigenaar nog moet goedkeuren

1. **Winkelroute:** `index.html#winkel` als eigen spelomgeving, met dezelfde
   huiscontroller en opgeslagen context, in plaats van een aparte winkelapp.
2. **Vertrekbeleid:** reeks pauzeert zonder abort; melding bij actieve reeks en
   vluchtig werk; extra duidelijke bevestiging bij onveilige opslag; wachten op
   RPC/koop/ontvangst. Geen volledig nieuw conceptopslagformaat in deze fase.
3. **Schermindeling:** grens 760 px, desktop bovenaan, mobiel onderaan, uitleg
   sticky bovenaan en bestaande algemene teruglink apart. Bestaande lokale
   gereedschappen blijven; winkel wordt hoofdweergave bij #winkel.
4. **Uitleg:** vijf contexten, in-page openen met focus-/contextterugkeer;
   bestaande rekenuitleg en startintroductie hergebruiken.
5. **Implementatiescope:** de hierboven genoemde UI-bestanden en nieuwe
   spelbestanden onder `rekenen/`, inclusief gerichte tests en gegenereerde
   browsermodules; geen engine-/opslag-/economieregels wijzigen.

Deze keuzes zijn voorstellen op uitdrukkelijk verzoek van de eigenaar. De
opdracht beperkt deze oplevering expliciet tot ontwerp en concept-PR; er is
dus nog geen toestemming om functionele of visuele wijzigingen te implementeren.
