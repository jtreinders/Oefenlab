// A4b.2 — generieke procedurele bouwstenen voor regionale scènes.
// Pure rekenfuncties (geen document) voor ruis, kleur en het hoogteveld, plus tekenfuncties
// die een canvascontext krijgen. Een hoogteveld is een schematisch perspectief: x = breedte
// in beeld, d = diepte (0 = horizon, 1 = voorgrond). Geen gemeten terrein en geen schaal.

export const W = 1600, H = 900;
export const klem = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const glad = (a, b, v) => { const t = klem((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// ---------- ruis ----------
export function hash2(x, y) { let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
export function ruis2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, oct = 4) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < oct; i++) { s += a * ruis2(x * f + i * 17.3, y * f - i * 9.1); n += a; a *= .5; f *= 2.03; } return s / n; }
export function kam(x, y, oct = 4) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < oct; i++) { s += a * (1 - Math.abs(2 * ruis2(x * f + i * 31.7, y * f + i * 5.3) - 1)) ** 2; n += a; a *= .5; f *= 2.1; } return s / n; }

// ---------- kleur ----------
export const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const meng = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export function verloop(stops, t) {
  t = klem(t); for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const [t0, c0] = stops[i - 1], [t1, c1] = stops[i]; return meng(rgb(c0), rgb(c1), (t - t0) / (t1 - t0 || 1)); }
  return rgb(stops.at(-1)[1]);
}

// ---------- hoogteveld ----------
/**
 * Bouwt een hoogteveld: per rij (diepte) en kolom de beeld-y, de hoogtewaarde en of een punt verborgen is.
 * spec: {horizon, voor, rijen, macht, schaal, hoogte(x,d)}. `hoogte` is een schematische tekenwaarde.
 */
export function maakHoogteveld(spec) {
  const {horizon, voor = 818, rijen = 300, macht = 1.6, schaal = 1, hoogte, voorrand = .9} = spec;
  const ds = new Float32Array(rijen), basis = new Float32Array(rijen), k = new Float32Array(rijen);
  for (let r = 0; r < rijen; r++) { const d = r / (rijen - 1); ds[r] = d; basis[r] = horizon + (voor - horizon) * d ** macht; k[r] = schaal * (.12 + .88 * d ** 1.15); }
  const z = new Float32Array(rijen * W), y = new Float32Array(rijen * W), dek = new Float32Array(rijen * W);
  // Naar de voorrand loopt het terrein uit tot de bodemdoorsnede, zoals in het gematigde voorbeeld.
  for (let r = 0; r < rijen; r++) for (let x = 0; x < W; x++) { const h = hoogte(x, ds[r]) * (1 - glad(voorrand, 1, ds[r])); z[r * W + x] = h; y[r * W + x] = basis[r] - h * k[r]; }
  // dek[r,x] = hoogste (kleinste y) punt van alle rijen vóór r: wat daarachter lager ligt, is onzichtbaar.
  for (let x = 0; x < W; x++) { let m = Infinity; for (let r = rijen - 1; r >= 0; r--) { dek[r * W + x] = m; m = Math.min(m, y[r * W + x]); } }
  const rijVan = d => klem(Math.round(d * (rijen - 1)), 0, rijen - 1);
  return {
    rijen, ds, basis, k, z, y, dek, horizon, voor,
    /** Beeldpunt bij (x, d), met perspectieffactor en hoogtewaarde. */
    punt(x, d) { const r = rijVan(d), xi = klem(Math.round(x), 0, W - 1); return {x, y: y[r * W + xi], z: z[r * W + xi], d: ds[r], p: .25 + .75 * ds[r] ** 1.2}; },
    /** Zichtbaar als geen nabijere rij ervoor omhoog komt. `marge` in beeldpixels. */
    zichtbaar(x, d, marge = 0) { const r = rijVan(d), xi = klem(Math.round(x), 0, W - 1); return y[r * W + xi] <= dek[r * W + xi] + marge; },
    helling(x, d) { const r = rijVan(d), xi = klem(Math.round(x), 2, W - 3), r2 = Math.min(rijen - 1, r + 1); return Math.hypot((z[r * W + xi + 2] - z[r * W + xi - 2]) / 4, (z[r2 * W + xi] - z[r * W + xi]) * rijen / 60); }
  };
}

