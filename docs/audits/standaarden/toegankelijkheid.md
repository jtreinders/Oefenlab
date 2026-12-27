# Standaard: toegankelijkheid

Versie 24 december 2026, met JT doorgelopen en akkoord. De maat is **WCAG 2.2, niveau AA**, met de eigen afspraken uit AGENTS.md §5 en §6 en LABSTIJL.md §3, §8 en §10. Hieronder staat wat we daarvan in elke audit nalopen. ★ = nieuwe regel.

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
