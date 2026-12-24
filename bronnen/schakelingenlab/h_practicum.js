
// ===== PRACTICUM: opdrachten, nakijken, hints en voortgang =====
window.RIGHT_W = 376;
const P_KEY = 'schakelingenpracticum.v1';
let PROG = { done: {}, saved: {}, hints: {}, geheim: {}, laatste: null };
try { Object.assign(PROG, JSON.parse(localStorage.getItem(P_KEY) || '{}')); } catch (e) { /* geen opslag beschikbaar */ }
const saveProg = () => { try { localStorage.setItem(P_KEY, JSON.stringify(PROG)); } catch (e) { } };
let LV = null;
const SOORT = { bouwen: 'Bouwen volgens schema', ontwerpen: 'Ontwerpen volgens eisen', meten: 'Meten', onderzoeken: 'Onderzoeken', echt: 'Met echte onderdelen' };
const ROLNAAM = { schakelaar: 'schakelaar', drukknop: 'drukknop', lamp: 'lampje' };

// ---------- hulpjes ----------
function deserialize(data) {
  const list = [];
  for (const o of data.onderdelen || []) {
    const Cls = TYPEMAP[o.type]; if (!Cls) continue;
    let e;
    if (Cls === Wire) { e = new Wire(0, 0); e.a = { ...o.a }; e.b = { ...o.b }; }
    else { e = new Cls(o.x, o.y); e.ang = o.ang != null ? o.ang : 0; for (const k in o) if (!['type', 'x', 'y', 'rot', 'ang'].includes(k)) e[k] = o[k]; }
    list.push(e);
  }
  return list;
}
function sandbox(fn) { // rekenen op een kopie, zonder het werkblad of de omgeving te veranderen
  const els = Circuit.elements, sol = { ...Sol }, env = { ...ENV }, snd = AUDIO.on;
  AUDIO.on = false;
  try { return fn(); }
  finally { Circuit.elements.forEach(e => { if (!els.includes(e)) e.dispose(); }); Circuit.elements = els; Object.assign(Sol, sol); Object.assign(ENV, env); AUDIO.on = snd; }
}
function simulate(sec) { const dt = 1 / 30; for (let i = 0; i < Math.round(sec * 30); i++) { solveCircuit(dt); for (const e of Circuit.elements) e.update(dt); } }
function isOn(e) {
  if (e instanceof Lamp) return !e.burnt && e.glow > 0.03;
  if (e instanceof LED) return e.IL > 5e-4;
  if (e instanceof Buzzer) return e.loud > 0;
  if (e instanceof Motor) return e.rpm > 60;
  return false;
}
function connectedIdx(list) { // onderdelen (geen draden/magneten) die ergens aan vastzitten
  const { count } = connectivity(list), out = [];
  list.forEach((e, i) => { if (!isWire(e) && !(e instanceof Magnet) && e._n.some(n => count[n] > 1)) out.push(i); });
  return out;
}
function perms(a) { if (a.length <= 1) return [a.slice()]; const r = []; a.forEach((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).forEach(p => r.push([x, ...p]))); return r; }
const parseNum = s => { const v = parseFloat(String(s).replace(',', '.').trim()); return isFinite(v) ? v : null; };

