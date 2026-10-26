
// ===== NETJES ORDENEN =====
// 1. Netlijst bepalen: welke aansluitingen van onderdelen zijn met elkaar verbonden (draden zelf tellen niet).
// 2. Onderdelen recht zetten (veelvoud van 90°), uitlijnen in rijen/kolommen, op een raster zetten en uit elkaar schuiven.
// 3. Alle draden opnieuw leggen: alleen horizontaal/verticaal, om de onderdelen heen; losse draadeinden verdwijnen.
// 4. Controleren dat de verbindingen precies hetzelfde zijn gebleven; zo niet, dan wordt alles teruggezet.
const TIDY = { grid: 20, gap: 80, stub: 26 };
const tkey = (e, i) => e.id + ':' + i;

function netPartition() {
  const { nNodes } = connectivity(Circuit.elements);
  const par = Array.from({ length: nNodes }, (_, i) => i), find = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
  for (const w of Circuit.elements) if (isWire(w)) { const a = find(w._n[0]), b = find(w._n[1]); if (a !== b) par[a] = b; }   // draden voegen knooppunten samen
  const nets = new Map();
  for (const e of Circuit.elements) if (!isWire(e)) e._n.forEach((n, i) => { const r = find(n); if (!nets.has(r)) nets.set(r, []); nets.get(r).push({ e, i }); });
  return [...nets.values()].filter(l => l.length >= 2);
}
const partKey = nets => nets.map(l => l.map(t => tkey(t.e, t.i)).sort().join(',')).sort().join('|');

function placeComponents(comps) {
  const G = TIDY.grid, snap = v => Math.round(v / G) * G;
  for (const e of comps) if (e.canRotate) e.ang = (Math.round(e.ang / (Math.PI / 2)) % 4 + 4) % 4 * Math.PI / 2;
  // uitlijnen: middelpunten die bijna op één lijn liggen precies gelijk maken
  for (const ax of ['x', 'y']) {
    const s = [...comps].sort((a, b) => a[ax] - b[ax]); let grp = [];
    const flush = () => { if (grp.length > 1) { const m = grp.reduce((t, e) => t + e[ax], 0) / grp.length; grp.forEach(e => e[ax] = m); } grp = []; };
    for (const e of s) { if (grp.length && e[ax] - grp[0][ax] > 45) flush(); grp.push(e); }
    flush();
  }
  for (const e of comps) { e.x = snap(e.x); e.y = snap(e.y); }
  // overlap wegwerken: onderdelen met te weinig tussenruimte uit elkaar schuiven
  for (let it = 0; it < 80; it++) {
    let moved = false;
    for (let i = 0; i < comps.length; i++) for (let j = i + 1; j < comps.length; j++) {
      const a = comps[i].worldBox(), b = comps[j].worldBox(), g = TIDY.gap;
      const ox = Math.min(a[2], b[2]) - Math.max(a[0], b[0]) + g, oy = Math.min(a[3], b[3]) - Math.max(a[1], b[1]) + g;
      if (ox <= 0 || oy <= 0) continue;
      const B = comps[j], A = comps[i];
      if (ox < oy) { const d = snap(ox / 2 + G); if (B.x >= A.x) { B.x += d; A.x -= 0; } else B.x -= d; }
      else { const d = snap(oy / 2 + G); if (B.y >= A.y) B.y += d; else B.y -= d; }
      moved = true;
    }
    if (!moved) break;
  }
}