/**
 * Tekent het terrein van een hoogteveld pixel voor pixel, ver naar dichtbij.
 * opt: {kleur(z,helling,x,d,n) → [r,g,b], licht:[lx,ld,sterkte,minimum] (lx > 0: van links; ld > 0: van voren), nevel, nevelSterkte, korrel, tot, overslaan(x,d)}
 */
export function tekenHoogteveld(c, veld, opt) {
  const img = c.getImageData(0, 0, W, H), px = img.data, {rijen, ds, y, z} = veld;
  let kl2 = null;
  const [lx, ld, sterkte = .9, minimum = .34] = opt.licht || [.9, .6], nev = opt.nevel, ns = opt.nevelSterkte ?? .7, korrel = opt.korrel ?? 10, tot = opt.tot ?? veld.voor + 2;
  for (let r = 0; r < rijen; r++) {
    const d = ds[r], r2 = Math.min(rijen - 1, r + 1), haze = ns * (1 - d) ** 2.2;
    for (let x = 0; x < W; x++) {
      if (opt.overslaan && opt.overslaan(x, d)) continue; // bijvoorbeeld zee: die ligt in een eigen laag
      const i = r * W + x, y0 = y[i], y1 = r === rijen - 1 ? tot : Math.max(y[r2 * W + x], y0 + 1);
      const xa = x > 1 ? x - 2 : x, xb = x < W - 2 ? x + 2 : x;
      const dzx = (z[r * W + xb] - z[r * W + xa]) / (xb - xa), dzd = (z[r2 * W + x] - z[i]) * (rijen / 80);
      const helling = Math.hypot(dzx, dzd), licht = klem(.66 - lx * dzx * sterkte - ld * dzd * .35 * sterkte, minimum, 1.14); // ld > 0: licht van voren
      const ya = Math.max(0, Math.floor(y0)), yb = Math.min(H, Math.ceil(y1)), lang = yb - ya > 3 && opt.wandInterpolatie;
      let kl = opt.kleur(z[i], helling, x, d, hash2(x, r));
      kl = [kl[0] * licht, kl[1] * licht, kl[2] * licht];
      if (nev) kl = meng(kl, nev, haze);
      for (let yy = ya; yy < yb; yy++) {
        // Steile wand: één rij beslaat veel pixels. Interpoleer de hoogte per pixel, zodat lagen in de
        // wand horizontaal doorlopen in plaats van per rij te verspringen (zigzag).
        let k = kl;
        if (lang && (yy - ya) % 2 === 0) {
          const zp = z[i] + (z[r2 * W + x] - z[i]) * ((yy - y0) / (y1 - y0));
          k = opt.kleur(zp, helling, x, d, hash2(x, r));
          k = [k[0] * licht, k[1] * licht, k[2] * licht];
          if (nev) k = meng(k, nev, haze);
          kl2 = k;
        } else if (lang) k = kl2;
        const g = (hash2(x * 3 + yy, yy * 7 - x) - .5) * korrel, o = (yy * W + x) * 4;
        px[o] = k[0] + g; px[o + 1] = k[1] + g; px[o + 2] = k[2] + g; px[o + 3] = 255;
      }
    }
  }
  c.putImageData(img, 0, 0);
}

/**
 * Water op een hoogteveld (rivier, meer of droog bed). `water(x,d)` → null of {kern: 0..1}.
 * Alleen zichtbare cellen worden getekend; het waterniveau volgt het (uitgesleten) terrein.
 */