// ---------- netlijst en vergelijken met het schema ----------
const KLASSE = { batterij: 'bron', voeding: 'bron', weerstandsdraad: 'weerstand' };
const SYMMETRISCH = new Set(['lamp', 'schakelaar', 'drukknop', 'weerstand', 'zekering', 'ldr', 'ntc', 'ptc', 'reedcontact', 'bron']);
function netlist(list, opt = {}) {
  const { nNodes, count } = connectivity(list);
  const par = Array.from({ length: nNodes }, (_, i) => i), find = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) par[a] = b; };
  for (const w of list) if (isWire(w)) union(w._n[0], w._n[1]);
  const keep = [];
  for (const e of list) {
    if (isWire(e) || e instanceof Magnet) continue;
    if (opt.zonderMeters && (e instanceof AmpMeter || e instanceof DigiAmp)) { // stroommeter telt als draad
      if (e instanceof DigiAmp) union(e._n[0], e._n[1]); else for (let k = 0; k < 3; k++) if (count[e._n[k]] > 1) union(e._n[3], e._n[k]);
      continue;
    }
    if (opt.zonderMeters && (e instanceof VoltMeter || e instanceof DigiVolt)) continue;
    keep.push(e);
  }
  const rootCount = new Map();
  for (const e of keep) e._n.forEach(n => { const r = find(n); rootCount.set(r, (rootCount.get(r) || 0) + 1); });
  const parts = [], ids = new Map();
  for (const e of keep) {
    if (!e._n.some(n => rootCount.get(find(n)) > 1)) continue;           // los onderdeel: telt niet mee
    const cls = KLASSE[e.type] || e.type;
    parts.push({ cls, sym: SYMMETRISCH.has(cls) && e._n.length === 2 && !(cls === 'bron' && opt.polariteit), nets: e._n.map(n => { const r = find(n); if (!ids.has(r)) ids.set(r, ids.size); return ids.get(r); }) });
  }
  return { parts, nNets: ids.size };
}
function isomorf(S, T) {
  if (S.parts.length !== T.parts.length || S.nNets !== T.nNets) return false;
  const order = T.parts.map((_, i) => i), used = new Array(S.parts.length).fill(false), s2t = new Map(), t2s = new Map();
  const rec = k => {
    if (k === order.length) return true;
    const t = T.parts[order[k]];
    for (let si = 0; si < S.parts.length; si++) {
      const s = S.parts[si]; if (used[si] || s.cls !== t.cls || s.nets.length !== t.nets.length) continue;
      const pms = s.sym && t.sym ? [[0, 1], [1, 0]] : [s.nets.map((_, i) => i)];
      for (const pm of pms) {
        const added = []; let ok = true;
        for (let j = 0; j < t.nets.length && ok; j++) {
          const ns = s.nets[pm[j]], nt = t.nets[j], a = s2t.get(ns), b = t2s.get(nt);
          if (a === undefined && b === undefined) { s2t.set(ns, nt); t2s.set(nt, ns); added.push([ns, nt]); }
          else if (a !== nt || b !== ns) ok = false;
        }
        if (ok) { used[si] = true; if (rec(k + 1)) return true; used[si] = false; }
        for (const [ns, nt] of added) { s2t.delete(ns); t2s.delete(nt); }
      }
    }
    return false;
  };
  return rec(0);
}
function buildTarget(sch, mode) {
  const old = VIEW.mode; VIEW.mode = mode;
  const map = {}, comps = [];
  for (const [id, type, x, y, q] of sch.parts) {
    const e = new TYPEMAP[type](x, y); if (q) e.ang = q * Math.PI / 2;
    Object.assign(e, STANDAARD[type] || {}); map[id] = e; comps.push(e);
  }
  const nets = sch.nets.map(n => n.map(r => { const [id, i] = r.split('.'); return { e: map[id], i: +i }; }));
  const wires = routeAll(comps, nets);
  VIEW.mode = old;
  return [...comps, ...wires];
}
function renderCircuit(canvas, list, mode) {
  const g = canvas.getContext('2d'), old = VIEW.mode; VIEW.mode = mode;
  const { count } = connectivity(list);
  let b = [1e9, 1e9, -1e9, -1e9];
  for (const e of list) { const q = e.worldBox(); b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }
  const pad = 26, s = Math.min((canvas.width - 2 * pad) / (b[2] - b[0]), (canvas.height - 2 * pad) / (b[3] - b[1]), 1.6);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = mode === 'schema' ? '#fff' : '#F2F6FA'; g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(s, 0, 0, s, canvas.width / 2 - s * (b[0] + b[2]) / 2, canvas.height / 2 - s * (b[1] + b[3]) / 2);
  for (const e of list) if (!isWire(e)) { g.save(); g.translate(e.x, e.y); g.rotate(e.ang); e.draw(g); g.restore(); }
  for (const e of list) if (isWire(e)) e.draw(g);
  if (mode === 'schema') { const seen = new Set(); for (const e of list) (e._t || e.terms()).forEach((t, i) => { const n = e._n[i]; if (count[n] >= 3 && !seen.has(n)) { seen.add(n); dot(g, t.x, t.y, 5); } }); }
  VIEW.mode = old;
}

