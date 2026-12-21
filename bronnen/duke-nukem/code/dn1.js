/*
 * Duke Nukem (1991) – episode 1 "Shrapnel City" – HTML5-nabouw
 * Leest de originele shareware-gegevensbestanden (tegels, levels, beelden, geluid).
 * Spelgedrag nagebouwd met de open-source herimplementatie Freenukum
 * (c) Wolfgang Silbermayr, AGPL-3.0-or-later) als naslag; deze JavaScript-versie
 * valt daarom ook onder de AGPL-3.0-or-later.
 * Optionele HQ-sprites: ReDuke Beta 4 (c) K1n9_Duk3.
 */
'use strict';
(() => {
// ---------------------------------------------------------------- data
const RAW = window.DN1_DATA || {};
function bytesOf(name) {
  const s = RAW[name.toUpperCase()];
  if (!s) throw new Error('Bestand ontbreekt: ' + name);
  if (s instanceof Uint8Array) return s;
  const b = atob(s), u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  RAW[name.toUpperCase()] = u;
  return u;
}
const EGA = [[0,0,0],[0,0,170],[0,170,0],[0,170,170],[170,0,0],[170,0,170],[170,85,0],[170,170,170],
  [85,85,85],[85,85,255],[85,255,85],[85,255,255],[255,85,85],[255,85,255],[255,255,85],[255,255,255]];

// --------------------------------------------------------- tile indices
const TW = 16, TH = 16, LW = 128, LH = 90;
const SOLID_START = 192, ANIM_START = 384, OBJECT_START = 672, HERO_START = 822;
const FONT_START = 1062, BORDER_START = 1162, NUMBER_START = 1210, NTILES = 1254;
const BACKGROUND_LIGHT_GREY = 70;
const SOLID_SHOOTABLE_WALL_BRICKS = SOLID_START, SOLID_ELEVATOR = SOLID_START + 23, SOLID_BLACK = SOLID_START + 65;
const SOLID_EXPANDINGFLOOR = SOLID_START + 191, SOLID_CONVEYORBELT_LEFTEND = SOLID_START + 0x1C;
const SOLID_CONVEYORBELT_CENTER = SOLID_CONVEYORBELT_LEFTEND + 4, SOLID_CONVEYORBELT_RIGHTEND = SOLID_CONVEYORBELT_LEFTEND + 6;
const A = ANIM_START, O = OBJECT_START;
const AN = { FLYBOT: A, JUMPBOT: A + 10, CARBOT: A + 34, EXPLOSION: A + 42, FIREWHEEL_OFF: A + 48, FIREWHEEL_ON: A + 64,
  ROBOT: A + 80, BOMBFIRE: A + 90, EXITDOOR: A + 96, BOMB: A + 112, BALL: A + 120, SODA: A + 128, SODAFLY: A + 132,
  CRAWL_L: A + 136, CRAWL_R: A + 140, FAN: A + 156, HELI: A + 176, CAM_L: A + 200, CAM_C: A + 201, CAM_R: A + 202,
  BROKENWALL: A + 203, STONE_L: A + 204, STONE_R: A + 205, STONEWINDOW: A + 206, TELEPORTER: A + 212, MINE: A + 223,
  RABBIT: A + 228, GNOME: A + 240, FENCE: A + 252, WINDOWBG: A + 253, BADGUYSCREEN: A + 260, PROTON: A + 271 };
const OB = { BOX_GREY: O, SPARK: O + 1, ELEVATOR_TOP: O + 5, SHOT: O + 6, BOOT: O + 10, ROCKET: O + 11, CLAMP: O + 18,
  DUST: O + 19, FIRE_R: O + 24, FIRE_L: O + 29, STEAM: O + 34, HOSTILESHOT: O + 39, GUN: O + 43, CHICKEN1: O + 44,
  CHICKEN2: O + 45, GUNFIRE_EL: O + 48, GUNFIRE_ER: O + 49, ARC: O + 50, ARC_HURT: O + 54, FOOTBALL: O + 58,
  JOYSTICK: O + 59, DISK: O + 60, HEALTH: O + 61, NONHEALTH: O + 62, GLOVE: O + 63, ACCESSCARD: O + 64, LASER: O + 65,
  BALLOON: O + 69, MOLECULE: O + 74, ACME: O + 83, MILL: O + 90, SPIKE: O + 95, FLAG: O + 97, BOX_BLUE: O + 100,
  BOX_RED: O + 101, RADIO: O + 102, CARDSLOT: O + 105, GLOVESLOT: O + 114, LETTER: O + 118, NOTEBOOK: O + 123,
  KEY: O + 124, DOOR: O + 128, KEYHOLE_BLACK: O + 136, KEYHOLE: O + 137, SPIKES_UP: O + 148, SPIKES_DOWN: O + 149 };
const HERO = { WALK_L: HERO_START, SHOOT_L: HERO_START + 0x0C, WALK_R: HERO_START + 0x10, SHOOT_R: HERO_START + 0x1C,
  JUMP_L: HERO_START + 0x20, JUMP_R: HERO_START + 0x24, FALL_L: HERO_START + 0x28, FALL_R: HERO_START + 0x2C,
  STAND_L: HERO_START + 0x30, STAND_R: HERO_START + 0x34, SOMER_L: HERO_START + 0x38, SOMER_R: HERO_START + 0x54,
  HANG: HERO_START + 0x70, HANG_SHOOT_L: HERO_START + 0x90, HANG_SHOOT_R: HERO_START + 0x94, CLIMB: HERO_START + 0x98,
  SKEL_L: HERO_START + 0xB0, SKEL_R: HERO_START + 0xB4 };
const KEYCOLORS = ['red', 'green', 'blue', 'pink'];
const KEYNAMES = { red: 'rode', green: 'groene', blue: 'blauwe', pink: 'roze' };
const HOOK_TILES = new Set([380, 381]);
const NUM = { 100: NUMBER_START, 200: NUMBER_START + 2, 500: NUMBER_START + 4, 1000: NUMBER_START + 6,
  2000: NUMBER_START + 8, 5000: NUMBER_START + 10, 10000: NUMBER_START + 12 };

// ------------------------------------------------------------ graphics
const atlas = document.createElement('canvas');
atlas.width = 32 * 16; atlas.height = 40 * 16;
function buildAtlas() {
  const files = [['BACK0', 48, 1], ['BACK1', 48, 0], ['BACK2', 48, 0], ['BACK3', 48, 0], ['SOLID0', 48, 1], ['SOLID1', 48, 0],
    ['SOLID2', 48, 0], ['SOLID3', 48, 0], ['ANIM0', 48, 1], ['ANIM1', 48, 1], ['ANIM2', 48, 1], ['ANIM3', 48, 1],
    ['ANIM4', 48, 1], ['ANIM5', 48, 1], ['OBJECT0', 50, 1], ['OBJECT1', 50, 1], ['OBJECT2', 50, 1], ['MAN0', 48, 1],
    ['MAN1', 48, 1], ['MAN2', 48, 1], ['MAN3', 48, 1], ['MAN4', 48, 1], ['FONT1', 50, 1], ['FONT2', 50, 1],
    ['BORDER', 48, 1], ['NUMBERS', 44, 1]];
  const c = atlas.getContext('2d'), id = c.createImageData(atlas.width, atlas.height), px = id.data;
  let idx = 0;
  for (const [f, n, transp] of files) {
    const d = bytesOf(f + '.DN1'), wb = d[1], h = d[2];
    let p = 3;
    for (let t = 0; t < n; t++, idx++) {
      const cx = (idx % 32) * 16, cy = (idx >> 5) * 16;
      for (let y = 0; y < h; y++) for (let xb = 0; xb < wb; xb++) {
        const m = d[p], b = d[p + 1], g = d[p + 2], r = d[p + 3], it = d[p + 4]; p += 5;
        for (let bit = 0; bit < 8; bit++) {
          const s = 7 - bit;
          const col = ((b >> s) & 1) | (((g >> s) & 1) << 1) | (((r >> s) & 1) << 2) | (((it >> s) & 1) << 3);
          const o = ((cy + y) * atlas.width + cx + xb * 8 + bit) * 4;
          const e = EGA[col];
          px[o] = e[0]; px[o + 1] = e[1]; px[o + 2] = e[2]; px[o + 3] = (!transp || ((m >> s) & 1)) ? 255 : 0;
        }
      }
    }
  }
  c.putImageData(id, 0, 0);
}
function decodePicture(name) {
  const d = bytesOf(name), cv = document.createElement('canvas');
  cv.width = 320; cv.height = 200;
  const c = cv.getContext('2d'), id = c.createImageData(320, 200), px = id.data;
  for (let y = 0; y < 200; y++) for (let x = 0; x < 320; x++) {
    const o = y * 40 + (x >> 3), s = 7 - (x & 7);
    const col = ((d[o] >> s) & 1) | (((d[8000 + o] >> s) & 1) << 1) | (((d[16000 + o] >> s) & 1) << 2) | (((d[24000 + o] >> s) & 1) << 3);
    const e = EGA[col], q = (y * 320 + x) * 4;
    px[q] = e[0]; px[q + 1] = e[1]; px[q + 2] = e[2]; px[q + 3] = 255;
  }
  c.putImageData(id, 0, 0);
  return cv;
}
function patchTitle(cv) { // "NUKUM" -> "NUKEM" (zoals ReDuke /patch)
  const c = cv.getContext('2d'), src = c.getImageData(0, 0, 320, 200);
  const out = c.getImageData(0, 0, 320, 200), s = src.data, o = out.data;
  for (let y = 10; y < 70; y++) {
    for (let x = 239; x < 272; x++) for (let k = 0; k < 4; k++) o[(y * 320 + x) * 4 + k] = s[(y * 320 + 140) * 4 + k];
    for (let x = 104; x < 133; x++) for (let k = 0; k < 4; k++) o[(y * 320 + x + 138) * 4 + k] = s[(y * 320 + x) * 4 + k];
  }
  c.putImageData(out, 0, 0);
}
const backdropCache = {};
function backdrop(n) {
  if (backdropCache[n]) return backdropCache[n];
  const d = bytesOf('DROP' + n + '.DN1'), cv = document.createElement('canvas');
  cv.width = 208; cv.height = 160;
  const c = cv.getContext('2d'), id = c.createImageData(208, 160), px = id.data;
  let p = 3;
  for (let t = 0; t < 130; t++) {
    const cx = (t % 13) * 16, cy = Math.floor(t / 13) * 16;
    for (let y = 0; y < 16; y++) for (let xb = 0; xb < 2; xb++) {
      const b = d[p + 1], g = d[p + 2], r = d[p + 3], it = d[p + 4]; p += 5;
      for (let bit = 0; bit < 8; bit++) {
        const s = 7 - bit, col = ((b >> s) & 1) | (((g >> s) & 1) << 1) | (((r >> s) & 1) << 2) | (((it >> s) & 1) << 3);
        const e = EGA[col], q = ((cy + y) * 208 + cx + xb * 8 + bit) * 4;
        px[q] = e[0]; px[q + 1] = e[1]; px[q + 2] = e[2]; px[q + 3] = 255;
      }
    }
  }
  c.putImageData(id, 0, 0);
  return (backdropCache[n] = cv);
}
let hqSprites = null, hqBorder = null;
function loadHQ() {
  const mk = (k) => new Promise((res) => {
    if (!RAW[k]) return res(null);
    const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null);
    im.src = 'data:image/png;base64,' + RAW[k];
  });
  return Promise.all([mk('HQ_SPRITES.PNG'), mk('HQ_BORDER.PNG')]).then(([a, b]) => { hqSprites = a; hqBorder = b; });
}
function hqIndex(i) {
  if (i >= HERO_START && i < FONT_START) return i - HERO_START;
  if (i >= ANIM_START && i < OBJECT_START) return i - ANIM_START + 240;
  if (i >= OBJECT_START && i < HERO_START) return i - OBJECT_START + 528;
  if (i >= NUMBER_START && i < NTILES) return i - NUMBER_START + 678;
  return -1;
}

// --------------------------------------------------------------- screen
const SCALE = 4;
const canvas = document.getElementById('scherm');
canvas.width = 320 * SCALE; canvas.height = 200 * SCALE;
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;
let useHQ = false;
function drawTile(i, x, y, flip) {
  if (i < 0 || i >= NTILES) return;
  let dx = x * SCALE, dy = y * SCALE;
  if (flip) { ctx.save(); ctx.translate(dx + 64, dy); ctx.scale(-1, 1); dx = 0; dy = 0; }
  let done = false;
  if (useHQ && hqSprites) {
    const h = hqIndex(i);
    if (h >= 0) { ctx.drawImage(hqSprites, (h % 16) * 64, (h >> 4) * 64, 64, 64, dx, dy, 64, 64); done = true; }
    else if (hqBorder && i >= BORDER_START && i < NUMBER_START) {
      const b = i - BORDER_START;
      ctx.drawImage(hqBorder, (b % 24) * 64, Math.floor(b / 24) * 64, 64, 64, dx, dy, 64, 64); done = true;
    }
  }
  if (!done) ctx.drawImage(atlas, (i % 32) * 16, (i >> 5) * 16, 16, 16, dx, dy, 64, 64);
  if (flip) ctx.restore();
}
function drawFontChar(ch, x, y) {
  let i;
  const c = ch.charCodeAt(0);
  if (c >= 32 && c <= 90) i = FONT_START + 10 + (c - 32);
  else if (c >= 97 && c <= 122) i = FONT_START + 69 + (c - 97);
  else i = FONT_START + 67;
  ctx.drawImage(atlas, (i % 32) * 16, (i >> 5) * 16, 8, 8, x * SCALE, y * SCALE, 32, 32);
}
const ACCENTS = { 'é': 'e', 'ë': 'e', 'è': 'e', 'ê': 'e', 'á': 'a', 'à': 'a', 'ä': 'a', 'ï': 'i', 'í': 'i', 'ó': 'o', 'ö': 'o', 'ü': 'u', 'ú': 'u', 'ç': 'c', 'É': 'E', 'Ë': 'E' };
function drawText(t, x, y) {
  let cx = x;
  for (let ch of t) {
    if (ch === '\n') { cx = x; y += 8; continue; }
    ch = ACCENTS[ch] || ch;
    if (ch !== ' ') drawFontChar(ch, cx, y);
    cx += 8;
  }
}
function messageBox(text, cx, cy, topLeft) { // tekst in blauw kader, gecentreerd rond (cx,cy)
  const lines = text.split('\n'), cols = Math.max(...lines.map((l) => l.length)), rows = lines.length;
  const x0 = topLeft ? cx : Math.round(cx - (cols + 2) * 4), y0 = topLeft ? cy : Math.round(cy - (rows + 2) * 4);
  const B = BORDER_START;
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
    let t;
    if (r === 0 && c === 0) t = B + 18; else if (r === 0 && c === cols) t = B + 19;
    else if (r === rows && c === 0) t = B + 20; else if (r === rows && c === cols) t = B + 21;
    else if (r === 0) t = B + 24; else if (c === 0) t = B + 22; else if (r === rows) t = B + 25;
    else if (c === cols) t = B + 23; else t = B + 17;
    drawTile(t, x0 + c * 8, y0 + r * 8);
  }
  drawText(text, x0 + 8, y0 + 8);
}

