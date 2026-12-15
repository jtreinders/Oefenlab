# Spoorwegtechnieklab

Cluster M van [#1290](https://github.com/jtreinders/Oefenlab/issues/1290) · [Leerlingingang](../site/techniek/spoorwegtechnieklab/).

Acht proeven voor vmbo, mbo en hbo. Metingen en grafieken gebruiken dezelfde modelkern als de technische beelden. In Vrij proberen kan de leerling de opstelling instellen en per niveau een onderzoek uitvoeren. Uitleg heeft drie proefstanden. Oefenen heeft zes vragen per niveau en adaptieve hulp. S8 speelt zich af op een fictief netwerk en dient uitsluitend voor onderwijs.

## Ideeënregister

| Proef | Voorstel voor het technische ideeënregister | Ingang |
| --- | --- | --- |
| S1 Elektrische treinaandrijving | **T-142 gerealiseerd**, samen met S2. **T-018** als spoorgebonden aanvulling op regeneratie in #1305. | [S1](../site/techniek/spoorwegtechnieklab/#elektrische-tractie/vrij) |
| S2 Diesel-elektrische locomotief | **T-142**. Verwijs ook naar Motorenlab voor **T-003**. | [S2](../site/techniek/spoorwegtechnieklab/#diesel-elektrisch/vrij) |
| S3 Bovenleiding en spoorvoeding | **#1290 M, S3**. Verdieping bij T-142. | [S3](../site/techniek/spoorwegtechnieklab/#spoorvoeding/vrij) |
| S4 Pneumatische treinrem | **T-143 gerealiseerd** als druk-in-tijdproef. Inhoudelijke aansluiting op **T-066** en **T-068** uit Pneumatieklab. | [S4](../site/techniek/spoorwegtechnieklab/#luchtrem/vrij) |
| S5 Wiel-railcontact | **#1290 M, S5**. | [S5](../site/techniek/spoorwegtechnieklab/#wiel-rail/vrij) |
| S6 Draaistellen en vering | **#1290 M, S6**. Spoorverdieping bij **T-035 en T-036**, met behoud van de autoroute. | [S6](../site/techniek/spoorwegtechnieklab/#draaistel/vrij) |
| S7 Spoorwissels | **#1290 M, S7**. | [S7](../site/techniek/spoorwegtechnieklab/#wissels/vrij) |
| S8 Treinbeveiliging | **#1290 M, S8**. | [S8](../site/techniek/spoorwegtechnieklab/#treinbeveiliging/vrij) |

Gebruik de routes met `/vrij`, `/uitleg` of `/oefenen` na de proefnaam. Zonder fragment opent S1 in Vrij proberen. Voeg bij de T-ID’s een verwijzing naar deze PR bij #1290 toe.

## Registratievoorstel

Voeg dezelfde integratieronde één tegel toe in `site/onderdelen.js`, binnen het onderwerp `mobiliteit` uit [de fietsoverdracht](fietstechnieklab.md).

```js
{
  vak: "techniek", onderwerp: "mobiliteit",
  titel: "Spoorwegtechnieklab", soort: "Lab",
  schooltype: "vmbo", bouw: "beide", kwaliteitsstatus: "ontwikkeling",
  tekst: "Kijk in een treinrem, laat een wissel bewegen en volg de stroom naar een tractiemotor.",
  zoektekst: "Onderzoek elektrische en diesel-elektrische treintractie, spoorvoeding, pneumatische treinremmen, wiel-railcontact, draaistellen, wissels, blokbeveiliging, ATB en ERTMS. Voor vmbo, mbo en hbo.",
  plaatje: "img/spoorwegtechnieklab.jpg",
  bestand: "techniek/spoorwegtechnieklab/"
},
```

Kopieer [het tegelbeeld](../site/techniek/spoorwegtechnieklab/tegel.jpg) naar `site/img/spoorwegtechnieklab.jpg`. Genereer de canonieke URL, sitemap en onderdeelgegevens zoals voor Fietstechnieklab. Voor uitrol moeten beide labmappen samen meekomen. Spoorwegtechnieklab gebruikt de werkbank, tekenfuncties en stylesheet uit de map Fietstechnieklab. De twee leerlingenroutes en de modeldefinities hebben elk hun eigen map.

**Openbaar logboek.** Neem bij integratie het concept `spoorwegtechnieklab` op als type `nieuw`, vak `techniek`, lab `techniek/spoorwegtechnieklab/` en status `concept`. Titel **Hoe werkt een trein?** Tekst “Volg stroom naar de tractiemotor, kijk hoe luchtdruk de remmen bedient en laat treinen rijden op een fictief spoornet.” Bewijs: [browserproeven](../bronnen/fiets-spoorwegtechniek/README.md) en deze PR.

## Modellen en grenzen

- S1 en S2 rekenen op trein- en ketenniveau. Wie de motor zelf wil onderzoeken kan naar [Elektromotoren](../site/techniek/elektromotorlab/). Het dieselbeeld gebruikt de bestaande kruk-drijfstanggeometrie uit [Motorenlab](../site/techniek/motorenlab/kern.js). Het model vergelijkt rendement vanaf de tank of de stroomafnemer. Het deel vóór die grens blijft buiten de vergelijking.
- S3 gebruikt een enkelzijdig gevoede lijn met een geconcentreerde belasting. Bij de vergelijking tussen 1,5 kV DC en 25 kV AC heeft AC arbeidsfactor 1. De driefasenformule van het Elektriciteitsnetlab past bij het andere nettype. S4 hergebruikt de zuigeroppervlakte en drukkracht uit [Hydrauliek](../site/techniek/hydraulieklab/kern.js) en bouwt daarop een onderwijsmodel met vier drukpunten, cilinders en hulpreservoirs. Afvoer- en vultijden zijn illustratief.
- S5 rekent met effectieve coniciteit, vaste adhesiewaarden en een eenvoudige grens voor flenscontact. S6 rekent een lineair systeem met twee bewegende massa's door met deelstappen van maximaal 4 ms. De proef toont verticale beweging. Rollen, slingeren en flenscontact in het veringsmodel vallen buiten de simulatie.
- S7 beeldt één uitvergrote wissel in een fictief emplacement af. S8 vergelijkt blokbezetting, een fictieve trapsgewijze snelheidsbegrenzing en een continue indicatie van remafstand. De capaciteitswaarde is theoretisch. ATB en ERTMS worden op hoofdlijnen uitgelegd. Werkelijke bediening, veiligheidslogica en systeemconfiguraties vallen buiten de proef.
- Vakcollegiale validatie, een proef met leerlingen, echte iPad/Safari en echte telefoons staan open.

[Tests, beelden en reproductie](../bronnen/fiets-spoorwegtechniek/README.md)
