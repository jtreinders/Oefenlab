/* Erfelijkheid – kruisingen en stambomen (geen DOM).
   Een genotype is een lijst van twee allelen, bijvoorbeeld ['B', 'b']. De eerste komt van de moeder, de tweede van de vader. */

/** Per eigenschap: al = allelen, fen = wat je ziet (volgorde: van links naar rechts in tabellen), teken = welke tekening. */
export const EIG = {
  erwt: { n: 'bloemkleur bij de erwt', al: ['A', 'a'], van: 'erwtenplant', fen: { paars: 'paarse bloemen', wit: 'witte bloemen' }, zie: g => g.includes('A') ? 'paars' : 'wit', uitleg: 'Paars (A) is dominant, wit (a) is recessief.' },
  hond: { n: 'vachtkleur bij de labrador', al: ['B', 'b'], van: 'labrador', fen: { zwart: 'zwarte vacht', bruin: 'bruine vacht' }, zie: g => g.includes('B') ? 'zwart' : 'bruin', uitleg: 'Zwart (B) is dominant, bruin (b) is recessief.' },
  merel: { n: 'albinisme bij de merel', al: ['G', 'g'], van: 'merel', fen: { gewoon: 'met pigment', albino: 'albino' }, zie: g => g.includes('G') ? 'gewoon' : 'albino', uitleg: 'Pigment maken (G) is dominant, geen pigment (g) is recessief.' },
  inter: { n: 'bloemkleur bij de wonderbloem', al: ['R', 'W'], van: 'wonderbloem', fen: { rood: 'rode bloemen', roze: 'roze bloemen', wit: 'witte bloemen' }, zie: g => g[0] !== g[1] ? 'roze' : g[0] === 'R' ? 'rood' : 'wit', uitleg: 'Rood (R) en wit (W) zijn even sterk. RW geeft roze.' },
  taai: { n: 'taaislijmziekte', al: ['T', 't'], van: 'mens', fen: { gezond: 'geen taaislijmziekte', ziek: 'taaislijmziekte' }, zie: g => g.includes('T') ? 'gezond' : 'ziek', uitleg: 'Het gezonde allel (T) is dominant, het zieke allel (t) is recessief.' },
  hunt: { n: 'de ziekte van Huntington', al: ['H', 'h'], van: 'mens', fen: { ziek: 'krijgt de ziekte', gezond: 'krijgt de ziekte niet' }, zie: g => g.includes('H') ? 'ziek' : 'gezond', uitleg: 'Het zieke allel (H) is dominant, het gezonde allel (h) is recessief.' },
  sekse: { n: 'jongen of meisje', al: ['X', 'Y'], van: 'mens', geslacht: true, fen: { meisje: 'meisje', jongen: 'jongen' }, zie: g => g.includes('Y') ? 'jongen' : 'meisje', uitleg: 'XX is een meisje, XY is een jongen.' },
  kleur: { n: 'kleurenblindheid', al: ['XB', 'Xb', 'Y'], van: 'mens', geslacht: true, fen: { meisje: 'meisje, ziet kleuren goed', meisjeB: 'meisje, kleurenblind', jongen: 'jongen, ziet kleuren goed', jongenB: 'jongen, kleurenblind' }, zie: g => (g.includes('Y') ? 'jongen' : 'meisje') + (g.includes('XB') ? '' : 'B'), uitleg: 'Kleuren goed zien (Xᴮ) is dominant, kleurenblind (Xᵇ) is recessief. Het Y-chromosoom heeft dit gen niet.' },
  dwerg: { n: 'dwerggroei bij het konijn', al: ['D', 'd'], van: 'konijn', fen: { dood: 'sterft na de geboorte', dwerg: 'dwergkonijn', gewoon: 'gewoon konijn' }, zie: g => g[0] === 'd' && g[1] === 'd' ? 'gewoon' : g[0] === g[1] ? 'dood' : 'dwerg', letaal: 'dood', uitleg: 'Eén allel D geeft een dwergkonijn. Twee keer D is dodelijk.' },
  bloed: { n: 'bloedgroep', al: ['A', 'B', '0'], van: 'mens', fen: { A: 'bloedgroep A', B: 'bloedgroep B', AB: 'bloedgroep AB', 0: 'bloedgroep 0' }, zie: g => (g.includes('A') ? 'A' : '') + (g.includes('B') ? 'B' : '') || '0', uitleg: 'A en B zijn allebei dominant over 0. Samen geven A en B bloedgroep AB.' }
};
const TOON = { XB: 'Xᴮ', Xb: 'Xᵇ' };
export const allel = a => TOON[a] || a;
/** Zet de allelen in de gewone volgorde: Bb en niet bB. */
export const orden = (k, g) => [...g].sort((a, b) => EIG[k].al.indexOf(a) - EIG[k].al.indexOf(b));
export const schrijf = (k, g) => orden(k, g).map(allel).join('');
export const uit = (k, s) => s.split('.');
/** Alle genotypen die een volwassen ouder kan hebben. rol: 'm' (moeder) of 'v' (vader). */
export function typen(k, rol) {
  const e = EIG[k], a = e.al, l = [];
  if (k === 'sekse') return [rol === 'v' ? ['X', 'Y'] : ['X', 'X']];
  if (k === 'kleur') return rol === 'v' ? [['XB', 'Y'], ['Xb', 'Y']] : [['XB', 'XB'], ['XB', 'Xb'], ['Xb', 'Xb']];
  for (let i = 0; i < a.length; i++) for (let j = i; j < a.length; j++) l.push([a[i], a[j]]);
  return l.filter(g => e.zie(g) !== e.letaal);
}
export const homozygoot = g => g[0] === g[1];
/** De vier vakjes: rij = allel van de moeder, kolom = allel van de vader. */
export const vakjes = (m, v) => m.flatMap(a => v.map(b => [a, b]));
/** Kansen in procenten, per fenotype en per genotype. Letale nakomelingen tellen niet mee bij `levend`. */
export function kruis(k, m, v) {
  const e = EIG[k], c = vakjes(m, v), leeft = c.filter(g => e.zie(g) !== e.letaal), fen = {}, gen = {}, levend = {};
  c.forEach(g => { const f = e.zie(g), t = schrijf(k, g); fen[f] = (fen[f] || 0) + 25; gen[t] = (gen[t] || 0) + 25; });
  leeft.forEach(g => { const f = e.zie(g); levend[f] = (levend[f] || 0) + 100 / leeft.length; });
  return { kinderen: c, fen, gen, levend };
}
/** Vast toeval: dezelfde worp geeft steeds hetzelfde nest. */
export function toeval(seed) { let s = (seed * 2654435761 + 12345) >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function nest(k, m, v, n, seed = 1) { const r = toeval(seed), e = EIG[k], l = []; while (l.length < n) { const g = [m[r() < .5 ? 0 : 1], v[r() < .5 ? 0 : 1]]; if (e.zie(g) !== e.letaal) l.push(g); } return l; }
export const tel = (k, l) => { const t = Object.fromEntries(Object.keys(EIG[k].fen).map(f => [f, 0])); l.forEach(g => t[EIG[k].zie(g)]++); return t; };
/** Aantal verschillende geslachtscellen bij n chromosomenparen, zonder uitwisseling van stukken. */
export const combinaties = n => 2 ** n;

/** Siamese kat: het enzym voor pigment werkt alleen op koele plekken. T = temperatuur van de omgeving in °C. Uitkomst: 0 licht tot 1 donker. */
export const huidT = (deel, T) => ({ romp: 36.6, kop: 33, poot: 31, oor: 30 })[deel] + (T - 20) * ({ romp: .11, kop: .17, poot: .22, oor: .24 })[deel];
export const vacht = (deel, T) => Math.max(0, Math.min(1, (35.4 - huidT(deel, T)) / 4.4));

/* ---------- stambomen ----------
   Persoon: s = 'm' of 'v', x = plek, gen = generatie, o = [vader, moeder], z = heeft de eigenschap. */
const P = (id, s, x, o, z = false) => ({ id, s, x, o, z, gen: ['I', 'II', 'III'].indexOf(id.split('-')[0]) });
export const STAM = {
  albino: { n: 'een familie met albinisme', eig: 'albinisme', soort: 'rec', al: ['A', 'a'], paren: [['I-1', 'I-2'], ['II-2', 'II-3'], ['II-5', 'II-4']], p: [
    P('I-1', 'm', 190), P('I-2', 'v', 270),
    P('II-1', 'v', 68, ['I-1', 'I-2'], true), P('II-2', 'm', 150, ['I-1', 'I-2']), P('II-3', 'v', 220), P('II-4', 'v', 315, ['I-1', 'I-2']), P('II-5', 'm', 390, null, true),
    P('III-1', 'm', 150, ['II-2', 'II-3']), P('III-2', 'v', 220, ['II-2', 'II-3'], true), P('III-3', 'm', 352, ['II-5', 'II-4'])] },
  hunt: { n: 'een familie met de ziekte van Huntington', eig: 'de ziekte van Huntington', soort: 'dom', al: ['H', 'h'], paren: [['I-1', 'I-2'], ['II-1', 'II-2'], ['II-4', 'II-3']], p: [
    P('I-1', 'm', 190, null, true), P('I-2', 'v', 270),
    P('II-1', 'm', 80, ['I-1', 'I-2'], true), P('II-2', 'v', 150), P('II-3', 'v', 250, ['I-1', 'I-2']), P('II-4', 'm', 320), P('II-5', 'v', 400, ['I-1', 'I-2'], true),
    P('III-1', 'v', 80, ['II-1', 'II-2'], true), P('III-2', 'm', 150, ['II-1', 'II-2']), P('III-3', 'v', 285, ['II-4', 'II-3'])] },
  p: { n: 'een familie met eigenschap P', eig: 'eigenschap P', soort: 'dom', al: ['P', 'p'], paren: [['I-1', 'I-2'], ['II-2', 'II-3']], p: [
    P('I-1', 'm', 190, null, true), P('I-2', 'v', 270, null, true),
    P('II-1', 'v', 110, ['I-1', 'I-2']), P('II-2', 'm', 230, ['I-1', 'I-2'], true), P('II-3', 'v', 310), P('II-4', 'v', 390, ['I-1', 'I-2'], true),
    P('III-1', 'v', 230, ['II-2', 'II-3']), P('III-2', 'm', 310, ['II-2', 'II-3'], true)] },
  kleur: { n: 'een familie met kleurenblindheid', eig: 'kleurenblindheid', soort: 'xrec', al: ['XB', 'Xb', 'Y'], havo: true, paren: [['I-1', 'I-2'], ['II-3', 'II-2'], ['II-5', 'II-4']], p: [
    P('I-1', 'm', 190), P('I-2', 'v', 270),
    P('II-1', 'm', 66, ['I-1', 'I-2'], true), P('II-2', 'v', 130, ['I-1', 'I-2']), P('II-3', 'm', 200), P('II-4', 'v', 300, ['I-1', 'I-2']), P('II-5', 'm', 370, null, true),
    P('III-1', 'm', 130, ['II-3', 'II-2'], true), P('III-2', 'v', 200, ['II-3', 'II-2']), P('III-3', 'v', 300, ['II-5', 'II-4']), P('III-4', 'm', 370, ['II-5', 'II-4'])] }
};
export const persoon = (st, id) => st.p.find(p => p.id === id);
const mogelijk = (st, soort, p) => { const [A, a, Y] = st.al; if (soort === 'xrec') return p.s === 'm' ? [[p.z ? a : A, Y]] : p.z ? [[a, a]] : [[A, A], [A, a]]; return soort === 'rec' ? (p.z ? [[a, a]] : [[A, A], [A, a]]) : (p.z ? [[A, A], [A, a]] : [[a, a]]); };
/** Alle genotypen die bij een stamboom passen: { id: ['Aa', …] }, of null als deze manier van overerven niet kan. */
export function leidAf(st, soort = st.soort) {
  const goed = {}, nu = {}, sl = g => g.join('.');
  const kan = (k, v, m) => m.some(a => v.some(b => sl([a, b]) === sl(k) || sl([b, a]) === sl(k)));
  let ok = false;
  (function stap(i) {
    if (i === st.p.length) { ok = true; st.p.forEach(p => (goed[p.id] ||= new Set()).add(sl(nu[p.id]))); return; }
    const p = st.p[i];
    for (const g of mogelijk(st, soort, p)) { if (p.o && !kan(g, nu[p.o[0]], nu[p.o[1]])) continue; nu[p.id] = g; stap(i + 1); }
  })(0);
  return ok ? Object.fromEntries(Object.entries(goed).map(([k, v]) => [k, [...v].map(x => x.split('.'))])) : null;
}
export const toonGeno = l => { const s = l.map(g => g.map(allel).join('')); return s.length === 1 ? s[0] : s[0].slice(0, l[0][0] === 'XB' ? 2 : 1) + '?'; };
/** Het drietal [vader, moeder, kind] dat bewijst dat een manier van overerven niet kan. */
export function botsing(st, soort) {
  const k = st.p.find(p => p.o && (() => { const [v, m] = p.o.map(i => persoon(st, i)); return soort === 'dom' ? p.z && !v.z && !m.z : !p.z && v.z && m.z; })());
  return k ? [...k.o, k.id] : null;
}
/** Uitleg bij één persoon: welk genotype, en hoe weet je dat? */
export function waarom(st, id) {
  const p = persoon(st, id), [A, a] = st.al.map(allel), l = leidAf(st)[id], g = toonGeno(l), ouders = (p.o || []).map(i => persoon(st, i)), kids = st.p.filter(q => q.o?.includes(id)), wie = `Persoon ${id}`, rec = st.soort === 'rec';
  if (st.soort === 'xrec') {
    if (p.s === 'm') return `${wie} is een man. Hij heeft maar één X-chromosoom. Hij is ${p.z ? '' : 'niet '}kleurenblind, dus <b>${g}</b>.`;
    const zoon = kids.find(q => q.s === 'm' && q.z), va = ouders.find(o => o.s === 'm');
    if (va?.z) return `${wie} ziet kleuren goed, dus ze heeft ${A}. Haar vader is kleurenblind en geeft altijd ${a} aan een dochter. Dus <b>${g}</b>: ze is draagster.`;
    if (zoon) return `${wie} ziet kleuren goed, dus ze heeft ${A}. Haar zoon ${zoon.id} is kleurenblind. Hij kreeg zijn ${a} van haar. Dus <b>${g}</b>: ze is draagster.`;
    return `${wie} ziet kleuren goed, dus ze heeft ${A}. Of ze ook ${a} heeft, kun je niet weten: <b>${g}</b>.`;
  }
  if (rec ? p.z : !p.z) return `${wie} heeft ${rec ? st.eig : `${st.eig} niet`}. Dat zie je alleen bij twee recessieve allelen. Dus <b>${g}</b>.`;
  const wel = rec ? `${wie} heeft ${st.eig} niet` : `${wie} heeft ${st.eig}`, ro = ouders.find(o => o.z === rec), rk = kids.find(q => q.z === rec);
  if (ro) return `${wel}, dus minstens één ${A}. Ouder ${ro.id} is ${a}${a} en geeft altijd een ${a} door. Dus <b>${g}</b>.`;
  if (rk) return `${wel}, dus minstens één ${A}. Kind ${rk.id} is ${a}${a} en kreeg van elke ouder een ${a}. Dus <b>${g}</b>.`;
  return `${wel}, dus minstens één ${A}. Het tweede allel kun je niet weten: <b>${g}</b>.`;
}