// ---------------------------------------------------------------- sound
const SOUNDS = {};
let audio = null, soundOn = true;
function parseSounds() {
  for (const f of ['DUKE1.DN1', 'DUKE1-B.DN1']) {
    const raw = bytesOf(f);
    let prev = null;
    for (let i = 1; i <= 24; i++) {
      const off = 16 * i, addr = raw[off] | (raw[off + 1] << 8);
      let name = '';
      for (let k = 4; k < 16; k++) if (raw[off + k]) name += String.fromCharCode(raw[off + k]);
      if (prev) {
        const vals = [];
        for (let a = prev.addr; a + 1 < addr; a += 2) vals.push(raw[a] | (raw[a + 1] << 8));
        SOUNDS[prev.name] = { vals };
      }
      prev = { addr, name };
    }
  }
}
function initAudio() {
  if (audio) { if (audio.state === 'suspended') audio.resume(); return; }
  try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const sr = audio.sampleRate, toneLen = Math.round(sr * 0.0115);
  for (const k in SOUNDS) {
    const v = SOUNDS[k].vals, buf = audio.createBuffer(1, Math.max(1, v.length * toneLen), sr), ch = buf.getChannelData(0);
    let phase = 0, idx = 0;
    for (const div of v) {
      const f = div ? 1193180 / div : 0;
      for (let s = 0; s < toneLen; s++, idx++) {
        if (!f || f > 20000) { ch[idx] = 0; continue; }
        phase += f / sr;
        ch[idx] = (phase % 1) < 0.5 ? 0.12 : -0.12;
      }
    }
    SOUNDS[k].buf = buf;
  }
}
const playing = {};
function playSound(name) {
  if (!soundOn || !audio || !SOUNDS[name] || !SOUNDS[name].buf) return;
  if (playing[name]) { try { playing[name].stop(); } catch (e) { /* */ } }
  const src = audio.createBufferSource();
  src.buffer = SOUNDS[name].buf; src.connect(audio.destination); src.start();
  playing[name] = src;
  src.onended = () => { if (playing[name] === src) delete playing[name]; };
}

// --------------------------------------------------------------- helpers
const rect = (x, y, w, h) => ({ x, y, w, h });
const inter = (a, b) => a.w > 0 && a.h > 0 && b.w > 0 && b.h > 0 && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const touches = (a, b) => inter(rect(a.x, a.y, a.w + 1, a.h + 1), rect(b.x, b.y, b.w + 1, b.h + 1));
const right = (r) => r.x + r.w, bottom = (r) => r.y + r.h;
const idiv = (a, b) => Math.floor(a / b);
const tdiv = (a, b) => Math.trunc(a / b);
class Iter {
  constructor(max) { this.cur = 0; this.max = max; this.cycles = 0; }
  reset(max) { this.cur = 0; this.max = max; this.cycles = 0; }
  next() { this.cur++; if (this.cur >= this.max) { this.cur = 0; this.cycles++; } }
  rewind() { if (this.cur === 0) { this.cur = Math.max(0, this.max - 1); if (this.cycles > 0) this.cycles--; } else this.cur--; }
  first() { return this.cur === 0; }
  rev() { return this.max - 1 - this.cur; }
}
const rnd = (a, b) => a + Math.random() * (b - a);

// ------------------------------------------------------------------ tiles
class Tiles {
  constructor() { this.raw = new Uint16Array(LW * LH); this.eff = new Uint16Array(LW * LH); this.solid = new Uint8Array(LW * LH); }
  inRange(x, y) { return x >= 0 && x < LW && y >= 0 && y < LH; }
  isSolid(x, y, def) { return this.inRange(x, y) ? this.solid[y * LW + x] === 1 : def; }
  setSolid(x, y, v) { if (this.inRange(x, y)) this.solid[y * LW + x] = v ? 1 : 0; }
  getEff(x, y) { return this.inRange(x, y) ? this.eff[y * LW + x] : 0; }
  setEff(x, y, v) { if (this.inRange(x, y)) this.eff[y * LW + x] = v; }
  collides(r) {
    if (r.x < 0 || r.y < 0 || right(r) >= LW * TW || bottom(r) >= LH * TH) return true;
    const l = idiv(r.x, TW), rr = idiv(right(r), TW) + 1, t = idiv(r.y, TH), b = idiv(bottom(r), TH) + 1;
    for (let i = l; i < rr; i++) for (let j = t; j < b; j++)
      if (this.isSolid(i, j, true) && inter(r, rect(i * TW, j * TH, TW, TH))) return true;
    return false;
  }
  pushV(r, off) {
    if (!off) return 0;
    r.y += off;
    if (!this.collides(r)) return off;
    const a = Math.abs(off), d = off / a;
    for (let i = 0; i < a; i++) { r.y -= d; if (!this.collides(r)) return i * d; }
    return 0;
  }
  pushH(r, off) {
    if (!off) return 0;
    r.x += off;
    if (!this.collides(r)) return off;
    const a = Math.abs(off), d = off / a;
    for (let i = 0; i < a; i++) { r.x -= d; if (!this.collides(r)) return i * d; }
    return 0;
  }
  standsPartially(r) {
    if (bottom(r) % TH) return false;
    const j = bottom(r) / TH;
    for (let i = idiv(r.x, TW); i < 1 + idiv(right(r), TW); i++) {
      if (this.isSolid(i, j, true)) {
        const L = i * TW, R = L + TW;
        if ((L < right(r) && R >= right(r)) || (L <= r.x && R > r.x)) return true;
      }
    }
    return false;
  }
  standsCompletely(r) {
    if (bottom(r) % TH) return false;
    const j = bottom(r) / TH;
    for (let i = idiv(r.x, TW); i < idiv(right(r) + 1, TW) + 1; i++) if (!this.isSolid(i, j, true)) return false;
    return true;
  }
  fallDown(r, dist) {
    if (this.collides(r) || this.standsPartially(r)) return 0;
    for (let i = 0; i < dist; i++) { r.y++; if (this.standsPartially(r)) return i; }
    return dist;
  }
  pushStanding(r, off, grav) {
    if (this.collides(r)) return false;
    this.fallDown(r, grav);
    const stood = this.standsCompletely(r);
    r.x += off;
    if (this.collides(r)) { r.x -= off; return false; }
    if (stood && this.standsCompletely(r)) return true;
    if (stood) { r.x -= off; return false; }
    return true;
  }
}

// ------------------------------------------------------------------ hero
class Hero {
  constructor() { this.resetAll(); }
  resetAll() {
    this.pos = rect(0, 0, TW, TH * 2);
    this.score = 0; this.life = 8; this.dead = false; this.firepower = 1; this.inv = new Set();
    this.resetForLevel();
  }
  resetForLevel() {
    this.dir = 1; for (const k of KEYCOLORS) this.inv.delete('key_' + k);
    this.letters = null; this.immunity = 0; this.hidden = false; this.walking = false; this.shooting = false;
    this.state = 'fall'; this.frame = new Iter(4); this.somersault = false; this.getsHurt = false; this.climbFrame = 0;
  }
  enterLevel(x, y) { this.pos.x = x; this.pos.y = y; this.resetForLevel(); }
  hurt(n) { if (this.life < n) this.dead = true; else this.life -= n; }
  heal(n) { if (!this.dead) this.life = Math.min(8, this.life + n); }
  pickLetter(l) {
    const order = ['D', 'U', 'K', 'E'];
    if (l === 'D') this.letters = 'D';
    else if (this.letters && order.indexOf(this.letters) === order.indexOf(l) - 1) this.letters = l;
    else this.letters = null;
    return this.letters === 'E';
  }
  render(g) {
    if (this.hidden || (this.immunity % 2)) return;
    const x = this.pos.x - 8, y = this.pos.y;
    let t;
    if (this.immunity === 16) t = this.dir < 0 ? HERO.SKEL_L : HERO.SKEL_R;
    else switch (this.state) {
      case 'stand': t = this.shooting ? (this.dir < 0 ? HERO.SHOOT_L : HERO.SHOOT_R) : (this.dir < 0 ? HERO.STAND_L : HERO.STAND_R); break;
      case 'walk': t = (this.dir < 0 ? HERO.WALK_L : HERO.WALK_R) + 4 * this.frame.cur; break;
      case 'jump': t = this.somersault ? (this.dir < 0 ? HERO.SOMER_L : HERO.SOMER_R) + 4 * Math.floor(this.frame.cur / 2) : (this.dir < 0 ? HERO.JUMP_L : HERO.JUMP_R); break;
      case 'hang': t = this.shooting ? (this.dir < 0 ? HERO.HANG_SHOOT_L : HERO.HANG_SHOOT_R) : HERO.HANG + 4 * (this.walking ? this.frame.cur % 8 : 0); break;
      case 'climb': t = HERO.CLIMB + 4 * Math.min(5, this.climbFrame); break;
      default: t = this.dir < 0 ? HERO.FALL_L : HERO.FALL_R;
    }
    drawTile(t, x, y); drawTile(t + 1, x + 16, y); drawTile(t + 2, x, y + 16); drawTile(t + 3, x + 16, y + 16);
  }
  jump(g) {
    if (this.state === 'hang') { this.state = 'fall'; return; }
    if (g.tiles.standsPartially(this.pos)) {
      this.somersault = this.inv.has('boot') && this.walking && Math.random() < 0.2;
      this.switchState(g, 'jump'); this.frame.reset(9);
    }
  }
  switchState(g, s) {
    const old = this.state;
    if (old === s) return;
    if ((old === 'jump' || old === 'fall') && s === 'stand') {
      g.add('anim', this.pos.x, this.pos.y + TH, 'dust'); g.sound('PLAYERLAND');
    }
    if (s === 'jump') g.sound('PLAYERJUMP');
    if (s === 'walk') this.frame.reset(4);
    this.state = s;
  }
  canHang(g, r) {
    if (!this.inv.has('clamp') || r.y % TH) return false;
    const j = r.y / TH - 1;
    for (let i = idiv(r.x, TW); i <= idiv(right(r) - 1, TW); i++) if (HOOK_TILES.has(g.tiles.getEff(i, j))) return true;
    return false;
  }
  tryClimb(g) {
    if (this.state !== 'hang') return false;
    const r = rect(this.pos.x, this.pos.y - TH * 3, TW, TH * 2);
    if (r.y < 0 || g.tiles.collides(r)) return false;
    this.state = 'climb'; this.climbFrame = 0; this.climbTarget = r.y; g.sound('CLINGHOOKS');
    return true;
  }
  act(g) {
    if (this.immunity > 0) this.immunity--;
    if (!this.immunity && this.getsHurt) {
      this.immunity = 16; this.hurt(1); g.sound('PLAYERHIT');
      if (this.state === 'jump') this.switchState(g, 'fall');
    }
    const T = g.tiles;
    if (this.state === 'climb') {
      this.climbFrame++;
      if (this.climbFrame >= 6) { this.pos.y = this.climbTarget; this.state = 'stand'; }
      return;
    }
    if (this.state === 'hang') {
      if (g.input.down) { this.state = 'fall'; }
      else {
        if (this.walking) {
          const n = rect(this.pos.x + 8 * this.dir, this.pos.y, TW, TH * 2);
          if (!T.collides(n) && this.canHang(g, n)) { this.pos.x = n.x; this.frame.next(); }
        }
        if (!this.canHang(g, this.pos)) this.state = 'fall';
        return;
      }
    }
    switch (this.state) {
      case 'stand':
        if (T.standsPartially(this.pos)) { if (this.walking) this.switchState(g, 'walk'); } else this.switchState(g, 'fall');
        break;
      case 'walk':
        if (!T.standsPartially(this.pos)) this.switchState(g, 'fall'); else if (!this.walking) this.switchState(g, 'stand');
        break;
      case 'fall':
        if (T.standsPartially(this.pos)) this.switchState(g, this.walking ? 'walk' : 'stand');
        break;
      case 'jump':
        if (this.frame.cycles > 0) this.switchState(g, 'fall');
        break;
    }
    if (this.walking) {
      const moved = T.pushH(this.pos, 8 * this.dir);
      if (moved && T.standsPartially(this.pos)) g.sound('WALKING');
    }
    switch (this.state) {
      case 'walk': this.frame.next(); break;
      case 'jump': {
        const prof = this.inv.has('boot') ? [15, 13, 11, 9, 7, 5, 3, 1, 0] : [13, 11, 9, 7, 5, 3, 0, 0, 0];
        const dist = prof[this.frame.cur];
        const moved = T.pushV(this.pos, -dist);
        this.frame.next();
        if (moved !== -dist) {
          if (this.canHang(g, this.pos)) { this.state = 'hang'; this.frame.reset(8); g.sound('CLINGHOOKS'); }
          else { this.switchState(g, 'fall'); g.sound('HITHEAD'); }
        }
        break;
      }
      case 'fall': T.pushV(this.pos, 8); break;
    }
  }
}

// ---------------------------------------------------------------- shots
class Shot {
  constructor(x, y, dir) {
    this.pos = rect(x + TW - 2 + dir * 4, y + TH - 12, 4, 12);
    this.alive = true; this.dir = dir; this.counter = 0; this.countdown = 2;
  }
  act(g) {
    this.counter = (this.counter + 1) % 4;
    if (this.countdown === 1) { this.alive = false; this.countdown = 0; }
    const xs = g.hero.pos.x - TW * 13 / 2, xe = g.hero.pos.x + g.hero.pos.w + TW * 13 / 2;
    if (this.countdown >= 2) {
      this.push(g, 8 * this.dir); this.push(g, 8 * this.dir);
      if (this.pos.x < xs || this.pos.x > xe) this.countdown = 1;
    }
  }
  push(g, off) {
    if (this.countdown >= 2) {
      this.pos.x += off;
      if (g.processShot(this.pos)) this.countdown = 1;
    }
    if (this.countdown >= 2 && g.tiles.collides(this.pos)) {
      this.countdown = 1;
      g.add('anim', this.pos.x + 2 - 8, this.pos.y, 'explosion');
    }
  }
  render() { if (this.alive) drawTile(OB.SHOT + this.counter, this.pos.x + 2 - 8, this.pos.y); }
}

// ---------------------------------------------------------------- actors
class Actor {
  constructor(x, y, w = TW, h = TH) { this.pos = rect(x, y, w, h); this.alive = true; }
  act() {}
  render() {}
  canShot() { return false; }
  shot() { return false; }
  fg() { return true; }
  hurts() { return false; }
  actsInvisible() { return false; }
  canMsg() { return false; }
  msg() {}
  bg() { return 'empty'; }
  canInteract() { return false; }
  interactStart() {}
  interactEnd() {}
}
const hitsHero = (a, g) => inter(a.pos, g.hero.pos);

