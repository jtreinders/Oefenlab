/* Deeltjesstorm — spelmotor. Inhoud staat in data.js. */
(() => {
'use strict';
const { IONEN, VERWANT, ATOOM, EL, MOL, ENEMY, BOSS, BOEK, TEGEL, WAPEN, XP_GRENS, UPGRADE, STAND, WERELD, LEVEL, deg } = window.DS;
const VRAGEN = window.DS_VRAGEN || {};
const W = 360, H = 640;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const low = document.createElement('canvas');
low.width = W / 2; low.height = H / 2;
const lctx = low.getContext('2d', { willReadFrequently: true });
const FONT = '"Atkinson Hyperlegible", system-ui, -apple-system, "Segoe UI", sans-serif';
const TITEL = '"Bricolage Grotesque", system-ui, -apple-system, "Segoe UI", sans-serif';
const POS = '#ff5a3c', NEG = '#7b7dff', POS_R = '#ff004d', NEG_R = '#29adff';
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

let scale = 1;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const s = Math.min(window.innerWidth / W, window.innerHeight / H);
  cv.style.width = Math.floor(W * s) + 'px';
  cv.style.height = Math.floor(H * s) + 'px';
  cv.width = Math.floor(W * s * dpr);
  cv.height = Math.floor(H * s * dpr);
  scale = cv.width / W;
}
window.addEventListener('resize', resize);
resize();

/* ---------- opslag (alleen localStorage, prefix deeltjesstorm_) ---------- */
const SLEUTEL = 'deeltjesstorm_opslag';
const LEEG = () => ({ munten: 0, up: {}, sterren: {}, record: {}, klaar: {}, xp: { na: 0, cl: 0, fe: 0 }, boek: {}, stand: 1, retro: false, stil: false, atoom: 'C', dag: { datum: '', record: 0 } });
let save = LEEG();
try { const s = JSON.parse(localStorage.getItem(SLEUTEL) || 'null'); if (s) save = Object.assign(LEEG(), s, { xp: Object.assign({ na: 0, cl: 0, fe: 0 }, s.xp || {}) }); } catch (e) {}
function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(save)); } catch (e) {} }
const up = id => save.up[id] || 0;
let retro = !!save.retro;

/* ---------- geluid ---------- */
let ac = null;
function beep(f1, f2, dur, vol, type) {
  if (save.stil) return;
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    o.type = retro ? 'square' : (type || 'sine');
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(vol * (retro ? 0.45 : 1), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ac.destination);
    o.start(t); o.stop(t + dur + 0.02);
  } catch (e) {}
}
let lastHitSnd = 0;
const sfx = {
  hit: () => { if (T - lastHitSnd > 0.05) { lastHitSnd = T; beep(520, 320, 0.04, 0.03, 'triangle'); } },
  boom: () => beep(220, 40, 0.3, 0.1, 'sawtooth'),
  big: () => beep(150, 25, 0.9, 0.2, 'sawtooth'),
  pick: () => { beep(600, 1200, 0.1, 0.07, 'triangle'); setTimeout(() => beep(900, 1800, 0.1, 0.05, 'triangle'), 80); },
  coin: () => beep(1400, 1800, 0.04, 0.025, 'sine'),
  absorb: () => beep(900, 1300, 0.03, 0.02, 'sine'),
  wissel: () => beep(400, 700, 0.07, 0.05, 'triangle'),
  hurt: () => beep(300, 60, 0.5, 0.15, 'square'),
  klik: () => beep(700, 900, 0.04, 0.04, 'triangle'),
  bom: () => { beep(80, 30, 1.2, 0.25, 'sawtooth'); beep(600, 60, 0.8, 0.08, 'square'); },
  stoot: () => beep(300, 1500, 0.35, 0.1, 'sawtooth'),
  ster: () => beep(800, 1600, 0.15, 0.06, 'triangle')
};

/* ---------- retropalet (16 kleuren) ---------- */
const PAL = ['#000000','#1d2b53','#7e2553','#008751','#ab5236','#5f574f','#c2c3c7','#fff1e8',
             '#ff004d','#ffa300','#ffec27','#00e436','#29adff','#83769c','#ff77a8','#ffccaa']
  .map(h => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)]);
const lut = new Uint8Array(4096);
for (let i = 0; i < 4096; i++) {
  const r = ((i >> 8) & 15) * 17, g = ((i >> 4) & 15) * 17, b = (i & 15) * 17;
  let bi = 0, bd = 1e9;
  PAL.forEach((p, j) => { const d = (p[0]-r)**2*0.3 + (p[1]-g)**2*0.59 + (p[2]-b)**2*0.11; if (d < bd) { bd = d; bi = j; } });
  lut[i] = bi;
}
function quantize() {
  const img = lctx.getImageData(0, 0, low.width, low.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const p = PAL[lut[((d[i] >> 4) << 8) | ((d[i + 1] >> 4) << 4) | (d[i + 2] >> 4)]];
    d[i] = p[0]; d[i + 1] = p[1]; d[i + 2] = p[2]; d[i + 3] = 255;
  }
  lctx.putImageData(img, 0, 0);
}

/* ---------- gloed (modern) ---------- */
const glowCache = {};
function glowSprite(color) {
  if (glowCache[color]) return glowCache[color];
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, color); gr.addColorStop(0.25, color + 'aa'); gr.addColorStop(1, color + '00');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return (glowCache[color] = c);
}
function glow(g, x, y, r, color, a) {
  if (retro) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a == null ? 1 : a;
  g.drawImage(glowSprite(color), x - r, y - r, r * 2, r * 2);
  g.restore();
}

/* ---------- pixellettertype (retro, 5 x 7) ---------- */
const GLYPH = {
  A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',C:'01110100011000010000100001000101110',
  D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',F:'11111100001000011110100001000010000',
  G:'01110100011000010111100011000101111',H:'10001100011000111111100011000110001',I:'01110001000010000100001000010001110',
  J:'00111000100001000010000101001001100',K:'10001100101010011000101001001010001',L:'10000100001000010000100001000011111',
  M:'10001110111010110101100011000110001',N:'10001100011100110101100111000110001',O:'01110100011000110001100011000101110',
  P:'11110100011000111110100001000010000',Q:'01110100011000110001101011001001101',R:'11110100011000111110101001001010001',
  S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',
  V:'10001100011000110001100010101000100',W:'10001100011000110101101011101110001',X:'10001100010101000100010101000110001',
  Y:'10001100010101000100001000010000100',Z:'11111000010001000100010001000011111',
  '0':'01110100011001110101110011000101110','1':'00100011000010000100001000010001110','2':'01110100010000100010001000100011111',
  '3':'11111000100010000010000011000101110','4':'00010001100101010010111110001000010','5':'11111100001111000001000011000101110',
  '6':'00110010001000011110100011000101110','7':'11111000010001000100010000100001000','8':'01110100011000101110100011000101110',
  '9':'01110100011000101111000010001001100','.':'00000000000000000000000000110001100',',':'00000000000000000000001100010001000',
  ':':'00000011000110000000011000110000000','!':'00100001000010000100001000000000100','?':'01110100010000100010001000000000100',
  '-':'00000000000000011111000000000000000','(':'00010001000100001000010000010000010',')':'01000001000001000010000100010001000',
  '=':'00000000001111100000111110000000000','/':'00001000010001000100010001000010000','+':'00000001000010011111001000010000000',
  "'":'00100001000100000000000000000000000','·':'00000000000000000100000000000000000','%':'11001110010001000100010001001110011',
  '±':'00100001001111100100001000000011111','>':'10000010000010000010001000100010000','<':'00001000100010001000001000001000001',
  '★':'00100001001111101110010100100010001',' ':'00000000000000000000000000000000000'
};
const MAP = { '⁺': '+', '⁻': '-', '−': '-', '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9', '×': 'X', '’': "'", '–': '-', '—': '-', '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9', 'γ': 'G' };
function pixNorm(text) {
  return String(text).split('').map(c => MAP[c] || c).join('').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
}
function pixK(text, sz) { return sz >= 24 && pixNorm(text).length * 24 <= 340 ? 2 : 1; }
function pixText(g, text, x, y, sz, col, align) {
  const t = pixNorm(text), k = pixK(text, sz), px = 2 * k, cw = 6 * px;
  const w = t.length * cw - px;
  let x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  x0 = Math.round(x0 / 2) * 2; const y0 = Math.round((y - 3.5 * px) / 2) * 2;
  g.fillStyle = col;
  for (let i = 0; i < t.length; i++) {
    const gl = GLYPH[t[i]] || GLYPH[' '];
    for (let b = 0; b < 35; b++) if (gl[b] === '1') g.fillRect(x0 + i * cw + (b % 5) * px, y0 + Math.floor(b / 5) * px, px, px);
  }
}
function fnt(sz, w) { return `${w || 700} ${sz}px ${sz >= 22 ? TITEL : FONT}`; }
function textW(g, text, sz, w) {
  if (retro) return pixNorm(text).length * 12 * pixK(text, sz);
  g.font = fnt(sz, w); return g.measureText(text).width;
}
function label(g, text, x, y, sz, col, align, w) {
  if (retro) { pixText(g, text, x, y, sz, col, align); return; }
  g.font = fnt(sz, w); g.textAlign = align || 'center'; g.textBaseline = 'middle';
  if (sz >= 24) { g.shadowColor = col; g.shadowBlur = 16; }
  g.fillStyle = col; g.fillText(text, x, y); g.shadowBlur = 0;
}
function wrap(g, text, maxW, sz, w) {
  const words = String(text).split(' '), lines = []; let cur = '';
  words.forEach(wd => {
    const tryL = cur ? cur + ' ' + wd : wd;
    if (textW(g, tryL, sz, w) > maxW && cur) { lines.push(cur); cur = wd; } else cur = tryL;
  });
  if (cur) lines.push(cur);
  return lines;
}
function para(g, text, x, y, maxW, sz, col, lh, align, w) {
  const lines = wrap(g, text, maxW, sz, w);
  lines.forEach((l, i) => label(g, l, x, y + i * lh, sz, col, align || 'center', w || 500));
  return lines.length * lh;
}

