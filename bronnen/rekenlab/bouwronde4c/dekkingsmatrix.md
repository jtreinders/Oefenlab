# Dekkingsmatrix

Alle combinaties zijn expliciet bereikbaar via tier, variant en structure. Zonder structure kiest de gedeelde RNG uit dezelfde structuren. Tiers zijn voorlopige inhoudelijke niveaus, geen leerjaarnorm.

| Doel | Tier | Inhoud | Handelingen | Structuren |
| --- | --- | --- | --- | --- |
| rk.v.009 | 1 | heel-en-half | basis, duiden | verzameling, inhoud |
| rk.v.009 | 2 | honderdveld-en-complement | basis, duiden | verzameling, inhoud |
| rk.v.009 | 3 | concurrerende-bases | basis, duiden | verzameling, inhoud |
| rk.v.009 | 4 | groepen-zonder-veld | basis, duiden | verzameling, inhoud |
| rk.v.009 | 5 | meer-dan-een-geheel | basis, duiden | verzameling, inhoud |
| rk.v.010 | 1 | half-kwart | viertal, aanvullen | deel-geheel, deel-overig |
| rk.v.010 | 2 | tienden-vijfden | viertal, aanvullen | deel-geheel, deel-overig |
| rk.v.010 | 3 | eindige-niet-standaardbreuk | viertal, aanvullen | deel-geheel, deel-overig |
| rk.v.010 | 4 | deel-tegen-overig | viertal, aanvullen | deel-geheel, deel-overig |
| rk.v.010 | 5 | boven-een bij deel-geheel; equivalente echte deel-overig-relatie | viertal, aanvullen | deel-geheel, deel-overig |
| rk.v.011 | 1 | ankerpercentages | rekenen, beoordelen | aantal, geld, maat |
| rk.v.011 | 2 | via-een-procent | rekenen, beoordelen | aantal, geld, maat |
| rk.v.011 | 3 | samengestelde-percentages | rekenen, beoordelen | aantal, geld, maat |
| rk.v.011 | 4 | boven-honderd-en-maten | rekenen, beoordelen | aantal, geld, maat |
| rk.v.011 | 5 | niet-triviaal-met-afleider | rekenen, beoordelen | aantal, geld, maat |
| rk.v.012 | 1 | expliciete-basis | rekenen, beoordelen | aantal, geld, maat |
| rk.v.012 | 2 | concurrerende-voorraad | rekenen, beoordelen | aantal, geld, maat |
| rk.v.012 | 3 | niet-standaard-deel | rekenen, beoordelen | aantal, geld, maat |
| rk.v.012 | 4 | deel-boven-referentie | rekenen, beoordelen | aantal, geld, maat |
| rk.v.012 | 5 | decimalen-en-afleider | rekenen, beoordelen | aantal, geld, maat |
| rk.v.013 | 1 | terug-via-anker | rekenen, beoordelen | aantal, geld, maat |
| rk.v.013 | 2 | terug-via-een-procent | rekenen, beoordelen | aantal, geld, maat |
| rk.v.013 | 3 | geld-en-maten | rekenen, beoordelen | aantal, geld, maat |
| rk.v.013 | 4 | boven-honderd-terug | rekenen, beoordelen | aantal, geld, maat |
| rk.v.013 | 5 | niet-triviaal-met-afleider | rekenen, beoordelen | aantal, geld, maat |

## Bereikbare sleutels

rk.v.009: basis:verzameling, basis:inhoud, duiden:verzameling, duiden:inhoud.

rk.v.010: viertal:deel-geheel, viertal:deel-overig, aanvullen:deel-geheel, aanvullen:deel-overig.

rk.v.011: rekenen:aantal, rekenen:geld, rekenen:maat, beoordelen:aantal, beoordelen:geld, beoordelen:maat.

rk.v.012: rekenen:aantal, rekenen:geld, rekenen:maat, beoordelen:aantal, beoordelen:geld, beoordelen:maat.

rk.v.013: rekenen:aantal, rekenen:geld, rekenen:maat, beoordelen:aantal, beoordelen:geld, beoordelen:maat.

130 tier × variant × structuur-combinaties. .009 gebruikt keuze voor basis en betekenis; .010 keuze voor een viertal en exact aanvullen; .011–.013 exact rekenen en beoordelen van een berekening met basis. Contextwissels veranderen verpakking en eenheidnaam, nooit het rekenantwoord.

Tier 2 introduceert bij rekentaken een concurrerende voorraad; tier 3 gebruikt samengestelde percentages; tier 4 keert de groottevergelijking om (>100%); tier 5 combineert niet-triviale halve procenten en een afleider. Aantal, geld en maat blijven op alle tiers expliciet bereikbaar als vergelijkingsankers.
Integratiecorrectie #246: op tier 5 heeft de deel-overig-route een referentie van 40 eenheden en een deel van 9–15. De deel-geheel-route behoudt referentie 8 en deel 9–15, dus boven één geheel. Een deel-overig-sleutel correspondeert daardoor altijd met twee bestaande positieve groepen in de zichtbare tekst. Zie de [integratiebeoordeling](../../../overdracht/rekenlab-bouwronde4c-integratie/dekking-en-overlap.md).
