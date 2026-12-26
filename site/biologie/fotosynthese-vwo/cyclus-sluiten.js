/* De cyclus sluiten — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   De boekhouding van C-atomen in de calvincyclus als beeld. Drie CO₂ komen erbij, er ontstaan zes moleculen C3,
   één C3 gaat eruit en de vijf die overblijven worden weer drie moleculen C5. Een teller van C-atomen loopt mee.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { cyclusAnimatie } from './cyclus-sluiten.js';
     cyclusAnimatie('cyclus-sluiten');
   en in de hulptekst: <div data-uh-anim="cyclus-sluiten"></div>
   Een variant is een instelling, geen kopie:
     cyclusAnimatie('cyclus-namen', { c5: 'RuDP', c3: 'PGA' });
   `c5`, `c6` en `c3` zijn de namen van de moleculen met vijf, zes en drie C-atomen. De aantallen komen altijd uit `stadia`.

   Geen DOM: `stadia`, `plaats`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/cyclus-sluiten.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', KOOL = '#4b5563', NIEUW = '#f08a24';   // C-atoom en C-atoom uit CO₂, zoals in het labbeeld
const klem = x => Math.max(0, Math.min(1, x));
const glad = x => (1 - Math.cos(Math.PI * klem(x))) / 2;

/** Het aantal CO₂ in de animatie. Drie is het kleinste aantal waarbij er een heel molecuul C3 uit kan. */
export const STANDAARD = { co2: 3 };
export const FASEN = 6;
/** Het deel van elke overgang waarin het beeld eerst stilstaat (zo is de zin te lezen voordat de atomen schuiven). */
export const WACHT = .3;

const tel = mol => mol.reduce((s, [n, c]) => s + n * c, 0);
/** Het hele rekenmodel. Zes momenten, elk afgeleid uit het vorige met één regel:
    binden (elk molecuul C5 krijgt één C-atoom erbij) · breken (elk molecuul C6 wordt twee moleculen C3) ·
    eruit (er gaan evenveel C-atomen uit als er met CO₂ bij kwamen) · verdelen (wat overblijft wordt weer C5).
    `mol` is een lijst [aantal moleculen, C-atomen per molecuul] in de cyclus, `c` het aantal C-atomen in de cyclus,
    `erbij` en `eruit` zijn C-atomen, `weg` is het aantal moleculen C3 dat eruit is en `klaar` het aantal CO₂ dat buiten wacht. */
export function stadia(co2 = STANDAARD.co2) {
  if (!Number.isInteger(co2) || co2 < 3 || co2 % 3) throw new Error('cyclus-sluiten.js: het aantal CO₂ moet een drievoud zijn (anders gaat er geen heel molecuul C3 uit)');
  const maak = (naam, mol, erbij, weg, klaar) => ({ naam, mol, c: tel(mol), erbij, eruit: 3 * weg, weg, klaar });
  const begin = [[co2, 5]];
  const gebonden = begin.map(([n, c]) => [n, c + 1]);
  const gebroken = gebonden.map(([n, c]) => [2 * n, c / 2]);
  const weg = co2 / 3;                                         // co2 C-atomen eruit, in moleculen van drie
  const over = gebroken.map(([n, c]) => [n - weg, c]);
  const verdeeld = [[tel(over) / 5, 5]];
  return [maak('begin', begin, 0, 0, co2), maak('gebonden', gebonden, co2, 0, 0), maak('gebroken', gebroken, co2, 0, 0),
    maak('eruit', over, co2, weg, 0), maak('verdeeld', verdeeld, co2, weg, 0), maak('rond', verdeeld, co2, weg, co2)];
}

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) };
  if (m.co2 !== 3) throw new Error('cyclus-sluiten.js: de tekening heeft plek voor precies drie CO₂');
  return m;
}

/* Maten van de tekening (viewBox 360 × 300). Drie kolommen; een atoom is een bolletje met straal R, buren liggen D uit elkaar. */
const X0 = 14, X1 = 346, CX = [74, 180, 286], D = 17, R = 7;
const YK = 46, VAK0 = 60, VAK1 = 172, YB = 94, YM = 112, YA = 130, YU = 196;   // klaar · het vak van de cyclus · bovenste C3 · één rij · onderste C3 · eruit
const f1 = x => x.toFixed(1);
const rij = (ids, cx, y) => ids.map((id, j) => [id, [cx + (j - (ids.length - 1) / 2) * D, y]]);

/** Waar elk atoom op moment k (0 tot 5) ligt en bij welk molecuul het hoort. Atoom `g<kolom><nr>` zat al in de cyclus,
    `o<kolom>` komt uit CO₂ en `n<kolom>` is de CO₂ die aan het eind klaarstaat voor de volgende ronde.
    Geeft { mols: [{ ids, plek }], pos: { id: [x, y] } }; plek is 'cyclus', 'klaar' of 'uit'. */
