/* =====================================================================
   Organische naamgeving (havo/vwo) – het model
   Een structuur (keten met zijgroepen en karakteristieke groepen) krijgt
   hier zijn systematische naam: hoofdgroep, hoofdketen, nummering,
   voorvoegsels. Ook: naam nakijken met uitleg, molecuulformule en
   vraaggeneratoren. Geen DOM.
   ===================================================================== */

export const STAM = ['', 'meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec', 'undec', 'dodec'];
export const MULT = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa'];
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const sub = n => n === 1 ? '' : String(n).split('').map(d => SUB[d]).join('');

/* zijgroepen en karakteristieke groepen zoals de bouwer en de generatoren ze gebruiken */
export const ALKYL = {me: 1, et: 2, pr: 3};
export const ESTER = {OMe: 1, OEt: 2, OPr: 3, OBu: 4};
export const HALOGEEN = {F: 'fluor', Cl: 'chloor', Br: 'broom', I: 'jood'};
export const GROEPEN = [
  ['me', 'methyl (–CH₃)'], ['et', 'ethyl (–C₂H₅)'], ['pr', 'propyl (–C₃H₇)'],
  ['F', 'fluor (–F)'], ['Cl', 'chloor (–Cl)'], ['Br', 'broom (–Br)'], ['I', 'jood (–I)'],
  ['OH', 'hydroxyl (–OH)'], ['NH2', 'amino (–NH₂)'], ['O', 'dubbel gebonden O (=O)'],
  ['OMe', 'O–methyl (ester)'], ['OEt', 'O–ethyl (ester)'], ['OPr', 'O–propyl (ester)'], ['OBu', 'O–butyl (ester)'],
];
const VALENTIE = g => g === 'O' ? 2 : 1;

/* uitgangen, van hoog naar laag (zoals in de tabel met karakteristieke groepen) */
export const HOOFD = [
  {id: 'zuur', uitgang: 'zuur', voor: null, klasse: 'alkaanzuur', groep: '–COOH (carboxylgroep)'},
  {id: 'ester', uitgang: 'oaat', voor: null, klasse: 'ester', groep: '–COO– (estergroep)'},
  {id: 'al', uitgang: 'al', voor: 'oxo', klasse: 'aldehyde (alkanal)', groep: '–CHO (aldehyde: C=O aan het eind)'},
  {id: 'on', uitgang: 'on', voor: 'oxo', klasse: 'keton (alkanon)', groep: 'C=O in de keten (keton)'},
  {id: 'ol', uitgang: 'ol', voor: 'hydroxy', klasse: 'alkanol', groep: '–OH (hydroxylgroep)'},
  {id: 'amine', uitgang: 'amine', voor: 'amino', klasse: 'amine', groep: '–NH₂ (aminogroep)'},
];
const hoofdInfo = id => HOOFD.find(h => h.id === id);

/* =====================================================================
   Van beschrijving naar molecuulgraaf
   spec = {n, bindingen: {i: orde} (binding tussen Ci en Ci+1), groepen: [{p, g}]}
   ===================================================================== */
export function graaf(spec) {
  const at = [], bond = [];
  const nieuw = () => (at.push({nb: [], grp: []}), at.length - 1);
  const verbind = (a, b, o) => { bond.push({a, b, o}); at[a].nb.push({b, o}); at[b].nb.push({b: a, o}); };
  for (let i = 0; i < spec.n; i++) nieuw();
  for (let i = 1; i < spec.n; i++) verbind(i - 1, i, (spec.bindingen || {})[i] || 1);
  const takken = [];
  for (const {p, g} of spec.groepen || []) {
    const a = p - 1;
    if (ALKYL[g]) { let v = a; const tak = []; for (let k = 0; k < ALKYL[g]; k++) { const c = nieuw(); verbind(v, c, 1); tak.push(c); v = c; } takken.push({p, g, atomen: tak}); }
    else at[a].grp.push(g);
  }
  return {at, bond, takken};
}
const orde = (G, a, b) => (G.at[a].nb.find(x => x.b === b) || {}).o || 0;
const cBuren = (G, a) => G.at[a].nb.length;
export const bezet = (G, a) => G.at[a].nb.reduce((t, x) => t + x.o, 0) + G.at[a].grp.reduce((t, g) => t + VALENTIE(g), 0);

/* controle: kan dit molecuul bestaan, en valt het binnen de examenstof? */
export function controleer(spec) {
  if (!(spec.n >= 1 && spec.n <= 12)) return 'Kies een keten van 1 tot 12 C-atomen.';
  for (const {p} of spec.groepen || []) if (!(p >= 1 && p <= spec.n)) return 'Een groep staat op een C-atoom dat niet bestaat.';
  const G = graaf(spec);
  for (let a = 0; a < G.at.length; a++) {
    const x = G.at[a], g = x.grp, cn = a < spec.n ? `C${a + 1}` : 'een C-atoom';
    if (bezet(G, a) > 4) return `${cn} heeft meer dan vier bindingen. Een C-atoom heeft er precies vier.`;
    const O = g.filter(v => v === 'O').length, OH = g.filter(v => v === 'OH').length, OR = g.filter(v => ESTER[v]).length;
    if (O > 1) return `${cn} heeft twee dubbel gebonden O-atomen. Dat valt buiten deze stof (zoals CO₂).`;
    if (OR && !O) return `${cn} heeft een O–alkylgroep zonder =O ernaast. Dat is een ether; ethers hoef je niet te benoemen. Zet ook een =O op hetzelfde C-atoom voor een ester.`;
    if (OR > 1 || (OR && OH)) return `Op ${cn} staan te veel groepen met O.`;
    if (O && g.some(v => v !== 'O' && v !== 'OH' && !ESTER[v])) return `Een C=O met een ${g.find(v => v !== 'O' && v !== 'OH' && !ESTER[v]) === 'NH2' ? 'NH₂-groep (amide)' : 'halogeen'} op hetzelfde C-atoom valt buiten de examenstof.`;
    if (O && (OH || OR) && cBuren(G, a) > 1) return `${cn} heeft een =O en een –O–, maar zit midden in de keten. Een zuur- of estergroep zit altijd aan het eind.`;
    if (!O && OH > 1) return `${cn} heeft twee OH-groepen. Zo'n stof is niet stabiel: zet de OH-groepen op verschillende C-atomen.`;
    if (OH && !O && x.nb.some(y => y.o > 1)) return `De OH-groep staat op een C-atoom met een dubbele binding. Zo'n stof (een enol) is niet stabiel.`;
    if (O && x.nb.some(y => y.o > 1)) return `${cn} heeft een C=O én een C=C. Dat valt buiten de examenstof.`;
  }
  for (let i = 1; i < spec.n; i++) if (((spec.bindingen || {})[i] || 1) > 1 && ((spec.bindingen || {})[i + 1] || 1) > 1) return `C${i + 1} heeft twee meervoudige bindingen naast elkaar. Dat valt buiten de examenstof.`;
  return '';
}