class BgAnim extends Actor {
  constructor(x, y, tile, n) { super(x, y); this.tile = tile; this.f = new Iter(n); }
  act() { this.f.next(); }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  fg() { return false; }
}
class StaticBg extends BgAnim {
  constructor(x, y, tile, bg) { super(x, y, tile, 1); this.bgs = bg; }
  bg() { return this.bgs || 'empty'; }
}
class Fence extends Actor {
  render() { drawTile(AN.FENCE, this.pos.x, this.pos.y); }
  fg() { return false; }
}
class Water extends Actor {
  constructor(x, y) { super(x, y); this.t = Math.random() * 10; }
  act() { this.t++; }
  actsInvisible() { return true; }
}
class Item extends Actor {
  constructor(x, y, type) {
    super(x, y); this.type = type;
    const map = { accesscard: [OB.ACCESSCARD, 1], boot: [OB.BOOT, 1], boxblue: [OB.BOX_BLUE, 1], boxgrey: [OB.BOX_GREY, 1],
      boxred: [OB.BOX_RED, 1], chicken2: [OB.CHICKEN2, 1], chicken1: [OB.CHICKEN1, 1], clamp: [OB.CLAMP, 1], disk: [OB.DISK, 1],
      flag: [OB.FLAG, 3], football: [OB.FOOTBALL, 1], fulllife: [OB.MOLECULE, 8], glove: [OB.GLOVE, 1], gun: [OB.GUN, 1],
      joystick: [OB.JOYSTICK, 1], D: [OB.LETTER, 1], U: [OB.LETTER + 1, 1], K: [OB.LETTER + 2, 1], E: [OB.LETTER + 3, 1],
      radio: [OB.RADIO, 3], soda: [AN.SODA, 4] };
    const k = type.split(':')[0];
    [this.tile, this.n] = map[k];
    this.f = new Iter(this.n);
  }
  act(g) {
    this.f.next();
    if (!g.tiles.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH) + 1, true)) this.pos.y += 8;
    if (hitsHero(this, g)) this.touched(g);
  }
  give(g, pts, snd) { this.alive = false; g.hero.score += pts; g.add('score', this.pos.x, this.pos.y, pts); g.sound(snd); }
  touched(g) {
    const h = g.hero, t = this.type;
    if ('DUKE'.includes(t) && t.length === 1) {
      const done = h.pickLetter(t);
      if (done) { this.give(g, 500, 'GETDUKESND'); h.score += 10000; g.add('score', this.pos.x, this.pos.y - 16, 10000); g.bonus.add('duke'); }
      else this.give(g, 500, 'GETBONUSOBJ');
      return;
    }
    switch (t) {
      case 'fulllife': h.life = 8; this.give(g, 1000, 'GETPOWERUP'); g.hint(4); break;
      case 'gun': h.firepower = Math.min(4, h.firepower + 1); this.give(g, 1000, 'SPECIALITEM'); break;
      case 'accesscard': h.inv.add('accesscard'); this.give(g, 1000, 'SPECIALITEM'); break;
      case 'glove': h.inv.add('glove'); this.give(g, 1000, 'SPECIALITEM'); break;
      case 'boot': h.inv.add('boot'); this.give(g, 1000, 'SPECIALITEM'); break;
      case 'clamp': h.inv.add('clamp'); this.give(g, 1000, 'SPECIALITEM'); break;
      case 'football': this.give(g, 100, 'GETBONUSOBJ'); break;
      case 'disk': this.give(g, 5000, 'GETBONUSOBJ'); break;
      case 'joystick': this.give(g, 2000, 'GETBONUSOBJ'); break;
      case 'radio': case 'flag': this.give(g, [100, 2000, 5000][this.f.cur], 'GETBONUSOBJ'); break;
      case 'soda': h.heal(1); this.give(g, 200, 'GETFOODITEM'); g.hint(2); break;
      case 'chicken1': h.heal(1); this.give(g, 100, 'GETFOODITEM'); g.hint(3); break;
      case 'chicken2': h.heal(2); this.give(g, 200, 'GETFOODITEM'); g.hint(3); break;
    }
  }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  canShot() { return /^box|^chicken1$|^soda$/.test(this.type); }
  shot(g) {
    const [k, c] = this.type.split(':'), x = this.pos.x, y = this.pos.y;
    if (k.startsWith('box')) {
      this.alive = false;
      if (c === 'balloon') g.add('balloon', x, y - TH);
      else if (c === 'bomb') g.add('bomb', x, y);
      else if (c && c !== 'nothing') g.add('item', x, y, c);
      g.firework(x, y, 4); g.sound('BOXEXPLODE');
      return true;
    }
    if (k === 'chicken1') { this.alive = false; g.add('item', x, y, 'chicken2'); return true; }
    if (k === 'soda') { this.alive = false; g.add('sodafly', x, y); return true; }
    return false;
  }
  bg() { return 'left'; }
}
class SingleAnim extends Actor {
  constructor(x, y, type) {
    super(x, y);
    const m = { bombfire: [AN.BOMBFIRE, 6, true], explosion: [AN.EXPLOSION, 6, false], dust: [OB.DUST, 5, false],
      steam: [OB.STEAM, 5, false], robotgone: [AN.ROBOT + 3, 7, false, 'explosion'] };
    [this.tile, this.n, this.hurt, this.then] = m[type];
    this.f = new Iter(this.n);
  }
  act(g) { this.f.next(); if (this.f.cycles > 0) { this.alive = false; if (this.then) g.add('anim', this.pos.x, this.pos.y, this.then); } }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  fg() { return false; }
  hurts(g) { return this.hurt && hitsHero(this, g); }
  actsInvisible() { return true; }
}
class Particle extends Actor {
  constructor(x, y, col) {
    super(x, y, 8, 8); this.tile = OB.SPARK + col; this.cd = 20; this.vs = rnd(-0.75, 0.3); this.hs = rnd(-0.5, 0.5);
  }
  act() {
    if (this.cd > 0) { this.cd--; this.pos.x += Math.trunc(16 * this.hs); this.pos.y += Math.trunc(16 * this.vs); this.vs += 0.1; }
    else this.alive = false;
  }
  render() { drawTile(this.tile, this.pos.x, this.pos.y); }
  actsInvisible() { return true; }
}
class Score extends Actor {
  constructor(x, y, pts) { super(x, y); this.tile = typeof pts === 'number' ? NUM[pts] : pts; this.cd = 40; }
  act() { this.cd--; this.pos.y--; if (this.cd <= 0) this.alive = false; }
  render() { drawTile(this.tile, this.pos.x, this.pos.y); }
  actsInvisible() { return true; }
}
class Robot extends Actor {
  constructor(x, y) { super(x, y); this.dir = -1; this.f = new Iter(3); }
  act(g) {
    this.f.next();
    const T = g.tiles, tx = idiv(this.pos.x, TW), ty = idiv(this.pos.y, TH);
    if (!T.isSolid(tx, ty + 1, false)) this.pos.y += 8;
    else if (this.f.first()) {
      let d = this.dir < 0 ? -1 : 2;
      const nx = idiv(this.pos.x + d * 8, TW);
      if (T.inRange(nx, ty) && !T.isSolid(nx, ty, true) && T.isSolid(nx, ty + 1, false)) {
        this.pos.x += (d === 2 ? 1 : -1) * 8;
      } else { this.dir = -this.dir; this.pos.x += (d === 2 ? -1 : 1) * 8; }
    }
  }
  render() { drawTile(AN.ROBOT, this.pos.x, this.pos.y); }
  canShot() { return true; }
  shot(g) { g.hero.score += 100; g.add('anim', this.pos.x, this.pos.y, 'robotgone'); g.sound('SMALLDEATH'); this.alive = false; return true; }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'left'; }
}
class TankBot extends Actor {
  constructor(x, y) { super(x, y, TW * 2, TH); this.dir = -1; this.tile = AN.CARBOT; this.f = new Iter(4); this.st = 0; }
  act(g) {
    this.f.next();
    const T = g.tiles, ty = idiv(this.pos.y, TH);
    if (!T.isSolid(idiv(this.pos.x, TW), ty + 1, true)) this.pos.y += 8;
    else {
      let d = this.dir < 0 ? -1 : 4;
      const nx = idiv(this.pos.x + d * 8, TW);
      if (!T.isSolid(nx, ty, true) && T.isSolid(nx, idiv(this.pos.y + TH, TH), true)) {
        if (d > 0) d = 1;
        this.pos.x += Math.trunc(d * 8 * 0.7);
      } else {
        this.dir = -this.dir; if (d > 0) d = 1; d = -d;
        this.pos.x += d * 8; this.tile += 4 * d;
        g.add('hostileshot', this.pos.x, this.pos.y - 6, this.dir); g.sound('ENEMYSHOT');
      }
    }
    if (this.st === 1 && this.f.first()) g.add('anim', this.pos.x + 8, this.pos.y - TH, 'steam');
  }
  render() { const t = this.tile + (this.f.cur >> 1) * 2; drawTile(t, this.pos.x, this.pos.y); drawTile(t + 1, this.pos.x + 16, this.pos.y); }
  canShot() { return true; }
  shot(g) {
    if (this.st === 0) this.st = 1;
    else if (this.st === 1) {
      g.add('anim', this.pos.x + 8, this.pos.y, 'explosion'); g.firework(this.pos.x, this.pos.y, 4);
      g.hero.score += 2500; g.sound('SMALLDEATH'); this.st = 2; this.alive = false;
    }
    return true;
  }
  hurts(g) { return hitsHero(this, g); }
}
class WallCrawler extends Actor {
  constructor(x, y, side) { super(x, y); this.side = side; this.up = true; this.tile = side < 0 ? AN.CRAWL_L : AN.CRAWL_R; this.f = new Iter(4); }
  act(g) {
    const T = g.tiles, tx = idiv(this.pos.x, TW);
    if (this.up) {
      this.f.next();
      const ty = idiv(this.pos.y - 1, TH);
      if (T.isSolid(tx, ty, true) || !T.isSolid(tx + this.side, ty, true)) { this.pos.y++; this.up = false; } else this.pos.y--;
    } else {
      this.f.rewind();
      const ty = idiv(bottom(this.pos) + 1, TH);
      if (T.isSolid(tx, ty, true) || !T.isSolid(tx + this.side, ty, true)) { this.pos.y--; this.up = true; } else this.pos.y++;
    }
  }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  canShot() { return true; }
  shot(g) {
    this.alive = false; g.hero.score += 100;
    g.add('anim', this.pos.x, this.pos.y, 'steam'); g.add('anim', this.pos.x, this.pos.y, 'explosion'); g.sound('SMALLDEATH');
    return true;
  }
  hurts(g) { return hitsHero(this, g); }
  bg() { return this.side < 0 ? 'right' : 'left'; }
}
class FireWheel extends Actor {
  constructor(x, y) { super(x, y); this.dir = -1; this.tile = AN.FIREWHEEL_OFF; this.c = 0; this.f = new Iter(4); this.shotN = 0; this.on = false; }
  act(g) {
    if (this.shotN === 2) {
      g.add('anim', this.pos.x + 8, this.pos.y, 'explosion'); g.firework(this.pos.x, this.pos.y, 8); g.hero.score += 2500;
      this.alive = false; return;
    }
    this.c++;
    if (this.c % 2 === 1) this.f.next();
    if (this.c === 50) { this.c = 0; this.on = !this.on; this.tile = this.on ? AN.FIREWHEEL_ON : AN.FIREWHEEL_OFF; }
    if (!g.tiles.pushStanding(this.pos, this.dir * 4, 8)) this.dir = -this.dir;
    if (this.shotN === 1 && this.f.first()) g.add('anim', this.pos.x + 8, this.pos.y - TH, 'steam');
  }
  render() {
    const x = this.pos.x - 8, y = this.pos.y - 16, f = this.f.cur * 4;
    drawTile(this.tile + f, x, y); drawTile(this.tile + f + 1, x + 16, y); drawTile(this.tile + f + 2, x, y + 16); drawTile(this.tile + f + 3, x + 16, y + 16);
  }
  canShot() { return true; }
  shot(g) { if (!this.on && this.shotN < 2) { this.shotN++; if (this.shotN === 2) g.sound('SMALLDEATH'); } return true; }
  hurts(g) { return this.shotN < 2 && hitsHero(this, g); }
  bg() { return 'left'; }
}
const BALL_PATH = [[128,0],[128,0],[128,0],[128,0],[128,0],[128,0],[128,0],[128,0],[128,0],[128,8],[120,16],[112,24],[96,32],[80,32],
  [64,24],[56,16],[48,8],[48,0],[56,-8],[64,-16],[80,-24],[96,-24],[112,-16],[120,-8],[128,0],[128,8],[136,16],[144,24],[160,32],
  [176,32],[192,24],[200,16],[208,8],[208,0],[200,-8],[192,-16],[176,-24],[160,-24],[144,-16],[136,-8]];