export function plaats(k) {
  const mols = [], pos = {}, zet = (ids, plek, cx, y) => { mols.push({ ids, plek }); for (const [id, p] of rij(ids, cx, y)) pos[id] = p; };
  const g = (i, ...js) => js.map(j => `g${i}${j}`);
  for (let i = 0; i < 3; i++) {
    const a = [...g(i, 0, 1), `o${i}`], b = g(i, 2, 3, 4);
    if (k === 0) { zet(g(i, 0, 1, 2, 3, 4), 'cyclus', CX[i], YM); zet([`o${i}`], 'klaar', CX[i], YK); }
    if (k === 1) zet([...a, ...b], 'cyclus', CX[i], YM);
    if (k === 2 || k === 3) { zet(b, 'cyclus', CX[i], YB); if (k === 3 && i === 2) zet(a, 'uit', CX[i], YU); else zet(a, 'cyclus', CX[i], YA); }
  }
  if (k >= 4) {
    /* vijf moleculen C3 worden drie moleculen C5: een stukje schuift steeds naar het molecuul ernaast */
    zet(['g00', 'g01', 'o0', 'g02', 'g03'], 'cyclus', CX[0], YM);
    zet(['g04', 'g10', 'g11', 'o1', 'g12'], 'cyclus', CX[1], YM);
    zet(['g13', 'g14', 'g22', 'g23', 'g24'], 'cyclus', CX[2], YM);
    zet(['g20', 'g21', 'o2'], 'uit', CX[2], YU);
    if (k === 5) for (let i = 0; i < 3; i++) zet([`n${i}`], 'klaar', CX[i], YK);
  }
  return { mols, pos };
}

/** Wat er op tijdstip t (0 tot 1) te zien is. Een fase begint op haar stilstaande beeld (t = 0, 0,2, … , 1): het beeld staat
    eerst stil en schuift daarna naar het volgende. De tellers horen bij de fase: ze verspringen pas als de atomen aangekomen zijn. */
export function toestand(t, inst) {
  const m = model(inst), S = stadia(m.co2), p = klem(t) * (FASEN - 1), fase = Math.min(FASEN - 1, Math.floor(p + 1e-9));
  const u = fase === FASEN - 1 ? 0 : glad((p - fase - WACHT) / (1 - WACHT));
  return { ...S[fase], fase, u, schuift: u > 0 && u < 1 };
}

const NAMEN = { c5: 'C5', c6: 'C6', c3: 'C3' };
const naamVan = (I, c) => I[`c${c}`];
const stuks = (n, I, c) => `${n} ${n === 1 ? 'molecuul' : 'moleculen'} ${naamVan(I, c)}`;

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, [B, G, K, U, V, E] = stadia(model(inst).co2), per = s => s.mol[0][1], n = s => s.mol[0][0];
  return [
    `Het begin. In de cyclus zitten ${stuks(n(B), I, per(B))}. Elk heeft ${per(B)} C-atomen, samen ${B.c}. Buiten staan ${B.klaar} CO₂ klaar.`,
    `Elke CO₂ bindt aan één molecuul ${naamVan(I, per(B))}. Dat geeft ${stuks(n(G), I, per(G))}. Er zijn ${G.erbij} C-atomen bij gekomen: de teller staat op ${G.c}.`,
    `Elk molecuul ${naamVan(I, per(G))} breekt doormidden. Nu zijn er ${stuks(n(K), I, per(K))}. Het aantal C-atomen blijft ${K.c}.`,
    `Er gaat ${stuks(U.weg, I, per(K))} de cyclus uit, met ${U.eruit} C-atomen. Dat zijn er evenveel als er bij kwamen. Er blijven ${stuks(n(U), I, per(U))} over.`,
    `De ${stuks(n(U), I, per(U))} hebben samen ${U.c} C-atomen. Stukjes schuiven naar het molecuul ernaast. Zo ontstaan weer ${stuks(n(V), I, per(V))}.`,
    `De cyclus is rond. Er zijn weer ${stuks(n(E), I, per(E))}, met samen ${E.c} C-atomen. Er kwamen er ${E.erbij} bij en er gingen er ${E.eruit} uit. Nieuwe CO₂ staat klaar.`
  ];
}
const TITELS = ['Het begin', 'CO₂ erbij', 'Doormidden', 'Eén molecuul eruit', 'Opnieuw verdeeld', 'De cyclus is rond'];

