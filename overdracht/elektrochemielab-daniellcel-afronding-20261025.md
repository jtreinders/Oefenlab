# Daniellcel: grafische herbouw en browseracceptatie

Datum: 25 oktober 2026. Issue #203; vervolg op concept-PR #201.
Basis: `codex/elektrochemielab-integratie-fase7`, commit `3e757b536fb501facf440acdc0bf2d313cc47990`.
Werkbranch: `codex/daniellcel-visueel-afronden`. Doelbranch blijft de integratiebranch.
Geen merge, publicatie of wijziging onder `site/`. Ook andere labs, gedeelde bestanden, workflows en redox-/antwoordkernen zijn ongewijzigd.

## Wijzigingen

- `daniellcel-prototype.html`: nieuwe schaalbare SVG-opstelling met transparante bekerglazen, afzonderlijke vloeistofoppervlakken, glasranden en reflecties, zilvergrijs zink en koperkleurig koper, kabels met aansluitclips, glazen KCl-zoutbrug en digitale meter. De vrijwel kleurloze Zn²⁺-oplossing verschilt duidelijk van de blauwe Cu²⁺-oplossing. Legenda blijft ook op mobiel als HTML leesbaar.
- `daniellcel-design.css`: conceptindeling met zijbalk, grote opstelling links en bediening/halfreacties rechts. Tablet en mobiel stapelen zonder horizontale overloop. Bestaande Oefenlab-CSS en lokale lettertypen worden gelezen, niet gewijzigd; paars uit de bestaande scheikundetokens.
- Reactiekeuzes geven ook direct feedback als de andere keuze nog leeg is. Onjuiste of ontbrekende keuzes en ontbrekende verbindingen verhinderen animatie én spanningsweergave. Een toegankelijke HTML-uitlezing vult de SVG-meter aan.
- Drie afzonderlijke paden voor e⁻, Cl⁻ en K⁺. Behouden afspelen/pauzeren, 0,5×/1×/2× en herstellen. Herstellen tekent nu ook daadwerkelijk de beginposities opnieuw. Deeltjes vervagen vóór het einde en na het begin van hun pad.
- Tabbladen hebben gekoppelde tabpanels, één tabstop en pijltjes/Home/End-bediening. Invoer, oefenvoortgang en rekenwerk blijven bij wisselen behouden. Alle vier werkvormen, negen uitlegstappen, zeven oefenvragen en zelfstandige antwoordcontroles zijn behouden.
- `browser_smoke.py`: echte Chromium-smoke, tablet toegevoegd, juiste repositoryserver voor gedeelde lokale CSS/fonts, systeemchromium als mogelijke fallback. Bestaande fout opgelost: SVG-tekst wordt met `text_content()` gelezen; `inner_text()` is voor HTML-elementen.
- `browser_acceptance.py`: aanvullende browseracceptatie met chemische schakelmogelijkheden, beweging, snelheidsmeting, vervagende padherhaling, toetsenbord, verminderde beweging, geblokkeerde opslag en optionele lokale axe-controle.

## Vergelijking met het conceptontwerp

De gebruiker heeft de conceptafbeelding tijdens deze opdracht opnieuw aangeleverd. De echte browserbeelden zijn visueel bekeken; dit is geen automatische pixelvergelijking.

| Conceptkenmerk | Uitwerking en controle |
| --- | --- |
| Grote centrale proefopstelling, rustige lichte interface en paarse accenten | Overgenomen; zijbalk op desktop, stapeling op tablet/mobiel |
| Glas, metalen platen, kleurloze/blauwe oplossingen en gebogen transparante brug | Opnieuw getekend als SVG met lagen, reflecties, vloeistofellipsen en materiaalgradients |
| Donkere digitale meter met 1,10 V en zichtbare aansluitingen | Overgenomen; aanvullend leesbare HTML-uitvoer op mobiel en voor hulpsoftware |
| Gele elektronen, paarse chloride-ionen, blauwe kaliumionen | Afzonderlijke paden met correcte richtingen en legenda |
| Bediening en reactiekeuzes rechts | Overgenomen op desktop, onder de opstelling op smalle schermen |
| Fotografisch laboratoriumdecor en gasachtig ogende bellen | Geen fotobackground: schaalbare vectorweergave. Geen gasbellen, omdat de Daniellreactie geen gas produceert |

