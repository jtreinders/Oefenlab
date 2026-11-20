# Kanslab — browser- en beeldcontrole

Uitgevoerd op 20 november 2026 met Chromium 156.0.8078.79 en Playwright 1.65.1 met WebKit 27.2 op Linux. De browsers openden Kanslab via een lokale HTTP-server. De desktopvensters zijn 1280 × 1000 px en de mobiele vensters 390 × 844 px. De suite controleert de layout ook op 768, 1024 en 1920 px. De mobiele invoercontrole gebruikt een context met touchondersteuning en een toetsenbord.

## Schermbeelden

Alle zes beelden komen uit Chromium na 10.000 herhalingen met vaste testtrekkingen. De beelden tonen de hele pagina. Op mobiel staat de systeemvoorkeur voor verminderde beweging aan.

| Experiment | Desktop | Mobiel |
| --- | --- | --- |
| Kop of munt | [1280 px](desktop-coin.webp) | [390 px](mobiel-coin.webp) |
| Dobbelstenen | [1280 px](desktop-dice.webp) | [390 px](mobiel-dice.webp) |
| Galtonbord | [1280 px](desktop-galton.webp) | [390 px](mobiel-galton.webp) |

## Uitgevoerde controles

| Controle in beide browsers | Resultaat |
| --- | --- |
| Galtonroute zichtbaar, pauze midden in de route, verder met dezelfde route en juist eindvak | Geslaagd |
| Munt draait en eindigt op de getrokken zijde. Drie dobbelstenen draaien en tonen de daadwerkelijk getrokken ogen | Geslaagd |
| Tellingen en grafieken worden tussendoor bijgewerkt. Snel simuleren telt 10.000 uitkomsten per experiment exact | Geslaagd |
| Instellingen, voorspelling, tussenstand, invoer, hint en feedback blijven bewaard bij wisselen | Geslaagd |
| Een oefenronde met tien opgaven, fout en herstel, adaptieve hulp, voorspelling vóór uitkomst en opgeslagen beheersing | Geslaagd |
| Tabvolgorde, pijltjes, Enter, zichtbare toetsenbordfocus op mobiel en uitlegstappen | Geslaagd |
| Axe 4.14.0 met WCAG-tags in Vrij proberen, Oefenen en Uitleg | 0 bevindingen in de geteste toestanden |
| Geen horizontale overloop, JavaScript-fouten, ontbrekende of externe bronnen | Geslaagd |

### Duur van 10.000 herhalingen

Gemeten vanaf de klik op Start tot de teller 10.000 toont. Dit zijn metingen in een Linux-testomgeving, inclusief het tekenen en bijwerken van de interface.

| Experiment | Chromium desktop | Chromium mobiel | WebKit desktop | WebKit mobiel |
| --- | ---: | ---: | ---: | ---: |
| Kop of munt | 740 ms | 696 ms | 698 ms | 667 ms |
| Dobbelstenen | 707 ms | 698 ms | 991 ms | 669 ms |
| Galtonbord | 697 ms | 706 ms | 853 ms | 745 ms |

Een aanvullende WebKit-rooktest opende het HTML-bestand rechtstreeks vanaf schijf en telde tien worpen. De systeemversie van Chromium blokkeerde het `file://`-adres in deze omgeving. Beide engines slaagden voor de volledige suite via lokaal HTTP. De schermbeelden zijn visueel beoordeeld. Fysieke toestellen en lessen met leerlingen vallen buiten deze opstelling.

[Uitvoerbare browsersuite](../../tests/kanslab-browser.cjs) · [Herhaalinstructies en kansmodellen](../../overdracht/kanslab-ontwikkelplan.md)
