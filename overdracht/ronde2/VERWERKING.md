# Tweede vergelijking van overdrachten

16 oktober 2026. Vergeleken met de actuele `origin/main`, commit
`0255686` (merge van PR #5). De eerste overdrachtsronde staat dus al in de
repository. Er is gewerkt op `chatgpt/vergelijk-tweede-overdracht`.

## Nieuwe inhoud in de site

De uitbreiding staat binnen de bestaande reeks `site/wiskunde/vergelijkingen/`:

- **Nieuw: `grafieken.html`** — tabellen invullen, grafieken tekenen en het
  snijpunt aflezen; bij vmbo-T ook berekenen.
- **Nieuw: `inklemmen.html`** — van een verhaal naar een vergelijking, schatten
  met een grafiek en de oplossing vinden door gericht uitproberen.
- **Nieuw: `lijnen.html`** — formules bij grafieken en tabellen; begingetal en
  stijggetal voor KGT, lineaire formules voor vmbo-T en extra richtingscoëfficiënt,
  opstellen en evenwijdigheid voor havo.
- **Bijgewerkt: `index.html`** — niveaukeuze KGT/vmbo-T/havo en tien
  lesonderdelen. De zichtbare lessen en de voortgang passen bij het niveau.
- **Bijgewerkt: lessen 1 t/m 7** — niveauafhankelijke navigatie, wisselende
  letters, verhaalsommen, kommagetallen vanaf vmbo-T en de aanvullende oefen- en
  uitlegonderdelen uit de levering. De oorspronkelijke zeven lessen en hun
  bestandsnamen blijven bestaan.
- **Bijgewerkt: `balansmethode.html`** — de meegeleverde KGT-variant voorkomt
  een negatieve coëfficiënt bij het betreffende minnen-niveau. De bestaande losse
  app en het gebruik in iframes blijven behouden.

De originele twaalf pagina’s zijn eerst exact uit de aangeleverde bronnen
gereproduceerd. De geïntegreerde build voegt daarna lokale gedeelde CSS/fonts,
het wiskunde-vakkenmerk, omschrijvingen en de gedeelde teruglink toe. Donkere
mediastijlen en ingebakken kopieën van het lettertype worden verwijderd, volgens
de huidige repositoryafspraken. Het ruitjespapier en de lesindeling blijven
behouden. De eigen overzichtslink heet nu `Vergelijkingen: overzicht`, zodat die
te onderscheiden is van de gedeelde link `Alle onderdelen`.

De bestaande kaart `Vergelijkingen oplossen` opent de bijgewerkte reeks. Alleen
de beschrijving van deze kaart in `site/onderdelen.js` is bijgewerkt: tien
onderdelen en niveaukeuze in plaats van de oude beschrijving van zeven lessen.
Dit maakt de nieuw ingebouwde inhoud vindbaar zonder een dubbele kaart of losse
kopieën van de drie nieuwe lessen. De overige kaarten blijven ongewijzigd.

## Besluit per pakket

| Pakket | Vergelijking en verwerking |
| --- | --- |
| Krachten | De zip is byte-identiek aan de eerdere upload. De actuelere, al geïntegreerde krachtenapps blijven behouden. |
| Ecosysteemlab | Dit is de oudere v1 van 14 oktober. De actuele repository bevat de uitbreiding Weide en sloot met tien onderzoeken. Die is behouden, inclusief de actuele bouwroute. De historische overdracht is apart opgeslagen onder `historisch/ecosysteemlab-v1.md`. De oudere bouwuitvoer en Gemini-voorwerkprompt zijn niet aan de site of actuele bron toegevoegd. |
| Oefenlab | De zip is byte-identiek aan de eerder verwerkte upload. Druk, Hefbomen en katrollen, de uitgebreide Ecosysteemlab-versie en de gewijzigde krachtenapps staan al in `main`. Er zijn geen oudere README’s of integratienotities teruggezet. |
| Toetslab | De pagina en alle vijf bank-/documentatiebestanden zijn byte-identiek aan de site. Bouwbronnen en overdracht toegevoegd; geen dubbele toetsen of banken. |
| Stoffenlab | Stoffenlab, Scheidingslab, Meetlab, Deeltjeslab, Gaslab, Materialenlab en het kaartbeeld zijn byte-identiek aan de site. Bouwbronnen en overdracht toegevoegd; geen wijziging aan deze leerlingpagina’s. |
| Schakelingenlab | Lab, practicum en levels staan al onder `site/natuurkunde/schakelingenlab/`. Na weglaten van de bestaande gedeelde teruglink zijn beide HTML-pagina’s exact gelijk aan de levering; het levelsbestand is al identiek. De oude vlakke paden worden niet over de huidige doorverwijspagina geplaatst. Bronnen en overdracht toegevoegd. De PhET-referentie blijft uitsluitend onder `bronnen/`, buiten de website. |
| Vergelijkingen en Vlakke figuren | De nieuwe vergelijkingenlessen en de uitbreidingen zijn geïntegreerd. Alle acht Vlakke-figurenpagina’s zijn al byte-identiek: alleen hun bronnen en overdracht zijn toegevoegd. |

De aangeleverde documenten zijn historische context. Daar genoemde oude
instructies, toekomstige functies en voorstellen zijn niet als nieuwe opdrachten
uitgevoerd. Hun testclaims zijn onderscheiden van de controles in deze ronde.

## Bronnen en controles

Nieuwe bronmappen: `bronnen/vergelijkingen/`, `vlakke-figuren/`, `toetslab/`,
`stoffenlab/` en `schakelingenlab/`. Bouwpaden voor Vergelijkingen, Vlakke figuren
en Stoffenlab zijn draagbaar gemaakt; de betreffende leesmij’s zijn bijgewerkt.
Historische browsertests zijn bewaard. Een nieuwe DOM-controle voor Vergelijkingen
staat in `bronnen/vergelijkingen/tests/zonder-browser.cjs`.

Alle 271 aangeleverde bestanden staan met oorspronkelijke hash en
verwerkingsbesluit in `bestanden.json`; `BESTANDEN.md` geeft het leesbare overzicht.
De in deze ronde toegevoegde helpers en gewijzigde bouwdocumentatie zijn
integratiewerk en hebben daardoor bewust andere inhoud dan het uploadbestand.

Geslaagde controles:

- Repositorycontrole: **69 HTML-bestanden, 31 onderdelen, geen fouten**.
- JavaScript-syntaxis: **87 uitvoerbare scripts onder `site/`** gecontroleerd.
- Vergelijkingen: **888 opgaven**, **100 niveau-/lesonderdelen** en **26
  iframe-koppelingen** in jsdom gecontroleerd. Ook niveaukeuze, navigatie,
  Vrij proberen/Uitleg, lege invoer, opgeslagen voortgang en werken zonder
  localStorage zijn gecontroleerd.
- Bouwcontrole: twaalf geïntegreerde Vergelijkingenpagina’s, acht bestaande
  Vlakke-figurenpagina’s, zes labs en zes Toetslabbestanden exact gereproduceerd.
  De drie Schakelingenlabbestanden zijn eveneens gecontroleerd, met behoud van de
  twee bestaande teruglinks als afzonderlijke site-integratie.
- Alle **69 HTML-pagina’s via HTTP** opgevraagd: status 200 en inhoud gelijk aan
  de bestanden. Python-bronnen zijn op syntaxis gecontroleerd.

Herhalen vanuit de repositoryroot (jsdom 30.1.2 buiten de checkout installeren):

```sh
PYTHONDONTWRITEBYTECODE=1 python3 bronnen/vergelijkingen/build2.py /tmp/vergelijkingen-bouw
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/zonder-browser.cjs
python3 tools/controleer.py
```

Chromium blijft op verzoek buiten deze ronde. jsdom simuleert geometrie en de
animatieklok en bewijst geen correcte layout, touchbediening, WebGL of
schermlezeruitvoer. De HTTP-controle voert geen appcode uit. De historische
Playwright-scripts zijn niet als nieuw geslaagde browsertests opgevoerd.
`git diff --check` meldt nog witruimte aan regeleinden en lege eindregels in
ongewijzigd overgenomen historische bronnen/tests; de gewijzigde sitebestanden
en nieuwe integratiecode geven die meldingen niet. De oorspronkelijke
Rekenmachine-bron uit de vorige ronde geeft bij Python-syntaxiscontrole nog de
bekende niet-blokkerende waarschuwing over `\d`.

## Hefbomen en katrollen: repository versus live website

Dit onderdeel is eerder verwerkt en staat sinds PR #5 in `main`:
`site/natuurkunde/hefbomen-katrollen.html`. `site/onderdelen.js` bevat de kaart
onder **Natuurkunde → Krachten**, met `img/hefbomen-katrollen.jpg`. Het hoeft dus
niet opnieuw te worden ingebouwd en is in deze ronde niet gewijzigd.

Er is vanuit deze chat niets naar de live website gepubliceerd. De liveversie
kon niet worden gecontroleerd: netwerktoegang naar jtreinders.nl geeft vanuit
deze omgeving HTTP 403. Een ontbrekende kaart op de live website betekent dus
niet dat het bestand nog in de repository ontbreekt.

Algemene startpagina, gedeelde bestanden, tools, doorverwijspagina’s, Straling en
de live publicatieconfiguratie blijven ongewijzigd.
