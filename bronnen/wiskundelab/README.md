# Wiskundelabs (bron)

Hieruit worden de wiskundelabs gebouwd die dezelfde motor delen: Parabolenlab en de labs die daarna komen.
In `site/wiskunde/<id>.html` staat het gebouwde bestand. **Pas niet dat bestand aan, maar de bron hier.**

```
motor.js        tabs, leerpad, vragen in stappen, adaptieve hulp, slepen, Uitleg stap voor stap
sjabloon.html   kop, indeling en opmaak van elk lab
labs/<id>/      meta.json · docent.html · lab.js · (lab.css)
bouw.py         bouwt site/wiskunde/<id>.html
```

- Bouwen: `python3 bronnen/wiskundelab/bouw.py` (alles) of `python3 bronnen/wiskundelab/bouw.py pythagoraslab`.
- Controleren: `python3 bronnen/wiskundelab/bouw.py --check`. Dat meldt elk gebouwd bestand dat niet gelijk is aan de bron.
- Grafieken komen uit `site/gedeeld/grafiek.js` (`OefenGrafiek.grafiek`). Labs zonder assenstelsel (Pythagoras, Goniometrie) tekenen hun eigen SVG.

## Een lab maken
`lab.js` maakt aan het eind één object:

```js
const LAB={id:'pythagoraslab',titel:'Pythagoraslab',LEVELS,startBeeld,startCap,WALKS,renderVrij,
  leerpadNoot:'…',uitlegInfo:['vraag','antwoord'],doelen:['Je kunt …'],opRij:'<table>…</table>'};
```

- `LEVELS`: `[{id, title, desc, ex, maak}]`. `maak()` geeft een vraag terug:
  `{tag, ask, big, cap:[kop, zin], scene(fase), steps, res}`.
- Een stap is `{t, hint, tussen, type}`:
  - `type:'getal'`: `velden:[{l, a, tol}]`, `diag`, `diagFn`, `paar`, `tip` en `uit`. Een veld met `check(tekst)` en `toon` controleert zelf vrije invoer, bijvoorbeeld een formule of een wortel.
  - `type:'keuze'`: `opts:[{t, ok, f}]`.
  - `type:'teken'`: een sleeppunt.
- `scene(fase)` geeft het beeld; `fase` is het aantal afgeronde stappen. Verklap het antwoord niet voordat de stap klaar is.
- Helpers uit de motor: `rnd`, `kies`, `hussel`, `nl`, `pt`, `r1`, `r2`, `ggd`, `toon`, `caption`, `schuif`, `vrijKop`, `leegBeeld`, `lees`, `bewaar` en `TK` (slepen).

Voorstel (wacht op JT): neem `bouw.py --check` op in de workflow *Bron-outputcontrole*, zoals bij het Stoffenlab.
