// ===== TEKENEN =====
El.prototype.save = function () { return { type: this.type, x: this.x, y: this.y, ang: +this.ang.toFixed(4), ...this.props() }; };
El.prototype.showOpen = true;   // rood rondje tonen als de aansluiting los is (niet bij busjes op kastjes)
Meter.prototype.showOpen = false; Supply.prototype.showOpen = false;
// vermogen (P = U·I); negatief = het onderdeel levert energie
El.prototype.power = function () { return this._v && this._v.length === 2 ? (this._v[0] - this._v[1]) * this.I : null; };
Rheostat.prototype.power = function () { const v = this._v; return v ? this.I1 * (v[0] - v[2]) + this.I2 * (v[2] - v[1]) : null; };
Toggle.prototype.power = function () { return null; };
Meter.prototype.power = function () { return null; };

const Circuit = { elements: [] };
const cv = $('#cv'), ctx = cv.getContext('2d');
const cam = { s: 1, x: 0, y: 0 };
let DPR = 1, W = 0, H = 0;
function resize() {
  DPR = window.devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
}
const toWorld = (sx, sy) => { const r = cv.getBoundingClientRect(); return { x: (sx - r.left - cam.x) / cam.s, y: (sy - r.top - cam.y) / cam.s }; };
const isWire = e => e instanceof Wire;

