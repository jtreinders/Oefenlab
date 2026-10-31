# Voorbereiding A4c — regionale klimaatmodellen

31 oktober 2026 · Claude · bouwronde 5. Branch `claude/weerlab-a4c-voorbereiding` (bouwt voort op #301).

Dit document zegt welke modellen A4c nodig heeft, wat ze aannemen, waar ze ophouden en hoe ze worden gecontroleerd. Eén model is gebouwd en getest (§3, nr. 1). De rest wacht op keuzes van JT.

## 1. Uitgangspunten

- Elk getal in beeld heeft een soort: **berekend** (uitkomst van een model in deze app), **klimaatgemiddelde** (uit een dataset met bron en periode) of **schematisch**.
- Een model komt pas in beeld als het (a) een bekende wetenschappelijke basis heeft, (b) los te testen is met referentiewaarden en (c) een schuif krijgt die werkelijk iets verandert.
- De stuwingsregenkern blijft wat hij is: één luchtpakketje over één berg. Hij wordt niet opgeschaald naar mondiale circulatie.
- GPCP-jaargemiddelden zijn geen neerslagintensiteit. Maandgemiddelden mogen wel als *klimaatgemiddelde* invoer voor een maandmodel, met bron en periode.

## 2. Wat er per regio nodig is

| Regio | Onderwerp (overdracht) | Model dat het eerlijk kan laten zien | Soort | Data nodig |
|---|---|---|---|---|
| Groenland | Energie voor faseovergangen, smelten en bevriezen | Faseovergangsenergie (smelt-, sublimatie-, opwarmenergie) | berekend | geen |
| Groenland, Canada | Sneeuwopslag, dooi, smeltwater | Sneeuwvoorraad per maand met graaddagen | berekend, met klimaatgemiddelde als invoer | maandtemperatuur en -neerslag per locatie |
| Griekenland, Sahara | Waterbeschikbaarheid, potentiële versus werkelijke verdamping, droge zomer | Bodemwaterbalans per maand ("emmer": Thornthwaite–Mather) | berekend, met klimaatgemiddelde als invoer | maandtemperatuur en -neerslag |
| Amazone | Convectie en wolkenvorming | Luchtpakketje dat in een gegeven atmosfeer opstijgt (wolkenbasis, drijfvermogen) | berekend | een standaard tropisch luchtprofiel |
| Griekenland | Winterregen tegen de bergen | Bestaande stuwingsregenkern met wind van zee | berekend | geen (besluit JT, vraag 2) |
| Griekenland, Sahara, Amazone | Verschuiving van druk- en windgordels, ITCZ | Geen model: kaart per seizoen uit een dataset | klimaatgemiddelde | maand- of seizoenskaarten |
| Amazone | Invloed van vegetatie op de waterkringloop | Geen model in A4c (te complex voor een eerlijke versie) | schematisch | — |

## 3. Modellen, aannames, grenzen en controle (op volgorde van prioriteit)

### 1. Faseovergangsenergie — **gebouwd** (`kern/fase.mjs`, `tests/fase.mjs`)
- **Wat:** energie om ijs op te warmen tot 0 °C en te smelten; omgekeerd: hoeveel ijs smelt bij een gegeven energie; sublimatie.
- **Basis:** smeltwarmte 334 kJ/kg, soortelijke warmte ijs 2,1 kJ/(kg·K), water 4,18 kJ/(kg·K), verdampingswarmte 2,501 MJ/kg (zelfde als de bestaande kern). Bronnen in de code.
- **Aannames:** zuiver ijs, één temperatuur per keer, geen warmteverlies, geen tijd, geen straling.
- **Grenzen:** zegt niets over hoeveel energie er op Groenland binnenkomt. Dat vraagt een energiebalans (zon, albedo, luchttemperatuur) en die is niet gebouwd.
- **Controle:** 4 tests: bekende waarden (334 kJ, 355 kJ van −10 °C), energiebehoud over 20 combinaties, juiste volgorde (eerst opwarmen, dan smelten bij precies 0 °C, dan warmer water), weigeren van ongeldige invoer.
- **Didactiek (voorstel):** *Voorspel:* wat kost meer energie, 1 kg ijs van −10 naar 0 °C opwarmen of het daarna smelten? *Verander:* begintemperatuur en energie. *Observeer:* hoeveel smeltwater. *Verklaar:* waarom de ijskap ook bij een warme dag nauwelijks smelt. Gebruik in het scherm wacht op akkoord.

### 2. Sneeuwvoorraad met graaddagen (Canada, Groenland-rand) — **gebouwd als proef voor Canada** (zie CANADA-JAAR.md)
- **Wat:** per maand: neerslag valt als sneeuw onder een drempeltemperatuur en stapelt op; smelt = graaddagfactor × positieve graaddagen.
- **Basis:** graaddagenmethode (Hock 2003, *Journal of Hydrology* 282, 104–115). Factoren voor sneeuw liggen grofweg tussen 2 en 6 mm water per °C per dag.
- **Aannames:** één punt, maandstappen, vaste drempel, vaste factor (instelbaar binnen het literatuurbereik).
- **Grenzen:** geen straling, geen wind, geen bos-effect; de factor is empirisch. Geen voorspelling voor een bepaald jaar.
- **Controle:** massabehoud (sneeuw erin = smelt eruit + voorraad), nul smelt onder 0 °C, gevoeligheidstest over het factorbereik, en vergelijking van de smeltmaand met de bekende voorjaarsafvoer van boreale rivieren (april–juni).
- **Nodig van JT:** keuze dataset maandtemperatuur (zie §4).

### 3. Bodemwaterbalans per maand (Griekenland, Sahara; ook Amazone en Canada)
- **Wat:** een "emmer" met maximale inhoud; neerslag vult, verdamping leegt. Potentiële verdamping uit temperatuur (Thornthwaite 1948), werkelijke verdamping = minimum van potentieel en beschikbaar water.
- **Basis:** Thornthwaite & Mather (1955/1957); standaard in de klimatologie en schoolgeschikt.
- **Aannames:** één bodem, één emmergrootte (instelbaar), maandstappen, geen grondwaterstroming.
- **Grenzen:** Thornthwaite onderschat de potentiële verdamping in zeer droge, hete gebieden; dat zeggen we in *Voor de docent*. Voor de Sahara is de boodschap (potentieel ≫ werkelijk) robuust, de exacte getallen niet.
- **Controle:** waterbalans sluit elke maand; werkelijke ≤ potentiële verdamping; Griekenland toont een zomertekort, Amazone vrijwel nooit; jaargetallen binnen de spreiding van gepubliceerde waarden voor die klimaattypen.
- **Nodig van JT:** zelfde dataset als nr. 2.

### 4. Opstijgend luchtpakketje in een tropische atmosfeer (Amazone)
- **Wat:** hergebruik van `kern/thermo.mjs`: een pakketje stijgt droogadiabatisch tot de wolkenbasis en dan natadiabatisch; vergelijk met de temperatuur van de omgeving. Warmer dan de omgeving = blijft stijgen (convectie).
- **Basis:** pakketjestheorie (Wallace & Hobbs 2006, hoofdstuk 3), dezelfde thermodynamica als de bestaande kern.
- **Aannames:** geen menging met de omgeving, een vast gemiddeld tropisch luchtprofiel (bijvoorbeeld Jordan 1958).
- **Grenzen:** geen buienmodel, geen tijd, geen neerslaghoeveelheid.
- **Controle:** wolkenbasis volgt de vuistregel van 125 m per °C verschil tussen temperatuur en dauwpunt; bij een koelere, drogere start geen convectie.

### 5. Seizoensgordels (ITCZ, subtropische hogedruk) — geen model
Een vereenvoudigd mondiaal model zou schijnnauwkeurig zijn. Beter: maand- of seizoenskaarten uit een dataset (neerslag per seizoen kan uit dezelfde GPCP-bron), duidelijk als *klimaatgemiddelde*.

### 6. Stuwingsregen voor Griekenland in de winter — wacht op JT (vraag 2)
Technisch klaar (`model.koppeling: 'stuwingsregen'` met registratieankers). Mijn advies blijft: pas samen met de seizoenen in nr. 3, zodat duidelijk is dat de kern alleen de winter verklaart.

## 4. Data die A4c nodig heeft (besluit JT)

| Wat | Kandidaat | Te controleren |
|---|---|---|
| Maandneerslag per locatie | GPCP v2.3 (NOAA PSL), dezelfde download als A4a; maandklimatologie 1991–2020 is af te leiden zonder nieuwe bron | alleen een nieuwe stap in `maak-werelddata.py` |
| Maandtemperatuur per locatie | GHCN-CAMS of een vergelijkbare NOAA PSL-dataset; of CRU TS (CC BY 4.0) | licentie, periode 1991–2020, resolutie; niet aannemen zonder controle |
| Tropisch luchtprofiel | Jordan (1958) gemiddeld Caraïbisch profiel, of een standaardatmosfeer | bron en gebruiksrecht |

Alle data lokaal meeleveren, met checksum en bron, zoals in A4a. Geen live data.

## 5. Voorgestelde volgorde

1. JT beoordeelt A4b (#298–#301) en beantwoordt de drie vragen uit ARCHITECTUUR.md §6.
2. Keuze temperatuurdataset (§4).
3. Bouw nr. 3 (bodemwater) en nr. 2 (sneeuw) als losse kernmodules met tests, eerst zonder scherm.
4. Per regio één onderzoeksopdracht volgens *voorspel – verander – observeer – verklaar – vergelijk*, op drie niveaus.
5. Daarna nr. 4 (convectie) en het faseovergangsmodel in beeld.
6. A5 (moleculaire schaal) pas daarna; hergebruik `gedeeld/deeltjes.js`, het Deeltjeslab, het Gaslab en het Waterlab voordat er iets nieuws wordt getekend.