Na de eerste mobiele screenshot is een afgekapt pauzelabel verholpen. De definitieve screenshots tonen de volledige knoptekst. De uitvoering benadert de indeling en materialen van het concept, maar is geen fotografische of pixelgelijke kopie. De review moet dit verschil kunnen beoordelen.

## Chemische controles

Getoetst aan de onafhankelijke redoxkern en de reeds vastgelegde boekdoelen in `elektrochemielab-fase1-2-ontwerp.md`: Chemie Overal, 5e editie, 6 vwo, H18, §18.1, p. 112–117. De volledige boekpagina’s waren niet beschikbaar in deze checkout; er wordt geen nieuwe rechtstreekse boekvergelijking geclaimd.

- Zn(s) → Zn²⁺(aq) + 2 e⁻: oxidatie aan de negatieve anode.
- Cu²⁺(aq) + 2 e⁻ → Cu(s): reductie aan de positieve kathode.
- Totaal: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Atomen en lading behouden.
- Elektronen uitsluitend via de uitwendige kring van Zn naar Cu; de interne meterroute is schematisch en loopt onder het display.
- Cl⁻ via de KCl-brug naar zink om de toenemende positieve lading te compenseren; K⁺ naar koper vanwege de afname van Cu²⁺. Geen elektronen door de zoutbrug.
- Zinkmassa daalt, kopermassa stijgt; [Zn²⁺] stijgt en [Cu²⁺] daalt. Deze trends worden uitgelegd, niet als ongefundeerd tijdsmodel geanimeerd.
- E° = +0,34 − (−0,76) = 1,10 V. Alleen een complete, correct gekozen cel toont deze waarde. Een streep bij een ongeldige opstelling betekent geen geldige modeluitlezing, niet een voorspelde echte spanning van nul.
- Uitklapbare modeltoelichting vermeldt 298 K, standaardactiviteiten, niet-getekende tegenionen en netto transport naast werkelijke willekeurige beweging. De kleur van de modeldeeltjes is geen vloeistofkleur.
- Een echte voltmeter meet vrijwel stroomloos. De modelkring stelt voor het transportonderzoek ook een belasting voor; geen kwantitatieve voorspelling van stroomsterkte, deeltjesaantallen, transportsnelheden of uitputting.

## Daadwerkelijk uitgevoerde tests

| Controle | Resultaat |
| --- | --- |
| `node --test bronnen/elektrochemielab/*.test.mjs` | Alle 6 testbestanden slagen |
| `node --test --test-isolation=none --test-reporter=tap bronnen/elektrochemielab/*.test.mjs` | 36 individuele tests geslaagd, 0 mislukt |
| `python3 tools/controleer.py` | 105 HTML-bestanden gecontroleerd; alles in orde |
| Bestaande `tools/browsertest.py` | 88 productiepagina’s bij 1280 en 390 px in orde; alleen de twee bestaande Schakelingenlab-overloopwaarschuwingen uit AGENTS.md §10 |
| `browser_smoke.py` | Geslaagd bij 1440×1000, 768×1024 en 390×844; begin/werkend, snelheid, pauze, foutkeuze, reset en reduced motion |
| `browser_acceptance.py --axe /tmp/daniell-accessibility/node_modules/axe-core/axe.min.js` | Geslaagd; resultaten als JSON bij de screenshots |
| Reactie-/verbindingstoestanden | Alle 36 combinaties per schermbreedte, totaal 108; alleen de ene correcte combinatie toont de werkende cel |
| Werkvormen en antwoordcontrole | Alle 9 uitlegstappen, alle 7 oefenvragen, onjuist/juist elektronenaantal en onjuiste/juiste spanning; behoud bij tabwissel |
| Echte animatie | Posities veranderen tijdens afspelen, blijven exact gelijk bij pauze en na losmaken |
| Gemeten snelheid | Per 32 ms circa 1,04 / 2,08 / 4,16 SVG-eenheden bij 0,5× / 1× / 2× |
| Padherhaling | 32,5 s gesimuleerde frames; 67 padwissels; bij elke grote positie-overgang waren beide eindpunten vrijwel onzichtbaar |
| Toetsenbord | Native select met Home/pijltjes, Tab, Enter/spatie voor knoppen; pijltjes/Home/End voor tabbladen; zichtbare 3px-focus |
| Axe WCAG 2 A/AA, 2.1 AA, 2.2 AA | 0 gerapporteerde overtredingen op alle drie breedtes in de werkende uitlegweergave |
| Verminderde beweging | Statische deeltjes bij openen, stoppen bij live voorkeurwijziging, reset en terugschakelen gecontroleerd |
| Geblokkeerde localStorage | App en navigatie blijven werken |
| Netwerk/console/lay-out | Geen externe requests, ontbrekende bestanden, JavaScript-fouten of horizontale overloop op de drie breedtes |
| `python3 bronnen/tests/audit-controles.py` | Geslaagd: nieuwe stijluitzondering en onbekend onderwerp worden afgekeurd |
| `git diff --check` | Geen witruimtefouten |