function drawGrid() {
  const a = toWorld(0, 0), b = toWorld(W, H), s = 25;
  ctx.beginPath();
  for (let x = Math.floor(a.x / s) * s; x < b.x + s; x += s) { ctx.moveTo(x, a.y - s); ctx.lineTo(x, b.y + s); }
  for (let y = Math.floor(a.y / s) * s; y < b.y + s; y += s) { ctx.moveTo(a.x - s, y); ctx.lineTo(b.x + s, y); }
  ctx.lineWidth = 1 / cam.s; ctx.strokeStyle = VIEW.mode === 'schema' ? '#e8eef4' : '#cfdbe7'; ctx.stroke();
}
function drawEl(e) {
  if (isWire(e)) { e.draw(ctx); return; }
  ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.ang); e.draw(ctx); ctx.restore();
}
function pathWorld(e, p) { return p.world ? p.pts : p.pts.map(q => { const w = e.w(q[0], q[1]); return [w.x, w.y]; }); }
const SPACING = 18;
function stepFlow(dt) {
  // Binnen één schakeling is de snelheid evenredig met de stroom: halve stroom in een tak = halve snelheid.
  // De grootste stroom bepaalt de schaal (begrensd, zodat het volgen blijft lukken). In het echt gaan elektronen veel langzamer.
  const paden = Circuit.elements.map(e => e.paths()), top = Math.max(0, ...paden.flat().map(p => Math.abs(p.I) || 0));
  const perAmpere = 150 / (top + 0.25);
  Circuit.elements.forEach((e, n) => paden[n].forEach((p, i) => {
    if (!(Math.abs(p.I) >= 1e-6)) return;
    const v = p.I * perAmpere;
    e.ph[i] = ((e.ph[i] + v * dt) % SPACING + SPACING) % SPACING;
  }));
}
function drawFlow() {
  if (VIEW.flow === '0') return;
  for (const e of Circuit.elements) e.paths().forEach((p, i) => {
    if (VIEW.flow === 'c' && Math.abs(p.I) < 1e-4) return;   // pijltjes alleen bij merkbare stroom
    const pts = pathWorld(e, p), seg = []; let L = 0;
    for (let k = 1; k < pts.length; k++) { const l = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); seg.push(l); L += l; }
    // elektronen bewegen tegen de conventionele stroom in
    const ph = VIEW.flow === 'e' ? (SPACING - e.ph[i]) % SPACING : e.ph[i];
    for (let s = ph + SPACING / 2; s < L; s += SPACING) {
      let k = 0, r = s; while (k < seg.length - 1 && r > seg[k]) { r -= seg[k]; k++; }
      const f = seg[k] ? r / seg[k] : 0, x0 = pts[k][0], y0 = pts[k][1], x1 = pts[k + 1][0], y1 = pts[k + 1][1];
      const x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f;
      if (VIEW.flow === 'e') {
        ctx.beginPath(); ctx.arc(x, y, 4.4, 0, 7); ctx.fillStyle = '#27B7EC'; ctx.fill(); ctx.lineWidth = 0.9; ctx.strokeStyle = '#137FA8'; ctx.stroke();
        line(ctx, [[x - 2.2, y], [x + 2.2, y]], 1.3, '#fff');
      } else {
        const ang = Math.atan2(y1 - y0, x1 - x0) + (p.I < 0 ? Math.PI : 0);
        arrowHead(ctx, x + 4 * Math.cos(ang), y + 4 * Math.sin(ang), ang, 9, '#3478C0');
      }
    }
  });
}
const BG = { real: '#F2F6FA', schema: '#FFFFFF' };   // effen werkvlak   // effen achtergrondkleuren
function haloText(str, x, y, size, col, weight = '') {
  ctx.font = `${weight} ${size}px Inter, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = VIEW.mode === 'schema' ? 'rgba(255,255,255,.92)' : 'rgba(242,246,250,.92)';
  ctx.strokeText(str, x, y); ctx.fillStyle = col; ctx.fillText(str, x, y);
}
function draw() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = BG[VIEW.mode]; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(DPR * cam.s, 0, 0, DPR * cam.s, DPR * cam.x, DPR * cam.y);
  const els = Circuit.elements;
  for (const e of els) if (!isWire(e) && !e.onTop) drawEl(e);
  for (const e of els) if (isWire(e)) drawEl(e);
  for (const e of els) if (isWire(e)) drawWireHeat(e);
  // aansluitpunten: zwart gestreept = verbonden, rood gestreept = los
  const done = new Set(), sch = VIEW.mode === 'schema';
  ctx.setLineDash([3.5, 3]);
  for (const e of els) (e._t || []).forEach((t, i) => {
    const n = e._n[i], c = Sol.nodeCount[n];
    if (c >= 2) {
      if (done.has(n)) return; done.add(n);
      if (sch && c >= 3) dot(ctx, t.x, t.y, 4.5);
      ctx.beginPath(); ctx.arc(t.x, t.y, 10, 0, 7); ctx.lineWidth = 1.8; ctx.strokeStyle = sch ? 'rgba(0,0,0,.35)' : '#111'; ctx.stroke();
    } else if (e.showOpen || halfLos(e)) {
      ctx.beginPath(); ctx.arc(t.x, t.y, 10, 0, 7); ctx.lineWidth = 2.5; ctx.strokeStyle = '#e0261b'; ctx.stroke();
    }
  });
  ctx.setLineDash([]);
  if (Sol.showNodeLabels) {
    const labeled = new Set();
    for (const e of els) e._t.forEach((point, index) => {
      const node = e._n[index];
      if (labeled.has(node)) return;
      labeled.add(node);
      haloText('K' + (node + 1), point.x, point.y - 17 / cam.s, 13 / cam.s, '#243e69', 'bold');
    });
  }
  drawFlow();
  for (const e of els) if (e instanceof DigiMeter || e.onTop) drawEl(e);   // display (en meetpennen) boven de elektronen
  // selectie + draaihendel
  if (sel) {
    ctx.setLineDash([6, 4]); ctx.lineWidth = 2 / cam.s; ctx.strokeStyle = '#3478C0';
    if (isWire(sel)) { line(ctx, [[sel.a.x, sel.a.y], [sel.b.x, sel.b.y]], 20, 'rgba(52,120,192,.2)'); }
    else { ctx.save(); ctx.translate(sel.x, sel.y); ctx.rotate(sel.ang); const b = sel.box; ctx.strokeRect(b[0] - 7, b[1] - 7, b[2] - b[0] + 14, b[3] - b[1] + 14); ctx.restore(); }
    ctx.setLineDash([]);
    const rh = rotHandle(sel);
    if (rh) {
      const top = sel.w(0, sel.box[1] - 7);
      line(ctx, [[top.x, top.y], [rh.x, rh.y]], 1.5, '#3478C0');
      ctx.beginPath(); ctx.arc(rh.x, rh.y, 12, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#3478C0'; ctx.stroke();
      ctx.beginPath(); ctx.arc(rh.x, rh.y, 6, -2.6, 1.6); ctx.lineWidth = 2; ctx.stroke();
      const ex = rh.x + 6 * Math.cos(1.6), ey = rh.y + 6 * Math.sin(1.6);
      arrowHead(ctx, ex, ey, 1.6 + Math.PI / 2, 6, '#3478C0');
    }
  }
  // namen en waarden: bij uitzoomen blijven ze leesbaar (op het scherm minstens ongeveer 12 à 14 px)
  const k = 1 / clamp(cam.s, 0.75, 1);
  for (const e of els) {
    if (isWire(e)) continue;
    const b = e.worldBox(), cx = (b[0] + b[2]) / 2; let y = b[3] + 14 * k;
    if (VIEW.labels) { haloText(e.naam, cx, y, 13 * k, 'rgba(33,59,91,.9)', '600'); y += 18 * k; }
    const v = VIEW.values ? e.value() : '';
    if (v) { valueTag(v, cx, y + 2 * k, 15 * k); y += 24 * k; }
    if (VIEW.power) {
      const P = e.power();
      if (P != null && Math.abs(P) > 1e-7) haloText(P < 0 ? '⚡ levert ' + fmtP(-P) : 'P = ' + fmtP(P), cx, y, 13 * k, '#213B5B', '700');
    }
  }
}
// waarde in een wit labeltje (goed leesbaar boven draden en elektronen)
function valueTag(str, x, y, size) {
  ctx.font = `700 ${size}px Inter, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(str).width + size * 0.9, h = size * 1.5;
  rr(ctx, x - w / 2, y - h / 2, w, h, h / 3); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
  ctx.lineWidth = size / 12; ctx.strokeStyle = '#3478C0'; ctx.stroke();
  ctx.fillStyle = '#1f5a96'; ctx.fillText(str, x, y + size * 0.03);
}
// kastje met twee aansluitingen waarvan er één wel en één niet verbonden is: de losse rood omcirkelen
function halfLos(e) {
  return e instanceof Mod && e._n && e._n.length === 2 && e._n.some(n => Sol.nodeCount[n] >= 2);
}
// draad die heet wordt bij een veel te grote stroom (kortsluiting)
const HEET = { vanaf: 2, vol: 6 };   // A
function drawWireHeat(w) {
  const g = clamp((Math.abs(w.I) - HEET.vanaf) / (HEET.vol - HEET.vanaf), 0, 1); if (!g) return;
  const p = [[w.a.x, w.a.y], [w.b.x, w.b.y]];
  if (VIEW.mode === 'schema') { line(ctx, p, SW + 2 + 3 * g, `rgba(224,38,27,${0.35 + 0.5 * g})`); return; }
  line(ctx, p, 18 + 8 * g, `rgba(255,120,30,${0.18 + 0.3 * g})`);
  line(ctx, p, 9.5, `rgba(255,${Math.round(150 - 110 * g)},40,${0.55 + 0.4 * g})`);
  line(ctx, p, 3, `rgba(255,240,170,${0.5 + 0.5 * g})`);
}