// --- draden leggen ---
function outward(e, t) { // richting waarin een draad het onderdeel het best kan verlaten
  const b = e.worldBox(), d = [[t.x - b[0], -1, 0], [b[2] - t.x, 1, 0], [t.y - b[1], 0, -1], [b[3] - t.y, 0, 1]];
  d.sort((p, q) => p[0] - q[0]);
  const [dist, dx, dy] = d[0], L = dist + TIDY.stub;
  return { x: t.x + dx * L, y: t.y + dy * L };
}
function segHitsBox(p, q, b) { // asrecht lijnstuk door rechthoek?
  const x0 = Math.min(p.x, q.x), x1 = Math.max(p.x, q.x), y0 = Math.min(p.y, q.y), y1 = Math.max(p.y, q.y);
  return x1 > b[0] && x0 < b[2] && y1 > b[1] && y0 < b[3];
}
function simplify(pts) {
  const out = [];
  for (const p of pts) {
    const q = { x: Math.round(p.x), y: Math.round(p.y) };
    if (out.length && out[out.length - 1].x === q.x && out[out.length - 1].y === q.y) continue;
    if (out.length >= 2) { const a = out[out.length - 2], b = out[out.length - 1]; if ((a.x === b.x && b.x === q.x) || (a.y === b.y && b.y === q.y)) out.pop(); }
    out.push(q);
  }
  return out;
}
function routeAll(comps, nets) {
  const boxes = comps.map(e => ({ e, b: e.worldBox().map((v, k) => v + (k < 2 ? -12 : 14)) }));
  const allTerms = []; for (const e of comps) e.terms().forEach((t, i) => allTerms.push({ x: t.x, y: t.y, k: tkey(e, i) }));
  const used = [];                 // al gelegde lijnstukken: {p, q, net}
  const points = new Map();        // hoekpunten: "x,y" -> net
  const wires = [];
  nets.forEach((net, ni) => {
    const T = net.map(t => { const p = t.e.terms()[t.i]; return { p: { x: p.x, y: p.y }, s: outward(t.e, p), e: t.e, k: tkey(t.e, t.i) }; });
    const mine = new Set(T.map(t => t.k));
    // minimale opspannende boom (Manhattan-afstand)
    const inTree = [0], edges = [];
    while (inTree.length < T.length) {
      let best = null;
      for (const a of inTree) for (let b = 0; b < T.length; b++) if (!inTree.includes(b)) {
        const d = Math.abs(T[a].s.x - T[b].s.x) + Math.abs(T[a].s.y - T[b].s.y);
        if (!best || d < best.d) best = { a, b, d };
      }
      inTree.push(best.b); edges.push([best.a, best.b]);
    }
    for (const [ia, ib] of edges) {
      const A = T[ia], B = T[ib], cands = [];
      if (A.p.x === B.p.x || A.p.y === B.p.y) cands.push([A.p, B.p]);
      const ext = (t, k) => { const dx = Math.sign(t.s.x - t.p.x), dy = Math.sign(t.s.y - t.p.y); return { x: t.s.x + dx * 20 * k, y: t.s.y + dy * 20 * k }; };
      for (let ka = 0; ka < 3; ka++) for (let kb = 0; kb < 3; kb++) {   // stompjes van verschillende lengte = parallelle 'rijstroken'
      const sa = ext(A, ka), sb = ext(B, kb);
      cands.push([A.p, sa, { x: sb.x, y: sa.y }, sb, B.p], [A.p, sa, { x: sa.x, y: sb.y }, sb, B.p]);
      for (const f of [0.5, 0.25, 0.75, 0, 1]) {
        const mx = Math.round((sa.x + (sb.x - sa.x) * f) / 10) * 10, my = Math.round((sa.y + (sb.y - sa.y) * f) / 10) * 10;
        cands.push([A.p, sa, { x: mx, y: sa.y }, { x: mx, y: sb.y }, sb, B.p], [A.p, sa, { x: sa.x, y: my }, { x: sb.x, y: my }, sb, B.p]);
      }
      for (const off of [-60, 60, -120, 120]) { // om obstakels heen
        const my = Math.round((Math.min(sa.y, sb.y) + (off < 0 ? off : 0) + (off > 0 ? Math.max(sa.y, sb.y) - Math.min(sa.y, sb.y) + off : 0)) / 10) * 10;
        const mx = Math.round((Math.min(sa.x, sb.x) + (off < 0 ? off : 0) + (off > 0 ? Math.max(sa.x, sb.x) - Math.min(sa.x, sb.x) + off : 0)) / 10) * 10;
        cands.push([A.p, sa, { x: sa.x, y: my }, { x: sb.x, y: my }, sb, B.p], [A.p, sa, { x: mx, y: sa.y }, { x: mx, y: sb.y }, sb, B.p]);
      }
      }
      const sa = A.s, sb = B.s;
      let best = null;
      const dA = { x: Math.sign(sa.x - A.p.x), y: Math.sign(sa.y - A.p.y) }, dB = { x: Math.sign(sb.x - B.p.x), y: Math.sign(sb.y - B.p.y) };
      for (const c of cands) {
        const pts = simplify(c); if (pts.length < 2) continue;
        let score = 0, bad = false;
        if (c.length === 2) { // rechtstreeks: alleen als beide aansluitingen naar elkaar toe wijzen
          const dx = Math.sign(B.p.x - A.p.x), dy = Math.sign(B.p.y - A.p.y);
          if (dx !== dA.x || dy !== dA.y || -dx !== dB.x || -dy !== dB.y) continue;
        }
        // botsingen met onderdelen: getoetst op de ruwe route, alleen het eerste/laatste stompje mag door het eigen kastje
        for (let s = 1; s < c.length; s++) {
          const p = c[s - 1], q = c[s]; if (p.x === q.x && p.y === q.y) continue;
          const stubA = s === 1 && c.length > 2, stubB = s === c.length - 1 && c.length > 2;
          for (const { e, b } of boxes) {
            if (c.length === 2 && (e === A.e || e === B.e)) continue;
            if ((stubA && e === A.e) || (stubB && e === B.e)) continue;
            if (segHitsBox(p, q, b)) score += 3000;
          }
        }
        for (let s = 1; s < pts.length; s++) {
          const p = pts[s - 1], q = pts[s];
          score += Math.abs(p.x - q.x) + Math.abs(p.y - q.y);
          for (const u of used) if (u.net !== ni) {
            // ook bijna-overlap telt: draden van verschillende knooppunten minder dan 18 px naast elkaar lijken verbonden
            const hor = p.y === q.y && u.p.y === u.q.y && Math.abs(p.y - u.p.y) < 18, ver = p.x === q.x && u.p.x === u.q.x && Math.abs(p.x - u.p.x) < 18;
            if (hor && Math.min(Math.max(p.x, q.x), Math.max(u.p.x, u.q.x)) > Math.max(Math.min(p.x, q.x), Math.min(u.p.x, u.q.x))) score += 20000;
            if (ver && Math.min(Math.max(p.y, q.y), Math.max(u.p.y, u.q.y)) > Math.max(Math.min(p.y, q.y), Math.min(u.p.y, u.q.y))) score += 20000;
          }
          for (const t of allTerms) if (!mine.has(t.k)) { // niet over andermans aansluiting heen
            const onSeg = (p.x === q.x && t.x === p.x && t.y >= Math.min(p.y, q.y) && t.y <= Math.max(p.y, q.y)) ||
                          (p.y === q.y && t.y === p.y && t.x >= Math.min(p.x, q.x) && t.x <= Math.max(p.x, q.x));
            if (onSeg) bad = true;
          }
        }
        for (const p of pts) { const o = points.get(p.x + ',' + p.y); if (o !== undefined && o !== ni) bad = true; }
        for (const p of pts.slice(1, -1)) for (const [k, o] of points) if (o !== ni) { const [x, y] = k.split(',').map(Number); if (Math.hypot(x - p.x, y - p.y) < 18) score += 5000; }
        score += 25 * (pts.length - 2);
        if (!bad && (!best || score < best.score)) best = { score, pts };
      }
      if (!best) best = { pts: simplify([A.p, B.p]) };      // noodgreep: rechtstreekse draad
      const pts = best.pts;
      for (let s = 1; s < pts.length; s++) { used.push({ p: pts[s - 1], q: pts[s], net: ni }); const w = new Wire(0, 0); w.a = { ...pts[s - 1] }; w.b = { ...pts[s] }; wires.push(w); }
      for (const p of pts) points.set(p.x + ',' + p.y, ni);
    }
  });
  return wires;
}

