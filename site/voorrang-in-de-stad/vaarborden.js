// Scheepvaartborden, getekend naar bijlage 7 van het Binnenvaartpolitiereglement. Een bord is [code, opschrift].
const ROOD = '#e8281c', BLAUW = '#0a49c4', ZWART = '#16181a', WIT = '#fbfbf8', GEEL = '#ffe600', GROEN = '#12934c';
const vlak = (g, kl, ...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.closePath(); g.fillStyle = kl; g.fill(); };
const lijn = (g, kl, dik, ...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.strokeStyle = kl; g.lineWidth = dik; g.lineCap = 'butt'; g.lineJoin = 'round'; g.stroke(); };
const tekst = (g, t, x, y, maat, kl = ZWART, breed = 170) => { g.fillStyle = kl; g.font = `800 ${maat}px Overpass,Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + maat * .06, breed); };
const pijl = (g, kl, dik, x0, y0, x1, y1) => { const h = Math.atan2(y1 - y0, x1 - x0), c = Math.cos(h), s = Math.sin(h), k = dik * 2; lijn(g, kl, dik, [x0, y0], [x1 - c * k, y1 - s * k]); vlak(g, kl, [x1, y1], [x1 - c * k * 1.25 - s * k * .75, y1 - s * k * 1.25 + c * k * .75], [x1 - c * k * 1.25 + s * k * .75, y1 - s * k * 1.25 - c * k * .75]); };
const rand = (g, x = 0, w = 256) => { g.fillStyle = ROOD; g.fillRect(x, 0, w, 256); g.fillStyle = WIT; g.fillRect(x + 28, 28, w - 56, 200); };
const blauw = (g, x = 0, w = 256) => { g.fillStyle = BLAUW; g.fillRect(x, 0, w, 256); g.strokeStyle = WIT; g.lineWidth = 5; g.strokeRect(x + 9, 9, w - 18, 238); };
const streep = (g, x = 0, w = 256) => lijn(g, ROOD, 20, [x + 24, 24], [x + w - 24, 232]);
const smal = 52, SW = 152; // hoge borden zijn smaller
const bolder = (g, kl) => { g.fillStyle = kl; g.beginPath(); g.roundRect(86, 62, 84, 40, 18); g.fill(); vlak(g, kl, [100, 96], [156, 96], [150, 132], [168, 176], [88, 176], [106, 132]); g.fillRect(70, 172, 116, 22); };
const anker = (g, kl, om) => { g.save(); g.translate(128, 128); if (om) g.scale(1, -1); lijn(g, kl, 14, [0, -52], [0, 62]); lijn(g, kl, 12, [-28, -34], [28, -34]); g.beginPath(); g.arc(0, -62, 10, 0, 7); g.strokeStyle = kl; g.lineWidth = 8; g.stroke(); g.beginPath(); g.arc(0, 6, 58, .35, Math.PI - .35); g.lineWidth = 15; g.stroke(); g.restore(); };
const golf = (g, y) => { g.beginPath(); g.moveTo(44, y); g.bezierCurveTo(90, y - 46, 110, y - 40, 128, y - 14); g.bezierCurveTo(150, y + 14, 176, y + 4, 212, y - 24); g.strokeStyle = ZWART; g.lineWidth = 17; g.stroke(); };
const ruit = (g, x, y, r, kl) => vlak(g, kl, [x, y - r], [x + r, y], [x, y + r], [x - r, y]);
const helft = (g, kl, links) => { ruit(g, 128, 128, 122, WIT); vlak(g, kl, [128, 6], [links ? 6 : 250, 128], [128, 250]); lijn(g, '#8b9094', 3, [128, 6], [250, 128], [128, 250], [6, 128], [128, 6]); };
const kegels = (g, n, vorm) => { blauw(g); if (vorm === 'op') vlak(g, WIT, [128, 46], [214, 204], [42, 204]); else if (vorm === 'neer') vlak(g, WIT, [42, 54], [214, 54], [128, 212]); else ruit(g, 128, 128, 94, WIT); const y0 = { op: 150, neer: 100, ruit: 128 }[vorm]; for (let i = 0; i < n; i++) { const y = y0 + (i - (n - 1) / 2) * 34; vlak(g, BLAUW, [108, y - 14], [148, y - 14], [128, y + 18]); } };
const getal = (x, d) => (/\d+([.,]\d+)?/.exec(x) || [d])[0].replace('.', ',');
const kruis = (g, dikke, smalle) => { blauw(g); g.fillStyle = WIT; for (const q of dikke) g.fillRect(...q); for (const q of smalle) g.fillRect(...q); };
const T = {
  'A.1': g => { g.fillStyle = ROOD; g.fillRect(0, 40, 256, 176); g.fillStyle = WIT; g.fillRect(6, 100, 244, 56); },
  'A.2': g => { rand(g, smal, SW); pijl(g, ZWART, 14, 106, 200, 106, 120); pijl(g, ZWART, 14, 150, 136, 150, 56); streep(g, smal, SW); },
  'A.4': g => { rand(g, smal, SW); pijl(g, ZWART, 14, 106, 52, 106, 204); pijl(g, ZWART, 14, 150, 204, 150, 52); streep(g, smal, SW); },
  'A.5': g => { rand(g); tekst(g, 'P', 128, 128, 168); streep(g); },
  'A.6': g => { rand(g); anker(g, ZWART, true); streep(g); },
  'A.7': g => { rand(g); bolder(g, ZWART); streep(g); },
  'A.9': g => { rand(g); golf(g, 112); golf(g, 168); streep(g); },
  'A.10_L': g => helft(g, ROOD, true), 'A.10_R': g => helft(g, ROOD, false),
  'B.1.a': (g, x, l) => { g.fillStyle = ROOD; g.fillRect(0, 48, 256, 160); g.fillStyle = WIT; g.fillRect(24, 72, 208, 112); l ? pijl(g, ZWART, 17, 214, 128, 42, 128) : pijl(g, ZWART, 17, 42, 128, 214, 128); },
  'B.1.b': g => { rand(g, smal, SW); pijl(g, ZWART, 17, 128, 212, 128, 44); },
  'B.3.b': g => { rand(g, smal, SW); lijn(g, ZWART, 14, [104, 48], [104, 74], [104, 74]); lijn(g, ZWART, 14, [104, 92], [104, 118]); lijn(g, ZWART, 14, [104, 136], [104, 162]); pijl(g, ZWART, 14, 104, 170, 104, 208); pijl(g, ZWART, 14, 152, 208, 152, 48); },
  'B.5': g => { rand(g); g.fillStyle = ZWART; g.beginPath(); g.roundRect(58, 110, 140, 36, 18); g.fill(); },
  'B.6': (g, x) => { rand(g); const t = getal(x, ''); tekst(g, t, 128, 128, t.length > 2 ? 104 : 140); },
  'B.8': g => { rand(g); g.fillStyle = ZWART; g.beginPath(); g.roundRect(110, 58, 36, 140, 18); g.fill(); },
  'B.9.a': g => { rand(g); g.fillStyle = ZWART; g.fillRect(28, 88, 200, 60); g.fillRect(106, 140, 44, 88); },
  'B.11': (g, x) => { rand(g); const t = getal(x, ''); tekst(g, 'VHF', 128, t ? 96 : 128, 76); if (t) tekst(g, t, 128, 168, 76); },
  'C.1': (g, x) => { rand(g); const t = getal(x, ''); if (t) tekst(g, t, 128, 92, 82); vlak(g, ZWART, [128, t ? 152 : 130], [190, 228], [66, 228]); },
  'C.2': (g, x) => { rand(g); const t = getal(x, ''); if (t) tekst(g, t, 128, 168, 82); vlak(g, ZWART, [66, 28], [190, 28], [128, t ? 104 : 126]); },
  'C.3': (g, x) => { rand(g); const t = getal(x, ''), y = t ? 176 : 128; if (t) tekst(g, t, 128, 82, 78); vlak(g, ZWART, [28, y - 52], [104, y], [28, y + 52]); vlak(g, ZWART, [228, y - 52], [152, y], [228, y + 52]); },
  'C.4': (g, x) => { rand(g); const t = getal(x, ''); if (t) tekst(g, t, 128, 128, 104); },
  'C.5': (g, x) => { rand(g); vlak(g, ZWART, [40, 128], [92, 40], [216, 40], [216, 216], [92, 216]); tekst(g, getal(x, ''), 146, 128, 88, WIT, 120); },
  'D.1.a': g => ruit(g, 128, 128, 116, GEEL), 'D.1.b': g => { ruit(g, 66, 128, 62, GEEL); ruit(g, 190, 128, 62, GEEL); },
  'D.2_L': g => helft(g, GROEN, true), 'D.2_R': g => helft(g, GROEN, false),
  'E.2': g => { blauw(g); vlak(g, WIT, [158, 40], [92, 140], [126, 140], [92, 196], [78, 184], [74, 222], [108, 206], [100, 200], [164, 118], [130, 118], [182, 40]); },
  'E.5': g => { blauw(g); tekst(g, 'P', 128, 128, 176, WIT); },
  'E.5.1': (g, x) => { blauw(g); tekst(g, getal(x, ''), 128, 128, 140, WIT); },
  'E.5.3': (g, x) => { blauw(g); tekst(g, /^[IVX]+$/.test(x) ? x : 'I', 128, 128, 160, WIT); },
  'E.5.8': g => kegels(g, 0, 'neer'), 'E.5.12': g => kegels(g, 0, 'ruit'), 'E.5.13': g => kegels(g, 1, 'ruit'), 'E.5.14': g => kegels(g, 2, 'ruit'),
  'E.7': g => { blauw(g); bolder(g, WIT); },
  'E.7.1': g => { blauw(g); lijn(g, WIT, 12, [196, 206], [186, 104], [132, 46]); lijn(g, WIT, 4, [132, 46], [100, 126]); g.fillStyle = WIT; g.beginPath(); g.roundRect(56, 160, 96, 34, 8); g.fill(); vlak(g, WIT, [72, 164], [84, 134], [124, 134], [136, 164]); g.fillRect(64, 190, 16, 14); g.fillRect(128, 190, 16, 14); },
  'E.8': g => { blauw(g); g.strokeStyle = WIT; g.lineWidth = 20; g.beginPath(); g.arc(120, 136, 66, 1.1, 5.6); g.stroke(); vlak(g, WIT, [208, 56], [204, 128], [144, 96]); },
  'E.9.b': g => kruis(g, [[96, 12, 60, 232]], [[150, 112, 94, 32]]), 'E.9.c': g => kruis(g, [[96, 12, 60, 232]], [[12, 112, 90, 32]]),
  'E.11': g => { blauw(g, smal, SW); lijn(g, WIT, 24, [smal + 14, 14], [smal + SW - 14, 242]); },
  'E.13': g => { blauw(g); g.fillStyle = WIT; g.fillRect(88, 58, 80, 16); g.fillRect(120, 66, 16, 40); lijn(g, WIT, 34, [212, 122], [96, 122], [78, 140], [78, 184]); g.fillRect(56, 178, 44, 14); },
  'E.16': g => { blauw(g); tekst(g, 'sport', 128, 124, 72, WIT, 210); },
  'E.23': (g, x) => { blauw(g); const t = getal(x, ''); tekst(g, 'VHF', 128, t ? 94 : 128, 78, WIT); if (t) tekst(g, t, 128, 170, 78, WIT); },
  'E.25': g => { blauw(g); g.fillStyle = WIT; g.beginPath(); g.roundRect(92, 96, 70, 64, 14); g.fill(); g.fillRect(60, 106, 36, 12); g.fillRect(60, 138, 36, 12); g.fillRect(160, 120, 48, 16); },
  'H.1': (g, x) => { g.fillStyle = WIT; g.fillRect(28, 58, 200, 140); g.strokeStyle = ZWART; g.lineWidth = 6; g.strokeRect(34, 64, 188, 128); tekst(g, getal(x, ''), 128, 128, 104); },
};
// Aanvulling boven of onder het hoofdbord: zwarte tekst op een wit bord.
function aanvulling(g, x, y, h) { g.fillStyle = WIT; g.fillRect(0, y, 256, h); g.strokeStyle = ZWART; g.lineWidth = 6; g.strokeRect(4, y + 4, 248, h - 8);
  const w = x.split(/\s+/), R = ['']; for (const q of w) if ((R.at(-1) + ' ' + q).trim().length <= Math.max(11, Math.ceil(x.length / 3))) R[R.length - 1] = (R.at(-1) + ' ' + q).trim(); else R.push(q); const m = Math.min(56, (h - 20) / R.length); R.forEach((r, i) => tekst(g, r, 128, y + h / 2 + (i - (R.length - 1) / 2) * m, m * .92, ZWART, 232)); }
// Zijbord met een punt: het hoofdbord geldt in die richting, eventueel met de lengte erop.
function zijbord(g, x0, links, x) { const p = links ? [[x0 + 124, 66], [x0 + 124, 190], [x0 + 50, 190], [x0 + 4, 128], [x0 + 50, 66]] : [[x0 + 4, 66], [x0 + 4, 190], [x0 + 78, 190], [x0 + 124, 128], [x0 + 78, 66]]; vlak(g, WIT, ...p); lijn(g, ZWART, 5, ...p, p[0], p[1]); if (x) tekst(g, x, x0 + (links ? 74 : 54), 128, 40, ZWART, 72); }
const sleutel = c => T[c] ? c : { 'D.1.c': 'D.1.a', 'B.11.a': 'B.11', 'B.11.b': 'B.11', 'H.1.a': 'H.1' }[c] || (/^B\.1\.a_/.test(c) ? 'B.1.a' : null);
export const kentVaar = c => !!sleutel(c), VAARCODES = Object.keys(T);
export function tekenVaar(g, c, x = '') { const k = sleutel(c); if (!k) return false; T[k](g, x, /_L$/.test(c)); return true; }
// Heel bord op 512 x 512: hoofdbord in het midden (256 breed), aanvulling erboven en eronder, zijborden links en rechts.
export function tekenGeheel(g, c, x, boven, onder, links, rechts) { g.save(); g.translate(128, 100); if (c) tekenVaar(g, c, x); if (boven) aanvulling(g, boven, -84, 80); if (onder) aanvulling(g, onder, c ? 260 : 70, c ? 116 : 140); if (links !== null) zijbord(g, -128, true, links); if (rechts !== null) zijbord(g, 256, false, rechts); g.restore(); }