class FlyingBall extends Actor {
  constructor(x, y, i) {
    super(x, y); this.bx = x; this.by = y; this.f = new Iter(24); this.p = new Iter(BALL_PATH.length);
    for (let k = 0; k < i; k++) { this.f.next(); this.p.next(); }
    const o = BALL_PATH[this.p.cur]; this.pos.x = x + o[0]; this.pos.y = y + o[1];
  }
  act() { const o = BALL_PATH[this.p.cur]; this.pos.x = this.bx + o[0]; this.pos.y = this.by + o[1]; this.f.next(); this.p.next(); }
  render() { drawTile(AN.BALL + Math.floor(this.f.cur / 3), this.pos.x, this.pos.y); }
  canShot() { return true; }
  shot(g) { g.hero.score += 1000; g.firework(this.pos.x, this.pos.y, 4); g.sound('SMALLDEATH'); this.alive = false; return true; }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'left'; }
  actsInvisible() { return true; }
}
class Camera extends Actor {
  constructor(x, y) { super(x, y); this.tile = AN.CAM_C; }
  act(g) { const hx = g.hero.pos.x; this.tile = hx - 1 > this.pos.x ? AN.CAM_R : hx + 1 < this.pos.x ? AN.CAM_L : AN.CAM_C; }
  render() { drawTile(this.tile, this.pos.x, this.pos.y); }
  canShot() { return true; }
  shot(g) {
    this.alive = false; g.hero.score += 100; g.add('score', this.pos.x, this.pos.y, 100);
    g.add('anim', this.pos.x, this.pos.y, 'explosion'); g.sound('SMALLDEATH'); g.camerasShot++;
    return true;
  }
  fg() { return false; }
  bg() { return 'below'; }
}
class HostileShot extends Actor {
  constructor(x, y, dir) { super(x, y); this.dir = dir; this.tile = dir < 0 ? OB.HOSTILESHOT : OB.HOSTILESHOT + 2; this.f = new Iter(2); }
  act(g) {
    this.pos.x += TW * this.dir;
    const tx = idiv(this.pos.x, TW), ty = idiv(this.pos.y, TH);
    this.alive = g.tiles.inRange(tx, ty) && !g.tiles.isSolid(tx, ty, true);
    this.f.next();
  }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  hurts(g) { return hitsHero(this, g); }
  actsInvisible() { return true; }
}
const JUMP_PROFILE = [[10,36],[16,16],[0,8],[8,4],[0,2],[8,1],[0,1],[8,0],[0,0],[8,0],[0,0],[8,-1],[0,-1]];
class JumpBot extends Actor {
  constructor(x, y) { super(x, y - TH, TW * 2, TH * 2); this.dir = -1; this.tile = AN.JUMPBOT; this.f = new Iter(10); this.steam = new Iter(8); this.st = 'fall'; this.hp = 0; }
  face(g) { const hx = g.hero.pos.x + 8, bx = this.pos.x + 16; if (hx < bx) this.dir = -1; else if (hx > bx) this.dir = 1; }
  act(g) {
    const f = this.f;
    switch (this.st) {
      case 'standShot': if (f.first()) { this.st = 'load'; f.reset(1); this.face(g); } break;
      case 'load': if (f.first()) { this.st = 'fire'; f.reset(1); } break;
      case 'fire':
        if (f.first()) {
          this.st = 'standJump'; f.reset(10); this.face(g);
          const sx = this.dir < 0 ? this.pos.x - TW : right(this.pos);
          g.add('hostileshot', sx, this.pos.y + 6, this.dir); g.sound('ENEMYSHOT');
        }
        break;
      case 'standJump': if (f.first()) { this.st = 'jump'; f.reset(JUMP_PROFILE.length); this.face(g); } break;
      case 'jump': if (f.first()) { this.st = 'fall'; f.reset(1); this.face(g); } break;
      case 'fall': if (g.tiles.standsPartially(this.pos)) { this.st = 'land'; f.reset(1); this.face(g); } break;
      case 'land': if (f.first()) { this.st = 'standShot'; f.reset(10); this.face(g); } break;
    }
    if (this.st === 'jump') {
      const [x, y] = JUMP_PROFILE[f.cur];
      g.tiles.pushV(this.pos, -y); g.tiles.pushH(this.pos, this.dir * x);
    } else if (this.st === 'fall') g.tiles.fallDown(this.pos, 16);
    if (this.steam.first() && this.hp > 0) {
      let a = [this.pos.x + 16, this.pos.y - 8], b = [this.pos.x, this.pos.y - 8];
      if (this.dir > 0) [a, b] = [b, a];
      g.add('anim', a[0], a[1], 'steam');
      if (this.hp > 1) g.add('anim', b[0], b[1], 'steam');
    }
    f.next(); this.steam.next();
    this.tile = this.dir < 0 ? AN.JUMPBOT : AN.JUMPBOT + 12;
  }
  quad(t, x, y, a, b, c, d) { drawTile(t + a, x, y); drawTile(t + b, x + 16, y); drawTile(t + c, x, y + 16); drawTile(t + d, x + 16, y + 16); }
  render() {
    const t = this.tile, x = this.pos.x, y = this.pos.y;
    if (this.st === 'load') this.quad(t, x, y, 0, 1, 4, 5);
    else if (this.st === 'jump' || this.st === 'fall') {
      const yy = y - 8;
      drawTile(t + 6, x, yy); drawTile(t + 7, x + 16, yy); drawTile(t + 8, x, yy + 16); drawTile(t + 9, x + 16, yy + 16);
      drawTile(t + 10, x, yy + 32); drawTile(t + 11, x + 16, yy + 32);
    } else if (this.st === 'land') this.quad(t, x, y + 1, 0, 1, 2, 3);
    else {
      this.quad(t, x, y, 0, 1, 2, 3);
      if (this.st === 'fire') drawTile(this.dir < 0 ? OB.GUNFIRE_EL : OB.GUNFIRE_ER, this.dir < 0 ? x - 16 : x + 32, y + 8);
    }
  }
  canShot() { return true; }
  shot(g) {
    this.hp++;
    if (this.hp === 2) { g.firework(this.pos.x, this.pos.y, 4); g.hero.score += 2500; g.sound('SMALLDEATH'); }
    if (this.hp >= 3) { g.add('anim', this.pos.x + 8, this.pos.y, 'explosion'); g.firework(this.pos.x, this.pos.y, 4); g.hero.score += 2500; g.sound('SMALLDEATH'); this.alive = false; }
    return true;
  }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'left'; }
  actsInvisible() { return this.st === 'jump' || this.st === 'fall'; }
}
class MineJumping extends Actor {
  constructor(x, y) { super(x, y); this.by = y; this.f = new Iter(12); }
  act(g) {
    const d = [0, 1, 1.75, 2.25, 2.5, 2.56, 2.64, 2.56, 2.5, 2.25, 1.75, 1][this.f.cur];
    this.pos.y = this.by - Math.trunc(16 * d);
    if (this.f.first()) g.sound('MINEBOUNCE');
    this.f.next();
  }
  render() { drawTile(AN.MINE, this.pos.x, this.pos.y); }
  canShot() { return true; }
  shot() { return true; }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'left'; }
}
class MineLying extends Actor {
  act(g) {
    if (!g.tiles.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH) + 1, false)) this.pos.y += 8;
    if (hitsHero(this, g)) { this.alive = false; g.add('anim', this.pos.x, this.pos.y, 'bombfire'); g.sound('BOMBEXPLODE'); }
  }
  render() { drawTile(AN.MINE, this.pos.x, this.pos.y); }
  bg() { return 'above'; }
}
class Rocket extends Actor {
  constructor(x, y) { super(x, y); this.flying = false; }
  act(g) {
    if (!this.flying) return;
    this.pos.y -= 8;
    if (g.tiles.collides(this.pos)) {
      const tx = idiv(this.pos.x, TW), ty = idiv(this.pos.y, TH);
      g.tiles.setSolid(tx, ty + 1, false);
      if (g.tiles.inRange(tx, ty) && g.tiles.inRange(tx, ty - 1)) g.tiles.setEff(tx, ty, g.tiles.getEff(tx, ty - 1));
    }
    if (this.pos.y < -64) this.alive = false;
  }
  render() {
    let x = this.pos.x, y = this.pos.y - 48;
    drawTile(OB.ROCKET, x, y); y += 16; drawTile(OB.ROCKET + 1, x, y); y += 16; drawTile(OB.ROCKET + 1, x, y); y += 16;
    drawTile(OB.ROCKET + 2, x, y); drawTile(OB.ROCKET + 3, x - 16, y); drawTile(OB.ROCKET + 4, x + 16, y);
    if (this.flying) drawTile(OB.ROCKET + 6, x, y + 16);
  }
  canShot() { return true; }
  shot(g) {
    if (!this.flying) {
      this.flying = true; g.sound('ROCKET');
      const tx = idiv(this.pos.x, TW), ty = idiv(bottom(this.pos), TH);
      const src = g.tiles.getEff(tx, ty + 1);
      g.tiles.setSolid(tx, ty, false); g.tiles.setEff(tx, ty, src);
    }
    return true;
  }
  fg() { return false; }
  bg() { return 'above'; }
  actsInvisible() { return this.flying; }
}
class Bomb extends Actor {
  constructor(x, y) { super(x, y); this.f = new Iter(2); this.c = 0; this.l = true; this.r = true; }
  act(g) {
    this.f.next(); this.c++;
    if (this.c >= 12 && this.c < 16) {
      const d = this.c - 12, tx = idiv(this.pos.x, TW), ty = idiv(this.pos.y, TH);
      if (d === 0) g.sound('BOMBEXPLODE');
      for (const s of [-1, 1]) {
        const key = s < 0 ? 'l' : 'r';
        if (!this[key]) continue;
        const free = g.tiles.inRange(tx + s * d, ty) && !g.tiles.isSolid(tx + s * d, ty, true);
        const below = g.tiles.isSolid(tx + s * d, ty + 1, false);
        if (free && below) g.add('anim', this.pos.x + s * d * TW, this.pos.y, 'bombfire'); else this[key] = false;
      }
    }
    if (this.c >= 16) this.alive = false;
  }
  render() { if (this.c < 12) drawTile(AN.BOMB + this.f.cur, this.pos.x, this.pos.y); }
  actsInvisible() { return true; }
}
class Balloon extends Actor {
  constructor(x, y) { super(x, y, TW, TH * 2); this.destroyed = false; this.f = new Iter(9); }
  act(g) {
    this.f.next();
    if (this.destroyed) { this.alive = false; return; }
    if (hitsHero(this, g)) { this.alive = false; g.hero.score += 10000; g.add('score', this.pos.x, this.pos.y, 10000); g.sound('GETBALLON'); }
    else {
      this.pos.y--;
      if (g.tiles.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false)) { this.destroyed = true; g.add('anim', this.pos.x, this.pos.y, 'steam'); }
    }
  }
  render() {
    drawTile(this.destroyed ? OB.BALLOON + 4 : OB.BALLOON, this.pos.x, this.pos.y);
    drawTile(OB.BALLOON + 1 + Math.floor(this.f.cur / 3), this.pos.x, this.pos.y + 16);
  }
  canShot() { return true; }
  shot(g) { this.destroyed = true; g.add('anim', this.pos.x, this.pos.y, 'steam'); return true; }
}
class SodaFly extends Actor {
  act(g) {
    this.pos.y -= 8;
    if (this.pos.y % TH === 0) g.sound('COKECANHIT');
    if (g.tiles.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false)) { g.add('anim', this.pos.x, this.pos.y, 'explosion'); this.alive = false; }
    else if (hitsHero(this, g)) { g.hero.score += 1000; g.add('score', this.pos.x, this.pos.y, 1000); g.sound('GETBONUSOBJ'); this.alive = false; }
  }
  render() { drawTile(AN.SODAFLY + (idiv(this.pos.y, 8) & 3), this.pos.x, this.pos.y); }
}
class ExitDoor extends Actor {
  constructor(x, y) { super(x, y, TW * 2, TH * 2); this.c = 0; this.st = 'closed'; }
  canInteract() { return true; }
  interactStart(g) { if (this.st === 'closed') { this.st = 'opening'; g.sound('DOORSND'); } }
  act(g) {
    if (this.st === 'opening') { this.c++; if (this.c >= 4) { g.hero.hidden = true; this.st = 'closing'; this.c--; } }
    else if (this.st === 'closing') { if (this.c === 0) { g.finishLevel(); g.hero.hidden = false; } else this.c--; }
  }
  render() {
    const t = AN.EXITDOOR + this.c * 4, x = this.pos.x, y = this.pos.y;
    drawTile(t, x, y); drawTile(t + 1, x + 16, y); drawTile(t + 2, x, y + 16); drawTile(t + 3, x + 16, y + 16);
  }
  fg() { return false; }
  actsInvisible() { return this.st !== 'closed'; }
}
class NoteBook extends Actor {
  canInteract() { return true; }
  interactStart(g) { g.sound('READNOTE'); g.levelMessage(); }
  render() { drawTile(OB.NOTEBOOK, this.pos.x, this.pos.y); }
  act(g) { if (hitsHero(this, g)) g.hint(1); }
  fg() { return false; }
  bg() { return 'left'; }
}
class Screen extends Actor {
  constructor(x, y) { super(x, y, TW * 2, TH); }
  canInteract() { return true; }
  interactStart(g) { g.sound('MONITOR'); g.levelMessage(true); }
  render() { drawTile(AN.BADGUYSCREEN, this.pos.x, this.pos.y); drawTile(AN.BADGUYSCREEN + 1, this.pos.x + 16, this.pos.y); }
  fg() { return false; }
  bg() { return 'left'; }
}
class UnstableFloor extends Actor {
  constructor(x, y, T) {
    super(x, y);
    let n = 0;
    const tx = idiv(x, TW), ty = idiv(y, TH);
    while (T.inRange(tx + n, ty) && !T.isSolid(tx + n, ty, true)) { T.setSolid(tx + n, ty, true); n++; }
    this.n = n; this.pos.w = TW * n; this.touch = 0; this.on = false;
  }
  act(g) {
    const h = g.hero.pos, c = h.x + h.w / 2;
    const stand = c >= this.pos.x && c <= right(this.pos) && bottom(h) === this.pos.y;
    if (stand) { if (!this.on) { this.on = true; this.touch++; } } else this.on = false;
    if (this.touch >= 2) {
      this.alive = false;
      for (let i = 0; i < this.n; i++) {
        const x = this.pos.x + i * TW;
        g.tiles.setSolid(idiv(x, TW), idiv(this.pos.y, TH), false);
        g.add('anim', x, this.pos.y, 'explosion'); g.firework(x + 8, this.pos.y + 8, 4);
      }
      g.sound('BOXEXPLODE');
    }
  }
  render() { for (let i = 0; i < this.n; i++) drawTile(SOLID_START + 77, this.pos.x + i * TW, this.pos.y); }
  fg() { return false; }
  bg() { return 'above'; }
}
class ExpandingFloor extends Actor {
  constructor(x, y) { super(x, y); this.exp = false; this.done = false; }
  act(g) {
    if (!this.exp) return;
    const x = idiv(right(this.pos), TW), y = idiv(this.pos.y, TH);
    if (g.tiles.inRange(x, y) && !g.tiles.isSolid(x, y, true)) { g.tiles.setSolid(x, y, true); this.pos.w += TW; }
    else { this.exp = false; this.done = true; }
  }
  render() { for (let i = 0; i < this.pos.w / TW; i++) drawTile(SOLID_EXPANDINGFLOOR, this.pos.x + i * TW, this.pos.y); }
  canMsg(m) { return m === 'expand'; }
  msg() { if (!this.exp && !this.done) this.exp = true; }
  fg() { return false; }
  actsInvisible() { return this.exp; }
}
class Conveyor extends Actor {
  constructor(x, y, dir, T) {
    super(x, y); this.dir = dir; this.f = new Iter(4);
    for (;;) {
      this.pos.x -= TW; this.pos.w += TW;
      const tx = idiv(this.pos.x, TW), ty = idiv(this.pos.y, TH);
      if (!T.inRange(tx, ty)) break;
      const e = T.getEff(tx, ty);
      if (e === SOLID_CONVEYORBELT_LEFTEND || this.pos.x <= 0 || e === 0) { T.setEff(tx, ty, SOLID_BLACK); break; }
    }
  }
  act(g) {
    this.f.next();
    const h = g.hero.pos;
    if (right(h) > this.pos.x && h.x < right(this.pos) && bottom(h) === this.pos.y) g.tiles.pushH(h, this.dir * 8);
  }
  render() {
    const off = this.dir < 0 ? this.f.rev() : this.f.cur, n = this.pos.w / TW;
    for (let i = 0; i < n; i++) {
      let t = SOLID_CONVEYORBELT_LEFTEND + off;
      if (i === n - 1) t = SOLID_CONVEYORBELT_RIGHTEND + off; else if (i >= 1) t = SOLID_CONVEYORBELT_CENTER + (off % 2);
      drawTile(t, this.pos.x + i * TW, this.pos.y);
    }
  }
  fg() { return false; }
}
class Fan extends Actor {
  constructor(x, y, dir) { super(x, y - TH, TW, TH * 2); this.dir = dir; this.f = new Iter(4); this.run = 10; }
  act(g) {
    if ([1, 5, 8, 10].includes(this.run)) this.f.next();
    if (this.run < 10 && this.run > 0) this.run--;
    else if (this.run === 10) {
      const h = g.hero.pos;
      if (bottom(h) > this.pos.y && bottom(this.pos) > h.y) {
        let hd = right(h) < this.pos.x ? right(h) - this.pos.x : right(this.pos) < h.x ? h.x - right(this.pos) : 0;
        if (this.dir * hd < 0) return;
        if (hd === 0) hd = 8 * this.dir;
        if (Math.abs(hd) < 64) g.tiles.pushH(h, this.dir * TW);
      }
    }
  }
  render() { drawTile(AN.FAN + this.f.cur * 2, this.pos.x, this.pos.y); drawTile(AN.FAN + this.f.cur * 2 + 1, this.pos.x, this.pos.y + 16); }
  canShot() { return true; }
  shot(g) { if (this.run === 10) { this.run = 9; g.add('anim', this.pos.x, this.pos.y - 8, 'steam'); } return true; }
  bg() { return 'above'; }
}
class Teleporter extends Actor {
  constructor(x, y, idx) { super(x - TW, y - 2 * TH, TW * 3, TH * 3); this.idx = idx; this.f = new Iter(12); this.st = 'idle'; }
  canInteract() { return true; }
  interactStart(g) { if (this.st === 'idle') this.st = 'send'; g.sound('TELEPORT'); g.hint(7); }
  act(g) {
    if (this.st === 'send') { this.f.next(); if (this.f.first()) { g.sendMsg('tele' + (1 - this.idx)); this.st = 'idle'; } }
    else if (this.st === 'recv') { this.f.next(); if (this.f.first()) this.st = 'idle'; }
  }
  render() {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const x = this.pos.x + j * TW, y = this.pos.y + i * TH;
      let ex = 0;
      const m = this.f.cur % 3;
      if (i === 1 && j === 1) ex = [0, 8, 9][m];
      else if (i === 1 && j === 2) ex = [0, 9, 10][m];
      else if (i === 0 && j === 1 && this.st !== 'idle') ex = [0, 8, 0, 9][this.f.cur % 4];
      drawTile(AN.TELEPORTER + i * 3 + j, x, y);
      if (ex) drawTile(AN.TELEPORTER + i * 3 + j + ex, x, y);
    }
  }
  canMsg(m) { return m === 'tele' + this.idx; }
  msg(g) { this.st = 'recv'; g.hero.pos.x = this.pos.x + TW; g.hero.pos.y = this.pos.y + TH; }
  actsInvisible() { return this.st !== 'idle'; }
}
class CardSlot extends Actor {
  constructor(x, y) { super(x, y); this.tile = OB.CARDSLOT; this.f = new Iter(8); }
  canInteract() { return true; }
  interactStart(g) {
    if (g.hero.inv.has('accesscard')) { g.sendMsg('accesscard'); this.f.reset(1); this.tile = OB.CARDSLOT + 8; g.hero.inv.delete('accesscard'); g.sound('OPENKEYDOOR'); }
    else g.info('Je hebt de toegangspas\nnog niet.');
  }
  act(g) { this.f.next(); if (hitsHero(this, g)) g.hint(10); }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  fg() { return false; }
}
class GloveSlot extends Actor {
  constructor(x, y) { super(x, y); this.f = new Iter(4); this.st = 'idle'; this.cd = 0; }
  canInteract() { return true; }
  interactStart(g) {
    if (this.st !== 'idle') return;
    if (g.hero.inv.has('glove')) { g.sendMsg('expand'); g.sound('BRIDGEXTEND'); this.st = 'done'; }
    else { this.st = 'shoot'; this.cd = 20; }
  }
  act(g) {
    if (hitsHero(this, g)) g.hint(8);
    if (this.st === 'idle') this.f.next();
    else if (this.st === 'shoot') {
      this.f.next(); this.cd--;
      if (this.cd % 4 === 0) { g.add('hostileshot', this.pos.x, this.pos.y, 1); g.sound('ENEMYSHOT'); }
      else if (this.cd % 4 === 2) { g.add('hostileshot', this.pos.x, this.pos.y, -1); g.sound('ENEMYSHOT'); }
      if (this.cd === 0) this.st = 'idle';
    }
  }
  render() {
    drawTile(OB.GLOVESLOT + (this.f.first() ? 0 : 1), this.pos.x, this.pos.y);
    drawTile(OB.GLOVESLOT + 2, this.pos.x - 16, this.pos.y); drawTile(OB.GLOVESLOT + 3, this.pos.x + 16, this.pos.y);
  }
  fg() { return false; }
}
class Key extends Actor {
  constructor(x, y, c) { super(x, y); this.c = c; }
  act(g) {
    if (hitsHero(this, g)) { g.hero.inv.add('key_' + this.c); g.hero.score += 1000; g.add('score', this.pos.x, this.pos.y, 1000); this.alive = false; g.sound('GETKEY'); }
  }
  render() { drawTile(OB.KEY + KEYCOLORS.indexOf(this.c), this.pos.x, this.pos.y); }
  fg() { return false; }
  bg() { return 'left'; }
}
class KeyHole extends Actor {
  constructor(x, y, c) { super(x, y); this.c = c; this.f = new Iter(8); this.open = false; }
  act(g) { this.f.next(); if (hitsHero(this, g)) g.hint(0); }
  render() { drawTile(this.f.cur < this.f.max / 2 ? OB.KEYHOLE_BLACK : OB.KEYHOLE + KEYCOLORS.indexOf(this.c), this.pos.x, this.pos.y); }
  canInteract() { return true; }
  interactStart(g) {
    if (this.open) return;
    if (g.hero.inv.has('key_' + this.c)) { g.sendMsg('door_' + this.c); this.f.reset(1); this.open = true; g.hero.inv.delete('key_' + this.c); g.sound('OPENKEYDOOR'); }
    else g.info('Je hebt de ' + KEYNAMES[this.c] + ' sleutel\nnog niet.');
  }
  fg() { return false; }
}
class Door extends Actor {
  constructor(x, y, c) { super(x, y); this.c = c; this.cnt = 0; this.st = 'closed'; }
  act(g) {
    if (this.st !== 'opening') return;
    if (this.cnt === 0) g.tiles.setSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false);
    this.cnt++;
    if (this.cnt === 8) { this.st = 'open'; this.alive = false; }
  }
  render() { drawTile(OB.DOOR + this.cnt, this.pos.x, this.pos.y); }
  canMsg(m) { return m === 'door_' + this.c; }
  msg() { this.st = 'opening'; }
  fg() { return false; }
  bg() { return 'left'; }
  actsInvisible() { return this.st === 'opening'; }
}
class ShootableWall extends Actor {
  canShot() { return true; }
  shot(g) {
    g.hero.score += 10; g.add('anim', this.pos.x, this.pos.y, 'explosion'); g.sound('HITABREAKER'); this.alive = false;
    g.tiles.setSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false);
    return true;
  }
  render() { drawTile(BACKGROUND_LIGHT_GREY, this.pos.x, this.pos.y); drawTile(SOLID_SHOOTABLE_WALL_BRICKS, this.pos.x, this.pos.y); }
  bg() { return 0x17e0 / 0x20; }
}
class Elevator extends Actor {
  constructor(x, y) { super(x, y); this.st = 'idle'; }
  act(g) {
    const h = g.hero.pos, T = g.tiles;
    if (this.st === 'up' || (this.st === 'idle' && this.pos.h > TH)) {
      if (!touches(h, this.pos) || this.pos.x !== h.x) this.st = 'down';
    }
    if (this.st === 'up') {
      if (T.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH) - 3, true)) this.st = 'idle';
      else {
        g.sound('ELEVATOR');
        const off = T.pushV(h, -TH);
        if (-off < TH) { T.pushV(h, -off); this.st = 'idle'; }
        else { this.pos.y += off; this.pos.h += -off; T.setSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), true); }
      }
    } else if (this.st === 'down') {
      for (let k = 0; k < 2; k++) {
        if (this.pos.h > TH) { T.setSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false); this.pos.y += TH; this.pos.h -= TH; }
        else this.st = 'idle';
      }
    }
  }
  canInteract(h) { return this.pos.x === h.pos.x; }
  interactStart(g) { const h = g.hero.pos; if (touches(h, this.pos) && bottom(h) === this.pos.y) this.st = 'up'; g.hint(6); }
  interactEnd(g) { const h = g.hero.pos; this.st = (touches(h, this.pos) && h.x === this.pos.x) ? 'idle' : 'down'; }
  render() {
    let y = this.pos.y;
    for (let i = 0; i < (this.pos.h / TH - 1) * 2; i++) { y += 8; drawTile(SOLID_ELEVATOR, this.pos.x, y); }
    drawTile(OB.ELEVATOR_TOP, this.pos.x, this.pos.y);
  }
  fg() { return false; }
  actsInvisible() { return true; }
}
class Acme extends Actor {
  constructor(x, y) { super(x, y, TW * 2, TH); this.c = 0; }
  act(g) {
    const h = g.hero.pos, T = g.tiles;
    if (this.c === 0) {
      const xl = this.pos.x, xr = right(this.pos), y = this.pos.y;
      if (y < h.y && xl < right(h) && xr > h.x) {
        let blocked = false;
        for (let i = idiv(y, TH) + 1; i < idiv(h.y, TH); i++) {
          const x = idiv(xl, TW);
          if (T.isSolid(x, i, false) || T.isSolid(x + 1, i, false)) { blocked = true; break; }
        }
        if (!blocked) this.c = 1;
      }
    } else if (this.c <= 10) {
      this.pos.y += this.c % 2 === 0 ? -1 : 1;
      if (this.c === 10) { g.sound('DANDERSIGN'); T.setSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false); T.setSolid(idiv(this.pos.x, TW) + 1, idiv(this.pos.y, TH), false); }
      this.c++;
    } else {
      if (T.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH) + 1, false)) {
        g.add('anim', this.pos.x, this.pos.y, 'steam'); g.firework(this.pos.x, this.pos.y, 4); this.alive = false;
      } else this.pos.y += TH;
    }
  }
  render() { drawTile(OB.ACME, this.pos.x, this.pos.y); drawTile(OB.ACME + 1, this.pos.x + 16, this.pos.y); }
  canShot() { return true; }
  shot(g) {
    if (this.c > 0) { g.hero.score += 500; g.add('score', this.pos.x, this.pos.y, 500); g.firework(this.pos.x, this.pos.y, 4); this.alive = false; }
    return true;
  }
  hurts(g) { return this.c > 10 && hitsHero(this, g); }
  bg() { return 'left'; }
  actsInvisible() { return this.c > 0; }
}
class Fire extends Actor {
  constructor(x, y, dir) { super(dir > 0 ? x : x - 2 * TW, y); this.dir = dir; this.tile = dir > 0 ? OB.FIRE_R : OB.FIRE_L; this.st = 0; this.f = new Iter(2); }
  act(g) {
    const lim = [20, 10, 10];
    if (this.f.cycles === lim[this.st]) { this.f.reset(2); this.st = (this.st + 1) % 3; if (this.st === 1) g.sound('TORCHON'); }
    this.f.next();
  }
  render() {
    const o = this.f.cur, t = this.tile;
    let a = null, b = null, c = null;
    if (this.st === 1 && o > 0) { if (this.dir < 0) c = t; else a = t; }
    else if (this.st === 2) { if (this.dir < 0) { a = t + 3 + o; b = t + 1 + o; c = t + 1 + o; } else { a = t + 1 + o; b = t + 1 + o; c = t + 3 + o; } }
    if (a !== null) drawTile(a, this.pos.x, this.pos.y);
    if (b !== null) drawTile(b, this.pos.x + 16, this.pos.y);
    if (c !== null) drawTile(c, this.pos.x + 32, this.pos.y);
  }
  hurts(g) { return this.st === 2 && inter(rect(this.pos.x, this.pos.y, 48, 16), g.hero.pos); }
  bg() { return this.dir > 0 ? 'right' : 'left'; }
}
class Mill extends Actor {
  constructor(x, y, T) {
    super(x, y);
    while (this.pos.y > 0 && !T.isSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH) - 1, false)) { this.pos.y -= TH; this.pos.h += TH; }
    this.f = new Iter(5); this.lives = 10;
  }
  act(g) {
    if (this.f.first()) g.sound('REACTORSND');
    this.f.next();
    if (hitsHero(this, g)) g.hero.dead = true;
  }
  render() { for (let i = 0; i < this.pos.h / TH; i++) drawTile(OB.MILL + this.f.cur, this.pos.x, this.pos.y + i * TH); }
  canShot() { return true; }
  shot(g) {
    this.lives--;
    const cx = this.pos.x + 8, cy = this.pos.y + this.pos.h / 2;
    if (this.lives > 0) g.firework(cx, cy, 4);
    else {
      g.sound('HITREACTOR'); g.sendMsg('arc'); g.hero.score += 20000; g.firework(cx, cy, 20);
      g.add('score', this.pos.x, this.pos.y + this.pos.h / 2 - TH, 10000); g.add('score', this.pos.x, this.pos.y + this.pos.h / 2, 10000);
      this.alive = false; g.reactors++;
    }
    return true;
  }
  fg() { return false; }
  bg() { return 'left'; }
}
class Arc extends Actor {
  constructor(x, y) { super(x, y); this.tile = OB.ARC; this.f = new Iter(4); }
  act(g) { this.f.next(); g.sound('FORCEFIELD'); this.tile = hitsHero(this, g) ? OB.ARC_HURT : OB.ARC; }
  render() { drawTile(this.tile + this.f.cur, this.pos.x, this.pos.y); }
  canMsg(m) { return m === 'arc'; }
  msg() { this.alive = false; }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'above'; }
}
class Laser extends Actor {
  constructor(x, y) { super(x, y); this.f = new Iter(4); }
  act(g) { this.f.next(); g.sound('FORCEFIELD'); }
  render() { drawTile(OB.LASER + this.f.cur, this.pos.x, this.pos.y); }
  canMsg(m) { return m === 'accesscard'; }
  msg(g) { g.tiles.setSolid(idiv(this.pos.x, TW), idiv(this.pos.y, TH), false); this.alive = false; }
  fg() { return false; }
  bg() { return 'left'; }
}
class Spikes extends Actor {
  constructor(x, y, type) { super(x, y); this.type = type; this.touch = false; }
  act(g) { this.touch = hitsHero(this, g); }
  render() {
    const t = this.type === 'up' ? OB.SPIKES_UP : this.type === 'down' ? OB.SPIKES_DOWN : OB.SPIKE + (this.touch ? 1 : 0);
    drawTile(t, this.pos.x, this.pos.y);
  }
  hurts(g) { return hitsHero(this, g); }
  bg() { return this.type === 'down' ? 'below' : 'above'; }
}

