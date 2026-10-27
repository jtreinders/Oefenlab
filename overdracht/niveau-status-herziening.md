# Niveau- en statusindeling Oefenlab — implementatie en vrijgave

Bijgewerkt: 27 oktober 2026. **Technische hercontrole afgerond. De eigenaar heeft op 27 oktober de reeds aanwezige PR-classificaties als nieuwe uitgangslijst goedgekeurd; het oorspronkelijke register hoeft niet meer gereconstrueerd te worden. Merge alleen volgens AGENTS.md na geslaagde actuele CI.**

## Nieuw eigenaarsbesluit (27 oktober 2026)

De eigenaar kan het oorspronkelijke register van 26 oktober niet meer terugvinden en heeft expliciet gekozen: **neem de bestaande classificaties in PR #247 als lijst**. Het register is integraal overgenomen in [vastgestelde catalogusclassificaties](niveau-status-register-vastgesteld-20261027.md). Dat is een nieuw geaccepteerd uitgangspunt, geen kopie van het oorspronkelijke document. De huidige catalogus omvat 44 echte vermeldingen (41 expliciet geclassificeerd; Reflections, Reflections Kleur en Animatie Straling blijven vanwege bescherming buiten deze PR). Een eerdere vermelding van 43 slaat op de toenmalige bronstand en is niet stilzwijgend gelijkgesteld aan deze actuele 44.

De eerder vermelde vrijgaveblokkade wegens ontbrekende originele JSON is daarmee **inhoudelijk vervallen**. De oude onderzoeksnotities hieronder worden als historische besliscontext bewaard, maar zijn niet langer geldende mergeblokkades. Actuele technische CI, conflictsituatie en AGENTS.md blijven verplicht.

## Vastgelegde besluiten

- Schooltype: vmbo, havo/vwo, beide, geen. Bouw: onderbouw, bovenbouw, beide, geen. Status: bèta, proefversie of geen status.
- Schooltype en bouw zijn onafhankelijke filters. Beide past bij de twee specifieke keuzes. Geen is een bewuste niet-indeling; ontbrekende/onbekende gegevens zijn niet hetzelfde als Geen.
- Geen leerjaarfilters of leerjaarlabels op de homepage. Didactische inhoud en instellingen in labs blijven intact. Historische ontwerpstudie A is geen productiehomepage.
- Rekenen blijft zelfstandig geregistreerd, met de bestaande Reken & Bouw-ingang en terugroutes.
- Alle bestaande URL's, varianten, titels, teksten, afbeeldingen en bronvermeldingen blijven behouden.

## Bronnen en open inhoudelijke controle

De eerste commit van #247 (`d492e6d`) verwijst naar het door de eigenaar aangeleverde register van 26 oktober, maar bevat die oorspronkelijke tabel niet. Ook de volledige PR-beschrijving, commentaren, huidige overdracht en doorzochte repository/attachments leveren geen verifieerbare kopie op. De classificaties uit de begonnen implementatie (`dbe16dd`) zijn behouden, **zonder ze als onafhankelijk gecontroleerde eigenaarsbesluiten aan te merken**. De eigenaar is om de bron gevraagd. Ontbrekende gegevens worden niet afgeleid uit onderwerp, leeftijd, oudere leerjaarlabels of de inhoud van een lab.

Wel letterlijk vastgelegd in de oorspronkelijke overdracht:

| Toepassing | Schooltype | Bouw | Status |
| --- | --- | --- | --- |
| Stoffenlab | beide | beide | geen |
| Scheidingslab | beide | beide | geen |
| Kwadratische vergelijkingen | havo/vwo | onderbouw | bèta |

De oorspronkelijke overdracht noemt ook Animatie Straling (beide/bovenbouw/geen). De huidige opdracht sluit Straling en Reflections volledig uit. Daarom zijn hun drie catalogusblokken exact gelijk aan actuele main hersteld; ook hun appbestanden zijn ongewijzigd. Er worden voor deze uitgesloten onderdelen geen nieuwe labels afgeleid. Zij blijven bereikbaar bij de ongefilterde catalogus en via bestaande vak-/zoekroutes.