/* ---------- atomen en moleculen tekenen ---------- */
function ball(g, x, y, r, el) {
  const e = EL[el];
  if (retro) {
    g.fillStyle = e.rd; g.beginPath(); g.arc(x, y, r + 1, 0, 7); g.fill();
    g.fillStyle = e.rc; g.beginPath(); g.arc(x, y, r - 1, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.fillRect(x - r * 0.5, y - r * 0.55, Math.max(2, r * 0.35), Math.max(2, r * 0.35));
    return;
  }
  const gr = g.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.18, e.c); gr.addColorStop(1, e.d);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.strokeStyle = 'rgba(160,210,255,0.35)'; g.lineWidth = 1;
  g.beginPath(); g.arc(x, y, r - 0.5, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
}
function molecule(g, m, x, y, ang, s, flash) {
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const pts = m.atoms.map(a => ({ x: x + (a.x * ca - a.y * sa) * s, y: y + (a.x * sa + a.y * ca) * s, el: a.el, z: a.z || 0 }));
  g.lineCap = 'round';
  m.bonds.forEach(([i, j, n]) => {
    const a = pts[i], b = pts[j];
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    for (let k = 0; k < (n || 1); k++) {
      const off = (k - ((n || 1) - 1) / 2) * 4.5 * s;
      g.strokeStyle = retro ? '#5f574f' : '#2b3446'; g.lineWidth = (retro ? 4 : 5) * s;
      g.beginPath(); g.moveTo(a.x + nx * off, a.y + ny * off); g.lineTo(b.x + nx * off, b.y + ny * off); g.stroke();
      if (!retro) {
        g.strokeStyle = '#8b97ad'; g.lineWidth = 2 * s;
        g.beginPath(); g.moveTo(a.x + nx * off, a.y + ny * off); g.lineTo(b.x + nx * off, b.y + ny * off); g.stroke();
      }
    }
  });
  pts.slice().sort((a, b) => a.z - b.z).forEach(p => ball(g, p.x, p.y, EL[p.el].r * s * (1 + p.z * 0.1), p.el));
  if (flash > 0) {
    g.save(); g.globalAlpha = Math.min(1, flash * 8); g.fillStyle = '#ffffff';
    pts.forEach(p => { g.beginPath(); g.arc(p.x, p.y, EL[p.el].r * s, 0, 7); g.fill(); });
    g.restore();
  }
}
/* ---------- getekende vijanden (geen molecuulmodel) ---------- */
function vul(g, x, y, r, c1, c2) {
  if (retro) { g.fillStyle = c1; return; }
  const gr = g.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r);
  gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.2, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr;
}
const RC = { groen: '#00e436', donkergroen: '#008751', paars: '#83769c', geel: '#ffec27', rood: '#ff004d', blauw: '#29adff', grijs: '#c2c3c7', donker: '#5f574f', oranje: '#ffa300', wit: '#fff1e8', bruin: '#ab5236' };
const TEKEN = {
  bacterie(g, e) {
    const k = e.d.klein ? 0.6 : 1, L = 17 * k, R = 7.5 * k;
    g.save(); g.translate(e.x, e.y); g.rotate(e.ang);
    g.strokeStyle = retro ? RC.donkergroen : 'rgba(125,220,90,0.6)'; g.lineWidth = 1.2;
    for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(L, i * 3); for (let j = 1; j <= 6; j++) g.lineTo(L + j * 3 * k, i * 3 + Math.sin(e.t * 10 + j + i) * 2.5 * k); g.stroke(); }
    if (retro) { g.fillStyle = RC.groen; g.fillRect(-L, -R, L * 2, R * 2); g.fillStyle = RC.donkergroen; g.fillRect(-L * 0.4, -R * 0.4, L * 0.6, R * 0.6); }
    else {
      const gr = g.createLinearGradient(0, -R, 0, R); gr.addColorStop(0, '#b8f59a'); gr.addColorStop(0.4, '#6fcf4a'); gr.addColorStop(1, '#2a6e1c');
      g.fillStyle = gr; g.beginPath(); g.roundRect(-L, -R, L * 2, R * 2, R); g.fill();
      g.fillStyle = 'rgba(30,80,20,0.6)'; g.beginPath(); g.ellipse(-2 * k, 0, 6 * k, 3 * k, 0.3, 0, 7); g.fill();
    }
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.fillRect(-L, -R, L * 2, R * 2); }
    g.restore();
  },
  virus(g, e) {
    const r = 10;
    g.strokeStyle = retro ? RC.paars : '#c9a8ff'; g.lineWidth = 2;
    for (let i = 0; i < 10; i++) { const a = e.ang + i * Math.PI / 5, x2 = e.x + Math.cos(a) * (r + 6), y2 = e.y + Math.sin(a) * (r + 6);
      g.beginPath(); g.moveTo(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r); g.lineTo(x2, y2); g.stroke();
      g.fillStyle = retro ? RC.rood : '#ff7ab0'; g.beginPath(); g.arc(x2, y2, 2.4, 0, 7); g.fill(); }
    vul(g, e.x, e.y, r, '#b07cff', '#3a1a78'); if (retro) g.fillStyle = RC.paars;
    g.beginPath(); g.arc(e.x, e.y, r, 0, 7); g.fill();
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y, r, 0, 7); g.fill(); }
  },
  kok(g, e) {
    for (let i = 0; i < 4; i++) {
      const x = e.x + (i - 1.5) * 9 * Math.cos(e.ang), y = e.y + (i - 1.5) * 9 * Math.sin(e.ang) + Math.sin(e.t * 4 + i) * 2;
      vul(g, x, y, 5.5, '#e6d84a', '#6e6008'); if (retro) g.fillStyle = RC.geel;
      g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill();
      if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill(); }
    }
  },
  magneet(g, e) {
    g.save(); g.translate(e.x, e.y); g.rotate(e.ang);
    g.fillStyle = retro ? RC.rood : '#e8453c'; g.fillRect(-18, -6, 18, 12);
    g.fillStyle = retro ? RC.blauw : '#3a6ad8'; g.fillRect(0, -6, 18, 12);
    if (!retro) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-18, -6, 36, 3); }
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.fillRect(-18, -6, 36, 12); }
    g.restore();
    label(g, 'N', e.x - Math.cos(e.ang) * 9, e.y - Math.sin(e.ang) * 9 + 1, 9, '#ffffff', 'center', 800);
    label(g, 'Z', e.x + Math.cos(e.ang) * 9, e.y + Math.sin(e.ang) * 9 + 1, 9, '#ffffff', 'center', 800);
  },
  weerstand(g, e) {
    g.save(); g.translate(e.x, e.y); g.rotate(e.ang * 0.3);
    g.strokeStyle = retro ? RC.grijs : '#c2c8d4'; g.lineWidth = 2; g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.stroke();
    g.fillStyle = retro ? RC.wit : '#e8d3a8'; if (retro) g.fillRect(-13, -6, 26, 12); else { g.beginPath(); g.roundRect(-13, -6, 26, 12, 5); g.fill(); }
    ['#8a4a10', '#000000', '#ff3b2c', '#d8a520'].forEach((c, i) => { g.fillStyle = retro ? [RC.bruin, RC.donker, RC.rood, RC.oranje][i] : c; g.fillRect(-9 + i * 5.5, -6, 2.5, 12); });
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.fillRect(-13, -6, 26, 12); }
    g.restore();
  },
  lampje(g, e) {
    glow(g, e.x, e.y - 2, 26, '#ffd84a', 0.5 + Math.sin(e.t * 8) * 0.15);
    g.fillStyle = retro ? RC.grijs : '#9aa3b2'; g.fillRect(e.x - 5, e.y + 6, 10, 7);
    if (retro) { g.fillStyle = RC.geel; g.beginPath(); g.arc(e.x, e.y - 2, 9, 0, 7); g.fill(); }
    else { g.fillStyle = 'rgba(255,248,210,0.85)'; g.beginPath(); g.arc(e.x, e.y - 2, 9, 0, 7); g.fill(); g.strokeStyle = '#ffb020'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(e.x - 3, e.y + 6); g.lineTo(e.x - 2, e.y - 3); g.lineTo(e.x, e.y - 1); g.lineTo(e.x + 2, e.y - 3); g.lineTo(e.x + 3, e.y + 6); g.stroke(); }
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y - 2, 9, 0, 7); g.fill(); }
  },
  kompas(g, e) {
    const a = P ? Math.atan2(P.y - e.y, P.x - e.x) : Math.PI / 2;
    vul(g, e.x, e.y, 13, '#ffffff', '#8a94a8'); if (retro) g.fillStyle = RC.grijs;
    g.beginPath(); g.arc(e.x, e.y, 13, 0, 7); g.fill();
    g.fillStyle = retro ? '#000000' : '#1b2233'; g.beginPath(); g.arc(e.x, e.y, 10, 0, 7); g.fill();
    g.save(); g.translate(e.x, e.y); g.rotate(a);
    g.fillStyle = retro ? RC.rood : '#ff5a52'; g.beginPath(); g.moveTo(9, 0); g.lineTo(0, -3); g.lineTo(0, 3); g.fill();
    g.fillStyle = retro ? RC.blauw : '#6a8cff'; g.beginPath(); g.moveTo(-9, 0); g.lineTo(0, -3); g.lineTo(0, 3); g.fill();
    g.restore();
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y, 13, 0, 7); g.fill(); }
  },
  alfa(g, e) {
    [[-3.5, -3.5, 'p'], [3.5, 3.5, 'p'], [3.5, -3.5, 'n'], [-3.5, 3.5, 'n']].forEach(([dx, dy, t]) => {
      const ca = Math.cos(e.ang), sa = Math.sin(e.ang), x = e.x + dx * ca - dy * sa, y = e.y + dx * sa + dy * ca;
      vul(g, x, y, 5.5, t === 'p' ? '#ff5a52' : '#aab4c4', '#1b2030'); if (retro) g.fillStyle = t === 'p' ? RC.rood : RC.grijs;
      g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill();
    });
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y, 9, 0, 7); g.fill(); }
  },
  beta(g, e) {
    if (!retro) { g.strokeStyle = 'rgba(127,212,255,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(e.x - (e.vx || 0) * 0.08, e.y - (e.vy || e.d.spd) * 0.08); g.stroke(); }
    glow(g, e.x, e.y, 14, '#7fd4ff', 0.9);
    g.fillStyle = retro ? RC.blauw : '#e6f8ff'; g.beginPath(); g.arc(e.x, e.y, 4.5, 0, 7); g.fill();
  },
  gamma(g, e) {
    glow(g, e.x, e.y, 18, '#d8ff6a', 0.7);
    g.strokeStyle = retro ? RC.geel : '#eaff9a'; g.lineWidth = 2.2; g.beginPath();
    for (let i = -12; i <= 12; i += 2) { const y = e.y + i, x = e.x + Math.sin(i * 0.7 + e.t * 30) * 5; i === -12 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke();
  },
  isotoop(g, e) {
    const sp = e.d.verval ? Math.min(1, e.t / e.d.verval) : 0, tril = sp * 2.5;
    glow(g, e.x, e.y, 30, '#c6ff4f', 0.2 + sp * 0.5 + Math.sin(e.t * (4 + sp * 8)) * 0.15);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4 + e.ang, rr = i === 0 ? 0 : 4 + (i % 3) * 3.2, x = e.x + Math.cos(a) * rr + (Math.random() - 0.5) * tril, y = e.y + Math.sin(a) * rr + (Math.random() - 0.5) * tril;
      vul(g, x, y, 4.6, i % 2 ? '#ff5a52' : '#aab4c4', '#1b2030'); if (retro) g.fillStyle = i % 2 ? RC.rood : RC.grijs;
      g.beginPath(); g.arc(x, y, 4.6, 0, 7); g.fill();
    }
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y, 14, 0, 7); g.fill(); }
  },
  planetoide(g, e) {
    const k = e.d.klein ? 0.5 : 1;
    if (!e.vorm) e.vorm = Array.from({ length: 9 }, () => 0.75 + Math.random() * 0.35);
    g.beginPath();
    e.vorm.forEach((f, i) => { const a = e.ang + i / e.vorm.length * Math.PI * 2, r = 19 * k * f; i ? g.lineTo(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r) : g.moveTo(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r); });
    g.closePath(); vul(g, e.x, e.y, 19 * k, '#9a9088', '#2e2824'); if (retro) g.fillStyle = RC.donker; g.fill();
    g.fillStyle = retro ? RC.grijs : 'rgba(0,0,0,0.25)';
    [[5, -4, 4], [-6, 5, 3], [-3, -8, 2.5]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(e.x + dx * k, e.y + dy * k, r * k, 0, 7); g.fill(); });
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y, 17 * k, 0, 7); g.fill(); }
  },
  komeet(g, e) {
    const vx = e.vx || 0, vy = e.vy || e.d.spd, l = Math.hypot(vx, vy) || 1, tx = -vx / l, ty = -vy / l;
    if (retro) { g.fillStyle = RC.blauw; for (let i = 1; i < 6; i++) g.fillRect(e.x + tx * i * 7 - 2, e.y + ty * i * 7 - 2, 4, 4); }
    else { const gr = g.createLinearGradient(e.x, e.y, e.x + tx * 60, e.y + ty * 60); gr.addColorStop(0, 'rgba(160,220,255,0.7)'); gr.addColorStop(1, 'rgba(160,220,255,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(e.x - ty * 9, e.y + tx * 9); g.lineTo(e.x + tx * 60, e.y + ty * 60); g.lineTo(e.x + ty * 9, e.y - tx * 9); g.fill(); }
    glow(g, e.x, e.y, 20, '#9fe8ff', 0.8);
    vul(g, e.x, e.y, 8, '#e6f8ff', '#5a9ac8'); if (retro) g.fillStyle = RC.wit;
    g.beginPath(); g.arc(e.x, e.y, 8, 0, 7); g.fill();
  },
  satelliet(g, e) {
    g.save(); g.translate(e.x, e.y); g.rotate(e.ang * 0.4);
    g.fillStyle = retro ? RC.blauw : '#2a4fb0'; g.fillRect(-24, -5, 14, 10); g.fillRect(10, -5, 14, 10);
    if (!retro) { g.strokeStyle = '#7fa8ff'; g.lineWidth = 0.6; for (let i = 0; i < 3; i++) { g.strokeRect(-24 + i * 4.7, -5, 4.7, 10); g.strokeRect(10 + i * 4.7, -5, 4.7, 10); } }
    g.fillStyle = retro ? RC.oranje : '#ffcc55'; g.fillRect(-8, -7, 16, 14);
    g.strokeStyle = retro ? RC.grijs : '#e6ecf5'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -7); g.lineTo(0, -13); g.stroke();
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.fillRect(-24, -7, 48, 14); }
    g.restore();
  },
  ion(g, e) {
    const d = e.d.ion, r = e.d.r - 1;
    glow(g, e.x, e.y, r * 2.2, d.kleur, 0.3);
    vul(g, e.x, e.y, r, d.kleur, '#141a28'); if (retro) g.fillStyle = '#1d2b53';
    g.beginPath(); g.arc(e.x, e.y, r, 0, 7); g.fill();
    g.strokeStyle = d.kleur; g.lineWidth = 2; g.stroke();
    if (!retro) { g.fillStyle = 'rgba(5,10,24,0.55)'; g.beginPath(); g.arc(e.x, e.y, r - 3, 0, 7); g.fill(); }
    if (retro) { const tw = textW(g, d.f + d.q, 10) + 6; g.fillStyle = '#000000'; g.fillRect(e.x - tw / 2, e.y - 8, tw, 16); }
    ionLabel(g, d.f, d.q, e.x, e.y + 1, d.f.length > 2 ? 10 : 12, '#ffffff');
    if (e.flash > 0) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(e.x, e.y, r, 0, 7); g.fill(); }
  },
  ster(g, e) {
    const p = 1 + Math.sin(e.t * 5) * 0.08;
    glow(g, e.x, e.y, 40 * p, '#ff7a3c', 0.7);
    vul(g, e.x, e.y, 13 * p, '#ffd27a', '#c2300c'); if (retro) g.fillStyle = RC.oranje;
    g.beginPath(); g.arc(e.x, e.y, 13 * p, 0, 7); g.fill();
    if (e.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(e.x, e.y, 13, 0, 7); g.fill(); }
  }
};
function tekenVijand(g, e, s) {
  if (e.d.teken) { TEKEN[e.d.teken](g, e); return; }
  molecule(g, MOL[e.d.mol], e.x, e.y, e.ang, s, e.flash);
}
function polCol(p) { return p > 0 ? (retro ? POS_R : POS) : (retro ? NEG_R : NEG); }
function badge(g, x, y, pol, r) {
  if (!pol) return;
  const c = polCol(pol);
  r = r || 6;
  if (retro) { g.fillStyle = '#000000'; g.fillRect(x - r, y - r, r * 2, r * 2); g.fillStyle = c; }
  else { g.fillStyle = 'rgba(5,10,24,0.85)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = c; g.lineWidth = 1.5; g.stroke(); g.fillStyle = c; }
  vorm(g, x, y, r * 0.6, pol);
}
/* Spelkleur: driehoek (rood) of ruit (blauw). Bewust geen + of −: dat is de schrijfwijze van echte ionlading. */
function vorm(g, x, y, k, pol) {
  g.beginPath();
  if (pol > 0) { g.moveTo(x, y - k); g.lineTo(x + k, y + k * 0.8); g.lineTo(x - k, y + k * 0.8); }
  else { g.moveTo(x, y - k); g.lineTo(x + k, y); g.lineTo(x, y + k); g.lineTo(x - k, y); }
  g.closePath(); g.fill();
}
function playerAtom(g, x, y, t, pol, blink, roll) {
  if (blink && !reduce) g.globalAlpha = 0.55 + 0.3 * Math.sin(t * Math.PI * 4);
  const pc = pol ? polCol(pol) : '#38c6ff';
  glow(g, x, y, 50, pol > 0 ? POS : pol < 0 ? NEG : '#38c6ff', 0.5);
  const A = atoom();
  const orbits = [[0], [0, 90 * deg], [0, 60 * deg, -60 * deg], [0, 45 * deg, 90 * deg, -45 * deg], [0, 36 * deg, 72 * deg, -36 * deg, -72 * deg], [0, 30 * deg, 60 * deg, 90 * deg, -30 * deg, -60 * deg]][Math.min(5, A.banen - 1)];
  const sq = roll > 0 ? Math.abs(Math.cos(roll * 16)) : 1;
  g.lineWidth = retro ? 1.5 : 1.2;
  orbits.forEach(o => {
    g.strokeStyle = retro ? '#29adff' : A.id === 'U' ? 'rgba(198,255,79,0.5)' : A.id === 'Fe' ? 'rgba(255,170,120,0.55)' : 'rgba(120,220,255,0.55)';
    g.beginPath(); g.ellipse(x, y, 24 * sq, 9, o, 0, 7); g.stroke();
  });
  const kern = [[0, 0, 'p'], [-3, -3, 'p'], [3, -2, 'n'], [-2, 3, 'n'], [3, 3, 'p'], [-4, 1, 'n'], [4, 0, 'p'], [0, -4, 'n'], [0, 4, 'p'], [-3, 4, 'n'], [3, -4, 'p'], [-5, -1, 'p'], [5, 2, 'n'], [1, -6, 'n']];
  const k = kern.slice(0, Math.max(1, A.kern)).reverse();
  if (A.id === 'U') glow(g, x, y, 22, '#c6ff4f', 0.5 + Math.sin(t * 9) * 0.2);
  k.forEach(([dx, dy, s]) => {
    const c = s === 'p' ? (retro ? '#ff004d' : '#ff5a52') : (retro ? '#c2c3c7' : '#aab4c4');
    if (retro) { g.fillStyle = c; g.beginPath(); g.arc(x + dx, y + dy, 4, 0, 7); g.fill(); }
    else {
      const gr = g.createRadialGradient(x + dx - 1.5, y + dy - 1.5, 0.5, x + dx, y + dy, 4.5);
      gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, c); gr.addColorStop(1, '#1b2030');
      g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, 4.5, 0, 7); g.fill();
    }
  });
  orbits.forEach((o, i) => {
    const a = t * (4 + i * 0.7) + i * 2;
    const ex = Math.cos(a) * 24 * sq, ey = Math.sin(a) * 9;
    const px = x + ex * Math.cos(o) - ey * Math.sin(o), py = y + ex * Math.sin(o) + ey * Math.cos(o);
    glow(g, px, py, 10, '#7fe3ff');
    g.fillStyle = retro ? '#fff1e8' : '#e9fbff';
    g.beginPath(); g.arc(px, py, retro ? 2.5 : 2.2, 0, 7); g.fill();
  });
  if (pol) {
    // lading-ring en raakpunt (alleen de kern is raakbaar)
    g.strokeStyle = pc; g.lineWidth = retro ? 2 : 1.5;
    if (!retro) g.globalAlpha = 0.7;
    g.beginPath(); g.arc(x, y, 16, 0, 7); g.stroke(); g.globalAlpha = 1;
    badge(g, x + 20, y + 16, pol, 6);
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill();
    g.strokeStyle = '#000000'; g.lineWidth = 1; g.stroke();
  }
  g.globalAlpha = 1;
}
function tile(g, x, y, soort, t) {
  const d = TEGEL[soort], s = 26, bob = Math.sin(t * 4) * 2;
  glow(g, x, y + bob, 34, d.kleur, 0.6);
  g.save(); g.translate(x, y + bob);
  g.fillStyle = retro ? '#1d2b53' : 'rgba(12,20,40,0.92)';
  g.strokeStyle = d.kleur; g.lineWidth = 2;
  if (retro) { g.fillRect(-s / 2, -s / 2, s, s); g.strokeRect(-s / 2, -s / 2, s, s); pixText(g, d.sym, 0, 1, 12, d.kleur, 'center'); g.restore(); return; }
  g.beginPath(); g.roundRect(-s / 2, -s / 2, s, s, 5); g.fill(); g.stroke();
  g.fillStyle = d.kleur; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 13px ${FONT}`; g.fillText(d.sym, 0, 2);
  g.font = `600 7px ${FONT}`; g.textAlign = 'left'; g.fillText(d.nr, -s / 2 + 3, -s / 2 + 6);
  g.restore();
}
// These badges distinguish the two game colours, not chemical charges.
function helderSchot(g,x,y,pol) {
  const kl=polCol(pol);
  glow(g,x,y,10,kl,.48);
  g.save();
  g.fillStyle='#fff4eb'; vorm(g,x,y,5.4,pol);
  g.fillStyle=kl; vorm(g,x,y,3.8,pol);
  g.restore();
}
function ion(g, b) {
  if (!b.pol) {
    glow(g,b.x,b.y,retro ? 14 : 11,'#d8ff6a',retro ? .85 : .56);
    if (retro) { g.fillStyle = RC.geel; g.fillRect(b.x - 3, b.y - 3, 6, 6); g.fillStyle = '#000000'; g.fillRect(b.x - 1, b.y - 1, 2, 2); return; }
    g.fillStyle = '#f6ffd0'; g.beginPath(); g.arc(b.x, b.y, 3.8, 0, 7); g.fill(); g.strokeStyle = '#b8e02a'; g.lineWidth = 1.5; g.stroke();
    return;
  }
  if (!retro) { helderSchot(g,b.x,b.y,b.pol); return; }
  const c = polCol(b.pol);
  glow(g, b.x, b.y, 14, b.pol > 0 ? POS : NEG, 0.85);
  if (b.pol > 0) {
    g.fillStyle = c; g.fillRect(b.x - 3, b.y - 3, 6, 6); g.fillStyle = '#fff1e8'; g.fillRect(b.x - 1, b.y - 1, 2, 2); return;
  } else {
    g.fillStyle = c; g.fillRect(b.x - 1, b.y - 4, 2, 8); g.fillRect(b.x - 4, b.y - 1, 8, 2); g.fillRect(b.x - 2, b.y - 2, 4, 4); return;
  }
}

/* ---------- toestand ---------- */
let kaartPagina = 0, boekPagina = 0, vraag = null, jacht = null;
let scherm = 'titel', T = 0, run = null, P = null, boekKeuze = null, uitslag = null, standKeuze = save.stand;
let bullets = [], ebullets = [], enemies = [], parts = [], items = [], rings = [], coins = [], floats = [], torens = [], boss = null, laser = null;
let shake = 0, flashBom = 0, msg = null;
let hits = [], primary = null, back = null, touchUI = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function totaalSterren() { let n = 0; for (const k in save.sterren) n += save.sterren[k].filter(Boolean).length; return n; }
function atoom() { const a = ATOOM.find(x => x.id === save.atoom); return a && totaalSterren() >= a.sterren ? a : ATOOM[0]; }
function vandaag() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function dagLevel() {
  const datum = vandaag(); let seed = 0; for (const c of datum) seed = seed * 31 + c.charCodeAt(0) | 0;
  const R = rng(seed), pick = a => a[Math.floor(R() * a.length)];
  const pool = ['h2o', 'co2', 'ch4', 'nh3', 'c2h4', 'h3o', 'oh', 'hcl', 'nh4', 'na', 'cl', 'cu', 'zn', 'fe3', 'elek', 'fe2o3', 'o2', 'n2', 'o3', 'cfk', 'z-ca', 'z-so4', 'z-na', 'z-cl'];
  const typen = []; for (let i = 0; i < 6; i++) typen.push(pick(pool));
  const regels = [[0.5, 'tekst', { t: 'Uitdaging van de dag: iedereen speelt vandaag hetzelfde level.', d: 3 }]];
  const pads = ['recht', 'golf', 'stop', 'duik'];
  for (let t = 2; t < 62; t += 2.2 + R() * 1.6) {
    const k = R(), ty = pick(typen), l = pick(['wissel', 'toeval', '+', '-']);
    if (k < 0.3) regels.push([t, 'rij', { type: ty, n: 4 + Math.floor(R() * 4), pad: pick(pads), lading: l, gat: 0.2 + R() * 0.2 }]);
    else if (k < 0.45) regels.push([t, 'v', { type: ty, n: 5 + 2 * Math.floor(R() * 2), x: 180, lading: l }]);
    else if (k < 0.6) regels.push([t, 'zwaai', { type: ty, n: 8, kant: R() < 0.5 ? 'L' : 'R', y: 110 + R() * 120, lading: l, gat: 0.15 }]);
    else if (k < 0.72) regels.push([t, 'onder', { type: ty, n: 5, lading: l, gat: 0.3 }]);
    else if (k < 0.82) regels.push([t, 'geschut', { kant: R() < 0.5 ? 'L' : 'R', lading: R() < 0.5 ? '+' : '-' }]);
    else regels.push([t, 'willekeurig', { type: typen, n: 10, pad: pick(pads), lading: 'toeval', gat: 0.25 }]);
    if (R() < 0.12) regels.push([t + 0.5, 'tegel', { soort: pick(['na', 'cl', 'fe', 'he', 'u']), x: 60 + R() * 240 }]);
  }
  const wereld = 1 + Math.floor(R() * 4);
  return { id: 'dag', dag: true, datum, wereld, naam: 'Uitdaging ' + datum.split('-').reverse().join('-'), duur: 64, tint: [0, 1, 4, 5][wereld - 1], ster4: { tekst: '', test: () => false }, regels };
}
function xpNiveau(w) { const x = save.xp[w] || 0; let n = 0; XP_GRENS.forEach(gr => { if (x >= gr) n++; }); return n; }

function startLevel(i) {
  const L = i === -1 ? dagLevel() : LEVEL[i];
  const R = rng(i === -1 ? 4242 : 1000 + i * 77);
  const A = atoom();
  const stand = STAND[save.stand];
  run = { i, L, t: 0, q: [], stand, R, eind: null, dood: null, baasStart: 0,
          s: { gespawnd: 0, gedood: 0, geraakt: 0, gevangen: 0, maxCombo: 0, neutraal: 0, munten: 0, bommen: 0, baasTijd: 0, score: 0, typen: {} }, A, herkansing: false,
          combo: 0, comboT: 0, lastPol: 0, lastKillT: -9, wacht: [], drukT: 4, pool: [] };
  // Decoratief en onafhankelijk van de level-RNG; niet in de daguitdaging.
  run.olifant = i >= 0 && !retro && !reduce && Boolean(window.SpeelhalOlifant) && Math.random() < 0.16;
  P = { x: W / 2, y: H - 100, pol: 1, lives: Math.max(1, 3 + up('schil') + A.leven), bombs: 2 + up('bom') + A.bom, wapen: 'na', lvl: 1 + up('start'),
        cd: 0, mcd: 0, inv: 2, shield: 0, roll: 0, rollCd: 0, dx: 0, dy: -1, sup: 0, laserFlash: 0 };
  bullets = []; ebullets = []; enemies = []; parts = []; items = []; rings = []; coins = []; floats = []; torens = []; boss = null; laser = null;
  shake = 0; flashBom = 0; msg = null;
  // regels uitpakken tot een tijdlijn
  L.regels.forEach(([t, pat, o]) => expand(t, pat, o, R));
  const pool = new Set(); L.regels.forEach(([, , o]) => { if (o && o.type) [].concat(o.type).forEach(x => pool.add(x)); }); run.pool = [...pool];
  run.q.sort((a, b) => a.t - b.t);
  scherm = 'spel'; sfx.klik();
}
function ladingVan(type, l, i, R) {
  const vast = ENEMY[type].pol;
  if (vast) return vast;
  if (l === '+') return 1;
  if (l === '-') return -1;
  if (l === 'wissel') return i % 2 ? -1 : 1;
  return R() < 0.5 ? 1 : -1;
}
function expand(t, pat, o, R) {
  const q = run.q, add = (tt, f) => q.push({ t: tt, f });
  aankondig(t, pat, o);
  const typ = i => Array.isArray(o.type) ? o.type[Math.floor(R() * o.type.length)] : o.type;
  if (pat === 'tekst') add(t, () => { msg = { text: o.t, t: o.d || 3 }; });
  else if (pat === 'tegel') add(t, () => items.push({ soort: o.soort, x: o.x, y: -20, t: 0 }));
  else if (pat === 'baas') add(t, () => spawnBoss(o.soort));
  else if (pat === 'rij') {
    const x0 = o.x0 == null ? 40 : o.x0, x1 = o.x1 == null ? W - 40 : o.x1;
    for (let i = 0; i < o.n; i++) { const ty = typ(i), x = o.n === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (o.n - 1), p = ladingVan(ty, o.lading, i, R);
      add(t + i * (o.gat || 0.3), () => spawn(ty, x, -30, o.pad, p)); }
  } else if (pat === 'kolom') {
    for (let i = 0; i < o.n; i++) { const ty = typ(i), p = ladingVan(ty, o.lading, i, R); add(t + i * (o.gat || 0.4), () => spawn(ty, o.x, -30, o.pad, p)); }
  } else if (pat === 'v') {
    const mid = (o.n - 1) / 2;
    for (let i = 0; i < o.n; i++) { const ty = typ(i), p = ladingVan(ty, o.lading, i, R), dx = (i - mid) * 38;
      add(t + Math.abs(i - mid) * 0.18, () => spawn(ty, o.x + dx, -30, 'recht', p)); }
  } else if (pat === 'zwaai') {
    for (let i = 0; i < o.n; i++) { const ty = typ(i), p = ladingVan(ty, o.lading, i, R);
      add(t + i * (o.gat || 0.3), () => { const e = spawn(ty, o.kant === 'L' ? -30 : W + 30, o.y, o.kant === 'L' ? 'zwaaiL' : 'zwaaiR', p); e.y0 = o.y; }); }
  } else if (pat === 'onder') {
    const x0 = o.x0 == null ? 50 : o.x0, x1 = o.x1 == null ? W - 50 : o.x1;
    for (let i = 0; i < o.n; i++) { const ty = typ(i), p = ladingVan(ty, o.lading, i, R), x = o.n === 1 ? W / 2 : x0 + (x1 - x0) * i / (o.n - 1);
      add(t + i * (o.gat || 0.35), () => waarschuw(0.9, 'onder', x, () => spawn(ty, x, H + 30, 'omhoog', p))); }
  } else if (pat === 'geschut') {
    add(t, () => { const p = o.lading === '-' ? -1 : 1; torens.push({ kant: o.kant, x: o.kant === 'L' ? 20 : W - 20, y: -30, hp: 10, max: 10, pol: p, cd: 1.5, ang: Math.PI / 2, flash: 0, t: 0 }); run.s.gespawnd++; });
  } else if (pat === 'willekeurig') {
    for (let i = 0; i < o.n; i++) { const ty = typ(i), p = ladingVan(ty, o.lading, i, R), x = 30 + R() * (W - 60);
      add(t + i * (o.gat || 0.4), () => spawn(ty, x, -30, o.pad || 'recht', p)); }
  }
}
/* Aankondiging: een seconde voor een golf zie je wat er komt en waar. Daarna: ontwijken en raken. */
function aankondig(t, pat, o) {
  if (!['rij', 'kolom', 'v', 'zwaai', 'willekeurig'].includes(pat) || !o || !o.type) return;
  const typen = [].concat(o.type), naam = typen.map(ty => { const b = BOEK.find(x => x.id === ((ENEMY[ty] && ENEMY[ty].boek) || ty)); return b ? b.formule : ty; }).filter((v, i, a) => a.indexOf(v) === i).join(' / ');
  run.q.push({ t: Math.max(0, t - 1.1), f: () => {
    if (run.t - (run.laatsteAank || -9) < 2.5) return;
    run.laatsteAank = run.t; run.golfNr = (run.golfNr || 0) + 1;
    run.aank = { tekst: 'GOLF ' + run.golfNr + ' · ' + naam + ' ×' + o.n, t: 1.8 };
    const leeg = () => {};
    if (pat === 'rij') { const x0 = o.x0 == null ? 40 : o.x0, x1 = o.x1 == null ? W - 40 : o.x1; for (let i = 0; i < o.n; i++) waarschuw(1.1, 'boven', o.n === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (o.n - 1), leeg); }
    else if (pat === 'kolom' || pat === 'v') waarschuw(1.1, 'boven', o.x, leeg);
    else if (pat === 'zwaai') waarschuw(1.1, o.kant, o.y, leeg);
  } });
}
function waarschuw(tijd, kant, x, f, pol) { run.wacht.push({ t: run.t + tijd, kant, x, f, pol: pol || 0 }); }
function terugkeer(e) {
  e.terug = (e.terug || 0) + 1;
  const R = Math.random(), x = 40 + Math.random() * (W - 80);
  const kant = R < 0.45 ? 'boven' : R < 0.75 ? 'onder' : (Math.random() < 0.5 ? 'L' : 'R');
  waarschuw(0.9 + Math.random() * 0.8, kant, kant === 'L' || kant === 'R' ? 120 + Math.random() * 200 : x, () => {
    e.t = 0; e.vx = 0; e.vy = 0; e.hp = Math.max(e.hp, 1);
    if (kant === 'boven') { e.x = e.x0 = x; e.y = -30; e.pad = Math.random() < 0.5 ? 'recht' : 'golf'; }
    else if (kant === 'onder') { e.x = e.x0 = x; e.y = H + 30; e.pad = 'omhoog'; }
    else { e.x = kant === 'L' ? -30 : W + 30; e.y0 = e.y = 120 + Math.random() * 200; e.pad = kant === 'L' ? 'zwaaiL' : 'zwaaiR'; }
    enemies.push(e);
  }, e.pol);
}
function druk(dt) {
  const r = run, st = r.stand;
  if (!st.druk || boss || r.t > r.L.duur - 4 || r.t < 3 || !r.pool.length) return;
  r.drukT -= dt;
  if (r.drukT > 0) return;
  r.drukT = st.druk * (0.7 + Math.random() * 0.6);
  const ty = r.pool[Math.floor(Math.random() * r.pool.length)], n = 2 + Math.floor(Math.random() * 3), keuze = Math.random();
  for (let i = 0; i < n; i++) {
    const p = ladingVan(ty, 'toeval', i, Math.random);
    if (keuze < 0.5) { const x = 40 + Math.random() * (W - 80); spawn(ty, x, -30 - i * 40, Math.random() < 0.5 ? 'recht' : 'golf', p); }
    else if (keuze < 0.75) { const k = Math.random() < 0.5 ? 'L' : 'R', y = 100 + Math.random() * 140; waarschuw(0.6 + i * 0.25, k, y, () => { const e = spawn(ty, k === 'L' ? -30 : W + 30, y, k === 'L' ? 'zwaaiL' : 'zwaaiR', p); e.y0 = y; }, p); }
    else { const x = 50 + Math.random() * (W - 100); waarschuw(0.9 + i * 0.3, 'onder', x, () => spawn(ty, x, H + 30, 'omhoog', p), p); }
  }
}
function spawn(type, x, y, pad, pol, frag) {
  const d = ENEMY[type];
  const e = { type, d, x, y, x0: x, pad, pol: pol || 0, hp: d.hp, max: d.hp, r: d.r, t: 0, ang: Math.random() * 6,
              spin: (Math.random() - 0.5) * 3, flash: 0, cd: 0.8 + Math.random() * 1.2, vx: 0, vy: 0, stopY: 110 + Math.random() * 110, frag: !!d.frag || !!frag };
  if (!e.frag) run.s.gespawnd++;
  enemies.push(e);
  return e;
}
function spawnBoss(soort) {
  const b = BOSS[soort];
  const hpMul = [0.75, 1, 1.25][save.stand];
  boss = { soort, def: b, x: W / 2, y: -90, hp: b.hp * hpMul, max: b.hp * hpMul, t: 0, ang: 0, flash: 0, cdA: 2, cdB: 1.2, cdC: 3, dood: false, polRing: 1, rot: 0, doelRot: 0, flipT: 5, herstelT: 6 };
  if (soort === 'dna') { boss.paren = Array.from({ length: 12 }, (_, i) => ({ i, hp: 26 * hpMul, max: 26 * hpMul, x: 0, y1: 0, y2: 0, flash: 0, cd: 1 + Math.random() * 2, at: i % 3 !== 1 })); boss.hp = boss.max = boss.paren.reduce((a, p) => a + p.hp, 0); }
  if (soort === 'spoel') { boss.aan = false; boss.schakelT = 3; }
  if (soort === 'kern') { boss.fase = 0; boss.naam = 'Uranium-238'; boss.deeltjes = Array.from({ length: 46 }, (_, i) => ({ a: i * 2.39996, r: Math.sqrt(i / 46) * 40, p: i % 2 })); }
  if (soort === 'zwartgat') { boss.straalT = 5; boss.straal = 0; }
  if (soort === 'kristal') { boss.cellen = []; for (let rij = 0; rij < 5; rij++) for (let k = 0; k < 7; k++) boss.cellen.push({ rij, k, na: (rij + k) % 2 === 0, hp: 5 * hpMul, x: 0, y: 0, flash: 0, cd: 1 + Math.random() * 3 }); boss.hp = boss.max = boss.cellen.reduce((a, c) => a + c.hp, 0); boss.losT = 3; }
  if (soort === 'ozon') boss.schild = Array.from({ length: 12 }, (_, i) => ({ i, hp: 6 * hpMul, max: 6 * hpMul, x: 0, y: 0, flash: 0, cd: 1 + Math.random() * 2 }));
}

/* ---------- invoer ---------- */
const keys = {};
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  const inKnop = knoppenEl && knoppenEl.contains(document.activeElement);
  if (scherm !== 'spel' && ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k) && knoppenEl && knoppenEl.children.length) {
    e.preventDefault();
    const lijst = [...knoppenEl.children], i = lijst.indexOf(document.activeElement);
    const stap = k === 'arrowup' || k === 'arrowleft' ? -1 : 1;
    lijst[(i + stap + lijst.length) % lijst.length].focus({ preventScroll: true });
    return;
  }
  if (inKnop && (k === 'enter' || k === ' ')) return;   // de knop zelf handelt dit af
  if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
  if (keys[k]) return; keys[k] = true;
  if (k === 'r' && scherm !== 'spel') { retro = !retro; save.retro = retro; bewaar(); }
  if (k === 'm') { save.stil = !save.stil; bewaar(); }
  if (scherm === 'jacht' && jacht && jacht.fase === 'vraag') {
    const n = parseInt(k, 10);
    if (n >= 1 && n <= jacht.doelen.length) { kiesJacht(jacht.doelen[n - 1]); return; }
  }
  if (scherm === 'spel') {
    if (k === ' ' || k === 'j') wisselLading();
    if (k === 'q' || k === 'k' || k === 'b') bom();
    if (k === 'e' || k === 'l') stoot();
    if (k === 'shift') rol();
    if (k === 'p' || k === 'escape') scherm = 'pauze';
  } else if (scherm === 'vraag') {
    const n = parseInt(k, 10);
    if (vraag && vraag.keuze == null && n >= 1 && n <= vraag.volg.length) kies(vraag.volg[n - 1]);
    else if ((k === 'enter' || k === ' ') && primary) primary();
  } else if (scherm === 'pauze') {
    if (k === 'p' || k === 'escape' || k === 'enter' || k === ' ') scherm = 'spel';
  } else {
    if ((k === 'enter' || k === ' ') && primary) { sfx.klik(); primary(); }
    if ((k === 'escape' || k === 'backspace') && back) { sfx.klik(); back(); }
  }
});
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; if (scherm === 'spel') scherm = 'pauze'; });
document.addEventListener('visibilitychange', () => { if (document.hidden && scherm === 'spel') scherm = 'pauze'; });

let drag = null, lastTap = 0;
function toGame(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
cv.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch') touchUI = true;
  cv.focus();
  const p = toGame(e);
  for (let i = hits.length - 1; i >= 0; i--) {
    const h = hits[i];
    if (h.fn && p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) { if (!h.stil) sfx.klik(); h.fn(); e.preventDefault(); return; }
  }
  if (scherm !== 'spel') return;
  const now = performance.now();
  if (now - lastTap < 280) rol();
  lastTap = now;
  drag = { id: e.pointerId, x: p.x, y: p.y };
  try { cv.setPointerCapture(e.pointerId); } catch (er) {}
});
cv.addEventListener('pointermove', e => {
  if (!drag || drag.id !== e.pointerId || scherm !== 'spel') return;
  const p = toGame(e);
  const dx = (p.x - drag.x) * 1.4, dy = (p.y - drag.y) * 1.4;
  P.x += dx; P.y += dy;
  if (Math.hypot(dx, dy) > 0.5) { const l = Math.hypot(dx, dy); P.dx = dx / l; P.dy = dy / l; }
  drag.x = p.x; drag.y = p.y;
});
const endDrag = e => { if (drag && drag.id === e.pointerId) drag = null; };
cv.addEventListener('pointerup', endDrag);
cv.addEventListener('pointercancel', endDrag);

/* ---------- acties ---------- */
function wisselLading() { P.pol = -P.pol; sfx.wissel(); rings.push({ x: P.x, y: P.y, t: 0, max: 30, c: P.pol > 0 ? POS : NEG }); }
function bom() {
  if (P.bombs <= 0 || run.dood || T - (P.bomT || -9) < 1) return;
  P.bomT = T;
  P.bombs--; run.s.bommen++; flashBom = 0.7; shake = 0.5; P.inv = Math.max(P.inv, 1.4); sfx.bom();
  ebullets.forEach(b => { run.s.score += 10; burst(b.x, b.y, ['#fff3c4'], 1, 60); });
  ebullets = [];
  enemies.forEach(e => damage(e, 12, null));
  torens.forEach(tw => damageToren(tw, 6, null));
  if (boss && !boss.dood && boss.y > 0) { if (boss.soort === 'dna') boss.paren.filter(pa => pa.hp > 0).forEach(pa => dnaRaak(pa, 3)); else damageBoss(20, null); }
  rings.push({ x: P.x, y: P.y, t: 0, max: 400, c: '#c6ff4f' });
}
function stoot() {
  if (P.sup < 100 || run.dood) return;
  P.sup = 0; sfx.stoot();
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    bullets.push({ x: P.x, y: P.y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, dmg: 3, w: null, zoek: true, life: 2.2, stoot: true });
  }
  rings.push({ x: P.x, y: P.y, t: 0, max: 90, c: P.pol > 0 ? POS : NEG });
}
function rol() {
  if (P.rollCd > 0 || run.dood) return;
  P.roll = 0.42; P.rollCd = [2.5, 1.9, 1.4][up('rol')];
  beep(500, 200, 0.15, 0.04, 'triangle');
}

/* ---------- deeltjes ---------- */
function burst(x, y, cols, n, spd) {
  if (reduce) n = Math.ceil(n / 3);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 7, v = (0.3 + Math.random()) * spd;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.4 + Math.random() * 0.5, t: 0, c: cols[i % cols.length], s: 1.5 + Math.random() * 2.5 });
  }
}
function explode(x, y, molId, big, kleuren) {
  const cols = (kleuren || (MOL[molId] ? MOL[molId].atoms.map(a => EL[a.el].c) : ['#ffffff'])).concat(['#ffd27a', '#ffffff']);
  burst(x, y, cols, big ? 90 : 22, big ? 260 : 170);
  rings.push({ x, y, t: 0, max: big ? 130 : 36 });
  if (big) { shake = 0.6; sfx.big(); } else sfx.boom();
}
function float(x, y, text, col) { floats.push({ x, y, text, col: col || '#ffffff', t: 0 }); }

/* ---------- flitsen: hoogstens 3 keer per seconde (WCAG 2.3.1) ---------- */
function flits(o) { if (T - (o.flitsT == null ? -9 : o.flitsT) >= 0.34) { o.flash = 0.06; o.flitsT = T; } }

/* ---------- schade ---------- */
function mult() { return 1 + Math.min(40, run.combo) * 0.05; }
function damage(e, amt, w) {
  if (e.hp <= 0) return;
  let a = amt;
  if (w) a *= 1 + 0.06 * xpNiveau(w);
  if (e.pol && P && e.pol === -P.pol) a *= 2;        // tegengestelde lading: dubbele schade
  if (w) save.xp[w] = (save.xp[w] || 0) + Math.min(a, e.hp);
  e.hp -= a; flits(e);
  if (e.hp <= 0) kill(e); else sfx.hit();
}
function kill(e) {
  const s = run.s, st = run.stand;
  const pts = Math.round(e.d.pts * mult() * st.score);
  s.score += pts;
  if (!e.frag) {
    s.gedood++; s.typen[e.type] = (s.typen[e.type] || 0) + 1;
    run.combo++; run.comboT = 2.2; s.maxCombo = Math.max(s.maxCombo, run.combo);
    if ([5, 10, 20, 30, 40].includes(run.combo)) { const kb = Math.round(run.combo * 40 * st.score); s.score += kb; float(e.x, e.y - 30, 'KETEN ×' + run.combo + '! +' + kb, '#ffd84a'); rings.push({ x: P.x, y: P.y, t: 0, max: 40, c: '#ffd84a' }); sfx.ster(); }
    const b = BOEK.find(x => x.id === (e.d.boek || e.type));
    if (b && !save.boek[b.id]) { save.boek[b.id] = 1; float(e.x, e.y - 26, 'Nieuw in je molecuulboek!', '#9dffb0'); }
    float(e.x, e.y, '+' + pts + ' ' + (b ? b.formule : ''), '#ffffff');
    if (e.d.ion) zoutCheck(e);
    else if (e.pol && e.pol === -run.lastPol && run.t - run.lastKillT < 1.3) {
      s.neutraal++; const bonus = Math.round(150 * st.score); s.score += bonus;
      float(e.x, e.y - 14, 'Kleurduo! +' + bonus, '#9dffb0'); rings.push({ x: e.x, y: e.y, t: 0, max: 50, c: '#9dffb0' });
    }
    if (e.pol) { run.lastPol = e.pol; run.lastKillT = run.t; }
    const n = Math.ceil(e.d.pts / 60);
    for (let i = 0; i < n; i++) coins.push({ x: e.x + (Math.random() - 0.5) * 16, y: e.y + (Math.random() - 0.5) * 16, vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 60, t: 0 });
    (e.d.split || []).forEach((f, i, arr) => {
      const a = -Math.PI / 2 + (i - (arr.length - 1) / 2) * 1.1 + (Math.random() - 0.5) * 0.4;
      const fe = spawn(f, e.x, e.y, 'brok', 0, true); fe.vx = Math.cos(a) * 170; fe.vy = Math.sin(a) * 120;
    });
  } else float(e.x, e.y, '+' + pts, '#c2c3c7');
  explode(e.x, e.y, e.d.mol, false, e.d.kleuren);
}
/* ---------- zouten maken (wereld 9) ---------- */
const SUBS = '₀₁₂₃₄₅₆₇₈₉', sub = n => n === 1 ? '' : String(n).split('').map(c => SUBS[c]).join('');
const ggd = (a, b) => b ? ggd(b, a % b) : a;
function zoutCheck(e) {
  const r = run, s = r.s;
  r.zout = (r.zout || []).filter(z => r.t - z.t < 3);
  r.zout.push({ d: e.d.ion, t: r.t });
  const som = r.zout.reduce((a, z) => a + z.d.l, 0);
  if (som !== 0 || r.zout.length < 2) return;
  const pos = r.zout.filter(z => z.d.l > 0), neg = r.zout.filter(z => z.d.l < 0);
  const kat = [...new Set(pos.map(z => z.d.f))], an = [...new Set(neg.map(z => z.d.f))];
  let naam, formule;
  if (kat.length === 1 && an.length === 1) {
    const g0 = ggd(pos.length, neg.length), np = pos.length / g0, nn = neg.length / g0, A = neg[0].d, K = pos[0].d;
    const samengesteld = !/^[A-Z][a-z]?$/.test(A.f);
    formule = K.f + sub(np) + (nn > 1 && samengesteld ? '(' + A.f + ')' + sub(nn) : A.f + sub(nn));
    naam = K.naam + A.naam;
  } else { formule = 'mengsel'; naam = 'neutraal mengsel'; }
  const n = r.zout.length, zuiver = formule !== 'mengsel', bonus = Math.round((zuiver ? 120 : 40) * n * r.stand.score);
  s.score += bonus; if (zuiver) { s.zouten = (s.zouten || 0) + 1; s.maxZout = Math.max(s.maxZout || 0, n); }
  s.zoutTypen = s.zoutTypen || {}; s.zoutTypen[formule] = 1;
  float(e.x, e.y - 18, zuiver ? `Zout! ${formule} +${bonus}` : `Neutraal +${bonus}`, '#9dffb0');
  if (formule !== 'mengsel') meld(`Zout gemaakt: ${naam}, ${formule}.`);
  rings.push({ x: e.x, y: e.y, t: 0, max: 60, c: '#9dffb0' }); sfx.pick();
  r.zout = [];
}
function damageToren(tw, amt, w) {
  if (tw.hp <= 0) return;
  let a = amt; if (w) a *= 1 + 0.06 * xpNiveau(w);
  if (tw.pol === -P.pol) a *= 2;
  if (w) save.xp[w] = (save.xp[w] || 0) + Math.min(a, tw.hp);
  tw.hp -= a; flits(tw);
  if (tw.hp > 0) { sfx.hit(); return; }
  const pts = Math.round(400 * mult() * run.stand.score);
  run.s.score += pts; run.s.gedood++; run.combo++; run.comboT = 2.2; run.s.maxCombo = Math.max(run.s.maxCombo, run.combo);
  float(tw.x + (tw.kant === 'L' ? 30 : -30), tw.y, '+' + pts + ' geschut', '#ffffff');
  burst(tw.x, tw.y, ['#aab4c4', '#ffd27a', '#ffffff', tw.pol > 0 ? POS : NEG], 30, 180);
  rings.push({ x: tw.x, y: tw.y, t: 0, max: 50 }); sfx.boom();
  for (let i = 0; i < 6; i++) coins.push({ x: tw.x, y: tw.y, vx: (tw.kant === 'L' ? 1 : -1) * (40 + Math.random() * 80), vy: -40 - Math.random() * 60, t: 0 });
}
function damageBoss(amt, w) {
  const b = boss; if (!b || b.dood) return;
  let a = amt; if (w) a *= 1 + 0.06 * xpNiveau(w);
  if (w) save.xp[w] = (save.xp[w] || 0) + a;
  b.hp -= a; flits(b); run.s.score += Math.round(a * 4);
  if (b.hp <= 0) killBoss();
}
function killBoss() {
  const b = boss; b.dood = true;
  run.s.baasTijd = run.t - run.baasStart;
  run.s.score += Math.round(8000 * run.stand.score);
  save.boek[b.soort] = 1;
  if (b.soort === 'kern') msg = { text: 'Na nog vele stappen: stabiel lood-206!', t: 2.5 };
  explode(b.x, b.y, b.def.mol, true, b.def.kleuren);
  for (let i = 0; i < 40; i++) coins.push({ x: b.x + (Math.random() - 0.5) * 80, y: b.y + (Math.random() - 0.5) * 60, vx: (Math.random() - 0.5) * 160, vy: -60 - Math.random() * 100, t: 0 });
  setTimeout(() => { if (boss) explode(boss.x - 30, boss.y + 20, boss.def.mol, true, boss.def.kleuren); }, 250);
  setTimeout(() => { if (boss) { explode(boss.x + 25, boss.y - 15, boss.def.mol, true, boss.def.kleuren); boss = null; } }, 520);
  ebullets = [];
  run.eind = run.t + 3;
}
function hurt() {
  const s = run.s;
  if (P.shield > 0) { P.shield = 0; P.inv = 1; burst(P.x, P.y, ['#4ff0d0', '#ffffff'], 30, 200); sfx.hit(); return; }
  s.geraakt++;
  if (run.stand.autobom && P.bombs > 0) { bom(); return; }
  P.lives--; P.inv = 2.2; P.lvl = Math.max(1, P.lvl - 1); shake = 0.45; sfx.hurt();
  run.combo = 0;
  burst(P.x, P.y, ['#38c6ff', '#ff5a52', '#ffffff'], 40, 220);
  if (P.lives <= 0) {
    const lijst = VRAGEN[run.L.wereld] || [];
    if (!run.herkansing && lijst.length) {
      run.herkansing = true;
      const q = lijst[Math.floor(Math.random() * lijst.length)];
      const volg = q.o.map((_, i) => i).sort(() => Math.random() - 0.5);
      vraag = { q, volg, keuze: null };
      scherm = 'vraag'; return;
    }
    run.dood = run.t + 1.6; explode(P.x, P.y, 'h2o', true);
  }
}

/* ---------- vijandelijk vuur ---------- */
function shoot(x, y, a, v, pol) { const k = run.stand.kogel; ebullets.push({ x, y, vx: Math.cos(a) * v * k, vy: Math.sin(a) * v * k, pol }); }
function aimed(x, y, v, n, sp, pol) { const a0 = Math.atan2(P.y - y, P.x - x); for (let i = 0; i < n; i++) shoot(x, y, a0 + (i - (n - 1) / 2) * sp, v, pol); }
function ring(x, y, n, v, off, pol) { for (let i = 0; i < n; i++) shoot(x, y, i / n * Math.PI * 2 + off, v, typeof pol === 'function' ? pol(i) : pol); }

/* ---------- logica ---------- */
function update(dt) {
  T += dt;
  stepFx(dt);
  if (scherm === 'jacht' && jacht) { jachtStep(dt); coins.forEach(c => { c.t += dt; const a = Math.atan2(P.y - c.y, P.x - c.x); c.vx = Math.cos(a) * 320; c.vy = Math.sin(a) * 320; c.x += c.vx * dt; c.y += c.vy * dt; }); coins = coins.filter(c => Math.hypot(c.x - P.x, c.y - P.y) > 14); return; }
  if (scherm !== 'spel') return;
  const r = run, s = r.s, st = r.stand;
  r.t += dt;
  while (r.q.length && r.q[0].t <= r.t) r.q.shift().f();
  r.wacht = r.wacht.filter(w => { if (r.t >= w.t) { w.f(); return false; } return true; });
  if (r.dood == null && r.eind == null) druk(dt);
  if (msg) { meld(msg.text); msg.t -= dt; if (msg.t <= 0) msg = null; }
  if (run.aank) { if (!msg) meld(run.aank.tekst); run.aank.t -= dt; if (run.aank.t <= 0) run.aank = null; }
  shake = Math.max(0, shake - dt); flashBom = Math.max(0, flashBom - dt);
  if (r.comboT > 0) { r.comboT -= dt; if (r.comboT <= 0) r.combo = 0; }

  if (r.dood != null) { if (r.t >= r.dood) einde(false); stepWorld(dt, true); return; }

  // speler bewegen
  let mx = 0, my = 0;
  if (keys['arrowleft'] || keys['a']) mx -= 1;
  if (keys['arrowright'] || keys['d']) mx += 1;
  if (keys['arrowup'] || keys['w']) my -= 1;
  if (keys['arrowdown'] || keys['s']) my += 1;
  if (mx || my) { const l = Math.hypot(mx, my), sp = 270 * r.A.snel; P.x += mx / l * sp * dt; P.y += my / l * sp * dt; P.dx = mx / l; P.dy = my / l; }
  if (P.roll > 0) { P.roll -= dt; P.x += P.dx * 260 * dt; P.y += P.dy * 260 * dt; }
  P.x = Math.max(14, Math.min(W - 14, P.x)); P.y = Math.max(70, Math.min(H - 24, P.y));
  P.inv = Math.max(0, P.inv - dt); P.shield = Math.max(0, P.shield - dt); P.rollCd = Math.max(0, P.rollCd - dt);

  // schieten
  P.cd -= dt * r.A.vuur; P.mcd -= dt * r.A.vuur;
  const L = P.lvl, SD = r.A.schade;
  if (P.wapen === 'na') {
    if (P.cd <= 0) {
      P.cd = 0.1;
      const sp = [[0], [-7, 7], [-13, 0, 13], [-18, -6, 6, 18]][L - 1];
      sp.forEach(o => { const a = (-90 + o) * deg; bullets.push({ x: P.x + o * 0.4, y: P.y - 16, vx: Math.cos(a) * 580, vy: Math.sin(a) * 580, dmg: SD, w: 'na' }); });
    }
    laser = null;
  } else if (P.wapen === 'fe') {
    if (P.cd <= 0) { P.cd = 0.13; bullets.push({ x: P.x, y: P.y - 16, vx: 0, vy: -580, dmg: SD, w: 'fe' }); }
    if (P.mcd <= 0) {
      P.mcd = 0.55;
      for (let i = 0; i < L; i++) { const side = i % 2 ? 1 : -1, a = (-90 + side * (25 + i * 12)) * deg;
        bullets.push({ x: P.x + side * 10, y: P.y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, dmg: 2.5 * SD, w: 'fe', zoek: true, life: 2.4 }); }
    }
    laser = null;
  } else if (P.wapen === 'cl') {
    const bw = 4 + L * 3, dps = (9 + L * 5) * SD;
    laser = { x: P.x, y: P.y - 16, w: bw, top: -10 };
    enemies.forEach(e => { if (e.hp > 0 && e.y < P.y && Math.abs(e.x - P.x) < e.r * 0.7 + bw / 2) damage(e, dps * dt, 'cl'); });
    torens.forEach(tw => { if (tw.hp > 0 && tw.y < P.y && Math.abs(tw.x - P.x) < 14 + bw / 2) damageToren(tw, dps * dt, 'cl'); });
    if (boss && !boss.dood && boss.y > 0 && boss.y < P.y) bossLaser(dps * dt, bw);
  }

  // kogels van de speler
  bullets.forEach(b => {
    if (b.zoek) {
      b.life -= dt;
      const tgt = nearest(b.x, b.y);
      if (tgt) {
        const want = Math.atan2(tgt.y - b.y, tgt.x - b.x), cur = Math.atan2(b.vy, b.vx);
        let d = want - cur; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
        const na = cur + Math.max(-6 * dt, Math.min(6 * dt, d)), v = Math.min(520, Math.hypot(b.vx, b.vy) + 400 * dt);
        b.vx = Math.cos(na) * v; b.vy = Math.sin(na) * v;
      }
    }
    b.x += b.vx * dt; b.y += b.vy * dt;
  });
  bullets = bullets.filter(b => b.y > -30 && b.y < H + 30 && b.x > -30 && b.x < W + 30 && (!b.zoek || b.life > 0));

  // treffers
  bullets = bullets.filter(b => {
    for (const e of enemies) if (e.hp > 0 && Math.hypot(b.x - e.x, b.y - e.y) < e.r + 3) { damage(e, b.dmg, b.w); return false; }
    for (const tw of torens) if (tw.hp > 0 && Math.hypot(b.x - tw.x, b.y - tw.y) < 16) { damageToren(tw, b.dmg, b.w); return false; }
    if (boss && !boss.dood && boss.y > 0 && bossRaak(b)) return false;
    return true;
  });

  stepWorld(dt, false);

  // ionen: zelfde lading vangen, andere lading raakt de kern
  const vul = 3.2 * (1 + 0.3 * up('super'));
  ebullets = ebullets.filter(b => {
    const d = Math.hypot(b.x - P.x, b.y - P.y);
    if (b.pol === P.pol && d < 17) { s.gevangen++; P.sup = Math.min(100, P.sup + vul); r.s.score += 5; sfx.absorb(); if (!reduce) burst(b.x, b.y, [polCol(b.pol)], 2, 50); return false; }
    if (b.pol !== P.pol && d < 6.5 && P.inv <= 0 && P.roll <= 0) { hurt(); return false; }
    return true;
  });
  if (P.inv <= 0 && P.roll <= 0) {
    enemies.forEach(e => { if (e.hp > 0 && !e.frag && Math.hypot(e.x - P.x, e.y - P.y) < e.r * 0.7 + 3.5) { e.hp = 0; kill(e); hurt(); } });
    if (boss && !boss.dood && bossLijf()) hurt();
  }

  // tegels
  items = items.filter(it => {
    if (Math.hypot(it.x - P.x, it.y - P.y) < 26) {
      sfx.pick(); const d = TEGEL[it.soort];
      if (WAPEN[it.soort]) { if (P.wapen === it.soort) P.lvl = Math.min(4, P.lvl + 1); else P.wapen = it.soort; }
      else if (it.soort === 'he') P.shield = 8;
      else if (it.soort === 'u') P.bombs = Math.min(6, P.bombs + 1);
      msg = { text: d.tekst, t: 1.8 }; s.score += 300;
      return false;
    }
    return it.y < H + 30;
  });

  // elektronen (munten)
  const mag = [44, 75, 115, 170][up('magneet')] * r.A.magneet;
  coins = coins.filter(c => {
    const d = Math.hypot(c.x - P.x, c.y - P.y);
    if (d < 14) { s.munten++; sfx.coin(); return false; }
    if (d < mag || c.t > 6) { const a = Math.atan2(P.y - c.y, P.x - c.x), v = 300 + (mag - d) * 4; c.vx = Math.cos(a) * v; c.vy = Math.sin(a) * v; }
    return c.y < H + 20;
  });

  // einde van het level
  if (r.eind == null && !r.L.baas && !r.q.length && r.t > r.L.duur && !enemies.some(e => !e.frag) && !r.wacht.length && !torens.length) r.eind = r.t + 1.5;
  if (r.eind != null && r.t >= r.eind) einde(true);
}
function nearest(x, y) {
  let best = null, bd = 1e9;
  enemies.forEach(e => { if (e.hp > 0 && e.y > 0) { const d = Math.hypot(e.x - x, e.y - y); if (d < bd) { bd = d; best = e; } } });
  torens.forEach(tw => { if (tw.hp > 0 && tw.y > 0) { const d = Math.hypot(tw.x - x, tw.y - y); if (d < bd) { bd = d; best = tw; } } });
  if (boss && !boss.dood && boss.y > 0) { const d = Math.hypot(boss.x - x, boss.y - y) - 40; if (d < bd) best = boss; }
  return best;
}
function stepWorld(dt, frozenPlayer) {
  const r = run, st = r.stand;
  enemies.forEach(e => {
    e.t += dt; e.ang += e.spin * dt; e.flash = Math.max(0, e.flash - dt);
    const v = e.d.spd;
    switch (e.pad) {
      case 'golf': e.y += v * dt; e.x = e.x0 + Math.sin(e.t * 2.4) * 55; break;
      case 'stop': e.y += (e.y < e.stopY ? v * 1.8 : e.t > 7 ? v * 1.4 : 0) * dt; break;
      case 'duik':
        if (e.t < 0.7) e.y += v * 0.6 * dt;
        else { if (e.vx === 0 && e.vy === 0) { const a = Math.atan2(P.y - e.y, P.x - e.x); e.vx = Math.cos(a) * v * 1.5; e.vy = Math.sin(a) * v * 1.5; } e.x += e.vx * dt; e.y += e.vy * dt; }
        break;
      case 'zwaaiL': case 'zwaaiR': {
        const dir = e.pad === 'zwaaiL' ? 1 : -1;
        e.x += dir * v * 1.5 * dt;
        const k = (e.pad === 'zwaaiL' ? e.x : W - e.x) / W;
        e.y = e.y0 + Math.sin(k * Math.PI) * 90 + k * 40;
        break;
      }
      case 'omhoog': e.y -= v * 0.8 * dt; e.x = e.x0 + Math.sin(e.t * 2) * 30; break;
      case 'brok': e.x += e.vx * dt; e.y += e.vy * dt; e.vx *= 0.97; e.vy = e.vy * 0.97 + 60 * dt; break;
      default: e.y += v * dt;
    }
    if (e.d.vuur && !frozenPlayer && e.y > 30 && e.y < H * 0.72 && e.x > 0 && e.x < W) {
      e.cd -= dt * st.vuur;
      if (e.cd <= 0) {
        const [pat, cd, n, sp] = e.d.vuur;
        e.cd = cd * (0.8 + Math.random() * 0.4);
        if (pat === 'mik') aimed(e.x, e.y + 8, 165, n, sp, e.pol || 1);
        else if (pat === 'ring') ring(e.x, e.y, n, 110, e.t, e.pol || (i => i % 2 ? 1 : -1));
        else shoot(e.x, e.y + 8, Math.PI / 2, 150, e.pol || 1);
      }
    }
  });
  enemies.forEach(e => {
    if (e.d.verval && e.hp > 0 && e.t > e.d.verval && !frozenPlayer) {
      e.hp = 0; r.s.verval = (r.s.verval || 0) + 1;
      explode(e.x, e.y, null, false, e.d.kleuren); float(e.x, e.y, 'Vervallen!', '#c6ff4f');
      const a = spawn('alfa', e.x, e.y, 'recht', 1, true); a.frag = true;
      for (let k = 0; k < 2; k++) { const b = spawn('beta', e.x, e.y, 'brok', -1, true); b.frag = true; b.vx = (k ? 1 : -1) * 160; b.vy = 120; }
      ring(e.x, e.y, 8, 100, 0, 0);
    }
  });
  enemies = enemies.filter(e => {
    if (e.hp <= 0) return false;
    const binnen = e.y < H + 50 && e.y > -80 && e.x > -70 && e.x < W + 70;
    if (binnen) return true;
    if (!e.frag && !frozenPlayer && r.dood == null && r.eind == null && (e.terug || 0) < st.terug && !(boss && boss.dood)) terugkeer(e);
    return false;
  });
  torens.forEach(tw => {
    tw.t += dt; tw.y += 42 * dt; tw.flash = Math.max(0, tw.flash - dt);
    if (P) { const want = Math.atan2(P.y - tw.y, P.x - tw.x); let d = want - tw.ang; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; tw.ang += Math.max(-2.5 * dt, Math.min(2.5 * dt, d)); }
    if (!frozenPlayer && tw.y > 40 && tw.y < H * 0.8) {
      tw.cd -= dt * st.vuur;
      if (tw.cd <= 0) { tw.cd = 1.7; for (let k = 0; k < 3; k++) setTimeout(() => { if (tw.hp > 0 && run && scherm === 'spel') shoot(tw.x + Math.cos(tw.ang) * 18, tw.y + Math.sin(tw.ang) * 18, tw.ang, 190, tw.pol); }, k * 110); }
    }
  });
  torens = torens.filter(tw => tw.hp > 0 && tw.y < H + 40);

  if (boss && !boss.dood) bossStep(dt, frozenPlayer);

  ebullets.forEach(b => { if (b.draai) { const c = Math.cos(b.draai * dt), sn = Math.sin(b.draai * dt), vx = b.vx * c - b.vy * sn; b.vy = b.vx * sn + b.vy * c; b.vx = vx; } b.x += b.vx * dt; b.y += b.vy * dt; });
  ebullets = ebullets.filter(b => b.y < H + 20 && b.y > -30 && b.x > -20 && b.x < W + 20);
  items.forEach(it => { it.t += dt; it.y += 70 * dt; });
  coins.forEach(c => { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vx *= 0.95; c.vy = c.vy * 0.95 + 70 * dt; });
}
function dnaRaak(pa, dmg) {
  const a = Math.min(pa.hp, dmg); pa.hp -= dmg; flits(pa); boss.hp -= a; run.s.score += Math.round(a * 4);
  if (pa.hp <= 0) { burst(pa.x, (pa.y1 + pa.y2) / 2, ['#ff5a52', '#4a7cf0', '#7ddc5a', '#f2c12e'], 16, 150); sfx.boom(); float(pa.x, pa.y1, pa.at ? 'A–T' : 'C–G', '#ffffff'); }
  else sfx.hit();
  if (boss.paren.every(q => q.hp <= 0)) { boss.hp = 0; killBoss(); }
}
function kristalRaak(c, dmg) {
  const a = Math.min(c.hp, dmg); c.hp -= dmg; flits(c); boss.hp -= a; run.s.score += Math.round(a * 4);
  if (c.hp <= 0) { const e = { x: c.x, y: c.y, d: ENEMY[c.na ? 'z-na' : 'z-cl'] }; burst(c.x, c.y, [e.d.ion.kleur, '#ffffff'], 12, 140); sfx.boom(); zoutCheck(e); }
  else sfx.hit();
  if (boss.cellen.every(q => q.hp <= 0)) { boss.hp = 0; killBoss(); }
}
function bossRaak(b) {
  const B = boss;
  if (B.soort === 'kristal') {
    for (const c of B.cellen) if (c.hp > 0 && Math.hypot(b.x - c.x, b.y - c.y) < 12) { kristalRaak(c, b.dmg); return true; }
    return false;
  }
  if (B.soort === 'dna') {
    for (const pa of B.paren) if (pa.hp > 0 && Math.abs(b.x - pa.x) < 9 && b.y > Math.min(pa.y1, pa.y2) - 7 && b.y < Math.max(pa.y1, pa.y2) + 7) { dnaRaak(pa, b.dmg); return true; }
    return false;
  }
  if (B.soort === 'spoel') {
    if (Math.abs(b.x - B.x) < 80 && Math.abs(b.y - B.y) < 24) { damageBoss(b.dmg, b.w); burst(b.x, b.y, ['#ffffff', '#ffb84a'], 2, 80); return true; }
    return false;
  }
  if (B.soort === 'ozon') {
    for (const sh of B.schild) if (sh.hp > 0 && Math.hypot(b.x - sh.x, b.y - sh.y) < 16) { sh.hp -= b.dmg; flits(sh); run.s.score += 3; if (sh.hp <= 0) { burst(sh.x, sh.y, ['#ef4b45', '#ffffff'], 12, 140); sfx.boom(); } else sfx.hit(); return true; }
    if (Math.hypot(b.x - B.x, b.y - B.y) < B.def.r) { damageBoss(b.dmg, b.w); burst(b.x, b.y, ['#ffffff', '#9fd8ff'], 2, 80); return true; }
    return false;
  }
  if (B.soort === 'batterij') {
    const ca = Math.cos(B.rot), sa = Math.sin(B.rot), dx = b.x - B.x, dy = b.y - B.y, lx = dx * ca + dy * sa, ly = -dx * sa + dy * ca;
    if (Math.abs(lx) < 72 && Math.abs(ly) < 30) { damageBoss(b.dmg, b.w); burst(b.x, b.y, ['#ffffff', '#ffd27a'], 2, 80); return true; }
    return false;
  }
  if (Math.hypot(b.x - B.x, b.y - B.y) < B.def.r) { damageBoss(b.dmg, b.w); burst(b.x, b.y, ['#ffffff', '#9fd8ff'], 2, 80); return true; }
  return false;
}
function bossLaser(amt, bw) {
  const B = boss;
  if (B.soort === 'kristal') { let laag = null; B.cellen.forEach(c => { if (c.hp > 0 && Math.abs(c.x - P.x) < 11 + bw / 2 && c.y < P.y && (!laag || c.y > laag.y)) laag = c; }); if (laag) kristalRaak(laag, amt); return; }
  if (B.soort === 'dna') { const pa = B.paren.find(q => q.hp > 0 && Math.abs(q.x - P.x) < 9 + bw / 2); if (pa) dnaRaak(pa, amt); return; }
  if (B.soort === 'spoel') { if (Math.abs(B.x - P.x) < 80 + bw / 2) damageBoss(amt, 'cl'); return; }
  if (B.soort === 'ozon') {
    let laag = null;
    B.schild.forEach(sh => { if (sh.hp > 0 && sh.y > B.y && sh.y < P.y && Math.abs(sh.x - P.x) < 14 + bw / 2 && (!laag || sh.y > laag.y)) laag = sh; });
    if (laag) { laag.hp -= amt; flits(laag); if (laag.hp <= 0) { burst(laag.x, laag.y, ['#ef4b45', '#ffffff'], 12, 140); sfx.boom(); } return; }
    if (Math.abs(B.x - P.x) < B.def.r + bw / 2) damageBoss(amt, 'cl');
    return;
  }
  const breed = B.soort === 'batterij' ? 70 : B.def.r * 0.8;
  if (Math.abs(B.x - P.x) < breed + bw / 2) damageBoss(amt, 'cl');
}
function bossLijf() {
  const B = boss;
  if (B.soort === 'kristal') return B.cellen.some(c => c.hp > 0 && Math.hypot(c.x - P.x, c.y - P.y) < 12);
  if (B.soort === 'dna') return Math.abs(P.y - B.y) < 28 && Math.abs(P.x - B.x) < 120;
  if (B.soort === 'spoel') return Math.abs(P.x - B.x) < 78 && Math.abs(P.y - B.y) < 24;
  if (B.soort === 'zwartgat') return Math.hypot(B.x - P.x, B.y - P.y) < 34 || (B.straal > 0 && B.straalAan && Math.abs(P.x - B.x) < 16 && P.y > B.y);
  if (B.soort === 'ozon') return Math.hypot(B.x - P.x, B.y - P.y) < B.def.r || B.schild.some(sh => sh.hp > 0 && Math.hypot(sh.x - P.x, sh.y - P.y) < 13);
  if (B.soort === 'batterij') return Math.abs(B.x - P.x) < 66 && Math.abs(B.y - P.y) < 30;
  return Math.hypot(B.x - P.x, B.y - P.y) < B.def.r * 0.75;
}
function bossStep(dt, frozen) {
  if (boss.def.eigen === 'ozon') return ozonStep(dt, frozen);
  if (boss.def.eigen === 'batterij') return batterijStep(dt, frozen);
  if (boss.def.eigen === 'dna') return dnaStep(dt, frozen);
  if (boss.def.eigen === 'spoel') return spoelStep(dt, frozen);
  if (boss.def.eigen === 'kern') return kernStep(dt, frozen);
  if (boss.def.eigen === 'zwartgat') return gatStep(dt, frozen);
  if (boss.def.eigen === 'kristal') return kristalStep(dt, frozen);
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  b.t += dt; b.flash = Math.max(0, b.flash - dt);
  b.ang += dt * (half ? 0.9 : 0.4);
  if (b.y < 130) { b.y += 60 * dt; if (b.y >= 120 && !run.baasStart) run.baasStart = run.t; return; }
  b.x = W / 2 + Math.sin(b.t * (b.soort === 'h2so4' ? 0.9 : 0.7)) * 100;
  if (frozen) return;
  const extra = save.stand === 2 ? 4 : 0;
  b.cdA -= dt * st.vuur; b.cdB -= dt * st.vuur; b.cdC -= dt * st.vuur;
  if (b.soort === 'c6h6') {
    if (b.cdA <= 0) { b.cdA = half ? 1.4 : 2; b.polRing = -b.polRing; ring(b.x, b.y, 14 + extra, 120, b.t, b.polRing); }
    if (b.cdB <= 0) {
      if (half) { b.cdB = 0.22; for (let k = 0; k < 2; k++) { const a = b.t * 2.4 + k * Math.PI; shoot(b.x, b.y, a, 140, k ? 1 : -1); } }
      else { b.cdB = 1.1; aimed(b.x, b.y + 40, 200, 3, 0.18, Math.random() < 0.5 ? 1 : -1); }
    }
  } else { // zwavelzuur: H⁺-stralen en wisselende ringen
    if (b.cdA <= 0) { b.cdA = half ? 1.2 : 1.8; ring(b.x, b.y, 16 + extra, 115, b.t * 0.7, i => (i % 2 ? 1 : -1)); }
    if (b.cdB <= 0) { b.cdB = half ? 0.12 : 0.16; if (Math.floor(b.t * 1.2) % 3 !== 2) aimed(b.x + (Math.floor(b.t * 6) % 2 ? -24 : 24), b.y + 30, 230, 1, 0, 1); }
    if (half && b.cdC <= 0) { b.cdC = 3.2; for (let i = 0; i < 4; i++) { const e = spawn('oh', b.x + (i - 1.5) * 40, b.y + 30, 'duik', -1); e.t = 0.5; } }
  }
}
function intro(dt) {
  const b = boss; b.t += dt; b.flash = Math.max(0, b.flash - dt);
  if (b.y < 140) { b.y += 60 * dt; if (b.y >= 120 && !run.baasStart) run.baasStart = run.t; return true; }
  return false;
}
function ozonStep(dt, frozen) {
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  b.ang += dt * (half ? 0.75 : 0.45);
  b.schild.forEach(sh => { const a = b.ang + sh.i / 12 * Math.PI * 2; sh.x = b.x + Math.cos(a) * 72; sh.y = b.y + Math.sin(a) * 72; sh.flash = Math.max(0, sh.flash - dt); });
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.6) * 70;
  if (frozen) return;
  b.cdA -= dt * st.vuur; b.herstelT -= dt;
  b.schild.forEach(sh => {
    if (sh.hp <= 0) return;
    sh.cd -= dt * st.vuur;
    if (sh.cd <= 0) { sh.cd = (half ? 1.6 : 2.4) + Math.random(); const a = Math.atan2(sh.y - b.y, sh.x - b.x); shoot(sh.x, sh.y, a, 120, sh.i % 2 ? 1 : -1); }
  });
  if (b.cdA <= 0) { b.cdA = half ? 1.0 : 1.5; aimed(b.x, b.y, 210, half ? 5 : 3, 0.16, Math.random() < 0.5 ? 1 : -1); }
  if (half && b.herstelT <= 0) { b.herstelT = 6; const dood = b.schild.filter(sh => sh.hp <= 0); if (dood.length) { const sh = dood[Math.floor(Math.random() * dood.length)]; sh.hp = sh.max; rings.push({ x: sh.x, y: sh.y, t: 0, max: 24, c: '#4ac0ff' }); } }
}
function batterijStep(dt, frozen) {
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  b.rot += (b.doelRot - b.rot) * Math.min(1, dt * 4);
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.8) * 90;
  if (frozen) return;
  b.flipT -= dt;
  if (b.flipT <= 0) { b.flipT = half ? 3.5 : 5; b.doelRot += Math.PI; msg = { text: 'De polen draaien om!', t: 1.2 }; }
  const ca = Math.cos(b.rot), pPlus = { x: b.x + ca * 66, y: b.y }, pMin = { x: b.x - ca * 66, y: b.y };
  b.cdA -= dt * st.vuur; b.cdB -= dt * st.vuur; b.cdC -= dt * st.vuur;
  if (b.cdA <= 0) { b.cdA = half ? 0.7 : 1.1; aimed(pPlus.x, pPlus.y, 200, 3, 0.2, 1); }
  if (b.cdB <= 0) { b.cdB = half ? 0.09 : 0.14; if (Math.floor(b.t * 1.5) % 3 !== 2) { const a = Math.PI / 2 + Math.sin(b.t * 3) * 0.9; shoot(pMin.x, pMin.y, a, 170, -1); } }
  if (half && b.cdC <= 0) { b.cdC = 2.2; ring(b.x, b.y, 18, 120, b.t, i => (i % 2 ? 1 : -1)); }
}
function dnaStep(dt, frozen) {
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  b.ang += dt * (half ? 2.2 : 1.2);
  b.paren.forEach(pa => { const f = b.ang + pa.i * 0.55; pa.x = b.x + (pa.i - 5.5) * 20; pa.y1 = b.y + Math.sin(f) * 26; pa.y2 = b.y - Math.sin(f) * 26; pa.diep = Math.cos(f); pa.flash = Math.max(0, pa.flash - dt); });
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.6) * 40;
  if (frozen) return;
  b.paren.forEach(pa => {
    if (pa.hp <= 0) return;
    pa.cd -= dt * st.vuur;
    if (pa.cd <= 0) { pa.cd = (half ? 1.5 : 2.4) + Math.random(); const y = Math.max(pa.y1, pa.y2); aimed(pa.x, y, 150, half ? 2 : 1, 0.2, pa.at ? 1 : -1); }
  });
}
function spoelStep(dt, frozen) {
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.7) * 70;
  if (frozen) return;
  b.schakelT -= dt;
  if (b.schakelT <= 0) { b.aan = !b.aan; b.schakelT = b.aan ? (half ? 3.5 : 2.8) : 3; if (b.aan) msg = { text: 'Stroom aan: de magneet trekt!', t: 1.2 }; }
  b.cdA -= dt * st.vuur; b.cdB -= dt * st.vuur;
  if (b.aan) {
    if (P.y > b.y + 80) { const k = half ? 85 : 65; P.y = Math.max(b.y + 80, P.y - k * dt); P.x += (b.x - P.x) * 0.5 * dt; }
    if (b.cdA <= 0) { b.cdA = 0.18; shoot(b.x - 80, b.y, Math.PI / 2 + Math.sin(b.t * 4) * 0.6, 160, 1); shoot(b.x + 80, b.y, Math.PI / 2 - Math.sin(b.t * 4) * 0.6, 160, -1); }
  } else {
    if (b.cdA <= 0) { b.cdA = half ? 1.1 : 1.6; ring(b.x, b.y, 16 + (save.stand === 2 ? 4 : 0), 115, b.t, i => (i % 2 ? 1 : -1)); }
    if (b.cdB <= 0) { b.cdB = 1.2; aimed(b.x, b.y + 20, 210, 3, 0.2, Math.random() < 0.5 ? 1 : -1); }
  }
}
function kernStep(dt, frozen) {
  const b = boss, st = run.stand;
  b.ang += dt * (0.5 + b.fase * 0.4);
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.65) * 85;
  const f = b.hp > b.max * 2 / 3 ? 0 : b.hp > b.max / 3 ? 1 : 2;
  if (f !== b.fase) {
    b.fase = f; b.naam = ['Uranium-238', 'Thorium-234', 'Protactinium-234'][f];
    msg = { text: f === 1 ? 'Alfaverval! Uranium wordt thorium.' : 'Bètaverval! Thorium wordt protactinium.', t: 2 };
    rings.push({ x: b.x, y: b.y, t: 0, max: 160, c: '#c6ff4f' }); shake = 0.5; sfx.big();
    b.deeltjes.length = Math.max(20, b.deeltjes.length - 10);
  }
  if (frozen) return;
  b.cdA -= dt * st.vuur; b.cdB -= dt * st.vuur; b.cdC -= dt * st.vuur;
  if (b.fase === 0) {
    if (b.cdA <= 0) { b.cdA = 1.3; aimed(b.x, b.y + 30, 130, 5, 0.22, 1); }
    if (b.cdB <= 0) { b.cdB = 2.4; ring(b.x, b.y, 12, 90, b.t, 1); }
  } else if (b.fase === 1) {
    if (b.cdA <= 0) { b.cdA = 0.07; const a = b.t * 3.1; shoot(b.x, b.y, a, 190, -1); shoot(b.x, b.y, a + Math.PI, 190, -1); }
    if (b.cdB <= 0) { b.cdB = 2; aimed(b.x, b.y + 30, 140, 3, 0.3, 1); }
  } else {
    if (b.cdA <= 0) { b.cdA = 0.9; aimed(b.x, b.y + 30, 300, 1, 0, 0); aimed(b.x, b.y + 30, 300, 2, 0.35, 0); }
    if (b.cdB <= 0) { b.cdB = 1.4; ring(b.x, b.y, 18, 110, b.t, i => (i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : -1)); }
  }
}
function kristalStep(dt, frozen) {
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  b.cellen.forEach(c => { c.x = b.x + (c.k - 3) * 26; c.y = b.y + (c.rij - 2) * 26; c.flash = Math.max(0, c.flash - dt); });
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.5) * 60;
  if (frozen) return;
  b.cellen.forEach(c => {
    if (c.hp <= 0) return;
    c.cd -= dt * st.vuur;
    if (c.cd <= 0) { c.cd = (half ? 2.4 : 3.4) + Math.random() * 2; aimed(c.x, c.y, 140, 1, 0, c.na ? 1 : -1); }
  });
  // oplossen: in de tweede helft maken losse ionen zich los uit het rooster
  b.losT -= dt;
  if (half && b.losT <= 0) {
    b.losT = 1.6;
    const rand = b.cellen.filter(c => c.hp > 0 && (c.rij === 4 || c.k === 0 || c.k === 6 || !b.cellen.some(q => q.hp > 0 && q.k === c.k && q.rij === c.rij + 1)));
    if (rand.length) { const c = rand[Math.floor(Math.random() * rand.length)]; const a = Math.min(c.hp, c.hp); c.hp = 0; b.hp -= a; spawn(c.na ? 'z-na' : 'z-cl', c.x, c.y, 'duik', c.na ? 1 : -1); msg = { text: 'Het kristal lost op: losse ionen!', t: 1.2 }; if (b.cellen.every(q => q.hp <= 0)) { b.hp = 0; killBoss(); } }
  }
}
function gatStep(dt, frozen) {
  const b = boss, st = run.stand, half = b.hp < b.max / 2;
  b.ang += dt * 1.5;
  if (intro(dt)) return;
  b.x = W / 2 + Math.sin(b.t * 0.5) * 60;
  if (frozen) return;
  // zwaartekracht trekt aan je
  const dx = b.x - P.x, dy = b.y - P.y, d = Math.max(40, Math.hypot(dx, dy)), k = Math.min(95, (half ? 14000 : 10000) / d);
  P.x += dx / d * k * dt; if (P.y > b.y + 70) P.y = Math.max(b.y + 70, P.y + dy / d * k * dt);
  coins.forEach(c => { const ex = b.x - c.x, ey = b.y - c.y, dd = Math.max(30, Math.hypot(ex, ey)); c.vx += ex / dd * 120 * dt; c.vy += ey / dd * 120 * dt; });
  b.cdA -= dt * st.vuur; b.cdB -= dt * st.vuur; b.straalT -= dt;
  if (b.cdA <= 0) { b.cdA = half ? 0.9 : 1.3; const n = 14 + (save.stand === 2 ? 4 : 0); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + b.t; const v = 100; ebullets.push({ x: b.x + Math.cos(a) * 40, y: b.y + Math.sin(a) * 40, vx: Math.cos(a) * v * st.kogel, vy: Math.sin(a) * v * st.kogel, pol: i % 2 ? 1 : -1, draai: half ? 0.9 : 0.6 }); } }
  if (b.cdB <= 0) { b.cdB = 1.6; aimed(b.x, b.y + 36, 200, 3, 0.18, Math.random() < 0.5 ? 1 : -1); }
  if (b.straalT <= 0 && !b.straal) { b.straal = 2.2; b.straalAan = false; }
  if (b.straal) { b.straal -= dt; b.straalAan = b.straal < 1.1; if (b.straal <= 0) { b.straal = 0; b.straalAan = false; b.straalT = half ? 4 : 6; } }
}
function stepFx(dt) {
  parts.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; p.vy *= 0.96; });
  parts = parts.filter(p => p.t < p.life);
  rings.forEach(r => r.t += dt); rings = rings.filter(r => r.t < 0.45);
  floats.forEach(f => { f.t += dt; f.y -= 28 * dt; }); floats = floats.filter(f => f.t < 0.9);
}

function einde(gewonnen) {
  const r = run, s = r.s, id = r.L.id;
  const stars = [false, false, false, false];
  if (r.L.dag) {
    if (save.dag.datum !== r.L.datum) save.dag = { datum: r.L.datum, record: 0 };
    const isRec = s.score > save.dag.record; if (isRec) save.dag.record = s.score;
    save.munten += s.munten; bewaar();
    uitslag = { gewonnen, s, stars, nieuw: 0, bonus: 0, isRecord: isRec, L: r.L, i: -1, pct: s.gespawnd ? Math.round(s.gedood / s.gespawnd * 100) : 100, t: 0 };
    scherm = 'uitslag'; return;
  }
  if (gewonnen) {
    const pct = s.gespawnd ? s.gedood / s.gespawnd : 1;
    stars[0] = pct >= 0.7; stars[1] = s.gedood >= s.gespawnd; stars[2] = s.geraakt === 0; stars[3] = !!r.L.ster4.test(s);
  }
  const oud = save.sterren[id] || [false, false, false, false];
  let nieuw = 0; const merged = oud.map((o, i) => { if (stars[i] && !o) nieuw++; return o || stars[i]; });
  save.sterren[id] = merged;
  const bonus = nieuw * 25;
  save.munten += s.munten + bonus;
  const isRecord = s.score > (save.record[id] || 0);
  if (isRecord) save.record[id] = s.score;
  if (gewonnen) save.klaar[id] = true;
  bewaar();
  uitslag = { gewonnen, s, stars, nieuw, bonus, isRecord, L: r.L, i: r.i, pct: s.gespawnd ? Math.round(s.gedood / s.gespawnd * 100) : 100, t: 0 };
  scherm = 'uitslag';
  if (gewonnen && /-2$/.test(r.L.id)) startJacht();
  if (gewonnen) nieuw && setTimeout(sfx.ster, 300);
}

/* ---------- Ionenjacht (uitdagingsronde tussen de levels) ---------- */
const ionF = i => i.f + i.q;
function maakJachtVragen() {
  const doelen = IONEN.slice().sort(() => Math.random() - 0.5).slice(0, 8);
  return doelen.map((ion, n) => {
    const fam = IONEN.filter(x => x.familie === ion.familie && x !== ion);
    let pool = fam.slice().sort(() => Math.random() - 0.5);
    (VERWANT[ion.familie] || []).forEach(id => { const x = IONEN.find(y => y.id === id); if (x !== ion && !pool.includes(x)) pool.push(x); });
    const rest = IONEN.filter(x => x !== ion && !pool.includes(x)).sort(() => Math.random() - 0.5);
    const opties = [ion].concat(pool.concat(rest).slice(0, 3)).sort(() => Math.random() - 0.5);
    return { type: n < 4 ? 'naam' : 'formule', ion, opties };
  });
}
function startJacht() {
  jacht = { vragen: maakJachtVragen(), i: -1, fase: 'intro', t: 0, goed: 0, doelen: [], schot: null, uitslag, perfect: false };
  bullets = []; ebullets = []; enemies = []; torens = []; items = []; boss = null; laser = null; msg = null;
  P.x = W / 2; P.y = H - 90; P.inv = 0;
  scherm = 'jacht'; sfx.pick();
}
function volgendeJachtVraag() {
  const j = jacht; j.i++; j.t = 0; j.schot = null;
  if (j.i >= j.vragen.length) { j.fase = 'klaar'; j.perfect = j.goed === j.vragen.length; const m = j.goed * 10 + (j.perfect ? 30 : 0); j.munten = m; save.munten += m; bewaar(); if (j.perfect) sfx.ster(); return; }
  j.fase = 'vraag';
  const v = j.vragen[j.i];
  meld(`Ionenjacht vraag ${j.i + 1}: kies de ${v.type === 'naam' ? 'formule' : 'naam'} van ${v.type === 'naam' ? v.ion.naam : v.ion.f + v.ion.q}.`);
  j.doelen = v.opties.map((ion, k) => {
    const tekst = v.type === 'naam' ? null : ion.naam, w = v.type === 'naam' ? 84 : Math.max(96, textW(ctx, tekst, 15, 700) + 28);
    const dir = k % 2 ? -1 : 1;
    return { ion, w, h: 40, x: 40 + Math.random() * (W - 80), y: 150 + k * 62, vx: dir * (38 + Math.random() * 32), status: '' };
  });
}
function jachtStep(dt) {
  const j = jacht; j.t += dt;
  P.x += (W / 2 - P.x) * Math.min(1, dt * 6); P.y += (H - 90 - P.y) * Math.min(1, dt * 6);
  if (j.fase === 'intro') { if (j.t > 3) volgendeJachtVraag(); return; }
  if (j.fase === 'klaar') return;
  j.doelen.forEach(d => { d.x += d.vx * dt; if (d.x < -d.w / 2) d.x = W + d.w / 2; if (d.x > W + d.w / 2) d.x = -d.w / 2; });
  if (j.fase === 'vraag') {
    const sc = j.schot;
    if (sc) {
      // het schot gaat recht op het gekozen antwoord af, ook als dat beweegt
      const dx = sc.doel.x - sc.x, dy = sc.doel.y - sc.y, l = Math.hypot(dx, dy), v = 760 * dt;
      if (l <= v + 6) { j.schot = null; antwoordJacht(sc.doel); }
      else { sc.x += dx / l * v; sc.y += dy / l * v; sc.a = Math.atan2(dy, dx); }
    } else if (j.t > 14) antwoordJacht(null);
  } else if (j.fase === 'feedback') {
    if (j.t > 2.2) volgendeJachtVraag();
  }
}
function kiesJacht(d) {
  const j = jacht;
  if (!j || j.fase !== 'vraag' || j.schot) return;
  j.schot = { x: P.x, y: P.y - 16, doel: d, a: -Math.PI / 2 };
  d.gekozen = true;
  beep(700, 1100, 0.08, 0.05, 'triangle');
}
function antwoordJacht(d) {
  const j = jacht, v = j.vragen[j.i], goedD = j.doelen.find(x => x.ion === v.ion);
  j.fase = 'feedback'; j.t = 0;
  goedD.status = 'goed';
  meld(d && d.ion === v.ion ? 'Goed!' : `Het goede antwoord is ${v.ion.naam}, ${v.ion.f}${v.ion.q}.`);
  if (d && d.ion === v.ion) {
    j.goed++; sfx.pick(); burst(d.x, d.y, ['#9dffb0', '#ffffff', '#7fe3ff'], 30, 200);
    for (let i = 0; i < 4; i++) coins.push({ x: d.x, y: d.y, vx: (Math.random() - 0.5) * 120, vy: -60, t: 0 });
    const id = 'ion-' + v.ion.id;
    if (!save.boek[id]) { save.boek[id] = 1; float(d.x, d.y - 30, 'Nieuw in je molecuulboek!', '#9dffb0'); }
    bewaar(); j.oordeel = true;
  } else {
    if (d) { d.status = 'fout'; burst(d.x, d.y, ['#8a94a8'], 10, 80); }
    beep(300, 200, 0.15, 0.05, 'triangle'); j.oordeel = false; j.teLaat = !d;
  }
}
function ionLabel(g, f, q, x, y, sz, col) {
  const bw = textW(g, f, sz, 700), qw = textW(g, q, Math.round(sz * 0.7), 700), x0 = x - (bw + qw + 1) / 2;
  label(g, f, x0, y, sz, col, 'left', 700);
  label(g, retro ? q.replace('−', '-') : q, x0 + bw + 1, y - sz * 0.38, Math.round(sz * 0.7), col, 'left', 700);
}
function schermJacht(g) {
  const j = jacht;
  if (j.fase === 'intro') {
    dim(g, 0.5);
    label(g, 'IONENJACHT', W / 2, 220, 30, '#ffd84a');
    para(g, touchUI ? 'Bonusronde! Bovenin staat een ion. Tik op het goede antwoord: je atoom schiet erop. Een fout kost niets.' : 'Bonusronde! Bovenin staat een ion. Klik op het goede antwoord of druk op 1 tot 4: je atoom schiet erop. Een fout kost niets.', W / 2, 262, W - 60, 14, '#dbe4f7', 20);
    playerAtom(g, P.x, P.y, T, P.pol, false, 0);
    return;
  }
  if (j.fase === 'klaar') {
    dim(g, 0.7);
    label(g, 'Ionenjacht', W / 2, 160, 26, '#ffd84a');
    label(g, `${j.goed} van ${j.vragen.length} goed`, W / 2, 210, 22, '#ffffff');
    if (j.perfect) label(g, 'Perfect! +30 extra', W / 2, 244, 14, '#9dffb0', 'center', 800);
    coinIcon(g, W / 2 - 30, 280); label(g, '+' + j.munten, W / 2 - 18, 281, 16, '#bff3ff', 'left', 700);
    para(g, 'Elk ion dat je goed had, staat nu in je molecuulboek. Oefen namen en formules in het onderdeel Zouten.', W / 2, 324, W - 60, 13, '#b9c6e4', 19);
    const verder = () => { jacht = null; scherm = 'uitslag'; };
    btn(g, 40, 440, W - 80, 50, 'Verder', verder, { hoofd: true, sz: 17 });
    primary = verder;
    return;
  }
  const v = j.vragen[j.i];
  // opdracht bovenin
  g.fillStyle = retro ? '#000000' : 'rgba(5,10,24,0.82)'; if (retro) g.fillRect(0, 44, W, 74); else g.fillRect(0, 44, W, 74);
  label(g, retro ? `${j.i + 1}/${j.vragen.length} schiet de ${v.type === 'naam' ? 'formule' : 'naam'}` : `Ionenjacht ${j.i + 1}/${j.vragen.length} · ${v.type === 'naam' ? 'schiet de formule van' : 'schiet de naam van'}`, W / 2, 60, 11, '#8fa0c4', 'center', 600);
  if (v.type === 'naam') label(g, v.ion.naam, W / 2, 92, 24, '#ffd84a');
  else ionLabel(g, v.ion.f, v.ion.q, W / 2, 94, 26, '#ffd84a');
  // tijdbalk
  if (j.fase === 'vraag') { g.fillStyle = retro ? '#1d2b53' : 'rgba(255,255,255,0.12)'; g.fillRect(20, 112, W - 40, 3); g.fillStyle = '#ffd84a'; g.fillRect(20, 112, (W - 40) * Math.max(0, 1 - j.t / 14), 3); }
  // doelen
  j.doelen.forEach(d => {
    const kleur = d.status === 'goed' ? '#9dffb0' : d.status === 'fout' ? '#ff8a8a' : null;
    if (d.status === 'goed') glow(g, d.x, d.y, 60, '#9dffb0', 0.5 + Math.sin(T * 10) * 0.2);
    g.fillStyle = retro ? '#000000' : 'rgba(12,20,40,0.92)'; g.strokeStyle = kleur || (retro ? '#c2c3c7' : 'rgba(191,232,255,0.6)'); g.lineWidth = 2;
    const x0 = d.x - d.w / 2, y0 = d.y - d.h / 2;
    if (retro) { g.fillRect(x0, y0, d.w, d.h); g.strokeRect(x0 + 1, y0 + 1, d.w - 2, d.h - 2); } else { g.beginPath(); g.roundRect(x0, y0, d.w, d.h, 10); g.fill(); g.stroke(); }
    const tc = d.status === 'fout' ? '#7d89a8' : '#ffffff';
    if (v.type === 'naam') ionLabel(g, d.ion.f, d.ion.q, d.x, d.y + 2, 17, tc); else label(g, d.ion.naam, d.x, d.y + 1, 15, tc, 'center', 700);
    if (kleur) label(g, d.status === 'goed' ? (retro ? 'GOED' : '✓') : (retro ? 'FOUT' : '✗'), x0 + d.w - 4, y0 - 2, 12, kleur, 'right', 800);
    const nr = j.doelen.indexOf(d) + 1;
    if (!touchUI) label(g, String(nr), x0 + 8, y0 + 9, 10, '#8fa0c4', 'left', 700);
    if (d.gekozen && j.fase === 'vraag') focusRand(g, x0, y0, d.w, d.h);
    if (j.fase === 'vraag' && !j.schot) hits.push({ x: x0 - 8, y: y0 - 8, w: d.w + 16, h: d.h + 16, fn: () => kiesJacht(d), stil: true, naam: `Antwoord ${nr}: ${v.type === 'naam' ? d.ion.f + d.ion.q : d.ion.naam}` });
  });
  const k = j.schot;
  if (k) { glow(g, k.x, k.y, 16, '#38c6ff', 0.9); g.fillStyle = retro ? '#ffec27' : '#e6fbff'; if (retro) g.fillRect(k.x - 3, k.y - 3, 6, 6); else { g.beginPath(); g.ellipse(k.x, k.y, 3, 7, k.a + Math.PI / 2, 0, 7); g.fill(); } }
  playerAtom(g, P.x, P.y, T, P.pol, false, 0);
  if (j.fase === 'feedback') {
    const tekst = j.oordeel ? 'Goed!' : j.teLaat ? 'Te laat. Dit is het goede antwoord:' : 'Niet goed. Dit is het goede antwoord:';
    g.fillStyle = retro ? '#000000' : 'rgba(5,10,24,0.85)'; g.fillRect(0, 372, W, 66);
    label(g, tekst, W / 2, 390, 14, j.oordeel ? '#9dffb0' : '#ffb0b0', 'center', 800);
    label(g, v.ion.naam + ' = ', W / 2 - 10, 416, 16, '#ffffff', 'right', 800);
    ionLabel(g, v.ion.f, v.ion.q, W / 2 + 22, 418, 18, '#ffffff');
  }
  label(g, `Goed: ${j.goed}`, 12, 22, 15, '#ffffff', 'left');
}

/* ---------- achtergronden ---------- */
const dust = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.3 + Math.random() * 0.7 }));
const bubbles = Array.from({ length: 26 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 2 + Math.random() * 9, z: 0.3 + Math.random() * 0.7 }));
const TINT = [
  ['#0a1838', '#040813', '#1f4fff', '#7a2cff'],
  ['#3a1020', '#12060b', '#ff4a2c', '#ff9a2c'],
  ['#14143e', '#060616', '#4a5cff', '#a64cff'],
  ['#2b2008', '#0d0a03', '#f2c12e', '#ff6a2c'],
  ['#2a1a10', '#0c0705', '#ff8a3c', '#ffc27a'],
  ['#0d2a52', '#061226', '#4ac0ff', '#9fe8ff'],
  ['#1a1050', '#080418', '#8a6cff', '#4ac0ff'],
  ['#4a0a14', '#1a0306', '#ff3b3b', '#ff8a6a'],
  ['#06281c', '#020c08', '#2cff9a', '#ffd84a'],
  ['#101812', '#040705', '#c6ff4f', '#7fd4ff'],
  ['#05050f', '#000000', '#6a4cff', '#ff6ab0'],
  ['#0e2236', '#050c14', '#9fd8ff', '#e8f4ff']
];
const bloedcellen = Array.from({ length: 14 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.4 + Math.random() * 0.6, a: Math.random() * 6 }));
const sporen = Array.from({ length: 8 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 40 + Math.random() * 120, a: Math.random() * 6, t: Math.random() * 3 }));
const wolken = Array.from({ length: 9 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 30 + Math.random() * 50, z: 0.3 + Math.random() * 0.7 }));
function background(g) {
  const L = run ? run.L : LEVEL[0], w = WERELD[L.wereld - 1], tint = TINT[L.tint || 0];
  const speed = scherm === 'spel' ? 1 : 0.4;
  if (retro) {
    g.fillStyle = w.achtergrond === 'lucht' ? '#1d2b53' : '#000000'; g.fillRect(0, 0, W, H);
    if (w.achtergrond === 'bloed') {
      g.fillStyle = '#7e2553'; g.fillRect(0, 0, 14, H); g.fillRect(W - 14, 0, 14, H);
      bloedcellen.forEach(c => { const y = Math.round(((c.y + T * 70 * c.z * speed) % (H + 40) - 20) / 2) * 2; g.fillStyle = c.z > 0.7 ? '#ff004d' : '#7e2553'; g.fillRect(Math.round(c.x / 2) * 2 - 6, y - 4, 12, 8); g.fillStyle = '#7e2553'; g.fillRect(Math.round(c.x / 2) * 2 - 2, y - 2, 4, 4); });
      return;
    }
    if (w.achtergrond === 'circuit') {
      g.fillStyle = '#008751';
      for (let x = 30; x < W; x += 60) g.fillRect(x, 0, 2, H);
      const o = (T * 40 * speed) % 80; for (let y = -80 + o; y < H; y += 80) g.fillRect(0, Math.round(y / 2) * 2, W, 2);
      dust.forEach((d, i) => { g.fillStyle = '#ffec27'; g.fillRect(30 + (i % 6) * 60 - 1, Math.round(((d.y + T * 150 * d.z) % H) / 2) * 2, 4, 4); });
      return;
    }
    if (w.achtergrond === 'nevelvat') {
      sporen.forEach(sp => { const k = ((T + sp.t) % 3) / 3; g.fillStyle = k < 0.5 ? '#c2c3c7' : '#5f574f'; for (let i = 0; i < 12; i++) { const a = sp.a + i * 0.08; g.fillRect(Math.round((sp.x + Math.cos(a) * sp.r * i / 12) / 2) * 2, Math.round((sp.y + Math.sin(a) * sp.r * i / 12) / 2) * 2, 2, 2); } });
      return;
    }
    if (w.achtergrond === 'ruimte') {
      dust.forEach(d => { g.fillStyle = d.z > 0.8 ? '#fff1e8' : d.z > 0.5 ? '#c2c3c7' : '#5f574f'; g.fillRect(Math.round(d.x / 2) * 2, Math.round(((d.y + T * 30 * d.z * speed) % H) / 2) * 2, 2, 2); });
      return;
    }
    if (w.achtergrond === 'metaal') {
      const o = (T * 30 * speed) % 40;
      for (let y = -40 + o; y < H; y += 40) for (let x = 20; x < W; x += 40) { g.fillStyle = '#5f574f'; g.fillRect(x - 4, Math.round(y / 2) * 2 - 4, 8, 8); g.fillStyle = '#ab5236'; g.fillRect(x - 2, Math.round(y / 2) * 2 - 2, 4, 4); }
      dust.forEach(d => { g.fillStyle = '#29adff'; g.fillRect(Math.round(((d.x + T * 60 * d.z) % W) / 2) * 2, Math.round(((d.y + T * 40) % H) / 2) * 2, 2, 2); });
    } else if (w.achtergrond === 'lucht') {
      wolken.forEach(c => { const y = Math.round(((c.y + T * 35 * c.z * speed) % (H + 120) - 60) / 2) * 2, x = Math.round(c.x / 2) * 2; g.fillStyle = c.z > 0.6 ? '#c2c3c7' : '#83769c'; g.fillRect(x - c.r * 0.6, y - 6, c.r * 1.2, 12); g.fillRect(x - c.r * 0.3, y - 12, c.r * 0.6, 24); });
    } else if (w.achtergrond === 'oplossing') {
      g.fillStyle = L.tint === 1 ? '#7e2553' : L.tint === 3 ? '#ab5236' : '#1d2b53';
      for (let y = 0; y < H; y += 8) if ((y / 8) % 6 === 0) g.fillRect(0, Math.round(((y + T * 30) % H) / 2) * 2, W, 2);
      bubbles.forEach(b => { const y = Math.round((((b.y - T * 50 * b.z) % H) + H) % H / 2) * 2; g.fillStyle = b.z > 0.7 ? '#c2c3c7' : '#5f574f'; const s2 = Math.round(b.r / 2) * 2; g.fillRect(Math.round(b.x / 2) * 2, y, s2, 2); g.fillRect(Math.round(b.x / 2) * 2, y + s2, s2, 2); });
    } else {
      g.fillStyle = '#1d2b53';
      const o = (T * 40 * speed) % 40;
      for (let y = -40 + o; y < H; y += 40) g.fillRect(0, Math.round(y / 2) * 2, W, 2);
      for (let x = 0; x < W; x += 40) g.fillRect(x, 0, 2, H);
      dust.forEach(d => { g.fillStyle = d.z > 0.7 ? '#c2c3c7' : '#5f574f'; g.fillRect(Math.round(d.x / 2) * 2, Math.round(((d.y + T * 120 * d.z * speed) % H) / 2) * 2, 2, 2); });
    }
    return;
  }
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, tint[0]); gr.addColorStop(1, tint[1]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (w.achtergrond === 'bloed') {
    glow(g, W * 0.5, H * 0.4, 300, tint[2], 0.12);
    const wand = (x0, dir) => { g.fillStyle = 'rgba(120,20,30,0.65)'; g.beginPath(); g.moveTo(x0, 0); for (let y = 0; y <= H; y += 20) g.lineTo(x0 + dir * (16 + Math.sin((y + T * 70 * speed) / 40) * 6), y); g.lineTo(x0, H); g.fill(); };
    wand(0, 1); wand(W, -1);
    bloedcellen.forEach(c => {
      const y = (c.y + T * 70 * c.z * speed) % (H + 40) - 20; c.a += 0.005;
      g.save(); g.translate(c.x, y); g.rotate(c.a); g.globalAlpha = 0.15 + c.z * 0.25;
      g.fillStyle = '#d8283a'; g.beginPath(); g.ellipse(0, 0, 13 * c.z, 8 * c.z, 0, 0, 7); g.fill();
      g.fillStyle = '#8a0f1e'; g.beginPath(); g.ellipse(0, 0, 6 * c.z, 3.5 * c.z, 0, 0, 7); g.fill();
      g.restore();
    });
    return;
  }
  if (w.achtergrond === 'circuit') {
    g.strokeStyle = 'rgba(44,255,154,0.12)'; g.lineWidth = 2;
    const o = (T * 40 * speed) % 80;
    for (let x = 30; x < W; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = -80 + o; y < H; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.fillStyle = 'rgba(44,255,154,0.2)'; for (let x = 30; x < W; x += 60) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } }
    dust.forEach((d, i) => { const x = 30 + (i % 6) * 60, y = (d.y + T * 150 * d.z) % H; glow(g, x, y, 8, '#ffd84a', 0.6 * d.z); });
    return;
  }
  if (w.achtergrond === 'nevelvat') {
    glow(g, W * 0.5, H * 0.5, 300, tint[2], 0.06);
    sporen.forEach(sp => {
      sp.t += 0.004; const k = (sp.t % 3) / 3;
      if (k < 0.02) { sp.x = Math.random() * W; sp.y = Math.random() * H; sp.a = Math.random() * 6; sp.r = 40 + Math.random() * 120; }
      g.strokeStyle = `rgba(220,235,220,${0.35 * (1 - k)})`; g.lineWidth = 1.2; g.beginPath();
      for (let i = 0; i <= 20; i++) { const a = sp.a + i * 0.05 * (sp.r > 100 ? 0.3 : 1), x = sp.x + Math.cos(a) * sp.r * i / 20, y = sp.y + Math.sin(a) * sp.r * i / 20; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
    });
    return;
  }
  if (w.achtergrond === 'ruimte') {
    glow(g, W * 0.3, H * 0.3, 260, tint[2], 0.14); glow(g, W * 0.75, H * 0.65, 240, tint[3], 0.1);
    dust.forEach(d => { const y = (d.y + T * 30 * d.z * speed) % H; g.fillStyle = `rgba(255,255,255,${0.25 + d.z * 0.7})`; g.beginPath(); g.arc(d.x, y, d.z * 1.4, 0, 7); g.fill(); });
    return;
  }
  if (w.achtergrond === 'metaal') {
    const o = (T * 30 * speed) % 40;
    for (let y = -40 + o; y < H + 20; y += 40) for (let x = 20; x < W; x += 40) {
      const gr2 = g.createRadialGradient(x - 3, y - 3, 1, x, y, 11);
      gr2.addColorStop(0, 'rgba(255,200,150,0.35)'); gr2.addColorStop(1, 'rgba(120,60,20,0.05)');
      g.fillStyle = gr2; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill();
    }
    glow(g, W * 0.3, H * 0.35, 240, tint[2], 0.12); glow(g, W * 0.8, H * 0.75, 240, tint[3], 0.08);
    dust.forEach(d => { const x = (d.x + T * 70 * d.z) % W, y = (d.y + T * 40) % H; glow(g, x, y, 6, '#7fe3ff', 0.4 * d.z); });
    return;
  }
  if (w.achtergrond === 'lucht') {
    glow(g, W * 0.7, H * 0.2, 260, tint[2], 0.16); glow(g, W * 0.2, H * 0.8, 240, tint[3], 0.1);
    wolken.forEach(c => {
      const y = (c.y + T * 35 * c.z * speed) % (H + 140) - 70;
      g.fillStyle = `rgba(220,240,255,${0.05 + c.z * 0.08})`;
      [[0, 0, 1], [-0.5, 0.15, 0.7], [0.5, 0.15, 0.75], [0.15, -0.3, 0.65]].forEach(([dx, dy, k]) => { g.beginPath(); g.arc(c.x + dx * c.r, y + dy * c.r, c.r * k * 0.6, 0, 7); g.fill(); });
    });
    dust.forEach(d => { const y = (d.y + T * 160 * d.z * speed) % H; g.fillStyle = `rgba(200,230,255,${0.1 + d.z * 0.3})`; g.fillRect(d.x, y, 1, d.z * 9); });
    return;
  }
  if (w.achtergrond === 'oplossing') {
    glow(g, W * 0.25, H * 0.3, 240, tint[2], 0.14);
    glow(g, W * 0.8, H * 0.75, 260, tint[3], 0.12);
    g.lineWidth = 1;
    bubbles.forEach(b => {
      const y = (((b.y - T * 50 * b.z) % (H + 40)) + H + 40) % (H + 40) - 20, x = b.x + Math.sin(T + b.y) * 6;
      g.strokeStyle = `rgba(255,255,255,${0.08 + b.z * 0.18})`;
      g.beginPath(); g.arc(x, y, b.r, 0, 7); g.stroke();
      g.fillStyle = `rgba(255,255,255,${0.05 + b.z * 0.1})`; g.beginPath(); g.arc(x - b.r * 0.35, y - b.r * 0.35, b.r * 0.25, 0, 7); g.fill();
    });
    return;
  }
  const R = 26, hw = R * Math.sqrt(3), o = (T * 22 * speed) % (R * 3);
  g.strokeStyle = 'rgba(80,140,255,0.08)'; g.lineWidth = 1;
  g.beginPath();
  for (let row = -2; row < H / (R * 1.5) + 2; row++) for (let col = -1; col < W / hw + 1; col++) {
    const cx = col * hw + (row % 2 ? hw / 2 : 0), cy = row * R * 1.5 + o;
    for (let i = 0; i <= 6; i++) { const a = (i * 60 + 30) * deg, px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  }
  g.stroke();
  glow(g, W * 0.2, H * 0.25, 220, tint[2], 0.12);
  glow(g, W * 0.85, H * 0.7, 260, tint[3], 0.10);
  dust.forEach(d => { const y = (d.y + T * 120 * d.z * speed) % H; g.fillStyle = `rgba(170,210,255,${0.15 + d.z * 0.45})`; g.fillRect(d.x, y, d.z * 1.6, d.z * 6); });
}

/* ---------- knoppen ---------- */
function btn(g, x, y, w, h, text, fn, o) {
  o = o || {};
  const on = !o.uit;
  if (retro) {
    g.fillStyle = o.hoofd && on ? '#1d2b53' : '#000000'; g.fillRect(x, y, w, h);
    g.strokeStyle = on ? (o.kleur || (o.hoofd ? '#29adff' : '#c2c3c7')) : '#5f574f'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, w - 2, h - 2);
  } else {
    g.fillStyle = o.hoofd && on ? (o.kleur || '#38c6ff') : on ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)';
    g.strokeStyle = on ? (o.kleur || 'rgba(255,255,255,0.3)') : 'rgba(255,255,255,0.12)'; g.lineWidth = 1.2;
    g.beginPath(); g.roundRect(x, y, w, h, Math.min(14, h / 2)); g.fill(); g.stroke();
  }
  if (text) label(g, text, x + w / 2, y + h / 2 + 1, o.sz || 15, o.hoofd && on && !retro ? '#05101f' : on ? '#eef3ff' : '#6b7690', 'center', 700);
  const naam = o.naam || text;
  if (on && fn) hits.push({ x, y, w, h, fn, stil: o.stil, naam });
  else if (o.naam) hits.push({ x, y, w, h, fn: null, naam: o.naam + ' (niet beschikbaar)', uit: true });
  if (on && fn && naam && naam === focusNaam) focusRand(g, x, y, w, h);
}
function focusRand(g, x, y, w, h) {
  g.strokeStyle = '#ffd84a'; g.lineWidth = 3;
  if (retro) g.strokeRect(x - 3, y - 3, w + 6, h + 6);
  else { g.beginPath(); g.roundRect(x - 4, y - 4, w + 8, h + 8, Math.min(16, h / 2 + 4)); g.stroke(); }
}
/* ---------- toegankelijke knoppenlaag ---------- */
const knoppenEl = document.getElementById('knoppen'), meldingEl = document.getElementById('melding');
let syncDetail = null;
let focusNaam = null, knoppenSig = '', vorigScherm = '', vorigeMelding = '', syncScherm = '';
function meld(tekst) { if (meldingEl && tekst && tekst !== vorigeMelding) { vorigeMelding = tekst; meldingEl.textContent = tekst; } }
function syncKnoppen() {
  if (!knoppenEl) return;
  const lijst = scherm === 'spel' ? [] : hits.filter(h => h.naam);
  const sig = scherm + '|' + lijst.map(h => h.naam).join('|');
  if (sig === knoppenSig) return;
  knoppenSig = sig;
  const hadFocus = knoppenEl.contains(document.activeElement), oud = focusNaam, oudIndex = [...knoppenEl.children].indexOf(document.activeElement);
  knoppenEl.textContent = '';
  lijst.forEach(h => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = h.naam; if (h.uit) b.setAttribute('aria-disabled', 'true');
    b.addEventListener('focus', () => { focusNaam = h.naam; });
    b.addEventListener('blur', () => { if (focusNaam === h.naam) focusNaam = null; });
    b.addEventListener('click', () => { const nu = hits.find(x => x.naam === h.naam); if (nu && nu.fn) { if (!nu.stil) sfx.klik(); nu.fn(); } });
    knoppenEl.appendChild(b);
  });
  const knop = [...knoppenEl.children];
  if (hadFocus || (scherm !== syncScherm && document.activeElement !== document.body && knop.length && !touchUI)) {
    const nieuwScherm = scherm !== syncScherm || (scherm === 'boek' && !!boekKeuze !== !!syncDetail);
    const doel = (!nieuwScherm && knop.find(b => b.textContent === oud)) || (!nieuwScherm && knop[Math.min(Math.max(oudIndex, 0), knop.length - 1)]) || knop.find(b => b.getAttribute('aria-disabled') !== 'true') || knop[0];
    if (doel) doel.focus({ preventScroll: true });
  }
  if (scherm === 'spel' && hadFocus) cv.focus({ preventScroll: true });
  syncScherm = scherm; syncDetail = boekKeuze;
}
function schermMelding() {
  if (scherm === vorigScherm) return;
  const m = {
    titel: 'Deeltjesstorm. Kies Spelen, de uitdaging van de dag, de werkplaats of het molecuulboek.',
    kaart: 'Kies een level.', werkplaats: 'Werkplaats. Koop upgrades met elektronen.', boek: 'Molecuulboek.',
    pauze: 'Pauze.', spel: 'Het spel loopt. Pijltjes om te bewegen, spatie wisselt van spelkleur, P is pauze.'
  }[scherm];
  if (scherm === 'uitslag' && uitslag) meld(`${uitslag.gewonnen ? 'Level gehaald' : 'Atoom vervallen'}. Score ${uitslag.s.score}. ${uitslag.stars.filter(Boolean).length} sterren.`);
  else if (scherm === 'vraag' && vraag) meld('Herkansing. ' + vraag.q.q);
  else if (m) meld(m);
  vorigScherm = scherm;
}
function iconBtns(g) {
  btn(g, W - 112, 10, 66, 28, retro ? 'Retro' : 'Modern', () => { retro = !retro; save.retro = retro; bewaar(); }, { sz: 12, naam: 'Uiterlijk: ' + (retro ? 'Retro' : 'Modern') + '. Wissel' });
  btn(g, W - 40, 10, 30, 28, '', () => { save.stil = !save.stil; bewaar(); }, { naam: save.stil ? 'Geluid aanzetten' : 'Geluid uitzetten' });
  speaker(g, W - 25, 24, save.stil);
}
function speaker(g, x, y, off) {
  const c = retro ? '#c2c3c7' : '#e8eefc';
  g.fillStyle = c; g.strokeStyle = c; g.lineWidth = 2;
  g.fillRect(x - 8, y - 3, 4, 6);
  g.beginPath(); g.moveTo(x - 4, y - 3); g.lineTo(x + 1, y - 7); g.lineTo(x + 1, y + 7); g.lineTo(x - 4, y + 3); g.fill();
  g.beginPath();
  if (off) { g.moveTo(x + 4, y - 4); g.lineTo(x + 10, y + 4); g.moveTo(x + 10, y - 4); g.lineTo(x + 4, y + 4); }
  else { g.arc(x + 2, y, 5, -0.8, 0.8); g.moveTo(x + 6.2, y - 6.5); g.arc(x + 2, y, 9, -0.8, 0.8); }
  g.stroke();
}
function coinIcon(g, x, y) {
  glow(g, x, y, 10, '#7fe3ff', 0.8);
  g.fillStyle = retro ? '#29adff' : '#bff3ff'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill();
  g.fillStyle = retro ? '#000000' : '#0a2a40'; g.fillRect(x - 2.2, y - 0.8, 4.4, 1.6);
}
function starIcon(g, x, y, r, on) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath();
  if (on) { g.fillStyle = retro ? '#ffec27' : '#ffd84a'; g.fill(); if (!retro) glow(g, x, y, r * 2.2, '#ffcc33', 0.35); }
  else { g.strokeStyle = retro ? '#5f574f' : 'rgba(255,255,255,0.3)'; g.lineWidth = 1.2; g.stroke(); }
}
function dim(g, a) { g.fillStyle = retro ? 'rgba(0,0,0,0.65)' : `rgba(3,6,14,${a || 0.66})`; g.fillRect(0, 0, W, H); }
function header(g, text) { label(g, text, W / 2, 62, 24, '#7fe3ff'); }
function munten(g, x, y, align) {
  const txt = String(save.munten);
  const w = textW(g, txt, 15);
  const cx = align === 'right' ? x - w - 12 : x;
  coinIcon(g, cx, y); label(g, txt, cx + 10, y + 1, 15, '#bff3ff', 'left');
}

/* ---------- scènes ---------- */
function tekenOlifantBezoek(g) {
  // Een achtergrondbezoeker in de golf, zonder hitbox, lading of aanpassing van de vijanden.
  if (!run.olifant || retro || reduce || scherm !== 'spel' || boss) return;
  const t = run.t - 8, duur = 3.2;
  if (run.t <= 8 || run.t >= 8 + duur) return;
  const x = -30 + (W + 60) * t / duur;
  const y = 110 + 14 * Math.sin(Math.PI * t / duur);
  g.save();
  g.globalAlpha = 0.8;
  g.translate(x, y);
  g.rotate(0.13 * Math.sin(t * 14));
  window.SpeelhalOlifant(g, 0, 0, 42);
  g.restore();
}

function drawPlayfield(g) {
  g.save();
  tekenOlifantBezoek(g);
  if (shake > 0 && !reduce) { const k = retro ? 8 : 14; g.translate(Math.round((Math.random() - 0.5) * shake * k), Math.round((Math.random() - 0.5) * shake * k)); }
  items.forEach(it => tile(g, it.x, it.y, it.soort, it.t));
  coins.forEach(c => coinIcon(g, c.x, c.y));
  torens.forEach(tw => drawToren(g, tw));
  if (run) run.wacht.forEach(w => pijl(g, w));
  enemies.forEach(e => {
    if (e.pol) glow(g, e.x, e.y, e.r * 2.3, e.pol > 0 ? POS : NEG, 0.16);
    tekenVijand(g, e, e.frag ? 0.9 : 1);
    if (e.pol && !e.frag && !e.d.ion) badge(g, e.x + e.r * 0.75, e.y - e.r * 0.75, e.pol, 5);
  });
  if (boss) {
    const b = boss, half = b.hp < b.max / 2;
    glow(g, b.x, b.y, 140, half ? '#ff3b6b' : b.def.kleur, 0.35);
    if (!b.dood) {
      if (b.def.eigen === 'ozon') {
        molecule(g, MOL.o3, b.x, b.y, -b.ang * 0.5, b.def.s, b.flash);
        if (!retro) { g.strokeStyle = 'rgba(74,192,255,0.25)'; g.lineWidth = 2; g.beginPath(); g.arc(b.x, b.y, 72, 0, 7); g.stroke(); }
        b.schild.forEach(sh => { if (sh.hp > 0) { ball(g, sh.x, sh.y, 11, 'O'); if (sh.flash > 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(sh.x, sh.y, 11, 0, 7); g.fill(); } badge(g, sh.x + 8, sh.y - 8, sh.i % 2 ? 1 : -1, 4); } });
      } else if (b.def.eigen === 'batterij') drawBatterij(g, b);
      else if (b.def.eigen === 'dna') drawDna(g, b);
      else if (b.def.eigen === 'spoel') drawSpoel(g, b);
      else if (b.def.eigen === 'kern') drawKern(g, b);
      else if (b.def.eigen === 'zwartgat') drawGat(g, b);
      else if (b.def.eigen === 'kristal') drawKristal(g, b);
      else molecule(g, MOL[b.def.mol], b.x, b.y, b.ang, b.def.s, b.flash);
    }
  }
  if (laser) {
    const lx = laser.x, w2 = laser.w, fl = 0.85 + Math.sin(T * 9) * 0.08;
    if (retro) { g.fillStyle = '#00e436'; g.fillRect(lx - w2 / 2, laser.top, w2, laser.y - laser.top); g.fillStyle = '#fff1e8'; g.fillRect(lx - 1, laser.top, 2, laser.y - laser.top); }
    else {
      g.save(); g.globalCompositeOperation = 'lighter';
      const gr = g.createLinearGradient(lx - w2 * 2, 0, lx + w2 * 2, 0);
      gr.addColorStop(0, 'rgba(92,240,122,0)'); gr.addColorStop(0.5, `rgba(92,240,122,${0.55 * fl})`); gr.addColorStop(1, 'rgba(92,240,122,0)');
      g.fillStyle = gr; g.fillRect(lx - w2 * 2, laser.top, w2 * 4, laser.y - laser.top);
      g.fillStyle = `rgba(235,255,240,${0.9 * fl})`; g.fillRect(lx - w2 / 4, laser.top, w2 / 2, laser.y - laser.top);
      g.restore(); glow(g, lx, laser.y, 22, '#5cf07a', 0.8);
    }
  }
  bullets.forEach(b => {
    if (b.stoot) { glow(g, b.x, b.y, 14, P.pol > 0 ? POS : NEG, 0.9); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(b.x, b.y, 3, 0, 7); g.fill(); return; }
    if (b.w === 'fe' && b.zoek) {
      glow(g, b.x, b.y, 12, '#ff8a5c', 0.8);
      g.fillStyle = retro ? '#ffa300' : '#ffd2c0'; g.beginPath(); g.arc(b.x, b.y, 3.2, 0, 7); g.fill(); return;
    }
    const c = b.w === 'na' ? '#ffd27a' : '#e6fbff';
    glow(g, b.x, b.y, 11, b.w === 'na' ? '#ffb020' : '#38c6ff', retro ? .75 : .42);
    if (retro) { g.fillStyle = b.w === 'na' ? '#ffa300' : '#ffec27'; g.fillRect(b.x - 2, b.y - 5, 4, 10); }
    else { g.fillStyle = c; g.beginPath(); g.ellipse(b.x, b.y, 2.4, 6, Math.atan2(b.vy, b.vx) + Math.PI / 2, 0, 7); g.fill(); }
  });
  if (P && (scherm === 'spel' || scherm === 'pauze' || scherm === 'vraag') && !run.dood) {
    if (P.shield > 0) {
      glow(g, P.x, P.y, 50, '#4ff0d0', 0.4);
      g.strokeStyle = retro ? '#00e436' : `rgba(79,240,208,${0.5 + Math.sin(T * 10) * 0.2})`;
      g.lineWidth = 2; g.beginPath(); g.arc(P.x, P.y, 30, 0, 7); g.stroke();
    }
    playerAtom(g, P.x, P.y, T, P.pol, P.inv > 0 && P.roll <= 0, P.roll);
    if (!retro) {
      g.save(); g.lineWidth=2; g.strokeStyle='#05060e'; g.fillStyle='#fff';
      g.beginPath(); g.arc(P.x,P.y,3.8,0,Math.PI*2); g.fill(); g.stroke(); g.restore();
    }
  }
  ebullets.forEach(b => ion(g, b));
  parts.forEach(p => {
    const a = 1 - p.t / p.life;
    if (retro) { g.fillStyle = p.c; const s2 = Math.ceil(p.s * a + 1) * 2; g.fillRect(Math.round(p.x), Math.round(p.y), s2, s2); }
    else { glow(g, p.x, p.y, p.s * 4, p.c, a * (retro ? .60 : .34)); g.globalAlpha = a; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.s * a + 0.5, 0, 7); g.fill(); g.globalAlpha = 1; }
  });
  rings.forEach(r => {
    const k = r.t / 0.45;
    g.strokeStyle = retro ? (r.c ? r.c : '#ffec27') : (r.c || `rgba(255,220,150,1)`);
    g.globalAlpha = retro ? 1 : 1 - k;
    g.lineWidth = retro ? 2 : 3 * (1 - k) + 0.5;
    g.beginPath(); g.arc(r.x, r.y, r.max * k, 0, 7); g.stroke(); g.globalAlpha = 1;
  });
  floats.forEach(f => { g.globalAlpha = retro ? 1 : 1 - f.t / 0.9; label(g, f.text, f.x, f.y, 11, f.col, 'center', 700); g.globalAlpha = 1; });
  g.restore();
  if (flashBom > 0 && !reduce) { g.fillStyle = retro ? '#fff1e8' : `rgba(220,255,190,${flashBom * 0.6})`; if (!retro || flashBom > 0.5) g.fillRect(0, 0, W, H); }
}

function drawDna(g, b) {
  const lijst = b.paren.slice().sort((p, q) => p.diep - q.diep);
  // strengen
  ['y1', 'y2'].forEach((k, n) => {
    g.strokeStyle = retro ? (n ? RC.blauw : RC.rood) : (n ? 'rgba(120,160,255,0.9)' : 'rgba(255,120,120,0.9)'); g.lineWidth = 4; g.beginPath();
    b.paren.forEach((pa, i) => i ? g.lineTo(pa.x, pa[k]) : g.moveTo(pa.x - 10, pa[k]));
    g.stroke();
  });
  lijst.forEach(pa => {
    if (pa.hp <= 0) return;
    const c1 = pa.at ? (retro ? RC.rood : '#ff5a52') : (retro ? RC.groen : '#7ddc5a'), c2 = pa.at ? (retro ? RC.blauw : '#4a7cf0') : (retro ? RC.geel : '#f2c12e');
    const m = (pa.y1 + pa.y2) / 2;
    g.lineWidth = 5; g.strokeStyle = c1; g.beginPath(); g.moveTo(pa.x, pa.y1); g.lineTo(pa.x, m); g.stroke();
    g.strokeStyle = c2; g.beginPath(); g.moveTo(pa.x, m); g.lineTo(pa.x, pa.y2); g.stroke();
    if (pa.flash > 0) { g.strokeStyle = '#ffffff'; g.beginPath(); g.moveTo(pa.x, pa.y1); g.lineTo(pa.x, pa.y2); g.stroke(); }
    glow(g, pa.x, m, 10, pa.at ? POS : NEG, 0.4);
  });
  b.paren.forEach(pa => { ball(g, pa.x, pa.y1, 4, 'O'); ball(g, pa.x, pa.y2, 4, 'N'); });
}
function drawSpoel(g, b) {
  if (b.aan) {
    g.strokeStyle = retro ? RC.oranje : 'rgba(255,184,74,0.35)'; g.lineWidth = 1.5;
    for (let i = 1; i <= 4; i++) { g.beginPath(); g.ellipse(b.x, b.y, 80 + i * 10, 22 + i * 22, 0, 0, 7); g.stroke(); }
    glow(g, b.x, b.y, 120, '#ff8a3c', 0.3);
  }
  g.fillStyle = retro ? RC.grijs : '#8b97ad'; g.fillRect(b.x - 90, b.y - 10, 180, 20);
  for (let i = -70; i <= 70; i += 7) {
    if (retro) { g.fillStyle = RC.oranje; g.fillRect(b.x + i - 2, b.y - 19, 4, 38); }
    else { const gr = g.createLinearGradient(b.x + i - 3, 0, b.x + i + 3, 0); gr.addColorStop(0, '#6e3a12'); gr.addColorStop(0.5, '#ffb066'); gr.addColorStop(1, '#6e3a12'); g.fillStyle = gr; g.beginPath(); g.roundRect(b.x + i - 3, b.y - 19, 6, 38, 3); g.fill(); }
  }
  if (b.flash > 0) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(b.x - 90, b.y - 19, 180, 38); }
  label(g, 'N', b.x - 82, b.y + 1, 13, '#ffffff', 'center', 800); label(g, 'Z', b.x + 82, b.y + 1, 13, '#ffffff', 'center', 800);
  if (b.aan) label(g, 'AAN', b.x, b.y - 32, 11, '#ffd84a', 'center', 800);
}
function drawKern(g, b) {
  glow(g, b.x, b.y, 110, '#c6ff4f', 0.25 + b.fase * 0.1);
  const n = b.deeltjes.length, sc = Math.sqrt(n / 46);
  b.deeltjes.forEach(d => {
    const a = d.a + b.ang * (d.r > 20 ? 1 : -1), x = b.x + Math.cos(a) * d.r * sc, y = b.y + Math.sin(a) * d.r * sc;
    vul(g, x, y, 6, d.p ? '#ff5a52' : '#aab4c4', '#1b2030'); if (retro) g.fillStyle = d.p ? RC.rood : RC.grijs;
    g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
  });
  if (b.flash > 0) { g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(b.x, b.y, 40 * sc, 0, 7); g.fill(); }
}
function drawKristal(g, b) {
  glow(g, b.x, b.y, 140, '#9fd8ff', 0.2);
  g.strokeStyle = retro ? '#5f574f' : 'rgba(191,232,255,0.25)'; g.lineWidth = 1.5;
  b.cellen.forEach(c => { if (c.hp <= 0) return; b.cellen.forEach(q => { if (q.hp > 0 && ((q.k === c.k + 1 && q.rij === c.rij) || (q.rij === c.rij + 1 && q.k === c.k))) { g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(q.x, q.y); g.stroke(); } }); });
  b.cellen.forEach(c => {
    if (c.hp <= 0) return;
    const d = ENEMY[c.na ? 'z-na' : 'z-cl'].ion, r = c.na ? 9 : 11.5;
    vul(g, c.x, c.y, r, d.kleur, '#141a28'); if (retro) g.fillStyle = c.na ? '#83769c' : '#00e436';
    g.beginPath(); g.arc(c.x, c.y, r, 0, 7); g.fill();
    if (c.flash > 0) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(c.x, c.y, r, 0, 7); g.fill(); }
    label(g, c.na ? '+' : '−', c.x, c.y + 1, 11, '#ffffff', 'center', 800);
  });
}
function drawGat(g, b) {
  if (b.straal) {
    const aan = b.straalAan;
    if (retro) { g.fillStyle = aan ? RC.wit : RC.donker; g.fillRect(b.x - (aan ? 14 : 2), b.y, aan ? 28 : 4, H); }
    else { g.fillStyle = aan ? 'rgba(220,200,255,0.75)' : 'rgba(255,255,255,0.18)'; g.fillRect(b.x - (aan ? 14 : 2), b.y, aan ? 28 : 4, H); if (aan) glow(g, b.x, b.y + 200, 120, '#a88cff', 0.4); }
  }
  glow(g, b.x, b.y, 120, '#ff9a3c', 0.35);
  g.save(); g.translate(b.x, b.y);
  for (let i = 0; i < 3; i++) {
    g.strokeStyle = retro ? [RC.oranje, RC.geel, RC.wit][i] : ['rgba(255,140,50,0.8)', 'rgba(255,210,120,0.7)', 'rgba(255,255,230,0.6)'][i];
    g.lineWidth = retro ? 3 : 6 - i * 1.5; g.beginPath(); g.ellipse(0, 0, 70 - i * 12, 16 - i * 3, -0.25, b.ang + i, b.ang + i + Math.PI * 1.6); g.stroke();
  }
  g.fillStyle = '#000000'; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill();
  g.strokeStyle = retro ? RC.geel : 'rgba(255,230,180,0.9)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 31, 0, 7); g.stroke();
  if (b.flash > 0) { g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.stroke(); }
  g.restore();
}
function drawBatterij(g, b) {
  g.save(); g.translate(b.x, b.y); g.rotate(b.rot);
  const w = 132, h = 52;
  if (retro) {
    g.fillStyle = '#5f574f'; g.fillRect(-w / 2, -h / 2, w, h);
    g.fillStyle = '#ffa300'; g.fillRect(0, -h / 2, w / 2, h);
    g.fillStyle = '#1d2b53'; g.fillRect(-w / 2, -h / 2, w / 2, h);
    g.fillStyle = '#c2c3c7'; g.fillRect(w / 2, -9, 8, 18);
  } else {
    const gr = g.createLinearGradient(0, -h / 2, 0, h / 2);
    gr.addColorStop(0, '#5b6478'); gr.addColorStop(0.35, '#d7dde8'); gr.addColorStop(1, '#2a303c');
    g.fillStyle = gr; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 10); g.fill();
    const g2 = g.createLinearGradient(0, -h / 2, 0, h / 2);
    g2.addColorStop(0, '#8a4a10'); g2.addColorStop(0.35, '#ffb84a'); g2.addColorStop(1, '#5a2e06');
    g.fillStyle = g2; g.beginPath(); g.roundRect(4, -h / 2, w / 2 - 4, h, [0, 10, 10, 0]); g.fill();
    g.fillStyle = '#c9d1de'; g.beginPath(); g.roundRect(w / 2 - 2, -9, 10, 18, 3); g.fill();
  }
  if (b.flash > 0) { g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-w / 2, -h / 2, w, h); }
  g.restore();
  const ca = Math.cos(b.rot);
  glow(g, b.x + ca * 66, b.y, 30, POS, 0.7); glow(g, b.x - ca * 66, b.y, 30, NEG, 0.7);
  label(g, '+', b.x + ca * 40, b.y + 1, 22, retro ? '#000000' : '#3a1a00', 'center', 800);
  label(g, '−', b.x - ca * 40, b.y + 1, 22, retro ? '#fff1e8' : '#e8eefc', 'center', 800);
}
function drawToren(g, tw) {
  const dir = tw.kant === 'L' ? -1 : 1, wx = tw.kant === 'L' ? 0 : W;
  glow(g, tw.x, tw.y, 34, tw.pol > 0 ? POS : NEG, 0.3);
  // wandplaat en arm (statief)
  g.fillStyle = retro ? '#5f574f' : '#3a4456'; g.fillRect(tw.kant === 'L' ? 0 : W - 8, tw.y - 24, 8, 48);
  g.fillStyle = retro ? '#c2c3c7' : '#8b97ad'; g.fillRect(Math.min(wx, tw.x), tw.y - 3, Math.abs(tw.x - wx), 6);
  // loop (pipet)
  g.save(); g.translate(tw.x, tw.y); g.rotate(tw.ang);
  g.fillStyle = retro ? '#c2c3c7' : '#cfd8e6'; g.fillRect(0, -3.5, 20, 7);
  g.fillStyle = polCol(tw.pol); g.fillRect(16, -3.5, 4, 7);
  g.restore();
  // klem
  if (retro) { g.fillStyle = tw.flash > 0 ? '#ffffff' : '#5f574f'; g.beginPath(); g.arc(tw.x, tw.y, 11, 0, 7); g.fill(); }
  else {
    const gr = g.createRadialGradient(tw.x - 4, tw.y - 4, 1, tw.x, tw.y, 12);
    gr.addColorStop(0, tw.flash > 0 ? '#ffffff' : '#e6ecf5'); gr.addColorStop(0.4, '#7d889c'); gr.addColorStop(1, '#262d3a');
    g.fillStyle = gr; g.beginPath(); g.arc(tw.x, tw.y, 12, 0, 7); g.fill();
  }
  badge(g, tw.x, tw.y, tw.pol, 5);
  if (tw.hp < tw.max) { g.fillStyle = retro ? '#1d2b53' : 'rgba(255,255,255,0.15)'; g.fillRect(tw.x - 12, tw.y + 16, 24, 3); g.fillStyle = polCol(tw.pol); g.fillRect(tw.x - 12, tw.y + 16, 24 * tw.hp / tw.max, 3); }
}
function pijl(g, w) {
  const c = w.pol ? polCol(w.pol) : (retro ? '#ffec27' : '#ffd84a');
  let x, y, a;
  if (w.kant === 'onder') { x = w.x; y = H - 12; a = -Math.PI / 2; }
  else if (w.kant === 'boven') { x = w.x; y = 12; a = Math.PI / 2; }
  else if (w.kant === 'L') { x = 10; y = w.x; a = 0; }
  else { x = W - 10; y = w.x; a = Math.PI; }
  glow(g, x, y, 22, w.pol > 0 ? POS : w.pol < 0 ? NEG : '#ffcc33', 0.6);
  g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = reduce ? 1 : 0.6 + 0.4 * Math.sin(T * Math.PI * 4);
  g.fillStyle = c; g.beginPath(); g.moveTo(8, 0); g.lineTo(-6, -8); g.lineTo(-6, 8); g.closePath(); g.fill();
  g.restore();
}
function hudSpel(g) {
  const s = run.s;
  label(g, retro ? String(s.score).padStart(7, '0') : s.score.toLocaleString('nl-NL'), 12, 22, 17, '#ffffff', 'left');
  if (run.L.wereld === 9) {
    const zl = (run.zout || []).filter(z => run.t - z.t < 3), som = zl.reduce((a, z) => a + z.d.l, 0);
    label(g, 'Lading: ' + (som > 0 ? '+' + som : som < 0 ? '−' + (-som) : '0'), 12, 66, 13, som > 0 ? polCol(1) : som < 0 ? polCol(-1) : '#9dffb0', 'left', 800);
  }
  if (run.combo >= 2) {
    const m = mult();
    label(g, `Combo ${run.combo} ×${m.toFixed(1).replace('.', ',')}`, 12, 44, 12, run.combo >= 20 ? '#ffd84a' : '#bfe8ff', 'left');
  }
  for (let i = 0; i < P.lives; i++) {
    const x = W - 18 - i * 20, y = 22;
    g.fillStyle = retro ? '#ff004d' : '#ff5a52'; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill();
    g.strokeStyle = retro ? '#29adff' : 'rgba(120,220,255,0.85)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y, 8, 3.5, 0.6, 0, 7); g.stroke();
  }
  for (let i = 0; i < P.bombs; i++) {
    const x = W - 18 - i * 18, y = 44;
    g.fillStyle = retro ? '#00e436' : '#c6ff4f'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
    g.fillStyle = retro ? '#000000' : '#21300a';
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y); g.arc(x, y, 4, k * 2.094 - 0.5, k * 2.094 + 0.5); g.fill(); }
  }
  // pauzeknop
  btn(g, W / 2 - 20, 8, 40, 30, '', () => { scherm = 'pauze'; }, { naam: 'Pauze' });
  g.fillStyle = retro ? '#c2c3c7' : '#e8eefc'; g.fillRect(W / 2 - 6, 16, 4, 14); g.fillRect(W / 2 + 2, 16, 4, 14);

  // wapen en ionenstoot
  const by = H - 18;
  label(g, `${WAPEN[P.wapen].naam.split(' ')[0]} niv. ${P.lvl}`, 12, by - 18, 11, WAPEN[P.wapen].kleur, 'left', 700);
  g.fillStyle = retro ? '#1d2b53' : 'rgba(255,255,255,0.12)'; g.fillRect(12, by - 4, 130, 8);
  const vol = P.sup >= 100;
  g.fillStyle = polCol(P.pol); g.fillRect(12, by - 4, 130 * P.sup / 100, 8);
  if (vol && !reduce) { g.globalAlpha = 0.35 + 0.35 * Math.sin(T * Math.PI * 3); g.fillStyle = '#ffffff'; g.fillRect(12, by - 4, 130, 8); g.globalAlpha = 1; }
  if (vol && !touchUI) label(g, 'E: ionenstoot!', 150, by + 1, 11, '#ffffff', 'left', 700);

  if (touchUI) {
    const pc = polCol(P.pol);
    roundBtn(g, W - 52, H - 160, 28, ' ', pc, wisselLading, false, 'Spelkleur wisselen');
    g.fillStyle = pc; vorm(g, W - 52, H - 160, 12, P.pol);
    roundBtn(g, W - 52, H - 92, 26, String(P.bombs), P.bombs ? (retro ? '#00e436' : '#c6ff4f') : '#5f574f', bom);
    roundBtn(g, W - 116, H - 92, 24, '', vol ? '#ffffff' : '#5f574f', stoot, vol);
  }
  if (msg) {
    g.globalAlpha = Math.min(1, msg.t * 2);
    const lines = wrap(g, msg.text, W - 60, 15, 700);
    const h = lines.length * 22 + 16, y0 = H * 0.42 - h / 2;
    g.fillStyle = retro ? '#000000' : 'rgba(5,10,24,0.72)';
    if (retro) g.fillRect(20, y0, W - 40, h); else { g.beginPath(); g.roundRect(20, y0, W - 40, h, 12); g.fill(); }
    lines.forEach((l, i) => label(g, l, W / 2, y0 + 19 + i * 22, 15, '#ffe9a8', 'center', 700));
    g.globalAlpha = 1;
  }
  if (run.aank && !boss) {
    g.globalAlpha = Math.min(1, run.aank.t * 2);
    g.fillStyle = retro ? '#000000' : 'rgba(5,10,24,0.78)'; const bw = textW(g, run.aank.tekst, 13, 800) + 24;
    if (retro) g.fillRect(W / 2 - bw / 2, 52, bw, 22); else { g.beginPath(); g.roundRect(W / 2 - bw / 2, 52, bw, 22, 8); g.fill(); }
    label(g, run.aank.tekst, W / 2, 64, 13, '#ffd84a', 'center', 800); g.globalAlpha = 1;
  }
  if (boss && !boss.dood && boss.y > -40) {
    const w = W - 40, k = Math.max(0, boss.hp / boss.max);
    label(g, `${boss.naam || boss.def.naam}  ${boss.def.formule}`.trim(), W / 2, 62, 12, '#ffd0dc', 'center', 700);
    g.fillStyle = retro ? '#1d2b53' : 'rgba(255,255,255,0.12)'; g.fillRect(20, 72, w, 6);
    g.fillStyle = retro ? '#ff004d' : '#ff4f7a'; g.fillRect(20, 72, w * k, 6);
  }
}
function roundBtn(g, x, y, r, text, col, fn, gloei, naam) {
  if (gloei) glow(g, x, y, r * 2, '#ffffff', 0.5);
  g.fillStyle = retro ? '#000000' : 'rgba(10,18,36,0.7)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.strokeStyle = col; g.lineWidth = 2.5; g.stroke();
  if (text && text.trim()) label(g, text, x, y + 1, 20, col, 'center', 700);
  else if (text) { /* vorm wordt door de aanroeper getekend */ }
  else { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55); } g.stroke(); }
  hits.push({ x: x - r, y: y - r, w: r * 2, h: r * 2, fn, stil: true });
}

function schermTitel(g) {
  dim(g, 0.45);
  btn(g, 10, 10, 104, 28, '← Speelhal', () => { location.href = '../speelhal/'; }, { sz: 12, naam: 'Terug naar de Speelhal' });
  playerAtom(g, W / 2, 140, T, 0, false, 0);
  label(g, 'DEELTJESSTORM', W / 2, 204, 32, '#7fe3ff');
  label(g, retro ? 'Verborgen in Oefenlab' : 'Een verborgen spel van Oefenlab', W / 2, 232, 12, '#b9c6e4', 'center', 500);
  const eerstOpen = LEVEL.findIndex((L, i) => (i === 0 || save.klaar[LEVEL[i - 1].id]) && !save.klaar[L.id]), speel = () => startLevel(eerstOpen >= 0 ? eerstOpen : 0);
  btn(g, 50, 262, 260, 52, 'SPEEL', speel, { hoofd: true, sz: 20, naam: 'Speel: start meteen het volgende level' });
  const dagRec = save.dag.datum === vandaag() ? save.dag.record : 0;
  btn(g, 50, 324, 127, 46, 'Levelkaart', () => { scherm = 'kaart'; }, { sz: 14 });
  btn(g, 183, 324, 127, 46, 'Dagrecord', () => startLevel(-1), { kleur: '#ffd84a', sz: 14, naam: 'Uitdaging van de dag' });
  if (dagRec) label(g, 'Record vandaag: ' + dagRec.toLocaleString('nl-NL'), W / 2, 382, 11, '#ffd84a', 'center', 600);
  btn(g, 50, 394, 127, 44, 'Werkplaats', () => { scherm = 'werkplaats'; }, { sz: 14 });
  btn(g, 183, 394, 127, 44, 'Molecuulboek', () => { scherm = 'boek'; boekKeuze = null; }, { sz: 14 });
  const A = atoom();
  btn(g, 50, 446, 127, 44, 'Atoom: ' + A.id, () => {
    const open = ATOOM.filter(a => totaalSterren() >= a.sterren), i = open.indexOf(A);
    save.atoom = open[(i + 1) % open.length].id; bewaar();
  }, { sz: 14, naam: `Atoom: ${A.naam}. ${A.uitleg} Wissel` });
  btn(g, 183, 446, 127, 44, STAND[save.stand].naam, () => { save.stand = (save.stand + 1) % 3; bewaar(); }, { sz: 14, naam: 'Stand: ' + STAND[save.stand].naam + '. Wissel' });
  const volgendAtoom = ATOOM.find(a => totaalSterren() < a.sterren);
  para(g, A.naam + ': ' + A.uitleg, W / 2, 508, W - 50, 11, '#bfe8ff', 15);
  if (volgendAtoom) label(g, `${volgendAtoom.naam} speel je vrij met ${volgendAtoom.sterren} sterren (jij: ${totaalSterren()})`, W / 2, 544, 10, '#8fa0c4', 'center', 500);
  munten(g, W / 2 - 20, 570);
  const hulp = touchUI ? 'Sleep om te bewegen. Dubbeltik = ontwijken.' : 'Pijltjes · spatie = spelkleur · Q = bom · E = stoot · Shift = rol';
  para(g, hulp, W / 2, 604, W - 40, 11, '#8fa0c4', 16);
  primary = speel; back = null;
}
function schermKaart(g) {
  dim(g, 0.55);
  header(g, 'Kies een level');
  munten(g, W - 14, 96, 'right');
  label(g, '★ ' + totaalSterren(), 20, 96, 13, '#ffd84a', 'left', 700);
  let y = 118;
  for (let w = kaartPagina * 2; w < kaartPagina * 2 + 2; w++) {
    const wd = WERELD[w];
    if (!wd) break;
    label(g, `Wereld ${w + 1} · ${wd.naam}`, 20, y, 13, wd.later ? '#4b5a7c' : '#bfe8ff', 'left', 700);
    y += 14;
    for (let k = 0; k < 3; k++) {
      const i = w * 3 + k, L = LEVEL[i], x = 20 + k * 110, bw = 100, bh = 96;
      if (!L) { btn(g, x, y, bw, bh, '', null, { uit: true }); label(g, 'Komt nog', x + bw / 2, y + 48, 12, '#4b5570', 'center', 700); continue; }
      const open = i === 0 || save.klaar[LEVEL[i - 1].id];
      btn(g, x, y, bw, bh, '', open ? () => startLevel(i) : null, { uit: !open, kleur: open && !save.klaar[L.id] ? '#38c6ff' : null, naam: `Level ${L.id}, ${L.naam}${L.baas ? ', eindbaas' : ''}, ${(save.sterren[L.id] || []).filter(Boolean).length} van 4 sterren` });
      label(g, L.id, x + bw / 2, y + 16, 12, open ? '#8fa0c4' : '#4b5570', 'center', 700);
      const nm = wrap(g, L.naam, bw - 8, 13, 700);
      nm.forEach((l, j2) => label(g, l, x + bw / 2, y + 36 + j2 * 15, 13, open ? '#ffffff' : '#4b5570', 'center', 700));
      const st = save.sterren[L.id] || [];
      for (let s2 = 0; s2 < 4; s2++) starIcon(g, x + 20 + s2 * 20, y + 70, 6.5, st[s2]);
      if (save.record[L.id]) label(g, save.record[L.id].toLocaleString('nl-NL'), x + bw / 2, y + 86, 10, '#8fa0c4', 'center', 500);
      if (L.baas) label(g, 'baas', x + bw - 8, y + 16, 9, '#ff8aa8', 'right', 700);
    }
    y += 116;
  }
  const pag = Math.ceil(WERELD.length / 2);
  for (let i = 0; i < pag; i++) { g.fillStyle = i === kaartPagina ? '#7fe3ff' : (retro ? '#5f574f' : 'rgba(255,255,255,0.25)'); g.beginPath(); g.arc(W / 2 - (pag - 1) * 9 + i * 18, 382, 4, 0, 7); g.fill(); }
  btn(g, 20, 400, 150, 44, '< Vorige', kaartPagina > 0 ? () => { kaartPagina--; } : null, { uit: kaartPagina === 0, sz: 14 });
  btn(g, 190, 400, 150, 44, 'Volgende >', kaartPagina < pag - 1 ? () => { kaartPagina++; } : null, { uit: kaartPagina >= pag - 1, sz: 14 });

  btn(g, 20, H - 62, 120, 44, 'Terug', () => { scherm = 'titel'; });
  const firstOpen = LEVEL.findIndex((L, i) => (i === 0 || save.klaar[LEVEL[i - 1].id]) && !save.klaar[L.id]);
  primary = () => startLevel(firstOpen >= 0 ? firstOpen : 0); back = () => { scherm = 'titel'; };
}
function schermVraag(g) {
  dim(g, 0.8);
  const v = vraag, q = v.q;
  label(g, 'Herkansing!', W / 2, 56, 26, '#ffd84a');
  para(g, 'Goed antwoord? Dan speel je verder met één leven.', W / 2, 88, W - 40, 12, '#b9c6e4', 16);
  label(g, q.b, W / 2, 118, 11, '#8fa0c4', 'center', 600);
  let y = 142 + para(g, q.q, W / 2, 142, W - 40, 15, '#ffffff', 21, 'center', 700) + 8;
  v.volg.forEach((oi, n) => {
    const tekst = q.o[oi], lines = wrap(g, tekst, W - 80, 13, 600), h = Math.max(46, lines.length * 18 + 16);
    let kleur = null;
    if (v.keuze != null) { if (oi === q.a) kleur = '#9dffb0'; else if (oi === v.keuze) kleur = '#ff8a8a'; }
    btn(g, 20, y, W - 40, h, '', v.keuze == null ? () => kies(oi) : null, { kleur, uit: v.keuze != null && !kleur, naam: `Antwoord ${n + 1}: ${tekst}` });
    label(g, String(n + 1), 36, y + h / 2 + 1, 13, '#8fa0c4', 'center', 700);
    lines.forEach((l, j) => label(g, l, 52, y + h / 2 - (lines.length - 1) * 9 + j * 18 + 1, 13, v.keuze != null && !kleur ? '#6b7690' : '#eef3ff', 'left', 600));
    if (kleur) label(g, oi === q.a ? (retro ? 'GOED' : '✓') : (retro ? 'FOUT' : '✗'), W - 34, y + h / 2 + 1, 14, kleur, 'right', 800);
    y += h + 8;
  });
  if (v.keuze == null) {
    btn(g, 20, H - 62, 140, 44, 'Overslaan', () => { vraag = null; scherm = 'spel'; run.dood = run.t + 0.2; }, { sz: 14 });
    primary = null; back = null;
    return;
  }
  const goed = v.keuze === q.a;
  label(g, goed ? 'Goed! Je speelt verder.' : 'Helaas, dat is niet goed.', W / 2, y + 12, 15, goed ? '#9dffb0' : '#ff8a8a', 'center', 800);
  if (q.u) y += para(g, q.u, W / 2, y + 36, W - 40, 12, '#dbe4f7', 17);
  const verder = () => {
    vraag = null; scherm = 'spel';
    if (goed) { P.lives = 1; P.inv = 3; ebullets = []; } else { run.dood = run.t + 0.2; }
  };
  btn(g, 40, H - 66, W - 80, 48, goed ? 'Verder spelen' : 'Naar de uitslag', verder, { hoofd: true, sz: 16 });
  primary = verder; back = null;
}
function kies(oi) { vraag.keuze = oi; const goed = oi === vraag.q.a; if (goed) sfx.ster(); else sfx.hurt(); meld((goed ? 'Goed! ' : 'Helaas, niet goed. Het goede antwoord is: ' + vraag.q.o[vraag.q.a] + '. ') + (vraag.q.u || '')); }
function schermWerkplaats(g) {
  dim(g, 0.6);
  header(g, 'Werkplaats');
  munten(g, W - 14, 96, 'right');
  if (!retro) label(g, 'Upgrades blijven bewaard.', 20, 96, 12, '#8fa0c4', 'left', 500);
  let y = 114;
  UPGRADE.forEach(u => {
    const n = up(u.id), max = u.prijs.length, prijs = u.prijs[n], kan = n < max && save.munten >= prijs;
    label(g, u.naam, 20, y + 12, 14, '#ffffff', 'left', 700);
    if (!retro) para(g, u.uitleg, 20, y + 29, W - 140, 11, '#9fb0d0', 13, 'left', 500);
    for (let k = 0; k < max; k++) { g.fillStyle = k < n ? (retro ? '#29adff' : '#38c6ff') : (retro ? '#1d2b53' : 'rgba(255,255,255,0.15)'); g.fillRect(W - 100 + k * 18, y + 50, 14, 4); }
    btn(g, W - 100, y + 6, 80, 38, n >= max ? 'Max' : String(prijs), kan ? () => { save.munten -= prijs; save.up[u.id] = n + 1; bewaar(); sfx.pick(); meld(u.naam + ' gekocht.'); } : null, { uit: !kan, hoofd: kan, sz: 13, naam: n >= max ? `${u.naam}: maximaal` : `${u.naam} kopen voor ${prijs} elektronen. ${u.uitleg}` });
    if (n < max) coinIcon(g, W - 108, y + 25);
    y += 60;
  });
  label(g, retro ? 'Wapenervaring' : 'Wapenervaring (groeit door gebruik)', 20, y + 8, 12, '#bfe8ff', 'left', 700);
  y += 20;
  ['na', 'cl', 'fe'].forEach((w, j) => {
    const n = xpNiveau(w), x = save.xp[w] || 0, lo = n ? XP_GRENS[n - 1] : 0, hi = XP_GRENS[n] || x;
    label(g, retro ? w.toUpperCase() : WAPEN[w].naam, 20, y + 10 + j * 22, 11, WAPEN[w].kleur, 'left', 700);
    g.fillStyle = retro ? '#1d2b53' : 'rgba(255,255,255,0.12)'; g.fillRect(150, y + 6 + j * 22, retro ? 100 : 130, 7);
    g.fillStyle = WAPEN[w].kleur; g.fillRect(150, y + 6 + j * 22, (retro ? 100 : 130) * (n >= 5 ? 1 : (x - lo) / (hi - lo)), 7);
    label(g, 'niv. ' + n, W - 16, y + 10 + j * 22, 11, '#ffffff', 'right', 700);
  });
  btn(g, 20, H - 62, 120, 44, 'Terug', () => { scherm = 'titel'; });
  primary = null; back = () => { scherm = 'titel'; };
}
function boekIcoon(g, b, x, y, klein) {
  const k = klein ? 1 : 2.2;
  g.save(); g.translate(x, y); g.scale(klein ? 1 : 1, klein ? 1 : 1);
  const nep = { x: 0, y: 0, ang: T * 0.6, t: T, flash: 0, vx: 0, vy: 60, rot: 0, aan: true, fase: 0, straal: 0 };
  if (b.ion) { g.restore(); ionLabel(g, b.ion.f, b.ion.q, x, y + (klein ? 2 : 0), klein ? 15 : 34, '#ffd84a'); return; }
  if (ENEMY[b.id] && ENEMY[b.id].teken) { g.scale(k * (klein ? 0.9 : 1), k * (klein ? 0.9 : 1)); TEKEN[ENEMY[b.id].teken](g, Object.assign(nep, { d: ENEMY[b.id] })); }
  else if (b.id === 'batterij') { g.scale(klein ? 0.42 : 1, klein ? 0.42 : 1); drawBatterij(g, nep); }
  else if (b.id === 'dna') { g.scale(klein ? 0.22 : 0.9, klein ? 0.5 : 1.2); nep.paren = Array.from({ length: 12 }, (_, i) => { const f = T + i * 0.55; return { i, hp: 1, x: (i - 5.5) * 20, y1: Math.sin(f) * 26, y2: -Math.sin(f) * 26, diep: Math.cos(f), flash: 0, at: i % 3 !== 1 }; }); drawDna(g, nep); }
  else if (b.id === 'spoel') { g.scale(klein ? 0.3 : 1, klein ? 0.5 : 1); drawSpoel(g, nep); }
  else if (b.id === 'kern') { g.scale(klein ? 0.55 : 1.3, klein ? 0.55 : 1.3); nep.ang = T * 0.5; nep.deeltjes = Array.from({ length: 46 }, (_, i) => ({ a: i * 2.39996, r: Math.sqrt(i / 46) * 40, p: i % 2 })); drawKern(g, nep); }
  else if (b.id === 'kristal') { g.scale(klein ? 0.3 : 0.9, klein ? 0.3 : 0.9); const nep2 = { x: 0, y: 0, cellen: [] }; for (let rij = 0; rij < 5; rij++) for (let k = 0; k < 7; k++) nep2.cellen.push({ rij, k, na: (rij + k) % 2 === 0, hp: 1, x: (k - 3) * 26, y: (rij - 2) * 26, flash: 0 }); drawKristal(g, nep2); }
  else if (b.id === 'zwartgat') { g.scale(klein ? 0.38 : 1.1, klein ? 0.38 : 1.1); nep.ang = T * 1.5; drawGat(g, nep); }
  else { const m = MOL[b.baas ? BOSS[b.id].mol : b.id];
    const sc = klein ? (b.id === 'c6h6' || b.id === 'h2so4' ? 0.45 : b.baas ? 0.8 : (b.id === 'rooster' || b.id === 'fe2o3' || b.id === 'cfk' ? 0.6 : 0.75)) : (b.id === 'c6h6' || b.id === 'h2so4' ? 1.1 : b.baas ? 1.6 : 2);
    molecule(g, m, 0, 0, T * 0.6, sc, 0); }
  g.restore();
}
function schermBoek(g) {
  dim(g, 0.6);
  header(g, 'Molecuulboek');
  const n = BOEK.filter(b => save.boek[b.id]).length;
  label(g, `${n} van ${BOEK.length} gevonden`, W / 2, 92, 12, '#8fa0c4', 'center', 500);
  const PER = 20, pag = Math.ceil(BOEK.length / PER);
  BOEK.slice(boekPagina * PER, boekPagina * PER + PER).forEach((b, i) => {
    const col = i % 5, row = Math.floor(i / 5), x = 12 + col * 68, y = 104 + row * 92, has = save.boek[b.id];
    btn(g, x, y, 64, 86, '', has ? () => { boekKeuze = b; meld(`${b.naam}. ${b.weetje}`); } : null, { uit: !has, naam: b.naam });
    if (has) { boekIcoon(g, b, x + 32, y + 36, true); if (!b.ion) label(g, b.formule, x + 32, y + 74, 10, '#ffffff', 'center', 700); }
    else label(g, '?', x + 32, y + 42, 24, '#3b4660', 'center', 700);
  });
  btn(g, 150, H - 62, 92, 44, '<', boekPagina > 0 ? () => { boekPagina--; } : null, { uit: boekPagina === 0, sz: 16 });
  btn(g, 248, H - 62, 92, 44, '>', boekPagina < pag - 1 ? () => { boekPagina++; } : null, { uit: boekPagina >= pag - 1, sz: 16 });
  label(g, `${boekPagina + 1}/${pag}`, 195, H - 74, 10, '#8fa0c4', 'center', 600);
  btn(g, 20, H - 62, 120, 44, 'Terug', () => { scherm = 'titel'; });
  primary = null; back = () => { scherm = 'titel'; };
  if (boekKeuze) {
    const b = boekKeuze;
    hits = [];
    dim(g, 0.85);
    const x = 20, y = 110, w = W - 40, h = 400;
    g.fillStyle = retro ? '#000000' : 'rgba(12,20,40,0.96)'; g.strokeStyle = retro ? '#29adff' : 'rgba(127,227,255,0.5)'; g.lineWidth = 1.5;
    if (retro) { g.fillRect(x, y, w, h); g.strokeRect(x, y, w, h); } else { g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); g.stroke(); }
    boekIcoon(g, b, W / 2, y + 90, false);
    label(g, b.naam, W / 2, y + 180, 22, '#7fe3ff');
    label(g, b.formule, W / 2, y + 208, 16, '#ffffff', 'center', 700);
    para(g, b.weetje, W / 2, y + 240, w - 30, 13, '#dbe4f7', 19);
    btn(g, x + 16, y + h - 112, w - 32, 44, 'Naar het lab: ' + b.lab, () => { location.href = b.url; }, { hoofd: true, sz: 13 });
    btn(g, x + 16, y + h - 58, w - 32, 42, 'Sluiten', () => { boekKeuze = null; });
    primary = null; back = () => { boekKeuze = null; };
  }
}
function schermUitslag(g) {
  const u = uitslag; u.t += 1 / 60;
  dim(g, 0.7);
  label(g, u.gewonnen ? 'Level gehaald!' : 'Atoom vervallen', W / 2, 80, 26, u.gewonnen ? '#9dffb0' : '#ff8a8a');
  label(g, `${u.L.id} · ${u.L.naam}`, W / 2, 112, 13, '#b9c6e4', 'center', 500);
  label(g, u.s.score.toLocaleString('nl-NL'), W / 2, 150, 28, '#ffffff');
  if (u.isRecord && u.s.score > 0) label(g, 'Nieuw record!', W / 2, 180, 13, '#ffd84a', 'center', 700);
  const L = u.L, teksten = ['70% vernietigd', 'Alles vernietigd', 'Geen treffer', L.ster4.tekst];
  const oud = save.sterren[L.id] || [];
  if (L.dag) para(g, 'Morgen staat er een nieuwe uitdaging klaar. Vergelijk je score met je klasgenoten!', W / 2, 230, W - 60, 13, '#dbe4f7', 20);
  else teksten.forEach((t, i) => {
    const y = 214 + i * 34;
    starIcon(g, 40, y, 10, u.stars[i]);
    label(g, t, 62, y + 1, 13, u.stars[i] ? '#ffffff' : '#7d89a8', 'left', 600);
    if (!u.stars[i] && oud[i]) label(g, 'al eerder', W - 24, y + 1, 10, '#8fa0c4', 'right', 500);
  });
  const y2 = 360;
  label(g, `Vernietigd: ${u.pct}%   Max. combo: ${u.s.maxCombo}`, W / 2, y2, 12, '#b9c6e4', 'center', 500);
  label(g, `Ionen gevangen: ${u.s.gevangen}   Kleurduo's: ${u.s.neutraal}`, W / 2, y2 + 20, 12, '#b9c6e4', 'center', 500);
  coinIcon(g, W / 2 - 70, y2 + 48);
  label(g, `+${u.s.munten}` + (u.bonus ? ` en +${u.bonus} sterbonus` : ''), W / 2 - 58, y2 + 49, 13, '#bff3ff', 'left', 700);
  const volgende = u.i >= 0 && u.i + 1 < LEVEL.length && save.klaar[u.L.id] ? u.i + 1 : -1;
  if (u.gewonnen && volgende >= 0) btn(g, 40, 440, W - 80, 50, 'Volgend level', () => startLevel(volgende), { hoofd: true, sz: 17 });
  btn(g, 40, u.gewonnen && volgende >= 0 ? 500 : 440, W - 80, 46, 'Opnieuw', () => startLevel(u.i), { hoofd: !(u.gewonnen && volgende >= 0), sz: 16 });
  btn(g, 40, u.gewonnen && volgende >= 0 ? 556 : 496, (W - 90) / 2, 44, u.i < 0 ? 'Menu' : 'Kaart', () => { scherm = u.i < 0 ? 'titel' : 'kaart'; });
  btn(g, 50 + (W - 90) / 2, u.gewonnen && volgende >= 0 ? 556 : 496, (W - 90) / 2, 44, 'Werkplaats', () => { scherm = 'werkplaats'; });
  primary = u.gewonnen && volgende >= 0 ? () => startLevel(volgende) : () => startLevel(u.i); back = () => { scherm = 'kaart'; };
}
function schermPauze(g) {
  dim(g, 0.7);
  label(g, 'Pauze', W / 2, 200, 30, '#ffffff');
  btn(g, 60, 250, 240, 50, 'Verder', () => { scherm = 'spel'; }, { hoofd: true, sz: 18 });
  btn(g, 60, 312, 240, 44, 'Opnieuw', () => startLevel(run.i));
  btn(g, 60, 366, 240, 44, 'Stoppen', () => { scherm = 'kaart'; run = null; P = null; });
  para(g, touchUI ? 'Sleep = bewegen · kleurknop = wisselen · rond knopje = bom · ster = ionenstoot · dubbeltik = rol'
                  : 'Pijltjes of WASD = bewegen · spatie = spelkleur wisselen · Q = kernreactie · E = ionenstoot · Shift = rol · P = pauze',
       W / 2, 434, W - 50, 12, '#9fb0d0', 18);
  para(g, 'Let op: de spelkleur is een spelregel, geen echte lading. Echte lading staat in de formule, zoals Na⁺.', W / 2, 540, W - 50, 12, '#ffd84a', 18);
  iconBtns(g);
}

