> **Historisch document — 23 oktober 2026.** Bewaard als oorspronkelijke ontwerpstudie. Actuele afspraken: [ONTWERPSTANDAARD.md](ONTWERPSTANDAARD.md); actuele stand en controles: [ONTWERP-WERKREGISTER.md](ONTWERP-WERKREGISTER.md). Onderstaande open keuzes en uitspraken over mock-ups, ontbrekende cataloguskoppeling en niet-uitgevoerde tests beschrijven een eerdere stand en gelden niet als actuele bevindingen.

# Oefenlab — ontwerpstandaard (voorstel ter beoordeling)
Datum: 23 oktober 2026. Status: proefontwerp; GEEN toestemming voor brede implementatie of merge.

## 1. Principes
Een herkenbare leeromgeving; leerling vindt snel vak, onderwerp en handeling. Behoud licht ontwerp, ruitjespapier, vakkleuren, centrale registratie in onderdelen.js, directe links en accountloos gebruik. Mobiel eerst, toegankelijk, behoud functionaliteit.

## 2. Typografie
Koppen: Bricolage Grotesque 600/800; lopende tekst, knoppen, instructies: lokaal Atkinson Hyperlegible (basis 17px, line-height 1.5). Vergelijk eventueel Atkinson Hyperlegible Next pas nadat echte bestanden beschikbaar zijn. Controleer natuurkunde-, scheikunde- en wiskundeglyphen; formuleweergave niet door lettertypewissel breken. Zie de afzonderlijke typografieproef op branch design/typografie-proefpagina-20261023.

## 3. Homepage: twee varianten testen
A. Behoud bestaande vakknoppen en vak-overzichten, voeg een compacte zoekbalk en optionele filters toe, verkort kaartteksten.
B. Toon een vakkeuzeraster met duidelijke toegang tot Rekenen, Oefentoetsen en Presentaties; daarna doorzoekbare vakinhoud en filters.
Beide varianten behouden URL-fragmenten per vak, bestaande links, vakkleuren, beeldkaarten en responsive gedrag. Beslis afzonderlijk of Rekenen zelfstandig hoofdonderdeel wordt. Niveaus zijn momenteel vrije teksten in onderdelen.js; structureer deze vóór echte filters, zonder inhoudsverlies.

## 4. Labnavigatie
Vaste zichtbare volgorde: Uitleg (boek-icoon) → Oefenen (potlood) → Vrij proberen (proef/experiment-icoon). Vrije toegang tot elk; standaard geopende werkvorm mag per lab verschillen. Maak actieve werkvorm duidelijk met tekst + icoon + rand, niet alleen kleur.
Kleuren: Uitleg blauw (#2766ad; zacht #eaf3ff), Oefenen groen (#18744a; zacht #e7f5ec), Vrij proberen amber (#965516; zacht #fff1dc). Dit zijn werkvormkleuren, geen beoordeling; vakkleur blijft apart.
Boven de inhoud: labtitel, teruglink, korte doelzin (max. circa 1–2 regels) en een toegankelijke uitklapknop 'Hulp' met minstens 44x44 px doel. De uitgebreide hulp legt werkvormen/bediening uit en mag een animatie bevatten. Geen verplicht lange introductie; opdrachtinstructie staat wél direct bij iedere oefening.
In oefenmodus: zichtbare opdracht/voortgang, één primaire actie 'Controleer', secundair 'Hint', 'Opnieuw', 'Volgende'; bewaar of waarschuw bij onbedoeld verlies van invoer bij wisselen.

## 5. Inhoudskaarten en feedback
Uitleg: zachte blauwe achtergrond en kop met icoon. Opdracht: neutrale witte kaart, helder doel en invoer. Feedback: apart blok direct onder invoer, tekst + symbool + volgende stap; goed groen, fout rood, hint warmgeel, informatie neutraal. Let op: groen als werkvormaccent betekent nooit automatisch 'goed antwoord'. Voldoende contrast (WCAG AA), toetsenbordbediening, zichtbare focus, reduced motion.

## 6. Reikwijdte en uitrol
Niet wijzigen: Straling (licentiebeperking) en Reflections. Stoffenlab, Formulelab, Reactielab zijn referenties; geen automatische restyling. Geen wijzigingen aan bestaande labs zonder aparte analyse, scope-akkoord, branch, test, PR en release-akkoord volgens overdracht/ONTWIKKELAFSPRAKEN.md.
Fase 1: ontwerpstandaard + geïsoleerde homepagevarianten + geïsoleerde labdemo. Fase 2: mobiele en desktopcontrole met docent/leerling. Fase 3: pas na goedkeuring gerichte implementatie per lab. Geen automatische merge.

## 7. Open werkpunt — naamgeving en positionering (GEEN BESLUIT)
De site groeit van losse simulaties naar een bredere leeromgeving met Uitleg, Oefenen, Vrij proberen en toetsen. Onderzoek op termijn of 'Oefenlab' als overkoepelende naam blijft passen en of individuele onderdelen consequent 'lab', 'leerpad', 'oefenmodule', 'simulatie' of 'spel' moeten heten. Onderzoek ook de positionering ten opzichte van een bijleswebsite: die term kan de bredere functie (zelfstandig leren, verdiepen en ontdekken) onbedoeld beperken. Beoordeel leerlingbegrip, bestaande herkenbaarheid, vindbaarheid en gevolgen voor bestaande links. **Status: alleen bespreken; geen naamswijzigingen, geen hernoeming van bestanden, geen wijziging van branding of navigatie zonder afzonderlijk akkoord.**
