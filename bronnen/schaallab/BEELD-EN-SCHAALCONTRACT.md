# Schaallab — beeld- en schaalcontract (concept)

Bijbehorend issue: #622. Prototype: `bronnen/schaallab/prototype.html`.

## Belangrijk onderscheid
- **Schaalgetrouwe scène**: 100 schermpixels vertegenwoordigen `10^zoom` meter. Een object met lengte `L` krijgt `100 * L / 10^zoom` pixels. Geen minimumdiameter toepassen op het *beeld*; kleine objecten verdwijnen onder de resolutiegrens. Wel een apart aanklikbaar label of markering gebruiken.
- **Logaritmische overzichtsnavigatie**: objecten mogen per grootteorde naast elkaar verschijnen, maar hun afstand op deze navigatieas is niet de fysieke afstand tussen objecten. Markeer dit duidelijk. Meng de twee representaties niet ongemerkt.
- **Afstanden**: aarde–maan, planeetbanen enzovoort worden als traject/afstand getoond, niet als een bol met de lengte van de afstand als diameter.
- **Geen harde diameter voor puntdeeltjes**: een elektron of quark heeft geen bekende harde straal. Een proton kan met een karakteristieke ladingsstraal worden beschreven; dat is geen harde bolrand.
- **Kosmische grootheden**: noteer de gebruikte definitie (bijvoorbeeld huidige diameter van het waarneembare heelal), referentiedatum en onzekerheid.

## Definitieve objectgegevens (voorgesteld)
```json
{
  "id": "aarde",
  "naam": "Aarde",
  "type": "object",
  "maat": {"waarde_m": 12742000, "soort": "gemiddelde diameter", "benadering": true},
  "afbeelding": {"pad": "assets/aarde.webp", "alt": "Natuurgetrouwe afbeelding van de aarde", "maker": "", "licentie": "", "bron_url": ""},
  "bron_afmeting": {"titel": "", "url": "", "geraadpleegd": ""},
  "uitleg": "",
  "niveau": ["vmbo", "havo", "vwo"]
}
```

## Beeldproductie
- Beelden bij voorkeur transparant, uitsnede strak rond object, zonder ingebakken tekst, schaduwrand of achtergrond.
- Voor dieren, gebruiksvoorwerpen en gebouwen: natuurgetrouwe zijaanzichten; bij planetoïden en planeten realistische 3D-aanzichten; bij moleculen wetenschappelijk onderbouwde visualisaties.
- Maak geen fictieve fotografische beelden van quarks, orbitalen of kosmische filamenten. Benoem model/artist impression.
- Leg per asset maker, bron, licentie en eventuele bewerkingen vast. Geen beeld van Scale of the Universe 2 overnemen.
- Meerdere beeldresoluties per object voor mobiel/desktop; laad alleen zichtbare objecten, reserveer geheugenbudget en test op Safari.
- Consistente beeldtaal en een steekproef met minstens één object uit elk van de 12 schaalgebieden vóór massaproductie.

## Acceptatie voor vervolg
1. Objecten met verhouding 1:10 tonen ook 1:10 in de schaalgetrouwe scène.
2. Zoomen houdt een gekozen ankerpunt op dezelfde schermpositie.
3. Geen objecten of labels verdwijnen door herhaald renderen of overlappen onbedoeld.
4. Pinch, muiswiel, toetsenbord en schuifbalk werken op mobiele en desktopbrowsers.
5. Alle gebruikte afbeeldingen hebben controleerbare rechten en bronnen.
6. De volledige catalogus kan zonder aanpassing van de zoomengine worden uitgebreid.