/* molecuulformule: C, H, dan de rest op alfabet */
export function formule(spec) {
  const G = graaf(spec), tel = {C: G.at.length, H: 0};
  const plus = (e, k = 1) => tel[e] = (tel[e] || 0) + k;
  G.at.forEach((x, a) => {
    plus('H', 4 - bezet(G, a));
    for (const g of x.grp) {
      if (g === 'OH') { plus('O'); plus('H'); } else if (g === 'NH2') { plus('N'); plus('H', 2); } else if (g === 'O') plus('O');
      else if (ESTER[g]) { plus('O'); plus('C', ESTER[g]); plus('H', 2 * ESTER[g] + 1); } else plus(g);
    }
  });
  const volg = ['C', 'H', ...Object.keys(tel).filter(e => e !== 'C' && e !== 'H').sort()];
  return {tel, tekst: volg.map(e => e + sub(tel[e])).join('')};
}

/* =====================================================================
   Naamgeving
   ===================================================================== */
function analyse(G) {
  // hoofdgroep-eenheden: per C-atoom met C=O, of per OH/NH2
  const eenheden = {};
  const voeg = (id, a) => (eenheden[id] ||= []).push(a);
  G.at.forEach((x, a) => {
    const O = x.grp.includes('O');
    if (O && x.grp.includes('OH')) voeg('zuur', a);
    else if (O && x.grp.some(v => ESTER[v])) voeg('ester', a);
    else if (O) voeg(cBuren(G, a) <= 1 ? 'al' : 'on', a);
    else { x.grp.filter(v => v === 'OH').forEach(() => voeg('ol', a)); x.grp.filter(v => v === 'NH2').forEach(() => voeg('amine', a)); }
  });
  const hoofd = HOOFD.find(h => eenheden[h.id])?.id || null;
  return {eenheden, hoofd};
}
function paden(G) {
  const n = G.at.length, uit = [];
  for (let s = 0; s < n; s++) {
    // diepte-eerst vanaf s; elke route naar een atoom t ≥ s is een pad (boom, dus uniek)
    const stapel = [[s, [s]]];
    while (stapel.length) {
      const [a, pad] = stapel.pop();
      if (pad.at(-1) >= s) uit.push(pad);
      for (const {b} of G.at[a].nb) if (!pad.includes(b)) stapel.push([b, [...pad, b]]);
    }
  }
  return uit.filter(p => p[0] <= p.at(-1));
}
const vergelijk = (x, y) => { for (let i = 0; i < Math.max(x.length, y.length); i++) { if (x[i] === undefined) return -1; if (y[i] === undefined) return 1; if (x[i] !== y[i]) return x[i] - y[i]; } return 0; };
const alfa = (a, b) => a.localeCompare(b, 'nl');

/* zijgroepen langs een keten (in nummervolgorde) */
function zijgroepen(G, keten, hoofd, eenheden) {
  const inKeten = new Set(keten), items = [];
  let fout = '';
  keten.forEach((a, i) => {
    const loc = i + 1;
    for (const {b, o} of G.at[a].nb) {
      if (inKeten.has(b)) continue;
      // de zijtak moet een onvertakte alkylgroep zijn zonder groepen en zonder meervoudige binding
      let v = a, w = b, k = 0, goed = o === 1;
      while (true) {
        k++; if (G.at[w].grp.length) goed = false;
        const verder = G.at[w].nb.filter(x => x.b !== v);
        if (verder.length > 1) goed = false;
        if (verder.length !== 1) break;
        if (verder[0].o > 1) goed = false;
        v = w; w = verder[0].b;
      }
      if (!goed || k > 4) fout = 'Een zijtak is vertakt of heeft een eigen karakteristieke groep of meervoudige binding. Zulke namen hoef je niet te kennen.';
      items.push({loc, naam: STAM[k] + 'yl', soort: 'alkyl', k});
    }
    const g = G.at[a].grp, isHoofdC = (hoofd === 'zuur' || hoofd === 'ester' || hoofd === 'al' || hoofd === 'on') && eenheden[hoofd]?.includes(a);
    for (const v of g) {
      if (HALOGEEN[v]) items.push({loc, naam: HALOGEEN[v], soort: 'halogeen'});
      else if (v === 'NH2' && hoofd !== 'amine') items.push({loc, naam: 'amino', soort: 'groep'});
      else if (v === 'OH' && !g.includes('O') && hoofd !== 'ol') items.push({loc, naam: 'hydroxy', soort: 'groep'});
      else if (v === 'O' && !isHoofdC && !g.includes('OH') && !g.some(x => ESTER[x])) items.push({loc, naam: 'oxo', soort: 'groep'});
    }
  });
  return {items, fout};
}
function beschrijf(G, keten, hoofd, eenheden) {
  const pos = new Map(keten.map((a, i) => [a, i + 1]));
  const suf = hoofd ? eenheden[hoofd].filter(a => pos.has(a)).map(a => pos.get(a)).sort((x, y) => x - y) : [];
  const een = [], yn = [];
  for (let i = 1; i < keten.length; i++) { const o = orde(G, keten[i - 1], keten[i]); if (o === 2) een.push(i); if (o === 3) yn.push(i); }
  const {items, fout} = zijgroepen(G, keten, hoofd, eenheden);
  const pre = items.map(x => x.loc).sort((x, y) => x - y);
  const alf = [...items].sort((x, y) => alfa(x.naam, y.naam) || x.loc - y.loc).map(x => x.loc);
  return {suf, uns: [...een, ...yn].sort((x, y) => x - y), een, yn, pre, alf, items, fout};
}

