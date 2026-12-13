// Opstellingen tegenover elkaar, zones en overtal/ondertal.
// Elke opstelling staat in eigen coördinaten: het eigen doel links (x = 0), aanvallen naar rechts.
// x en y zijn fracties van veldlengte en veldbreedte; y = 0 is de linkerkant van het team (boven in beeld).
// Team A gebruikt de coördinaten zoals ze zijn, team B gespiegeld (x → 1 − x, y → 1 − y).
import {sports, rotate} from './model.js';

const P = (nummer, x, y, rol) => ({nummer, x, y, rol});

const voetbal = {
  '4-4-2': {soort:'beide', bal:4, linies:[[2,3,4,5],[7,6,8,11],[9,10]], spelers:[
    P(1,.05,.5,'keeper'), P(2,.23,.86,'rechtsback'), P(3,.20,.62,'centrale verdediger'), P(4,.20,.38,'centrale verdediger'), P(5,.23,.14,'linksback'),
    P(6,.45,.58,'centrale middenvelder'), P(8,.45,.42,'centrale middenvelder'), P(7,.46,.86,'rechtermiddenvelder'), P(11,.46,.14,'linkermiddenvelder'),
    P(9,.70,.42,'spits'), P(10,.70,.58,'spits')]},
  '4-3-3': {soort:'beide', bal:4, linies:[[2,3,4,5],[8,6,10],[7,9,11]], driehoeken:[[4,6,10],[3,6,8],[5,10,11],[2,8,7]], spelers:[
    P(1,.05,.5,'keeper'), P(2,.23,.86,'rechtsback'), P(3,.20,.62,'centrale verdediger'), P(4,.20,.38,'centrale verdediger'), P(5,.23,.14,'linksback'),
    P(6,.40,.5,'controleur'), P(8,.52,.62,'middenvelder rechts'), P(10,.57,.36,'aanvallende middenvelder'),
    P(7,.72,.88,'rechtsbuiten'), P(9,.74,.5,'spits'), P(11,.72,.12,'linksbuiten')]},
  '3-5-2': {soort:'beide', bal:3, linies:[[2,3,4],[7,8,6,10,5],[9,11]], spelers:[
    P(1,.05,.5,'keeper'), P(2,.21,.65,'centrale verdediger rechts'), P(3,.19,.5,'centrale verdediger'), P(4,.21,.35,'centrale verdediger links'),
    P(5,.48,.10,'linkerwingback'), P(7,.48,.90,'rechterwingback'), P(6,.41,.5,'controleur'), P(8,.52,.62,'middenvelder rechts'), P(10,.52,.38,'middenvelder links'),
    P(9,.70,.42,'spits'), P(11,.70,.58,'spits')]}
};

const hockey = {
  '4-3-3': {soort:'beide', bal:3, linies:[[2,3,4,5],[6,7,8],[9,10,11]], driehoeken:[[3,7,6],[4,7,8],[2,6,9],[5,8,11]], spelers:[
    P(1,.04,.5,'keeper'), P(2,.23,.14,'linksachter'), P(3,.20,.38,'centrale verdediger'), P(4,.20,.62,'centrale verdediger'), P(5,.23,.86,'rechtsachter'),
    P(6,.46,.38,'middenvelder links'), P(7,.41,.5,'centrale middenvelder'), P(8,.46,.62,'middenvelder rechts'),
    P(9,.72,.13,'linksbuiten'), P(10,.74,.5,'midvoor'), P(11,.72,.87,'rechtsbuiten')]},
  '4-4-2': {soort:'beide', bal:3, linies:[[2,3,4,5],[6,7,8,9],[10,11]], spelers:[
    P(1,.04,.5,'keeper'), P(2,.23,.14,'linksachter'), P(3,.20,.38,'centrale verdediger'), P(4,.20,.62,'centrale verdediger'), P(5,.23,.86,'rechtsachter'),
    P(6,.46,.14,'linkermiddenvelder'), P(7,.45,.42,'centrale middenvelder'), P(8,.45,.58,'centrale middenvelder'), P(9,.46,.86,'rechtermiddenvelder'),
    P(10,.70,.42,'spits'), P(11,.70,.58,'spits')]},
  '3-4-3': {soort:'beide', bal:3, linies:[[2,3,4],[5,6,7,8],[9,10,11]], spelers:[
    P(1,.04,.5,'keeper'), P(2,.22,.36,'verdediger links'), P(3,.19,.5,'centrale verdediger'), P(4,.22,.64,'verdediger rechts'),
    P(5,.48,.12,'linkermiddenvelder'), P(6,.44,.40,'centrale middenvelder'), P(7,.44,.60,'centrale middenvelder'), P(8,.48,.88,'rechtermiddenvelder'),
    P(9,.72,.15,'linksbuiten'), P(10,.74,.5,'midvoor'), P(11,.72,.85,'rechtsbuiten')]}
};