// ---------- nakijken: eisen / scenario ----------
function beschrijfStap(st) {
  if (st.tekst) return st.tekst;
  const d = [];
  for (const [k, v] of Object.entries(st.zet || {})) d.push(LV.scenario.invoer[k] === 'drukknop' ? `knop ${k} ${v ? 'ingedrukt' : 'losgelaten'}` : `schakelaar ${k} ${v ? 'dicht' : 'open'}`);
  if (st.licht != null) d.push(st.licht < 50 ? 'het is donker' : 'het is licht');
  return d.length ? d.join(', ') : 'beginsituatie';
}
const lampNaam = n => isNaN(+n) ? n : 'lampje ' + n;
function checkScenario(sc, data) {
  const list0 = deserialize(data), idx = connectedIdx(list0), fouten = [];
  const cnt = {}; for (const i of idx) cnt[list0[i].type] = (cnt[list0[i].type] || 0) + 1;
  const tel = t => cnt[t] || 0, nl = { lamp: ['lampje', 'lampjes'], schakelaar: ['schakelaar', 'schakelaars'], drukknop: ['drukknop', 'drukknoppen'], relais: ['relais', 'relais'], ldr: ['LDR', "LDR's"], transistor: ['transistor', 'transistors'] };
  const woord = (t, n) => (nl[t] ? nl[t][n === 1 ? 0 : 1] : t);
  for (const [t, n] of Object.entries(sc.exact || {})) if (tel(t) !== n) fouten.push(`Gebruik precies ${n} ${woord(t, n)} (nu ${tel(t)} aangesloten).`);
  for (const [t, n] of Object.entries(sc.min || {})) if (tel(t) < n) fouten.push(`Gebruik minstens ${n} ${woord(t, n)}.`);
  if (!idx.some(i => ['batterij', 'voeding', 'zonnecel'].includes(list0[i].type))) fouten.push('Er is geen spanningsbron aangesloten.');
  if (fouten.length) return { ok: false, fouten };
  // rollen koppelen aan echte onderdelen
  const inTypes = {}; for (const [r, t] of Object.entries(sc.invoer || {})) (inTypes[t] = inTypes[t] || []).push(r);
  const outRoles = Object.keys(sc.uitvoer), outPhys = idx.filter(i => list0[i].type === 'lamp');
  for (const [t, roles] of Object.entries(inTypes)) if (idx.filter(i => list0[i].type === t).length !== roles.length) return { ok: false, fouten: [`Gebruik precies ${roles.length} ${woord(t, roles.length)}.`] };
  if (outPhys.length !== outRoles.length) return { ok: false, fouten: [`Gebruik precies ${outRoles.length} ${woord('lamp', outRoles.length)}.`] };
  let assigns = [{}];
  for (const [t, roles] of Object.entries(inTypes)) {
    const phys = idx.filter(i => list0[i].type === t), next = [];
    for (const a of assigns) for (const p of perms(phys)) { const b = { ...a }; roles.forEach((r, k) => b[r] = p[k]); next.push(b); }
    assigns = next;
  }
  let best = null, kort = false, kapot = false;
  for (const asg of assigns) {
    const rec = sandbox(() => {
      const els = deserialize(data); Circuit.elements = els; ENV.lux = 300; ENV.T = 20;
      const res = [];
      for (const st of sc.stappen) {
        for (const [r, v] of Object.entries(st.zet || {})) { const e = els[asg[r]]; if (e instanceof PushBtn) { e.latched = !!v; e.closed = false; } else e.closed = !!v; }
        if (st.licht != null) ENV.lux = st.licht;
        simulate(st.licht != null ? 1.3 : 0.8);
        if (els.some(e => e instanceof Battery && Math.abs(e.I) > 3)) kort = true;
        if (els.some(e => (e instanceof Lamp || e instanceof LED) && e.burnt)) kapot = true;
        res.push(outPhys.map(i => isOn(els[i])));
      }
      return res;
    });
    for (const op of perms(outPhys.map((_, k) => k))) {
      let goed = 0, eerste = -1, detail = null;
      sc.stappen.forEach((st, s) => {
        const mis = outRoles.filter((r, k) => rec[s][op[k]] !== !!st.verwacht[r]);
        if (!mis.length) goed++; else if (eerste < 0) { eerste = s; detail = mis.map(r => `${lampNaam(r)} ${st.verwacht[r] ? 'moet branden, maar is uit' : 'moet uit zijn, maar brandt'}`); }
      });
      if (!best || goed > best.goed) best = { goed, eerste, detail, asg, op };
      if (goed === sc.stappen.length) {
        const map = {}; outRoles.forEach((r, k) => map[r] = outPhys[op[k]]);
        return { ok: true, lampen: map };
      }
    }
  }
  const f = [];
  if (kort) f.push('Er ontstaat kortsluiting: er loopt een veel te grote stroom door de batterij.');
  if (kapot) f.push('Er brandt een lampje door tijdens het testen.');
  const st = sc.stappen[best.eerste];
  f.push(`Je schakeling werkt nog niet zoals gevraagd. Bijvoorbeeld bij: <i>${beschrijfStap(st)}</i> → ${best.detail.join('; ')}.`);
  return { ok: false, fouten: f };
}