/* de naam opbouwen uit een beschrijving; met of zonder plaatsnummers */
function bouwNaam(n, d, hoofd, metNummers, esterAlkyl, kort = true) {
  // kort: nummers weglaten die altijd 1 zijn (ethenol-achtige korte ketens: 1,2-dichlooretheen, 2-chloorethanol)
  const enkelMB = d.een.length + d.yn.length === 1, loc = l => metNummers && !(kort && n <= 3 && enkelMB && !hoofd) ? `-${l.join(',')}-` : '';
  // voorvoegsels
  const groepen = {};
  for (const x of d.items) (groepen[x.naam] ||= []).push(x.loc);
  const voor = Object.keys(groepen).sort(alfa).map(k => `${metNummers ? groepen[k].sort((x, y) => x - y).join(',') + '-' : ''}${MULT[groepen[k].length]}${k}`).join(metNummers ? '-' : '');
  // stam en verzadiging
  let stam = STAM[n], eind;
  if (!d.een.length && !d.yn.length) { stam += 'aan'; eind = 'aan'; }
  else {
    if (d.een.length > 1 || d.yn.length > 1) stam += 'a';
    if (d.een.length) stam += loc(d.een) + MULT[d.een.length] + 'een';
    if (d.yn.length) stam += loc(d.yn) + MULT[d.yn.length] + 'yn';
    eind = d.yn.length ? 'yn' : 'een';
  }
  // uitgang
  let rest = stam;
  if (hoofd) {
    const h = hoofdInfo(hoofd), aantal = d.suf.length, m = MULT[aantal];
    const zonderLoc = hoofd === 'zuur' || hoofd === 'ester' || hoofd === 'al' || !metNummers || (kort && n <= 2 && aantal === 1);
    const klinker = /^[aeiou]/.test(h.uitgang) && !m && hoofd !== 'amine';
    if (zonderLoc && klinker) rest = stam.replace(/aan$/, 'an').replace(/een$/, 'en') + h.uitgang;
    else if (zonderLoc) rest = stam + m + h.uitgang;
    else rest = stam + `-${d.suf.join(',')}-` + m + h.uitgang;
  }
  void eind;
  let naam = voor ? voor + rest : rest;
  if (hoofd === 'ester') naam = STAM[esterAlkyl] + 'yl' + (voor && metNummers ? '-' : '') + naam;
  return naam;
}

export const normaal = t => String(t).toLowerCase().normalize('NFKC').replace(/[‐‑‒–—−]/g, '-').replace(/\s+/g, '').replace(/[.]/g, ',');

function benoemKern(spec) {
  const fout = controleer(spec);
  if (fout) return {ok: false, fout};
  const G = graaf(spec), {eenheden, hoofd} = analyse(G), aantalHoofd = hoofd ? eenheden[hoofd].length : 0;
  if (G.bond.some(b => b.o > 1) && !G.bond.filter(b => b.o > 1).every(b => b.a < spec.n && b.b < spec.n)) return {ok: false, fout: 'Een meervoudige binding in een zijtak valt buiten de examenstof.'};
  const cands = paden(G).map(p => {
    const set = new Set(p), h = hoofd ? eenheden[hoofd].filter(a => set.has(a)).length : 0;
    let u = 0; for (let i = 1; i < p.length; i++) if (orde(G, p[i - 1], p[i]) > 1) u++;
    const d = beschrijf(G, p, hoofd, eenheden);
    return {p, h, u, L: p.length, s: d.items.length};
  });
  const tot = cands.reduce((m, c) => Math.max(m, c.h), 0);
  const metH = cands.filter(c => c.h === tot);
  const beste = (lijst, sleutels) => { let r = lijst; for (const k of sleutels) { const m = Math.max(...r.map(c => c[k])); r = r.filter(c => c[k] === m); } return r; };
  const trad = beste(metH, ['u', 'L', 's']), nieuw = beste(metH, ['L', 'u', 's']);
  const twijfel = trad[0].L !== nieuw[0].L || trad[0].u !== nieuw[0].u;
  // alle richtingen van de beste ketens: kies de laagste nummers
  let keuze = null;
  const opties = [];
  for (const c of trad) for (const p of [c.p, [...c.p].reverse()]) {
    const d = beschrijf(G, p, hoofd, eenheden);
    opties.push({p, d});
    if (!keuze || vergelijk(d.suf, keuze.d.suf) < 0 || (!vergelijk(d.suf, keuze.d.suf) && (vergelijk(d.uns, keuze.d.uns) < 0 || (!vergelijk(d.uns, keuze.d.uns) && (vergelijk(d.een, keuze.d.een) < 0 || (!vergelijk(d.een, keuze.d.een) && (vergelijk(d.pre, keuze.d.pre) < 0 || (!vergelijk(d.pre, keuze.d.pre) && vergelijk(d.alf, keuze.d.alf) < 0)))))))) keuze = {p, d};
  }
  if (keuze.d.fout) return {ok: false, fout: keuze.d.fout};
  if (aantalHoofd > keuze.d.suf.length) return {ok: false, fout: 'Niet alle hoofdgroepen liggen op één keten. Zulke namen hoef je niet te kennen.'};
  const esterAlkyl = hoofd === 'ester' ? ESTER[G.at[eenheden.ester[0]].grp.find(v => ESTER[v])] : 0;
  const n = keuze.p.length, volledig = bouwNaam(n, keuze.d, hoofd, true, esterAlkyl), kaal = bouwNaam(n, keuze.d, hoofd, false, esterAlkyl);
  // welk criterium besliste de nummering?
  const om = beschrijf(G, [...keuze.p].reverse(), hoofd, eenheden);
  const beslist = vergelijk(keuze.d.suf, om.suf) ? 'suf' : vergelijk(keuze.d.uns, om.uns) ? 'uns' : vergelijk(keuze.d.een, om.een) ? 'een' : vergelijk(keuze.d.pre, om.pre) ? 'pre' : vergelijk(keuze.d.alf, om.alf) ? 'alf' : 'gelijk';
  return {ok: true, G, spec, hoofd, eenheden, keten: keuze.p, d: keuze.d, n, volledig, kaal, esterAlkyl, beslist, twijfel, opties, trad};
}