export function tekenWaterveld(c, veld, water, stijl) {
  const img = c.getImageData(0, 0, W, H), px = img.data, {rijen, ds, y, dek} = veld;
  const nev = stijl.nevel, ns = stijl.nevelSterkte ?? .6;
  for (let r = 0; r < rijen; r++) {
    const d = ds[r], r2 = Math.min(rijen - 1, r + 1), haze = ns * (1 - d) ** 2.2;
    for (let x = 0; x < W; x++) {
      const w = water(x, d); if (!w) continue;
      const i = r * W + x; if (y[i] > dek[i] + .5) continue;
      const y0 = y[i], y1 = r === rijen - 1 ? veld.voor + 2 : Math.max(y[r2 * W + x], y0 + 1);
      const st = w.stijl ? stijl.varianten[w.stijl] : stijl;
      let kl = meng(rgb(st.rand), rgb(st.midden), glad(0, .55, w.kern));
      const glans = st.glans && hash2(x >> 2, r) > (st.glansKans ?? .985) - .02 * d ? .5 : 0;
      if (glans) kl = meng(kl, rgb(st.glans), glans);
      // Bij een lage kijkhoek (ver weg) weerspiegelt water meer lucht.
      if (st.spiegeling) kl = meng(kl, rgb(st.lucht), st.spiegeling * (1 - .65 * d));
      // Lange, platte rimpels: horizontaal uitgerekte ruis, lichter (lucht) en donkerder (golfdal).
      if (st.rimpel) { const q = ruis2(x / 110, r * 2.3) * .7 + ruis2(x / 23, r * 4.1) * .3; kl = meng(kl, q > .5 ? rgb(st.glans || st.midden) : rgb(st.rand), st.rimpel * glad(.5, .85, Math.abs(q - .5) * 2 + .5)); }
      kl = meng(kl, rgb(st.rand), (1 - klem(w.kern * 4)) * .5);
      // Donkere weerspiegeling van bos of rotsen langs de verre oever.
      if (w.ver && st.oeverspiegel) kl = meng(kl, rgb(st.oeverspiegel), glad(.6, 0, w.kern) * .85);
      if (nev) kl = meng(kl, nev, haze);
      for (let yy = Math.max(0, Math.floor(y0)); yy < Math.min(H, Math.ceil(y1)); yy++) {
        const o = (yy * W + x) * 4, g = (hash2(x + yy * 5, yy) - .5) * (stijl.korrel ?? 6);
        px[o] = kl[0] + g; px[o + 1] = kl[1] + g; px[o + 2] = kl[2] + g; px[o + 3] = 255;
      }
    }
  }
  c.putImageData(img, 0, 0);
}