let tidyUndo = null, tidyTimer = null;
function tidyCircuit() {
  const before = serialize(), nets0 = netPartition(), key0 = partKey(nets0);
  const comps = Circuit.elements.filter(e => !isWire(e));
  if (!comps.length) return;
  placeComponents(comps);
  const nets = nets0.map(l => l.map(t => ({ e: t.e, i: t.i })));
  const wires = routeAll(comps, nets);
  Circuit.elements = [...comps, ...wires];
  if (partKey(netPartition()) !== key0) {          // veiligheidscontrole
    load(JSON.parse(before)); toast('Ordenen is niet gelukt zonder de schakeling te veranderen. Er is niets aangepast.', false); return;
  }
  select(null); tidyUndo = before; fitView();
  toast('Schakeling netjes geordend.', true);
}
function toast(msg, undo) {
  const t = $('#toast'); t.querySelector('span').textContent = msg; t.querySelector('button').hidden = !undo; t.hidden = false;
  clearTimeout(tidyTimer); tidyTimer = setTimeout(() => { t.hidden = true; }, 9000);
}
$('#btnTidy').onclick = tidyCircuit;
$('#toastUndo').onclick = () => { if (tidyUndo) { load(JSON.parse(tidyUndo)); tidyUndo = null; } $('#toast').hidden = true; };