// ===== BEDIENING =====
let sel = null, drag = null, editUpd = [];
const tolW = px => px / cam.s;

function termRefs(excl) { // alle aansluitingen behalve uitgesloten
  const out = [];
  for (const e of Circuit.elements) e.terms().forEach((t, i) => { if (!excl.has(e.id + ':' + i) && !excl.has(e.id + ':*')) out.push({ e, i, x: t.x, y: t.y }); });
  return out;
}
function attachedTo(el) { // draaduiteinden die op de aansluitingen van el zitten
  const res = []; const ts = el.terms();
  for (const w of Circuit.elements) if (isWire(w) && w !== el) for (const end of ['a', 'b']) {
    ts.forEach((t, i) => { if (Math.hypot(w[end].x - t.x, w[end].y - t.y) < 0.5) res.push({ w, end, i }); });
  }
  return res;
}
function snapDelta(points, excl) {
  const refs = termRefs(excl); let best = null, bd = tolW(CFG.snapPx);
  for (const p of points) for (const r of refs) { const d = Math.hypot(p.x - r.x, p.y - r.y); if (d < bd) { bd = d; best = { dx: r.x - p.x, dy: r.y - p.y }; } }
  return best;
}
function moveWithAttached(el, att, dx, dy) { el.move(dx, dy); for (const a of att) { a.w[a.end].x += dx; a.w[a.end].y += dy; } }
function exclFor(el, att) { const s = new Set([el.id + ':*']); for (const a of att) s.add(a.w.id + ':' + (a.end === 'a' ? 0 : 1)); return s; }

function hitTest(p) {
  const els = Circuit.elements, tol = tolW(4);
  for (let i = els.length - 1; i >= 0; i--) { const e = els[i]; if (!e.probes) continue; for (const q of e.probes()) if (Math.hypot(p.x - q.p.x, p.y - q.p.y) < tolW(14)) return { kind: 'probe', e, key: q.key }; }
  for (let i = els.length - 1; i >= 0; i--) { const e = els[i]; if (!isWire(e)) continue; for (const end of ['a', 'b']) if (Math.hypot(p.x - e[end].x, p.y - e[end].y) < tolW(11)) return { kind: 'end', e, end }; }
  for (let i = els.length - 1; i >= 0; i--) { const e = els[i]; if (isWire(e) && e.hit(p.x, p.y, tol)) return { kind: 'el', e }; }
  for (let i = els.length - 1; i >= 0; i--) { const e = els[i]; if (!isWire(e) && e.hit(p.x, p.y, tol)) return { kind: 'el', e }; }
  return null;
}
function bringToFront(e) { const a = Circuit.elements; const i = a.indexOf(e); if (i >= 0) { a.splice(i, 1); a.push(e); } }

