# Integratie exacte antwoordcontrole — concept

Branch `feat/kwadratische-integratie-exact`, gebaseerd op PR #144. Geen wijzigingen aan PR #144 zelf.

## Wijzigingen
- Tekstinvoer voor exacte wortelvormen in plaats van numerieke velden.
- `exact.js` toegevoegd naast `rekenen.js`, afkomstig uit de afzonderlijke bronmodule van PR #145.
- Antwoordcontrole gebruikt `checkQuadraticAnswers` met modus `exact`; de bestaande scorefunctie blijft behouden.
- Invoer wordt per antwoordveld gelezen, lege velden worden weggelaten. Bij nul reële oplossingen kan een lege oplossingenset worden gecontroleerd; hiervoor ontbreekt nog een duidelijke leerlingbediening.

## Nog te controleren
- Uitvoerige browser- en Node-tests op deze combinatie; nog niet uitgevoerd.
- Leerlingvriendelijke uitleg van invoersyntaxis en nul-oplossingenbediening.
- Volledige regressie van alle zeven bestaande oefencategorieën.
- De exacte parser ondersteunt alleen een beperkte klasse worteluitdrukkingen.
- De methodekeuze- en grafiekmodules zijn nog niet gekoppeld.

**Niet mergen of publiceren voordat bovenstaande punten zijn opgelost en tests groen zijn.**