function scene(g) {
  hits = []; primary = null; back = null;
  background(g);
  if (run && (scherm === 'spel' || scherm === 'pauze' || scherm === 'uitslag' || scherm === 'vraag')) drawPlayfield(g);
  if (scherm === 'spel') hudSpel(g);
  else if (scherm === 'pauze') { hudSpel(g); hits = []; schermPauze(g); }
  else if (scherm === 'titel') { schermTitel(g); iconBtns(g); }
  else if (scherm === 'kaart') { schermKaart(g); iconBtns(g); }
  else if (scherm === 'werkplaats') { schermWerkplaats(g); iconBtns(g); }
  else if (scherm === 'boek') { schermBoek(g); if (!boekKeuze) iconBtns(g); }
  else if (scherm === 'uitslag') schermUitslag(g);
  else if (scherm === 'vraag') schermVraag(g);
  else if (scherm === 'jacht' && jacht) { parts.forEach(p => { glow(g, p.x, p.y, p.s * 4, p.c, (1 - p.t / p.life) * 0.6); g.fillStyle = p.c; g.fillRect(p.x - 1.5, p.y - 1.5, 3, 3); }); coins.forEach(c => coinIcon(g, c.x, c.y)); floats.forEach(f => label(g, f.text, f.x, f.y, 11, f.col, 'center', 700)); schermJacht(g); }
}

