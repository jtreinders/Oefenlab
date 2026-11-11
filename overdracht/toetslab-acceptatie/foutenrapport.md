# Foutenrapport

Beide fouten zijn eerst met een falende test in `acceptatie.cjs` aangetoond.
De wijzigingen betreffen alleen de Toetslab-bron en de opnieuw gebouwde HTML.

## F1 — vg-s06: een lege/onvolledige volgorde krijgt volledige punten

- Reproductie: familie `vg-s06`, seed 2026, `score(q, [])` of `score(q, [0])`.
- Verwacht: **0/1**, want er is geen volledige volgorde van de drie gegeven regels.
- Werkelijk vóór herstel: **1/1**. Ook een correct begin van de lijst volstond.
- Oorzaak: `SCORE.volgorde` vergeleek het aantal goede posities uitsluitend
  met de lengte van de ontvangen lijst; bij `[]` was `0 === 0` waar.
- Correctie: eerst vereisen dat de invoer een volledige permutatie van de
  indices van `q.items` is: juiste lengte, geen duplicaten, geldige gehele indices.
  De bestaande deelpuntberekening voor geldige permutaties blijft gelijk.
- Regressie: `acceptatie.cjs`, alle vier vaste seeds, lege lijst, `[0]`,
  `[0,0,0]`, `[-1,9,2]`, juiste volgorde en `[2,1,0]` (**0,5/1**).
- Bereik: scorerdefect. De gewone knoppen leveren steeds een volledige lijst;
  dit was geen bewezen exploit via normale leerlingbediening.
- Compatibiliteit: geldig ingevulde volgordevragen in andere banken behouden
  hun score; de historische model- en actuele browserregressies slagen.

## F2 — vg-p02: equivalente tijdseenheden worden afgewezen

- Reproductie: seed **2026**, formules `K = 4n + 2` en `K = 2n + 12`;
  leerlingantwoord `{x:'5/12 jaar', y:'22 euro'}`.
- Onafhankelijke berekening: `4n + 2 = 2n + 12`, dus `n = 5 maanden`,
  `K = 22 euro`; `5/12 jaar = 5 maanden`.
- Verwacht: **2/2**, overeenkomstig de fase-3-afspraak over maand/jaren.
- Werkelijk vóór herstel: **1/2**. Ook `5 maand` werd horizontaal afgewezen.
- Oorzaak: deze familie gaf alleen `eenheid:'maanden'` door, zonder de
  conversies/alias die wel bij `vg-c01` aanwezig waren.
- Correctie: alleen bij p02 dezelfde expliciete metadata voor `maanden`,
  `maand`, `jaar` en `jaren` toevoegen. De parser en scoregewichten wijzigen niet.
- Regressie: `acceptatie.cjs` met `5/12 jaar` en `5 maand`;
  `acceptatie-browser.py` vult `5/12 jaar` en `22 euro` in en levert via de
  knop in: **2/2**. De verkeerde dimensie blijft afgewezen.
- Opslagcompatibiliteit: geen sleutel of structuur gewijzigd. Eerder opgeslagen
  scores worden niet opnieuw berekend; bestaande resultaten blijven behouden.

## Didactische verbeterwensen, niet uitgevoerd

Dit zijn voorstellen voor afstemming met de docent, geen vastgestelde
rekenfouten en geen reden om bestaande labels stilzwijgend te wijzigen.
De 96 families zijn beoordeeld op TL-niveau, formulering, vaktaal, gegevens,
onbedoelde hints, feedback en RTTI. De gegeven aannames (ideale katrollen,
lineaire veren, symmetrische steun, constante snelheid en opgegeven g)
maken de natuurkundige antwoorden eenduidig. De algebra noemt exactheid,
vrije routes en het afzonderlijke procespunt expliciet.

| Wens | Families | Reden en eventueel vervolg |
|---|---|---|
| W1 | vg-k03 | Alleen een interval van 0,01 in plaats van 0,1 maakt de handeling niet vanzelf tot inzicht (I). Bespreek T1/T2 of een werkelijke redeneervraag. |
| W2 | vg-g03, vg-p03, kr-m04 | T2 bij een gegeven kostenformule/aflezen en R bij het berekenen van een schaaldeel hangen af van wat eerder is onderwezen. Leg het docentcriterium vast vóór herlabeling. |
| W3 | kr-h04 | De feedback met `rx·Fy − ry·Fx` is correct, maar voor TL kan een uitleg via de loodrechte component begrijpelijker zijn. Geen algemene vectoralgebra vereist in de vraag. |
| W4 | Krachtwerkvlak op 390 px | Kleine aslabels staan dicht bij de eindgetallen. Numerieke invoer en interne vergroting werken. Eventuele aanpassing van beeld/opmaak valt buiten deze opdracht. |

De feedback bij enkele eenvoudige krachtenvragen is vooral een correct
antwoord met een algemene formulehint. Meer toelichting bij een specifieke
misvatting kan nuttig zijn, maar vraagt inhoudelijke uitbreiding. De bestaande
foutanalyse groepeert op leerdoel/foutcategorie; zij diagnosticeert bij een
pijl niet afzonderlijk of juist de hoek, lengte of beginpositie de oorzaak was.
De directe beoordelingscriteria maken dat onderscheid wel.