**Vrijgavevoorwaarde:** verkrijg het oorspronkelijke register, vergelijk alle niet-uitgesloten vermeldingen en hun status met die bron en leg de uitkomst vast. Technisch groen is geen vervanging van deze inhoudelijke controle.

## Uitgevoerde afronding

- Actuele main `23a1aae` opgenomen op de bestaande branch. Het enige conflict zat bij Krachten samenstellen: schooltype/bouw uit deze PR én Claude's nieuwe tekst over examenopgaven behouden. Geen wijzigingen aan de Krachten-apps.
- Homepage toont afzonderlijke labels voor schooltype, bouw en kwaliteitsstatus. Zoeken, twee onafhankelijke filters, vakkeuze, reset, oude/nieuwe vakfragmenten en geschiedenis blijven werken.
- Onbekende labels krijgen geen verzonnen tekst; ongeldige filterwaarden matchen niet automatisch Beide. Ontbrekende classificatie blijft zichtbaar bij Alle, maar wordt niet als vmbo/havo of onder-/bovenbouw ingevuld.
- Publieke toelichting voor docenten en Wiskunde verwijst naar schooltype/bouw in plaats van oude leerjaar-/niveaufilters.
- Bestaande automatische homepage-test aangepast aan de gewijzigde interface, met behoud van bereikbaarheid, toetsenbord, geschiedenis, zoom, mobiel en opslaguitval. Geen CI-instelling of foutgrens versoepeld.

## CI-fout en herstel

Run `40558134368`: de lichte controle was groen; `homepage_b2` faalde doordat de test nog oude keuzen zoals `Voorkennis`, `$vmbo` en `$jaar-2` selecteerde, `Niveau` als label verwachtte en de nieuwe Bouw-keuze in de tabvolgorde oversloeg. Dat is een onvoltooide migratie van test en interface, geen downloadstoring. De test controleert nu onafhankelijk de verwachte resultaten voor alle schooltype × bouw × soort-combinaties, bewuste niet-indeling en onbekende gegevens, afzonderlijke kaart-/statuslabels, beide filters in geschiedenis en de nieuwe toetsenbordroute.

Het actuele, door anderen gemergde CI-beleid heeft `homepage_b2` vervangen door een optionele browserjob in dezelfde bestaande workflow. Daarom wordt de browsercontrole expliciet op de PR-branch gestart; geen workflow gewijzigd en geen publicatie gestart.

## Lokale verificatie

Op de gecombineerde branch, Playwright 1.47.0 / Chromium 129 (`chromium-1134`):

| Controle | Resultaat |
| --- | --- |
| `python3 tools/controleer.py` | 113 HTML, 44 onderdelen, alles in orde |
| `python3 bronnen/tests/audit-controles.py` | geslaagd; onbekend onderwerp en nieuwe stijluitzondering worden nog afgekeurd |
| JS-syntax en `git diff --check` | geslaagd |
| `BASE_URL=http://127.0.0.1:8000 node site/ontwerp/tests/homepage-b.cjs` | 44 testgroepen geslaagd, 0 mislukt, 326 layoutmetingen |
| Bestemmingen | alle hoofd- en variantlinks HTTP 200; 0 HTTP-fouten, JS-fouten of externe verzoeken |
| Layout | 320–1920 px en 200% CSS-zoom/reflow, vakken, filters en focus groen |
| Behoud tegenover actuele main | alle bestaande catalogusteksten, URL's, varianten, beelden en zelfstandig Rekenen gelijk; beschermde vermeldingen exact gelijk |

