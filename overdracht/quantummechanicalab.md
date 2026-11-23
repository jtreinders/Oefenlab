# Quantummechanicalab 2.0

Dit lab voor vwo-bovenbouw bevat zes onderdelen met Vrij proberen, Oefenen en Uitleg. Elk onderdeel heeft een ronde van zes vragen met adaptieve hints, een begeleide uitleg en een formele verdieping. Bij wisselen van werkvorm of onderdeel blijven de vrije instellingen, de meting en de lopende oefenronde behouden. Alleen de beste afgeronde score per onderdeel wordt lokaal opgeslagen.

## Bestanden en integratie

- De ingang blijft [natuurkunde/quantummechanicalab.html](../site/natuurkunde/quantummechanicalab.html), zoals in [PR #606](https://github.com/jtreinders/Oefenlab/pull/606). De cataloguskaart staat in `site/onderdelen.js`. De afbeelding is een uitsnede van het werkende experiment.
- [site/natuurkunde/quantummechanicalab/](../site/natuurkunde/quantummechanicalab/) is de bron. Er is geen bouwstap. `app.js` beheert de werkvormen en `lesstof.js` bevat uitleg, vragen en feedback. Iedere simulatie heeft een eigen module. `beeld.js` deelt de assen, legenda's, uitlezing, bediening en afspeelklok. De bestaande `.mjs`-paden verwijzen door naar de `.js`-bronbestanden.
- `model.js`, `barriere.js` en `orbitaalmodel.js` bevatten de natuurkunde en hebben geen DOM nodig. Het lab gebruikt de geteste radiale functies, reële bolfuncties, configuraties en quantumregels uit [Orbitallab](../site/hoger-onderwijs/orbitallab/), toegevoegd in [PR #600](https://github.com/jtreinders/Oefenlab/pull/600). De Orbitallab-bestanden zijn zelf ongewijzigd.
- De animaties en 3D-beelden gebruiken Canvas en gewone browser-API's. De tunnelingberekening loopt als moduleworker en wordt afgebroken wanneer een andere berekening nodig is. Het lab laadt geen externe middelen. De rekenmoduletests staan buiten `site/`.

## Modellen, eenheden en grenzen

| Onderdeel | Analytisch model | Numeriek en visueel |
|---|---|---|
| Dubbelespleet | Fraunhofer-profiel met eindige spleetbreedte `sinc²` en coherente factor `cos²`. De hoekverdeling wordt met dθ/dy geprojecteerd op het vlakke scherm. Ononderscheidbare paden geven amplitudes die interfereren. Bij perfecte padinformatie blijven de afzonderlijke diffractieprofielen over. | De kansdichtheid is geconditioneerd op detectie binnen ±15 mm. Een rooster met 2.400 intervallen benadert de dichtheid en dient voor inverse steekproeftrekking. Het histogram telt alle waarnemingen in 100 vakken en gebruikt dezelfde schaal als de theorie. Alleen de 3.200 recentste stippen worden getekend. y en d staan in mm, λ in nm, L in m. |
| Golfpakket | Analytisch vrij Gaussisch pakket in 1D. Het midden beweegt met p₀/m en de exacte complexe oplossing heeft een tijdsafhankelijke breedte en fase. Δp = ℏ/(2Δx₀) blijft constant. | De grafieken tonen een uitsnede van de hele lijn en bemonsteren Ψ op 641 punten. x in nm, t in fs, Ψ in nm⁻¹ᐟ² en dichtheid in nm⁻¹. Impuls en impulsbreedte worden als p/ℏ en Δp/ℏ in nm⁻¹ getoond. |
| Tunneling | Exacte stationaire doorlaatcoëfficiënt van een verliesvrije rechthoekige barrière met gelijke potentialen voor en na de barrière. De code gebruikt de continue limiet bij E = V₀ en R = 1 − T. | Het pakket volgt Crank–Nicolson met centrale ruimtelijke verschillen, celgemiddelde barrière, dx van 0,015625 tot 0,00390625 nm en dt ≤ min(0,024 fs, 0,048 eV·fs/E). Het rooster wordt fijner bij grotere centrale golfgetallen. Nulrandwaarden bij ±48 nm. De simulatie stopt terwijl de geteste toestanden nog ver van de randen zijn. Het beeld interpoleert tussen 181 opgeslagen dichtheidsprofielen. Kansen links, in en rechts volgen uit integratie over het rooster met gewogen grenscellen en dezelfde tijdinterpolatie. De kansgrafiek toont ±24 nm. E in eV, x in nm en t in fs. De klassieke vergelijking gebruikt één energie en bij gelijkheid met de barrièrehoogte de grens van nul snelheid bij de opstap. |
| Potentiaalput | Exacte genormeerde eigentoestanden van de oneindig diepe 1D-put, met Eₙ = n²h²/(8mL²). Massa in elektronenmassa, lengte in nm en energie in eV. De twee getoonde toestanden hebben ieder hun eigen dichtheid. | Lijnen zijn bemonsterd en de eerste zes niveaus worden getoond. De breedte-as en de gekoppelde energie-as passen zich aan. Binnen de put zijn n−1 knopen en n buiken. |
| Orbitalen | Niet-relativistische waterstofachtige orbitalen met vaste kern en één elektron. Genormeerd radiaal Laguerre-deel maal een reële genormeerde bolfunctie. De reële vormen voor niet-nul mₗ combineren toestanden met +mₗ en −mₗ. | De 3D-projectie tekent 4.800 herhaalbaar getrokken punten per orbitaal. De doorsnede rekent Ψ of |Ψ|² op een raster uit en gebruikt per doorsnede een relatieve kleurschaal. De radiale grafiek is per eenheid a₀ genormeerd en bevat de volumefactor r². Eenheden voor het exacte model zijn a₀, a₀⁻³ᐟ² en a₀⁻³. De radiale knopen worden berekend en knoopoppervlakken worden als lijnen in 3D getoond. |
| Quantumgetallen | n is een positief geheel getal, 0 ≤ l ≤ n−1, −l ≤ mₗ ≤ l, spinprojectie ±½. Voor één elektron en een vaste kern is Eₙ = −Ry·Z²/n². Het model laat fijnstructuur, Lambverschuiving en velden weg. | Voor helium staan drie uit NIST afkomstige energieniveaus in eV ten opzichte van de grondtoestand. De waarden 159855,9745 en 169086,7666 cm⁻¹ komen overeen met 19,82 en 20,96 eV. Deze grafiek heeft een eigen energienulpunt. Het chroomvoorbeeld vergelijkt de opbouwregel met de gemeten grondtoestand. |

De eerste faseorde van het coherente dubbelespleetmodel is `L tan(arcsin(λ/d))`. Het maximum van de combinatie met de diffractie-envelop kan iets verschuiven. Voor kleine hoeken is de afstand tussen faseordes ongeveer λL/d. Het lab toont een waarschuwing buiten het gekozen bereik voor goede directe-verreveldbenadering. Het simuleert geen nabijeveldpropagatie of detectorinteractie.

De put toont stationaire eigentoestanden. De spininstelling heeft in dit model geen invloed op de ruimtelijke vorm. De 3D-kanswolk toont getrokken posities uit één verdeling. Bij draaien verandert alleen de projectie. Stippen uit verschillende dieptes kunnen op het scherm over elkaar vallen.

## Controles herhalen

```bash
python3 tools/controleer.py
node --test bronnen/quantummechanicalab/model.test.mjs bronnen/tests/orbitallab.test.mjs
python3 -m http.server 8766 --bind 127.0.0.1 --directory site
```

Voer in een tweede terminal `python3 bronnen/quantummechanicalab/browser.py` uit met Playwright en een geïnstalleerde browser. Gebruik eventueel `BROWSER=firefox`, `BROWSER=webkit` of `CHROMIUM_PATH=/usr/bin/chromium`. De browsercontrole doorloopt alle werkvormen op 390, 768 en 1280 px, toetst de titel, regelaars, getekende simulatie en docenttekst per module, controleert behoud van voortgang en valideert de benodigde JavaScript-responses. De suite simuleert een verkeerde `.mjs`-MIME en test de terugvalmelding bij een 404 van de hoofdmodule, verkeerde MIME van een import, een startuitzondering en uitgeschakeld JavaScript. Met `KAARTPLAATJE=/tmp/quantum-kaart.png` schrijft Chromium ook een beeld van de uitgevoerde meting.

De rekentests toetsen onder meer het kansbehoud op het rooster, de benadering van de analytische vrije oplossing en het verschil met een onafhankelijk over het impulsspectrum geïntegreerde transmissie. De roosterconvergentie wordt gecontroleerd met gehalveerde ruimtelijke en tijdstappen. De orbitaaltests toetsen zowel de radiale als de ruimtelijke norm en bekende analytische waarden. De eerste foutloze oefenronde, herstel zonder `localStorage`, bediening met toetsenbord en touch en verminderde beweging hebben een gerichte browsercontrole. De browsertest controleert ook de dubbelespleetvoorspelling, tunneling tussen twee tijdbeelden en de notatie van zeer kleine kansen.

## Kwaliteitskeuring 21 november 2026

Uitgangspunt was main op `5e8eb1ee`. De zelfstandige proefversie uit [PR #606](https://github.com/jtreinders/Oefenlab/pull/606) voegt alleen het oorspronkelijke dubbelespleetbestand en de cataloguskaart toe. De gemergde [PR #608](https://github.com/jtreinders/Oefenlab/pull/608) levert dezelfde URL en kaart, alle proefinstellingen, afzonderlijke detecties, de drie opstellingen, de voorspelling en uitleg. De actuele versie gebruikt dezelfde dichtheidsschaal voor theorie en histogram en bevat vijf extra modules. De oude PR bevat geen unieke functie of vakinhoud die voor sluiting moet worden overgenomen.

De vrije propagatie in de barrièreberekening had bij 6 eV, 2 mₑ en een beginbreedte van 0,8 nm een geïntegreerde absolute dichtheidsfout van ongeveer 0,322 aan het einde. Met fijnere rooster- en tijdstappen is dat 0,029. De modeltest vergelijkt dit randgeval met de exacte vrije Gaussische oplossing en controleert kansbehoud en randmassa. De kleinste stationaire tunnelingkansen worden als kleiner dan 0,001% weergegeven. De grafiek, kansen en klassieke vergelijking volgen dezelfde tijdsbasis.

De 31 modeltests voor dit lab en het gedeelde Orbitallab-model slagen. De algemene repositorycontrole slaagt met de bestaande waarschuwing over de pauzeknop van Stereolab. De Playwright-suite slaagt in Chromium op 390, 768 en 1280 px. Een aanvullende doorgang doorliep op elke breedte alle 24 uitlegstappen en 36 instapvragen. De vakinhoud van de vragen, inclusief de getalvarianten, is inhoudelijk gereviewd. Voor toetsing met leerlingen en een fysieke telefoon loopt [issue #609](https://github.com/jtreinders/Oefenlab/issues/609).

## Productie-incident #636 · 21 november 2026

De [live pagina](https://jtreinders.nl/natuurkunde/quantummechanicalab.html) en de 16 bestanden in de toenmalige JavaScript-laadketen (twee Orbitallab-modules en de volledige tunnelingworker inbegrepen) antwoordden met HTTP 200. De bytes kwamen overeen met [publicatiecommit `fa003b87`](https://github.com/jtreinders/Oefenlab/commit/fa003b87aca13a7adf7545953e6a9631b2b9ee59), de SHA256-waarden in het live manifest en de labbestanden op main bij aanvang (`8e88d5d0`). Dat manifest kwam uit de ZIP-route. De laatste twee handmatige [SFTP-runs](https://github.com/jtreinders/Oefenlab/actions/workflows/publiceer-automatisch.yml) waren overgeslagen. De SFTP-uploader neemt alle reguliere bestanden onder `site/` mee en laat het HTTP-MIME-type aan de host over.

De server stuurde `app.mjs` als `application/octet-stream`, ook met een unieke querystring en `Cache-Control: no-cache`. `model.mjs` kreeg `text/plain` en bij `barriere-worker.mjs` ontbrak `Content-Type`. Chromium meldde “Strict MIME type checking is enforced for module scripts”, Firefox “blocked because of a disallowed MIME type” en WebKit met iPhone 13-profiel “is not a valid JavaScript MIME type for module script”. De browser stopte al bij de hoofdmodule. Na selectie van Golfpakket bleef de statische dubbelespleettitel staan en waren er nul canvassen. De lokale Python-server geeft `.mjs` een JavaScript-MIME-type, waardoor de eerdere browsertest deze blokkade miste. Met de exact opgehaalde productie-HTML en modules op die server werkte WebKit, inclusief de tunnelingworker.

De HTML start nu via `app.js`. Alle imports en de moduleworker gebruiken `.js`, dezelfde extensie die op de live host voor de Orbitallab-afhankelijkheden `application/javascript` oplevert. De laadmelding staat in de HTML. De bediening verschijnt pas nadat de hoofdmodule en haar imports geslaagd zijn. Bij een startfout geeft de melding een herlaadadvies en logt de browser de technische fout. De 31 modeltests slaagden. Chromium, Firefox en WebKit slaagden lokaal op 390, 768 en 1280 px voor alle zes modules, de drie werkvormen, de animatieregressies en de vier laadfouten.

### Controle na publicatie

Na handmatige publicatie door JT, controleer de verwachte commit in [versie.json](https://jtreinders.nl/versie.json). Draai daarna vanaf de herstelcommit:

```bash
BROWSER=chromium python3 bronnen/quantummechanicalab/browser.py --productie
BROWSER=webkit python3 bronnen/quantummechanicalab/browser.py --productie
```

De rooktest controleert de werkende interface op de live URL, inclusief alle werkvormen, de tunnelingworker en de JavaScript-MIME-types. Ververs de live pagina daarnaast op een fysieke iPhone in Safari. Kies **Golfpakket en kansdichtheid** en controleer of de titel, regelaars en grafieken overeenkomen. Start en pauzeer de animatie, kies **Quantumtunneling** en wacht tot de berekening klaar is. Leg de iPhone- en Safari-versie en het resultaat vast bij [issue #609](https://github.com/jtreinders/Oefenlab/issues/609).

## Wetenschappelijke bronnen

- OpenStax *University Physics, Volume 3*, [dubbele spleet](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference), [enkelspleetdiffractie](https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction), [potentiaalput](https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box), [tunneling](https://openstax.org/books/university-physics-volume-3/pages/7-6-the-quantum-tunneling-of-particles-through-potential-barriers) en [waterstofatoom](https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom).
- *Gaussian wave packets*, met de exacte oplossing en impulsverdeling. [cond-mat.de](https://www.cond-mat.de/teaching/QM/JSim/wpack.html)
- [NIST CODATA 2022](https://physics.nist.gov/cuu/Constants/) voor ℏ, elektronmassa, energieconversie en de Rydberg-energie. [NIST Atomic Spectra Database](https://physics.nist.gov/PhysRefData/ASD/levels_form.html) en de [energieniveaus van neutraal helium](https://physics.nist.gov/PhysRefData/Handbook/Tables/heliumtable5.htm) voor de experimentele vergelijking.
