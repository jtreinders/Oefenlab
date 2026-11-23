const weekdag = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
const maandOffset = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];

function kalender(vraag) {
  const [jaar, maand, dag] = vraag.visual.start.split('-').map(Number);
  let j = jaar;
  let m = maand;
  let d = dag;
  const dagenInMaand = () => [31, j % 4 === 0 && (j % 100 !== 0 || j % 400 === 0) ? 29 : 28,
    31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  for (let i = 0; i < vraag.visual.dagen; i++) {
    if (d++ < dagenInMaand()) continue;
    d = 1;
    if (++m <= 12) continue;
    m = 1;
    j++;
  }
  // Sakamoto's weekdagformule. Er is geen Date-object of kalender uit de maker nodig.
  const y = m < 3 ? j - 1 : j;
  const w = (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + maandOffset[m - 1] + d) % 7;
  return {
    ...(vraag.tier > 1 ? { dag: d, maand: m } : {}),
    ...(vraag.tier >= 4 ? { jaar: j } : {}),
    weekdag: weekdag[w],
  };
}

export function minuten(moment) {
  const [, dag, uur, minuut] = /^(Vandaag|Morgen) (\d\d):(\d\d)$/i.exec(moment);
  return Number(uur) * 60 + Number(minuut) + (dag.toLowerCase() === 'morgen' ? 1440 : 0);
}

function dienstregeling(vraag) {
  const [vanaf, tot] = vraag.prompt.match(/(?:vandaag|morgen) \d\d:\d\d/g).map(minuten);
  const geschikt = vraag.visual.tafels[0].rows.filter(([, vertrek, aankomst]) => minuten(vertrek) >= vanaf && minuten(aankomst) <= tot);
  geschikt.sort((a, b) => minuten(a[1]) - minuten(b[1]));
  return {
    rit: geschikt[0]?.[0] ?? 'Geen passende rit',
    ...(vraag.tier > 1 ? { wachten: geschikt.length ? minuten(geschikt[0][1]) - vanaf : '' } : {}),
  };
}

function analoogNaarDigitaal(vraag) {
  const { stand } = vraag.visual;
  const wandeltijd = stand % 60;
  const wijzeruur = (stand - wandeltijd) / 60;
  const tweedeHelft = /middag|avond/.test(vraag.prompt);
  const uur = wijzeruur + (tweedeHelft ? 12 : 0);
  return { tijd: `${('0' + uur).slice(-2)}:${('0' + wandeltijd).slice(-2)}` };
}

function hoogte(vraag) {
  const { figuur, lijnen, eenheid } = vraag.visual;
  const [a, b] = figuur;
  const richting = b.map((component, i) => component - a[i]);
  function haaks({punten: [voet, top]}) {
    return richting.reduce((inner, v, i) => inner + v * (top[i] - voet[i]), 0) === 0;
  }
  const loodlijn = lijnen.find(haaks);
  const [voet, top] = loodlijn.punten;
  const dubbeleOppervlakte = figuur.reduce((som, [x, y], i) => {
    const [nx, ny] = figuur[(i + 1) % figuur.length];
    return som + x * ny - y * nx;
  }, 0);
  return {
    hoogtelijn: loodlijn.label,
    ...(vraag.tier >= 3 ? { hoogte: Math.hypot(...voet.map((v, i) => v - top[i])) } : {}),
    oppervlakte: Math.abs(dubbeleOppervlakte) / 2,
    eenheid: eenheid + '²',
  };
}

function vakjes([a, b, w, h]) {
  const cellen = [];
  for (let x = a; x < a + w; x++) {
    for (let y = b; y < b + h; y++) cellen.push(`${x},${y}`);
  }
  return cellen;
}

function inkeping({visual: {geheel, uitsparing, plannen, eenheid}}) {
  const alle = vakjes(geheel);
  const buiten = new Set(vakjes(uitsparing));
  const gekleurd = alle.filter(cel => !buiten.has(cel));
  const totaal = gekleurd.length;
  if (!plannen.length) return [{a: alle.length, b: buiten.size, totaal, eenheid: eenheid + '²'}];
  return plannen.flatMap(plan => {
    const a = vakjes(plan.a);
    const b = vakjes(plan.b);
    const dekking = [...a, ...b];
    return dekking.length === totaal && gekleurd.every(cel => dekking.includes(cel))
      ? [{indeling: plan.id, a: a.length, b: b.length, totaal, eenheid: eenheid + '²'}] : [];
  });
}

export function orakel(vraag) {
  switch (vraag.variant) {
    case 'aflezen': return [analoogNaarDigitaal(vraag)];
    case 'instellen': {
      const [, digitaal] = /(\d\d:\d\d)/.exec(vraag.prompt);
      const [u, m] = digitaal.split(':').map(Number);
      return [{stand: (u % 12) * 60 + m}];
    }
    case 'kalender': return [kalender(vraag)];
    case 'dienstregeling': return [dienstregeling(vraag)];
    case 'driehoek': case 'parallellogram': return [hoogte(vraag)];
    case 'ontleden': case 'aanvullen': return inkeping(vraag);
    default: throw new Error('Geen orakel voor ' + vraag.variant);
  }
}