// ---------- nakijken: meten ----------
function checkMeten(m, lampMap) {
  const fouten = [], els = Circuit.elements;
  const heeftA = els.some(e => e instanceof AmpMeter || e instanceof DigiAmp), heeftV = els.some(e => e instanceof VoltMeter || e instanceof DigiVolt || e instanceof ProbeMeter);
  if (!heeftA || !heeftV) fouten.push('Gebruik een stroommeter én een spanningsmeter om te meten.');
  if (!lampMap) {
    const lamps = connectedIdx(els).filter(i => els[i].type === 'lamp');
    if (lamps.length !== m.lampen.length) return { ok: false, fouten: [`Er moeten ${m.lampen.length} lampjes in je schakeling zitten.`] };
    lampMap = {}; m.lampen.forEach((r, k) => lampMap[r] = lamps[k]);
  }
  if (m.alles && m.lampen.some(r => !isOn(els[lampMap[r]]))) fouten.push('Zet eerst alle schakelaars dicht, zodat alle lampjes branden. Meet daarna.');
  let alleGoed = true;
  for (const r of m.lampen) {
    const e = els[lampMap[r]], I = Math.abs(e.I), U = Math.abs(e.U);
    const v = k => parseNum(document.querySelector(`#m_${k}_${r}`).value);
    const mark = (k, ok) => { const el = document.querySelector(`#m_${k}_${r}`); el.classList.toggle('goed', ok); el.classList.toggle('fout', !ok); if (!ok) alleGoed = false; };
    const vi = v('I'), vu = v('U');
    if (m.velden.includes('I')) mark('I', vi != null && Math.abs(vi - I) <= Math.max(0.05 * I, 0.012));
    if (m.velden.includes('U')) mark('U', vu != null && Math.abs(vu - U) <= Math.max(0.05 * U, 0.12));
    if (m.velden.includes('P')) { const p = v('P'); mark('P', p != null && vi != null && vu != null && Math.abs(p - vi * vu) <= 0.06 * vi * vu + 0.005); }
    if (m.velden.includes('R')) { const rr = v('R'); mark('R', rr != null && vi > 0 && vu != null && Math.abs(rr - vu / vi) <= 0.06 * (vu / vi) + 0.05); }
  }
  if (!alleGoed) fouten.push('Niet alle meetwaarden kloppen (rood omrand). Kijk of de meters goed staan en lees nauwkeurig af. Bij een analoge meter: lees de schaal van het gekozen bereik.');
  if (m.lampen.length > 1 && !alleGoed) fouten.push('Weet je zeker welk lampje welk nummer heeft? Lampje 1, 2 en 3 zijn de lampjes uit de opdrachttekst.');
  return { ok: !fouten.length, fouten };
}

