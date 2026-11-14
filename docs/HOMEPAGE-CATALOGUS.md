# Homepagecatalogus

De startpagina gebruikt de catalogus in
[`site/onderdelen.js`](../site/onderdelen.js). Deze pagina beschrijft de
implementatie; ze dupliceert niet de kaartgegevens.

## Globale gegevens

| Globaal | Inhoud | Belangrijke velden |
|---|---|---|
| `window.SITE` | Algemene kop, ondertitel en voettekst | `titel`, `ondertitel`, `voettekst` |
| `window.VAKKEN` | Vakgroepen, kleur en onderwerpen in de gewenste volgorde | vak: `id`, `naam`, `kleur`, `onderwerpen`; onderwerp: `id`, `naam`, `icoon` |
| `window.ONDERDELEN` | De kaarten die leerlingen kunnen openen | `vak`, `onderwerp`, `titel`, `tekst`, `bestand`, `soort` en optionele niveau-, status-, afbeelding-, slot- en variantvelden |

Niveauwaarden en matchlogica staan afzonderlijk in
[`site/homepage-niveaus.js`](../site/homepage-niveaus.js) als
`window.HOME_NIVEAUS`. De kaartcontracten en aanvullende toegestane waarden
staan met voorbeelden en toelichting boven de bijbehorende gegevens in
`site/onderdelen.js`.

## Laden en afhankelijkheden

`site/index.html` laadt aan het einde van de body, in deze volgorde:

1. `onderdelen.js` stelt `SITE`, `VAKKEN` en `ONDERDELEN` beschikbaar.
2. `homepage-niveaus.js` stelt de niveaukeuzes en match-/label-functies in.
3. `homepage.js` controleert deze gegevens en maakt vakken, kaarten,
   zoekresultaten en filters.

`homepage.js` verwacht arrays voor `VAKKEN` en `ONDERDELEN` en zoekt op
`vak`, `onderwerp`, titel, tekst, soort en varianten. De kaartlink gebruikt
`bestand` of, als dat ontbreekt, de eerste variant. Een opgegeven `plaatje`
wordt als kaartbeeld geladen. Onderwerpen zonder onderdelen worden niet
getoond; een onbekende onderwerp-id valt onder “Overig”.

## Een nieuwe app toevoegen

Volg [`AGENTS.md`](../AGENTS.md#7-taal-en-didactiek) en de instructies boven
`ONDERDELEN` in `site/onderdelen.js`:

1. Plaats de appbestanden op de gekozen, blijvende locatie onder `site/`.
2. Bepaal of de app een canonieke bron in `bronnen/` en een bouwstap heeft;
   gebruik de bestaande README/BOUWEN-instructie.
3. Voeg één passend kaartobject toe aan `window.ONDERDELEN`, met bestaande
   vak- en onderwerp-id's. Gebruik een relatief `bestand`-pad.
4. Voeg zo nodig een 480 × 240-kaartafbeelding toe en verwijs ernaar met
   `plaatje`.
5. Controleer filters, niveaukeuzes, variantlinks en `tools/controleer.py`.

## Wijzigingen die de homepage kunnen breken

- Een ontbrekend, verkeerd gespeld of dubbel `vak`-/`onderwerp`-id kan kaarten
  verplaatsen of onder “Overig” zetten.
- Een onjuist `bestand`-pad of variantpad breekt de navigatie.
- Niet-ondersteunde waarden voor `schooltype` of `bouw` kunnen filters
  onjuist laten werken; volg de waarden in `onderdelen.js` en
  `homepage-niveaus.js`.
- Een onverwachte `soort`, `kwaliteitsstatus`, `slot` of `varianten`-vorm kan
  kaartlabels of zoekresultaten veranderen.
- Een ontbrekende/ongeldige `plaatje`-locatie geeft een ontbrekend beeld.
- De scripts in `index.html` zijn afhankelijk van hun laadvolgorde.

Wijzig bij een nieuwe app de catalogus volgens de bestaande afspraken. Verander
de homepage-implementatie of haar contracten niet als onderdeel van alleen een
appwijziging.

## Bijwerken

Werk deze uitleg alleen bij als de echte datastructuur, laadvolgorde of
filterlogica verandert. De actuele gegevens blijven in `site/onderdelen.js`;
maak hiervan geen tweede handmatig onderhouden appcatalogus.
