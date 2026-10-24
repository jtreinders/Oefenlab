# Weerlab — fase 2: landschap, Uitleg en Vrij proberen (niveau Basis)

Status: **Ter controle**. Branch `weerlab/fase2-landschap`, op de actuele main (`13aaec5`). 24 oktober 2026.
Deze branch bevat ook de rekenkern van fase 1: PR #127 is in de ontwerpbranch gemerged in plaats van in main, en staat dus nog niet op main.
Na een merge staat het Weerlab de volgende ochtend online (nachtpublicatie).

## Wat er is

- **De app** op `site/aardrijkskunde/weerlab/`. Bron in `bronnen/weerlab/`; uitleg per bestand in [BOUWEN.md](../../../bronnen/weerlab/BOUWEN.md).
- **Uitleg:** zeven stappen, van zee tot achter de berg. Bij elke stap wijst een blauwe stippellijn aan waar het over gaat. Op een telefoon zie je alleen de huidige stap.
- **Vrij proberen:** berghoogte (0–3000 m) en wind (van zee of van land). Het landschap, de wolk, de regen, de sneeuw op de top en de woorden onder het beeld komen uit de rekenkern.
- **Onderdelen:** zee, wolk, berg, rivier, bos, grondwater en "achter de berg". Aanklikken in het landschap of in de lijst eronder (die lijst werkt ook op een telefoon en met het toetsenbord).
- **Lagen:** waterstromen, wolken en neerslag, temperatuur en vocht, grondwater.
- **Tegel** bij Aardrijkskunde, nieuw onderwerp **Weer en klimaat**, soort Simulatie. Kaartplaatje uit het eigen landschap.

Bewust nog niet: niveaus Gevorderd en Verdieping, het tabblad Oefenen, de moleculaire zoom, het meetpaneel. Die komen in fase 3 en 4. Zonder niveauknop is er nu geen keuze die niets doet.

## Getest

| Test | Uitkomst |
|---|---|
| `node bronnen/weerlab/tests/model.mjs` | geslaagd, 1241 controles (ongewijzigd sinds fase 1) |
| `python3 bronnen/weerlab/tests/structure.py` | in orde: bron gelijk aan site, niets van buiten, tegel en plaatje 480 × 240 |
| `python3 bronnen/weerlab/tests/run-browser.py` | geslaagd, 20 controlegroepen op 1280 en 390 px, drie keer achter elkaar ([resultaten](browser-resultaten.json)) |
| `python3 tools/controleer.py` | geen fouten in het Weerlab. Wel 2 fouten die al op main staan (`over-oefenlab.html`, `voor-docenten.html` missen `terug.js`); PR #132 lost die op |
| `python3 tools/browsertest.py` | 73 pagina's in orde; alleen de twee bekende breedtewaarschuwingen van Schakelingenlab |

De browsercontrole klikt echt: alle zeven uitlegstappen, onderdelen via landschap en lijst, berg 0 / 1500 / 3000 m (geen regen / regen / sneeuw), wind omdraaien, alle lagen, toetsenbord (pijltjes, Enter, tabbladen), pauzeknop (ook na hertekenen), herladen, geblokkeerde opslag en verminderde beweging. Geen fouten in de console, geen verzoeken naar buiten, geen ontbrekende bestanden, geen horizontaal scrollen.

Schermafbeeldingen in deze map: `uitleg-*.png`, `vrij-3000-*.png`, `vrij-aflandig-*.png`, `vrij-lagen-*.png`.

## Niet getest

- Echte iPhone, Android-tablet en digibord. Graag even zelf kijken.
- Schermlezer.

## Opgevallen en opgelost

- **Pauzeknop verdween.** De gedeelde animatiebediening (`gedeeld/animatie-bediening.js`) zet eerst de pauzeklasse en kijkt daarna welke animaties nog lopen. Die staan dan al stil, dus ze worden niet onthouden en de bediening verbergt zich: Afspelen is weg. Het Weerlab houdt de bediening nu zichtbaar met een lege, pauzeerbare taak. De gedeelde code is niet aangepast. De test pauzeert, tekent opnieuw en speelt weer af; drie keer achter elkaar geslaagd.
- **"Even warm dan boven zee"** was fout Nederlands en klopte niet bij wind van land. Nu: "even warm als …" en de vergelijking met de plek waar de lucht vandaan komt.

## Voorstel voor de rest van de site (niet uitgevoerd)

- Het niveaulabel van de tegel is **"Onderbouw"**. Dat label kent `homepage-niveaus.js` nog niet, dus de tegel valt in het filter onder "Zonder ingedeeld niveau". Wil je dat hij bij vmbo én havo/vwo leerjaar 1–2 verschijnt, dan is één regel in `homepage-niveaus.js` nodig. Dat is een gedeeld bestand; ik heb het niet aangepast.
- In `gedeeld/animatie-bediening.js` staat in `pause()` de regel die de klasse `ol-animatie-pauze` zet vóór de regel die lopende animaties onthoudt. Omdraaien lost het probleem op voor alle apps met CSS-animaties. Gedeeld bestand, dus niet aangepast.
- Het Weerlab staat nog niet in `sitemap.xml`. Volgens het SEO-plan komt een nieuwe app pas in de sitemap als de publicatie bewezen is.

## Volgende stap

Fase 3: de moleculaire zoom (verdamping en condensatie), en de niveauknop met Gevorderd. Pas na jouw akkoord.
