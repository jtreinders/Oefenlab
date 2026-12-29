// Verkeersexamen op de fiets: een vaste route met controleposten en een beoordeling per post.
// De route staat in coördinaten (Rijksdriehoek, meters) met straatnamen, niet in wegnummers: die kunnen bij een nieuwe kaart veranderen.
// De opzet (controleposten, 80 procent, ernstige fouten) volgt de openbare handleiding van Veilig Verkeer Nederland. De teksten zijn van Oefenlab.
const hyp = Math.hypot;
export const VINKHUIZEN = {
  v: 1, stad: 'groningen', naam: 'Ronde door Vinkhuizen',
  // begin, tussenpunten en eind: [x, y, straat]
  punten: [[231321, 582304, 'Koperstraat'], [231479, 582157, 'Zilverlaan'], [231137, 583047, 'Kornalijnlaan'], [230810, 582522, 'Kwartsstraat'], [231321, 582304, 'Koperstraat']],
  // kruispunt [x, y], van welke straat naar welke straat, wat de post beoordeelt en welk verkeer er dan komt
  posten: [
    { p: [231340, 582245], van: 'Koperstraat', naar: 'Metaallaan', toets: ['achterom', 'hand', 'voorrang'], komt: 'haaientanden', t: 'Linksaf bij haaientanden' },
    { p: [231437, 582144], van: 'Mangaanstraat', naar: 'Zilverlaan', toets: ['achterom', 'voorrang', 'bocht'], komt: 'rechts', t: 'Linksaf op een gelijkwaardig kruispunt' },
    { p: [231673, 582220], van: 'Zilverlaan', naar: 'Kobaltstraat', toets: ['achterom', 'hand', 'voorrang'], komt: 'afslaan', t: 'Linksaf met een tegenligger' },
    { p: [231634, 582339], van: 'Kobaltstraat', naar: 'Metaallaan', toets: ['hand', 'rem', 'voorrang'], komt: 'haaientanden', t: 'Een drukke weg op' },
    { p: [231522, 582595], van: 'Goudlaan', naar: 'Goudlaan', toets: ['rem', 'voorrang'], komt: 'rechts', t: 'Rechtdoor, verkeer van rechts' },
    { p: [231456, 582798], van: 'Goudlaan', naar: 'Goudlaan', af: [231448, 582829], toets: ['voorrang', 'af'], komt: 'rotonde', t: 'De rotonde' },
    { p: [231349, 583116], van: 'Goudlaan', naar: 'Kornalijnlaan', toets: ['achterom', 'hand', 'voorrang'], komt: 'afslaan', t: 'Linksaf vanaf een voorrangsweg' },
    { p: [230817, 582944], van: 'Kornalijnlaan', naar: 'Kwartsstraat', toets: ['voorrang', 'plaats'], komt: 'rechts', t: 'Verkeer van rechts' },
    { p: [230858, 582375], van: 'Kwartsstraat', naar: 'Pyrietstraat', toets: ['achterom', 'hand', 'bocht'], komt: 'afslaan', t: 'Linksaf met een ruime bocht' },
    { p: [231028, 582430], van: 'Pyrietstraat', naar: 'Pyrietstraat', toets: ['rem', 'voorrang'], komt: 'rechts', t: 'Rechtdoor bij een zijstraat van rechts' },
    { p: [231293, 582390], van: 'Radiumstraat', naar: 'Koperstraat', toets: ['hand', 'bocht'], komt: '', t: 'Rechtsaf met een korte bocht' } ] };