// Basketbal: de ring ligt 1,575 m van de achterlijn (FIBA).
const basketbal = {
  '5 buiten': {soort:'aanval', bal:1, spelers:[
    P(1,.68,.5,'spelverdeler bovenaan'), P(2,.79,.86,'vleugel rechts'), P(3,.79,.14,'vleugel links'), P(4,.95,.955,'hoek rechts'), P(5,.95,.045,'hoek links')]},
  '4 buiten, 1 binnen': {soort:'aanval', bal:1, spelers:[
    P(1,.66,.34,'guard links'), P(2,.66,.66,'guard rechts'), P(3,.95,.05,'hoek links'), P(4,.95,.95,'hoek rechts'), P(5,.86,.62,'binnenspeler')]},
  'Mandekking': {soort:'verdediging', bal:null, mandekking:true, spelers:[]},
  '2-3 zone': {soort:'verdediging', bal:null, spelers:[
    P(1,.27,.38,'voorste verdediger'), P(2,.27,.62,'voorste verdediger'), P(3,.14,.24,'achterste verdediger'), P(4,.14,.76,'achterste verdediger'), P(5,.08,.5,'center')]}
};

// Handbal: posities in meter rond het doel (40 × 20 m), daarna omgezet naar fracties.
const rond = (r, hoek) => [r * Math.cos(hoek * Math.PI / 180) / 40, (10 + r * Math.sin(hoek * Math.PI / 180)) / 20];
const verdediger = (nummer, r, hoek, rol) => P(nummer, ...rond(r, hoek), rol);
const aanvaller = (nummer, r, hoek, rol) => { const [x, y] = rond(r, hoek); return P(nummer, 1 - x, y, rol); };
const handbal = {
  '3-3 aanval': {soort:'aanval', bal:4, spelers:[
    P(1,.02,.5,'keeper'), P(2,.96,.06,'linkerhoek'), aanvaller(3,12,-40,'linkeropbouw'), aanvaller(4,12,0,'middenopbouw'),
    aanvaller(5,12,40,'rechteropbouw'), P(6,.96,.94,'rechterhoek'), aanvaller(7,6.2,0,'cirkelspeler')]},
  '2-4 aanval': {soort:'aanval', bal:3, spelers:[
    P(1,.02,.5,'keeper'), P(2,.96,.06,'linkerhoek'), aanvaller(3,12,-22,'opbouw links'), aanvaller(5,12,22,'opbouw rechts'),
    P(6,.96,.94,'rechterhoek'), aanvaller(4,6.6,-25,'cirkelspeler'), aanvaller(7,6.6,25,'cirkelspeler')]},
  '6-0 verdediging': {soort:'verdediging', bal:null, spelers:[
    P(1,.02,.5,'keeper'), verdediger(2,6.8,-75,'buitenverdediger'), verdediger(3,6.8,-45,'halfverdediger'), verdediger(4,6.8,-15,'middenverdediger'),
    verdediger(5,6.8,15,'middenverdediger'), verdediger(6,6.8,45,'halfverdediger'), verdediger(7,6.8,75,'buitenverdediger')]},
  '5-1 verdediging': {soort:'verdediging', bal:null, spelers:[
    P(1,.02,.5,'keeper'), verdediger(2,6.8,-72,'buitenverdediger'), verdediger(3,6.8,-36,'halfverdediger'), verdediger(4,7.6,0,'middenverdediger'),
    verdediger(5,6.8,36,'halfverdediger'), verdediger(6,6.8,72,'buitenverdediger'), verdediger(7,9.6,0,'voorste verdediger')]},
  '3-2-1 verdediging': {soort:'verdediging', bal:null, spelers:[
    P(1,.02,.5,'keeper'), verdediger(2,6.5,-55,'buitenverdediger'), verdediger(3,7.5,0,'middenverdediger'), verdediger(4,6.5,55,'buitenverdediger'),
    verdediger(5,10,-36,'halfverdediger'), verdediger(6,10,36,'halfverdediger'), verdediger(7,9.6,0,'voorste verdediger')]}
};

