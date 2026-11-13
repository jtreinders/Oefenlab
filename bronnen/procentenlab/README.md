# Procentenlab

Het lab staat in `site/wiskunde/procentenlab/` en heeft geen bouwstap.

- `kern.js` – opgaven maken en nakijken (geen DOM; werkt ook in Node).
- `beeld.js` – procentenstrook, procentbalken, lijndiagram en staafdiagram als SVG.
- `index.html` – het lab zelf, in de labstijl (`LABSTIJL.md`).

**Snelle controle** (ongeveer een seconde):

    node --test bronnen/procentenlab/kern.test.cjs

De test maakt per niveau 400 opgaven en controleert dat het antwoord goed wordt gerekend,
dat elke bekende denkfout eigen feedback krijgt en dat het beeld het antwoord niet verklapt.
