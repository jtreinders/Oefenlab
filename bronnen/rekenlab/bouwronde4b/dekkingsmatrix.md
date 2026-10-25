# Dekkingsmatrix bouwronde 4B

Vijf vaardigheidsspecifieke tiers; contextwissels tellen niet als nieuwe inhoud. De gesloten dekkingssleutels combineren handeling en structuur, zonder tier of verhaal.

| Vaardigheid | Tier | Descriptor | Varianten | Structuren |
| --- | --- | --- | --- | --- |
| rk.v.005 | 1 | dubbelpaar | beoordelen, verklaren | vaste-verhouding, startkosten, afwijkend-paar |
| rk.v.005 | 2 | andere-aantallen | beoordelen, verklaren | vaste-verhouding, startkosten, afwijkend-paar |
| rk.v.005 | 3 | derde-paar | beoordelen, verklaren | vaste-verhouding, startkosten, afwijkend-paar |
| rk.v.005 | 4 | halve-eenheidsprijs | beoordelen, verklaren | vaste-verhouding, startkosten, afwijkend-paar |
| rk.v.005 | 5 | rationale-eenheidsprijs | beoordelen, verklaren | vaste-verhouding, startkosten, afwijkend-paar |
| rk.v.007 | 1 | eenheidsbreuk | geheel, aanvullen | aantal, geld, maat |
| rk.v.007 | 2 | niet-eenheidsbreuk | geheel, aanvullen | aantal, geld, maat |
| rk.v.007 | 3 | terug-via-een-deel | geheel, aanvullen | aantal, geld, maat |
| rk.v.007 | 4 | gebroken-bekend-deel | geheel, aanvullen | aantal, geld, maat |
| rk.v.007 | 5 | rationaal-geheel | geheel, aanvullen | aantal, geld, maat |
| rk.v.008 | 1 | halve-of-dubbele | eind, factor, vergelijken, fout | verkleinen, vergroten |
| rk.v.008 | 2 | eenvoudige-breukfactor | eind, factor, vergelijken, fout | verkleinen, vergroten |
| rk.v.008 | 3 | niet-eenheidsfactor | eind, factor, vergelijken, fout | verkleinen, vergroten |
| rk.v.008 | 4 | decimale-beginwaarde | eind, factor, vergelijken, fout | verkleinen, vergroten |
| rk.v.008 | 5 | rationale-transformatie | eind, factor, vergelijken, fout | verkleinen, vergroten |

Voor .007 zijn aantallen bij tiers 4–5 alleen expliciet opvraagbare gehele ankers; automatische selectie gebruikt daar geld en maten. Geld blijft in exacte centen uitdrukbaar. Bij maten zijn rationale uitkomsten toegestaan. Iedere variant/structuurcombinatie wordt op alle tiers getest.

`contentKey` bevat handeling en taakrelevante waarden; contextnaam en keuzevolgorde ontbreken. Bij .005 hoort het onderscheid tussen tariefregels bij de inhoud. Bij .007 onderscheidt de sleutel aantallen/geld/maten, omdat hun toelaatbare eenheden verschillen. Bij .008 telt de fysieke eenheid niet als nieuwe transformatie.

Voor latere G2-beoordeling zijn vooral de onafhankelijke denkhandelingen belangrijk: beoordeel/verklaar; geheel/aanvullen; eind/factor/vergelijk/fout. Een tier of alleen andere context is geen extra structuur. G2-beleid wordt in deze ronde niet geregistreerd.

Gesloten sleutels uit de gezamenlijke interface:

```json
{
  "rk.v.005": [
    "beoordelen:vaste-verhouding",
    "beoordelen:startkosten",
    "beoordelen:afwijkend-paar",
    "verklaren:vaste-verhouding",
    "verklaren:startkosten",
    "verklaren:afwijkend-paar"
  ],
  "rk.v.007": [
    "geheel:aantal",
    "geheel:geld",
    "geheel:maat",
    "aanvullen:aantal",
    "aanvullen:geld",
    "aanvullen:maat"
  ],
  "rk.v.008": [
    "eind:verkleinen",
    "eind:vergroten",
    "factor:verkleinen",
    "factor:vergroten",
    "vergelijken:verkleinen",
    "vergelijken:vergroten",
    "fout:verkleinen",
    "fout:vergroten"
  ]
}
```