// Volleybal: speler i begint op positie i. Rollen: SV spelverdeler, P passer-loper, M midden, D diagonaal.
const plekken = [[.14,.81],[.41,.81],[.41,.5],[.41,.19],[.14,.19],[.14,.5]];
const volley = rollen => ({soort:'beide', bal:null, spelers:plekken.map(([x, y], i) => P(i + 1, x, y, rollen[i]))});
const volleybal = {
  '5-1': volley(['SV','P','M','D','P','M']),
  '4-2': volley(['SV','P','M','SV','P','M'])
};

export const rolnamen = {SV:'spelverdeler', P:'passer-loper', M:'middenaanvaller', D:'diagonaal'};
export const shapes = {voetbal, hockey, basketbal, handbal, volleybal};
export const keeper = {voetbal:true, hockey:true, handbal:true};

export function opties(sportId, team) {
  const all = Object.entries(shapes[sportId]);
  const soort = team === 'A' ? 'aanval' : 'verdediging';
  return all.filter(([, shape]) => shape.soort === 'beide' || shape.soort === soort).map(([name]) => name);
}

const ring = sport => ({x: sport.length - 1.575, y: sport.width / 2});

// Bouw beide teams. nameB mag ontbreken: dan staat alleen team A op het bord.
export function matchup(sportId, nameA, nameB, {rotA = 0, rotB = 0} = {}) {
  const sport = sports[sportId];
  const actors = {}, roles = {}, names = {};
  const place = (team, shape) => {
    for (const p of shape.spelers) {
      const id = team + p.nummer;
      const x = team === 'A' ? p.x : 1 - p.x;
      const y = team === 'A' ? p.y : 1 - p.y;
      actors[id] = {x: x * sport.length, y: y * sport.width};
      roles[id] = p.rol;
    }
  };
  const shapeA = shapes[sportId][nameA];
  place('A', shapeA);
  const shapeB = nameB ? shapes[sportId][nameB] : null;
  if (shapeB?.mandekking) {
    // Elke verdediger staat tussen zijn aanvaller en de basket, op ongeveer een kwart van de afstand.
    const r = ring(sport);
    for (const p of shapeA.spelers) {
      const a = actors['A' + p.nummer];
      const d = Math.hypot(r.x - a.x, r.y - a.y), f = Math.min(.6, Math.max(1.3 / d, .26));
      actors['B' + p.nummer] = {x: a.x + f * (r.x - a.x), y: a.y + f * (r.y - a.y)};
      roles['B' + p.nummer] = 'dekt ' + p.nummer;
    }
  } else if (shapeB) place('B', shapeB);
  let result = actors;
  for (let i = 0; i < rotA; i++) result = rotate(result, 'A');
  if (shapeB) for (let i = 0; i < rotB; i++) result = rotate(result, 'B');
  for (const id of Object.keys(result)) names[id] = roles[id];
  const holder = shapeA.bal ? result['A' + shapeA.bal] : sportId === 'volleybal' ? {x: sport.length * .3, y: sport.width * .62} : result.A1;
  return {actors: {...result, bal: {x: holder.x + sport.length * .025, y: holder.y + sport.width * .045}}, roles: names};
}

// ---------- zones ----------
const kanalen = ['Links', 'Centrum', 'Rechts'];
const vakken = ['eigen derde', 'middenveld', 'laatste derde'];

function segmentDistance(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const t = dx || dy ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy))) : 0;
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

