# Rekenlab 4S · bronpakket A

De voorwaarden komen uit [issue #653](https://github.com/jtreinders/Oefenlab/issues/653).
De actuele uitgangsstand is `a954987e`, met 86 runtimevaardigheden op
generator 2.16.0. De catalogus telt 162 ontwerpdoelen. Daarvan vallen er
43 binnen broncontract, zijn er 23 gedeeltelijk actief, hebben er 25
gedeeltelijke runtimeoverlap, hebben er vijf een bronprototype en
ontbreken er 66. Activering en aanpassing van de dekkingsmatrix komen in
de afzonderlijke productie-integratie.

| Ontwerp en voorkennis | Vorm A, tiers 1 tot en met 5 | Vorm B, tiers 1 tot en met 5 | Beheersingsbewijs en grenzen |
| --- | --- | --- | --- |
| `rk.m.020` Kloktijd · `rk.g.002` | Aflezen van hele uren, halve uren, kwartieren, overige vijfminutenstappen en losse minuten. Vanaf tier 3 worden alle dagdelen gebruikt. | De analoge klok instellen vanaf dezelfde oplopende reeks digitale tijden. Bij een volle omloop schuiven beide wijzers mee. | Aflezen vereist de exacte digitale tijd inclusief dagdeel. Instellen vereist een bediende wijzerstand, ook als die op 12 uitkomt. Teksthulp bij aflezen geeft geholpen bewijs. |
| `rk.m.022` Kalender en dienstregeling · `rk.m.020`, `rk.m.021` | Weekdag lezen, dagen optellen, weekgrens, maandgrens en februari met of zonder schrikkeldag. | Eerste passende rit selecteren, wachttijd berekenen, geen passende rit herkennen, vandaag en morgen onderscheiden, twee tijdgrenzen combineren. | Kalenderbewijs vereist alle gevraagde datumdelen en de weekdag. Ritkeuze en wachttijd hebben eigen velden. Bij geen rit is alleen het ritsignaal van toepassing. |
| `rk.m.013` Oppervlakte · `rk.m.012`, `rk.m.026` | Driehoek met horizontale basis, gedraaide basis, maatkeuze, uitwendige hoogte en halve lengtematen. | Parallellogram met horizontale of gedraaide basis, kiezen en invullen van de loodrechte hoogte, oplopende lengte en halve maten. | Keuze van de hoogtelijn, oppervlakte en vierkante eenheid worden afzonderlijk gecontroleerd. Vanaf tier 3 wordt ook de maat van de gekozen hoogte ingevuld. Ook een goed getal vereist een juiste hoogtelijn. |
| `rk.m.014` Samengestelde oppervlakte · `rk.m.012`, `rk.g.009` | L-vlak verdelen, grotere roosters, spiegeling, omklappen en dezelfde redenering op basis van maten alleen. | Een rechthoek aanvullen, het ontbrekende deel aftrekken en de maten bij dezelfde oplopende figuren lezen. | Ontleden vereist een van beide geldige sneden, de twee bijbehorende deeloppervlakten, het totaal en de eenheid. Aanvullen vereist het geheel en de uitsparing als afzonderlijke antwoorden. Fouten onderscheiden overlap, een gat en waar mogelijk omtrek. |

## Vrijgave

| Vaardigheid | Inhoudelijke bronbeoordeling door de bouwer en toets aan onafhankelijk orakel | Productie |
| --- | --- | --- |
| `rk.m.020` | GO voor bronreview. 00:00, 12:00 en een korte wijzer tussen twee cijfers getoetst. | Integratie en regressies vereist. |
| `rk.m.022` | GO voor bronreview. Alle maanden, daggrenzen, exact vertrek op de grens en een ontbrekende rit getoetst. | Activeer na `rk.m.020`. |
| `rk.m.013` | GO voor bronreview. De oppervlakte volgt uit de getekende punten. De hoogte volgt onafhankelijk uit het inwendig product. | Integratie en regressies vereist. |
| `rk.m.014` | GO voor bronreview. Een onafhankelijk vakjesorakel aanvaardt beide juiste sneden en keurt de afleiders af. | Integreer het meeroplossingencontract. |

De modelproef draait 1.160 opgaven over 40 tier-vormcombinaties, plus gerichte
grensgevallen en ongeldige invoer. De browserproef werkt met publieke
vraaggegevens en controleert antwoorden, SVG, touch, toetsenbord, breedte
en axe op 390 en 1280 px. De productieproef moet daarna ook de eerste
beoordeling, hulp, conceptinvoer, hervatten, historisch bewijs, verse
G3-uitgifte en resultaatcontract 1.0 afdekken.

## Reproduceren

```sh
node --test bronnen/rekenlab/bouwronde4s-a/tests/model.test.mjs
python3 -m http.server 8765 --bind 127.0.0.1
```

Open vervolgens `/bronnen/rekenlab/bouwronde4s-a/`. Draai met Playwright,
Chromium, WebKit en `@axe-core/playwright` beschikbaar
`node --test bronnen/rekenlab/bouwronde4s-a/tests/browser.cjs`.