/* past de naam zonder plaatsnummers bij precies één stof? (alle plaatsingen op dezelfde keten proberen) */
function kaalUniek(r) {
  const items = [];
  r.d.items.forEach(x => items.push(x.soort === 'alkyl' ? Object.keys(ALKYL).find(k => ALKYL[k] === x.k) : x.naam === 'hydroxy' ? 'OH' : x.naam === 'amino' ? 'NH2' : x.naam === 'oxo' ? 'O' : Object.keys(HALOGEEN).find(k => HALOGEEN[k] === x.naam)));
  const hoofdG = {ol: ['OH'], amine: ['NH2'], on: ['O']}[r.hoofd];
  const vast = []; // groepen op het eind
  if (r.hoofd === 'zuur') vast.push(['O', 'OH']); if (r.hoofd === 'al') r.d.suf.forEach(() => vast.push(['O'])); if (r.hoofd === 'ester') vast.push(['O', Object.keys(ESTER).find(k => ESTER[k] === r.esterAlkyl)]);
  if (hoofdG) r.d.suf.forEach(() => items.push(hoofdG[0]));
  const mb = [...r.d.een.map(() => 2), ...r.d.yn.map(() => 3)];
  const n = r.n, plekken = items.length + mb.length;
  if (plekken > 4) return false;
  const gevonden = new Set();
  const eindPlaatsen = vast.length === 2 ? [[1, n]] : vast.length === 1 ? [[1], [n]] : [[]];
  const rec = (i, gr, bd) => {
    if (gevonden.size > 1) return;
    if (i < items.length) { for (let p = 1; p <= n; p++) rec(i + 1, [...gr, {p, g: items[i]}], bd); return; }
    const j = i - items.length;
    if (j < mb.length) { for (let p = 1; p < n; p++) if (!bd[p]) rec(i + 1, gr, {...bd, [p]: mb[j]}); return; }
    for (const ep of eindPlaatsen) {
      const g2 = [...gr]; ep.forEach((p, k) => vast[k].forEach(g => g2.push({p, g})));
      const s = {n, bindingen: bd, groepen: g2};
      const t = benoemKern(s);
      if (t.ok && t.kaal === r.kaal && t.n === n) gevonden.add(t.volledig);
    }
  };
  rec(0, [], {});
  return gevonden.size === 1;
}

/* de complete naamgeving van een structuur, met uitleg */
export function benoem(spec) {
  const r = benoemKern(spec);
  if (!r.ok) return r;
  const meer = r.d.items.some((x, i, a) => a.findIndex(y => y.naam === x.naam) !== i) || r.d.suf.length > 1 || r.d.een.length > 1 || r.d.yn.length > 1;
  r.kaalMag = r.kaal !== r.volledig && kaalUniek(r);
  r.naam = r.kaalMag && (r.n === 1 || (r.n <= 4 && !meer && r.hoofd !== 'ester')) ? r.kaal : r.volledig;
  const varianten = new Set([r.volledig, r.naam, bouwNaam(r.n, r.d, r.hoofd, true, r.esterAlkyl, false)]);
  if (r.kaalMag) varianten.add(r.kaal);
  for (const v of [...varianten]) {
    if (r.hoofd === 'amine') varianten.add(v.replace(/aanamine$/, 'anamine').replace(/aan-(\d[\d,]*)-amine$/, 'an-$1-amine'));
    if (r.hoofd === 'ester') varianten.add(v.replace(/^(\w+?yl)-?/, '$1 '));
  }
  r.varianten = [...varianten];
  r.formule = formule(spec).tekst;
  r.klasse = klasseVan(r);
  r.stappen = uitleg(r);
  return r;
}
export const naamVan = spec => { const r = benoem(spec); return r.ok ? r.naam : null; };

export function klasseVan(r) {
  const halo = r.d.items.some(x => x.soort === 'halogeen');
  if (r.hoofd) return hoofdInfo(r.hoofd).klasse;
  if (r.d.yn.length) return 'alkyn';
  if (r.d.een.length) return halo ? 'halogeenalkeen' : 'alkeen';
  return halo ? 'halogeenalkaan' : 'alkaan';
}