Volledig browserrapport: [niveau-status-tests-20261027.json](niveau-status-tests-20261027.json). De beelden waarnaar het rapport verwijst staan lokaal in `/tmp/pr247-homepage`; ze zijn geen gepubliceerde of fysieke apparaattest. Geen schermlezer-/fysieke apparaatproef of didactische labaudit geclaimd. De kleine toelichtingswijzigingen op docent-/vakinformatiepagina zijn statisch gecontroleerd; de homepage-suite behandelt hun inhoud niet.

GitHub-run-ID's en de uiteindelijke status staan in PR #247. Geen merge zolang het eigenaarsregister ontbreekt. Geen handmatige publicatie of hostingwijziging; na een eventuele latere merge blijft de bestaande gecontroleerde nachtpublicatie van toepassing.

### Aanvullende brede CI-regressie

De expliciete browserworkflow `40574528645` vond daarna een tweede onvoltooide
migratie: `bronnen/tests/ruimte-browser.py` verwachtte nog oude leerjaarlabels en
vaste aantallen. Alleen het homepagegedeelte van die bestaande test is aangepast:
het vergelijkt nu alle schooltype-/bouwlabels onafhankelijk met de catalogus,
controleert iedere kaart afzonderlijk en behoudt de zichtbaarheid-/overloopproeven.
Alle overige 3D-, klok-, bronstatus-, boot-, druppel- en WebGL-asserties zijn intact.
De volledige lokale ingang slaagt, exit 0; zie
[niveau-status-ruimte-tests-20261027.txt](niveau-status-ruimte-tests-20261027.txt).
Deze wijziging maakt geen labaanpassing en versoepelt geen testgrens.
Dezelfde bestaande GitHub-browserworkflow wordt op de nieuwe head herhaald.

### Definitieve samenloopcontrole na merge #258

#258 is gemergd op 27 oktober om 20:19:25 UTC als
`a3fff2c6510cb388f16ef96174b5e569be715600`. Beide expliciete browserworkflows
(Rekenlab `40574179550`, Rekenhuis `40574185329`) en de lichte checks op zijn
laatste head `22205c8` waren groen. Navigatie en beide gerichte tests zijn na
merge exact gelijk gecontroleerd. Geen handmatige publicatie.

Die main is vervolgens conflictvrij in deze bestaande #247-branch opgenomen,
inclusief Claude's tussentijdse Krachten-uitbreidingen uit `a5e1d9e`.
Na samenvoeging opnieuw lokaal groen: statische controle, alle 44 homepagegroepen
met 326 layoutmetingen en de volledige ruimte-/label-/3D-regressie. De twee
gekoppelde lokale rapporten hierboven bevatten deze definitieve herhaling.
Geen diff in workflows, AGENTS.md, Krachten-apps, Straling of Reflections tegenover
de nieuwe main. De beschermde catalogusblokken blijven eveneens gelijk.

De brede GitHub-workflow op de eigen inhoud (`40575122289`, head `e93ba76`)
is volledig groen: lichte controle, audit-/bedienings-/ruimte-/animatieproeven,
homepage en 97 pagina's; alleen de twee bekende Schakelingenlab-overloopmeldingen.
Deze run dateert van vóór de laatste main-samenvoeging; de genoemde lokale
herhalingen controleren de relevante samenloop daarna. De nieuwe lichte
PR-check controleert de definitieve mergecommit. Geen vrijgaveclaim voor het
ontbrekende eigenaarsregister: #247 blijft open en ongepubliceerd.

Nieuwe parallelle PR's #270 (Startlab-oefenbehoud) en #271 (Veren en krachtmeters)
zijn geïnventariseerd maar niet overgenomen of gewijzigd. #271 raakt de catalogus;
behoud zijn nieuwe vermelding als die later op main komt en leid geen nieuwe
classificatie af zonder eigenaarsbesluit. #246 overlapt de navigatietest uit #258;
bij latere integratie moeten zowel navigatie- als procentproeven behouden blijven.
