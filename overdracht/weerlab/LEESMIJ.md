# Weerlab — ontwerpvoorstel (ontwerpfase)

**Actuele implementatie, 6 november 2026:** zie het [A4d-eindrapport](fase-a4d/EINDRAPPORT.md) voor de wetenschappelijke audit, verbeterde verdamping, bodem-/sneeuwonderzoeken, grafieken, opdrachten, toegankelijkheid en eindcontroles. [A4c](fase-a4c/EINDRAPPORT.md) blijft de historische nulmeting. Het ontwerp hieronder is het historische besluit van 23 oktober.

Status: **Goedgekeurd** (scope-akkoord JT, 23 oktober 2026, 21:38: akkoord met alle adviezen B1–B9). Opgesteld op 23 oktober 2026 op branch `ontwerp/weerlab`, vanaf main `b26f77e`.
Dit is alleen documentatie. Er is geen code geschreven en er is niets aan de site veranderd.
Er begint geen bouwronde zonder akkoord van JT (zie [ONTWIKKELAFSPRAKEN](../ONTWIKKELAFSPRAKEN.md), stap 3).

## Wat staat waar

| Deel | Bestand |
|---|---|
| 1. Functionele specificatie | [01-functioneel.md](01-functioneel.md) |
| 2. Visueel ontwerp en interactie | [02-visueel-ontwerp.md](02-visueel-ontwerp.md) + [schetsen/](schetsen/) |
| 3. Wetenschappelijk model | [03-simulatiemodel.md](03-simulatiemodel.md) |
| 4. Didactiek en niveaus | [04-didactiek.md](04-didactiek.md) |
| 5. Technische architectuur | [05-architectuur.md](05-architectuur.md) |
| 6. Gefaseerd ontwikkelplan | [06-ontwikkelplan.md](06-ontwikkelplan.md) |
| 7. Risico's en open vragen | [07-risicos-en-vragen.md](07-risicos-en-vragen.md) |
| 8. Visuele referentie en opbouw landschap | [08-visuele-referentie.md](08-visuele-referentie.md) + [stijlproef](schetsen/stijlproef-landschap.svg) |
| 9. Visuele route naar de referentie | [09-visuele-route.md](09-visuele-route.md) |
| Overdracht voor de volgende agent | [OVERDRACHT.md](OVERDRACHT.md) |
| Referentieberekening regenschaduw | [referentie-regenschaduw.md](referentie-regenschaduw.md) |

## De kern in tien punten

1. **Het idee is goed en past bij Oefenlab.** De moleculaire zoom en de regenschaduw-simulatie maken het anders dan de tientallen statische waterkringloopplaten.
2. **Het plan van ChatGPT is te groot voor één app.** Vier onderdelen, een wereldbol, 3D en weersystemen zijn samen jaren werk. Ik stel één scherpe eerste versie voor: één landschap in doorsnede, de route *zee → verdamping → wind → wolk → stuwingsregen → regenschaduw*, en één moleculaire zoom (verdamping).
3. **De rekenkern is klein en goed te onderbouwen.** Een luchtpakketje dat over een berg schuift is een standaardmodel uit de meteorologie. Het geeft echte getallen: wolkenbasis, regen aan de loefzijde, warme droge lucht aan de lijzijde (föhn). Zie de [referentieberekening](referentie-regenschaduw.md).
4. **Daarom wil ik de volgorde omdraaien:** eerst de rekenkern met tests, dan pas het klikbare scherm. Het beeld moet volgen wat het model uitrekent, niet andersom.
5. **Geen 3D-landschap in de eerste versie.** Het model rekent in een doorsnede. Een 3D-berg zou laten zien dat lucht óm de berg stroomt, maar dat rekent het model niet. Dat zou dus onjuist beeld zijn. 3D gebruiken we wél bij de moleculen, zoals in het Waterlab.
6. **Ontdekken/Onderzoeken wordt Uitleg · Oefenen · Vrij proberen.** Dat zijn de vaste tabbladen van de site. Ze dekken precies wat ChatGPT bedoelt.
7. **Basisschool valt buiten Oefenlab.** De site is voor het voortgezet onderwijs. Ik ontwerp voor vmbo 1 tot vwo 6. Het laagste niveau is eenvoudig genoeg voor groep 8, maar ik ontwerp er niet apart voor.
8. **Een wolk is geen waterdamp, en een regendruppel is geen hoopje moleculen.** Een wolkendruppel is ongeveer 100 keer zo klein als een regendruppel. De zoom moet die schaal steeds noemen. Regen en sneeuw tonen we op druppel- en kristalniveau, niet op molecuulniveau.
9. **Veel is herbruikbaar.** Het H₂O-model, de 2D/3D-viewer, de animatieklok en de bouw- en testaanpak van het Waterlab passen direct. Ik kopieer, ik wijzig het Waterlab niet.
10. **De wereldbol wordt eerst een kaart met vier gebieden.** Met echte klimaatgemiddelden en bron. Een draaiende bol voegt weinig toe en kost veel.

## Besluiten

Op 23 oktober genomen. B2 en B4 door JT zelf; de overige volgens het advies ("akkoord met alle adviezen"). Volledige toelichting in [deel 7](07-risicos-en-vragen.md).

| # | Vraag | Besluit |
|---|---|---|
| B1 | Doelgroep: ook basisschool, of vmbo 1 – vwo 6? | Vmbo 1 – vwo 6 |
| B2 | Tabbladvolgorde | **Besloten 23 okt:** nieuwste volgorde, Uitleg · Oefenen · Vrij proberen |
| B3 | Namen van de drie niveaus | **Basis · Gevorderd · Verdieping** |
| B4 | Natadiabatische afkoeling | **Besloten 23 okt:** de gangbare vuistregel 0,5 °C per 100 m in teksten en opdrachten; het model rekent de echte waarde en Verdieping legt het verschil uit |
| B5 | 3D-landschap in de eerste versie? | Nee. 3D alleen bij de moleculen |
| B6 | Wereldbol of kaart met scenario's? | Eerst kaart met vier gebieden, later eventueel bol |
| B7 | Naam, vak en plek | Weerlab, aardrijkskunde, `site/aardrijkskunde/weerlab/`, nieuw onderwerp "Weer en klimaat" |
| B8 | Eerst rekenkern, dan scherm? | Ja (afwijking van het ChatGPT-plan) |
| B9 | Opbouw van het landschap: achtergrondafbeelding of losse elementen? | Losse elementen in SVG, vier lagen; de berg wordt uit het model getekend ([deel 8](08-visuele-referentie.md)) |

## Wat ik heb bekeken

- `AGENTS.md`, `README.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, `overdracht/ONTWERPSTANDAARD.md`, `overdracht/herstel-3d/ONTWERPSTANDAARD.md`, het ontwerpwerkregister.
- Het Waterlab (bron, publicatiekopie en overdracht), `gedeeld/ruimte-viewer.js`, `gedeeld/animatie-bediening.js`, `gedeeld/oefenlab.css`, de catalogus `onderdelen.js`.
- Open pull requests op 23 oktober: #120 (SEO) en #121 (Rekenlab). Geen overlap met dit voorstel.
- De drie ChatGPT-antwoorden die JT meegaf.

## Wat ik niet heb gedaan

- Geen app, geen tegel, geen kaartplaatje, geen wijziging in `site/`.
- Geen klimaatgegevens opgehaald. Bronnen en werkwijze staan in [deel 3](03-simulatiemodel.md); de waarden zelf komen in fase 4.
- De natuurkundige waarden zijn nagerekend met een klein rekenscript buiten de repository. Dat script is geen onderdeel van de app.