export function zoneLayout(sportId) {
  const sport = sports[sportId];
  const {length: L, width: W} = sport;
  if (sportId === 'voetbal' || sportId === 'hockey') {
    const names = [], labels = [];
    for (let v = 0; v < 3; v++) for (let k = 0; k < 3; k++) {
      names.push(`${kanalen[k]} · ${vakken[v]}`);
      labels.push({x: (v + .5) * L / 3, y: (k + .5) * W / 3});
    }
    return {names, labels, lines:[[[L/3,0],[L/3,W]],[[2*L/3,0],[2*L/3,W]],[[0,W/3],[L,W/3]],[[0,2*W/3],[L,2*W/3]]], circles:[]};
  }
  if (sportId === 'basketbal') {
    const r = ring(sport);
    return {names:['Linkerkant, buiten', 'Midden, buiten', 'Rechterkant, buiten', 'Bij de basket'],
      labels:[{x:L*.70,y:W*.12},{x:L*.66,y:W*.5},{x:L*.70,y:W*.88},{x:r.x-2.6,y:r.y}],
      lines:[[[L/2,W/3],[L,W/3]],[[L/2,2*W/3],[L,2*W/3]],[[L/2,0],[L/2,W]]], circles:[{x:r.x,y:r.y,r:4.9}]};
  }
  if (sportId === 'handbal') {
    const names = [], labels = [];
    for (const [d, afstand] of [[0,'op afstand'],[1,'bij de cirkel']]) for (let k = 0; k < 3; k++) {
      names.push(`${kanalen[k]} ${afstand}`);
      labels.push({x: d ? L - 4.2 : L - 12.5, y: (k + .5) * W / 3});
    }
    return {names, labels, lines:[[[L/2,W/3],[L,W/3]],[[L/2,2*W/3],[L,2*W/3]],[[L/2,0],[L/2,W]]], circles:[]};
  }
  // volleybal: drie stroken aan het net, vanaf team A gezien.
  return {names:['Links aan het net (positie 4)', 'Midden aan het net (positie 3)', 'Rechts aan het net (positie 2)'],
    labels:[{x:L/2,y:W/6},{x:L/2,y:W/2},{x:L/2,y:5*W/6}],
    lines:[[[L/2-3,W/3],[L/2+3,W/3]],[[L/2-3,2*W/3],[L/2+3,2*W/3]]], circles:[]};
}

// Geeft de zone van een punt, of −1 als het punt in geen enkele zone ligt.
export function zoneOf(sportId, p) {
  const {length: L, width: W} = sports[sportId];
  const k = Math.min(2, Math.max(0, Math.floor(p.y / (W / 3))));
  if (sportId === 'voetbal' || sportId === 'hockey') return Math.min(2, Math.max(0, Math.floor(p.x / (L / 3)))) * 3 + k;
  if (sportId === 'basketbal') {
    if (p.x < L / 2) return -1;
    const r = ring(sports[sportId]);
    return Math.hypot(p.x - r.x, p.y - r.y) < 4.9 ? 3 : k;
  }
  if (sportId === 'handbal') {
    if (p.x < L / 2) return -1;
    const d = segmentDistance(p, {x:L, y:W/2 - 1.5}, {x:L, y:W/2 + 1.5});
    return (d < 9 ? 3 : 0) + k;
  }
  return Math.abs(p.x - L / 2) <= 3.2 ? k : -1;
}

const front = (sportId, p) => Math.abs(p.x - sports[sportId].length / 2) < sports[sportId].length * .2;

// Telt per zone de spelers van A en B. Keepers tellen niet mee.
// Volleybal: aanvallers van A aan het net (geen spelverdeler) tegen blokkers van B aan het net.
export function zoneCounts(sportId, actors, roles = {}) {
  const layout = zoneLayout(sportId);
  const counts = layout.names.map((naam, index) => ({index, naam, a: 0, b: 0}));
  for (const [id, p] of Object.entries(actors)) {
    if (id === 'bal' || (keeper[sportId] && id.slice(1) === '1')) continue;
    if (sportId === 'volleybal') {
      if (!front(sportId, p)) continue;
      if (id[0] === 'A' && roles[id] === 'SV') continue;
      const k = Math.min(2, Math.max(0, Math.floor(p.y / (sports[sportId].width / 3))));
      counts[k][id[0] === 'A' ? 'a' : 'b']++;
      continue;
    }
    const zone = zoneOf(sportId, p);
    if (zone >= 0) counts[zone][id[0] === 'A' ? 'a' : 'b']++;
  }
  for (const c of counts) {
    c.verschil = c.a - c.b;
    c.oordeel = c.verschil > 0 ? 'overtal' : c.verschil < 0 ? 'ondertal' : 'gelijk';
  }
  return counts;
}

export function zoneZin(c) {
  const stand = `A ${c.a} tegen ${c.b} B`;
  if (c.a === 0 && c.b === 0) return `${c.naam}: niemand.`;
  return `${c.naam}: ${stand}, ${c.oordeel === 'gelijk' ? 'gelijk' : c.oordeel + ' voor A'}.`;
}

// Afstand van punt p tot het lijnstuk van a naar b (in meter).
export const lijnAfstand = (p, a, b) => segmentDistance(p, a, b);

// Kortste afstand van een tegenstander tot de passlijn van speler van naar speler naar.
export function passLane(actors, van, naar) {
  const team = van[0];
  const a = actors[van], b = actors[naar];
  return Math.min(Infinity, ...Object.entries(actors).filter(([id]) => id !== 'bal' && id[0] !== team)
    .map(([, p]) => segmentDistance(p, a, b)));
}
