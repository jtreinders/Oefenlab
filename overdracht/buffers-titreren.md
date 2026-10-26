# Bufferpracticum – Titreren

26 oktober 2026. Uitbreiding op main `cdc1f4c35a7747be7821f52646ec9d4b734cedd3`.
Branch `codex/bufferpracticum-titreren`. [PR #217](https://github.com/jtreinders/Oefenlab/pull/217). Niet mergen of publiceren vóór docentbeoordeling.

## Inhoud en afbakening

Nieuwe activiteit vanuit Buffers, zonder startpaginategel. De bestaande drie
werkvormen, oefenroutes, rekenkern en acht bufferparen blijven behouden.
De nieuwe pagina heeft drie beginoplossingen (HCl, azijnzuur, azijnzuur/acetaat),
analytische beginwaarden, een 50 mL-buret, live pH en evenwichtsconcentraties,
start/pauze/reset, twee gekoppelde grafieken, vergelijking en vijf oefentypen.
De weergaveknoppen kiezen practicum, grafieken, deeltjes of alles. Invoer en
volume blijven lokaal bewaard; opslagfouten worden afgevangen.

Geen andere labs, centrale sitebestanden of workflows gewijzigd.
Open PR #213 raakt ook de Buffers-initialisatie: bij latere integratie opnieuw
main ophalen en de oorspronkelijke startdiagnostiek behouden. Geen afhankelijkheid
van zijn diagnostische wijzigingen in de nieuwe chemische functies.

## Hergebruik en nieuwe bestanden

`titratie-apparatuur.mjs` is een zelfstandige extractie van `apparatusSVG`,
`zoomSVG`, `BUR` en `yOf` uit de actuele `site/scheikunde/titreerlab.html`.
Geen afhankelijkheid van Titreerlab-status, globale `$`, indicatoren,
animatiescheduler of oefenlogica. De buretspiegel en meniscus worden door de
nieuwe controller gekoppeld aan het werkelijk toegevoegde volume. De bestaande
Titreerlab-app blijft ongewijzigd. Druppel-/kringanimatie is niet overgenomen.
Nieuwe deeltjes in de erlenmeyer gebruiken berekende HA/A⁻-verhoudingen.

`titratie.mjs`: volume-/moladapter op de bestaande Buffers-evenwichtskern en een
stabiele analytische oplossing voor HCl/NaOH met waterautoprotolyse.
`titratie-app.mjs`: bediening, lokale opslag, grafieken, vergelijking en oefeningen.
`titreren.html`: huisstijl, uitleg, instellingen en toegankelijke bediening.
`titratie.test.mjs` en `titratie-browser.py`: nieuwe controles.

`build.py` bouwt nu ook de nieuwe HTML en maakt consequent .js-runtime-imports.
Dit voorkomt dat opnieuw bouwen de MIME-hotfix uit #212 terugdraait. De bestaande
.mjs-bestanden blijven aanwezig voor bestaande links; broncode blijft .mjs voor
Node. `build.py --check` controleert beide distributies. De oorspronkelijke
runtimebestanden zijn inhoudelijk ongewijzigd, behalve de link op index.html.

## Chemie en grafieken

Ideale oplossingen bij 25 °C; Kw = 10⁻¹⁴. Bestaande BINAS-keuze: pKa = 4,76,
reken-Kz = 10⁻⁴·⁷⁶ = 1,7378 × 10⁻⁵. De apart afgeronde tabel-Kz is 1,7 × 10⁻⁵.
Kz blijft vast; uitsluitend een horizontale pKa-referentie, geen Kz-meetcurve.

Alle hoeveelheden worden omgerekend naar mol en L. NaOH voegt zowel mol OH⁻ als
vloeistofvolume toe. Voor azijnzuur geldt [HA]+[A⁻]=cT en
[H₃O⁺]+[Na⁺]=[A⁻]+[OH⁻]. De bestaande solver zoekt de ladingsbalansnul in log H.
Voor HCl geldt [H₃O⁺]+[Na⁺]=[Cl⁻]+[OH⁻]; de stabiele kwadratische oplossing
voorkomt verlies van precisie bij overmaat base. Lege/verdunde systemen bevatten
altijd waterautoprotolyse. Henderson-Hasselbalch stuurt niet de numerieke curve.

Curvepunten elke 0,25 mL en actuele marker gebruiken dezelfde titrate-functie.
Actuele marker kan tussen de monsterpunten liggen. Asbereik volgt de berekeningen.
Concentratiegrafiek wisselt tussen lineair HA/A⁻ en logaritmisch H₃O⁺/OH⁻.
Alle actuele waarden staan ook als tekst. Equivalentie is n(HA begin)/c(NaOH),
ook als dit buiten 50 mL ligt. Half-equivalentie wordt alleen bij zuiver zwak zuur
benoemd. Voortgang/uitputting zijn expliciet nominaal stoichiometrisch; ook na
uitputting blijft een kleine evenwichtshoeveelheid HA aanwezig.

Vergelijking: hetzelfde totale aantal mol HA+A⁻, beginvolume en NaOH-concentratie.
Zonder buffer wordt het oorspronkelijke acetaat vervangen door azijnzuur.
Begin-pH, verhouding, Na⁺ en titreerbare hoeveelheid zuur verschillen zichtbaar.
De vergelijking is alleen beschikbaar vanuit de bufferbeginoplossing.

## Didactiek en grenzen

Vijf oefentypen met hints en uitleg: pH voorspellen, reactie verklaren, verhouding
berekenen, pH=pKa/bufferzone herkennen en uitputting uitleggen. Numerieke/gesloten
antwoorden krijgen controle; open verklaringen expliciet zelf vergelijken met
het modelantwoord, zonder automatische taalbeoordeling.

Deeltjes: maximaal 60 HA/A⁻-symbolen, ook in de erlenmeyer; relatieve verhouding,
geen echte aantallen. Kleine fracties kunnen door afronding onzichtbaar zijn.
H₃O⁺/OH⁻/Na⁺ en Cl⁻ staan als actuele concentratie; geen misleidende aantalsclaim.
Geen afzonderlijke ionenanimatie. Buret maximaal 50 mL, geen hervullen. Geen
activiteiten, ionsterktecorrectie, temperatuureffecten of reactiesnelheden.
Animatie is uitsluitend een expliciet gestarte meetreeks met pauze; geen
automatisch bewegende decoratie. Geen volledige WCAG-/schermlezeraudit,
geen fysieke apparaten, Firefox/WebKit, leerlingproef of echte titratiemetingen.

## Uitgevoerde controles

Zie `bronnen/buffers/controle/titratie-*` voor uitvoer en drie screenshots.

- `node --test bronnen/buffers/*.test.mjs`: 103/103 testresultaten geslaagd (11 testbestanden, inclusief het oorspronkelijke verdiepingsscript).
- Nieuwe chemie direct uitgevoerd: vier benoemde tests geslaagd, met een
  onafhankelijk pH-bisectie-orakel voor 270 toestanden (drie oplossingen × zes
  concentraties × vijf titrantvolumes × drie beginvolumes), massa-/ladingsbalans,
  Kw, Kz, niet-negatieve eindige concentraties, referentiepunten en grafiekdata.
- Chromium via HTTP: desktop 1280×900, tablet 768×1024, mobiel 390×844;
  starten/pauzeren/resetten, drie oplossingen, ongeldige invoer, gekoppelde
  grafieken, vergelijking, oefeningen, toetsenbord, navigatie en overloop.
  Ook opslag/reload en geblokkeerde localStorage.
- Bestaande Buffers-browserregressie: 25 controlegroepen geslaagd; daarnaast
  vijf zelfstandige eindopgaven-/tegelregressiegroepen geslaagd.
- Repositorycontrole en audit van controleregels geslaagd.
- Bouwcontrole en `git diff --check` geslaagd.

Algemene site-browsertest: **93 pagina's in orde**, uitsluitend de twee in
AGENTS.md bekende horizontale-scrollwaarschuwingen bij Schakelingenlab. Geen
nieuwe fouten. De standaard Playwright-browser ontbrak lokaal; dezelfde
ongewijzigde algemene browsertest is met systeem-Chromium uitgevoerd via een
tijdelijke runpy-wrapper die alleen executable_path toevoegt.

Actuele main opnieuw opgehaald: nog steeds cdc1f4c; PR is conflictvrij. GitHub-CI
volgt na Ready for review; raadpleeg de actuele checks van PR #217. Er is geen
nieuwe workflow toegevoegd of publicatie gestart. De lokale resultaten claimen
geen nog niet afgeronde CI-run.

## Tweede ronde

Docent beoordeelt eerst practicum, chemie en grafieken aan de hand van screenshots
en lokale preview. Aanbevolen: apart ionenvenster met verantwoorde vergroting,
meer oefenvarianten met adaptieve stappen, instelbare druppelsnelheid en
half-equivalentiemarkeringen in de grafiek. Toets kleine grafieklabels op echte
telefoons en voer een schermlezer-/contrastcontrole uit. Fysieke leerlingproef
voor vergelijking en het onderscheid tussen analytisch en evenwicht.

## Integratiehercontrole (26 oktober 2026)
Het conflict met `main` is opgelost met behoud van het bestaande bloedbufferpracticum, de Plesk-compatibele build uit de actuele hoofdbranch en de titratiebestanden. De volledige Node-/browserregressies moeten op deze samengevoegde commit opnieuw daadwerkelijk slagen voor een merge. PR #224 is een afzonderlijke nog lopende opstartreparatie; controleer ook die samenloop vóór publicatie.
