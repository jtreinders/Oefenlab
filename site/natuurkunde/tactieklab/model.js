const clamp = (x, max) => Math.min(max, Math.max(0, x));
const point = (x, y) => ({x, y});

export const sports = {
  voetbal: {length: 105, width: 68, formations: {
    '4-3-3': [1, 4, 3, 3], '4-4-2': [1, 4, 4, 2], '3-5-2': [1, 3, 5, 2]
  }},
  basketbal: {length: 28, width: 15, formations: {
    '5 buiten': [2, 2, 1], '4 buiten, 1 binnen': [2, 2, 1], '2-3 zone': [3, 2]
  }},
  volleybal: {length: 18, width: 9, formations: {'Posities 1 t/m 6': [3, 3]}},
  hockey: {length: 91.4, width: 55, formations: {
    'K-1-3-3-3': [1, 1, 3, 3, 3], 'K-3-1-3-3': [1, 3, 1, 3, 3], 'K-3-4-3': [1, 3, 4, 3], 'K-1-3-4-2': [1, 1, 3, 4, 2]
  }},
  // Korfbal (IKF 2024): 40 × 20 m, twee vakken, palen op een zesde van de lengte. Alleen gebruikt door lo/korfbal.
  korfbal: {length: 40, width: 20, formations: {'2 + 2 per vak': [2, 2, 2, 2]}},
  handbal: {length: 40, width: 20, formations: {
    '6-0 verdediging': [1, 6], '5-1 verdediging': [1, 5, 1], '3-2-1 verdediging': [1, 3, 2, 1]
  }}
};

export function position(sport, x, y) {
  return point(clamp(x, sport.length), clamp(y, sport.width));
}

export function formation(sportId, name) {
  const sport = sports[sportId];
  const {length, width} = sport;
  const rows = sport.formations[name];
  const values = [];
  if (sportId === 'volleybal') {
    // De linkerhelft kijkt naar rechts. Positie 1 ligt rechtsachter, gezien vanaf de eigen achterlijn.
    [[.14,.81],[.41,.81],[.41,.5],[.41,.19],[.14,.19],[.14,.5]]
      .forEach(([x, y]) => values.push(point(x * length, y * width)));
  } else {
    rows.forEach((count, row) => {
      // Linies tot x = 0,44: de voorste linie blijft zo duidelijk vóór de middenlijn
      // en overlapt niet met de gespiegelde voorste linie van team B.
      let x = sportId === 'handbal' && row ? .22 + (row - 1) * .075 : .065 + row * .375 / (rows.length - 1);
      if (sportId === 'basketbal') x = .13 + row * .13;
      for (let i = 0; i < count; i++) {
        const y = count === 1 ? .5 : .12 + i * .76 / (count - 1);
        const depth = sportId === 'handbal' && row === 1 ? x + .32 * (.38 - Math.abs(y - .5)) : x;
        values.push(point(depth * length, y * width));
      }
    });
    // Basketbal: team A staat rond de linkerbasket (FIBA: ring op 1,575 m, driepuntslijn 6,75 m).
    // 5 buiten: alle vijf buiten de driepuntslijn (twee hoeken, twee vleugels, één bovenaan).
    // 4 buiten, 1 binnen: twee hoeken en twee spelers bovenaan buiten de lijn, speler 5 bij de bucket.
    if (sportId === 'basketbal' && name === '5 buiten') {
      [[.10,.055],[.22,.14],[.33,.5],[.22,.86],[.10,.945]]
        .forEach(([x, y], i) => { values[i] = point(x * length, y * width); });
    }
    if (sportId === 'basketbal' && name === '4 buiten, 1 binnen') {
      [[.10,.055],[.30,.30],[.30,.70],[.10,.945],[.21,.66]]
        .forEach(([x, y], i) => { values[i] = point(x * length, y * width); });
    }
  }
  const players = {};
  values.forEach((p, index) => {
    players['A' + (index + 1)] = p;
    players['B' + (index + 1)] = point(length - p.x, width - p.y);
  });
  return {...players, bal: point(length * .47, width * .51)};
}

export function withScenario(sportId, name, placements) {
  const actors = formation(sportId, name);
  for (const [id, [x, y]] of Object.entries(placements)) {
    actors[id] = position(sports[sportId], x * sports[sportId].length, y * sports[sportId].width);
  }
  return actors;
}

export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const between = (a, b, d) => point(a.x + (b.x - a.x) * d, a.y + (b.y - a.y) * d);

export function pointOnRoute(route, fraction) {
  const lengths = route.slice(1).map((end, i) => distance(route[i], end));
  let remaining = lengths.reduce((sum, length) => sum + length, 0) * clamp(fraction, 1);
  for (let i = 0; i < lengths.length; i++) {
    if (lengths[i] > 0 && remaining <= lengths[i]) return between(route[i], route[i + 1], remaining / lengths[i]);
    remaining -= lengths[i];
  }
  return route.at(-1);
}

export function sceneAt(frames, t) {
  const next = frames.findIndex(frame => frame.t > t);
  if (next === 0) return frames[0].actors;
  if (next < 0) return frames.at(-1).actors;
  const {t: start, actors: a} = frames[next - 1];
  const {t: end, actors: b} = frames[next];
  return Object.fromEntries(Object.keys(a).map(id => [id, between(a[id], b[id], (t - start) / (end - start))]));
}

export function routeScene(actors, routes, fraction) {
  return Object.fromEntries(Object.entries(actors).map(([id, p]) =>
    [id, routes[id]?.length > 1 ? pointOnRoute(routes[id], fraction) : p]));
}

export function rotate(actors, team) {
  const next = {...actors};
  for (let i = 1; i <= 6; i++) next[team + (i % 6 + 1)] = actors[team + i];
  return next;
}

export function positionOf(actors, id, home) {
  if (id === 'bal') return ballCarriers(actors)[0][0];
  const team = id[0];
  return Object.keys(home).filter(key => key.startsWith(team)).reduce((closest, key) =>
    distance(actors[id], home[key]) < distance(actors[id], home[closest]) ? key : closest, team + '1');
}

function ballCarriers(actors) {
  return Object.entries(actors).filter(([id]) => id !== 'bal')
    .sort(([, a], [, b]) => distance(actors.bal, a) - distance(actors.bal, b));
}

export function evidence(actors, selected) {
  const carriers = ballCarriers(actors);
  const [carrier, origin] = carriers[0];
  const opponents = carriers.filter(([id]) => id[0] !== carrier[0]);
  const pressure = Math.min(...opponents.map(([, p]) => distance(origin, p)));
  const target = actors[selected];
  if (carrier === selected || selected[0] !== carrier[0]) return {carrier, pressure};
  const pass = distance(origin, target);
  if (pass < .001) return {carrier, pressure, pass, lane: 0};
  const lane = Math.min(...opponents.map(([, p]) => {
    const d = ((p.x - origin.x) * (target.x - origin.x) + (p.y - origin.y) * (target.y - origin.y)) / pass ** 2;
    return distance(p, between(origin, target, clamp(d, 1)));
  }));
  return {carrier, pressure, pass, lane};
}