// ---------- nakijken: onderzoeken (voorwerpen indelen) ----------
// De leerling test voorwerpen in een stroomkring en kiest per voorwerp een categorie. Eén voorwerp moet echt getest zijn.
function checkSorteren(so) {
  const fouten = [], els = Circuit.elements, idx = connectedIdx(els);
  const getest = idx.some(i => els[i] instanceof Voorwerp) && idx.some(i => els[i] instanceof Lamp) && idx.some(i => ['batterij', 'voeding'].includes(els[i].type));
  if (!getest) fouten.push('Bouw eerst een stroomkring met een batterij, een lampje en een voorwerp. Test de voorwerpen echt.');
  let fout = 0, leeg = 0;
  for (const [t, goed] of Object.entries(so.voorwerpen)) {
    const sel = document.querySelector(`#s_${t}`), v = sel.value;
    if (!v) { leeg++; sel.classList.remove('goed', 'fout'); continue; }
    sel.classList.toggle('goed', v === goed); sel.classList.toggle('fout', v !== goed); if (v !== goed) fout++;
  }
  if (leeg) fouten.push(`Kies nog bij ${leeg === 1 ? '1 voorwerp' : leeg + ' voorwerpen'} wat het is.`);
  if (fout) fouten.push(`${fout === 1 ? '1 keuze klopt' : fout + ' keuzes kloppen'} nog niet (rood omrand). Test dat voorwerp nog een keer: brandt het lampje fel, zwak of niet?`);
  return { ok: !fouten.length, fouten };
}

// ---------- controleren ----------
function controleer() {
  const fb = $('#tFb');
  if (LV.soort === 'echt') { PROG.done[LV.id] = !PROG.done[LV.id]; saveProg(); toonResultaat(PROG.done[LV.id], PROG.done[LV.id] ? ['Afgevinkt: gedaan met echte onderdelen.'] : ['Vinkje weggehaald.']); return; }
  fb.className = 'fb'; fb.innerHTML = 'Bezig met controleren…'; fb.hidden = false;
  setTimeout(() => {
    const data = JSON.parse(serialize()); let fouten = [], lampMap = null;
    if (!LV.geheim && !LV.sorteren && !connectedIdx(Circuit.elements).length) { toonResultaat(false, [Circuit.elements.length ? 'Er is nog niets met elkaar verbonden.' : 'Er staat nog niets op het werkblad.', 'Sleep onderdelen uit de kist links en verbind ze met draden. Een zwart gestreept rondje betekent: verbonden.']); return; }
    if (LV.schema) {
      const S = netlist(deserialize(data), { zonderMeters: true }), T = netlist(buildTarget(LV.schema, 'schema'), {});
      if (!isomorf(S, T)) {
        const tel = (N, c) => N.parts.filter(p => p.cls === c).length, naam = { bron: 'spanningsbron', lamp: 'lampje', schakelaar: 'schakelaar' };
        const verschil = ['bron', 'lamp', 'schakelaar'].filter(c => tel(S, c) !== tel(T, c));
        if (verschil.length) verschil.forEach(c => fouten.push(`In het schema ${tel(T, c) === 1 ? 'zit' : 'zitten'} ${tel(T, c)} ${naam[c]}${tel(T, c) === 1 ? '' : c === 'lamp' ? 's' : 's'}, in jouw schakeling ${tel(S, c)} (aangesloten).`));
        else fouten.push('Je hebt de goede onderdelen, maar ze zijn anders verbonden dan in het schema. Kijk welke onderdelen achter elkaar (serie) en welke naast elkaar (parallel) staan.');
        const losse = Circuit.elements.some(e => e.showOpen && e._t && e._t.some((t, i) => Sol.nodeCount[e._n[i]] === 1));
        if (losse) fouten.push('Er zitten nog losse uiteinden in je schakeling (rood gestreepte rondjes).');
      } else if (LV.meten) { const lamps = connectedIdx(Circuit.elements).filter(i => Circuit.elements[i].type === 'lamp'); if (lamps.length === 1) lampMap = { [LV.meten.lampen[0]]: lamps[0] }; }
    }
    if (!fouten.length && LV.scenario) { const r = checkScenario(LV.scenario, data); if (!r.ok) fouten = r.fouten; else lampMap = r.lampen; }
    if (!fouten.length && LV.meten) { const r = checkMeten(LV.meten, lampMap); if (!r.ok) fouten = r.fouten; }
    if (!fouten.length && LV.sorteren) { const r = checkSorteren(LV.sorteren); if (!r.ok) fouten = r.fouten; }
    if (!fouten.length && LV.geheim) {
      const v = parseNum($('#m_R_x').value), R = PROG.geheim[LV.id], ok = v != null && Math.abs(v - R) / R <= 0.06;
      $('#m_R_x').classList.toggle('goed', ok); $('#m_R_x').classList.toggle('fout', !ok);
      if (!ok) fouten.push(v == null ? 'Vul de weerstand in die je hebt berekend.' : 'Die waarde klopt nog niet. Controleer je metingen en je berekening R = U / I.');
    }
    if (!fouten.length && LV.schema && !LV.meten && !Circuit.elements.some(e => (e instanceof Lamp) && isOn(e)) && LV.id === 'b1') fouten.push('De schakeling klopt, maar het lampje brandt nog niet. Zitten alle draden goed vast?');
    const ok = !fouten.length;
    if (ok) { PROG.done[LV.id] = true; saveProg(); }
    toonResultaat(ok, ok ? ['Goed gedaan! Je schakeling voldoet aan de opdracht.'] : fouten);
  }, 30);
}
function toonResultaat(ok, regels) {
  const fb = $('#tFb'); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no');
  fb.innerHTML = (ok ? '<b>✓ ' : '<b>✗ ') + regels[0] + '</b>' + (regels.length > 1 ? '<ul>' + regels.slice(1).map(r => '<li>' + r + '</li>').join('') + '</ul>' : '');
  if (ok) {
    const i = LEVELS.indexOf(LV), nx = LEVELS.slice(i + 1).find(l => !PROG.done[l.id]) || LEVELS[i + 1];
    if (nx) { const b = document.createElement('button'); b.textContent = 'Volgende: ' + nx.titel + ' →'; b.style.marginTop = '8px'; b.onclick = () => openLevel(nx.id); fb.appendChild(document.createElement('br')); fb.appendChild(b); }
  }
  fb.scrollIntoView({ block: 'nearest' });
}

