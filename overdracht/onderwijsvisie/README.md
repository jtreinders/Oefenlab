# Onderwijsvisie — sitebrede implementatie

Datum: 15 november 2026. Vervolg op PR #488 (`feature/onderwijsvisie-motto`).

## Definitieve inhoud

Uitleg wijst je de weg. Leren doe je zelf.

Of de uitleg nu komt van je docent, een video of AI: begrijpen is pas het begin.

Leren lijkt op het maken van een geitenpaadje in je hersenen. De eerste keer is de weg nog moeilijk te vinden. Maar door zelf na te denken, te oefenen, fouten te maken en het opnieuw te proberen, wordt het pad steeds duidelijker.

Hoe vaker je zelf de weg vindt, hoe beter je hem leert kennen.

## Audit en besluit

Uitgangspunt: main `8ea82456fbad0a489ba547a5872269f4986268a4`, PR #488
`7b6adedbac178999dcd95b07f7b65fbf4ca8d057`. De PR was actueel en conflictvrij;
alleen homepage en scheikunde-info hadden een motto. Het automatische zoeken naar
`main h1, header h1` is vervangen: niet elke app heeft deze structuur en sommige
apps maken ook overlaytitels. De oorspronkelijke vraagtekenmaat was kleiner dan
44 px en beide HTML-wijzigingen bevatten een letterlijke `\n`.

Gelezen: AGENTS.md, LABSTIJL.md, ONTWERPSTANDAARD.md, ONTWIKKELAFSPRAKEN.md,
VAKKENPALET-DEFINITIEF-20261109.md, Grammaticalab-overdracht/README,
Bloedsomlooplab-overdracht/BOUWEN, Toetslab-overdracht en relevante bouwscripts.
De recente main-wijzigingen #480/#481, #484 en #485 zijn behouden. Open PR's
van andere agents zijn geïnventariseerd, onder meer #487 (Bloedsomlooplab) en
#486 (Presentatielab); deze implementatie heeft geen inhoudelijke afhankelijkheid
van die PR's. Hun code wordt niet vervangen of meegenomen.

Alle HTML-bestanden onder site/ zijn afzonderlijk beoordeeld: zie
[PAGINAS.md](PAGINAS.md). Dezelfde beslissingen staan machineleesbaar in
[paginas.json](paginas.json). Ook doorverwijzingen en technische pagina's staan
in de inventaris; geen selectie uitsluitend op de homepagecatalogus.

## Centrale component

`site/gedeeld/onderwijsvisie.js` definieert één native custom element:

```html
<h1>De paginatitel</h1><oefenlab-visie></oefenlab-visie>
```

Laad in de head, met het juiste relatieve pad:

```html
<script src="../gedeeld/onderwijsvisie.js" defer></script>
```

Alle zichtbare tekst en opmaak staan uitsluitend in dat gedeelde bestand;
applicaties bevatten alleen het lege plaatsingspunt en de scriptreferentie.
Geen framework, externe verzoeken, opslag, titelzoeker of MutationObserver.
Een custom element initialiseert ook wanneer een app het expliciet gemarkeerde
HTML-fragment opnieuw opbouwt (Practicum elektriciteit).

De shadow root isoleert `details`, `summary` en hun opmaak van bestaande
appselectoren. Er is geen nieuwe algemene CSS in oefenlab.css. Lettertype en
kleur volgen de bestaande pagina; de tekst is 16 px en heeft geen kaart/kader.
Native details/summary verzorgt open/dicht, focus en schermlezerstatus. Het
vraagteken heeft een 44×44 px raakvlak; de summary bevat ook een uitgesproken
beschrijving. Enter/spatie blijven lokaal binnen de component, zonder
preventDefault, zodat de Rekenmachine ze niet als rekeninvoer onderschept.
Er zijn geen documentbrede handlers toegevoegd. In een iframe blijft de
component verborgen: het bovenliggende leerpad toont al het motto.

## Nieuwe apps en bronbeheer

1. Kies de blijvende, zichtbare paginakop, buiten opgaven, overlays en simulaties.
2. Zet het lege element direct achter de afsluitende h1, vóór toelichting/tabs.
3. Groepeer titel en component in dezelfde div als de header een flexrij heeft;
   behoud bestaande ids, navigatie en tabvolgorde. Voorkom dat het motto een
   zelfstandig element tussen de knoppen van die flexrij wordt.
4. Laad het gedeelde script eenmaal. Kopieer geen tekst of component-CSS.
5. Pas bij gegenereerde HTML de bron/template aan en controleer bron/output.
6. Voeg de pagina met reden toe aan paginas.json en PAGINAS.md en draai de tests.

Bronnen/templates bijgewerkt voor taallabs, Toetslab, vlakke figuren, Stoffenlab
(inclusief Meet-, Scheidings-, Deeltjes-, Gas- en Materialenlab), Weerlab, NaSk,
Buffers, Amfolyten, Boerenlab, Ecosysteemlab, Vergelijkingen, Rekenmachine,
Hefbomen, Druk, Verkeerslab en het labsjabloon. Grammaticalab-deellabs blijven
bytegelijk aan de uitvoer van de bestaande builder vanuit index.html. Veel
andere apps onderhouden hun HTML rechtstreeks in site/.

De wijzigingen raken geen opgavenbank, generator, antwoordcontrole,
voortgangssleutel, scoreberekening, canvas, SVG, animatie of appmodule.
Alle bestaande inline scripts en scriptreferenties zijn bovendien vergeleken
met main: gelijk na het weglaten van de nieuwe componentreferentie en het
expliciete HTML-plaatsingspunt in het practicumtemplate.

## Uitzonderingen

Doorverwijzingen tonen geen tussenliggend motto. Privacy, beheer, beeldproeven,
testprotocollen, historische ontwerpstudies en technische resultaatverwerking
krijgen geen component. Ook de vier Reflections-varianten, Straling-animatie en
Schakelingenlab Vrij proberen behouden hun volledige SVG-/canvaswerkruimte:
ze hebben geen HTML-paginatitel of veilige plaats buiten de simulatie. Er is
geen motto in het canvas/SVG of als zwevende overlay geplaatst. De bijbehorende
vak-/uitlegpagina's en de Straling-toegangspagina hebben het motto wel. Dit zijn
bewuste ontwerpuitzonderingen, geen vergeten uitrolpagina's.

Practicum elektriciteit toont het motto in het opdrachtenoverzicht onder de
dynamische titel. Tijdens een opdracht blijft de bestaande simulator intact.
Boerenlab behoudt zijn bestaande welkomstmodal: na Begin/Verder spelen staat
het motto onder de echte paginatitel, niet in de modal.

## Tests en grenzen

Zie [TESTS.md](TESTS.md) voor resultaten en reproduceerbare opdrachten.
Een browser-/ARIA-controle vervangt geen fysieke NVDA/VoiceOver-gebruikerstest.
Publicatie naar de hosting blijft een afzonderlijke handmatige actie; geen
publicatieworkflow, instellingen of secrets gewijzigd.
