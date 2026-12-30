# Standaard: toegankelijkheid

Versie 24 december 2026, met JT doorgelopen en akkoord. Aangevuld op 30 december 2026. De maat is **WCAG 2.2, niveau AA**, met de eigen afspraken uit AGENTS.md §5 en §6 en LABSTIJL.md §3, §8 en §10. Hieronder staat wat we daarvan in elke audit nalopen. ★ = nieuwe regel.

## Regels

| Nr. | Regel | Bij afwijking |
|---|---|---|
| G1 | Alles werkt met alleen het toetsenbord. Voor slepen is er een andere manier. | A |
| G2 | Je kunt inzoomen en er gaat dan niets verloren. | A |
| G3 | Goed en fout zie je nooit alleen aan kleur. Dat geldt ook voor lijnen, deeltjes en gekleurde stukken in een beeld. | A |
| G4 | Niets flitst vaker dan drie keer per seconde. | A |
| G5 | Tekst heeft een contrast van minstens 4,5 : 1. Randen van invoervelden minstens 3 : 1. ★ Dit geldt ook voor tekst in tekeningen. | B |
| G6 | De focusrand is 3 px, zichtbaar en valt niet achter iets anders. Na een klik springt de focus niet terug naar het begin. | B |
| G7 | Elk beeldvlak heeft een naam die zegt wat je ziet. Verandert het beeld, dan verandert er tekst mee. | B |
| G8 | Knoppen, tabbladen, invoervelden en keuzelijsten hebben een naam en geven hun stand door. | B |
| G9 | Feedback en score worden voorgelezen. Er zijn geen pop-upvensters (`alert`, `confirm`). | B |
| G10 | Bij *minder beweging* staan animaties stil. Animaties hebben een pauzeknop. | B |
| G11 | Geen horizontaal scrollen op 390 px. Op 320 px streven we daarnaar. | B op 390 px, C op 320 px |
| G12 | ★ Video met spraak heeft ondertiteling. Geluid dat nodig is voor een vraag, heeft een tekstversie. | B |
| G13 | Elke pagina heeft één hoofdkop, een logische volgorde van koppen en de juiste taalcode. | C |
| G14 | De pagina `toegankelijkheid.html` klopt nog met de werkelijkheid. | C |

De bekende uitzonderingen in AGENTS.md §10 tellen niet opnieuw als punt. Ook een onderdeel dat je moet kunnen zien, zoals Reflections of *klik op het orgaan* bij Bloedsomloop, telt niet als fout als het op de pagina Toegankelijkheid staat. Kijk wel of de uitzonderingen nog kloppen.

**Speelhal:** alleen de menu's, G4 (flitsen) en G10 (*minder beweging*), volgens AGENTS.md §10.

## Zo controleer je

1. **Begin bij de browsertest.** De meldingen van axe-core en de smalle schermen staan in het verslag van de laatste volledige run in GitHub Actions. Axe kijkt daar alleen naar het beginscherm. Klik in de audit daarom ook de andere tabbladen open.
2. **Toetsenbordroute** per lab uit de selectie: Tab, Enter, spatie en pijltjes, van openen tot en met één beantwoorde vraag.
3. **Zoom tot 400 %** op een scherm van 1280 px, en zet *minder beweging* aan.
4. **Schermlezer:** een script kan dit niet vervangen. JT probeert per audit vijf minuten één lab met VoiceOver, liefst elke keer een ander vak. Stel zelf een lab voor en zeg waar hij op moet letten. Is dat niet gebeurd, zet dat dan bij *niet getest*.

## Extra controlepunten

Toegevoegd op 30 december 2026, akkoord van JT. Dit zijn geen nieuwe regels: ze maken de regels hierboven beter controleerbaar.

**Toetsenbord (G1, G6)**
- Druk echt op de toetsen. Een script dat de focus verplaatst, bewijst niet dat een knop werkt.
- Kun je overal weer weg met Tab of Esc? Let op keuzelijsten, vensters en sleepvlakken.
- Volgt de focus de leesvolgorde, en blijft hij zichtbaar achter een vaste balk?

**Zoom en smal scherm (G2, G11)**
- Bekijk ook 320 px breed. Er valt geen tekst weg.
- Zet de tekst ruimer: regelafstand 1,5, ruimte na een alinea 2, tussen letters 0,12 en tussen woorden 0,16 keer de lettergrootte. Alles blijft leesbaar.

**Namen en standen (G7, G8, G9)**
- De tekst op een knop zit ook in de naam die een schermlezer krijgt.
- Verandert een knop of tabblad van stand, dan verandert die stand ook in de code, bijvoorbeeld met `aria-expanded`, `aria-selected` of `aria-pressed`.

**Invoer en fouten (G8, G9)**
- Vul iets leegs en iets fouts in. De melding hoort in de code bij het veld en zegt wat de leerling kan doen.

**Aanraken**
- WCAG 2.2 AA vraagt voor aanraakvlakken in de regel 24 bij 24 px. Onze eigen afspraak voor knoppen is 44 px hoog (AGENTS.md §6).

## Zo zeker ben je

Zet bij elk punt hoe zeker het is. Dat staat los van A, B of C. Twijfel je, kies dan de lagere.

| Oordeel | Betekenis |
|---|---|
| Vastgesteld | Je kunt het herhalen. Noem het onderdeel, de handeling en wat er gebeurde. |
| Beoordelen | Er is een aanwijzing, maar een mens moet beslissen. Eén voorbeeld en je mening zijn genoeg. |
| Mens nodig | Alleen te merken met een schermlezer of ander hulpmiddel. Schrijf op wat iemand moet proberen. |

- Een onderdeel dat je niet hebt geprobeerd, is *niet getest*. Het telt nooit als goed.
- Een naam of `aria-live` in de code bewijst niet dat een schermlezer het voorleest.

De extra controlepunten zijn in eigen woorden samengevat uit [AccessLint](https://github.com/AccessLint/skills) (MIT) en WCAG 2.2.
