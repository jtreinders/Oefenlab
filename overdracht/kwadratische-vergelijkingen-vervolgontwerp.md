# Ontwerpspecificatie vervolgfase — Kwadratische vergelijkingenlab

**Status:** ontwerp voor vervolgimplementatie; **geen gerealiseerde functionaliteit**. Opgesteld terwijl Codex de basisvaardigheden en tests uitvoert. Geen gelijktijdige wijziging van de labcode. Lees ook `overdracht/kwadratische-vergelijkingen-leerdoelen.md`, `AGENTS.md` en `overdracht/ONTWERPSTANDAARD.md`.

## Uitgangspunten
- Doelgroep: 3 vwo; het hele relevante leerdoelenpakket wordt aantoonbaar gedekt.
- Leerlinginterface noemt geen schoolboek, uitgever, hoofdstuk of paragraaf.
- Werkvormen: Uitleg, Oefenen, Vrij proberen; consistent met de site.
- Inhoudelijke voortgang per vaardigheid, met onderscheid tussen eerste poging zonder hulp, opgelost na hints en nog niet beheerst.
- Een juiste, minder efficiënte oplossingsmethode wordt nooit als wiskundig fout aangemerkt.
- Geen merge/publicatie zonder tests en expliciete goedkeuring.

## C. Kwadraat afsplitsen

### Oefenopbouw
1. Normaliseer indien nodig: ax²+bx+c=0 → x²+(b/a)x=−c/a.
2. Bepaal h=b/(2a).
3. Vorm (x+h)²=h²−c/a.
4. Beslis: rechterlid negatief → geen reële oplossing; nul → één; positief → ±√.
5. Geef beide oplossingen, waar relevant exact en/of afgerond.

### Variatie
- b even/oneven, a=1 en a≠1, negatieve a, nul/één/twee oplossingen.
- Exacte rationale wortels en irrationale wortels; niet alleen gehele oplossingen.
- Afzonderlijke controle van tussenstappen en eindantwoord.
- Voorbeeld: x²+6x+5=0 → (x+3)²=4 → x=−1 of −5.
- Voorbeeld: x²+2x−1=0 → (x+1)²=2 → x=−1±√2.
- Voorbeeld: x²+2x+2=0 → (x+1)²=−1 → geen reële oplossingen.

### Feedback
- Vergeet ± bij worteltrekken; verkeerde halve b; aan één kant een getal toegevoegd; negatieve kwadraatwaarde ten onrechte geworteld.

## C. Abc-formule en discriminant

### Oefenopbouw
1. Breng in vorm ax²+bx+c=0, a≠0.
2. Identificeer a, b en c inclusief tekens.
3. Bereken D=b²−4ac; bepaal 0, 1 of 2 reële oplossingen.
4. Bij D≥0: x=(−b±√D)/(2a); geef exacte vorm waar gevraagd.
5. Indien gevraagd: rond pas aan het einde af op opgegeven precisie.

### Variatie en voorbeelden
- D<0: x²+1=0.
- D=0: x²−6x+9=0.
- D>0 en perfecte kwadraat: 2x²−6x+4=0.
- D>0, irrationaal: x²−2=0.
- Negatieve a, b of c; ontbrekende b/c; eerst herleiden.
- Duidelijk onderscheid tussen 'geen reële oplossingen' en 'geen oplossingen'.

### Feedback
- (−b)² en −b² niet verwarren; teken van b; 2a als volledige noemer; D<0; te vroeg afronden.

## D. Methodekeuze en gemengde oefeningen

- Generator geeft vergelijkingen zonder vooraf methode te noemen.
- Leerling kiest optioneel aanpak: bordjes/worteltrekken, ontbinden in factoren, kwadraat afsplitsen, abc-formule.
- Elke geldige methode telt als correct als de uitkomst klopt. Efficiëntie is een afzonderlijk feedbacksignaal.
- Kies efficiënte voorbeelden: x²=49 (bordjes), x²−9=0 (merkwaardig product), x²−5x=0 (factor x buiten haakjes), x²+5x+6=0 (ontbinden), x²+2x−1=0 (kwadraat afsplitsen of abc), 2x²+x−1=0 (abc of ontbinden).
- Gemengde sessie omvat alle oplossingsgevallen en wisselt ook de verschijningsvorm van vergelijkingen af.
- Beheersing per vaardigheid, geen gezamenlijke score die zwakke deelvaardigheden verbergt.

## E. Grafieken en toepassingen

- Grafiekopgaven: nulpunten, snijpunten parabool met horizontale lijn y=k, grafische schatting versus exact algebraïsch oplossen.
- Laat zien dat f(x)=k equivalent is aan f(x)−k=0; dit is niet altijd de x-as van de oorspronkelijke grafiek.
- Contextopgaven: oppervlakte, hoogte, beweging of opbrengst. Controleer eenheden, interpretatie en domeinrestricties.
- Voorbeeld hoogte: h(t)=−5t²+20t, t≥0. Bij h=15: −5t²+20t=15 → t=1 of t=3 seconden; beide zijn geldig.
- Voorbeeld oppervlakte: rechthoek met zijden x en x+3, oppervlakte 40 → x²+3x−40=0 → x=5 of −8; alleen x=5 is een geldige lengte.
- Vermijd fysisch onmogelijke waarden en onverklaarde afrondingen.

## Antwoordcontrole en architectuur

- Wiskundige logica onafhankelijk van de presentatie: generator retourneert vergelijking, doelvaardigheid, geldige oplossingenset, oplossingsvorm en controleerbare tussenstappen.
- Vergelijk oplossingensets onafhankelijk van volgorde, inclusief één oplossing of lege set.
- Exacte equivalente wortelvormen moeten wiskundig gelijk worden beoordeeld, niet alleen tekstueel; definieer expliciete invoerconventies.
- Numerieke antwoorden alleen bij opgaven die om benadering vragen, met expliciete tolerantie passend bij het afrondvoorschrift.
- Hints in meerdere stappen; na hulp geen score 'zelfstandig goed'.
- Bewaar voor een sessie per vaardigheid: aangeboden, eerste poging correct zonder hulp, hints, uiteindelijk correct.
- Alle feedback neutraal en inhoudelijk, zonder de oplossing voortijdig prijs te geven.

## Verificatie/acceptatie

1. Unit/property-tests voor oplossingssets: D<0, D=0, D>0, herhaalde en irrationale wortels.
2. Test tussenstapfeedback en foutieve tekenbewerkingen.
3. Test dat correcte alternatieve oplossingsmethoden worden geaccepteerd.
4. Test exact versus afgerond en volgorde-onafhankelijke antwoorden.
5. Test contextdomeinen (negatieve tijd/lengte afwijzen waar nodig).
6. Test toetsenbord, mobiel, Safari, 44px bediening en contrast.
7. Controleer volledige matrix in `overdracht/kwadratische-vergelijkingen-leerdoelen.md` vóór vrijgave.

## Samenwerking met Codex
Codex werkt aan de basisvaardigheden/testbasis. Integreer deze specificatie pas na inspectie van Codex' actuele wijzigingen. Niet tegelijk dezelfde bestanden wijzigen. PR #144 blijft concept.