// ---------- hints ----------
function toonHints() {
  const n = PROG.hints[LV.id] || 0, box = $('#tHints'); box.innerHTML = '';
  (LV.hints || []).slice(0, n).forEach((h, k) => { const d = document.createElement('div'); d.className = 'hint'; d.innerHTML = `<b class="n">Hint ${k + 1}:</b> ${h}`; box.appendChild(d); });
  const max = (LV.hints || []).length;
  $('#btnHint').textContent = n >= max ? '💡 Geen hints meer' : `💡 Hint ${n + 1} van ${max}`;
  $('#btnHint').disabled = n >= max;
}
$('#btnHint').onclick = () => { PROG.hints[LV.id] = Math.min((PROG.hints[LV.id] || 0) + 1, (LV.hints || []).length); saveProg(); toonHints(); $('#tHints').lastChild && $('#tHints').lastChild.scrollIntoView({ block: 'nearest' }); };
$('#btnCheck').onclick = controleer;

// ---------- level openen ----------
function openLevel(id) {
  const lv = LEVELS.find(l => l.id === id); if (!lv) return;
  if (LV) { PROG.saved[LV.id] = serialize(); }
  LV = lv; PROG.laatste = id; saveProg();
  $('#overview').hidden = true;
  $('#tNiveau').textContent = lv.niveau; $('#tTitel').textContent = lv.titel; $('#tSoort').textContent = SOORT[lv.soort];
  $('#barName').textContent = 'Practicum elektriciteit · ' + lv.titel;
  // gereedschapskist en standaardwaarden
  window.TOOLBOX_OVERRIDE = [['', ['draad']], ['Onderdelen', lv.onderdelen]];
  if (lv.meters) window.TOOLBOX_OVERRIDE.push(['Meters', ['dstroom', 'dspanning', 'meetpennen', 'ampmeter', 'voltmeter']]);
  window.PRESETS = JSON.parse(JSON.stringify(STANDAARD));
  for (const [t, p] of Object.entries(lv.presets || {})) PRESETS[t] = Object.assign(PRESETS[t] || {}, p);
  if (lv.geheim) {
    if (!PROG.geheim[lv.id]) { const opts = E12ALL.filter(v => v >= 33 && v <= 470); PROG.geheim[lv.id] = opts[Math.floor(Math.random() * opts.length)]; saveProg(); }
    PRESETS.weerstand = { R: PROG.geheim[lv.id], geheim: true, Pmax: 25 };
  }
  buildToolbox();
  // omgeving terugzetten
  $('#tEnv').value = 20; $('#lEnv').value = 2.48; $('#tEnv').oninput(); $('#panel').classList.toggle('hidden', !lv.omgeving);
  // opdrachtpaneel
  const b = $('#tBody'); b.innerHTML = '';
  b.insertAdjacentHTML('beforeend', `<div class="doel"><b>Doel:</b> ${lv.doel}</div><div class="opdr">${lv.opdracht}</div>`);
  if (lv.schema) {
    const box = document.createElement('div'); box.className = 'schemabox';
    box.innerHTML = lv.voorbeeld ? '<div class="tabs"><button class="on" data-m="schema">Schema</button><button data-m="real">Voorbeeld</button></div>' : '';
    const c = document.createElement('canvas'); c.width = 640; c.height = 420; box.appendChild(c); b.appendChild(box);
    const teken = m => renderCircuit(c, buildTarget(lv.schema, m), m);
    teken('schema');
    box.querySelectorAll('.tabs button').forEach(bt => bt.onclick = () => { box.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === bt)); teken(bt.dataset.m); });
  }
  if (lv.meten) {
    const v = lv.meten.velden, eenh = { I: 'I (A)', U: 'U (V)', P: 'P (W)', R: 'R (Ω)' };
    let h = `<table class="mt"><tr><th>Lampje</th>${v.map(k => `<th>${eenh[k]}</th>`).join('')}</tr>`;
    for (const r of lv.meten.lampen) h += `<tr><td>${isNaN(+r) ? r : r}</td>${v.map(k => `<td><input id="m_${k}_${r}" inputmode="decimal" aria-label="${eenh[k]}, lampje ${r}"></td>`).join('')}</tr>`;
    b.insertAdjacentHTML('beforeend', h + '</table>');
  }
  if (lv.sorteren) {
    let h = `<table class="mt"><tr><th>Voorwerp</th><th>Wat is het?</th></tr>`;
    for (const t of Object.keys(lv.sorteren.voorwerpen)) {
      const naam = TYPEMAP[t].prototype.naam;
      h += `<tr><td>${naam}</td><td><select id="s_${t}" aria-label="Wat is ${naam.toLowerCase()}?"><option value="">kies…</option>${lv.sorteren.keuzes.map(k => `<option>${k}</option>`).join('')}</select></td></tr>`;
    }
    b.insertAdjacentHTML('beforeend', h + '</table>');
  }
  if (lv.geheim) b.insertAdjacentHTML('beforeend', '<table class="mt"><tr><th>Weerstand R (Ω)</th></tr><tr><td><input id="m_R_x" inputmode="decimal" aria-label="Weerstand R in ohm"></td></tr></table>');
  b.insertAdjacentHTML('beforeend', '<div class="hints" id="tHints"></div><div class="fb" id="tFb" role="status" hidden></div>');
  if (lv.soort === 'echt') b.insertAdjacentHTML('beforeend', `<p style="color:var(--muted);font-size:13px">Klik op de knop hieronder als je deze opdracht met echte onderdelen hebt gemaakt en aan je docent hebt laten zien.</p>`);
  $('#btnCheck').textContent = lv.soort === 'echt' ? (PROG.done[lv.id] ? '✓ Afgevinkt' : '☐ Gedaan met echte onderdelen') : '✓ Controleer';
  if (PROG.done[lv.id] && lv.soort !== 'echt') { const fb = $('#tFb'); fb.hidden = false; fb.className = 'fb ok'; fb.innerHTML = '<b>✓ Deze opdracht heb je al goed gemaakt.</b> Je mag hem opnieuw proberen.'; }
  toonHints();
  // werkblad: eigen eerdere poging terugzetten
  Circuit.elements.forEach(e => e.dispose());
  Circuit.elements = PROG.saved[id] ? deserialize(JSON.parse(PROG.saved[id])) : [];
  select(null); fitView(); if (!Circuit.elements.length) { cam.s = 1; cam.x = (144 + W - RIGHT_W) / 2; cam.y = H / 2 - 20; }
  history.replaceState(null, '', '#' + id);
}