function uitleg(r) {
  const h = r.hoofd && hoofdInfo(r.hoofd), st = [];
  const anders = r.d.items.filter(x => x.soort === 'groep');
  st.push(h ? `<b>Hoofdgroep:</b> ${h.groep}. Die geeft de uitgang <b>-${h.uitgang}</b>${anders.length ? `; de andere groepen worden voorvoegsels (${[...new Set(anders.map(x => x.naam))].join(', ')})` : ''}.`
    : `<b>Hoofdgroep:</b> geen groep met een uitgang.${r.d.items.some(x => x.soort === 'halogeen') ? ' Halogeenatomen zijn altijd voorvoegsels.' : ''} De stof is een ${klasseVan(r)}.`);
  const gebouwd = Array.from({length: r.spec.n}, (_, i) => i);
  const zelfde = r.keten.length === gebouwd.length && r.keten.every(a => a < r.spec.n);
  st.push(`<b>Hoofdketen:</b> de langste keten${h ? ' met de hoofdgroep' : ''}${r.d.uns.length ? ' en de meervoudige binding' : ''} heeft ${r.n} C-atomen: stam <b>${STAM[r.n]}</b>-.${zelfde ? '' : ' Let op: de hoofdketen loopt hier door een zijtak.'}`);
  const reden = {suf: 'de hoofdgroep het laagste nummer krijgt', uns: 'de meervoudige binding het laagste nummer krijgt', een: 'de dubbele binding het laagste nummer krijgt', pre: 'de zijgroepen samen de laagste nummers krijgen (bij het eerste verschil)', alf: 'het voorvoegsel dat alfabetisch eerst komt, het laagste nummer krijgt', gelijk: 'je van beide kanten dezelfde nummers krijgt'}[r.beslist];
  st.push(`<b>Nummeren:</b> ${r.beslist === 'gelijk' ? 'het maakt niet uit van welke kant je begint: je krijgt van beide kanten dezelfde nummers' : `begin aan de kant waar ${reden}`}.`);
  if (r.d.items.length) {
    const gr = {}; r.d.items.forEach(x => (gr[x.naam] ||= []).push(x.loc));
    st.push(`<b>Voorvoegsels</b> op alfabetische volgorde (di-, tri- tellen niet mee): ${Object.keys(gr).sort(alfa).map(k => `${gr[k].join(',')}-${MULT[gr[k].length]}${k}`).join(', ')}.`);
  }
  if (r.hoofd === 'ester') st.push(`<b>Ester:</b> eerst de alkylgroep aan de O (${STAM[r.esterAlkyl]}yl), dan het zuurdeel met de uitgang -oaat.`);
  st.push(`<b>Naam:</b> ${r.naam}${r.kaalMag && r.naam !== r.volledig ? ` (ook goed: ${r.volledig})` : r.kaalMag ? ` (ook goed: ${r.kaal})` : ''}.`);
  if (r.twijfel) st.push('Let op: volgens de nieuwste IUPAC-regels kies je hier een andere hoofdketen (eerst de langste keten, dan pas de meervoudige binding). Op school gebruik je de keten met de dubbele binding.');
  return st;
}

/* =====================================================================
   Naam nakijken
   ===================================================================== */
const zonderCijfers = t => normaal(t).replace(/\d+(,\d+)*-?/g, '').replace(/-/g, '');
/* Oudere schrijfwijzen van een naam: het plaatsnummer van de hoofdgroep of de dubbele binding vooraan
   (propaan-2-ol → 2-propanol, but-2-een → 2-buteen, 3-methylbutaan-2-ol → 3-methyl-2-butanol) en enkele gewone namen. */
const GEWOON = {ethaanzuur: ['azijnzuur'], methaanzuur: ['mierenzuur'], methaanamine: ['methylamine'], ethaanamine: ['ethylamine'],
  'propaan-1-amine': ['propylamine', '1-propylamine'], 'propaan-2-amine': ['isopropylamine', '2-propylamine'], propanon: ['aceton'], 'propaan-2-on': ['aceton'],
  'ethaan-1,2-diol': ['glycol'], 'propaan-1,2,3-triol': ['glycerol'], methanal: ['formaldehyde'], ethanal: ['aceetaldehyde']};