// Een les voor het spel: vaste tijd en drukte, zodat het voor iedereen gelijk is.
export const EXAMEN = { id: 'fietsexamen', fiets: true, druk: 1, dag: 1, uur: 10 };
const PROCENT = .8;
const GOED = { achterom: 'Achterom gekeken', hand: 'Hand uitgestoken', voorrang: 'Voorrang goed', rem: 'Op tijd afgeremd', bocht: 'Bocht goed genomen', plaats: 'Rechts gereden', af: 'Hand uit bij het verlaten' };
const FOUT = {
  achterom: r => r === 'laat' ? 'Kijk eerst achterom en steek daarna pas je hand uit' : 'Kijk achterom voordat je links afslaat', hand: () => 'Steek op tijd je hand uit, minstens een seconde lang', voorrang: () => 'Laat het andere verkeer voorgaan',
  rem: () => 'Rem af voor het kruispunt, zodat je nog kunt stoppen', bocht: ri => ri === 'links' ? 'Maak een ruime bocht en eindig rechts op de weg' : 'Maak een korte bocht en blijf rechts', plaats: () => 'Fiets rechts op de rijbaan', af: () => 'Steek je rechterhand uit voordat je de rotonde verlaat' };
const ONVEILIG = { weghelft: 'Links van het midden gereden', stoep: 'Naast de rijbaan gereden', rijbaan: 'Fietspad niet gebruikt', geraakt: 'Iets langs de weg geraakt' };
const ERNSTIG = { zebra: 'Een voetganger bij het zebrapad niet voor laten gaan', rood: 'Door rood gereden', botsing: 'Een botsing', afstand: 'Achterop een ander gereden', voetganger: 'Een voetganger geraakt', spook: 'Tegen de rijrichting in gereden' };

/* ---------- route op de kaart leggen ---------- */
function zoekPunt(net, nul, [X, Y, straat], rol) {
  const x = X - nul[0], y = Y - nul[1], b = net.klik(x, y, 'fiets', 60, rol); if (b && net.wegen[b.w].n === straat) return b; const goed = net.bereik('fiets')[rol]; let best = null;
  for (const e of net.bij(x, y, 100)) { const w = net.wegen[e]; if (w.n !== straat || !(goed.has(e * 2) || goed.has(e * 2 + 1))) continue; for (let s = 0; s <= w.L; s += 2) { const q = net.punt(w, s), d = hyp(q.x - x, q.y - y); if (d < 90 && (!best || d < best.d)) best = { d, w: e, s, x: q.x, y: q.y }; } } return best; }
// Geeft de route met de posten die op deze kaart kloppen. Wat niet klopt, komt in `mis`.
export function legRoute(net, nul, O = VINKHUIZEN) {
  const P = O.punten.map((p, i) => zoekPunt(net, nul, p, i === 0 ? 'b' : i === O.punten.length - 1 ? 'e' : 'v')); if (P.some(p => !p)) return null; const r = net.eigen('fiets', P); if (!r.q) return null; const naam = (k, a) => net.wegen[k.ar[a].e].n, mis = [], posten = []; let van = 0;
  O.posten.forEach((o, n) => { const x = o.p[0] - nul[0], y = o.p[1] - nul[1]; let b = -1, bd = 15; r.st.forEach((s, i) => { if (i < van || s.k.ar.length < 3 || naam(s.k, s.i) !== o.van || !o.af && naam(s.k, s.j) !== o.naar) return; const d = hyp(s.k.x - x, s.k.y - y); if (d < bd) { bd = d; b = i; } }); let af = b;
    if (b >= 0 && o.af) { af = -1; bd = 15; r.st.forEach((s, i) => { if (i <= b || naam(s.k, s.j) !== o.naar) return; const d = hyp(s.k.x - o.af[0] + nul[0], s.k.y - o.af[1] + nul[1]); if (d < bd) { bd = d; af = i; } }); }
    if (b < 0 || af < 0 || !r.st[b].k.zeker) { mis.push(n + 1); return; } van = af + 1; posten.push({ ...o, n: n + 1, st: b, af, ri: o.af ? 'rechtdoor' : net.richting(r.st[b].k, r.st[b].i, r.st[b].j) }); });
  return { q: r.q, st: r.st, m: r.m, be: r.be, ei: r.ei, posten, mis }; }
