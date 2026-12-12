# Fietstechnieklab

Cluster M van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [Leerlingingang](../site/techniek/fietstechnieklab/).

Kies een proef en onderzoek de techniek in **Vrij proberen**. **Uitleg** heeft drie bedienbare voorbeelden per proef. **Oefenen** heeft voor vmbo, mbo en hbo elk een ronde van zes vragen, feedback en adaptieve hulp. Vijf vragen in één keer goed geldt als beheerst. Bij een werkvormwissel bewaart de pagina proefinstellingen en de lopende oefenronde. De browser bewaart vrije instellingen en behaalde rondes lokaal. De simulatieklok begint bij een werkvorm- of modulewissel opnieuw.

## Ideeënregister

De voorgestelde status voor de app in de catalogus is **In ontwikkeling**. De tabel stelt per bestaand idee voor welke modelrealisatie in het ideeënregister kan worden vermeld, met een link naar deze PR bij #1290.

| Proef | Voorstel voor het technische ideeënregister | Ingang |
| --- | --- | --- |
| F1 Derailleurversnellingen | **T-140 gerealiseerd** voor derailleur en naaf. Voeg F1, F3 en F4 toe bij de regel. | [F1](../site/techniek/fietstechnieklab/#derailleur/vrij) |
| F2 Kettingaandrijving | **T-026 deels** voor kettingen. Riemen vallen buiten deze proef. | [F2](../site/techniek/fietstechnieklab/#ketting/vrij) |
| F3 Naafversnelling | **T-140** en **T-020 deels** voor de planetaire fietsnaaf met drie standen. | [F3](../site/techniek/fietstechnieklab/#naaf/vrij) |
| F4 Vrijloopmechanisme | **T-140** als verdieping. | [F4](../site/techniek/fietstechnieklab/#vrijloop/vrij) |
| F5 Fietsremmen | **T-141 gerealiseerd** voor velgrem, mechanische en hydraulische schijfrem. Fietsaanvulling bij **T-033**, waarvan de hoofdroute Autotechnieklab blijft. | [F5](../site/techniek/fietstechnieklab/#remmen/vrij) |
| F6 Elektrische fiets | **#1290 M, F6**. Verwant aan T-014 (BLDC). T-139 betreft de elektrische auto. | [F6](../site/techniek/fietstechnieklab/#elektrische-fiets/vrij) |
| F7 Fietsdynamica | **#1290 M, F7**. | [F7](../site/techniek/fietstechnieklab/#dynamica/vrij) |
| F8 Rijweerstand en prestaties | **#1290 M, F8**. | [F8](../site/techniek/fietstechnieklab/#rijweerstand/vrij) |

Elke ingang accepteert ook `/uitleg` en `/oefenen` na de proefnaam in het fragment. Het lab opent standaard met F1 in Vrij proberen.

## Registratievoorstel

Voeg bij de integratieronde onder het vak `techniek` na `motoren` één onderwerp toe voor beide labs.

```js
{ id: "mobiliteit", naam: "Mobiliteit", icoon: "rekenmachine" },
```

Voeg vervolgens deze tegel toe in `site/onderdelen.js`:

```js
{
  vak: "techniek", onderwerp: "mobiliteit",
  titel: "Fietstechnieklab", soort: "Lab",
  schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Schakel, rem en fiets over een heuvel. Bekijk acht proeven van binnen.",
  zoektekst: "Onderzoek derailleur, ketting, naafversnelling, vrijloop, fietsremmen, e-bike, fietsdynamica en rijweerstand. Voor vmbo, mbo en hbo.",
  plaatje: "img/fietstechnieklab.jpg",
  bestand: "techniek/fietstechnieklab/"
},
```

Kopieer [het tegelbeeld](../site/techniek/fietstechnieklab/tegel.jpg) naar `site/img/fietstechnieklab.jpg`. Genereer de canonieke URL, sitemap en onderdeelgegevens via `python3 tools/vindbaarheid_site.py` en `python3 tools/over_onderdeel.py`. Dit lab heeft nog geen lesroute in `site/leren/labs.js`. Die kan gelijk met een passende Toetslab-bank worden toegevoegd.

**Openbaar logboek.** Neem bij integratie het concept `fietstechnieklab` op als type `nieuw`, vak `techniek`, lab `techniek/fietstechnieklab/` en status `concept`. Titel **Hoe werkt een fiets?** Tekst “Bekijk een ketting, naaf en rem van binnen. Onderzoek acht proeven, van schakelen tot elektrisch ondersteund fietsen en rijden over een heuvel.” Bewijs: [browserproeven](../bronnen/fiets-spoorwegtechniek/README.md) en deze PR.

## Modellen en grenzen

- F1 en F2 hergebruiken de rekenfuncties voor verhouding, toerental, koppel en vermogen uit [Overbrengingen](../site/techniek/transmissielab/kern.js). F2 gebruikt illustratieve verliescoëfficiënten. F3 voegt een set met vaste zon en omkeerbare ingangs- en uitgangsassen toe. De tekening vergroot kettingwijdte, schakelslag en slijtage-effecten schematisch.
- F5 gebruikt fietsgeometrie, een vaste wrijvingsgrens per band en een geschatte warmtecapaciteit. Houd voor autoremmen, ABS en ESP de hoofdroute [Autotechnieklab](../site/techniek/autotechnieklab/). De warmte-uitkomst blijft een schatting.
- F6 gebruikt voorbeeldcurven voor twee motorplaatsen en twee trapsensoren. De keuze in snelheid legt een meetpunt op. Het vermogenssaldo geeft aan of dat meetpunt met de gekozen ondersteuning houdbaar is. #1305 geeft verdieping in EV-aandrijving, regeneratie en batterijbeheer.
- F7 maakt onderscheid tussen een stationaire bocht en de effecten van sturen, naloop, massaverdeling en gyroscopisch impulsmoment. Alleen de bocht wordt doorgerekend. F8 integreert het positieve trapvermogen over een rit met opgelegde snelheid en apart berekend remvermogen op afdalingen.
- De detailmaten en temperaturen zijn geschikt voor het vergelijken van modelstanden. Publieksvalidatie, beoordeling door een fietstechniekdocent en metingen op echte fietsen staan open.

[Tests, beelden en reproductie](../bronnen/fiets-spoorwegtechniek/README.md)