function render() {
  renderScene();
  schermMelding();
  syncKnoppen();
}
function renderScene() {
  if (retro) {
    lctx.setTransform(low.width / W, 0, 0, low.height / H, 0, 0);
    scene(lctx); quantize();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(low, 0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    const step = cv.height / low.height;
    for (let y = 0; y < low.height; y++) ctx.fillRect(0, Math.floor(y * step + step * 0.6), cv.width, Math.max(1, Math.floor(step * 0.35)));
  } else {
    ctx.setTransform(scale, 0, 0, scale, 0, 0); ctx.imageSmoothingEnabled = true;
    scene(ctx);
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  update(dt); render();
  requestAnimationFrame(frame);
}
// testhaak (alleen voor geautomatiseerde controles)
window.__ds = {
  get scherm() { return scherm; }, get run() { return run; }, get P() { return P; }, get save() { return save; },
  start: startLevel, step(dt, n) { for (let i = 0; i < (n || 1); i++) update(dt); render(); },
  set retro(v) { retro = v; }, set scherm(v) { scherm = v; }, toon(b) { boekKeuze = b; },
  raak() { hurt(); }, jacht() { if (!uitslag) uitslag = { gewonnen: true, s: run.s, stars: [0,0,0,0], nieuw: 0, bonus: 0, isRecord: false, L: run.L, i: run.i, pct: 100, t: 0 }; startJacht(); }, get jachtData() { return jacht; }, jump(t) { while (run.q.length && run.q[0].t <= t) run.q.shift().f(); run.t = t; }, god() { P.inv = 1e9; }
};
requestAnimationFrame(frame);
})();
