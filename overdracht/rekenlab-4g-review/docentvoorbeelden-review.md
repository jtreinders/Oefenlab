# Reviewnotities bij alle 120 docentvoorbeelden

Bron: PR #291, bb4d337dff022eb181699b3cd4a308ee56e1ed3b. De volledige prompts, opties, antwoorden, uitleg en hints zijn gelezen in de bronvoorbeelden en vergeleken met de makers, leerdoelen en het orakel. Deze tabel legt per voorbeeld de beoordelingsgrens vast; dezelfde taakvorm kan terecht dezelfde kritiek hebben in drie grootheden. Dit zijn geen 120 unieke fouttypen en geen docentacceptatie.

Alle 120 voorbeelden zijn opnieuw gegenereerd via `voorbeelden.mjs --check`; de bronmatrix is apart herhaald. De eigen tegenvoorbeelden importeren dat orakel niet. Antwoord bij T5 .001 hieronder betreft uitsluitend het controlegeval. Het eigen meetplan blijft apart te beoordelen.

| Bronnummer | Vaardigheid/tier | Vorm/grootheid | Seed | Bronantwoord | Onafhankelijk oordeel |
|---:|---|---|---:|---|---|
| 1 | rk.m.001 T1 | grootheid/lengte | 17 | lengte | GO: doelclassificatie; geen instrumentbewijs. |
| 2 | rk.m.001 T1 | grootheid/lengte | 20261030 | lengte | GO: doelclassificatie; geen instrumentbewijs. |
| 3 | rk.m.001 T1 | grootheid/massa | 17 | massa | GO: doelclassificatie; geen instrumentbewijs. |
| 4 | rk.m.001 T1 | grootheid/massa | 20261030 | massa | GO: doelclassificatie; geen instrumentbewijs. |
| 5 | rk.m.001 T1 | grootheid/inhoud | 17 | inhoud | GO: doelclassificatie; geen instrumentbewijs. |
| 6 | rk.m.001 T1 | grootheid/inhoud | 20261030 | inhoud | GO: doelclassificatie; geen instrumentbewijs. |
| 7 | rk.m.001 T1 | koppelen/lengte | 17 | lengte — mm | GO voor eenheidkoppeling; grootheid staat al in alle opties. |
| 8 | rk.m.001 T1 | koppelen/lengte | 20261030 | lengte — mm | GO voor eenheidkoppeling; grootheid staat al in alle opties. |
| 9 | rk.m.001 T1 | koppelen/massa | 17 | massa — g | GO voor eenheidkoppeling; grootheid staat al in alle opties. |
| 10 | rk.m.001 T1 | koppelen/massa | 20261030 | massa — g | GO voor eenheidkoppeling; grootheid staat al in alle opties. |
| 11 | rk.m.001 T1 | koppelen/inhoud | 17 | inhoud — ml | GO voor eenheidkoppeling; grootheid staat al in alle opties. |
| 12 | rk.m.001 T1 | koppelen/inhoud | 20261030 | inhoud — ml | GO voor eenheidkoppeling; grootheid staat al in alle opties. |
| 13 | rk.m.001 T2 | praktisch/lengte | 17 | mm | GO onder expliciete getalband; andere eenheid niet fysisch fout. |
| 14 | rk.m.001 T2 | praktisch/lengte | 20261029 | mm | GO onder expliciete getalband; andere eenheid niet fysisch fout. |
| 15 | rk.m.001 T2 | praktisch/massa | 17 | mg | GO onder expliciete getalband; andere eenheid niet fysisch fout. |
| 16 | rk.m.001 T2 | praktisch/massa | 20261029 | mg | GO onder expliciete getalband; andere eenheid niet fysisch fout. |
| 17 | rk.m.001 T2 | praktisch/inhoud | 17 | ml | GO onder expliciete getalband; andere eenheid niet fysisch fout. |
| 18 | rk.m.001 T2 | praktisch/inhoud | 20261029 | ml | GO onder expliciete getalband; andere eenheid niet fysisch fout. |
| 19 | rk.m.001 T2 | gelijkwaardig/lengte | 17 | A en B | GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie. |
| 20 | rk.m.001 T2 | gelijkwaardig/lengte | 20261029 | A en B | GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie. |
| 21 | rk.m.001 T2 | gelijkwaardig/massa | 17 | A en B | GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie. |
| 22 | rk.m.001 T2 | gelijkwaardig/massa | 20261029 | A en B | GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie. |
| 23 | rk.m.001 T2 | gelijkwaardig/inhoud | 17 | A en B | GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie. |
| 24 | rk.m.001 T2 | gelijkwaardig/inhoud | 20261029 | A en B | GO: kaarten afzonderlijk vergelijken; dubbele juistheid als combinatie. |
| 25 | rk.m.001 T3 | bereik/lengte | 17 | A | GO: doelband inclusief ondergrens en stap; lange specificatiealinea. |
| 26 | rk.m.001 T3 | bereik/lengte | 20261029 | C | GO: doelband inclusief ondergrens en stap; lange specificatiealinea. |
| 27 | rk.m.001 T3 | bereik/massa | 17 | A | GO: doelband inclusief ondergrens en stap; lange specificatiealinea. |
| 28 | rk.m.001 T3 | bereik/massa | 20261029 | C | GO: doelband inclusief ondergrens en stap; lange specificatiealinea. |
| 29 | rk.m.001 T3 | bereik/inhoud | 17 | A | GO: doelband inclusief ondergrens en stap; lange specificatiealinea. |
| 30 | rk.m.001 T3 | bereik/inhoud | 20261029 | C | GO: doelband inclusief ondergrens en stap; lange specificatiealinea. |
| 31 | rk.m.001 T3 | resolutie/lengte | 17 | A | GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim. |
| 32 | rk.m.001 T3 | resolutie/lengte | 20261029 | C | GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim. |
| 33 | rk.m.001 T3 | resolutie/massa | 17 | A | GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim. |
| 34 | rk.m.001 T3 | resolutie/massa | 20261029 | C | GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim. |
| 35 | rk.m.001 T3 | resolutie/inhoud | 17 | A | GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim. |
| 36 | rk.m.001 T3 | resolutie/inhoud | 20261029 | C | GO: doelband inclusief bovengrens en stap; geen nauwkeurigheidsclaim. |
| 37 | rk.m.001 T4 | vergelijk/lengte | 17 | A en B | NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig. |
| 38 | rk.m.001 T4 | vergelijk/lengte | 20261029 | B en C | NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig. |
| 39 | rk.m.001 T4 | vergelijk/massa | 17 | A en B | NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig. |
| 40 | rk.m.001 T4 | vergelijk/massa | 20261029 | B en C | NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig. |
| 41 | rk.m.001 T4 | vergelijk/inhoud | 17 | A en B | NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig. |
| 42 | rk.m.001 T4 | vergelijk/inhoud | 20261029 | B en C | NO-GO R01: enige tweeletterpaar steeds juist; gegevens overbodig. |
| 43 | rk.m.001 T4 | beste/lengte | 17 | B, want A en B voldoen en B kost de minste tijd | NO-GO R01: reden met “voldoen en” steeds juist zonder tijden. |
| 44 | rk.m.001 T4 | beste/lengte | 20261029 | C, want B en C voldoen en C kost de minste tijd | NO-GO R01: reden met “voldoen en” steeds juist zonder tijden. |
| 45 | rk.m.001 T4 | beste/massa | 17 | B, want A en B voldoen en B kost de minste tijd | NO-GO R01: reden met “voldoen en” steeds juist zonder tijden. |
| 46 | rk.m.001 T4 | beste/massa | 20261029 | C, want B en C voldoen en C kost de minste tijd | NO-GO R01: reden met “voldoen en” steeds juist zonder tijden. |
| 47 | rk.m.001 T4 | beste/inhoud | 17 | B, want A en B voldoen en B kost de minste tijd | NO-GO R01: reden met “voldoen en” steeds juist zonder tijden. |
| 48 | rk.m.001 T4 | beste/inhoud | 20261029 | C, want B en C voldoen en C kost de minste tijd | NO-GO R01: reden met “voldoen en” steeds juist zonder tijden. |
| 49 | rk.m.001 T5 | stapelen/lengte | 17 | 1/80 | GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken. |
| 50 | rk.m.001 T5 | stapelen/lengte | 20261029 | 1/120 | GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken. |
| 51 | rk.m.001 T5 | stapelen/massa | 17 | 1/80 | GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken. |
| 52 | rk.m.001 T5 | stapelen/massa | 20261029 | 1/120 | GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken. |
| 53 | rk.m.001 T5 | stapelen/inhoud | 17 | 1/80 | GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken. |
| 54 | rk.m.001 T5 | stapelen/inhoud | 20261029 | 1/120 | GO alleen als docentopdracht; controlegeval geen planbewijs. Bij inhoud fysieke context verduidelijken. |
| 55 | rk.m.001 T5 | verschil/lengte | 17 | 1/5 | GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen. |
| 56 | rk.m.001 T5 | verschil/lengte | 20261029 | 1/5 | GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen. |
| 57 | rk.m.001 T5 | verschil/massa | 17 | 1/5 | GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen. |
| 58 | rk.m.001 T5 | verschil/massa | 20261029 | 1/5 | GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen. |
| 59 | rk.m.001 T5 | verschil/inhoud | 17 | 1/5 | GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen. |
| 60 | rk.m.001 T5 | verschil/inhoud | 20261029 | 1/5 | GO alleen als docentopdracht; volledige voor-/naband en foutmodel onderbouwen. |
| 61 | rk.m.010 T1 | stap/lengte | 17 | 1/2 | NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct. |
| 62 | rk.m.010 T1 | stap/lengte | 20261029 | 1/2 | NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct. |
| 63 | rk.m.010 T1 | stap/massa | 17 | 1/2 | NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct. |
| 64 | rk.m.010 T1 | stap/massa | 20261029 | 1/2 | NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct. |
| 65 | rk.m.010 T1 | stap/inhoud | 17 | 1/2 | NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct. |
| 66 | rk.m.010 T1 | stap/inhoud | 20261029 | 1/2 | NO-GO R06 voor aflezen; tekstuele intervalreconstructie rekent correct. |
| 67 | rk.m.010 T1 | waarde/lengte | 17 | 65/2 | NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer. |
| 68 | rk.m.010 T1 | waarde/lengte | 20261029 | 56 | NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer. |
| 69 | rk.m.010 T1 | waarde/massa | 17 | 65/2 | NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer. |
| 70 | rk.m.010 T1 | waarde/massa | 20261029 | 56 | NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer. |
| 71 | rk.m.010 T1 | waarde/inhoud | 17 | 65/2 | NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer. |
| 72 | rk.m.010 T1 | waarde/inhoud | 20261029 | 56 | NO-GO R06 voor aflezen; geen zichtbare schaal/aanwijzer. |
| 73 | rk.m.010 T2 | afronden/lengte | 17 | 63/2 | NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct. |
| 74 | rk.m.010 T2 | afronden/lengte | 20261029 | 55 | NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct. |
| 75 | rk.m.010 T2 | afronden/massa | 17 | 63/2 | NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct. |
| 76 | rk.m.010 T2 | afronden/massa | 20261029 | 55 | NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct. |
| 77 | rk.m.010 T2 | afronden/inhoud | 17 | 63/2 | NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct. |
| 78 | rk.m.010 T2 | afronden/inhoud | 20261029 | 55 | NO-GO R05: “Rond niet af” bij echte afrondvraag. Rekenregel correct. |
| 79 | rk.m.010 T2 | rapportage/lengte | 17 | 31,5 mm | Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs. |
| 80 | rk.m.010 T2 | rapportage/lengte | 20261029 | 55 mm | Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs. |
| 81 | rk.m.010 T2 | rapportage/massa | 17 | 31,5 g | Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs. |
| 82 | rk.m.010 T2 | rapportage/massa | 20261029 | 55 g | Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs. |
| 83 | rk.m.010 T2 | rapportage/inhoud | 17 | 31,5 ml | Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs. |
| 84 | rk.m.010 T2 | rapportage/inhoud | 20261029 | 55 ml | Afzonderlijk bruikbaar; volledige tier NO-GO door andere vorm. Geen significante-cijferbewijs. |
| 85 | rk.m.010 T3 | interval/lengte | 17 | 313/10;317/10 | Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren. |
| 86 | rk.m.010 T3 | interval/lengte | 20261029 | 543/10;547/10 | Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren. |
| 87 | rk.m.010 T3 | interval/massa | 17 | 313/10;317/10 | Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren. |
| 88 | rk.m.010 T3 | interval/massa | 20261029 | 543/10;547/10 | Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren. |
| 89 | rk.m.010 T3 | interval/inhoud | 17 | 313/10;317/10 | Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren. |
| 90 | rk.m.010 T3 | interval/inhoud | 20261029 | 543/10;547/10 | Afzonderlijk GO: totale gesloten foutband; exacte eindpunten invoeren. |
| 91 | rk.m.010 T3 | mogelijk/lengte | 17 | Ja, binnen het gesloten interval | NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord. |
| 92 | rk.m.010 T3 | mogelijk/lengte | 20261029 | Nee, buiten het gesloten interval | NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord. |
| 93 | rk.m.010 T3 | mogelijk/massa | 17 | Ja, binnen het gesloten interval | NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord. |
| 94 | rk.m.010 T3 | mogelijk/massa | 20261029 | Nee, buiten het gesloten interval | NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord. |
| 95 | rk.m.010 T3 | mogelijk/inhoud | 17 | Ja, binnen het gesloten interval | NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord. |
| 96 | rk.m.010 T3 | mogelijk/inhoud | 20261029 | Nee, buiten het gesloten interval | NO-GO R02: Ja/Nee-minderheid voorspelt juist antwoord. |
| 97 | rk.m.010 T4 | combineren/lengte | 17 | 31,05 ≤ werkelijke waarde < 31,95 mm | NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct. |
| 98 | rk.m.010 T4 | combineren/lengte | 20261029 | 54,05 ≤ werkelijke waarde < 54,95 mm | NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct. |
| 99 | rk.m.010 T4 | combineren/massa | 17 | 31,05 ≤ werkelijke waarde < 31,95 g | NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct. |
| 100 | rk.m.010 T4 | combineren/massa | 20261029 | 54,05 ≤ werkelijke waarde < 54,95 g | NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct. |
| 101 | rk.m.010 T4 | combineren/inhoud | 17 | 31,05 ≤ werkelijke waarde < 31,95 ml | NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct. |
| 102 | rk.m.010 T4 | combineren/inhoud | 20261029 | 54,05 ≤ werkelijke waarde < 54,95 ml | NO-GO R03: breedste halfopen optie verraadt juist antwoord; wiskunde correct. |
| 103 | rk.m.010 T4 | budget/lengte | 17 | 1 | Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO. |
| 104 | rk.m.010 T4 | budget/lengte | 20261030 | 1/5 | Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO. |
| 105 | rk.m.010 T4 | budget/massa | 17 | 1 | Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO. |
| 106 | rk.m.010 T4 | budget/massa | 20261030 | 1/5 | Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO. |
| 107 | rk.m.010 T4 | budget/inhoud | 17 | 1 | Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO. |
| 108 | rk.m.010 T4 | budget/inhoud | 20261030 | 1/5 | Afzonderlijk GO: inverse 2×resterende foutmarge; hele tier NO-GO. |
| 109 | rk.m.010 T5 | verschil/lengte | 17 | -0,35 ≤ B − A ≤ 1,05 mm; B is niet aantoonbaar groter | NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig. |
| 110 | rk.m.010 T5 | verschil/lengte | 20261029 | 0 ≤ B − A ≤ 1,4 mm; B is niet aantoonbaar groter | NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig. |
| 111 | rk.m.010 T5 | verschil/massa | 17 | -0,35 ≤ B − A ≤ 1,05 g; B is niet aantoonbaar groter | NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig. |
| 112 | rk.m.010 T5 | verschil/massa | 20261029 | 0 ≤ B − A ≤ 1,4 g; B is niet aantoonbaar groter | NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig. |
| 113 | rk.m.010 T5 | verschil/inhoud | 17 | -0,35 ≤ B − A ≤ 1,05 ml; B is niet aantoonbaar groter | NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig. |
| 114 | rk.m.010 T5 | verschil/inhoud | 20261029 | 0 ≤ B − A ≤ 1,4 ml; B is niet aantoonbaar groter | NO-GO R04: grensinterval wordt voorgegeven; alleen teken en conclusie nodig. |
| 115 | rk.m.010 T5 | instrument/lengte | 17 | bereik 0–34 mm; resolutie 0,5 mm; aparte foutgrens per aflezing 0,2 mm | NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt. |
| 116 | rk.m.010 T5 | instrument/lengte | 20261029 | bereik 0–57 mm; resolutie 0,5 mm; aparte foutgrens per aflezing 0,2 mm | NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt. |
| 117 | rk.m.010 T5 | instrument/massa | 17 | bereik 0–34 g; resolutie 0,5 g; aparte foutgrens per aflezing 0,2 g | NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt. |
| 118 | rk.m.010 T5 | instrument/massa | 20261029 | bereik 0–57 g; resolutie 0,5 g; aparte foutgrens per aflezing 0,2 g | NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt. |
| 119 | rk.m.010 T5 | instrument/inhoud | 17 | bereik 0–34 ml; resolutie 0,5 ml; aparte foutgrens per aflezing 0,2 ml | NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt. |
| 120 | rk.m.010 T5 | instrument/inhoud | 20261029 | bereik 0–57 ml; resolutie 0,5 ml; aparte foutgrens per aflezing 0,2 ml | NO-GO R04: tweede verschillende resolutie verraadt keuze; budgetwiskunde klopt. |

## Spreiding en grenzen

De 120 voorbeelden hebben 120 verschillende eerste-faseprompts en 114 canonieke inhoudssleutels. Voorbeelden met dezelfde seed zijn over grootheden vaak dezelfde rekenstructuur met een andere eenheid. Ze bewijzen dus geen drie verschillende denkhandelingen. De twee gekozen seeds voor equivalente kaarten geven in de bronvoorbeelden steeds A en B; de bredere bronmatrix genereert wel Alleen A en Alleen B. Bij T5 verschil .010 tonen de twee voorbeelden per grootheid overlap en raakpunt, maar geen strikt positieve ondergrens; de eigen aanvallen 010-16/17/18 dekken alle drie gevallen met werkelijk gegenereerde seeds. Het voorbeeldpakket alleen zou voor die grensdekking onvoldoende zijn.

Hints 3 geven in alle taakfamilies het antwoord. Hints 2 bij .001 T3/T4 laten weinig zelfstandige beslissing over; wijs daarop in de leerlijn en sluit geholpen antwoorden uit. Correcte, maar niet aangeboden eenheden of open-planalternatieven zijn afzonderlijk beoordeeld in de tegenvoorbeelden en het rapport.