export function oudereNamen(naam) {
  const t = normaal(naam), uit = [...(GEWOON[t] || [])];
  const stammen = STAM.filter(Boolean).sort((a, b) => b.length - a.length).join('|');
  const m = t.match(new RegExp(`^(.*?)((?:cyclo)?(?:${stammen}))(aan|a|)-(\\d+(?:,\\d+)*)-([a-z]+)$`));
  if (m) {
    const [, voor, stam, tussen, nrs, uitgang] = m;
    // butaan + ol → butanol (open lettergreep), butaan + diol → butaandiol, but + een → buteen
    const lijf = tussen === 'aan' && /^[aeiou]/.test(uitgang) ? stam + 'an' : stam + tussen;
    uit.push(`${voor}${voor && !voor.endsWith('-') ? '-' : ''}${nrs}-${lijf}${uitgang}`);
  }
  return uit.map(normaal);
}
export function controleerNaam(invoer, r) {
  const t = normaal(invoer);
  if (!t) return {goed: false, melding: 'Typ een naam.'};
  if (r.varianten.map(normaal).includes(t)) return {goed: true};
  // Besluit JT 24-12-2026 (audit Vakinhoud, vervangt de beperking uit #1138): de oudere schrijfwijze telt bij elke stof goed,
  // met de melding welke naam de voorkeur heeft. 2-propanol, 2-buteen, 2-butanon, azijnzuur, methylamine.
  if (r.varianten.some(v => oudereNamen(v).includes(t))) return {goed: true, ouder: true};
  // dezelfde naam met verkeerde nummers?
  for (const o of r.opties) {
    if (o.p === r.keten) continue;
    const n2 = bouwNaam(o.p.length, o.d, r.hoofd, true, r.esterAlkyl);
    if (normaal(n2) === t) {
      if (o.p.length < r.n) return {goed: false, melding: `Dit is niet de langste keten. De hoofdketen heeft ${r.n} C-atomen.`};
      return {goed: false, melding: `Je nummert vanaf de verkeerde kant. Nummer zo dat ${({suf: 'de hoofdgroep', uns: 'de meervoudige binding', een: 'de dubbele binding', pre: 'de zijgroepen', alf: 'het voorvoegsel dat alfabetisch eerst komt'})[r.beslist] || 'de groepen'} een zo laag mogelijk nummer krijgt.`};
    }
  }
  // een andere, kortere keten?
  const G = r.G;
  for (const p of paden(G)) {
    if (p.length >= r.n) continue;
    for (const q of [p, [...p].reverse()]) {
      const d = beschrijf(G, q, r.hoofd, r.eenheden);
      if (!d.fout && normaal(bouwNaam(q.length, d, r.hoofd, true, r.esterAlkyl)) === t) return {goed: false, melding: `Dit is niet de langste keten. Zoek de langste keten${r.hoofd ? ' met de hoofdgroep' : ''}: die heeft ${r.n} C-atomen.`};
    }
  }
  if (t === normaal(r.kaal) && !r.kaalMag) return {goed: false, melding: 'Er ontbreken plaatsnummers. Zonder nummers past deze naam bij meer dan één stof.'};
  if (zonderCijfers(t) === zonderCijfers(r.volledig)) return {goed: false, melding: 'De delen van de naam kloppen, maar de plaatsnummers niet. Controleer de hoofdketen en de nummering.'};
  const stamIn = [...STAM.keys()].filter(k => k && t.includes(STAM[k])).sort((a, b) => STAM[b].length - STAM[a].length);
  const woorden = s => [...normaal(s).replace(/\d+(,\d+)*-?/g, ' ').replace(/-/g, ' ').matchAll(/(di|tri|tetra)?(methyl|ethyl|propyl|butyl|fluor|chloor|broom|jood|hydroxy|amino|oxo)/g)].map(m => m[2]).sort().join();
  if (woorden(t) && woorden(t) === woorden(r.volledig) && zonderCijfers(t) !== zonderCijfers(r.volledig)) {
    const vlg = s => [...normaal(s).matchAll(/(methyl|ethyl|propyl|fluor|chloor|broom|jood|hydroxy|amino|oxo)/g)].map(m => m[1]).join();
    if (vlg(t) !== vlg(r.volledig)) return {goed: false, melding: 'Zet de voorvoegsels op alfabetische volgorde. Di- en tri- tellen daarbij niet mee.'};
  }
  if (/(methyl|ethyl|chloor|broom|fluor|jood|hydroxy|amino)[^a-z]*\d[\d,]*-\1/.test(t) || /(\d+-(methyl|chloor|broom|fluor|jood))-\d+-\2/.test(t)) return {goed: false, melding: 'Komt een groep vaker voor, gebruik dan di-, tri- of tetra- en zet de nummers samen: 2,3-dimethyl.'};
  const h = r.hoofd && hoofdInfo(r.hoofd);
  if (/^\d+-?\D/.test(t) && h && ['ol', 'on', 'amine'].includes(h.id) && t.endsWith(h.uitgang) && !/-\d+(,\d+)*-(di|tri)?(ol|on|amine)$/.test(t) && /-\d/.test(r.volledig) && zonderCijfers(t).replace(/an(ol|on)$/, 'aan$1') === zonderCijfers(r.volledig)) return {goed: false, melding: 'Zet het plaatsnummer van de hoofdgroep vlak voor de uitgang, zoals in propaan-2-ol.'};
  if (h && !t.endsWith(h.uitgang)) return {goed: false, melding: `De uitgang klopt niet. De hoofdgroep is ${h.groep}: de naam eindigt op -${h.uitgang}.`};
  if (!h && /(ol|al|on|zuur|amine|oaat)$/.test(t)) return {goed: false, melding: 'Deze stof heeft geen groep met een uitgang. De naam eindigt op -aan, -een of -yn.'};
  if (stamIn.length && !t.includes(STAM[r.n]) ) return {goed: false, melding: `Tel de hoofdketen nog eens. De langste keten${h ? ' met de hoofdgroep' : ''} heeft ${r.n} C-atomen.`};
  if (!h && r.d.een.length && !t.includes('een')) return {goed: false, melding: 'Er zit een dubbele binding in de hoofdketen: gebruik -een.'};
  if (!h && r.d.yn.length && !t.includes('yn')) return {goed: false, melding: 'Er zit een drievoudige binding in de hoofdketen: gebruik -yn.'};
  return {goed: false, melding: 'Deze naam klopt niet. Werk het stappenplan af: hoofdgroep, hoofdketen, nummeren, voorvoegsels.'};
}

/* =====================================================================
   Ringen (cycloalkanen): kleine, vaste set
   ===================================================================== */
