# Toetslab · Reactielab voor vmbo-TL 3–4

Fase 2 van [#646](https://github.com/jtreinders/Oefenlab/issues/646).
In het Toetslab staat de bank onder **Scheikunde → Reacties en
reactievergelijkingen**. De bank bevat 100 vaste, afzonderlijk geschreven
vragen met elk één familiesleutel. Leerjaar 3 heeft 67 vragen. Leerjaar 4
behoudt die 67 als herhaling en voegt 33 opgaven toe. De 33 vervolgvragen
vragen vaker om een fout te verklaren, informatie te combineren of grotere
vergelijkingen te verwerken. De optie **alle** geeft dezelfde voorraad als
leerjaar 4.

## Leerdoelen en overlap

Het bestaande Reactielab oefent atomen tellen, coëfficiënten veranderen,
van namen naar formules gaan en de atomen zien hergroeperen. Dit sluit aan
bij NaSk2 NASK2/K/11. Het Toetslab vraagt ook naar het herkennen van
reacties, de rol van aanwezige stoffen, schema's in woorden en het bewijs
waarop een verklaring steunt. Leerdoelen over formules, balans en atomen
linken naar **Oefenen**. De andere leerdoelen linken naar **Uitleg**, waar
het stappenplan en het deeltjesmodel de chemische achtergrond tonen.
De proef- en meetcontexten worden in de vragen zelf uitgelegd.

- **Stoffen en mengsels** toetst al definities, faseveranderingen,
  beginstoffen en eenvoudige schema's (re1–re10). Deze bank voegt
  onder meer reststof, oplosmiddel, een tussenproduct, een meetschema
  en een proces met reactie én filtratie toe.
- **Stoffen en deeltjes** heeft al 14 vragen bij het leerdoel
  kloppend maken (kl1–kl14), met water, ammoniak, aluminiumoxide,
  ethaan en methaan. De nieuwe bank legt het accent op andere
  vergelijkingen, op de kleinste gehele verhouding en op gevallen waarin
  een atoomtelling wel klopt maar de productformule verkeerd is.
- **Massalab** toetst massaverhoudingen, overmaat, rekenstappen en
  massabalansen. Reactielab vraagt bij massa om uitleg over de gemeten
  systeemgrens, dubbel tellen, vervoer tussen vaten en controle van de
  weging. Het berekenen van productmassa's hoort bij Massalab.
- **Verbrandingen** toetst onder meer volledige en onvolledige
  verbranding, brandvoorwaarden, massaverhoudingen en reactiesnelheid.
  Verbrandingsvragen hier oefenen de formule- en coëfficiëntkeuze, zoals
  rekenen met een halve tussenstap bij ethyn. Water, Zouten en Zuren en
  basen leveren gedeelde begrippen. Reactielab gebruikt zulke reacties
  om de omzetting en de notatie te beoordelen.

## Dekking

De RTTI-kolommen per leerdoel geven de volledige TL 4-bank weer.

| Leerdoel | TL 3 | TL 4 | R | T1 | T2 | I |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Reacties herkennen | 8 | 12 | 1 | 2 | 5 | 4 |
| Beginstoffen en reactieproducten aanwijzen | 8 | 12 | 0 | 4 | 5 | 3 |
| Reactieschema's in woorden lezen en schrijven | 8 | 12 | 1 | 4 | 5 | 2 |
| Van stofnamen naar formules | 8 | 12 | 1 | 5 | 5 | 1 |
| Reactievergelijkingen controleren en kloppend maken | 11 | 16 | 0 | 8 | 6 | 2 |
| Atoombehoud in een deeltjesmodel | 8 | 12 | 0 | 5 | 3 | 4 |
| Massabehoud en systeemgrenzen | 8 | 12 | 0 | 1 | 5 | 6 |
| Waarnemingen en verklaringen toetsen | 8 | 12 | 1 | 1 | 5 | 5 |
| **Totaal** | **67** | **100** | **4** | **30** | **39** | **27** |

| Vraagtype | TL 3 | TL 4 |
| --- | ---: | ---: |
| Meerkeuze | 22 | 34 |
| Meervoudig kiezen | 6 | 7 |
| Juist/onjuist | 6 | 8 |
| Koppelen | 7 | 7 |
| Volgorde | 1 | 3 |
| Exacte formule | 3 | 4 |
| Getal | 4 | 6 |
| Open met zelfbeoordeling | 18 | 31 |
| **Totaal** | **67** | **100** |

RTTI voor TL 3 is 4 R, 30 T1, 26 T2 en 7 I. De 33 extra vragen voor
TL 4 bestaan uit 13 T2 en 20 I.

## Beoordeling en controle

Exacte formulevragen gebruiken de bestaande hoofdlettergevoelige controle
met gewone of subscriptcijfers. Getalvragen gebruiken een exacte waarde
zonder eenheid. Vrije verklaringen, schema's in woorden en zelfgeschreven
vergelijkingen krijgen een voorbeeldantwoord en afzonderlijke
eenpuntscriteria voor zelfbeoordeling. De leerling mag stoffen aan dezelfde
kant omwisselen. Waar van toepassing beoordeelt het model de juiste
formules en de kleinste hele verhouding apart. De gewone toetsmotor
gebruikt uitleg, foutfeedback en terugkerende foutsoorten voor gericht
oefenadvies.

```sh
node --test bronnen/toetslab/tests/{reactielab,massalab,selectie}.cjs
python3 bronnen/toetslab/build.py --check
python3 bronnen/toetslab/tests/build-check.py
python3 tools/controleer.py
```

- De zes Reactielab-tests gebruiken een afzonderlijke antwoordsleutel en
  een handmatig opgestelde tabel van atoomsamenstellingen, los van de
  productieparser. Ze controleren reactiezijden, kleinste coëfficiënten,
  onjuiste vergelijkingen, formule-invoer, getalafleiders, deelpunten,
  rubrics, lablinks, directe feedback en gericht vervolgadvies.
- 540 selecties geslaagd over 10, 15 en 25 vragen, drie leerjaarkeuzes en
  drie vraagfilters. Gemengde toetsen bestrijken steeds alle acht
  leerdoelen. In TL 3 zijn precies 25 vragen beschikbaar binnen het
  open-vragenfilter. Bij die combinatie kan de motor alleen de volgorde
  binnen de leerdoelen variëren. De volledige zelf nagekeken toets
  geeft met maximaal juiste antwoorden 100% en een 10.
- De bron en site-uitvoer zijn bytegelijk. De sitecontrole meldt de
  bestaande Stereolab-waarschuwing over de pauzeknop.

De controles zijn in Node en met de bouw- en sitecontrole uitgevoerd.
Bediening op apparaten en toepassing bij leerlingen zijn nog niet apart
beproefd. De bank behandelt gewone stofomzettingen op dit leerpad.
Netto-ionvergelijkingen, halfreacties en een systematische reeks
massaberekeningen vallen buiten deze bank. De volgende banken blijven
onder [#646](https://github.com/jtreinders/Oefenlab/issues/646) staan.