// Alleen het stuk rond één post, om die apart te oefenen.
export function stukje(net, R, o) { let a = o.st, d = 0; const len = i => { const w = net.wegen[R.q[i] >> 1]; return w.L - w.stop[0] - w.stop[1]; }; d = len(a); while (a > 0 && d < 85) d += len(--a) + 8; let b = o.af + 1, e = len(b); while (b < R.q.length - 1 && e < 22) e = len(++b); return { q: R.q.slice(a, b + 1), st: R.st.slice(a, b), m: d + 30, be: Math.max(0, d - 95), ei: Math.min(e, 30), posten: [{ ...o, st: o.st - a, af: o.af - a }], mis: [] }; }

/* ---------- beoordeling onderweg ---------- */
// Alles wat bij een post is gemeten staat in p.ex, zodat "opnieuw proberen" het ook terugzet.
export class Examen {
  constructor(w, R, oefen, zeg, bij) { this.w = w; this.R = R; this.oefen = oefen; this.zeg = zeg; this.bij = bij; const p = w.speler; p.ex = { post: 0, kijkT: -99, res: [], P: {}, knip: '', knipT: 0, zei: '' }; w.via = () => this.via(); w.wens = q => this.wens(q); this.koppel();
    zeg(oefen ? 'Volg de pijl linksboven. Bij elke controlepost help ik je. Fiets rustig weg.' : 'Het examen begint. Volg de pijl linksboven. Veel succes!', 5); }
  // Zoek de posten in de rijlijn. Na omrijden is die lijn nieuw.
  koppel() { const p = this.w.speler; this.L = p.L; this.pas = this.R.posten.map((o, n) => { if (n < p.ex.post) return null; const f = (i) => { const s = this.R.st[i]; return p.pas.find(q => q.k === s.k && q.i === s.i && q.j === s.j && q.s1 > p.s - 12); }, in_ = f(o.st), af = f(o.af); return in_ && af ? { in: in_, af } : null; }); }
  // Verkeerd gereden? Dan loopt de nieuwe route eerst langs de posten die nog komen.
  via() { const n = this.w.n, u = []; for (const o of this.R.posten.slice(this.w.speler.ex.post)) for (const [i, a] of [[o.st, 'i'], [o.af, 'j']]) { const s = this.R.st[i], r = s.k.ar[s[a]], w = n.wegen[r.e], q = n.punt(w, w.L / 2); u.push({ w: w.i, s: w.L / 2, ri: a === 'i' ? n.in(r) : n.uit(r), x: q.x, y: q.y }); } return u; }
  wens(q) { const i = this.pas.findIndex(x => x?.in === q); return i >= 0 && this.R.posten[i].komt ? { wie: 'a', reden: this.R.posten[i].komt } : null; }
  achterom() { const p = this.w.speler; p.ex.kijkT = this.w.t; }
  spreek(sleutel, t, duur = 5) { const X = this.w.speler.ex; if (!this.oefen || X.zei === sleutel) return; X.zei = sleutel; this.zeg(t, duur); }
  stap() {
    const w = this.w, p = w.speler, X = p.ex; if (w.voorval || !X) return; if (p.L !== this.L) this.koppel(); if (p.knip !== X.knip) { X.knip = p.knip; X.knipT = w.t; } const o = this.R.posten[X.post], P = this.pas[X.post]; if (!o || !P) return;
    const q = P.in, d = q.s0 - p.s; if (d > 62) return; const M = X.P[X.post] ??= { van: w.uitslagen.length, t0: w.t, kijk: -1, hand: 0, eerst: -1, laag: 99, uit: 0, buiten: 0, plek: 0, af: 0 }, dt = Math.min(.1, w.t - (X.t ?? w.t)); X.t = w.t;
    if (X.kijkT >= M.t0 && d > 0 && M.kijk < 0) M.kijk = X.kijkT;
    if (d > 0 && d < 40 && o.ri !== 'rechtdoor' && p.knip === o.ri) { if (M.eerst < 0) M.eerst = Math.max(M.t0, X.knipT); M.hand += dt; }
    if (d > 0 && d < 10) M.laag = Math.min(M.laag, Math.abs(p.v));
    if (p.s > q.s0 && p.s < q.s1) M.buiten = Math.max(M.buiten, p.d);
    const v = p.o; if (p.s > q.s1 + 1.5 && p.s < q.s1 + 8 && v && !v.k) M.plek = v.rechts > .1 && v.buiten < .4 ? 1 : -1;
    const da = P.af.s0 - p.s; if (P.af !== q && da > -1 && da < 28 && p.s > q.s0 && p.knip === 'rechts') M.af += dt;
    this.help(o, M, d, da, P); if (p.s > P.af.s1 + 6) this.rond(o, M); }
  help(o, M, d, da, P) { if (!this.oefen) return; const id = o.n + ':', links = o.ri === 'links'; if (this.w.t < 3) return;
    if (P.af !== P.in && d < 0 && da > 0 && da < 28) return this.spreek(id + 'af', 'Hier ga je van de rotonde af. Steek je rechterhand uit.');
    if (d < 0) return; if (links && M.kijk < 0) return this.spreek(id + 'kijk', `Post ${o.n}. Je gaat zo linksaf. Kijk eerst achterom.`); if (o.ri !== 'rechtdoor' && M.hand <= 0) { if (d < 40) this.spreek(id + 'hand', links ? 'Goed. Steek nu je linkerhand uit.' : `Post ${o.n}. Je gaat zo rechtsaf. Steek je rechterhand uit.`); return; }
    if (d < 34) this.spreek(id + 'voor', { haaientanden: 'Haaientanden. Rem af en kijk naar links en rechts. Laat iedereen op de andere weg voorgaan.', rechts: 'Een gelijkwaardig kruispunt. Rem af. Verkeer van rechts gaat voor.', afslaan: 'Kijk vooruit. Een tegenligger die rechtdoor gaat, laat je voorgaan.', rotonde: 'Rem af. Laat voetgangers op het zebrapad en verkeer op de rotonde voorgaan.' }[o.komt] || 'Maak een korte bocht en blijf rechts.', 6); }
  rond(o, M) { const w = this.w, X = w.speler.ex, U = w.uitslagen.slice(M.van), f = U.some(u => u.soort === 'fout'), r = {};
    for (const t of o.toets) r[t] = t === 'achterom' ? M.kijk >= 0 && (M.eerst < 0 || M.kijk <= M.eerst + .3) : t === 'hand' ? M.hand >= 1 : t === 'voorrang' ? !f : t === 'rem' ? M.laag <= 4.5 : t === 'bocht' ? M.plek > 0 && M.buiten < 2.6 : t === 'plaats' ? !U.some(u => u.soort === 'let' && ONVEILIG[u.reden]) : M.af >= .8;
    X.res[X.post] = { n: o.n, r, laat: M.kijk >= 0, ernstig: f }; X.post++; const g = Object.values(r).filter(Boolean).length, tot = o.toets.length, eerste = o.toets.find(t => !r[t]);
    if (this.oefen) { X.zei = 'na' + o.n; this.zeg(eerste ? `Post ${o.n}: ${g} van ${tot} goed. ${uitleg(o, X.res[X.post - 1], eerste)}.` : `Post ${o.n}: alles goed!`, 6); } this.bij?.(); } }
