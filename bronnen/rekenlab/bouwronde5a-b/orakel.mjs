import assert from 'node:assert/strict';

const lees = tekst => [...tekst.matchAll(/\d+(?:,\d+)?/g)].map(([n]) => Number(n.replace(',', '.')));
const afronden = aantal => Number(aantal.toFixed(1));
const trig = [
  ['overstaande', 'schuine', 'Sinus', Math.sin, Math.asin],
  ['aanliggende', 'schuine', 'Cosinus', Math.cos, Math.acos],
  ['overstaande', 'aanliggende', 'Tangens', Math.tan, Math.atan],
];

export function oplossing({ id, variant, prompt, visual }) {
  const [a, b, c] = lees(prompt);
  switch (id) {
    case 'rk.m.037':
      if (variant === 'rechte-hoek') {
        assert.ok(a + b > c);
        return a ** 2 + b ** 2 === c ** 2 ? 'Ja' : 'Nee';
      }
      assert.equal(visual.soort, 'rechthoekige-driehoek');
      return Math.sqrt(variant === 'schuine-zijde' ? a ** 2 + b ** 2 : a ** 2 - b ** 2);
    case 'rk.m.038': {
      const [boven, onder, naam, direct, inverse] = trig.find(([boven, onder]) =>
        prompt.includes(boven + ' zijde') && prompt.includes(onder + ' zijde')) ?? trig.find(([boven, onder]) =>
        prompt.includes(boven + ' en de ' + onder + ' zijde'));
      assert.ok(boven && onder);
      if (variant === 'verhouding') return naam;
      assert.ok(visual.verhouding.every(n => n > 0));
      assert.ok(Math.abs(Math.hypot(...visual.verhouding) - 1) < 1e-10);
      return afronden(variant === 'zijde' ? direct(a * Math.PI / 180) * b : inverse(a / b) * 180 / Math.PI);
    }
    case 'rk.m.040': {
      const r = prompt.includes('diameter van') ? a / 2 : a;
      const volume = variant === 'bol' ? 4 * Math.PI * r ** 3 / 3 : Math.PI * r * r * b;
      return afronden(variant === 'kegel' ? volume / 3 : volume);
    }
    case 'rk.m.041':
      if (variant === 'conventie') return b === 1024 ? 'Binair (1024 per stap)' : 'Decimaal (1000 per stap)';
      {
        const [, groot, gevraagd] = prompt.match(/^In dit systeem is 1 (\w+) .+ Hoeveel (\w+) is/);
        return gevraagd === groot ? c / b : c * b;
      }
    default:
      assert.fail(id);
  }
}
