# Overdracht: Sterrenzwerm (21 december 2026)

Sterrenzwerm is een eigen HTML5-spel in de stijl van Galaga, gemaakt voor de speelhal in het geheime deel van jtreinders.nl. Het vervangt de ombouw van Deluxe Galaga (Windows-versie van deluxegalaga.com).

## Waarom een eigen spel
- Het origineel (`jet64_dgalaga_windows.exe`, niet in de repository) is een Rust-programma. De graphics zitten erin ingebakken; er zijn geen losse bestanden.
- De graphics zijn © Monroeworld LLC / Edgar M. Vigdal ("used with permission"). Overnemen mag dus niet. **Het .exe-bestand alleen als naslag gebruiken, niet publiceren.**
- Er bestaat een officiële webversie: play.deluxegalaga.com.
- JT koos daarom voor een eigen spel met eigen tekeningen en code. Gebruik geen Namco- of Vigdal-sprites, geluiden of de Galaga-muziek.

## Inhoud van de zip
- `site/speelhal/sterrenzwerm/index.html` is het hele spel: één bestand van ongeveer 63 kB, zonder bouwstap.
- `tests/` (hier, in `bronnen/speelhal/sterrenzwerm/`) bevat Playwright-tests:
  - `run.py`: speelt automatisch en maakt screenshots;
  - `cap.py`: vangstraal en bevrijden;
  - `twee.py`: 2 spelers tot game over, inclusief naam invoeren.

## Afspraken van de site (ingebouwd 21-12-2026)
- Het spel staat in `site/speelhal/sterrenzwerm/` en volgt de speelhalregels uit AGENTS.md §10 (paaseitje): `noindex, nofollow`, geen `oefenlab.css`, geen `terug.js`, geen `data-vak`, geen tegel in `onderdelen.js` en geen logboekbericht.
- Terug naar de hal gaat met de link „← Terug naar de speelhal” in het titelmenu.
- Lettertypen komen uit `../../gedeeld/lettertypen.css`: Share Tech Mono (HUD), Bricolage Grotesque 800 (titel) en Atkinson Hyperlegible (tekst en knoppen). Niets van buiten.
- Het spel laadt `../speelhal.js` en zet een nieuwe topscore ook in de ranglijst van de hal (`speelhal_records_sterrenzwerm`, 3 letters), zodat de kast de hi-score toont. De eigen top 5 blijft in `sterrenzwerm-v1`.
- Bij `prefers-reduced-motion` blijft de roze flits van de schokgolf weg.
- De kast staat in `site/speelhal/index.html`; het kastbeeld `spelbeelden/sterrenzwerm.webp` komt uit het echte spel (uitsnede in `halbeelden/maak-webp.py`).
- Het origineel (Deluxe Galaga, .exe) staat bewust niet in de repository: alleen naslag, niet publiceren.
- Op het startscherm staat: "Geïnspireerd op Galaga (Namco, 1981) en Deluxe Galaga (Edgar M. Vigdal). Eigen tekeningen en code: opnieuw gemaakt door Jan Tiemen Reinders."

## Hoe de code in elkaar zit (één `<script>` in index.html)
- **Speelveld:** 448×576 logische pixels, vaste tijdstap 1/120 s (`update(STEP)`), tekenen via `teken()`. Het canvas wordt scherp geschaald met devicePixelRatio. De HTML-lagen (`#menu`, `#uitleg`, `#scores`, `#naam`) worden over het canvas gelegd door `plaatsLagen()`.
- **Sprites:** halve pixeltekeningen als tekstrijen. `spiegel()` maakt ze symmetrisch, `maakSprite(rijen, kleurwissel)` maakt er een canvas van, met kleuren uit `PAL`.
  - Soorten: `VALK` (speler), `ZOEM_A/B`, `WESP_A/B` en `CMD_A/B` (elk twee vleugelstanden).
  - Varianten: `gevangen` (rood schip) en `cmdGeraakt` (blauw na de eerste treffer).
- **Puntwaarden** (`SOORT`):
  - zoem 50 / 100;
  - wesp 80 / 160;
  - cmd 150 in de formatie. Duikend: 400 alleen, 800 als één escort al neergeschoten is, 1600 als beide escorts al neergeschoten zijn.
- **Paden:** Catmull-Rom (`maakPad`, `padPunt`), genormaliseerd 0..1 en gespiegeld met `N(pts, spiegelX)`.
  - `BINNEN.boven` en `BINNEN.zij` zijn de binnenvliegroutes.
  - `UITDAGING.A`–`UITDAGING.D` zijn de routes voor de uitdagingsronde.
- **Formatie:** `SLOTS` (40 plekken: rij 0 met 4 cmd, rij 1–2 met 8 wespen per rij, rij 3–4 met 10 zoemers per rij). `GOLVEN` = 5 golven van 8. `slotPos(id)` berekent de plek met zwaai (`F.zwaai`) en ademen (`F.adem`).
- **Toestanden van een vijand** (`e.staat`):
  - `pad`: binnenvliegen;
  - `naarSlot`: naar de eigen plek in de formatie;
  - `form`: in de formatie;
  - `duik`, dan `terug` (onder uit beeld, van boven terug naar de plek), of met `naarSlot` (lus terug);
  - `straalDuik`, `straal`, `straalTerug`: de commandant met de vangstraal.