// ---------- planten als sprites ----------
// Elke plantsoort is een tekenfunctie op een klein canvas; de scène kiest soort en maat.
// Nevel wordt per niveau vooraf gemengd, zodat verre planten in de lucht wegvallen.
const sprite = (b, h, f) => { const s = document.createElement('canvas'); s.width = b; s.height = h; f(s.getContext('2d'), b, h); return s; };
function blob(c, x, y, r, kl, lichtKl, schaduwKl) {
  const g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
  g.addColorStop(0, css(lichtKl)); g.addColorStop(.55, css(kl)); g.addColorStop(1, css(schaduwKl));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
// Amazone: asymmetrische takgroepen met een fijn, onregelmatig bladmozaïek.
// Alleen nieuwe tropische vormen gebruiken deze tekenaar; bestaande regio's blijven gelijk.
function tropenkroon(c, b, h, kl, n, reus = false) {
  const basis = rgb(kl), donker = meng(basis, [9, 25, 20], .64);
  const cx = .43 + n(301) * .12, cy = reus ? .32 : .48;
  if (reus) {
    c.strokeStyle = '#645b46'; c.lineWidth = b * .025;
    c.beginPath(); c.moveTo(b * .5, h); c.quadraticCurveTo(b * .46, h * .65, b * cx, h * cy); c.stroke();
  }
  const groepen = Array.from({length: 13}, (_, i) => {
    const a = n(i + 20) * 6.283, r = Math.sqrt(n(i + 50));
    return {x: cx + Math.cos(a) * r * .29, y: cy + Math.sin(a) * r * .18,
      rx: .10 + n(i + 80) * .10, ry: .07 + n(i + 110) * .08};
  }).sort((a, b) => a.y - b.y);
  for (let j = 0; j < groepen.length; j++) {
    const g = groepen[j];
    if (reus) {
      c.strokeStyle = '#514d39'; c.lineWidth = b * .012;
      c.beginPath(); c.moveTo(b * cx, h * .61); c.lineTo(b * g.x, h * g.y); c.stroke();
    }
    c.fillStyle = css(donker); c.beginPath();
    for (let k = 0; k <= 32; k++) {
      const a = k / 32 * 6.283, r = .82 + n(j * 37 + k + 500) * .18;
      const x = b * (g.x + Math.cos(a) * g.rx * r), y = h * (g.y + Math.sin(a) * g.ry * r);
      if (!k) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath(); c.fill();
    for (let k = 0; k < 190; k++) {
      const a = n(j * 211 + k + 900) * 6.283, r = Math.sqrt(n(j * 211 + k + 4000));
      const x = g.x + Math.cos(a) * g.rx * r * .95, y = g.y + Math.sin(a) * g.ry * r * .9;
      const licht = klem(.65 - Math.cos(a) * r * .22 - Math.sin(a) * r * .38);
      const kleur = meng(donker, meng(basis, [189, 202, 119], .24 + n(k + j * 43) * .14), licht);
      c.fillStyle = css(kleur, .85); c.beginPath();
      c.ellipse(b * x, h * y, b * (.008 + n(k + 700) * .016), h * (.006 + n(k + 800) * .012), -.35, 0, 6.283); c.fill();
    }
  }
}
export const PLANTVORMEN = {
  'tropen-kroon': (c,b,h,kl,n) => tropenkroon(c,b,h,kl,n),
  'tropen-reus': (c,b,h,kl,n) => tropenkroon(c,b,h,kl,n,true),
  // Kroon in een gesloten kronendak: bloemkoolachtige koepel van kleine klonten, geen zichtbare stam.
  // Licht van linksboven; de onderrand blijft donker zodat kronen elkaar overlappen met diepte.
  kroon(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [226, 236, 160], .38), donker = meng(basis, [8, 22, 12], .62);
    c.fillStyle = css(donker); c.beginPath(); c.ellipse(b * .5, h * .62, b * .44, h * .3, 0, 0, 7); c.fill();
    const klonten = [];
    for (let i = 0; i < 46; i++) {
      const a = n(i) * Math.PI, rr = Math.sqrt(n(i + 50)), x = .5 - Math.cos(a) * rr * .4, y = .62 - Math.sin(a) * rr * .42;
      klonten.push({x, y, r: .055 + .06 * n(i + 100) * (1 - rr * .4)});
    }
    klonten.sort((p, q) => p.y - q.y);
    for (const k of klonten) {
      const t = klem(.75 - (k.x - .3) * .6 - (k.y - .3) * 1.1), eigen = meng(basis, [255, 255, 200], (n(k.x * 99) - .5) * .12);
      blob(c, b * k.x, h * k.y, b * k.r, meng(donker, eigen, .35 + .65 * t), meng(eigen, licht, t), donker);
    }
  },
  // Uitstekende reus boven het kronendak: korte zichtbare stam, brede, platte kroon van klonten.
  reus(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [226, 236, 160], .36), donker = meng(basis, [8, 22, 12], .6);
    c.strokeStyle = '#5d4e3c'; c.lineWidth = b * .04; c.beginPath(); c.moveTo(b * .5, h); c.lineTo(b * .5, h * .42); c.stroke();
    c.lineWidth = b * .018; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(b * .5, h * .5); c.quadraticCurveTo(b * (.5 + s * .14), h * .42, b * (.5 + s * .28), h * .36); c.stroke(); }
    c.fillStyle = css(donker); c.beginPath(); c.ellipse(b * .5, h * .36, b * .42, h * .12, 0, 0, 7); c.fill();
    for (let i = 0; i < 40; i++) { const x = .14 + .72 * n(i), y = .36 - .14 * Math.sin((x - .14) / .72 * Math.PI) * n(i + 50); const t = klem(.8 - (x - .2) - (y - .2) * 2); blob(c, b * x, h * y, b * (.035 + .035 * n(i + 90)), meng(donker, basis, .4 + .6 * t), meng(basis, licht, t), donker); }
  },
  palm(c, b, h, kl, n) {
    const basis = rgb(kl), donker = meng(basis, [10, 30, 15], .45);
    c.strokeStyle = '#7a6a52'; c.lineWidth = b * .035; c.beginPath(); c.moveTo(b * .5, h); c.quadraticCurveTo(b * (.46 + n(1) * .08), h * .6, b * .5, h * .25); c.stroke();
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI + (i / 8) * Math.PI + (n(i) - .5) * .3, l = b * (.32 + n(i + 9) * .12);
      c.strokeStyle = css(i % 2 ? basis : donker); c.lineWidth = b * .03; c.beginPath(); c.moveTo(b * .5, h * .25);
      c.quadraticCurveTo(b * .5 + Math.cos(a) * l * .6, h * .25 + Math.sin(a) * l * .5 - b * .06, b * .5 + Math.cos(a) * l, h * .25 + Math.max(.05, Math.sin(a) + .6) * l * .55); c.stroke();
    }
  },
  // Schermacacia van droge gebieden: grillige stam, platte, ijle kroon (veel licht valt erdoor).
  acacia(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [225, 220, 170], .35), donker = meng(basis, [35, 32, 15], .5);
    c.strokeStyle = '#5a4634'; c.lineCap = 'round'; c.lineWidth = b * .028;
    c.beginPath(); c.moveTo(b * .5, h); c.quadraticCurveTo(b * .46, h * .75, b * .5, h * .56); c.stroke();
    c.lineWidth = b * .014; for (const s of [-1, 1, -.4, .5]) { c.beginPath(); c.moveTo(b * .5, h * .62); c.quadraticCurveTo(b * (.5 + s * .1), h * .5, b * (.5 + s * .33), h * .42); c.stroke(); }
    c.fillStyle = css(donker, .85); c.beginPath(); c.ellipse(b * .5, h * .42, b * .42, h * .06, 0, 0, 7); c.fill();
    for (let i = 0; i < 70; i++) { const x = .1 + .8 * n(i), y = .4 - .07 * n(i + 80) - .03 * Math.sin((x - .1) / .8 * Math.PI); c.fillStyle = css(meng(donker, meng(basis, licht, n(i + 9)), .3 + .7 * (1 - (y - .3) * 6))); c.beginPath(); c.ellipse(b * x, h * y, b * (.02 + .02 * n(i + 40)), h * (.012 + .01 * n(i + 60)), 0, 0, 7); c.fill(); }
  },
  // Olijfboom: korte, kronkelige stam, ronde grijsgroene kroon.
  olijf(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [235, 235, 210], .35), donker = meng(basis, [30, 35, 25], .5);
    const stam = b * (.37 + .22 * n(205));
    c.lineCap = 'round';
    const krom = (kleur, breedte, verschuif = 0) => {
      c.strokeStyle = kleur; c.lineWidth = b * breedte; c.beginPath();
      c.moveTo(stam + verschuif, h * .97); c.bezierCurveTo(stam - b * .10, h * .79, stam + b * .17, h * .73, stam + b * .04, h * .55); c.stroke();
    };
    krom('#4b4235', .063); krom('#9c9076', .020, -b * .009);
    for (let k = 0; k < 5; k++) {
      const x = b * (.18 + .16 * k + .08 * (n(k+40)-.5)), y = h * (.29 + .22 * n(k+50));
      c.strokeStyle = '#71634f'; c.lineWidth = b * .025; c.beginPath();
      c.moveTo(stam, h * .69); c.quadraticCurveTo(x, h * .63, x, y); c.stroke();
      for (let i = 0; i < 17; i++) {
        const j = k * 31 + i, a = n(j) * Math.PI * 2, r = Math.sqrt(n(j+303));
        const px = x + Math.cos(a) * r * b * .15, py = y + Math.sin(a) * r * h * .14;
        blob(c, px, py, b * (.025 + .042*n(j+117)), basis, licht, donker);
        c.strokeStyle = css(licht, .55); c.lineWidth = Math.max(.6,b*.008); c.beginPath();
        c.moveTo(px-b*.018,py);c.lineTo(px+b*.018,py-h*.014);c.stroke();
      }
    }
  },
  // Cipres: smalle, donkere zuil.
  cipres(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [200, 215, 170], .25), donker = meng(basis, [5, 15, 5], .5);
    for (let i = 0; i < 30; i++) { const t = i / 29, w = b * .2 * Math.sin(Math.PI * (.08 + .92 * t)) ** .7; blob(c, b * (.5 + (n(i) - .5) * w / b), h * (.04 + .9 * t), Math.max(1, w * (.7 + .3 * n(i + 40))), basis, licht, donker); }
  },
  // Kale berk in de winter: witte stam, fijne takken.
  'berk-kaal'(c, b, h, kl, n) {
    c.strokeStyle = '#ece8df'; c.lineWidth = b * .045; c.beginPath(); c.moveTo(b * .5, h); c.lineTo(b * .5, h * .25); c.stroke();
    c.strokeStyle = 'rgba(90,70,60,.75)'; c.lineWidth = 1;
    for (let i = 0; i < 18; i++) { const y = h * (.25 + .5 * n(i)), s = n(i + 20) > .5 ? 1 : -1; c.beginPath(); c.moveTo(b * .5, y); c.quadraticCurveTo(b * (.5 + s * .15), y - h * .08, b * (.5 + s * (.18 + .2 * n(i + 40))), y - h * (.12 + .08 * n(i + 60))); c.stroke(); }
  },
  struik(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [235, 230, 170], .3), donker = meng(basis, [25, 25, 10], .55);
    for (let i = 0; i < 12; i++) blob(c, b * (.2 + .6 * n(i)), h * (.62 + .25 * n(i + 20)), b * (.1 + .08 * n(i + 40)), basis, licht, donker);
  },
  pol(c, b, h, kl, n) {
    const basis = rgb(kl); c.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (n(i) - .5) * 1.9; c.strokeStyle = css(meng(basis, [250, 235, 180], n(i + 50) * .4)); c.lineWidth = 1 + b * .012; c.beginPath(); c.moveTo(b * .5, h); c.quadraticCurveTo(b * .5 + Math.cos(a) * b * .2, h * .6, b * .5 + Math.cos(a) * b * .42, h * (1 - .8 * Math.abs(Math.sin(a)) * (.6 + .4 * n(i + 9)))); c.stroke(); }
  },
  naald(c, b, h, kl, n) {
    const basis = rgb(kl), donker = meng(basis, [5, 15, 10], .5), licht = meng(basis, [200, 220, 170], .25);
    c.fillStyle = '#4c3b2c'; c.fillRect(b * .48, h * .8, b * .04, h * .2);
    for (let i = 0; i < 9; i++) { const t = i / 8, w = b * (.08 + .34 * t), yy = h * (.06 + .78 * t); c.fillStyle = css(i % 2 ? basis : donker); c.beginPath(); c.moveTo(b * .5, yy - h * .1); c.lineTo(b * .5 - w, yy + h * .05); c.quadraticCurveTo(b * .5, yy + h * .02, b * .5 + w, yy + h * .05); c.closePath(); c.fill(); }
    c.fillStyle = css(licht, .35); c.beginPath(); c.moveTo(b * .5, h * .02); c.lineTo(b * .3, h * .8); c.lineTo(b * .5, h * .78); c.fill();
  },
  berk(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [240, 245, 180], .35), donker = meng(basis, [20, 30, 10], .5);
    c.fillStyle = '#e9e5da'; c.fillRect(b * .48, h * .35, b * .04, h * .65);
    for (let i = 0; i < 10; i++) blob(c, b * (.5 + (n(i) - .5) * .4), h * (.2 + .35 * n(i + 20)), b * (.07 + .06 * n(i + 40)), basis, licht, donker);
  },
  steen(c, b, h, kl, n) {
    const basis = rgb(kl), licht = meng(basis, [255, 250, 235], .35), donker = meng(basis, [20, 15, 10], .5);
    for (let i = 0; i < 4; i++) { const x = b * (.25 + .5 * n(i)), w = b * (.15 + .15 * n(i + 5)), y = h * .9; c.fillStyle = css(donker); c.beginPath(); c.ellipse(x, y, w, w * .55, 0, Math.PI, 0); c.fill(); c.fillStyle = css(licht); c.beginPath(); c.ellipse(x - w * .2, y - w * .15, w * .6, w * .3, 0, Math.PI, 0); c.fill(); }
  }
};