function startElDrag(e, p, ev, moved = false) {
  drag = { kind: 'el', el: e, att: isWire(e) ? [] : attachedTo(e), last: p, sx: ev.clientX, sy: ev.clientY, moved };
}
cv.addEventListener('pointerdown', ev => {
  ev.preventDefault();
  const p = toWorld(ev.clientX, ev.clientY);
  const rh = rotHandle(sel);
  if (rh && Math.hypot(p.x - rh.x, p.y - rh.y) < tolW(16)) { drag = { kind: 'rot', el: sel, att: attachedTo(sel) }; return; }
  // knoppen op onderdelen
  for (let i = Circuit.elements.length - 1; i >= 0; i--) {
    const e = Circuit.elements[i]; if (isWire(e) || !e.hit(p.x, p.y)) continue;
    const lp = e.l(p.x, p.y);
    if (e instanceof Supply && e.knobHit(lp)) { select(e); drag = { kind: 'knob', el: e, y0: ev.clientY, v0: e.V }; return; }
    if (e instanceof Supply && e.switchHit(lp)) { select(e); e.on = !e.on; return; }   // aan/uit gaat vóór draden
    if (e instanceof Rheostat && e.knobHit(lp)) { select(e); drag = { kind: 'slider', el: e }; return; }
    if (e instanceof PushBtn) { select(e); e.closed = true; startElDrag(e, p, ev); drag.push = true; return; }
    break;
  }
  const h = hitTest(p);
  if (!h) { select(null); drag = { kind: 'pan', sx: ev.clientX, sy: ev.clientY, cx: cam.x, cy: cam.y }; cv.style.cursor = 'grabbing'; return; }
  bringToFront(h.e); select(h.e);
  if (h.kind === 'end') drag = { kind: 'end', w: h.e, end: h.end, sx: ev.clientX, sy: ev.clientY, moved: false };
  else if (h.kind === 'probe') drag = { kind: 'probe', el: h.e, key: h.key };
  else startElDrag(h.e, p, ev);
});
window.addEventListener('pointermove', ev => {
  if (!drag) { hover(ev); return; }
  const p = toWorld(ev.clientX, ev.clientY);
  switch (drag.kind) {
    case 'pan': cam.x = drag.cx + ev.clientX - drag.sx; cam.y = drag.cy + ev.clientY - drag.sy; break;
    case 'knob': drag.el.V = clamp(Math.round((drag.v0 + (drag.y0 - ev.clientY) * 0.04) * 10) / 10, 0, 12); break;
    case 'slider': { const lp = drag.el.l(p.x, p.y); drag.el.pos = clamp((lp.x + 60) / 120, 0, 1); break; }
    case 'rot': {
      let a = Math.atan2(p.y - drag.el.y, p.x - drag.el.x) + Math.PI / 2;
      if (!ev.shiftKey) a = Math.round(a / (Math.PI / 12)) * Math.PI / 12;   // stappen van 15°, Shift = vrij
      setAngle(drag.el, a, drag.att); break;
    }
    case 'end': drag.moved = true; drag.w[drag.end].x = p.x; drag.w[drag.end].y = p.y; break;
    case 'probe': drag.el[drag.key].x = p.x; drag.el[drag.key].y = p.y; break;
    case 'el': {
      if (!drag.moved && Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) < 4) return;
      if (!drag.moved && drag.push) drag.el.closed = false;
      drag.moved = true;
      moveWithAttached(drag.el, drag.att, p.x - drag.last.x, p.y - drag.last.y); drag.last = p; break;
    }
  }
});
window.addEventListener('pointerup', ev => {
  if (!drag) return;
  const d = drag; drag = null; cv.style.cursor = 'default';
  if (d.kind === 'el') {
    if (d.push) d.el.closed = false;
    if (!d.moved) { if (d.el.click) d.el.click(isWire(d.el) ? null : d.el.l(d.last.x, d.last.y)); }
    else if (ev.clientX < $('#toolbox').getBoundingClientRect().right && ev.clientY < $('#toolbox').getBoundingClientRect().bottom) removeEl(d.el);
    else {
      const pts = d.el.terms(); const s = snapDelta(pts, exclFor(d.el, d.att));
      if (s) moveWithAttached(d.el, d.att, s.dx, s.dy);
    }
  } else if (d.kind === 'end') {
    const w = d.w, s = snapDelta([w[d.end]], new Set([w.id + ':*']));
    if (s) { w[d.end].x += s.dx; w[d.end].y += s.dy; }
  }
  refreshEdit(true);
});
function hover(ev) {
  if (ev.target !== cv) return;
  const p = toWorld(ev.clientX, ev.clientY), h = hitTest(p);
  let c = 'default';
  if (h) c = h.kind === 'end' || h.kind === 'probe' ? 'crosshair' : 'move';
  const rh = rotHandle(sel); if (rh && Math.hypot(p.x - rh.x, p.y - rh.y) < tolW(16)) c = 'grab';
  for (const e of Circuit.elements) if (!isWire(e) && e.hit(p.x, p.y)) {
    const lp = e.l(p.x, p.y);
    if ((e instanceof Supply && e.knobHit(lp)) || (e instanceof Rheostat && e.knobHit(lp))) c = 'ns-resize';
    if (e instanceof Switch || e instanceof Toggle || e instanceof PushBtn) c = 'pointer';
  }
  cv.style.cursor = c;
}
cv.addEventListener('wheel', ev => {
  ev.preventDefault(); const r = cv.getBoundingClientRect();
  zoomAt(ev.clientX - r.left, ev.clientY - r.top, Math.exp(-ev.deltaY * 0.0012));
}, { passive: false });
function zoomAt(sx, sy, f) {
  const ns = clamp(cam.s * f, 0.3, 3); f = ns / cam.s;
  cam.x = sx - (sx - cam.x) * f; cam.y = sy - (sy - cam.y) * f; cam.s = ns;
}
$('#zin').onclick = () => zoomAt(W / 2, H / 2, 1.25);
$('#zout').onclick = () => zoomAt(W / 2, H / 2, 0.8);
$('#zreset').onclick = () => fitView();