// ---- vijanden die Freenukum nog niet had (eigen interpretatie van het origineel)
class FlyBot extends Actor { // zwevende Techbot
  constructor(x, y) { super(x, y); this.f = new Iter(6); this.dir = -1; this.t = 0; }
  act(g) {
    if (this.boom) { this.alive = false; g.add('anim', this.pos.x, this.pos.y, 'explosion'); g.firework(this.pos.x, this.pos.y, 3); g.sound('SMALLDEATH'); return; }
    if (hitsHero(this, g)) { this.boom = true; return; }
    this.f.next(); this.t++;
    const h = g.hero.pos, T = g.tiles;
    const tx = Math.sign((h.x + 8) - (this.pos.x + 8)), ty = Math.sign((h.y + 8) - (this.pos.y + 8));
    if (tx) this.dir = tx;
    if (this.t % 2 === 0) T.pushH(this.pos, 8 * this.dir);
    if (this.t % 3 === 0 && ty) T.pushV(this.pos, 4 * ty);
  }
  render() { drawTile(AN.FLYBOT + this.f.cur, this.pos.x, this.pos.y); }
  canShot() { return !this.boom; }
  shot(g) {
    g.hero.score += 100; g.add('score', this.pos.x, this.pos.y, 100); g.add('anim', this.pos.x, this.pos.y, 'explosion');
    g.firework(this.pos.x, this.pos.y, 3); g.sound('SMALLDEATH'); this.alive = false; return true;
  }
  hurts() { return !!this.boom; }
  bg() { return 'left'; }
}
class Helicopter extends Actor {
  constructor(x, y) { super(x - TW, y, TW * 4, TH); this.f = new Iter(6); this.dir = -1; this.hp = 3; this.t = 0; this.by = y; }
  act(g) {
    this.f.next(); this.t++;
    const h = g.hero.pos, cx = this.pos.x + 32, hx = h.x + 8;
    if (Math.abs(hx - cx) > 24) this.dir = Math.sign(hx - cx);
    g.tiles.pushH(this.pos, 4 * this.dir);
    this.pos.y = this.by + Math.round(Math.sin(this.t / 3) * 3);
    if (this.t % 24 === 0 && Math.abs(h.y - this.pos.y) < 48) {
      g.add('hostileshot', this.dir < 0 ? this.pos.x - TW : right(this.pos), this.pos.y, this.dir); g.sound('ENEMYSHOT');
    }
  }
  render() {
    const t = AN.HELI + 4 * this.f.cur, x = this.pos.x, y = this.pos.y, fl = this.dir > 0;
    for (let i = 0; i < 4; i++) drawTile(t + i, fl ? x + 48 - i * 16 : x + i * 16, y, fl);
  }
  canShot() { return true; }
  shot(g) {
    this.hp--;
    g.firework(this.pos.x + 32, this.pos.y + 8, 3);
    if (this.hp <= 0) {
      g.hero.score += 1000; g.add('score', this.pos.x + 24, this.pos.y, 1000);
      for (let i = 0; i < 4; i++) g.add('anim', this.pos.x + i * 16, this.pos.y, 'explosion');
      g.sound('SMALLDEATH'); this.alive = false;
    }
    return true;
  }
  hurts(g) { return hitsHero(this, g); }
}
class Rabbit extends Actor { // konijn-robot ("Rabbitoid")
  constructor(x, y) { super(x, y - TH, TW, TH * 2); this.f = 0; this.vy = 0; this.dir = -1; this.wait = 6; }
  act(g) {
    const T = g.tiles, h = g.hero.pos;
    if (T.standsPartially(this.pos) && this.vy >= 0) {
      this.vy = 0; this.f = 0;
      if (--this.wait <= 0) { this.dir = Math.sign(h.x - this.pos.x) || this.dir; this.vy = -12; this.wait = 5; }
    }
    if (this.vy) {
      T.pushH(this.pos, 8 * this.dir);
      const want = this.vy, moved = T.pushV(this.pos, want);
      if (moved !== want) this.vy = 0; else this.vy = Math.min(8, this.vy + 3);
      this.f = this.vy < 0 ? 2 : 3;
    } else if (!T.standsPartially(this.pos)) { T.pushV(this.pos, 8); this.f = 4; }
  }
  render() {
    const t = AN.RABBIT + this.f * 2, fl = this.dir > 0;
    drawTile(t, this.pos.x, this.pos.y, fl); drawTile(t + 1, this.pos.x, this.pos.y + 16, fl);
  }
  canShot() { return true; }
  shot(g) {
    g.hero.score += 500; g.add('score', this.pos.x, this.pos.y, 500); g.add('anim', this.pos.x, this.pos.y + 16, 'explosion');
    g.firework(this.pos.x, this.pos.y + 8, 4); g.sound('RABBITGONE'); this.alive = false; return true;
  }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'left'; }
}
class Gnome extends Actor { // vlammenmannetje
  constructor(x, y) { super(x, y - TH, TW, TH * 2); this.f = new Iter(6); this.dir = -1; this.hp = 2; this.t = 0; }
  act(g) {
    this.f.next(); this.t++;
    if (this.t % 2 === 0 && !g.tiles.pushStanding(this.pos, this.dir * 8, 8)) this.dir = -this.dir;
  }
  render() { const t = AN.GNOME + this.f.cur * 2; drawTile(t, this.pos.x, this.pos.y); drawTile(t + 1, this.pos.x, this.pos.y + 16); }
  canShot() { return true; }
  shot(g) {
    this.hp--; g.add('anim', this.pos.x, this.pos.y, 'steam');
    if (this.hp <= 0) { g.hero.score += 500; g.add('score', this.pos.x, this.pos.y, 500); g.add('anim', this.pos.x, this.pos.y + 16, 'explosion'); g.sound('SMALLDEATH'); this.alive = false; }
    return true;
  }
  hurts(g) { return hitsHero(this, g); }
  bg() { return 'left'; }
}
class Proton extends Actor { // Dr. Proton in zijn zweeftuig
  constructor(x, y) { super(x, y, TW * 2, TH); this.hp = 30; this.dir = -1; this.t = 0; this.esc = 0; this.flash = 0; this.met = false; }
  act(g) {
    this.t++;
    if (!this.met) { this.met = true; g.sound('BADGUYGOUP'); }
    if (this.flash) this.flash--;
    if (this.esc) {
      this.pos.y -= 8; this.esc++;
      if (this.esc % 3 === 0) g.add('anim', this.pos.x + 8, this.pos.y + 16, 'steam');
      if (this.esc > 30) { this.alive = false; g.bossEscaped(); }
      return;
    }
    const h = g.hero.pos, cx = this.pos.x + 16, hx = h.x + 8;
    if (Math.abs(hx - cx) > 12) this.dir = Math.sign(hx - cx);
    g.tiles.pushH(this.pos, 4 * this.dir);
    const ty = h.y - 24 + Math.round(Math.sin(this.t / 4) * 12);
    g.tiles.pushV(this.pos, Math.max(-4, Math.min(4, ty - this.pos.y)));
    if (this.t % 18 === 0) { g.add('hostileshot', this.dir < 0 ? this.pos.x - TW : right(this.pos), this.pos.y + 4, this.dir); g.sound('ENEMYSHOT'); }
  }
  render() {
    if (this.flash % 2) return;
    const thrust = this.t % 2 ? 2 : 0;
    const t = (this.dir < 0 ? AN.PROTON + 1 : AN.PROTON + 7) + thrust;
    drawTile(t, this.pos.x, this.pos.y); drawTile(t + 1, this.pos.x + 16, this.pos.y);
  }
  canShot() { return !this.esc; }
  shot(g) {
    this.hp--; this.flash = 4; g.firework(this.pos.x + 16, this.pos.y + 8, 2); g.sound('HITABREAKER');
    if (this.hp <= 0) { this.esc = 1; g.hero.score += 50000; g.add('score', this.pos.x, this.pos.y, 10000); g.sound('BADGUYISDED'); }
    return true;
  }
  hurts(g) { return !this.esc && hitsHero(this, g); }
  actsInvisible() { return this.met; }
}