// Sneeuw op takken: witte vlekken alleen waar de plant zelf al getekend is (bovenkanten).
function sneeuwlaag(c, b, h, sterkte, n) {
  c.save(); c.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 60; i++) { const x = n(i + 300) * b, y = n(i + 400) * h; c.fillStyle = `rgba(246,249,252,${sterkte * (.55 + .45 * n(i + 500))})`; c.beginPath(); c.ellipse(x, y, b * (.04 + .05 * n(i + 600)), h * .018, 0, 0, 7); c.fill(); }
  c.restore();
}

/** Vooraf getekende varianten per vorm, kleur en nevelniveau. */
export function maakSpritebank(soorten, nevel, niveaus = 5, atlas = null) {
  const bank = {};
  for (const [naam, def] of Object.entries(soorten)) {
    bank[naam] = [];
    for (let v = 0; v < def.varianten; v++) {
      const kl = def.kleuren[v % def.kleuren.length], n = i => hash2(v * 97 + i, naam.length * 13);
      const basis = sprite(def.b, def.h, (c, b, h) => { if(atlas){c.drawImage(atlas.beeld,...atlas.vakken[naam][v],0,0,b,h);return;} PLANTVORMEN[def.vorm](c, b, h, kl, n); if (def.sneeuw) sneeuwlaag(c, b, h, def.sneeuw, n); });
      bank[naam].push(Array.from({length: niveaus}, (_, l) => {
        if (!nevel || l === 0) return basis;
        return sprite(def.b, def.h, c => { c.drawImage(basis, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = css(nevel, l / niveaus * .85); c.fillRect(0, 0, def.b, def.h); });
      }));
    }
  }
  return bank;
}

/**
 * Plaatst en tekent planten op een hoogteveld, ver naar dichtbij, alleen waar zichtbaar en niet in water.
 * kies(x,d,z,helling,n) → null of {soort, maat}. maat in beeldpixels op de voorgrond.
 */
export function tekenPlantveld(c, veld, bank, kies, opt) {
  const items = [], aantal = opt.pogingen, inWater = opt.inWater || (() => false), niveaus = bank[Object.keys(bank)[0]][0].length;
  for (let i = 0; i < aantal; i++) {
    const n = j => hash2(i * 7 + j, j * 131 + 3);
    // Gelijkmatig over de beeldhoogte, niet over de diepte: geen propvolle horizon.
    const yb = veld.horizon + (veld.voor - veld.horizon) * n(1), d = klem(((yb - veld.horizon) / (veld.voor - veld.horizon)) ** (1 / 1.6)), x = n(2) * W;
    if (inWater(x, d) || !veld.zichtbaar(x, d, 1)) continue;
    const p = veld.punt(x, d), keuze = kies(x, d, p.z, veld.helling(x, d), n);
    if (keuze) items.push({p, ...keuze, v: Math.floor(n(9) * bank[keuze.soort].length)});
  }
  items.sort((a, b) => a.p.d - b.p.d);
  for (const it of items) {
    const s = bank[it.soort][it.v][Math.min(niveaus - 1, Math.floor((1 - it.p.d) ** 1.6 * niveaus))];
    const hgt = it.maat * it.p.p, b = hgt * s.width / s.height;
    if (opt.schaduw) { c.fillStyle = 'rgba(20,30,20,.18)'; c.beginPath(); c.ellipse(it.p.x + b * .12, it.p.y, b * .3, Math.max(1, hgt * .05), 0, 0, 7); c.fill(); }
    c.drawImage(s, it.p.x - b / 2, it.p.y - hgt * .97, b, hgt);
  }
  return items.length;
}

/** Bodemdoorsnede zonder asset: lagen met golvende grenzen, korrel en losse stenen. */
export function tekenBodemlagen(c, b, zeeBreedte = 0) {
  for (let j = 0; j < b.lagen.length; j++) {
    c.fillStyle = b.lagen[j]; c.beginPath(); c.moveTo(0, 820 + j * b.dikte);
    for (let x = 0; x <= W; x += 8) c.lineTo(x, 820 + j * b.dikte + 4 * Math.sin(x / 210 + j * 1.7) + 3 * (ruis2(x / 90, j) - .5));
    c.lineTo(W, H); c.lineTo(0, H); c.fill();
  }
  for (let i = 0; i < 9000 * (b.korrel ?? 1); i++) { c.fillStyle = i % 2 ? 'rgba(255,248,230,.16)' : 'rgba(30,25,20,.18)'; c.fillRect(hash2(i, 1) * W, 822 + hash2(i, 2) * 78, 1 + hash2(i, 3) * 4, 1); }
  if (b.steen) for (let i = 0; i < 160; i++) { const x = zeeBreedte + hash2(i, 5) * (W - zeeBreedte), y = 830 + hash2(i, 6) * 66, r = 1.5 + hash2(i, 7) * 3.5; c.fillStyle = css(rgb(b.steen), .7); c.beginPath(); c.ellipse(x, y, r * 1.4, r, 0, 0, 7); c.fill(); }
  if (b.grondwater) { const [y0, y1] = b.grondwater; const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(70,120,150,0)'); g.addColorStop(.5, 'rgba(70,120,150,.32)'); g.addColorStop(1, 'rgba(70,120,150,.12)'); c.fillStyle = g; c.fillRect(zeeBreedte, y0, W - zeeBreedte, y1 - y0); }
  if (zeeBreedte && b.zeeKleur) { const g = c.createLinearGradient(0, 817, 0, 900); g.addColorStop(0, b.zeeKleur); g.addColorStop(1, 'rgba(40,80,110,.0)'); c.fillStyle = g; c.fillRect(0, 817, zeeBreedte, 50); }
  c.fillStyle = b.dek[0]; c.fillRect(zeeBreedte, 817, W - zeeBreedte, 5); c.fillStyle = b.dek[1]; c.fillRect(zeeBreedte, 821, W - zeeBreedte, 3);
}
