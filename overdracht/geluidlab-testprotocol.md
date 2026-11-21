# Geluidlab — testprotocol en overdracht (21 november 2026)

## Huidige status
- App: `site/natuurkunde/geluidlab.html`
- Basisversie gemerged via PR #602; verbeteringen in PR #621.
- Web Audio-toongenerator, schematische golfvisualisatie, 18-proeven-gehoorcheck.
- **Niet-medisch**: geen dB HL, geen diagnose, geen automatisch verhogen van geluidsniveau.
- Geen automatische publicatie; uitsluitend JT geeft publicatieopdracht.

## Uit te voeren praktijktests (niet als uitgevoerd afvinken zonder bewijs)
1. Desktop Chrome/Firefox/Safari: klik Start, hoor een sinus op 440 Hz; Stop moet onmiddellijk uitfaden. Wijzig frequentie tijdens afspelen: toonhoogte verandert zonder nieuwe start. Wijzig volume van 0 naar 25: geen sprongen of hoorbare klik.
2. iPhone Safari en Android Chrome: geluid start pas na gebruikersactie, speelt niet door na tabwisseling, vergrendeling of verlaten pagina. Test na terugkeer opnieuw.
3. Golfvormen: sinus/driehoek/blok/zaagtand verschillen hoorbaar; waarschuwing voor harmonischen bij blok/zaagtand. Controleer dat geluidsvolume bij omschakelen niet plotseling extreem toeneemt.
4. Gehoorcheck: exact 18 proeven, 8 frequenties elk 2 keer plus 2 stille controles, in wisselende volgorde. Antwoordknoppen zijn uitgeschakeld vóór afspelen. Na stoppen mag geen toon of antwoord meer volgen.
5. Resultaat: per frequentie een telling 0/2, 1/2 of 2/2; stille controles apart; geen medisch oordeel. Start opnieuw: vorige resultaten verdwijnen.
6. Toegankelijkheid: toetsenbord, focus, 200% zoom, iPhone smal scherm, screenreaderlabels en `prefers-reduced-motion`.
7. Regressie: `python3 tools/controleer.py` en relevante bestaande browsertests. Controleer het onderdeel op de homepage.

## Bekende grenzen en vervolg
- Oscillogram is een berekende schematische golfvorm, geen gemeten microfoonsignaal.
- Luchtdeeltjesmodel is kwalitatief, geen kwantitatief correcte weergave van verdichtingen/verdunningen.
- De gehoorcheck is niet gekalibreerd; output van hoofdtelefoons en luidsprekers kan frequentie-afhankelijk zijn.
- Werkvorm **Oefenen** en volwaardige LABSTIJL-indeling ontbreken. Plan die als aparte didactische ronde.
- Geen browser-/audiotest claimen zonder een vastgelegd resultaat met browser en apparaat.

## Uitbreiding: microfoon, spectrum en oefenen
8. Microfoon: toestemming weigeren geeft een duidelijke melding; toestaan toont oscillogram en spectrum. Geen verbinding van microfoon naar audio-uitgang. Na uitzetten, tabwissel, achtergrond of paginaverlaten zijn alle mediatracks gestopt. Controleer ook als toestemming traag wordt verleend.
9. FFT: spreek, fluit en klap; controleer of de grafieken reageren. Spectrum 0–5000 Hz is relatief, niet gekalibreerd. Geen claim over exacte frequentie zonder externe referentietoon.
10. Oefenen: zes vraagtypen; juiste antwoorden 5 ms, 2 m, 250 Hz, 680 Hz, 1 ms, 0,5 m. Test fout antwoord, hint, opnieuw, volgende, leeg veld, decimale komma.
11. Controleer het gebruik van de microfoon bij iOS Safari op HTTPS en de bediening bij 200% zoom.