// ------------------------------------------------------------------ game
function spawn(type, x, y, d, T) {
  switch (type) {
    case 'item': return new Item(x, y, d);
    case 'anim': return new SingleAnim(x, y, d);
    case 'particle': return new Particle(x, y, d);
    case 'score': return new Score(x, y, d);
    case 'hostileshot': return new HostileShot(x, y, d);
    case 'balloon': return new Balloon(x, y);
    case 'bomb': return new Bomb(x, y);
    case 'sodafly': return new SodaFly(x, y);
  }
  throw new Error('onbekend type ' + type);
}
const STATIC_BG = { 0x0080: [4, 4], 0x0100: [8, 4], 0x0180: [12, 4], 0x0200: [16, 4], 0x0280: [20, 4], 0x0300: [24, 4],
  0x0380: [28, 4], 0x0400: [32, 4], 0x0420: [33, 4], 0x0440: [34, 4], 0x0460: [35, 4], 0x0500: [40, 4], 0x0580: [44, 4] };
const GREY = { 0x3000: 'nothing', 0x3006: 'boot', 0x3008: 'clamp', 0x300F: 'gun', 0x3012: 'bomb', 0x3020: 'glove', 0x3029: 'fulllife',
  0x3033: 'accesscard', 0x3037: 'D', 0x3038: 'U', 0x3039: 'K', 0x303a: 'E' };
const BLUE = { 0x301d: 'football', 0x301e: 'joystick', 0x301f: 'disk', 0x3023: 'balloon', 0x302d: 'flag', 0x302e: 'radio' };
const LOOSE = { 0x3050: 'football', 0x3051: 'chicken1', 0x3052: 'soda', 0x3053: 'disk', 0x3054: 'joystick', 0x3055: 'flag', 0x3056: 'radio' };

class Level {
  constructor(file, hero) {
    const d = bytesOf(file);
    this.tiles = new Tiles(); this.actors = []; this.shots = []; this.queue = []; this.sounds = []; this.msgs = [];
    const T = this.tiles, pend = [];
    const add = (fn, x, y) => pend.push([fn, x, y]);
    for (let i = 0; i < LW * LH; i++) {
      const x = i % LW, y = Math.floor(i / LW), tx = x * TW, ty = y * TH, v = d[i * 2] | (d[i * 2 + 1] << 8);
      T.raw[i] = v;
      if (v >= 4 && v <= 0x2fe0) { T.solid[i] = v >= 0x1800 ? 1 : 0; T.eff[i] = v / 0x20; }
      if (STATIC_BG[v]) { const [t, n] = STATIC_BG[v]; add(() => new BgAnim(tx, ty, t, n), tx, ty); continue; }
      if (v === 0x1800) { T.eff[i] = 0x17e0 / 0x20; add(() => new ShootableWall(tx, ty), tx, ty); continue; }
      if (v === 0x1C00) { T.eff[i] = SOLID_BLACK; T.solid[i] = 1; continue; }
      if (v < 0x3000) continue;
      const s = (b) => { T.solid[i] = b ? 1 : 0; };
      if (v in GREY) { const c = GREY[v]; add(() => new Item(tx, ty, 'boxgrey:' + c), tx, ty); continue; }
      if (v in BLUE) { const c = BLUE[v]; add(() => new Item(tx, ty, 'boxblue:' + c), tx, ty); continue; }
      if (v in LOOSE) { const c = LOOSE[v]; add(() => new Item(tx, ty, c), tx, ty); continue; }
      switch (v) {
        case 0x3001: s(1); add(() => new Elevator(tx, ty), tx, ty); break;
        case 0x3002: case 0x3004: T.eff[i] = SOLID_CONVEYORBELT_LEFTEND; s(1); break;
        case 0x3003: T.eff[i] = SOLID_BLACK; s(1); add(() => new Conveyor(tx, ty, -1, T), tx, ty); break;
        case 0x3005: T.eff[i] = SOLID_BLACK; s(1); add(() => new Conveyor(tx, ty, 1, T), tx, ty); break;
        case 0x3007: add(() => new Rocket(tx, ty), tx, ty); break;
        case 0x3009: add(() => new Fire(tx, ty, 1), tx, ty); break;
        case 0x300A: add(() => new Fire(tx, ty, -1), tx, ty); break;
        case 0x300b: add(() => new FlyBot(tx, ty), tx, ty); break;
        case 0x300c: add(() => new JumpBot(tx, ty), tx, ty); break;
        case 0x300d: add(() => new TankBot(tx, ty), tx, ty); break;
        case 0x300e: add(() => new FireWheel(tx, ty), tx, ty); break;
        case 0x3010: add(() => new Robot(tx, ty), tx, ty); break;
        case 0x3011: add(() => new ExitDoor(tx, ty - TH), tx, ty - TH); break;
        case 0x3013: for (let k = 0; k < 10; k++) add(() => new FlyingBall(tx, ty, k), tx, ty); break;
        case 0x3014: s(1); add(() => new Water(tx, ty), tx, ty); break;
        case 0x3015: add(() => new Item(tx, ty, 'boxred:soda'), tx, ty); break;
        case 0x3016: add(() => new WallCrawler(tx, ty, -1), tx, ty); break;
        case 0x3017: add(() => new WallCrawler(tx, ty, 1), tx, ty); break;
        case 0x3018: add(() => new Item(tx, ty, 'boxred:chicken1'), tx, ty); break;
        case 0x3019: add(() => new UnstableFloor(tx, ty, T), tx, ty); break;
        case 0x301a: add(() => new Arc(tx, ty), tx, ty); break;
        case 0x301b: add(() => new Fan(tx, ty, -1), tx, ty); break;
        case 0x301c: add(() => new Fan(tx, ty, 1), tx, ty); break;
        case 0x3021: s(1); add(() => new Laser(tx, ty), tx, ty); break;
        case 0x3022: add(() => new Helicopter(tx, ty), tx, ty); break;
        case 0x3024: add(() => new Camera(tx, ty), tx, ty); break;
        case 0x3025: add(() => new StaticBg(tx, ty, AN.BROKENWALL), tx, ty); break;
        case 0x3026: add(() => new StaticBg(tx, ty, AN.STONE_L, 'left'), tx, ty); break;
        case 0x3027: add(() => new StaticBg(tx, ty, AN.STONE_R, 'right'), tx, ty); break;
        case 0x3028: add(() => new StaticBg(tx, ty, AN.STONEWINDOW), tx, ty); break;
        case 0x302a: s(1); if (T.inRange(x + 1, y)) T.solid[i + 1] = 1; add(() => new Acme(tx, ty), tx, ty); break;
        case 0x302b: add(() => new Mill(tx, ty, T), tx, ty); break;
        case 0x302c: add(() => new Spikes(tx, ty, 'single'), tx, ty); break;
        case 0x302f: add(() => new Teleporter(tx, ty, 0), tx, ty); break;
        case 0x3030: add(() => new Teleporter(tx, ty, 1), tx, ty); break;
        case 0x3031: add(() => new MineJumping(tx, ty), tx, ty); break;
        case 0x3032:
          hero.enterLevel(tx, ty - TH);
          T.eff[i] = T.getEff(x - 1, y);
          break;
        case 0x3034: add(() => new CardSlot(tx, ty), tx, ty); break;
        case 0x3035: add(() => new GloveSlot(tx, ty), tx, ty); break;
        case 0x3036: s(1); add(() => new ExpandingFloor(tx, ty), tx, ty); break;
        case 0x303b: add(() => new Rabbit(tx, ty), tx, ty); break;
        case 0x303c: add(() => new Gnome(tx, ty), tx, ty); break;
        case 0x303d: add(() => new Fence(tx, ty), tx, ty); break;
        case 0x303e: add(() => new StaticBg(tx, ty, AN.WINDOWBG), tx, ty); break;
        case 0x303f: add(() => new StaticBg(tx, ty, AN.WINDOWBG + 1), tx, ty); break;
        case 0x3040: add(() => new NoteBook(tx, ty), tx, ty); break;
        case 0x3041: add(() => new Screen(tx, ty), tx, ty); break;
        case 0x3043: add(() => new Proton(tx, ty), tx, ty); break;
        case 0x3044: case 0x3045: case 0x3046: case 0x3047: { const c = KEYCOLORS[v - 0x3044]; add(() => new Key(tx, ty, c), tx, ty); break; }
        case 0x3048: case 0x3049: case 0x304a: case 0x304b: { const c = KEYCOLORS[v - 0x3048]; add(() => new KeyHole(tx, ty, c), tx, ty); break; }
        case 0x304c: case 0x304d: case 0x304e: case 0x304f: { const c = KEYCOLORS[v - 0x304c]; s(1); add(() => new Door(tx, ty, c), tx, ty); break; }
        case 0x3057: add(() => new MineLying(tx, ty), tx, ty); break;
        case 0x3058: add(() => new Spikes(tx, ty, 'up'), tx, ty); break;
        case 0x3059: add(() => new Spikes(tx, ty, 'down'), tx, ty); break;
        default: T.eff[i] = 2;
      }
    }
    for (const [fn, px, py] of pend) {
      const a = fn();
      const x = idiv(px, TW), y = idiv(py, TH), b = a.bg();
      let e = 0;
      if (typeof b === 'number') e = b;
      else if (b === 'above') e = T.getEff(x, y - 1);
      else if (b === 'left') e = T.getEff(x - 1, y);
      else if (b === 'right') e = T.getEff(x + 1, y);
      else if (b === 'below') e = T.getEff(x, y + 1);
      T.setEff(x, y, e);
      this.actors.push(a);
    }
    this.cameras = this.actors.filter((a) => a instanceof Camera).length;
  }
}

// --------------------------------------------------------------- strings
const STR = {
  intro1: 'Dus jij bent de zielige\nheld die ze sturen om\nmij te stoppen? Ik,\nDr. Proton, ga binnen-\nkort de wereld regeren!',
  intro2: 'Je vergist je, Proton.\nIk reken met je af en\nheb daarna nog tijd om\nnaar Oprah te kijken!',
  goingIn: 'Maak je klaar, Duke,\nje gaat erin!!',
  died: 'Je bent dood.\nJe begint opnieuw aan\ndit level.\n\n     Druk op ENTER',
  hints: [
    'Geheime tip: zoek de\nsleutel die hier past en\ndruk op PIJL OMHOOG.',
    'Geheime tip: druk op\nPIJL OMHOOG om de\nbriefjes te lezen.',
    'Geheime tip: drink frisdrank\nvoor meer gezondheid!',
    'Geheime tip: eet kalkoen\nvoor meer gezondheid!',
    'Geheime tip: het atoom-\nmolecuul vult je\ngezondheid helemaal aan!',
    'Geheime tip: druk op\nPIJL OMHOOG om de DEUR\nte openen.',
    'Geheime tip: druk op\nPIJL OMHOOG om de\nLIFT te bedienen.',
    'Geheime tip: druk op\nPIJL OMHOOG om de\nTRANSPORTER te gebruiken.',
    'Geheime tip: druk hier op\nPIJL OMHOOG zodra je de\nROBOHAND hebt gevonden.',
    'Geheime tip: zoek de\nTOEGANGSPAS en druk hier\nop PIJL OMHOOG.',
    'Geheime tip: zoek eerst\nde TOEGANGSPAS en steek\nhem dan hier in.',
    'Geheime tip: je hebt de\njuiste sleutel nodig\nvoor dit slot.'],
  messages: ['', 'Je gaat naar het volgende\nlevel. Dit is een goed\nmoment om je spel op te\nSLAAN (Esc-menu).',
    'Verrassing Duke! Met mijn\nbewakingscamera\'s volg ik\nelke stap die je zet!',
    'In het volgende level\nmoet je een speciale\ntoegangspas vinden. Hij\nlijkt op een printplaat.',
    '', 'Als je de laarzen vindt\nin het volgende level,\nspring je hoger!\nSla je spel nu op.',
    'Ik zie dat je het nog\nsteeds probeert, Duke.\nGeen zorgen, mijn robots\nmaken snel een eind aan je!',
    'Het volgende level is\nheel zwaar, maar er is\nook een geheime kortere\nweg! Vergeet niet op te slaan.',
    'Hmmm... Je hebt mijn\nDoolhof van de Waanzin\noverleefd. Misschien heb\nik je onderschat.',
    'Je doet het tot nu toe\nbest goed... eens kijken\nof je dat volhoudt. En\nvergeet niet op te slaan.',
    'Duke, ondanks je\nvolharding wordt mijn\nplan om de aarde te\nregeren niet gestopt. Ha!',
    'Zoek de GRIJPHAKEN om\nhet volgende level te\nhalen. Je kunt ermee aan\nspeciale roosters hangen.',
    'Waarom zou je, Duke? Zelfs\nCommander Keen overleeft\nde gevaren van mijn\nKwikmijnen niet!',
    'In elk level kun je\nverschillende geheime\nbonussen verdienen!',
    'Ik haat helden! Je geluk\nraakt op. Misschien is\nnu een goed moment om\nte vluchten, Duke!',
    'Geheime bonustip:\nverzamel de letters\nD, U, K, E op volgorde\nvoor een grote bonus.',
    'Duke, sluit je bij mij aan\nen blijf leven, of ga door\nmet die dwaasheid en ik\nplet je zelf!',
    'Je staat op het punt het\ngeheime Bubbelstad-fort\nvan Dr. Proton binnen te\ngaan. Er is geen weg terug!',
    'Ik kom naar beneden om\nje te verpletteren, Duke.\nHet is nu jij tegen mij.'],
  extro: [['Jij hebt me misschien op\naarde verslagen, maar op\nde maan maak ik plannen\nvoor mijn ultieme aanval!', 'BADGUY.DN1', 0],
    ['Proton, lafaard! Je kunt\nrennen maar je kunt je\nniet verstoppen!', 'DUKE.DN1', 79],
    ['Zodra mijn troepen weer\nverzameld zijn, kom ik\nterug om de aarde te\nregeren.', 'BADGUY.DN1', 0],
    ['Niet als ik je eerst\ntegenhoud...\n\n     Hier kom ik!', 'DUKE.DN1', 79]],
  finale: '     WORDT VERVOLGD\n------------------------\n\nIn episode twee schiet\nDuke naar de maan om het\nenorme maanfort van\nDr. Proton binnen te\ndringen: "Mission:\nMoonbase".\n\n  Gefeliciteerd!',
};
const LEVEL_FILES = ['WORLDAL1', 'WORLDAL2', 'WORLDAL3', 'WORLDAL2', 'WORLDAL4', 'WORLDAL2', 'WORLDAL5', 'WORLDAL2', 'WORLDAL6',
  'WORLDAL2', 'WORLDAL7', 'WORLDAL2', 'WORLDAL8', 'WORLDAL2', 'WORLDAL9', 'WORLDAL2', 'WORLDALA', 'WORLDAL2', 'WORLDALB'];