const paren = mols => { const uit = new Set(); for (const m of mols) for (let j = 1; j < m.ids.length; j++) uit.add([m.ids[j - 1], m.ids[j]].sort().join(' ')); return uit; };
const pijl = (x, y) => `<path d="M${x} ${y - 11}v11m-5 -6l5 7l5 -7" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const bol = (x, y, nieuw, extra = '') => `<circle${extra} cx="${f1(x)}" cy="${f1(y)}" r="${R}" fill="${nieuw ? NIEUW : KOOL}" stroke="${INKT}" stroke-width="1.5"/>` + (nieuw ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="2.2" fill="#fff"${/opacity/.test(extra) ? extra.match(/ opacity="[\d.]+"/)[0] : ''}/>` : '');   // een wit stipje: kleur is niet de enige drager

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, S = toestand(t, inst), nu = plaats(S.fase), straks = S.schuift ? plaats(S.fase + 1) : nu;
  const plekVan = {}; for (const m of nu.mols) for (const id of m.ids) plekVan[id] = m.plek;
  const waar = id => { const a = nu.pos[id], b = straks.pos[id] || a; return [a[0] + (b[0] - a[0]) * S.u, a[1] + (b[1] - a[1]) * S.u]; };
  let s = `<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-fase="${S.fase}" x="${X0}" y="22" font-size="17" font-weight="700" fill="${INKT}">${TITELS[S.fase]}</text>`;
  /* het vak van de cyclus: een stippellijn, want het is de grens van de boekhouding en geen wand */
  s += `<rect x="${X0}" y="${VAK0}" width="${X1 - X0}" height="${VAK1 - VAK0}" rx="10" fill="#fff" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="6 4"/>`;
  s += `<text x="${X0 + 8}" y="${VAK0 + 18}" font-size="14" fill="${INKT}">in de cyclus</text>`;
  s += `<text x="${X0}" y="${YK + 5}" font-size="14" fill="${INKT}">erbij</text>${pijl(X0 + 38, YK + 6)}`;
  s += `<text x="${X0}" y="${YU + 5}" font-size="14" fill="${INKT}">eruit</text>${pijl(X0 + 38, YU + 6)}`;
  /* hoeveel moleculen er nu in de cyclus zitten: aantal en soort komen uit het model */
  const [aantal, per] = S.mol[0];
  s += `<text x="180" y="${VAK1 - 9}" text-anchor="middle" font-size="19" font-weight="700" fill="${INKT}"><tspan data-aantal>${aantal}</tspan> × <tspan data-stof="${per}">${naamVan(I, per)}</tspan></text>`;
  /* bindingen: tijdens het schuiven alleen de bindingen die blijven; nieuwe bindingen staan er zodra de atomen aangekomen zijn */
  const A = paren(nu.mols), B = paren(straks.mols);
  for (const p of A) if (B.has(p)) { const [a, b] = p.split(' ').map(waar); s += `<line data-binding x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/>`; }
  /* de atomen: één bolletje is één C-atoom. Wie stil ligt eerst, wie schuift erbovenop. */
  const ids = Object.keys(nu.pos), ver = id => { const b = straks.pos[id] || nu.pos[id]; return Math.hypot(b[0] - nu.pos[id][0], b[1] - nu.pos[id][1]); };
  for (const id of ids.sort((a, b) => ver(a) - ver(b))) { const [x, y] = waar(id); s += bol(x, y, id[0] !== 'g', ` data-atoom="${id}" data-plek="${plekVan[id]}"`); }
  /* de CO₂ voor de volgende ronde komt pas in beeld terwijl de laatste fase eraan komt */
  if (S.schuift) for (const id of Object.keys(straks.pos)) if (!nu.pos[id]) { const [x, y] = straks.pos[id]; s += bol(x, y, true, ` data-atoom="${id}" data-plek="komt" opacity="${S.u.toFixed(2)}"`); }
  /* de drie tellers */
  const teller = (y, naam, tekst, waarde) => `<text x="${X0}" y="${y}" font-size="14" fill="${INKT}">${tekst}</text><text data-teller="${naam}" x="${X1}" y="${y}" text-anchor="end" font-size="19" font-weight="700" fill="${INKT}">${waarde}</text>`;
  s += teller(230, 'cyclus', 'C-atomen in de cyclus', S.c);
  s += teller(252, 'erbij', 'Erbij gekomen met CO₂', S.erbij);
  s += teller(274, 'eruit', 'Eruit gegaan als suiker', S.eruit);
  /* legenda */
  s += bol(X0 + 8, 289, false) + `<text x="${X0 + 22}" y="294" font-size="14" fill="${INKT}">C-atoom</text>`;
  s += bol(150, 289, true) + `<text x="164" y="294" font-size="14" fill="${INKT}">C-atoom uit CO₂</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere namen voor de moleculen als instelling. Doet niets buiten de
    browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function cyclusAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);   // een instelling die niet in de tekening past, wordt hier al geweigerd
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: 'De C-atomen in de calvincyclus als bolletjes. CO₂ komt erbij, de moleculen breken doormidden, één molecuul gaat eruit en de rest wordt opnieuw verdeeld. Drie tellers lopen mee.',
    teken: t => beeld(t, inst)
  };
}
