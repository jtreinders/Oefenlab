# A4f — gevoeligheid en interpretatie

Reproduceren: `node bronnen/weerlab/tests/a4f-gevoeligheid.mjs --check`. Geen toeval, netwerk of tijdstempel in de resultaten. De JSON bewaart SHA-256 van de twee kernen, profielen en de gebruikte A4e-bronsamenvatting.

## Proefopzet

521 expliciete proeven × 30 dagen = 15.630 dagstappen. Per profiel: één referentie; afzonderlijk elke instelbare dagparameter behalve capaciteit op kernlimieten en ±25% (afgekapt op geldige grenzen, dubbele waarden verwijderd). Beginbodem 0/75/150 mm en beginsneeuw 0/100/300 mm. Capaciteit 75/150/300 mm met beginbodem maximaal capaciteit: bij Amazone/Canada-zomer wijzigt de laagste capaciteit ook beginwater en is dit dus een **gecombineerde** proef. De ongewijzigde beginvoorraad staat altijd in de uitvoer.

Daarnaast per profiel een volledige 2×2×2×2-matrix van P=0/20, vraag=0/10, doorlatendheid=0/100 en beginbodem=0/150. Rond −2/0/+4 °C worden grens en ±0,001 °C getest met 100 mm beginsneeuw. Canada/Groenland hebben elk per seizoen doorlopende dooi vanaf dag 1/15/30 (−10 naar +5 °C), zonder voorraadreset. Ook onrealistische combinaties staan erin als grenstest, niet als regionaal scenario.

Alle waarden zijn experimentele keuzes, **geen waarschijnlijkheidsverdeling, betrouwbaarheidsband of kalibratie**. ±25% heeft geen empirische onzekerheidsbetekenis. Geen globale Sobol-analyse; de combinatiematrix dekt vier assen. De vaste stress-/bodem-/smeltcoëfficiënten van de dagkern zijn niet instelbaar: hun numerieke gevoeligheid is daarmee niet volledig bepaald. Geen alternatieve kern gemaakt om die beperking te verhullen.

24 afzonderlijke maandproeven gebruiken de bestaande sneeuwjaarkern: NASA-maandnormalen Canada/Groenland, neerslag omgerekend met de bestaande maandlengtes, ddf=0/2/3/6 en temperatuurtoeslag 0/+2/+5 °C. Dit zijn exploraties; niet dezelfde 30-daagse kern en geen klimaatprojectie. Een maandgemiddelde mist positieve dagtemperaturen en kan smelt onderschatten. Twee jaar rondrekenen levert bij blijvende kou geen evenwicht.

## Lokale verschillen ten opzichte van de referentie

Onderstaande waarden zijn ΔET / ΔQ in mm per 30 dagen. De invoerwijzigingen zijn afzonderlijk; andere parameters en beginvoorraden blijven gelijk. Geen vergelijkbare procentuele elasticiteit bij een nulreferentie.

| Profiel | vraag −25% | vraag +25% | doorlatendheid −25% | grondwaterfractie −25% | beginbodem 0 mm |
| --- | --- | --- | --- | --- | --- |
| amazone/standaard | -28.28 / 7.98 | 28.28 / -7.98 | 0.00 / 0.00 | 0.00 / -14.78 | -10.34 / -44.70 |
| sahara/standaard | -0.21 / 0.00 | 0.15 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | -1.47 / 0.00 |
| griekenland/zomer | -4.20 / 0.00 | 2.98 / 0.00 | 0.00 / 0.00 | 0.00 / -2.08 | -19.95 / 0.00 |
| griekenland/winter | -8.06 / 2.27 | 8.06 / -2.27 | 0.00 / 0.00 | 0.00 / -9.01 | -7.26 / -26.25 |
| canada/zomer | -16.16 / 4.56 | 16.16 / -4.56 | 0.00 / 0.59 | 0.00 / -5.41 | -20.96 / -8.78 |
| canada/winter | -0.52 / 0.00 | 0.51 / 0.00 | 0.00 / 0.00 | 0.00 / -2.08 | -2.10 / 0.00 |
| groenland/zomer | 0.00 / 0.00 | 0.00 / 0.00 | 0 / 0 (invoer blijft 0) | 0.00 / 0.00 | 0.00 / 0.00 |
| groenland/winter | 0.00 / 0.00 | 0.00 / 0.00 | 0 / 0 (invoer blijft 0) | 0.00 / 0.00 | 0.00 / 0.00 |

## Bevindingen en leerlinginterpretatie

- Amazone: ±25% vraag geeft ±28,28 mm ET. Doorlatendheid 18,75–100 verandert de referentie niet: aanbod ligt meestal al onder de grens. Dat is lokale ongevoeligheid, geen bewezen parameterjuistheid. Bij nul doorlatendheid stijgt Q circa 184,53 mm. Minder bedekking verlaagt hier ET, maar verandert opgelegde P nooit; geen ontbossingsvoorspelling.
- Sahara: vraag +25% verhoogt ET slechts circa 0,15 mm; aanbod beperkt. Beginbodem 75 in plaats van 2 mm verhoogt ET circa 52,88 mm. Het verhaal hangt dus sterk af van de gekozen beginvoorraad. Nul regenafvoer sluit echte episodische overstromingen niet uit.
- Griekenland: zomer-ET reageert asymmetrisch op vraag (−4,20/+2,98 mm); winter ±8,06 mm. Beginwater en grondwateruitvoer beïnvloeden de seizoensvergelijking. De twee seizoenen zijn verschillende starts, geen doorlopend jaar.
- Canada: de winter houdt 60 mm vloeibare bodem en 20 mm grondwater beschikbaar bij −18 °C. Daardoor ontstaan 2,10 mm ET en 11,98 mm Q. Dit volgt de gespecificeerde kern en is geen aantoonbare rekenbug, maar onvoldoende basis voor winterhydrologie. Verhoogde vraag bij vorst is alleen een grenstest; ontbreken van bevroren bodem wordt niet door een sluitende balans opgelost.
- Groenland: zonder vloeibaar aanbod blijven ET/Q nul bij elke vraag. Dat bewijst niets over echte sublimatie of firnprocessen. De dooiproef stelt warmte expliciet in; ze berekent geen landijsverlies.

De maandkern geeft Canada bij ddf 2/3/6 en onveranderde temperatuur dezelfde jaarlijkse smeltsom (218,28 mm), maar dat betekent niet dat timing en piek identiek zijn: de maandrijen zijn bewaard. Groenland smelt bij de gebruikte maandnormalen ook met +5 °C niet; juli blijft onder nul. De tweede ronde eindigt er met 291,10 mm seizoenssneeuw, waarvan 145,55 mm uit de eerste ronde. Geen evenwicht of ijskapmassabalans.

Externe dag- en reeksbalansen sluiten maximaal circa 6,04×10⁻¹³ mm, onder tolerantie 10⁻⁸. Alle dagvoorraden zijn eindig en niet-negatief. Dit test massaconsistentie en de gekozen proeven; het valideert geen lokale fluxen. De regressies bewaken ook ET-aanbod, smeltvoorraad, determinisme, invoerbehoud, fasecontinuïteit en voorraadoverdracht.
