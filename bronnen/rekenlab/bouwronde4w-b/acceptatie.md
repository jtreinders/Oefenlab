# Rekenlab 4W-B – bronprototype optelstrategieën en plaatswaarden

Status: **bronprototype; niet aangesloten op productie**, geen wijziging in catalogusdekking.

## `rk.g.008` – optelstrategieën
- Leerling kiest uit twee **geldige** aangeboden routes: splitsen in plaatswaardedelen of compenseren.
- Per route worden twee tussenuitkomsten én het totaal gecontroleerd.
- De twee aangeboden routes zijn per opgave daadwerkelijk verschillend; de gekozen aanpak hoeft niet vooraf gelijk te zijn aan de generatorvoorkeur.
- Een juiste keuze bewijst nog niet het **zelf bedenken, motiveren of flexibel toepassen** van een strategie. Geen volledige doelclaim.

## `rk.g.039` – decimale plaatswaarden
- Leerling levert beide uitgelijnde cijferreeksen aan, inclusief nullen op ontbrekende decimalen, naast de correcte som/het verschil.
- Berekening gebruikt gehele getallen op één decimale schaal, zodat `0,1 + 0,2` geen binaire afrondingsfout veroorzaakt.
- Ongelijke aantallen decimalen vanaf tier 3; `optellen` en `aftrekken` krijgen afzonderlijke gevallen.
- Verificatie van deze velden bewijst een getoonde uitlijning, **niet** een ongeobserveerde eigen rekenaanpak. Er is nog geen browser-UI voor cijferkolommen, foutmarkering per kolom of herstel.

## Bewijsgrenzen en integratievoorwaarden
- Beide broncontracten geven **altijd `primaryEvidenceEligible:false`** terug.
- **Niet** aangesloten op de productiegenerator, centrale corrector, versie-/historiecohorten, opslag, adaptieve voortgang of de UI.
- De testgeneratoren zijn deterministisch; **de vijf tiers zijn nog geen inhoudelijk gevalideerde progressie**. Voor volledige doelclaim is aparte vakdidactische acceptatie nodig, inclusief bruikbare zelfstandig gekozen procedures en herhaalbaar onafhankelijk bewijs.
- Bekijk voor de uiteindelijke koppeling de bestaande makers in `bronnen/rekenlab/optellen-aftrekken/rk-g-008-optellen.mjs` en `bronnen/rekenlab/bouwronde2a/rk-g-039-optellen-aftrekken.mjs`. Herschrijf hun historische modellen niet.
- Test toegankelijkheid van de voorgestelde tussenstapinvoer in Chromium én WebKit met toetsenbord/touch, foutcorrectie, hulp versus zelfstandig bewijs, hervatten en resultaatcontract. Leg het nieuwe generatorcohort vast vóór vrijgave.
- Na afzonderlijke integratie één volledige historische en parallelle browserregressie volgens de bestaande afspraken. Geen `.github/`-wijzigingen en geen sitepublicatie.

## Gerichte tests
`node --test bronnen/rekenlab/bouwronde4w-b/kern.test.mjs`

5 tiers × 128 seeds × 2 aangeboden optelroutes en × 2 decimale bewerkingen, inclusief verkeerde velden en ongeldige parameters. Gericht broncontractbewijs; geen vrijgave van `rk.g.008` of `rk.g.039` als volledig gedekt.

Relates to #815.