function removeEl(e) {
  const a = Circuit.elements, i = a.indexOf(e); if (i >= 0) a.splice(i, 1);
  e.dispose();
  if (sel === e) select(null);
}
function setAngle(e, ang, att) {
  e.ang = ((ang % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const ts = e.terms(); for (const a of att) { a.w[a.end].x = ts[a.i].x; a.w[a.end].y = ts[a.i].y; }
}
function rotateEl(e) { if (e.canRotate) setAngle(e, Math.round((e.ang + Math.PI / 2) / (Math.PI / 12)) * Math.PI / 12, attachedTo(e)); }
// draaihendel boven het geselecteerde onderdeel
function rotHandle(e) { if (!e || isWire(e) || !e.canRotate) return null; return e.w(0, e.box[1] - 30); }
window.addEventListener('keydown', ev => {
  if (!sel || /INPUT|SELECT/.test(document.activeElement.tagName)) return;
  if (ev.key === 'Delete' || ev.key === 'Backspace') { removeEl(sel); ev.preventDefault(); }
  if (ev.key === 'r' || ev.key === 'R') rotateEl(sel);
});

// --- bewerkpaneel ---
function select(e) { if (sel === e) return; sel = e; buildEdit(); }
function buildEdit() {
  const box = $('#edit'); box.innerHTML = ''; editUpd = [];
  if (!sel) { box.hidden = true; return; }
  box.hidden = false;
  const t = document.createElement('span'); t.className = 'title'; t.textContent = sel.naam; box.appendChild(t);
  for (const c of sel.edit()) {
    const wrap = document.createElement('span'); wrap.className = 'ctl';
    if (c.kind === 'slider') {
      wrap.innerHTML = `<span>${c.label}</span>`;
      const inp = document.createElement('input'); inp.type = 'range'; inp.min = c.min; inp.max = c.max; inp.step = c.step; inp.value = c.get();
      const val = document.createElement('span'); val.className = 'val'; val.textContent = c.fmt(c.get());
      inp.oninput = () => { c.set(+inp.value); val.textContent = c.fmt(c.get()); };
      wrap.append(inp, val);
      editUpd.push(() => { if (document.activeElement !== inp) inp.value = c.get(); val.textContent = c.fmt(c.get()); });
    } else if (c.kind === 'select') {
      wrap.innerHTML = `<span>${c.label}</span>`;
      const s = document.createElement('select');
      for (const [v, lab] of c.options) { const o = document.createElement('option'); o.value = v; o.textContent = lab; s.appendChild(o); }
      s.value = c.get(); s.onchange = () => { c.set(s.value); s.blur(); };
      wrap.appendChild(s);
    } else if (c.kind === 'button') {
      const b = document.createElement('button');
      const lab = () => typeof c.label === 'function' ? c.label() : c.label;
      b.textContent = lab(); b.onclick = () => { c.click(); upd(); };
      const upd = () => { b.textContent = lab(); wrap.hidden = c.show ? !c.show() : false; };
      wrap.appendChild(b); editUpd.push(upd); upd();
    } else if (c.kind === 'beeld') {
      wrap.innerHTML = c.maak(); const upd = () => c.zet(wrap); editUpd.push(upd); upd();
    } else {
      const s = document.createElement('span'); s.className = c.kind === 'warn' ? 'warn' : 'info';
      const upd = () => { s.textContent = c.text(); wrap.hidden = !s.textContent; };
      wrap.appendChild(s); editUpd.push(upd); upd();
    }
    box.appendChild(wrap);
  }
  if (sel.canRotate) { const b = document.createElement('button'); b.textContent = 'Draai 90°'; b.title = 'Toets R'; b.onclick = () => rotateEl(sel); box.appendChild(b); }
  const d = document.createElement('button'); d.textContent = 'Verwijder'; d.className = 'danger'; d.title = 'Toets Delete'; d.onclick = () => removeEl(sel); box.appendChild(d);
}
function refreshEdit() { for (const f of editUpd) f(); }

// --- gereedschapskist ---
// Basis = alleen de onderdelen voor de onderbouw; Alle = alles. Keuze via de knoppen rechts, ?kist=basis in de link, of de vorige keer.
const KIST = { basis: false };
try { KIST.basis = localStorage.getItem('schakelingenlab_kist') === 'basis'; } catch (e) { }
{ const q = new URLSearchParams(location.search).get('kist'); if (q === 'basis' || q === 'alle') KIST.basis = q === 'basis'; }
function buildToolbox() {
  const tb = $('#toolbox'); tb.innerHTML = '';
  for (const [title, list] of (window.TOOLBOX_OVERRIDE || (KIST.basis ? GROUPS_BASIS : GROUPS))) {   // practicum kan de kist beperken
    if (title) { const h = document.createElement('div'); h.className = 'tgroup'; h.textContent = title; tb.appendChild(h); }
    for (const type of list) {
      const Cls = TYPEMAP[type];
      const div = document.createElement('div'); div.className = 'tool'; div.title = 'Sleep naar het werkblad';
      div.tabIndex = 0; div.setAttribute('role', 'button'); div.setAttribute('aria-label', Cls.prototype.naam + ' op het werkblad zetten');
      const c = document.createElement('canvas'); c.width = 240; c.height = 120;
      const sp = document.createElement('span'); sp.textContent = Cls.prototype.naam;
      div.append(c, sp); tb.appendChild(div);
      const g = c.getContext('2d'), inst = new Cls(0, 0);
      if (window.PRESETS && PRESETS[type]) Object.assign(inst, PRESETS[type]);
      if (inst instanceof Wire) { g.translate(120, 60); g.scale(1.6, 1.6); inst.draw(g); }
      else {
        const b = inst.box, sc = Math.min(228 / (b[2] - b[0]), 112 / (b[3] - b[1]), 2);
        g.translate(120 - sc * (b[0] + b[2]) / 2, 60 - sc * (b[1] + b[3]) / 2); g.scale(sc, sc); inst.draw(g);
      }
      div.addEventListener('pointerdown', ev => {
        ev.preventDefault();
        const p = toWorld(ev.clientX, ev.clientY), e = new Cls(p.x, p.y);
        if (window.PRESETS && PRESETS[type]) Object.assign(e, PRESETS[type]);   // standaardwaarden per opdracht
        Circuit.elements.push(e); select(e);
        drag = { kind: 'el', el: e, att: [], last: p, sx: ev.clientX, sy: ev.clientY, moved: true };
      });
      div.addEventListener('keydown', ev => {   // toetsenbord: Enter of spatie zet het onderdeel midden op het werkblad
        if (ev.key !== 'Enter' && ev.key !== ' ') return;
        ev.preventDefault();
        const r = cv.getBoundingClientRect(), p = toWorld(r.left + r.width / 2, r.top + r.height / 2), e = new Cls(p.x, p.y);
        if (window.PRESETS && PRESETS[type]) Object.assign(e, PRESETS[type]);
        Circuit.elements.push(e); select(e);
        srTekst(Cls.prototype.naam + ' staat midden op het werkblad.');
      });
    }
  }
}

// --- panelen rechts ---
document.querySelectorAll('input[name=kist]').forEach(r => {
  r.checked = (r.value === 'basis') === KIST.basis;
  r.onchange = () => { KIST.basis = r.value === 'basis'; try { localStorage.setItem('schakelingenlab_kist', r.value); } catch (e) { } buildToolbox(); };
});
document.querySelectorAll('input[name=flow]').forEach(r => r.onchange = () => VIEW.flow = r.value);
document.querySelectorAll('input[name=view]').forEach(r => r.onchange = () => { VIEW.mode = r.value; buildToolbox(); });
$('#chkLabels').onchange = e => VIEW.labels = e.target.checked;
$('#chkValues').onchange = e => VIEW.values = e.target.checked;
$('#chkPower').onchange = e => VIEW.power = e.target.checked;
$('#chkSound').onchange = e => AUDIO.on = e.target.checked;
// --- omgeving: temperatuur en licht ---
function luxDesc(l) { return l < 1 ? 'donker' : l < 50 ? 'schemerig' : l < 1000 ? 'binnen, kamerlicht' : l < 20000 ? 'buiten, bewolkt' : 'buiten, volle zon'; }
function updEnv() {
  ENV.T = +$('#tEnv').value; ENV.lux = Math.pow(10, +$('#lEnv').value);
  $('#tVal').textContent = ENV.T + ' °C';
  $('#lVal').textContent = (ENV.lux < 10 ? nlNum(ENV.lux, 2) : Math.round(ENV.lux).toLocaleString('nl-NL').replace(/\./g,'\u00a0')) + ' lux';
  $('#lDesc').textContent = luxDesc(ENV.lux);
}
$('#tEnv').oninput = updEnv; $('#lEnv').oninput = updEnv;
// --- meettabel ---
const MEAS = [];
function meterReading(kind) { // afgelezen waarde, afgerond op een halve schaaldeel
  const m = Circuit.elements.find(e => e instanceof Meter && e.kind === kind);
  if (!m) {
    const dm = Circuit.elements.find(e => e instanceof DigiMeter && e.isA === (kind === 'amp'))
      || (kind === 'volt' ? Circuit.elements.find(e => e instanceof ProbeMeter && e.U != null) : null);
    return dm ? +dm.reading.toPrecision(3) : null;
  }
  const fs = m.M.ranges[m.activeRange()], step = fs / (m.M.div * 2);
  return Math.round(m.th * fs / step) * step;
}
function measRender() {
  const tb = $('#mTable tbody'); tb.innerHTML = '';
  MEAS.forEach((r, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${i + 1}</td><td><input data-k="u" aria-label="Spanning in volt, rij ${i + 1}" value="${r.u ?? ''}"></td><td><input data-k="i" aria-label="Stroomsterkte in ampère, rij ${i + 1}" value="${r.i ?? ''}"></td><td><button title="Rij verwijderen" aria-label="Rij ${i + 1} verwijderen">✕</button></td>`;
    tr.querySelectorAll('input').forEach(inp => inp.oninput = () => { const v = parseFloat(inp.value.replace(',', '.')); r[inp.dataset.k] = inp.value; r[inp.dataset.k + 'n'] = isFinite(v) ? v : null; measGraph(); });
    tr.querySelector('button').onclick = () => { MEAS.splice(i, 1); measRender(); };
    tb.appendChild(tr);
  });
  measGraph();
}
function addMeas(u, i) {
  const f = v => v == null ? '' : String(+v.toPrecision(3)).replace('.', ',');
  MEAS.push({ u: f(u), i: f(i), un: u, in: i }); measRender();
  const w = document.querySelector('#meas .mtablewrap'); w.scrollTop = w.scrollHeight;
}
function niceMax(v) { if (v <= 0) return 1; const e = Math.pow(10, Math.floor(Math.log10(v))); for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * e >= v) return m * e; return 10 * e; }
function measGraph() {
  const c = $('#mGraph'), g = c.getContext('2d'), Wd = c.width, Ht = c.height;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, Wd, Ht); g.fillStyle = '#fff'; g.fillRect(0, 0, Wd, Ht);
  const pts = MEAS.filter(r => r.un != null && r.in != null).map(r => [r.un, r.in]).sort((a, b) => a[0] - b[0]);
  const L = 92, B = Ht - 62, R = Wd - 24, T = 26;
  const ux = niceMax(Math.max(0, ...pts.map(p => p[0])) * 1.05 || 1), mx = Math.max(0, ...pts.map(p => p[1]));
  const useMA = mx < 1, iy = niceMax((useMA ? mx * 1000 : mx) * 1.05 || 1);
  const X = u => L + (R - L) * u / ux, Y = i => B - (B - T) * (useMA ? i * 1000 : i) / iy;
  g.strokeStyle = '#e6edf4'; g.lineWidth = 2; g.font = '22px Inter, Arial'; g.fillStyle = '#213B5B'; g.textAlign = 'center'; g.textBaseline = 'top';
  const nice = v => { const e = Math.pow(10, Math.floor(Math.log10(v) + 1e-9)), m = Math.round(v / e * 1000) / 1000; return [1, 2, 2.5, 5].includes(m); };
  const nx = [5, 4, 6, 3].find(d => nice(ux / d)) || 5, ny = [5, 4, 6, 3].find(d => nice(iy / d)) || 5;
  for (let k = 0; k <= Math.max(nx, ny); k++) {
    const x = L + (R - L) * k / nx, y = B - (B - T) * k / ny;
    if (k <= nx) { g.beginPath(); g.moveTo(x, T); g.lineTo(x, B); g.stroke(); g.fillText(nlNum(ux * k / nx, 3), x, B + 8); }
    if (k <= ny) { g.beginPath(); g.moveTo(L, y); g.lineTo(R, y); g.stroke(); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(nlNum(iy * k / ny, 3), L - 10, y); g.textAlign = 'center'; g.textBaseline = 'top'; }
  }
  g.strokeStyle = '#213B5B'; g.lineWidth = 3; g.beginPath(); g.moveTo(L, T - 10); g.lineTo(L, B); g.lineTo(R + 10, B); g.stroke();
  g.font = '600 22px Inter, Arial'; g.fillText('U (V)', (L + R) / 2, B + 34);
  g.save(); g.translate(24, (T + B) / 2); g.rotate(-Math.PI / 2); g.fillText(useMA ? 'I (mA)' : 'I (A)', 0, -12); g.restore();
  if (pts.length > 1) { g.strokeStyle = '#3478C0'; g.lineWidth = 3; g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.stroke(); }
  for (const p of pts) { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 7, 0, 7); g.fillStyle = '#3478C0'; g.fill(); }
}
$('#btnMeas').onclick = () => { const m = $('#meas'); m.hidden = !m.hidden; measRender(); };
$('#mClose').onclick = () => $('#meas').hidden = true;
$('#mAdd').onclick = () => addMeas(null, null);
$('#mRead').onclick = () => {
  const u = meterReading('volt'), i = meterReading('amp');
  if (u == null && i == null) { melding('Er staat geen stroommeter of spanningsmeter op het werkblad.'); return; }
  addMeas(u, i);
};
$('#mClear').onclick = () => { MEAS.length = 0; measRender(); };
$('#mCopy').onclick = () => {
  const t = 'U (V)\tI (A)\n' + MEAS.map(r => `${r.u}\t${r.i}`).join('\n');
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { $('#mCopy').textContent = 'Gekopieerd!'; setTimeout(() => $('#mCopy').textContent = 'Kopieer', 1200); }, () => {});
};

// --- opslaan / openen ---
function serialize() { return JSON.stringify({ app: 'schakelingenlab', versie: 1, onderdelen: Circuit.elements.map(e => e.save()) }, null, 1); }
function load(data) {
  const list = [];
  for (const o of data.onderdelen || []) {
    const Cls = TYPEMAP[o.type]; if (!Cls) continue;
    let e;
    if (Cls === Wire) { e = new Wire(0, 0); e.a = { ...o.a }; e.b = { ...o.b }; }
    else { e = new Cls(o.x, o.y); e.ang = o.ang != null ? o.ang : (o.rot || 0) * Math.PI / 2; for (const k in o) if (!['type', 'x', 'y', 'rot', 'ang'].includes(k)) e[k] = o[k]; }
    list.push(e);
  }
  Circuit.elements.forEach(e => e.dispose()); Circuit.elements = list; select(null);
}
$('#btnSave').onclick = () => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([serialize()], { type: 'application/json' }));
  a.download = 'schakeling.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#btnLoad').onclick = () => $('#fileIn').click();
$('#fileIn').onchange = ev => {
  const f = ev.target.files[0]; if (!f) return;
  f.text().then(t => { try { load(JSON.parse(t)); } catch (e) { melding('Dit bestand kan niet worden geopend.'); } });
  ev.target.value = '';
};
$('#btnClear').onclick = () => { if (confirm('Alle onderdelen verwijderen?')) { Circuit.elements.forEach(e => e.dispose()); Circuit.elements = []; select(null); } };

// --- voorbeeldschakeling bij het starten ---
function example() {
  const W_ = (p, q) => { const w = new Wire(0, 0); w.a = { x: p.x, y: p.y }; w.b = { x: q.x, y: q.y }; Circuit.elements.push(w); };
  const ps = new Supply(-330, 60), lamp = new Lamp(20, -110), am = new AmpMeter(-150, 210), vm = new VoltMeter(300, -260);
  ps.V = 4;
  Circuit.elements.push(ps, lamp, am, vm);
  const P = ps.terms(), L = lamp.terms(), A = am.terms(), V = vm.terms();
  W_(P[1], L[0]);                                   // + voeding → lamp
  W_(L[1], A[1]);                                   // lamp → stroommeter 0,5 A
  const c1 = { x: A[3].x, y: A[3].y + 60 }, c2 = { x: P[0].x, y: A[3].y + 60 };
  W_(A[3], c1); W_(c1, c2); W_(c2, P[0]);           // stroommeter 0 → − voeding
  W_(L[0], V[1]);                                   // lamp (+ kant) → spanningsmeter 15 V
  W_(L[1], V[3]);                                   // lamp (− kant) → spanningsmeter 0
}
function fitView() {
  const els = Circuit.elements; if (!els.length) { cam.s = 1; cam.x = W / 2; cam.y = H / 2; return; }
  let b = [1e9, 1e9, -1e9, -1e9];
  for (const e of els) { const q = e.worldBox(); b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }
  const L = 144, R = W - (window.RIGHT_W || (W > 760 ? 220 : 180)), T = 10, B = H - 66;
  cam.s = clamp(Math.min((R - L) / (b[2] - b[0] + 60), (B - T) / (b[3] - b[1] + 60)), 0.3, 1.2);
  cam.x = (L + R) / 2 - cam.s * (b[0] + b[2]) / 2; cam.y = (T + B) / 2 - cam.s * (b[1] + b[3]) / 2;
}

// --- hoofdlus ---
// ===== VOORLEZEN =====
// Een korte tekst over het werkblad voor schermlezers; alleen bijwerken als er iets verandert.
let meldingTot = 0;
function melding(t) { const wb = $('#warnbox'); wb.textContent = t; wb.hidden = false; meldingTot = OefenlabAnimatie.now() + 4000; }
function srTekst(t) { const p = $('#sr-schakeling'); if (p.textContent !== t) p.textContent = t; }
let srVolgende = 0, srLaatste = '';
function beschrijfSchakeling() {
  const nu = OefenlabAnimatie.now(); if (nu < srVolgende) return; srVolgende = nu + 1500;
  const tel = new Map();
  for (const e of Circuit.elements) { const n = (e.naam || e.type || 'onderdeel').toLowerCase(); tel.set(n, (tel.get(n) || 0) + 1); }
  let t = tel.size ? 'Op het werkblad: ' + [...tel].map(([n, k]) => k + ' × ' + n).join(', ') + '.' : 'Het werkblad is leeg.';
  const u = meterReading('volt'), i = meterReading('amp');
  if (u != null) t += ' Spanningsmeter: ' + nlNum(u) + ' V.';
  if (i != null) t += ' Stroommeter: ' + nlNum(i) + ' A.';
  const w = Circuit.elements.map(e => e.warn()).find(s => s); if (w) t += ' Let op: ' + w;
  if (t !== srLaatste) { srLaatste = t; srTekst(t); }
}
let lastT = OefenlabAnimatie.now();
function frame(t) {
  const dt = Math.min(0.05, Math.max(0, (t - lastT) / 1000)); lastT = t;
  solveCircuit(dt);
  for (const e of Circuit.elements) e.update(dt);
  stepFlow(dt);
  draw();
  Sol.afterAudit?.();
  refreshEdit();
  const wmsg = Circuit.elements.map(e => e.warn()).find(s => s);
  const wb = $('#warnbox'); if (OefenlabAnimatie.now() > meldingTot) { wb.hidden = !wmsg; if (wmsg) wb.textContent = wmsg; }
  beschrijfSchakeling();
  OefenlabAnimatie.frame(frame);
}
window.addEventListener('resize', resize);
resize();
buildToolbox(); if (!window.PRACTICUM) example(); fitView();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildToolbox);
OefenlabAnimatie.frame(frame);


OefenlabAnimatie.restart=()=>{for(const e of Circuit.elements)e.ph=e.ph.map(()=>0);draw();};
