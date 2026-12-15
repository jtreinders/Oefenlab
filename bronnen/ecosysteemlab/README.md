# Ecosysteemlab — volledige laatste bronzip

## Integratie in de repository

De actuele bron staat in `bron/`. De oudere losse bestanden direct in deze map
zijn bewaard als historische input; gebruik die niet om de nieuwe siteversie te
vervangen. `build.py` in deze map verwijst nu door naar de actuele bouwroute.
Vanuit de repositoryroot reproduceert
`python3 bronnen/bouw-overdracht.py ecosysteemlab --uit /tmp/oefenlab-bouw`
de geïntegreerde pagina. Zie `overdracht/VERWERKING.md` voor de vergelijking en
`overdracht/CONTROLES.md` voor nieuw uitgevoerde controles. Hieronder staat de
oorspronkelijke bouwdocumentatie van het pakket.

De oorspronkelijke ecosysteemlab-bron_3.zip is hier volledig uitgepakt: bron/ en WIJZIGINGEN.md. Dit is de bijgewerkte bronversie inclusief Weide en sloot van 15 oktober 2026, niet de oorspronkelijke upload vóór de uitbreidingen.

Met Python 3, zonder extra Python-pakketten, vanuit deze map:

```sh
python3 bron/build.py
```

Uitvoer: bron/dist/biologie/ecosysteemlab.html. De gereconstrueerde HTML is bij overdracht byte-identiek bevonden aan ../../site/biologie/ecosysteemlab.html. Geen build op de webserver nodig.

Modeltests, Node.js zonder extra pakketten:

```sh
node bron/test-meadow.cjs
```

Overige oorspronkelijke model-/onderzoeksscripts staan in bron/. Controle/ bevat aanvullende tests en historische uitvoer. Die aanvullende tests hebben relatieve paden uit de oude werkmap (onder meer ecology-meadow/bron), en DOM-tests gebruiken jsdom/canvas-stubs. Maak voor hergebruik bewust de oude mapstructuur na of pas in een nieuwe ontwikkelronde hun paden aan; ze zijn hier niet gewijzigd. node_modules, gegenereerde montagebeelden en tijdelijke werkbestanden zijn geen appbronnen en zijn niet nodig om de HTML te bouwen.

De oorspronkelijke wijzigingenlijst beschrijft tests, wetenschappelijke bronnen en modelgrenzen integraal; de samengevoegde overdracht staat onder ../../overdracht/ecosysteemlab.md.

## Beeldlagen

De landschappen en illustraties in `site/biologie/ecosysteemlab-beeld/` zijn
voor dit spel gegenereerde en gecontroleerde beelden, geen foto's of
waarnemingen. De soorten zijn representatief; aantallen en afmetingen zijn
niet op schaal. Microscopische soorten zijn uitvergroot. De dieren en
planten liggen in losse beeldlagen en de zichtbaarheid volgt de bestaande
biomassa en beheerkeuzes. SVG behoudt de aanklikbare soorten, labels,
focus, voedselwebpijlen, meetwaarden en het stikstoftransport. De oude
illustratie blijft zichtbaar als het nieuwe beeld nog niet geladen is of
niet beschikbaar is.

`node bronnen/ecosysteemlab/bron/test-beelden.cjs` controleert de
beelddekking en de koppeling met de reserve-illustraties. De afbeeldingen
horen bij de bestaande apps; brondata, rekenhart en opgeslagen spel blijven
ongewijzigd.