const BACKDROPS = [0, 3, 0, 3, 7, 3, 3, 5, 7, 7, 2, 2, 1, 2, 3, 3, 5, 2, 0, 11, 13, 9];

// ------------------------------------------------------------------ input
const input = { left: false, right: false, up: false, down: false, jump: false, fire: false };
const KEYMAP = {
  ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', ControlLeft: 'jump', ControlRight: 'jump',
  AltLeft: 'fire', AltRight: 'fire', Space: 'jump', KeyZ: 'jump', KeyX: 'fire', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down',
  Numpad4: 'left', Numpad6: 'right', Numpad8: 'up', Numpad2: 'down' };

// -------------------------------------------------------------- game state
const G = {
  mode: 'loading', levelIndex: 0, hero: new Hero(), level: null, tiles: null, input,
  infoQueue: [], hintsOn: true, hintsSeen: new Set(), menu: null, tickMs: 80, view: rect(0, 0, 208, 160),
  add(type, x, y, d) { this.level.queue.push([type, x, y, d]); },
  sound(n) { this.level ? this.level.sounds.push(n) : playSound(n); },
  firework(x, y, n) { for (let i = 0; i < n; i++) this.add('particle', x, y, Math.floor(Math.random() * 4)); },
  sendMsg(m) { this.level.msgs.push(m); },
  info(t) { if (!this.infoQueue.includes(t)) this.infoQueue.push(t); },
  hint(n) { if (!this.hintsOn || this.hintsSeen.has(n)) return; this.hintsSeen.add(n); this.info(STR.hints[n]); },
  levelMessage(monitor) {
    const m = STR.messages[this.levelIndex];
    if (m) this.info(m + '\n\n     Druk op ENTER');
    else this.info(monitor ? 'Het scherm is leeg...' : 'Het briefje is leeg.');
  },
  processShot(r) {
    for (const a of this.level.actors) if (a.alive && a.canShot() && touches(r, a.pos) && a.shot(this)) return true;
    return false;
  },
  finishLevel() { this.levelDone = true; },
  bossEscaped() { this.levelDone = true; this.bossDone = true; },
  get tiles() { return this.level && this.level.tiles; },
};
G.camerasShot = 0; G.reactors = 0; G.bonus = new Set();

function startLevel(idx) {
  G.levelIndex = idx;
  const h = G.hero;
  G.level = new Level(LEVEL_FILES[idx] + '.DN1', h);
  G.backdrop = backdrop(BACKDROPS[idx] || 0);
  G.camerasShot = 0; G.reactors = 0; G.bonus = new Set(); G.levelDone = false; G.bossDone = false;
  G.deathTimer = -1; G.mode = 'play';
  G.start = { life: h.life, score: h.score, inv: new Set(h.inv), firepower: h.firepower };
  updateView();
}
function restartLevel() {
  const s = G.start, h = G.hero;
  h.life = s.life; h.dead = false; h.score = s.score; h.inv = new Set(s.inv); h.firepower = s.firepower;
  startLevel(G.levelIndex);
}
function updateView() {
  const p = G.hero.pos;
  G.view.x = Math.min(Math.max(p.x + 8 - 104, 0), LW * TW - 208);
  G.view.y = Math.min(Math.max(p.y - 80, 0), LH * TH - 160);
}
function fireShot() {
  const h = G.hero, L = G.level;
  if (L.shots.length < h.firepower && G.deathTimer < 0 && h.state !== 'climb') {
    const s = new Shot(h.pos.x, h.pos.y, h.dir);
    G.sound('PLAYERGUN');
    s.push(G, 8 * h.dir);
    L.shots.push(s);
  }
}
function processQueue() {
  const L = G.level;
  while (L.queue.length) {
    const [t, x, y, d] = L.queue.shift();
    L.actors.push(spawn(t, x, y, d, L.tiles));
  }
  for (const s of L.sounds) playSound(s);
  L.sounds.length = 0;
}
function tick() {
  const L = G.level, h = G.hero;
  if (G.deathTimer === 0) { G.info(STR.died); G.after = restartLevel; return; }
  if (G.deathTimer > 0) {
    h.hidden = true;
    if (G.deathTimer > 30 && G.deathTimer % 2 === 0) G.firework(h.pos.x + 8, h.pos.y + 16, 4);
    G.deathTimer--;
  }
  for (const s of L.shots) s.act(G);
  L.shots = L.shots.filter((s) => s.alive);
  const msgs = L.msgs.splice(0);
  for (const m of msgs) for (const a of L.actors) if (a.alive && a.canMsg(m)) a.msg(G, m);
  let hurt = 0;
  const v = G.view;
  for (const a of L.actors) {
    if (!a.alive) continue;
    if (a.actsInvisible() || inter(a.pos, v)) {
      a.act(G);
      if (a.alive && a.hurts(G)) hurt++;
    }
  }
  L.actors = L.actors.filter((a) => a.alive);
  processQueue();
  h.getsHurt = hurt > 0;
  if (G.deathTimer < 0) {
    h.walking = (input.left !== input.right) && h.state !== 'climb';
    if (h.walking) h.dir = input.left ? -1 : 1;
    h.act(G);
    if (h.dead) { G.deathTimer = 80; playSound('PLAYERDEATH'); }
  }
  updateView();
  if (G.levelDone) levelComplete();
}
function levelComplete() {
  G.levelDone = false;
  const L = G.level;
  const real = G.levelIndex % 2 === 0;
  if (real) {
    let bonus = 0;
    const lines = [];
    if (L.cameras > 0 && G.camerasShot >= L.cameras) { bonus += 10000; lines.push('Alle camera\'s vernield!  10000'); }
    if (G.bonus.has('duke')) lines.push('D-U-K-E verzameld!     (al geteld)');
    if (G.reactors > 0) lines.push('Reactor vernietigd!    (al geteld)');
    G.hero.score += bonus;
    if (lines.length) { G.info('BONUS\n\n' + lines.join('\n')); }
    playSound('LEVELDONE');
  }
  G.after = (G.levelIndex === LEVEL_FILES.length - 1) ? () => endSequence() : () => startLevel(G.levelIndex + 1);
  if (!G.infoQueue.length) { const f = G.after; G.after = null; f(); }
}

// --------------------------------------------------------------- render
function renderBorders() {
  const B = BORDERS;
  for (let i = 0; i < B.length; i++) if (B[i] >= 0) drawTile(BORDER_START + B[i], (i % 40) * 8, Math.floor(i / 40) * 8);
}
function renderHUD() {
  const h = G.hero;
  drawText(String(Math.min(99999999, h.score)).padStart(8, '0'), 240, 24);
  const life = h.dead ? 0 : h.life;
  for (let i = 0; i < 8; i++) drawTile(i < life ? OB.HEALTH : OB.NONHEALTH, 240 + i * 8, 60);
  drawTile(OB.GUN, 264, 96);
  for (let i = 0; i < h.firepower; i++) drawTile(OB.SHOT, 240 + i * 16, 112);
  const inv = [h.inv.has('key_red') && OB.KEY, h.inv.has('key_green') && OB.KEY + 1, h.inv.has('key_blue') && OB.KEY + 2,
    h.inv.has('key_pink') && OB.KEY + 3, h.inv.has('boot') && OB.BOOT, h.inv.has('glove') && OB.GLOVE,
    h.inv.has('clamp') && OB.CLAMP, h.inv.has('accesscard') && OB.ACCESSCARD];
  inv.forEach((t, i) => { if (t) drawTile(t, 240 + (i % 4) * 16, 144 + Math.floor(i / 4) * 16); });
}
function renderLevel() {
  const L = G.level, v = G.view;
  ctx.save();
  ctx.beginPath(); ctx.rect(16 * SCALE, 16 * SCALE, 208 * SCALE, 160 * SCALE); ctx.clip();
  ctx.drawImage(G.backdrop, 0, 0, 208, 160, 16 * SCALE, 16 * SCALE, 208 * SCALE, 160 * SCALE);
  ctx.translate((16 - v.x) * SCALE, (16 - v.y) * SCALE);
  const T = L.tiles, sx = idiv(v.x, TW), ex = idiv(v.x + 208, TW) + 1, sy = idiv(v.y, TH), ey = idiv(v.y + 160, TH) + 1;
  for (let y = sy; y < ey; y++) for (let x = sx; x < ex; x++) {
    const t = T.getEff(x, y);
    if (t > 1 && t < 384) drawTile(t, x * TW, y * TH);
  }
  for (const a of L.actors) if (!a.fg() && inter(a.pos, rect(v.x - 64, v.y - 64, 336, 288))) a.render(G);
  G.hero.render(G);
  for (const a of L.actors) if (a.fg() && !(a instanceof Water) && inter(a.pos, rect(v.x - 64, v.y - 64, 336, 288))) a.render(G);
  for (const s of L.shots) s.render();
  ctx.restore();
  // water na de rest, zodat de weerspiegeling klopt
  ctx.save();
  ctx.beginPath(); ctx.rect(16 * SCALE, 16 * SCALE, 208 * SCALE, 160 * SCALE); ctx.clip();
  ctx.translate((16 - v.x) * SCALE, (16 - v.y) * SCALE);
  for (const a of L.actors) if (a instanceof Water && inter(a.pos, v)) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const X = (a.pos.x - v.x + 16) * SCALE, Y = (a.pos.y - v.y + 16) * SCALE;
    ctx.beginPath(); ctx.rect(16 * SCALE, 16 * SCALE, 208 * SCALE, 160 * SCALE); ctx.clip();
    ctx.save(); ctx.translate(X, Y + 64); ctx.scale(1, -1); ctx.drawImage(canvas, X, Y - 64, 64, 64, 0, 0, 64, 64); ctx.restore();
    ctx.fillStyle = 'rgba(0,0,170,0.6)'; ctx.fillRect(X, Y, 64, 64);
    ctx.fillStyle = 'rgba(85,255,255,0.9)';
    const o = (a.t | 0) % 4;
    for (let k = 0; k < 2; k++) ctx.fillRect(X + ((k * 32 + o * 8) % 64), Y + 6, 16, 4);
    ctx.restore();
  }
  ctx.restore();
}
function render() {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (G.mode === 'play' || G.mode === 'paused') {
    renderBorders(); renderHUD(); renderLevel();
    if (G.mode === 'paused') messageBox('Spel GEPAUZEERD.\n\nDruk op P om verder\nte gaan.', 120, 96);
    else if (G.infoQueue.length) messageBox(G.infoQueue[0], 120, 96);
  } else if (G.mode === 'picture') {
    ctx.drawImage(G.picture, 0, 0, 320, 200, 0, 0, 1280, 800);
    if (G.pictureText) messageBox(G.pictureText.t, G.pictureText.x, G.pictureText.y, G.pictureText.tl);
  } else if (G.mode === 'menu') renderMenu();
  else if (G.mode === 'loading') { drawText('Laden...', 128, 96); }
}

// --------------------------------------------------------------- menus
let titleImg = null;
const MENU_MAIN = [
  ['Nieuw spel starten', () => newGame()],
  ['Opgeslagen spel laden', () => showLoad()],
  ['Instructies', () => showPages(INSTRUCTION_PAGES)],
  ['Het verhaal', () => showPages(STORY_PAGES)],
  ['Highscores', () => showHighscores()],
  ['Instellingen', () => openMenu(MENU_SETTINGS, 'INSTELLINGEN')],
  ['Over deze versie', () => showPages(ABOUT_PAGES)],
];
const MENU_SETTINGS = [
  [() => 'Geluid: ' + (soundOn ? 'AAN' : 'UIT'), () => { soundOn = !soundOn; saveSettings(); }],
  [() => 'Tips: ' + (G.hintsOn ? 'AAN' : 'UIT'), () => { G.hintsOn = !G.hintsOn; saveSettings(); }],
  [() => 'HQ-sprites: ' + (useHQ ? 'AAN' : 'UIT'), () => { useHQ = !useHQ && !!hqSprites; saveSettings(); }],
  [() => 'Snelheid: ' + ['langzaam', 'normaal', 'snel'][[100, 80, 65].indexOf(G.tickMs)], () => { const s = [100, 80, 65]; G.tickMs = s[(s.indexOf(G.tickMs) + 1) % 3]; saveSettings(); }],
  [() => 'Beeld: ' + (aspect43 ? '4:3 (zoals DOS)' : '16:10 (pixels)'), () => { aspect43 = !aspect43; resize(); saveSettings(); }],
  ['Terug', () => back()],
];
const MENU_INGAME = [
  ['Verder spelen', () => { G.mode = 'play'; G.menu = null; }],
  ['Spel opslaan', () => showSave()],
  ['Level opnieuw beginnen', () => { G.menu = null; restartLevel(); }],
  ['Instellingen', () => openMenu(MENU_SETTINGS, 'INSTELLINGEN', true)],
  ['Instructies', () => showPages(INSTRUCTION_PAGES, true)],
  ['Stoppen (naar hoofdmenu)', () => quitToMenu()],
];
let menuStack = [];
function openMenu(items, title, keepGame) {
  if (G.menu) menuStack.push(G.menu);
  G.menu = { items, title, sel: 0, keepGame };
  G.mode = 'menu';
}
function back() {
  G.menu = menuStack.pop() || null;
  if (!G.menu) { if (G.level && G.inGame) G.mode = 'play'; else mainMenu(); }
}
function mainMenu() { menuStack = []; G.menu = null; G.inGame = false; G.level = null; openMenu(MENU_MAIN, 'HOOFDMENU'); }
function renderMenu() {
  const m = G.menu;
  if (m.keepGame && G.level) { renderBorders(); renderHUD(); renderLevel(); }
  else if (titleImg) { ctx.globalAlpha = 0.45; ctx.drawImage(titleImg, 0, 0, 320, 200, 0, 0, 1280, 800); ctx.globalAlpha = 1; }
  if (m.pages) { renderPage(m); return; }
  const labels = m.items.map((it) => (typeof it[0] === 'function' ? it[0]() : it[0]));
  const w = Math.max(m.title.length, ...labels.map((l) => l.length + 3));
  const lines = [m.title.padStart(Math.floor((w + m.title.length) / 2)), ''.padEnd(w, '-'), ''];
  labels.forEach((l) => lines.push('  ' + l));
  messageBox(lines.join('\n'), 160, 100);
  const t = Date.now();
  if ((t >> 8) % 2 === 0) {
    const rows = lines.length, x0 = Math.round(160 - (w + 2) * 4), y0 = Math.round(100 - (rows + 2) * 4);
    drawTile(OB.SHOT + ((t >> 6) & 3), x0 + 8 - 6, y0 + 8 + (3 + m.sel) * 8 - 4);
  }
}
function renderPage(m) {
  if (m.nameEntry !== undefined) { messageBox(m.pages[0], 160, 100); return; }
  messageBox(m.pages[m.page] + '\n\n' + (m.page < m.pages.length - 1 ? '  Druk op een toets...' : '  Druk op een toets.'), 160, 100);
}
function showPages(pages, keepGame) {
  if (G.menu) menuStack.push(G.menu);
  G.menu = { pages, page: 0, keepGame };
  G.mode = 'menu';
}
const STORY_PAGES = [
  '            HET VERHAAL\n\nHet is 1997. Dr. Proton en zijn leger\nTechbots hebben de grootste stad van\nde aarde veroverd. Ooit was hij een\ngeleerde (hij heette eerst Blunderwitz)\ndie besloot de aarde te gaan regeren.\n\nNa een radioactief ongeluk dat zijn\nhersenen veranderde, dook Dr. Proton\nonder en bouwde hij een leger van\ngeavanceerde robots: de Techbots. Elke\npoging van het leger om hem te\nverslaan eindigde in een ramp...',
  '            HET VERHAAL\n\nZelfbenoemd held Duke Nukem is de\nlaatste kans van de aarde. De CIA\nhuurt hem in om Dr. Proton te stoppen.\nGewapend met alleen een pistool en\nzijn grote mond is Duke de enige die\nmisschien een kans maakt.\n\n    EPISODE EEN: SHRAPNEL CITY\n\nEen vliegtuig dropt Duke boven op een\nenorme wolkenkrabber in de belegerde\nstad. Duke moet zich een weg banen\nnaar de schuilplaats van Dr. Proton,\ndiep onder de grond.'];
