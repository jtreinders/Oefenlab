# Catalogus en ideeënregister · #1290

Registreer één nieuwe tegel **Aardrijkskunde onderzoeken** in een aansluitende PR. Controleer actuele main en andere catalogus-PR’s. De negen proeven hebben deeplinks en delen een werkplaats. Bevolking en Weer en klimaat blijven de catalogusingang voor hun uitgebreide werkstanden.

## Cataloguswijziging

Voeg bij vak Aardrijkskunde het onderwerp `{ id: "landschappen", naam: "Landschappen", icoon: "plant" }` toe in `VAKKEN`. Voeg in `ONDERDELEN` dit record toe:

```js
{
  vak: "aardrijkskunde", onderwerp: "landschappen",
  titel: "Aardrijkskunde onderzoeken",
  schooltype: "beide", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  soort: "Lab",
  tekst: "Onderzoek rivieren, kust, gletsjers, bodem, bevolking, weer, klimaat en grondstoffen.",
  zoektekst: "Verken demografische transitie, migratie en verstedelijking, weersystemen, klimaatverandering, rivieren, kustvorming, gletsjers en ijstijden, bodem en landbouw en grondstoffen en wereldhandel. Verander de omstandigheden en vergelijk de uitkomsten.",
  plaatje: "img/aardrijkskunde-verdieping.jpg",
  bestand: "aardrijkskunde/verdieping/index.html"
}
```

Maak het 480 × 240-kaartbeeld uit het meanderbeeld en voeg de canonical-tag en de bijbehorende regel in `site/sitemap.xml` samen toe. De CBS-werkstand blijft vindbaar via Bevolking, de klimaatzones en waterkringloop via Weer en klimaat. Na registratie genereert `tools/over_onderdeel.py` het blok onder de nieuwe werkplaats.

## Ideeënregister

Behoud I-012 en I-017. Maak onder Aardrijkskunde en wiskunde twaalf regels met status **In ontwikkeling**, een verwijzing naar de inhouds-PR en de onderstaande routes. Als de IDs intussen elders zijn toegekend, gebruik het eerstvolgende aaneengesloten blok.

| Voorstel ID | Werkpakket | Route relatief aan `site/aardrijkskunde/` |
| --- | --- | --- |
| I-031 | Gemeten bevolking · CBS | `bevolkingslab/gemeten.html` |
| I-032 | Demografische transitie | `verdieping/index.html?proef=transitie` |
| I-033 | Migratie en verstedelijking | `verdieping/index.html?proef=migratie` |
| I-034 | Waterkringloop · procesbeeld | `weerlab/index.html?proef=landschap` |
| I-035 | Weersystemen | `verdieping/index.html?proef=weer` |
| I-036 | Klimaatzones en klimaatdiagrammen | `weerlab/wereld.html#regio=amazone` |
| I-037 | Klimaatverandering | `verdieping/index.html?proef=klimaat` |
| I-038 | Rivierenlandschappen | `verdieping/index.html?proef=rivier` |
| I-039 | Kustvorming | `verdieping/index.html?proef=kust` |
| I-040 | Gletsjers en ijstijden | `verdieping/index.html?proef=gletsjer` |
| I-041 | Bodem en landbouw | `verdieping/index.html?proef=bodem` |
| I-042 | Grondstoffen en wereldhandel | `verdieping/index.html?proef=handel` |

Integratie kan aansluiten zodra de inhouds-PR groen is. Bij een squashmerge eerst de integratiediff vernieuwen op actuele main zodat alleen catalogus, sitemap, tegel en register overblijven. Na toegestane publicatie: controleer de live commit in `versie.json`, de nieuwe kaart en de drie hoofdingangen, en doorloop een CBS-vergelijking, een atlasregio en een proef.
