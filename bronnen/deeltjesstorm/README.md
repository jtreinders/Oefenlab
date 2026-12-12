# Deeltjesstorm (verborgen spel)

Verborgen schietspel op `site/deeltjesstorm/`. Er is bewust **geen tegel** in `onderdelen.js` en de pagina heeft `noindex`: wie het adres kent, kan spelen.

## Bestanden in `site/deeltjesstorm/`

- `index.html` – pagina met het canvas.
- `data.js` – alle inhoud: atomen, moleculen, vijanden, eindbazen, molecuulboek, werelden en levels. Levels zijn lijsten van regels `[tijd, patroon, opties]`.
- `spel.js` – de spelmotor.
- `vragen.js` – meerkeuzevragen voor de herkansing. **Niet met de hand aanpassen**; maak opnieuw met:

```
node bronnen/deeltjesstorm/vragen-maken.js site/toetslab/banken site/deeltjesstorm/vragen.js
```

Het script neemt alleen meerkeuzevragen zonder beeld uit de Oefentoetsen-banken per wereld (zie `WERELD` in het script).

## Bewuste afwijkingen van AGENTS.md

- Donker speelveld (zoals de ruimtescènes in Gravitatie).
- Het spel is een canvas en daarmee niet met een schermlezer te spelen; de bediening staat in het `aria-label`.
- Opslag in `localStorage` onder de sleutel `deeltjesstorm_opslag`.
