# Standaard: knoppen en bediening

Versie 24 december 2026, met JT doorgelopen en akkoord. Geldt voor alles wat je kunt aanklikken, slepen of invullen. Bronnen: AGENTS.md §5 en §6, LABSTIJL.md §4, §5, §8 en §9. ★ = nieuwe regel.

## Regels

| Nr. | Regel | Bij afwijking |
|---|---|---|
| K1 | Elke knop doet iets wat je ziet of hoort. ★ Kan een knop even niets doen, dan is hij uitgeschakeld of staat erbij waarom. | A |
| K2 | De knop doet wat erop staat. | A |
| K3 | Geen enkele klik geeft een scriptfout of laat het lab vastlopen. | A |
| K4 | Links gaan naar een pagina die bestaat. De teruglink gaat naar het juiste vak. | A |
| K5 | ★ Snel of dubbel klikken, of op *Controleer* klikken zonder antwoord, geeft geen fout, geen strafpunt en verklapt niets. | A |
| K6 | Tabbladen heten *Vrij proberen · Uitleg · Oefenen*, in die volgorde. Het lab opent op *Vrij proberen*, behalve bij een rechtstreekse link, of bij hervatten. Uitzonderingen: Rekenlab opent op *Oefenen* en de Rekenmachine op *Uitleg*. | B |
| K7 | Wissel je van tabblad en terug, dan staan je invoer en voortgang er nog. | B |
| K8 | Knoppen zijn minstens 44 px hoog. De stapstipjes zijn 28 px. | B |
| K9 | ★ Geen knop ligt over tekst, beeld of een andere knop, ook niet op 390 px. | B |
| K10 | Een animatie heeft *Pauzeren* en die werkt. ★ Beweegt er niets, dan staat de knop er ook niet. | B |
| K11 | ★ Een knop die werk of voortgang wist, vraagt eerst om bevestiging in de pagina zelf. Dat geldt voor een hele ronde of alle voortgang, niet voor *Opnieuw* bij één vraag. | B |
| K12 | Schuiven en keuzelijsten veranderen het beeld en de getallen meteen, ook in de uiterste standen. | B |
| K13 | Knopteksten volgen LABSTIJL.md §9. *Controleer* staat voorop en is gevuld. | C |
| K14 | ★ De hulpknoppen bij een uitlegstap (LABSTIJL.md §7a) staan onder de stap, zijn standaard dicht en gaan nooit vanzelf open. Er staat geen knop zonder inhoud. | B |

**Speelhal:** alleen K1 tot en met K5 en K9.

Bediening met alleen het toetsenbord hoort bij de audit [toegankelijkheid](toegankelijkheid.md).

## Zo controleer je

1. **Klikproef met een script** in Chromium, op 1280 en 390 px. Open elk tabblad en klik elke zichtbare knop aan vanuit een schone begintoestand. Leg per knop vast of er iets verandert in tekst, beeld of adres, en of er een fout komt. `overdracht/kwaliteitsronde-december-2026/browserproef.cjs` is een bruikbaar begin.
2. **Bekijk zelf elke knop zonder zichtbare reactie.** Een script mist geluid, een kleine beweging in een canvas of een knop die al aan stond.
3. **Loop per lab één keer de route van een leerling:** iets instellen, één vraag goed, één vraag fout, hint, volgende, van tabblad wisselen en terug.
4. **Probeer de randen:** leeg antwoord, dubbelklik, uiterste standen van elke schuif.
