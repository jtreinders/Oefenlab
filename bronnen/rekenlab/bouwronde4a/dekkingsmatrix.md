# Didactische dekkingsmatrix

Tiers zijn voorlopig en vaardigheidsspecifiek, geen leerjaar- of referentieniveau. Elke rij heeft twee varianten.

| Vaardigheid | Tier | Structuur | Varianten |
| --- | --- | --- | --- |
| rk.v.001 | 1 | twee-delen | relatie, referentie |
| rk.v.001 | 2 | deel-geheel | relatie, referentie |
| rk.v.001 | 3 | omgekeerde-volgorde | relatie, referentie |
| rk.v.001 | 4 | derde-deel | relatie, referentie |
| rk.v.001 | 5 | selectief-geheel | relatie, referentie |
| rk.v.002 | 1 | vermenigvuldigen | gelijke, afwijkende |
| rk.v.002 | 2 | delen | gelijke, afwijkende |
| rk.v.002 | 3 | beide-richtingen | gelijke, afwijkende |
| rk.v.002 | 4 | tussenfactor | gelijke, afwijkende |
| rk.v.002 | 5 | decimale-notatie | gelijke, afwijkende |
| rk.v.003 | 1 | direct | vooruit, schaalstap |
| rk.v.003 | 2 | delen | vooruit, schaalstap |
| rk.v.003 | 3 | via-tussenstap | vooruit, schaalstap |
| rk.v.003 | 4 | twee-ontbrekende-waarden | vooruit, schaalstap |
| rk.v.003 | 5 | rationale-factor | vooruit, schaalstap |
| rk.v.004 | 1 | hele-eenheid | direct, omgekeerd |
| rk.v.004 | 2 | decimale-eenheid | direct, omgekeerd |
| rk.v.004 | 3 | niet-veelvoud | direct, omgekeerd |
| rk.v.004 | 4 | deel-eenheid | direct, omgekeerd |
| rk.v.004 | 5 | omgekeerde-grootheid | direct, omgekeerd |

Deel-deel en deel-geheel meten betekenis en referentie; geen berekening van een breukdeel van een hoeveelheid. Gelijkwaardigheid meet vergelijking van relaties. Tabellen meten schalen; eenheidswaarde vraagt expliciet twee waarden. Contextwissels leveren geen nieuwe inhoud of extra dekkingsstructuur.

Gesloten sleutels:

```json
{
  "rk.v.001": [
    "relatie:twee-delen",
    "referentie:twee-delen",
    "relatie:deel-geheel",
    "referentie:deel-geheel",
    "relatie:omgekeerde-volgorde",
    "referentie:omgekeerde-volgorde",
    "relatie:derde-deel",
    "referentie:derde-deel",
    "relatie:selectief-geheel",
    "referentie:selectief-geheel"
  ],
  "rk.v.002": [
    "gelijke:vermenigvuldigen",
    "afwijkende:vermenigvuldigen",
    "gelijke:delen",
    "afwijkende:delen",
    "gelijke:beide-richtingen",
    "afwijkende:beide-richtingen",
    "gelijke:tussenfactor",
    "afwijkende:tussenfactor",
    "gelijke:decimale-notatie",
    "afwijkende:decimale-notatie"
  ],
  "rk.v.003": [
    "vooruit:direct",
    "schaalstap:direct",
    "vooruit:delen",
    "schaalstap:delen",
    "vooruit:via-tussenstap",
    "schaalstap:via-tussenstap",
    "vooruit:twee-ontbrekende-waarden",
    "schaalstap:twee-ontbrekende-waarden",
    "vooruit:rationale-factor",
    "schaalstap:rationale-factor"
  ],
  "rk.v.004": [
    "direct:hele-eenheid",
    "omgekeerd:hele-eenheid",
    "direct:decimale-eenheid",
    "omgekeerd:decimale-eenheid",
    "direct:niet-veelvoud",
    "omgekeerd:niet-veelvoud",
    "direct:deel-eenheid",
    "omgekeerd:deel-eenheid",
    "direct:omgekeerde-grootheid",
    "omgekeerd:omgekeerde-grootheid"
  ]
}
```