De browsertests draaiden met Python uit `/workspace/.oefenlab-venv/` en `/usr/bin/chromium`. Axe is uitsluitend tijdelijk buiten de repository geïnstalleerd; de app laadt niets van buiten. Geen dependencies of workflows toegevoegd. De bestaande volledige site-browsertest is via een tijdelijke Python-wrapper uitgevoerd die alleen het browserpad `/usr/bin/chromium` doorgaf; het script onder `tools/` is ongewijzigd.

## Screenshots en reproduceerbaarheid

De zes PNG’s zijn opgenomen in deze PR, zodat ze niet van een tijdelijk Actions-artifact afhankelijk zijn. Open de links in de PR/repository en kies **Download raw file** voor het originele beeld. Toegang volgt de bestaande repositoryrechten.

- [Desktop 1440 — beginsituatie](../bronnen/elektrochemielab/screenshots/daniellcel-1440-begin.png)
- [Desktop 1440 — werkende cel, actieve animatie](../bronnen/elektrochemielab/screenshots/daniellcel-1440-werkend.png)
- [Mobiel 390 — beginsituatie](../bronnen/elektrochemielab/screenshots/daniellcel-390-begin.png)
- [Mobiel 390 — werkende cel, actieve animatie](../bronnen/elektrochemielab/screenshots/daniellcel-390-werkend.png)
- [Tablet 768 — beginsituatie](../bronnen/elektrochemielab/screenshots/daniellcel-768-begin.png)
- [Tablet 768 — werkende cel](../bronnen/elektrochemielab/screenshots/daniellcel-768-werkend.png)
- [Machineleesbare acceptatieresultaten](../bronnen/elektrochemielab/screenshots/acceptance-results.json)

Lokaal: serveer de repository met `python3 -m http.server 8000` en open `http://localhost:8000/bronnen/elektrochemielab/daniellcel-prototype.html`. De bronpagina gebruikt relatieve verwijzingen naar bestaande lokale stijlen en fonts onder `site/`; die bestanden zijn niet gewijzigd. De browsertests starten hun eigen lokale server. `CHROMIUM_PATH` kan een eigen browserpad aanwijzen. Zonder systeemchromium gebruikt Playwright zijn geïnstalleerde Chromium.

## Resterende controles en afhankelijkheden

- Echte iPhone/iPad Safari en handmatige screenreadercontrole zijn niet uitgevoerd. Chromium-deviceformaten en axe zijn geen vervanging voor die controles.
- De volledige boekpagina’s zijn niet opnieuw rechtstreeks gelezen; laat de docent de aansluiting op de gebruikte boekeditie bevestigen.
- De vectoruitvoering en visuele vergelijking zijn concreet ter review; de fotorealistische achtergrond uit het concept is niet gereproduceerd.
- Dit rondt de Daniellcel-bronmodule af, niet de volledige integratie/hub of de overige elektrochemiemodules. PR #201 behoudt zijn eigen open kwaliteitswerk.
- Open PR’s bij aanvang én vlak voor oplevering gecontroleerd. Nieuw verschenen #204 wijzigt alleen een overdracht; #205 wijzigt het energiebronnenprototype met eigen test en overdracht. Geen bestandsoverlap. #195/#197/#198/#200 bevatten voorgangers die al in #201 zijn gekopieerd; die niet afzonderlijk mergen. #202 en de overige open PR’s hebben een andere scope. Integratiebranch opnieuw controleren vóór review/merge. Deze PR wordt niet automatisch gemerged.
