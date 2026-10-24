# Weerlab — fase 2: landschap, Uitleg en Vrij proberen (niveau Basis)

Status: **Ter controle**. Branch `weerlab/fase2-landschap`, bovenop fase 1 (PR #127). 24 oktober 2026.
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
| `python3 bronnen/weerlab/tests/run-browser.py` | geslaagd, 20 controlegroepen op 1280 en 390 px ([resultaten](browser-resultaten.json)) |
| `python3 tools/controleer.py` | alles in orde |
| `python3 tools/browsertest.py` | 70 pagina's in orde; alleen de twee bekende breedtewaarschuwingen van Schakelingenlab |

De browsercontrole klikt echt: alle zeven uitlegstappen, onderdelen via landschap en lijst, berg 0 / 1500 / 3000 m (geen regen / regen / sneeuw), wind omdraaien, alle lagen, toetsenbord (pijltjes, Enter, tabbladen), pauzeknop (ook na hertekenen), herladen, geblokkeerde opslag en verminderde beweging. Geen fouten in de console, geen verzoeken naar buiten, geen ontbrekende bestanden, geen horizontaal scrollen.

Schermafbeeldingen in deze map: `uitleg-*.png`, `vrij-3000-*.png`, `vrij-aflandig-*.png`, `vrij-lagen-*.png`.

## Niet getest

- Echte iPhone, Android-tablet en digibord. Graag even zelf kijken.
- Schermlezer.

## Opgevallen en opgelost

- **Pauzeknop verdween.** De gedeelde animatiebediening verbergt zich als er geen animatie loopt. Na Pauzeren tekende het Weerlab bij elke klik nieuwe pijlen, en dan was de knop Afspelen weg. Opgelost in het Weerlab zelf (`houdPauze`); de gedeelde code is niet aangepast. Er is een test bij gekomen.
- **"Even warm dan boven zee"** was fout Nederlands en klopte niet bij wind van land. Nu: "even warm als …" en de vergelijking met de plek waar de lucht vandaan komt.

## Voorstel voor de rest van de site (niet uitgevoerd)

- Het niveaulabel van de tegel is **"Onderbouw"**. Dat label kent `homepage-niveaus.js` nog niet, dus de tegel valt in het filter onder "Zonder ingedeeld niveau". Wil je dat hij bij vmbo én havo/vwo leerjaar 1–2 verschijnt, dan is één regel in `homepage-niveaus.js` nodig. Dat is een gedeeld bestand; ik heb het niet aangepast.
- De gedeelde `animatie-bediening.js` zou zelf nieuwe animaties kunnen pauzeren die na een pauze ontstaan. Dan hoeft geen enkele app dat apart te regelen.

## Volgende stap

Fase 3: de moleculaire zoom (verdamping en condensatie), en de niveauknop met Gevorderd. Pas na jouw akkoord.