const uitleg = (o, k, t) => FOUT[t](t === 'achterom' ? k.laat && 'laat' : o.ri);

/* ---------- uitslag ---------- */
export function uitslag(w, R) {
  const X = w.speler.ex, U = w.uitslagen, posten = R.posten.map((o, i) => { const k = X.res[i]; return { o, k, regels: o.toets.map(t => k?.r[t] ? [true, GOED[t]] : [false, k ? uitleg(o, k, t) : 'Deze post heb je niet gereden']) }; });
  const max = posten.reduce((s, p) => s + p.regels.length, 0), ok = posten.reduce((s, p) => s + p.regels.filter(r => r[0]).length, 0), telt = {}, erg = {};
  // Onveilig fietsen kost een punt, behalve waar een post het al beoordeelt.
  const bijPost = Object.entries(X.P).filter(([i]) => R.posten[i].toets.includes('plaats')).map(([i, M]) => [M.van, X.P[+i + 1]?.van ?? M.van + 3]); U.forEach((u, i) => { if (u.soort === 'fout') { const n = ERNSTIG[u.reden] || 'Geen voorrang gegeven'; erg[n] = (erg[n] || 0) + 1; } else if (u.soort === 'let' && ONVEILIG[u.reden] && !bijPost.some(([a, b]) => i >= a && i < b)) telt[ONVEILIG[u.reden]] = (telt[ONVEILIG[u.reden]] || 0) + 1; });
  const af = Object.values(telt).reduce((a, b) => a + b, 0), punten = Math.max(0, ok - af), nodig = Math.ceil(max * PROCENT), ernstig = Object.values(erg).reduce((a, b) => a + b, 0); return { posten, max, punten, af, nodig, telt, erg, ernstig, ok: punten >= nodig && !ernstig }; }