- **Aanvallen:** `aanvalPlanner()` kiest wie duikt.
  - Interval en maximaal aantal duikers groeien met de ronde. Bij 6 of minder vijanden duiken ze vaker.
  - Een commandant duikt met wespen naast hem als escort. Een commandant met een gevangen schip wordt vaker gekozen.
  - Er is altijd hooguit één vangstraal tegelijk, en alleen als de speler geen dubbel schip heeft en er nog geen gevangen schip is.
- **Speler:** `G.speler` (`leeft`, `gevangen`, `ontploft`, `weg`).
  - Limiet: 2 kogels per salvo (snelvuur: 4).
  - Velden: `dubbel`, `schild`, `drie` (resterende tijd), `snel` (resterende tijd), `onkw` (tijd dat de speler onkwetsbaar is).
- **Gevangen schip:** `G.gevangenen` (`vast`, `bevrijd`, `vlucht`, `stuk`, `klaar`).
  - Commandant neergeschoten buiten de formatie: het schip is bevrijd en de speler krijgt een dubbel schip.
  - Commandant neergeschoten in de formatie: het schip vlucht weg.
  - Het gevangen schip zelf geraakt: het schip is weg.
- **Rondes:** `startRonde`, `planGolven`, `spawnUpdate` en `rondeUpdate`. Fases: `intro` → `spel` → `klaar`. Ronde 3, 7, 11 … is een uitdagingsronde: 100 punten per treffer, 10.000 bij alle 40.
- **Schip verloren:** `verliesSchip()` → `wachtUpdate()` wacht tot er niemand meer duikt. Daarna volgt een nieuw schip, de andere speler (`bewaarRest` bewaart per speler `rest` en `gevangenSlot`) of `eindeSpel()`.
- **Capsules (Deluxe):** `maakCapsule` / `pakCapsule`. Gewicht 3:30, S:30, O:22, ★:12, +:6. Kans 9% bij een duikende vijand, 35% bij een commandant.
- **Extra schip:** bij 20.000, 70.000 en daarna elke 70.000.
- **Geluid:** het object `Geluid` (WebAudio, alles wordt opgewekt; eigen openingsmelodie in `begin()`).
- **Opslag:** localStorage `sterrenzwerm-v1` = `{top:[{n,s,r}], deluxe, geluid}`.
- **Invoer:**
  - toetsen: pijltjes/A-D, spatie/Z/Ctrl, P/Esc pauze, M geluid, Enter;
  - pointer (vinger volgen en automatisch vuren);
  - gamepad (as 0, kruisknoppen 14/15, knop 0/1 vuren, 9 start).

## Testen
Start een webserver in de map `site/`:

```
cd site && python3 -m http.server 8765
python3 bronnen/speelhal/sterrenzwerm/tests/run.py "http://localhost:8765/speelhal/sterrenzwerm/index.html?auto&god" uit "5,20,60"
python3 bronnen/speelhal/sterrenzwerm/tests/cap.py
python3 bronnen/speelhal/sterrenzwerm/tests/twee.py
```

- De tests verwachten Chrome op `/usr/bin/google-chrome`. Pas `executable_path` aan als dat anders is.
- URL-opties:
  - `?auto`: autopiloot;
  - `?god`: onkwetsbaar;
  - `?ronde=n`: begin in ronde n;
  - `?spelers=2`: twee spelers (samen met `?auto`).
- `window.SZ.stap(sec)` laat de tijd synchroon doorlopen. `SZ.G` is de speltoestand.
- Start de server in `site/` van deze repository; dan laden `lettertypen.css` en `speelhal.js` gewoon.

Getest op 21 december 2026, steeds zonder JS-fouten:
- rondes 1–10;
- vangen en bevrijden, met dubbel schip als resultaat;
- de uitdagingsronde;
- 2 spelers om de beurt tot game over, met namen in de top 5;
- titelscherm op telefoon (390×780) en pc.

## Bekende punten en takenlijst
1. Nog niet getest op een echte telefoon of tablet: aanraakbediening en geluid na de eerste tik (iOS).
2. Balans: met de autopiloot loopt het spel tot ronde 8–10. Laat JT het zelf spelen en pas de moeilijkheid zo nodig aan in `aanvalPlanner`, `snelheidDuik` en `vijandVuur`.
3. In 2-spelermodus gaan power-up-timers bij een wissel verloren. Dat is bewust zo, want in het origineel bestaan ze niet.
4. Ideeën voor Deluxe:
   - vijanden die zich splitsen of van vorm veranderen in latere rondes;
   - nieuwe aanvalspaden per 4 rondes;
   - een eindbaas;
   - achtergrondmuziek (eigen compositie);
   - meer soorten capsules.
