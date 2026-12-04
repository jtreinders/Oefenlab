import assert from 'node:assert/strict';

const lees = tekst => [...tekst.matchAll(/[−-]?\s*\d+/g)].map(([n]) => Number(n.replace('−', '-').replaceAll(' ', '')));
const waarde = (formule, x) => {
  const cijfers = lees(formule);
  if (formule.includes('(')) return cijfers[0] * (x + cijfers[1]) + (cijfers[2] ?? 0);
  return cijfers[0] * x + (cijfers[1] ?? 0);
};

export function oplossing({ id, variant, prompt, visual, velden }) {
  const cijfers = lees(prompt);
  switch (id) {
    case 'rk.b.037':
      if (variant === 'eenheid') return 60 * cijfers[0] * cijfers[1];
      if (variant === 'aanname') return 'De situatie verandert met dezelfde hoeveelheid per tijdstap.';
      assert.ok(cijfers[3] > cijfers[0]);
      return 'De uitkomst valt buiten het bereik van het model.';
    case 'rk.b.038':
      if (variant === 'herleiding') {
        return velden[0].options.find(optie => [0, 1, -3].every(x => waarde(prompt, x) === waarde(optie, x)));
      }
      {
        const [links, rechts] = prompt.split(' en ');
        return [0, 1, -3].every(x => waarde(links, x) === waarde(rechts, x)) ? 'Ja' : 'Nee';
      }
    case 'rk.b.040': {
      const afstanden = new Map(visual.kanten.flatMap(([a, b, d]) => [[a + b, d], [b + a, d]]));
      if (variant === 'verbinding') {
        const [, van, naar] = prompt.match(/van ([A-D]) rechtstreeks naar ([A-D])/);
        return afstanden.has(van + naar) ? 'Ja' : 'Nee';
      }
      if (variant === 'routegewicht') {
        const route = prompt.match(/route ([A-D](?:–[A-D])+)/)[1].split('–');
        return route.slice(1).reduce((som, knoop, i) => som + afstanden.get(route[i] + knoop), 0);
      }
      function kortste(van, gezien = []) {
        if (van === 'D') return 0;
        return Math.min(...[...'ABCD'].filter(naar => afstanden.has(van + naar) && !gezien.includes(naar))
          .map(naar => afstanden.get(van + naar) + kortste(naar, [...gezien, van])));
      }
      return kortste('A');
    }
    default:
      assert.fail(id);
  }
}