export const RINGEN = [
  {id: 'c3', m: 3, naam: 'cyclopropaan', f: 'C₃H₆'},
  {id: 'c4', m: 4, naam: 'cyclobutaan', f: 'C₄H₈'},
  {id: 'c5', m: 5, naam: 'cyclopentaan', f: 'C₅H₁₀'},
  {id: 'c6', m: 6, naam: 'cyclohexaan', f: 'C₆H₁₂'},
  {id: 'mc5', m: 5, sub: [[1, 'CH₃']], naam: 'methylcyclopentaan', ook: ['1-methylcyclopentaan'], f: 'C₆H₁₂'},
  {id: 'mc6', m: 6, sub: [[1, 'CH₃']], naam: 'methylcyclohexaan', ook: ['1-methylcyclohexaan'], f: 'C₇H₁₄'},
  {id: 'ec4', m: 4, sub: [[1, 'C₂H₅']], naam: 'ethylcyclobutaan', ook: ['1-ethylcyclobutaan'], f: 'C₆H₁₂'},
  {id: 'clc6', m: 6, sub: [[1, 'Cl']], naam: 'chloorcyclohexaan', ook: ['1-chloorcyclohexaan'], f: 'C₆H₁₁Cl'},
  {id: 'oh6', m: 6, sub: [[1, 'OH']], naam: 'cyclohexanol', ook: ['cyclohexaan-1-ol'], f: 'C₆H₁₂O'},
  {id: 'een6', m: 6, een: true, naam: 'cyclohexeen', ook: ['cyclohex-1-een'], f: 'C₆H₁₀'},
  {id: 'dm12', m: 6, sub: [[1, 'CH₃'], [2, 'CH₃']], naam: '1,2-dimethylcyclohexaan', f: 'C₈H₁₆'},
  {id: 'dm13', m: 6, sub: [[1, 'CH₃'], [3, 'CH₃']], naam: '1,3-dimethylcyclohexaan', f: 'C₈H₁₆'},
  {id: 'dm13c5', m: 5, sub: [[1, 'CH₃'], [3, 'CH₃']], naam: '1,3-dimethylcyclopentaan', f: 'C₇H₁₄'},
];

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
let RNG = Math.random;
export const zetRandom = f => { RNG = f; };
const ri = (a, b) => a + Math.floor(RNG() * (b - a + 1));
const kies = l => l[Math.floor(RNG() * l.length)];
export const hussel = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RNG() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* probeer tot er een geldige, eenduidige stof uitkomt */
function maak(bouw, extra = () => true) {
  for (let t = 0; t < 200; t++) {
    const s = bouw(); if (!s) continue;
    const r = benoem(s);
    if (r.ok && !r.twijfel && r.naam.length <= 40 && extra(r)) return r;
  }
  throw new Error('geen stof gevonden');
}
const alkyls = (n, aantal, soorten = ['me']) => {
  const g = [];
  for (let i = 0; i < aantal; i++) { const s = kies(soorten), k = ALKYL[s]; const lo = k + 1, hi = n - k; if (lo > hi) continue; g.push({p: ri(lo, hi), g: s}); }
  return g;
};
const nKies = (lo, hi) => Math.max(lo, Math.min(hi, kies([1, 2, 2, 3, 3, 4, 4, 5, 5, 6])));
const halos = (n, aantal, uit = ['Cl', 'Br', 'F']) => Array.from({length: aantal}, () => ({p: ri(1, n), g: kies(uit)}));