// ---------- overzicht ----------
function toonOverzicht() {
  if (LV) { PROG.saved[LV.id] = serialize(); saveProg(); }
  const w = $('#ovWrap'), klaar = LEVELS.filter(l => PROG.done[l.id]).length, aanb = LEVELS.find(l => !PROG.done[l.id]);
  let h = `<h2 class="ov-titel">Practicum elektriciteit</h2><oefenlab-visie></oefenlab-visie>
    <p class="intro">Bouw schakelingen, ontwerp ze zelf en doe metingen. Kies zelf een opdracht. De opdracht met het label <b>Aanbevolen</b> is een goede volgende stap.
    Klik op <b>✓ Controleer</b> om je schakeling na te laten kijken. Kom je er niet uit? Vraag een <b>💡 Hint</b>.</p>
    <div class="prog"><div class="bar"><i style="width:${Math.round(100 * klaar / LEVELS.length)}%"></i></div>${klaar} van ${LEVELS.length} opdrachten afgerond</div>`;
  const groepen = [...new Set(LEVELS.map(l => l.niveau))];
  for (const g of groepen) {
    h += `<h3>${g === 'Basis' ? 'Basisniveau' : g === 'Eindopdracht' ? 'Eindopdracht: alles uitgespeeld' : g + (g === 'Beginner' ? '' : ' niveau')}</h3><div class="grid">`;
    for (const l of LEVELS.filter(x => x.niveau === g)) {
      const d = PROG.done[l.id];
      h += `<div class="lcard${d ? ' done' : ''}" data-id="${l.id}">${d ? '<span class="vink">✓</span>' : ''}<div class="t">${l.titel}</div><div class="d">${l.doel}</div>
        <div class="tags">${l === aanb ? '<span class="tag aanb">Aanbevolen</span>' : ''}<span class="tag">${SOORT[l.soort]}</span></div></div>`;
    }
    h += '</div>';
  }
  h += `<p class="intro" style="margin-top:22px">Je voortgang wordt bewaard in deze browser op dit apparaat. <button id="ovReset" style="margin-left:8px">Voortgang wissen</button></p>`;
  w.innerHTML = h;
  w.querySelectorAll('.lcard').forEach(c => c.onclick = () => openLevel(c.dataset.id));
  $('#ovReset').onclick = () => { if (confirm('Weet je zeker dat je alle voortgang wilt wissen?')) { PROG = { done: {}, saved: {}, hints: {}, geheim: {}, laatste: null }; saveProg(); LV = null; toonOverzicht(); } };
  $('#overview').hidden = false;
}
$('#btnOverview').onclick = toonOverzicht;

// ---------- weergaveknoppen in het opdrachtpaneel ----------
function zetWeergave(m) {
  VIEW.mode = m; document.querySelectorAll('input[name=view]').forEach(r => r.checked = r.value === m);
  $('#vReal').classList.toggle('on', m === 'real'); $('#vSchema').classList.toggle('on', m === 'schema'); buildToolbox();
}
$('#vReal').onclick = () => zetWeergave('real'); $('#vSchema').onclick = () => zetWeergave('schema');
document.querySelectorAll('input[name=view]').forEach(r => r.addEventListener('change', () => zetWeergave(r.value)));
$('#vSet').onclick = () => $('#panel').classList.toggle('hidden');

// tussentijds bewaren van het werkblad van de leerling
let lastSaved = '';
setInterval(() => { if (!LV) return; const s = serialize(); if (s !== lastSaved) { lastSaved = s; PROG.saved[LV.id] = s; saveProg(); } }, 2500);

// start
const start = location.hash.slice(1);
if (start && LEVELS.some(l => l.id === start)) openLevel(start); else toonOverzicht();