const INSTRUCTION_PAGES = [
  '            BESTURING\n\n  PIJL LINKS/RECHTS  lopen\n  CTRL of SPATIE     springen\n  ALT of X           schieten\n  PIJL OMHOOG        actie: deuren,\n                     liften, sleutels,\n                     briefjes lezen\n  PIJL OMLAAG        loslaten (haken)\n  P                  pauze\n  ESC                menu\n  F                  volledig scherm\n\nOp een tablet verschijnen\nknoppen op het scherm.',
  '         BELANGRIJK OM TE WETEN\n\nDuke heeft eten en drinken nodig om\ngezond te blijven: pak alle frisdrank\nen kip die je ziet (soms in kisten).\n\nSchiet de kisten open: er zitten\npunten, gezondheid en handige spullen\nin. Laarzen laten je hoger springen,\nextra pistolen geven meer vuurkracht.\n\nDr. Proton heeft kernreactoren\ngebouwd die zijn vallen van stroom\nvoorzien. Vernietig ze!',
  '         BELANGRIJK OM TE WETEN\n\nDuke heeft oneindig veel levens, maar\nals hij sterft begint het level\nopnieuw.\n\nVernietig alle camera\'s in een level\nvoor een geheime bonus. Er zijn nog\nmeer geheime bonussen.\n\nJe kunt alleen opslaan in de kleine\ngangen tussen de levels. Tip: sla na\nelk level op!'];
const ABOUT_PAGES = [
  '          OVER DEZE VERSIE\n\nDuke Nukem (1991), Apogee Software.\nSpel van Todd Replogle. Dit is de\ngratis shareware-episode 1.\n\nDeze HTML5-versie leest de originele\ngegevensbestanden (levels, graphics,\ngeluid) en bouwt de spellogica na.\nNaslag voor het gedrag: Freenukum van\nWolfgang Silbermayr (AGPL-3.0). HQ-\nsprites: ReDuke van K1n9_Duk3.\n\nNiet alles gedraagt zich exact als\nhet origineel (o.a. de helikopters,\nkonijnen en Dr. Proton).'];
function showHighscores() {
  const hs = loadHS();
  let t = '      HIGHSCORES\n------------------------\n';
  for (let i = 0; i < 10; i++) { const e = hs[i]; t += '\n' + String(i + 1).padStart(2) + '. ' + (e ? String(e.s).padStart(8) + '  ' + e.n : '       -'); }
  showPages([t]);
}
function loadHS() { try { return JSON.parse(localStorage.getItem('dn1_hs') || '[]'); } catch (e) { return []; } }
function addHS(n, s) { const hs = loadHS(); hs.push({ n, s }); hs.sort((a, b) => b.s - a.s); try { localStorage.setItem('dn1_hs', JSON.stringify(hs.slice(0, 10))); } catch (e) { /* */ } }
function slots() { try { return JSON.parse(localStorage.getItem('dn1_saves') || '{}'); } catch (e) { return {}; } }
function showSave() {
  if (G.levelIndex % 2 === 0) { G.menu = null; G.mode = 'play'; G.info('Je kunt alleen opslaan\nin de gangen tussen\nde levels.'); return; }
  const s = slots(), items = [];
  for (let i = 1; i <= 9; i++) {
    const e = s[i];
    items.push([(i + '. ' + (e ? 'level ' + (e.l + 1) / 2 + ', ' + e.s + ' pnt' : '(leeg)')), () => {
      const h = G.hero, all = slots();
      all[i] = { l: G.levelIndex, s: h.score, life: h.life, fp: h.firepower, inv: [...h.inv].filter((k) => !k.startsWith('key_')) };
      try { localStorage.setItem('dn1_saves', JSON.stringify(all)); } catch (e2) { /* */ }
      menuStack = []; G.menu = null; G.mode = 'play'; G.info('Je spel is OPGESLAGEN.\n\n     Druk op ENTER');
    }]);
  }
  items.push(['Terug', () => back()]);
  openMenu(items, 'SPEL OPSLAAN', true);
}
function showLoad() {
  const s = slots(), items = [];
  for (let i = 1; i <= 9; i++) if (s[i]) {
    const e = s[i];
    items.push([i + '. level ' + (e.l + 1) / 2 + ', ' + e.s + ' pnt', () => {
      const h = G.hero; h.resetAll(); h.score = e.s; h.life = e.life; h.firepower = e.fp; h.inv = new Set(e.inv);
      menuStack = []; G.menu = null; G.inGame = true; startLevel(e.l);
    }]);
  }
  if (!items.length) items.push(['Geen opgeslagen spellen', () => back()]);
  items.push(['Terug', () => back()]);
  openMenu(items, 'SPEL LADEN');
}
function quitToMenu() {
  const s = G.hero.score;
  if (s > 0) askName(s); else mainMenu();
}
function askName(score) {
  menuStack = []; G.menu = null; G.mode = 'menu';
  G.menu = { pages: [''], page: 0, nameEntry: '', score };
  G.menu.pages[0] = nameText(G.menu);
}
function nameText(m) { return '       HIGHSCORE\n------------------------\n\nScore: ' + m.score + '\n\nTyp je naam voor de\nDuke Nukem Hall of Fame:\n\n  ' + m.nameEntry + '-\n\nDruk op ENTER als je\nklaar bent.'; }
function newGame() {
  menuStack = []; G.menu = null; G.inGame = true; G.hero.resetAll(); G.hintsSeen = new Set();
  showPicture(decodePicture('BADGUY.DN1'), { t: STR.intro1, x: 0, y: 144, tl: true }, () =>
    showPicture(decodePicture('DUKE.DN1'), { t: STR.intro2, x: 112, y: 152, tl: true }, () => {
      startLevel(0); G.info(STR.goingIn); playSound('STARTGAME');
    }));
}
function showPicture(img, text, then) { G.mode = 'picture'; G.picture = img; G.pictureText = text; G.pictureThen = then; }
function endSequence() {
  const seq = STR.extro.slice();
  const step = () => {
    const e = seq.shift();
    if (!e) {
      showPicture(decodePicture('END.DN1'), { t: STR.finale, x: 160, y: 100 }, () => { G.inGame = false; askName(G.hero.score); });
      return;
    }
    showPicture(decodePicture(e[1]), { t: e[0], x: e[2] ? 112 : 0, y: e[0].split('\n').length > 4 ? 144 : 152, tl: true }, step);
  };
  step();
}

// ---------------------------------------------------------------- settings
let aspect43 = true;
function saveSettings() { try { localStorage.setItem('dn1_set', JSON.stringify({ soundOn, hints: G.hintsOn, hq: useHQ, tick: G.tickMs, aspect43 })); } catch (e) { /* */ } }
function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem('dn1_set') || '{}');
    if ('soundOn' in s) soundOn = s.soundOn; if ('hints' in s) G.hintsOn = s.hints; if ('hq' in s) useHQ = s.hq;
    if (s.tick) G.tickMs = s.tick; if ('aspect43' in s) aspect43 = s.aspect43;
  } catch (e) { /* */ }
}
function resize() {
  const W = window.innerWidth, H = window.innerHeight;
  const ar = aspect43 ? 4 / 3 : 16 / 10;
  let w = W, h = W / ar;
  if (h > H) { h = H; w = H * ar; }
  canvas.style.width = Math.floor(w) + 'px'; canvas.style.height = Math.floor(h) + 'px';
}
window.addEventListener('resize', resize);

// ----------------------------------------------------------- key handling
function confirmKey(code) { return ['Enter', 'Space', 'NumpadEnter', 'Escape', 'ControlLeft', 'ControlRight', 'KeyX', 'KeyZ'].includes(code); }
function menuKey(e) {
  const m = G.menu;
  if (m.nameEntry !== undefined) {
    if (e.key === 'Enter') { addHS(m.nameEntry.trim() || 'Duke', m.score); mainMenu(); showHighscores(); }
    else if (e.key === 'Backspace') m.nameEntry = m.nameEntry.slice(0, -1);
    else if (e.key.length === 1 && m.nameEntry.length < 15 && /[a-zA-Z0-9 .\-]/.test(e.key)) m.nameEntry += e.key;
    m.pages[0] = nameText(m);
    return;
  }
  if (m.pages) {
    if (m.page < m.pages.length - 1) m.page++;
    else back();
    return;
  }
  if (e.code === 'ArrowUp' || e.code === 'KeyW') m.sel = (m.sel + m.items.length - 1) % m.items.length;
  else if (e.code === 'ArrowDown' || e.code === 'KeyS') m.sel = (m.sel + 1) % m.items.length;
  else if (e.code === 'Enter' || e.code === 'Space' || e.code === 'NumpadEnter') { playSound('GETBONUSOBJ'); m.items[m.sel][1](); }
  else if (e.code === 'Escape') { if (m.items !== MENU_MAIN) back(); }
}
function dismissInfo() {
  G.infoQueue.shift();
  if (!G.infoQueue.length && G.after) { const f = G.after; G.after = null; f(); }
}
document.addEventListener('keydown', (e) => {
  initAudio();
  const k = KEYMAP[e.code];
  if (k || e.code === 'Space' || e.altKey || e.code.startsWith('Arrow') || e.code === 'Tab') e.preventDefault();
  if (e.code === 'KeyF' && G.mode !== 'menu') { toggleFullscreen(); return; }
  if (e.repeat && G.mode !== 'menu') return;
  if (G.mode === 'menu') { menuKey(e); return; }
  if (G.mode === 'picture') { const f = G.pictureThen; G.mode = 'none'; f && f(); return; }
  if (G.mode === 'paused') { if (e.code === 'KeyP' || e.code === 'Escape') G.mode = 'play'; return; }
  if (G.mode !== 'play') return;
  if (G.infoQueue.length) { if (confirmKey(e.code) || e.code === 'ArrowUp') dismissInfo(); return; }
  if (e.code === 'Escape') { openMenu(MENU_INGAME, 'MENU', true); return; }
  if (e.code === 'KeyP') { G.mode = 'paused'; return; }
  if (e.code === 'F10') { restartLevel(); return; }
  if (!k) return;
  input[k] = true;
  if (k === 'jump') G.hero.jump(G);
  if (k === 'fire') { G.hero.shooting = true; fireShot(); }
  if (k === 'up') { if (!G.hero.tryClimb(G)) interactStart(); }
}, { passive: false });
document.addEventListener('keyup', (e) => {
  const k = KEYMAP[e.code];
  if (e.code.startsWith('Alt')) e.preventDefault();
  if (!k) return;
  input[k] = false;
  if (G.mode !== 'play') return;
  if (k === 'fire') G.hero.shooting = false;
  if (k === 'up') interactEnd();
});
window.addEventListener('blur', () => { for (const k in input) input[k] = false; });
let interactTarget = null;
function interactStart() {
  const h = G.hero;
  const a = G.level.actors.find((x) => x.alive && x.canInteract(h) && touches(h.pos, x.pos));
  if (a) { interactEnd(); interactTarget = a; a.interactStart(G); processQueue(); }
}
function interactEnd() { if (interactTarget) { interactTarget.interactEnd(G); interactTarget = null; } }
function toggleFullscreen() {
  const el = document.documentElement;
  if (!document.fullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el);
  else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
}

// ---------------------------------------------------------- touch controls
const TOUCHCODE = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Space', fire: 'KeyX' };
const fakeKey = (type, code) => document.dispatchEvent(new KeyboardEvent(type, { code, key: code }));
function setupTouch() {
  const box = document.getElementById('touch');
  if (!('ontouchstart' in window) && !(navigator.maxTouchPoints > 0)) return;
  box.classList.add('aan');
  box.querySelectorAll('[data-k]').forEach((b) => {
    const k = b.dataset.k;
    b.addEventListener('pointerdown', (ev) => {
      ev.preventDefault(); initAudio(); b.classList.add('in');
      try { b.setPointerCapture(ev.pointerId); } catch (e) { /* */ }
      if (k === 'menu') fakeKey('keydown', 'Escape'); else fakeKey('keydown', TOUCHCODE[k]);
    });
    const up = (ev) => { ev.preventDefault(); b.classList.remove('in'); if (TOUCHCODE[k]) fakeKey('keyup', TOUCHCODE[k]); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
  });
}
canvas.addEventListener('pointerdown', (ev) => {
  ev.preventDefault(); initAudio();
  const r = canvas.getBoundingClientRect(), y = (ev.clientY - r.top) / r.height * 200;
  if (G.mode === 'menu' && G.menu && G.menu.items) {
    const m = G.menu, rows = m.items.length + 3, y0 = Math.round(100 - (rows + 2) * 4) + 8;
    const i = Math.floor((y - y0) / 8) - 3;
    if (i >= 0 && i < m.items.length) { m.sel = i; playSound('GETBONUSOBJ'); m.items[i][1](); }
  } else if (G.mode === 'menu' && G.menu && G.menu.nameEntry !== undefined) {
    const n = prompt('Je naam voor de Hall of Fame:', G.menu.nameEntry || 'Duke');
    if (n !== null) { G.menu.nameEntry = n.slice(0, 15); fakeKey('keydown', 'Enter'); }
  } else if (G.mode === 'picture' || G.mode === 'paused' || (G.mode === 'menu' && G.menu && G.menu.pages) || (G.mode === 'play' && G.infoQueue.length)) {
    if (G.mode === 'paused') G.mode = 'play'; else fakeKey('keydown', 'Enter');
  }
});
// ----------------------------------------------------------------- borders
const BORDERS = [4,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,2,-1,5,-1,8,-1,38,-1,39,-1,8,-1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,14,-1,8,-1,36,-1,37,-1,8,-1,15,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,14,-1,8,33,-1,34,-1,35,-1,8,15,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,14,-1,8,30,-1,31,-1,32,-1,8,15,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,-1,3,-1,3,-1,3,-1,3,-1,3,26,-1,27,-1,28,-1,29,-1,3,3,-1,3,-1,3,-1,3,-1,6,-1,8,-1,8,-1,8,-1,8,-1,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];

// -------------------------------------------------------------------- loop
let last = 0, acc = 0;
function frame(t) {
  const dt = Math.min(250, t - last); last = t;
  if (G.mode === 'play' && !G.infoQueue.length) {
    acc += dt;
    while (acc >= G.tickMs) { acc -= G.tickMs; tick(); if (G.mode !== 'play' || G.infoQueue.length) { acc = 0; break; } }
  } else acc = 0;
  render();
  requestAnimationFrame(frame);
}

// -------------------------------------------------------------------- boot
async function boot() {
  loadSettings();
  buildAtlas();
  parseSounds();
  await loadHQ();
  if (!hqSprites) useHQ = false;
  titleImg = decodePicture('DN.DN1'); patchTitle(titleImg);
  setupTouch(); resize();
  showPicture(titleImg, null, () => mainMenu());
  requestAnimationFrame(frame);
  window.DN1 = { G, startLevel, Level, input, tick, render, fireShot, interactStart, interactEnd, restartLevel, levelComplete };
}
boot();
})();