export const GEN = {
  alkaan(opts = {}) {
    return maak(() => { const n = ri(3, 7); return {n, groepen: alkyls(n, ri(1, n >= 5 ? 3 : 2), n >= 5 ? ['me', 'me', 'et'] : ['me'])}; },
      r => r.hoofd === null && !r.d.uns.length && (opts.val ? r.keten.some(a => a >= r.spec.n) : true));
  },
  alkeen(vwo) {
    return maak(() => {
      const n = ri(3, 7), b = {}, k = vwo && RNG() < .25 ? 3 : 2; b[ri(1, n - 1)] = k;
      if (vwo && k === 2 && n >= 4 && RNG() < .25) { const q = ri(1, n - 1); if (!b[q] && !b[q - 1] && !b[q + 1]) b[q] = 2; }
      return {n, bindingen: b, groepen: RNG() < .6 ? alkyls(n, ri(1, 2)) : []};
    }, r => !r.hoofd);
  },
  halogeen(vwo) {
    return maak(() => { const n = nKies(1, 6); const g = halos(n, ri(1, 3)); if (n >= 4 && RNG() < .4) g.push(...alkyls(n, 1)); const b = {}; if (vwo && n >= 3 && RNG() < .3) b[ri(1, n - 1)] = 2; return {n, bindingen: b, groepen: g}; },
      r => !r.hoofd && r.d.items.some(x => x.soort === 'halogeen'));
  },
  alkanol() {
    return maak(() => { const n = nKies(1, 6), g = [{p: ri(1, n), g: 'OH'}]; if (n >= 3 && RNG() < .3) g.push({p: ri(1, n), g: 'OH'}); if (n >= 4 && RNG() < .4) g.push(...alkyls(n, 1)); return {n, groepen: g}; }, r => r.hoofd === 'ol');
  },
  amine() {
    return maak(() => { const n = nKies(1, 5), g = [{p: ri(1, n), g: 'NH2'}]; if (n >= 4 && RNG() < .4) g.push(...alkyls(n, 1)); return {n, groepen: g}; }, r => r.hoofd === 'amine');
  },
  zuur() {
    return maak(() => { const n = nKies(1, 6), g = [{p: 1, g: 'O'}, {p: 1, g: 'OH'}]; if (n >= 3 && RNG() < .5) g.push(...(RNG() < .5 ? alkyls(n, 1) : halos(n, 1, ['Cl', 'Br']).filter(x => x.p > 1))); return {n, groepen: g}; }, r => r.hoofd === 'zuur');
  },
  ester() {
    return maak(() => { const n = nKies(1, 5); return {n, groepen: [{p: 1, g: 'O'}, {p: 1, g: kies(['OMe', 'OEt', 'OPr', 'OBu'])}, ...(n >= 3 && RNG() < .3 ? alkyls(n, 1) : [])]}; }, r => r.hoofd === 'ester');
  },
  aldehyde() {
    return maak(() => { const n = nKies(1, 6); const g = [{p: 1, g: 'O'}]; if (n >= 4 && RNG() < .5) g.push(...alkyls(n, 1)); return {n, groepen: g}; }, r => r.hoofd === 'al');
  },
  keton() {
    return maak(() => { const n = ri(3, 7); const g = [{p: ri(2, n - 1), g: 'O'}]; if (n >= 5 && RNG() < .4) g.push(...alkyls(n, 1)); if (n >= 5 && RNG() < .15) g.push({p: ri(2, n - 1), g: 'O'}); return {n, groepen: g}; }, r => r.hoofd === 'on');
  },
  twee() {
    const soort = kies(['hydroxyzuur', 'aminozuur', 'halogeenzuur', 'halogeenalkeen', 'alkenol', 'hydroxyketon', 'oxozuur', 'aminoalkanol']);
    return maak(() => {
      const n = ri(3, 6), g = [];
      if (soort.endsWith('zuur')) g.push({p: 1, g: 'O'}, {p: 1, g: 'OH'});
      if (soort === 'hydroxyzuur') g.push({p: ri(2, n), g: 'OH'});
      if (soort === 'aminozuur') g.push({p: ri(2, n), g: 'NH2'});
      if (soort === 'halogeenzuur') g.push(...halos(n, ri(1, 2), ['Cl', 'Br']).map(x => ({...x, p: Math.max(2, x.p)})));
      if (soort === 'oxozuur') g.push({p: ri(2, n - 1), g: 'O'});
      if (soort === 'halogeenalkeen') return {n, bindingen: {[ri(1, n - 1)]: 2}, groepen: halos(n, ri(1, 2))};
      if (soort === 'alkenol') { const b = ri(2, n - 1); return {n: Math.max(n, 4), bindingen: {[b]: 2}, groepen: [{p: kies([1, Math.max(n, 4)]), g: 'OH'}]}; }
      if (soort === 'hydroxyketon') g.push({p: ri(2, n - 1), g: 'O'}, {p: ri(1, n), g: 'OH'});
      if (soort === 'aminoalkanol') g.push({p: ri(1, n), g: 'OH'}, {p: ri(1, n), g: 'NH2'});
      return {n, groepen: g};
    }, r => soort === 'alkenol' ? r.hoofd === 'ol' && r.d.een.length > 0 : r.hoofd ? r.d.items.some(x => x.soort === 'groep' || x.soort === 'halogeen') : r.d.een.length && r.d.items.some(x => x.soort === 'halogeen'));
  },
};
export const GEN_HAVO = ['alkaan', 'alkeen', 'halogeen', 'alkanol', 'amine', 'zuur', 'ester'];
export const GEN_VWO = [...GEN_HAVO, 'aldehyde', 'keton', 'twee'];

/* afleiders: stoffen die op de juiste lijken (andere plaats, andere keten, andere groep) */
export function afleiders(r, aantal = 3) {
  const s = r.spec, uit = new Map(), basis = normaal(r.naam);
  const probeer = t => { if (!t) return; const q = benoem(t); if (q.ok && !q.twijfel && normaal(q.naam) !== basis && !uit.has(q.naam) && formule(t).tekst === r.formule) uit.set(q.naam, q); };
  const probeerVrij = t => { if (!t) return; const q = benoem(t); if (q.ok && !q.twijfel && normaal(q.naam) !== basis && !uit.has(q.naam)) uit.set(q.naam, q); };
  // 1. een groep of binding één plaats verschuiven (zelfde formule)
  for (let t = 0; t < 40 && uit.size < aantal; t++) {
    const g = s.groepen.map(x => ({...x})), b = {...(s.bindingen || {})};
    if (g.length && (RNG() < .7 || !Object.keys(b).length)) { const x = kies(g); x.p = Math.min(s.n, Math.max(1, x.p + kies([-1, 1, 2, -2]))); }
    else { const k = kies(Object.keys(b)); const o = b[k]; delete b[k]; const p2 = Math.min(s.n - 1, Math.max(1, +k + kies([-1, 1]))); b[p2] = o; }
    probeer({n: s.n, bindingen: b, groepen: g});
  }
  // 2. een andere groep (OH ↔ NH₂, Cl ↔ Br, methyl ↔ ethyl, ander estergedeelte)
  const WISSEL = {OH: ['NH2'], NH2: ['OH'], Cl: ['Br', 'F'], Br: ['Cl', 'I'], F: ['Cl'], I: ['Br'], me: ['et'], et: ['me'], pr: ['et'], OMe: ['OEt'], OEt: ['OMe', 'OPr'], OPr: ['OEt', 'OBu'], OBu: ['OPr']};
  for (let t = 0; t < 20 && uit.size < aantal; t++) {
    const g = s.groepen.map(x => ({...x})), x = g.length ? kies(g) : null;
    if (x && WISSEL[x.g]) { x.g = kies(WISSEL[x.g]); probeerVrij({n: s.n, bindingen: s.bindingen, groepen: g}); }
  }
  // 3. een C meer of minder in de keten (andere formule)
  for (let t = 0; t < 20 && uit.size < aantal; t++) probeerVrij({n: s.n + kies([-1, 1]), bindingen: s.bindingen, groepen: s.groepen});
  return [...uit.values()].slice(0, aantal);
}

/* isomeren: een stof met dezelfde molecuulformule maar een andere naam */
export function isomeer(r, gens) {
  for (let t = 0; t < 300; t++) {
    const q = GEN[kies(gens)]();
    if (q.formule === r.formule && normaal(q.naam) !== normaal(r.naam)) return q;
  }
  return null;
}
