> Actuele herstelronde: zie [herstel-overdracht.md](herstel-overdracht.md) en [acceptatie.md](acceptatie.md). .001/.010 zijn als bron hersteld maar blijven buiten activering. De integratieselectie blijft acht IDs; productie blijft 52/2.7.0. Oudere bevindingen hieronder beschrijven de eerdere bronhead.

> Actuele acceptatieronde 28 oktober: lees [acceptatie.md](acceptatie.md) voor de definitieve selectie (acht GO, .001/.010 NO-GO), [voorstel-rk-m-002.md](voorstel-rk-m-002.md) voor open schatten en [integratievoorstel.md](integratievoorstel.md) voor de voorwaardelijke vervolgstap. Productiebasis: 52 actief, 2.7.0. Oudere tellingen en voorlopige adviezen hieronder zijn historisch. Vrijgavestatus en werkelijk uitgevoerde tests staan in acceptatie-overdracht.md.

> Actuele aanvulling 28 oktober: .001 heeft nu ook instrumentkeuze en conceptuele tieropbouw. .002 gebruikt referentiekeuze en situatieschattingen; open zelfstandig schatten blijft NO-GO. Er zijn 375 voorbeeldcellen. Zie de herbeoordeling in kritische-review.md en hercontrole-20261028.txt. Oudere aantallen en adviezen hieronder beschrijven de oorspronkelijke ronde.

# Testverslag 4E — werkelijke lokale uitvoer

Datum 28 oktober 2026. Basis-main e4c6416e058fae0b54fc7db55e71974ebadfdbe3.
Node v24.19.0, Python 3.12.14. Alleen de nieuwe bronmap gewijzigd.
Ruwe uitvoer staat in de genoemde bestanden; geen succesvolle CI verondersteld.

| Controle | Werkelijke omvang | Resultaat / bewijs |
|---|---|---|
| Zelfstandige 4E-suite | 7 tests; 625 seeds × 360 cellen = 225.000 opgaven | 7/7, testresultaten.txt |
| Exact numeriek | 115.625 getalvragen | Alle onafhankelijk uit zichtbare tekst berekend |
| Keuzes | 109.375 keuzevragen, 218.750 foute opties | Uniek juist label bepaald, alle afleiders afgewezen |
| Foutpatronen | 925.000 controles | Onder meer factor 10/60/1000, inverse, foutieve som, onjuiste waarde |
| Gelijkwaardige notaties | 340.833 controles binnen massamatrix | Onverkorte breuken, exacte decimalen met komma/punt |
| Eenheden | 668.932 verkeerde suffixen plus juiste suffix op elk getalveld | Afgewezen in vaste veldvorm; geen automatische omrekening |
| Reproduceerbaarheid/context | 1.440 contextwissels en evenveel hergeneraties | Zelfde antwoord en inhoudssleutel; 4 seeds per cel |
| Automatische bereikbaarheid | 2.048 seeds × 11 IDs × 5 tiers = 112.640 extra generatiecontroles | Alle verplichte variant/inhoudsroutes per tier bereikt |
| Extra ankers en aanvallen | SI/liter/ha/tijd/snelheid/tarief; beschadigd antwoord; verkeerd eenheidslabel; gemengde breuk/duizendgroepering/afkappen | Onderdeel van 7 tests, geen beperking tot eigen generatorantwoord |
| Docentvoorbeelden | 360 vaste parametersets, alle cellen | Onafhankelijk nagerekend door voorbeelden.mjs |
| Bestaande Rekenlab-modelsuite | 255 tests | 255/255, regressieresultaten.txt |
| Bestaande 4B/4C/4D-bronsuites | 355 tests; 200.000 + 260.000 + 220.000 opgaven | 355/355, bronregressies-resultaten.txt |
| Bestaande Rekenhuis-modelsuite | 82 tests | 82/82, rekenhuis-resultaten.txt |
| Repositorycontrole | 114 HTML-bestanden, 45 onderdelen | Alles in orde, controle-resultaten.txt |
| Statische bouwcontroles | 50 browsermodules en 32 bron-/distributiebestanden | Beide --check in orde; niets herbouwd |
| Bestaande browser.cjs | 407 combinaties plus 60 aanvullende 1B-gevallen | Geslaagd in Chromium, browser-resultaten.txt |

De complete mobiele Chromium-keten wordt afzonderlijk verantwoord in
browser-mobiel-resultaten.txt en de eindcontrole hieronder. De eerste poging
slaagde voor Rekenlab op alle vier breedtes, maar stopte bij de ingesloten
Rekenhuis-navigatietest: die zocht een niet geïnstalleerde standaard Chromium
in plaats van het systeemexemplaar. Zie browser-mobiel-eerste-poging.txt.
De herhaling geeft beide suites expliciet /usr/bin/chromium via hun bestaande
omgevingsopties; geen testcode aangepast of assertion overgeslagen. Alleen
Chromium wordt uitgevoerd (REKENLAB_ENGINE=chromium, NAV_CHROMIUM_ONLY=1).
WebKit is niet geïnstalleerd en is hier niet getest.

## Wat telt als een opgave