/* ---------- voortgang, alleen op dit apparaat ---------- */
const SL = 'voorrang_fietsexamen'; export const lees = () => { try { return JSON.parse(localStorage.getItem(SL)) || {}; } catch { return {}; } };
export function bewaar(u) { try { const v = lees(); localStorage.setItem(SL, JSON.stringify({ n: (v.n || 0) + 1, best: Math.max(v.best || 0, u.punten), ok: !!v.ok || u.ok })); } catch { /* opslag geblokkeerd: het examen werkt gewoon door */ } }

/* ---------- schermen ---------- */
// a = de haken die app.js geeft: $, S, toon, scherm, start, net, w, nul, zeg, THREE, beeld.
export function maakExamen(a) {
  const { $, S, toon } = a; let R = null, stuk = null, oefen = true, coach = null, vlaggen = null; const el = (t, tekst, kl) => { const e = document.createElement(t); if (tekst) e.textContent = tekst; if (kl) e.className = kl; return e; };
  const route = () => { R ??= legRoute(a.net, a.nul); return R; }, nu = () => stuk || R;
  function kaart() { const c = $('exkaart'), W = c.clientWidth, H = c.clientHeight, r = route(); if (!W || !r) return; const q = Math.min(2, devicePixelRatio || 1), n = a.net, g = c.getContext('2d'); c.width = W * q; c.height = H * q; g.scale(q, q); const pts = r.q.map(s => n.wegen[s >> 1]), X0 = [1e9, -1e9, 1e9, -1e9]; for (const w of pts) w.x.forEach((x, i) => { X0[0] = Math.min(X0[0], x); X0[1] = Math.max(X0[1], x); X0[2] = Math.min(X0[2], w.y[i]); X0[3] = Math.max(X0[3], w.y[i]); });
    const cx = (X0[0] + X0[1]) / 2, cy = (X0[2] + X0[3]) / 2, f = Math.min((W - 40) / (X0[1] - X0[0]), (H - 40) / (X0[3] - X0[2])), X = x => W / 2 + (x - cx) * f, Y = y => H / 2 - (y - cy) * f, lijn = (w, d, k) => { g.beginPath(); w.x.forEach((x, i) => g.lineTo(X(x), Y(w.y[i]))); g.lineWidth = d; g.strokeStyle = k; g.stroke(); };
    g.fillStyle = '#eef2f4'; g.fillRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round'; for (const w of n.wegen) if (w.t !== 'FP' && Math.abs(X(w.x[0]) - W / 2) < W && Math.abs(Y(w.y[0]) - H / 2) < H) lijn(w, w.f < 6 ? 4 : 2, '#c2ccd4'); for (const w of pts) lijn(w, 5, '#0a4a9c');
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 13px Overpass,sans-serif'; const bol = (x, y, t, kl, i, s) => { g.beginPath(); g.arc(X(x), Y(y), s, 0, 7); g.fillStyle = kl; g.fill(); g.lineWidth = 2; g.strokeStyle = '#10233c'; g.stroke(); g.fillStyle = i; g.fillText(t, X(x), Y(y) + 1); }; for (const o of r.posten) { const k = r.st[o.st].k; bol(k.x, k.y, o.n, '#ffc81f', '#10233c', 11); } const w0 = n.wegen[r.q[0] >> 1], p0 = n.punt(w0, w0.L / 2); bol(p0.x, p0.y, 'S', '#168a48', '#fff', 11); }
  function blad() { const r = route(), v = lees(); if (!r) { $('exinfo').textContent = 'De examenroute past niet op deze kaart. Probeer het later opnieuw.'; $('exoefen').disabled = $('exstart').disabled = true; return; } $('exinfo').textContent = `Je fietst ${(r.m / 1000).toFixed(1).replace('.', ',')} km door Vinkhuizen in Groningen, langs ${r.posten.length} controleposten. Dat duurt ongeveer een kwartier.`; $('exbest').textContent = v.n ? `${v.ok ? '✓ Geslaagd. ' : ''}Beste score op dit apparaat: ${v.best} punten.` : ''; toon('exbest', !!v.n);
    if (!$('exposten').children.length) $('exposten').replaceChildren(...r.posten.map((o, i) => { const l = el('li'), b = el('button'); b.dataset.post = i; b.append(el('b', `${o.n}. ${o.t}`), el('span', o.van === o.naar ? o.van : `${o.van}, ${o.ri === 'links' ? 'linksaf' : o.ri === 'rechts' ? 'rechtsaf' : 'rechtdoor'} naar ${o.naar}`)); l.append(b); return l; })); kaart(); }
  function begin(hoe, post) { if (!route()) return; oefen = hoe; stuk = post === undefined ? null : stukje(a.net, R, R.posten[post]); S.les = { ...EXAMEN, examen: !oefen, stil: true }; S.route = nu(); S.eigen = true; a.start(); }
  // Een vlag met een nummer langs de weg, zodat je de controlepost ziet staan.
  function zetVlaggen() { vlaggen?.removeFromParent(); const T = a.THREE, G = vlaggen = new T.Group(), w = a.w, p = w.speler; coach.pas.forEach((x, i) => { if (!x) return; const s = Math.max(3, x.in.s0 - 9), q = p.L.op(s), W = a.net.wegen[x.in.k.ar[x.in.i].e], m = a.net.punt(W, W.L / 2), r = (W.w / 2 + .9) - Math.max(0, Math.min(2, -(m.x - q.x) * Math.sin(q.hoek) + (m.y - q.y) * Math.cos(q.hoek))), c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#ffc81f'; g.fillRect(0, 0, 64, 128); g.fillStyle = '#10233c'; g.font = '800 44px Overpass,sans-serif'; g.textAlign = 'center'; g.fillText(nu().posten[i].n, 32, 52); g.font = '700 19px Overpass,sans-serif'; g.fillText('POST', 32, 92); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
      const v = new T.Group(), paal = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.6, 8).translate(0, 1.3, 0), new T.MeshStandardMaterial({ color: '#e9edf0' })), doek = new T.Mesh(new T.PlaneGeometry(.75, 1.5).translate(.4, 1.8, 0), new T.MeshStandardMaterial({ map: t, roughness: .8 })), rug = new T.Mesh(new T.PlaneGeometry(.75, 1.5).rotateY(Math.PI).translate(.4, 1.8, -.01), doek.material); paal.castShadow = doek.castShadow = true; v.add(paal, doek, rug); v.position.set(q.x + Math.sin(q.hoek) * r, q.z, -(q.y - Math.cos(q.hoek) * r)); v.rotation.y = q.hoek - Math.PI / 2; G.add(v); }); a.beeld.s.add(G); }
  function eind() { const w = a.w, u = uitslag(w, nu()), D = $('uu'), los = !!stuk; coach = null; S.fase = 'eind'; if (!los && !oefen) bewaar(u); for (const i of ['opnieuw', 'terugkijk', 'uitleg2']) toon(i, false); $('uitslag').className = 'vel ' + (u.ok ? 'goed' : 'half');
    $('ut').textContent = los ? (u.punten === u.max && !u.ernstig ? `Post ${u.posten[0].o.n}: alles goed` : `Post ${u.posten[0].o.n}: nog even oefenen`) : oefen ? `Oefenrit klaar: ${u.punten} van de ${u.max} punten` : u.ok ? 'Geslaagd voor het oefenexamen' : 'Nog niet geslaagd'; const p = el('p', los ? `Je haalde ${u.punten} van de ${u.max} punten.` : `Je haalde ${u.punten} van de ${u.max} punten. Je hebt er minstens ${u.nodig} nodig, en geen ernstige fout.`); D.replaceChildren(p);
    const lijst = (kop, o) => { if (!Object.keys(o).length) return; const l = el('ul'); for (const [n, k] of Object.entries(o)) l.append(el('li', n + (k > 1 ? `: ${k} keer` : ''))); D.append(el('h3', kop, 'kl'), l); }; lijst(u.ernstig === 1 ? 'Ernstige fout' : 'Ernstige fouten', u.erg); lijst(los ? 'Let op' : `Onveilig gefietst: ${u.af} ${u.af === 1 ? 'punt' : 'punten'} eraf`, u.telt);
    const O = el('ol', '', 'exlijst'); for (const { o, regels } of u.posten) { const l = el('li'), fout = regels.some(r => !r[0]); l.append(el('b', `Post ${o.n}: ${o.t}`)); for (const [ok, t] of regels) l.append(el('span', `${ok ? '✓' : '✗'} ${t}`, ok ? 'ok' : 'nee')); if (fout && !los) { const b = el('button', `Post ${o.n} oefenen`); b.dataset.post = R.posten.findIndex(x => x.n === o.n); l.append(b); } O.append(l); } D.append(O);
    D.append(el('p', 'Hier kijk je achterom met een knop. Zo oefen je de volgorde. Echt achteromkijken en sturen met één hand oefen je buiten, samen met een volwassene.')); $('verder').className = 'hoofd'; $('verder').textContent = los ? 'Deze post opnieuw' : oefen ? 'Naar het oefenexamen' : 'Nog een keer'; toon('naarmenu', true); $('naarmenu').textContent = 'Terug naar het begin'; a.scherm(); $('uitslag').scrollTop = 0; $('verder').focus({ preventScroll: true }); }
  $('exoefen').onclick = () => begin(true); $('exstart').onclick = () => begin(false); for (const id of ['exposten', 'uu']) $(id).addEventListener('click', e => { const b = e.target.closest('[data-post]'); if (b) begin(true, +b.dataset.post); });
  $('achterom').onclick = () => kijkOm(); let om = -9; function kijkOm() { if (!coach) return; om = performance.now(); coach.achterom(); }
  return { route, blad, kaart, eind, kijkOm, get omkijken() { return performance.now() - om < 1100; }, coach() { coach = new Examen(a.w, nu(), oefen, a.zeg, a.punten); zetVlaggen(); return coach; }, verder() { if (stuk) begin(true, R.posten.findIndex(x => x.n === stuk.posten[0].n)); else begin(false); }, uit() { coach = null; stuk = null; vlaggen?.removeFromParent(); vlaggen = null; }, stand() { const X = a.w?.speler?.ex, r = nu(); return X && r ? `Post ${Math.min(r.posten.length, X.post + 1)} van ${r.posten.length}` : r ? `Post 1 van ${r.posten.length}` : ''; }, rotonde(q) { return !!coach?.pas.some(P => P && P.in === q && P.af !== q); } }; }
