# Controles zonder Chromium

Uitgevoerd op 16 oktober 2026 met Python 3.12.14, Node.js 24.19.0 en jsdom 30.1.2.
De testafhankelijkheden, tijdelijke builds en gegenereerde testbeelden staan
buiten de repository. De twee kaartafbeeldingen zijn de enige nieuwe sitebeelden.

## Herhalen

Vanuit de repositoryroot:

```sh
npm install --prefix /workspace/oefenlab-test-deps --cache /workspace/.npm-cache --no-audit --no-fund jsdom@30.1.2
python3 bronnen/test-overdracht.py --deps /workspace/oefenlab-test-deps
```

De runner stopt bij een mislukte opdracht, maakt de verwachte historische
testpaden tijdelijk na, en test de geïntegreerde site-HTML. Tests en bronnen
worden niet aangepast om te slagen. Installatie van Chromium is niet nodig.

Een enkele app herbouwen en daarna vergelijken:

```sh
python3 bronnen/bouw-overdracht.py boerenlab --uit /tmp/oefenlab-bouw
cmp /tmp/oefenlab-bouw/aardrijkskunde/boerenlab-sahel.html site/aardrijkskunde/boerenlab-sahel.html
```

Ondersteunde namen: `druk`, `hefbomen`, `ecosysteemlab`, `verkeerslab`,
`rekenmachine`, `boerenlab`, `spijsverteringslab`. Eén Boerenlab-build levert twee
pagina’s op. Geen bouwstap op de live server.

## Resultaten

- Repositorycontrole: 66 HTML-bestanden en 31 onderdelen in 7 vakken, geen fouten.
- Syntaxis: alle 84 uitvoerbare inline- en externe JavaScript-scripts onder
  `site/` gecontroleerd met Node. Importmaps en andere datablokken zijn geen
  uitvoerbare scripts en worden niet als JavaScript gecontroleerd.
- Bouwvergelijking: acht pagina’s zijn exact gelijk aan de geïntegreerde site:
  Druk, Hefbomen en katrollen, Ecosysteemlab, Verkeerslab, Rekenmachine,
  beide Boerenlab-spellen en Spijsverteringslab.
- Druk: alle 6 testgroepen geslaagd, inclusief 22 oefenvarianten, rekenen,
  foutinvoer, score, animatieklok, toetsen, verminderde beweging en opslagfouten.
- Hefbomen: alle 9 testgroepen geslaagd, inclusief 28 oefenvarianten,
  armconstructie, momenten, katrollen, score, toetsen, animatieklok en opslag.
- Verkeerslab: alle 13 testgroepen geslaagd. Het historische script print al
  na de eerste negen een tussenstand; ook de vier daaropvolgende groepen zijn
  uitgevoerd en geslaagd. De applicatie zelf is ongewijzigd gebleven.
- Ecosysteemlab: Weide-modeltests en aanvullende modeltests geslaagd, met
  stikstoftransport, extreme instellingen, niet-negatieve voorraden en C/N-balans
  binnen 10^-9. De DOM-test doorloopt alle tien onderzoeken, fout/juiste antwoorden,
  beheerdoelen, gescheiden spelstanden, toetsenbordselectie, herladen van beide
  vergelijkingsproeven en geblokkeerde opslag; geen gemelde scriptfouten.
- Bestaande Bos/Noordzee-scripts (`test.js`, `scen.js`, `stab.js`) uitgevoerd.
  Deze leveren diagnostische scenario-/stabiliteitsuitvoer; zij zijn geen
  zelfstandige suite met assertions en worden niet als extra geslaagde testgroepen
  geteld. Het eenvoudige model voert geen sluitende stoffenboekhouding.
- Boerenlab: beide bestaande simulatiescripts uitgevoerd met de engine naast
  het script in een tijdelijke map. Sahel: 400 spellen per strategie;
  Groningen: 300 per strategie. Deze balanssimulaties leveren diagnostische
  uitkomsten, geen browserbedieningstest of volledige automatische beoordeling.
- Alle 66 HTML-pagina’s via een tijdelijke lokale HTTP-server opgevraagd:
  HTTP 200 en inhoud gelijk aan het bestand op schijf. De bestaande
  repositorycontrole controleert de statische lokale verwijzingen.
- Beide nieuwe kaarten zijn 480 × 240 JPEG en de gerenderde scènes zijn bekeken.
- SHA256-manifest van het verzamelpakket: alle 83 vermeldingen gecontroleerd.

## Grenzen en resterende waarschuwingen

Geen Chromium-browsercontrole, layoutmeting, WebGL-/touch-/schermlezercontrole of
volledige toegankelijkheidsaudit uitgevoerd. jsdom gebruikt canvas- en
animatieklokstubs en bewijst geen visueel correcte weergave. De HTTP-controle
voert geen app-JavaScript uit. De oude Playwright-scripts, renderhulpmiddelen en
eenmalige patchscripts zijn niet als browsercontrole uitgevoerd.

De oorspronkelijke Rekenmachine-build geeft op Python 3.12 een SyntaxWarning
over `\d` in een Python-string. De build slaagt en reproduceert de pagina exact;
de historische bron is hiervoor niet herschreven. Bestaande witruimte aan
regeleinden in aangeleverde bronnen/documenten is bewaard om hun inhoud niet
onnodig te wijzigen; dit is geen applicatiefout.

De door de overdrachten genoemde functionele beperkingen en nog te verifiëren
rechten blijven zichtbaar in hun oorspronkelijke documenten. Deze verwerking
voert de daar voorgestelde toekomstige functies niet uit.