225.000 is het aantal onafhankelijke seedcontroles, niet het aantal unieke
zichtbare vragen. Dezelfde prompt kan bij andere seeds opnieuw voorkomen.
De werkelijke diversiteit binnen de massamatrix staat hieronder. De inhoudssleutel
normaliseert contextnamen en gebruikt geen tiernummer; een andere context telt
niet als extra denkhandeling.

| ID | Unieke zichtbare prompts | Unieke genormaliseerde inhoudssleutels |
|---|---:|---:|
| rk.m.001 | 90 | 30 |
| rk.m.002 | 192 | 192 |
| rk.m.003 | 6920 | 6920 |
| rk.m.004 | 6714 | 6714 |
| rk.m.005 | 6920 | 6920 |
| rk.m.006 | 6920 | 6920 |
| rk.m.007 | 6920 | 6920 |
| rk.m.010 | 1242 | 1242 |
| rk.m.021 | 7320 | 7320 |
| rk.v.024 | 1665 | 999 |
| rk.v.025 | 11763 | 11763 |

Een genormaliseerde inhoudssleutel is nog geen psychometrisch uniek item:
getalwissels binnen één taakstructuur toetsen dezelfde denkhandeling. Vooral
.001 en .002 hebben beperkte repertoirebreedte; grote seedaantallen maskeren
dat niet. De automatische bereikbaarheid en docentvoorbeelden zijn apart van
de 225.000 controles geteld, niet bij dat getal opgeteld.

## Onafhankelijkheid en beperkingen

Het orakel heeft geen imports. Het parseert uitsluitend openbare tekst en
keuzelabels; antwoorden worden met eigen BigInt-breuken berekend. Oppervlakte en
kubieke factoren worden afgeleid uit onafhankelijke lineaire SI-relaties.
Handankers toetsen de orakelregels zelf. Een aangepaste foutieve privé-uitkomst
wordt niet als waarheid overgenomen. Bij tekstwijzigingen moet de parser bewust
mee worden beoordeeld; dit is geen universele natuurlijke-taalchecker.

.001 heeft een onafhankelijke object/eenheidstabel als inhoudsanker; dat bewijst
geen algemene didactische geldigheid van die objectkeuze. .002 controleert het
gegeven schatmodel, geen echte meting. .010 controleert opgegeven afrondregels,
geen fysieke onzekerheidsverdeling. De drie punten blijven inhoudelijke review.

Foute eenheden worden voor getalvragen getoetst als invoer buiten de vaste
veldvorm. Een getalveld kan geen vrij gekozen eenheid indienen; de UI moet de
vaste eenheid later zichtbaar maken. De aparte labelchecker wijst dezelfde
getalwaarde in een verkeerde dimensie af. Geen vrije-eenhedenparser geclaimd.

## Regressiebetekenis

De bestaande suites controleren oude generatorversies/fixtures en opgeslagen
sessies, G1-voorkennisroutes, G2-inhoudsdekking, G3-herhaling, zelfstandige eerste
antwoorden, hints, verbeteringen, resultaatcontract 1.0, herstel en beloningen.
Onder meer de bestaande 4B-compatibiliteitstest vergelijkt 247.500 volledige
historische 2.4.0-vragen en 40 opgeslagen sessies. Dat is bestaand testbewijs,
geen nieuwe historische dataset voor 4E. Er is geen wijziging aan site/.

Nieuwe 4E-browser-/worker-/sessieroutes bestaan nog niet. Daarvoor geen
browseracceptatie, opgeslagen voortgang, adaptief bewijs of Rekenhuis-beloning
geclaimd. Deze vragen zijn alleen zelfstandig getest. De huidige productieapp
is via de bestaande browserproeven gecontroleerd. Geen leerlingproef, formele
1F/2F-normering of onafhankelijke menselijke docentreview uitgevoerd.

GitHub Actions: voor deze concept-PR geen geslaagde CI geclaimd. #246 meldt een
billingblokkade; dat is geen eigen uitgevoerde CI voor 4E. Geen workflow,
billinginstelling, hosting, secret of beveiligingsinstelling gewijzigd.

## Eindcontrole browser en scope

De mobiele Chromium-keten is volledig geslaagd (exit 0): MIME-regressie,
375/390/430/1280 px met tien antwoorden/hervatten/export, de ingesloten
Rekenhuis-navigatieproef (negen breedtes, 25 bestemmingscombinaties, vijf
opslagmodi, veilige vertrekkeuze/aankoop/ontvangst) en 80 4B-browsergevallen
(20 per breedte). WebKit is expliciet niet uitgevoerd. Dit betreft uitsluitend
de bestaande app; er is geen nieuwe 4E-interface gemaakt of bediend.

Actieve registry na alle bronimports: 42 IDs, productieversie 2.5.0, geen van
de elf kandidaat-IDs actief, rk.v.008 niet actief. Definitieve diff en nieuwe
bestanden vallen uitsluitend binnen bronnen/rekenlab/bouwronde4e. Opnieuw
opgehaalde main blijft e4c6416; #246/#261 en overige open PR-heads zijn opnieuw
gecontroleerd en onveranderd. Geen branchupdate nodig.
