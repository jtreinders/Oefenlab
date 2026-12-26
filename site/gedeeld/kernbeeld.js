/* Kernbeeld: stof → atoom → atoomkern, met de echte aantallen deeltjes.
   Eigen code (Oefenlab). De beeldtaal lijkt op de Straling-animatie, maar er is niets uit overgenomen.
   Gebruik: import { maakKernbeeld } from '../gedeeld/kernbeeld.js';
            const beeld = maakKernbeeld(canvas, { element: { Z:79, N:118, sym:'Au', naam:'goud', stof:'metaal', kleur:'#d4a72c' } });
            beeld.zet(anderElement);  beeld.stop();
   opties.banen: false = zonder blauwe stippellijnen (wisselen met beeld.banen(true/false)).
   opties.kleuren: { proton, neutron, elektron } (hex) = andere kleuren, bijvoorbeeld gelijk aan de andere tekeningen in een lab (#2038).
   stof: 'metaal' | 'twee' (twee-atomige moleculen) | 'los' (losse atomen) | 'rooster' (atoomrooster) | 'geen'
   Pauze en opnieuw: via gedeeld/animatie-bediening.js (OefenlabAnimatie), als die geladen is. */

const KLEUREN = { proton: '#2f86d6', neutron: '#e09a48', elektron: '#3fbf4a' };
const INKT = '#16233b', ZACHT = '#55647e';
const LETTER = "'Atkinson Hyperlegible', 'Segoe UI', system-ui, sans-serif";

/* ---------- kleine hulpjes ---------- */
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function mix(hex, naar, t) {
  const a = parseInt(hex.slice(1), 16), b = parseInt(naar.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
  const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
  const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
  return `rgb(${r},${g},${bl})`;
}
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
function klok() {
  const A = window.OefenlabAnimatie;
  return A ? A.now() : performance.now();
}
const minderBeweging = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Een belicht bolletje, één keer getekend en daarna geschaald hergebruikt. */
const spriteCache = new Map();
function bolSprite(kleur, glans = 1) {
  const key = kleur + glans;
  if (spriteCache.has(key)) return spriteCache.get(key);
  const S = 96, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), r = S / 2 - 2;
  // basis: licht van linksboven
  let gr = g.createRadialGradient(S * 0.36, S * 0.32, r * 0.05, S / 2, S / 2, r);
  gr.addColorStop(0, mix(kleur, '#ffffff', 0.55));
  gr.addColorStop(0.45, kleur);
  gr.addColorStop(0.85, mix(kleur, '#000000', 0.35));
  gr.addColorStop(1, mix(kleur, '#000000', 0.55));
  g.fillStyle = gr; g.beginPath(); g.arc(S / 2, S / 2, r, 0, Math.PI * 2); g.fill();
  // weerkaatst licht onderaan
  gr = g.createRadialGradient(S * 0.6, S * 0.78, 0, S * 0.6, S * 0.78, r * 0.6);
  gr.addColorStop(0, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(S / 2, S / 2, r, 0, Math.PI * 2); g.fill();
  // glansplek
  gr = g.createRadialGradient(S * 0.34, S * 0.28, 0, S * 0.34, S * 0.28, r * 0.42);
  gr.addColorStop(0, `rgba(255,255,255,${0.95 * glans})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(S / 2, S / 2, r, 0, Math.PI * 2); g.fill();
  // dunne rand
  g.strokeStyle = mix(kleur, '#000000', 0.6); g.globalAlpha = 0.5; g.lineWidth = 1.5;
  g.beginPath(); g.arc(S / 2, S / 2, r, 0, Math.PI * 2); g.stroke();
  spriteCache.set(key, c);
  return c;
}

/* ---------- de kern: precies Z protonen en N neutronen, dicht gepakt ---------- */
const kernCache = new Map();
function pakKern(Z, N) {
  const key = Z + '/' + N;
  if (kernCache.has(key)) return kernCache.get(key);
  const A = Z + N, r = rng(A * 7919 + Z), pts = [];
  const Rb = 0.5 * Math.cbrt(A / 0.64);
  for (let i = 0; i < A; i++) {
    // begin op een fibonacci-bol met een willekeurige straal
    const y = 1 - (2 * (i + 0.5)) / A, rr = Math.sqrt(1 - y * y), th = i * 2.399963;
    const s = Rb * Math.cbrt(r());
    pts.push([Math.cos(th) * rr * s, y * s, Math.sin(th) * rr * s]);
  }
  for (let it = 0; it < 140; it++) {
    for (let i = 0; i < A; i++) {
      const p = pts[i];
      for (let j = i + 1; j < A; j++) {
        const q = pts[j], dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 1 && d2 > 1e-9) {
          const d = Math.sqrt(d2), f = (1 - d) / d * 0.5;
          p[0] -= dx * f; p[1] -= dy * f; p[2] -= dz * f;
          q[0] += dx * f; q[1] += dy * f; q[2] += dz * f;
        }
      }
      const k = 0.985; p[0] *= k; p[1] *= k; p[2] *= k; // licht naar het midden
    }
  }
  // protonen en neutronen goed gemengd
  const soort = Array.from({ length: A }, (_, i) => (i < Z ? 'p' : 'n'));
  for (let i = A - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [soort[i], soort[j]] = [soort[j], soort[i]]; }
  let straal = 0;
  for (const p of pts) straal = Math.max(straal, Math.hypot(p[0], p[1], p[2]));
  const kern = { pts, soort, straal: straal + 0.5 };
  kernCache.set(key, kern);
  return kern;
}

/* Elektronen per schil (K, L, M, N …) zoals in Binas: K 2, L 8, M 18, N 32. IJzer is 2-8-14-2, koper 2-8-18-1.
   De tabel volgt de elektronenconfiguratie van de grondtoestand (opvulvolgorde met de bekende uitzonderingen
   zoals chroom, koper, palladium en goud). Eén teken per schil, in grondtal 36; atoomnummer 1 tot en met 118.
   Besluit JT 24-12-2026 (audit Vakinhoud): geen schillen van 2-8-8-18 meer, dat zijn de lengtes van de perioden. */
const SCHILLEN = '1;2;21;22;23;24;25;26;27;28;281;282;283;284;285;286;287;288;2881;2882;2892;28a2;28b2;28d1;28d2;28e2;28f2;28g2;28i1;28i2;28i3;28i4;28i5;28i6;28i7;28i8;28i81;28i82;28i92;28ia2;28ic1;28id1;28id2;28if1;28ig1;28ii;28ii1;28ii2;28ii3;28ii4;28ii5;28ii6;28ii7;28ii8;28ii81;28ii82;28ii92;28ij92;28il82;28im82;28in82;28io82;28ip82;28ip92;28ir82;28is82;28it82;28iu82;28iv82;28iw82;28iw92;28iwa2;28iwb2;28iwc2;28iwd2;28iwe2;28iwf2;28iwh1;28iwi1;28iwi2;28iwi3;28iwi4;28iwi5;28iwi6;28iwi7;28iwi8;28iwi81;28iwi82;28iwi92;28iwia2;28iwk92;28iwl92;28iwm92;28iwo82;28iwp82;28iwp92;28iwr82;28iws82;28iwt82;28iwu82;28iwv82;28iww82;28iww83;28iwwa2;28iwwb2;28iwwc2;28iwwd2;28iwwe2;28iwwf2;28iwwg2;28iwwh2;28iwwi2;28iwwi3;28iwwi4;28iwwi5;28iwwi6;28iwwi7;28iwwi8'.split(';');
export function schillen(Z) {
  const rij = SCHILLEN[Math.round(Z) - 1];
  if (rij) return [...rij].map(c => parseInt(c, 36));
  const basis = [...SCHILLEN[SCHILLEN.length - 1]].map(c => parseInt(c, 36));   // voorspelde elementen na 118: een nieuwe buitenste schil
  return Z > SCHILLEN.length ? [...basis, Math.round(Z) - SCHILLEN.length] : [];
}

/* ---------- 3D draaien en projecteren ---------- */
function draai(p, a, b) {
  // eerst om de y-as (a), dan kantelen om de x-as (b)
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca;
  const y = p[1] * cb - z * sb, z2 = p[1] * sb + z * cb;
  return [x, y, z2];
}

export function maakKernbeeld(canvas, opties = {}) {
  const ctx = canvas.getContext('2d');
  const { proton: PROTON, neutron: NEUTRON, elektron: ELEKTRON } = { ...KLEUREN, ...opties.kleuren };
  // gloed en wolk: de vaste groene tinten, of de eigen elektronkleur
  const eigenE = ELEKTRON !== KLEUREN.elektron;
  const gloed = a => eigenE ? rgba(ELEKTRON, a) : `rgba(90,230,110,${a})`;
  const WOLK_VOOR = eigenE ? rgba(ELEKTRON, 0.55) : 'rgba(120,240,140,0.55)', WOLK_ACHTER = eigenE ? rgba(ELEKTRON, 0.35) : 'rgba(80,200,110,0.35)';
  let el = opties.element, toonBanen = opties.banen !== false, weergave = opties.weergave || 'schillen', anim = null, wolkDoek = null, wolkSleutel = '', W = 0, H = 0, dpr = 1, lay = null, frameId = null, levend = true;
  let elektronen = [], banen = [], stofAtomen = [];
  const t0 = klok();
  const extra = { a: 0, b: 0 };   // zelf draaien met muis of vinger

  function bouw() {
    const r = rng(el.Z * 31 + 5);
    // gestippelde banen: een paar grote cirkels en breedtecirkels, vaste stand
    banen = [];
    for (let i = 0; i < 7; i++) banen.push({ soort: 'groot', a: r() * Math.PI, b: (i / 7) * Math.PI + r() * 0.3 });
    for (const h of [-0.62, -0.25, 0.25, 0.62]) banen.push({ soort: 'breedte', h });
    // elektronen: per schil een straal; elk elektron op een eigen kantelde cirkel
    elektronen = [];
    const sch = schillen(el.Z), n = sch.length;
    sch.forEach((aantal, k) => {
      const straal = n === 1 ? 0.92 : 0.45 + 0.55 * (k / (n - 1));
      for (let i = 0; i < aantal; i++) {
        elektronen.push({ straal, a: r() * Math.PI * 2, b: r() * Math.PI, fase: r() * Math.PI * 2,
          snel: (0.22 + 0.12 * r()) / Math.sqrt(straal) * (r() < 0.5 ? 1 : -1) });
      }
    });
    // stof: posities in een uitsnede met eenheidsstraal
    stofAtomen = [];
    const s = el.stof;
    if (s === 'metaal' || s === 'rooster') {
      const d = 0.24;
      for (let rij = -5; rij <= 5; rij++) for (let kol = -5; kol <= 5; kol++) {
        const x = kol * d + (rij % 2 ? d / 2 : 0), y = rij * d * 0.866;
        if (Math.hypot(x, y) < 1.05) stofAtomen.push({ x, y, z: (rij + kol) % 2 ? 0 : 1 });
      }
    } else if (s === 'twee' || s === 'los') {
      for (let i = 0; i < 9; i++) {
        const hoek = r() * Math.PI * 2, af = Math.sqrt(r()) * 0.72;
        stofAtomen.push({ x: Math.cos(hoek) * af, y: Math.sin(hoek) * af, rot: r() * Math.PI, z: 1 });
      }
      stofAtomen[0].x = 0; stofAtomen[0].y = 0;
    }
    // het uitgelichte atoom zit het dichtst bij het midden
    let best = 0, bd = 9;
    stofAtomen.forEach((a, i) => { const d = Math.hypot(a.x, a.y); if (d < bd) { bd = d; best = i; } });
    stofAtomen.forEach((a, i) => { a.uit = i === best; });
  }

  function maat() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(280, rect.width); H = Math.max(280, rect.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const breed = W >= 720;
    if (breed) {
      const R = Math.min(W * 0.19, H * 0.34);
      lay = { breed, R,
        atoom: { x: W * 0.47, y: H * 0.5 },
        stof: { x: W * 0.11, y: H * 0.66, r: Math.min(W * 0.085, H * 0.2) },
        kern: { x: W * 0.84, y: H * 0.47, r: Math.min(W * 0.12, H * 0.27) } };
    } else if (H / W <= 1.3) {
      // compact: naast een werkblad of op een telefoon in een lage strook
      const m = Math.min(W, H), R = Math.min(W * 0.27, H * 0.3);
      lay = { breed, compact: true, R,
        atoom: { x: W * 0.37, y: H * 0.5 },
        stof: { x: m * 0.1 + 10, y: m * 0.1 + 18, r: m * 0.085 },
        kern: { x: W * 0.8, y: H * 0.6, r: Math.min(W * 0.16, H * 0.19) } };
    } else {
      const R = Math.min(W * 0.3, H * 0.2);
      lay = { breed, R,
        atoom: { x: W * 0.5, y: H * 0.44 },
        stof: { x: W * 0.2, y: H * 0.12, r: Math.min(W * 0.14, H * 0.09) },
        kern: { x: W * 0.68, y: H * 0.82, r: Math.min(W * 0.22, H * 0.13) } };
    }
  }

  /* ---------- tekenen ---------- */
  function tekst(t, x, y, { vet = false, maat = 14, kleur = INKT, uitlijn = 'left' } = {}) {
    ctx.font = `${vet ? 700 : 400} ${maat}px ${LETTER}`;
    ctx.fillStyle = kleur; ctx.textAlign = uitlijn; ctx.textBaseline = 'alphabetic';
    ctx.fillText(t, x, y);
  }
  function aanwijzer(x1, y1, x2, y2, kop, regels, uitlijn) {
    ctx.strokeStyle = INKT; ctx.lineWidth = 1.2; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = INKT; ctx.beginPath(); ctx.arc(x1, y1, 3.5, 0, Math.PI * 2); ctx.fill();
    const m = lay.breed ? 15 : 13, tx = uitlijn === 'right' ? x2 - 4 : x2 + 4;
    tekst(kop, tx, y2 + 4, { vet: true, maat: m, uitlijn });
    (regels || []).forEach((rg, i) => tekst(rg, tx, y2 + 4 + (i + 1) * (m + 4), { maat: m - 1, uitlijn, kleur: INKT }));
  }
  function stippellijn(x1, y1, x2, y2) {
    ctx.strokeStyle = 'rgba(70,80,95,0.75)'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
  }
  /* raaklijnen van een punt naar een cirkel, voor de zoomlijnen */
  function raakpunten(px, py, cx, cy, r) {
    const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy);
    if (d <= r) return null;
    const a = Math.atan2(dy, dx), b = Math.acos(r / d);
    return [[cx + r * Math.cos(a + b), cy + r * Math.sin(a + b)], [cx + r * Math.cos(a - b), cy + r * Math.sin(a - b)]];
  }

  /* vaste maat: Rpx is de straal van de grootste kern (oganesson-294); kleinere kernen worden echt kleiner */
  function tekenKern(cx, cy, Rpx, a, b, schaduw, vast = false) {
    const k = pakKern(el.Z, el.N);
    const schaal = vast ? Rpx / pakKern(118, 176).straal : Math.min(Rpx / k.straal, Rpx * 0.5);
    Rpx = k.straal * schaal;
    const lijst = k.pts.map((p, i) => { const q = draai(p, a, b); return { x: q[0], y: q[1], z: q[2], s: k.soort[i] }; });
    lijst.sort((u, v) => u.z - v.z);
    if (schaduw) {
      const g = ctx.createRadialGradient(cx, cy + Rpx * 1.15, 0, cx, cy + Rpx * 1.15, Rpx * 1.1);
      g.addColorStop(0, 'rgba(20,30,45,0.28)'); g.addColorStop(1, 'rgba(20,30,45,0)');
      ctx.save(); ctx.translate(cx, cy + Rpx * 1.15); ctx.scale(1, 0.22);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, Rpx * 1.1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    const sp = bolSprite(PROTON), sn = bolSprite(NEUTRON);
    const diep = k.straal || 1;
    for (const d of lijst) {
      const persp = 1 + 0.12 * (d.z / diep);
      const rr = schaal * 0.52 * persp, x = cx + d.x * schaal * persp, y = cy + d.y * schaal * persp;
      ctx.drawImage(d.s === 'p' ? sp : sn, x - rr, y - rr, rr * 2, rr * 2);
      const donker = 0.32 * (1 - (d.z / diep + 1) / 2);
      if (donker > 0.02) { ctx.fillStyle = `rgba(10,20,40,${donker})`; ctx.beginPath(); ctx.arc(x, y, rr * 0.98, 0, Math.PI * 2); ctx.fill(); }
    }
    return Rpx;
  }

  function cirkelPunten(baan, a, b, n = 72) {
    const uit = [];
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      let p;
      if (baan.soort === 'groot') {
        // cirkel in het xz-vlak, gekanteld
        const q = [Math.cos(t), 0, Math.sin(t)];
        p = draai(draai(q, baan.a, baan.b), 0, 0);
      } else {
        const rr = Math.sqrt(1 - baan.h * baan.h);
        p = [Math.cos(t) * rr, baan.h, Math.sin(t) * rr];
      }
      uit.push(draai(p, a, b));
    }
    return uit;
  }

  function tekenAtoom(t) {
    const { x: cx, y: cy } = lay.atoom, R = lay.R;
    const a = t * 0.00012 + extra.a, b = -0.38 + extra.b;
    // zachte donkere schaduw rond de wolk
    const rh = Math.min(R * 1.5, cy - 2, H - cy - 2, lay.breed ? 9e9 : W / 2 + R * 0.2);
    let g = ctx.createRadialGradient(cx, cy, R * 0.35, cx, cy, rh);
    g.addColorStop(0, 'rgba(22,28,38,0.62)'); g.addColorStop(0.6, 'rgba(22,28,38,0.3)'); g.addColorStop(1, 'rgba(22,28,38,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rh, 0, Math.PI * 2); ctx.fill();
    // doorzichtige bol
    g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
    g.addColorStop(0, 'rgba(150,225,235,0.20)'); g.addColorStop(0.8, 'rgba(90,180,200,0.10)'); g.addColorStop(1, 'rgba(120,215,230,0.35)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

    const lijnen = toonBanen ? banen.map(bn => cirkelPunten(bn, a, b)) : [];
    const trek = (voor) => {
      if (!lijnen.length) return;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = voor ? 1.3 : 1;
      ctx.strokeStyle = voor ? 'rgba(120,215,230,0.85)' : 'rgba(120,215,230,0.32)';
      ctx.beginPath();
      for (const pts of lijnen) {
        let aan = false;
        for (const p of pts) {
          const zicht = voor ? p[2] >= 0 : p[2] < 0;
          const x = cx + p[0] * R, y = cy + p[1] * R;
          if (zicht) { if (aan) ctx.lineTo(x, y); else ctx.moveTo(x, y); aan = true; } else aan = false;
        }
      }
      ctx.stroke(); ctx.setLineDash([]);
    };
    // elektronen op hun plek
    const ep = elektronen.map(e => {
      const hoek = e.fase + t * 0.001 * e.snel;
      const q = draai(draai([Math.cos(hoek) * e.straal, 0, Math.sin(hoek) * e.straal], e.a, e.b), a, b);
      return q;
    });
    const se = bolSprite(ELEKTRON);
    const tekenE = (voor) => {
      const re = Math.max(3, R * 0.034);
      for (const q of ep) {
        if ((q[2] >= 0) !== voor) continue;
        const x = cx + q[0] * R, y = cy + q[1] * R, rr = re * (1 + 0.15 * q[2]);
        ctx.globalAlpha = voor ? 1 : 0.55;
        const gg = ctx.createRadialGradient(x, y, 0, x, y, rr * 2.6);
        gg.addColorStop(0, gloed(0.45)); gg.addColorStop(1, gloed(0));
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, rr * 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.drawImage(se, x - rr, y - rr, rr * 2, rr * 2);
      }
      ctx.globalAlpha = 1;
    };
    if (weergave === 'wolk') {
      const w = wolk(R);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(w, cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2); ctx.restore();
    } else { trek(false); tekenE(false); }
    // kern in het midden (sterk vergroot)
    const A = el.Z + el.N, kr = R * Math.min(0.26, 0.04 * Math.cbrt(A) + 0.02);
    tekenKern(cx, cy, kr, t * 0.0003 + extra.a, -0.3 + extra.b, false);
    if (weergave !== 'wolk') { trek(true); tekenE(true); }
    // rand
    ctx.strokeStyle = 'rgba(120,215,230,0.55)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    return kr;
  }

  /* Wolk: per schil een kansverdeling, als vaste puntenwolk (bolsymmetrisch, dus draaien hoeft niet). */
  function wolk(R) {
    const key = el.Z + '/' + Math.round(R) + '/' + dpr;
    if (wolkDoek && wolkSleutel === key) return wolkDoek;
    const S = Math.ceil(R * 2.2 * dpr), c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d'), m = S / 2, schaal = R * dpr, r = rng(el.Z * 97 + 3);
    const sch = schillen(el.Z), n = sch.length;
    const gauss = () => { let u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    sch.forEach((aantal, k) => {
      const straal = n === 1 ? 0.62 : 0.32 + 0.6 * (k / (n - 1));
      const punten = Math.min(2200, 180 + aantal * 55);
      for (let i = 0; i < punten; i++) {
        // richting uniform op de bol; afstand rond de schilstraal (buitenste schil breder)
        const zz = 2 * r() - 1, th = 2 * Math.PI * r(), rr = Math.sqrt(1 - zz * zz);
        const d = Math.max(0.02, straal * (1 + (0.16 + 0.1 * (k === n - 1)) * gauss()));
        const x = m + Math.cos(th) * rr * d * schaal, y = m + zz * d * schaal;
        const diep = Math.sin(th) * rr; // voorkant iets lichter
        g.fillStyle = diep > 0 ? WOLK_VOOR : WOLK_ACHTER;
        g.beginPath(); g.arc(x, y, (1.1 + 0.7 * r()) * dpr, 0, Math.PI * 2); g.fill();
      }
    });
    wolkDoek = c; wolkSleutel = key;
    return c;
  }

  /* ---------- verval: alfa, bèta, gamma, elektronvangst, splijting ---------- */
  const DX = -0.42, DY = -0.91; // richting waarin straling de kern verlaat (schuin omhoog)
  const VERVAL_NAAM = { a: 'alfaverval', 'b-': 'bèta-min-verval', 'b+': 'bèta-plus-verval', ec: 'elektronvangst', it: 'gammastraling', g: 'gammastraling', sf: 'spontane splijting' };
  function kiesUitgezonden(k, soort, a, b) {
    // werk met de stand van de kern op het moment van verval
    const pos = k.pts.map(p => draai(p, a, b));
    const idx = pos.map((q, i) => i);
    const rechtsboven = i => pos[i][0] * DX + pos[i][1] * DY + pos[i][2] * 0.3;
    idx.sort((i, j) => rechtsboven(j) - rechtsboven(i));
    if (soort === 'a') {
      const p = idx.filter(i => k.soort[i] === 'p').slice(0, 2), n = idx.filter(i => k.soort[i] === 'n').slice(0, 2);
      return { weg: [...p, ...n], om: [] };
    }
    if (soort === 'b-') return { weg: [], om: [idx.find(i => k.soort[i] === 'n')] };
    if (soort === 'b+' || soort === 'ec') return { weg: [], om: [idx.find(i => k.soort[i] === 'p')] };
    return { weg: [], om: [] };
  }
  function tekenVerval(cx, cy, Rpx, t) {
    const k = pakKern(anim.Z, anim.N);
    const schaal = Rpx / pakKern(118, 176).straal;
    const f = Math.min(1, (klok() - anim.start) / anim.duur);           // 0..1
    const vlieg = Math.max(0, (f - 0.25) / 0.75);                      // na een kwart begint het wegschieten
    const e = 1 - Math.pow(1 - vlieg, 2);
    const spr = { p: bolSprite(PROTON), n: bolSprite(NEUTRON) };
    const lijst = k.pts.map((p, i) => {
      const q = draai(p, anim.a, anim.b);
      let x = q[0], y = q[1], z = q[2], soort = k.soort[i], alpha = 1;
      if (anim.keuze.weg.includes(i)) {         // alfadeeltje
        const ci = anim.keuze.weg.indexOf(i), off = [[-.45, -.3], [.45, -.3], [-.3, .4], [.3, .4]][ci];
        const sx = DX * (k.straal + 0.6), sy = DY * (k.straal + 0.6), weg = e * (k.straal * 0.8 + 1.5);
        x = x + (sx + off[0] - x) * Math.min(1, f * 4) + DX * weg; y = y + (sy + off[1] - y) * Math.min(1, f * 4) + DY * weg; z = k.straal + 1;
      }
      if (anim.keuze.om.includes(i) && f > 0.3) soort = soort === 'n' ? 'p' : 'n';
      if (anim.soort === 'sf') { const kant = Math.sign(q[0] || 1); x += kant * e * k.straal * 0.55; y += (kant > 0 ? -1 : 1) * e * k.straal * 0.35; }
      return { x, y, z, s: soort, flits: anim.keuze.om.includes(i) && f > 0.22 && f < 0.42 };
    }).sort((u, v) => u.z - v.z);
    for (const d of lijst) {
      const rr = schaal * 0.52, x = cx + d.x * schaal, y = cy + d.y * schaal;
      if (d.flits) { const gg = ctx.createRadialGradient(x, y, 0, x, y, rr * 3); gg.addColorStop(0, 'rgba(255,230,90,0.9)'); gg.addColorStop(1, 'rgba(255,230,90,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, rr * 3, 0, Math.PI * 2); ctx.fill(); }
      ctx.drawImage(spr[d.s], x - rr, y - rr, rr * 2, rr * 2);
    }
    const kr = k.straal * schaal, ux = DX, uy = DY;
    const label = (txt, x, y) => tekst(txt, x, y, { vet: true, maat: lay.breed ? 14 : 12, kleur: INKT, uitlijn: 'center' });
    if (anim.soort === 'a' && vlieg > 0.15) {
      const weg = DX * (k.straal + 0.6 + e * (k.straal * 0.8 + 1.5)), wegy = DY * (k.straal + 0.6 + e * (k.straal * 0.8 + 1.5));
      tekst('α-deeltje (2 p + 2 n)', cx + weg * schaal + schaal * 1.6, cy + wegy * schaal + 5, { vet: true, maat: lay.breed ? 14 : 12 });
    }
    if (anim.soort === 'b-' || anim.soort === 'b+') {
      if (f > 0.3) {
        const d = kr + (f - 0.3) / 0.7 * Rpx * 1.5, x = cx + ux * d, y = cy + uy * d, rr = Math.max(4, schaal * 0.28);
        ctx.drawImage(bolSprite(anim.soort === 'b-' ? ELEKTRON : '#e0559a'), x - rr, y - rr, rr * 2, rr * 2);
        label(anim.soort === 'b-' ? 'e⁻ (bètadeeltje)' : 'e⁺ (positron)', x, y - rr - 8);
        // neutrino: gestippeld spoor de andere kant op
        ctx.setLineDash([3, 5]); ctx.strokeStyle = 'rgba(85,100,126,0.7)'; ctx.lineWidth = 1.5;
        const nx = cx - kr * 0.9 - (f - 0.3) * Rpx * 0.9, ny = cy + kr * 0.5 + (f - 0.3) * Rpx * 0.5;
        ctx.beginPath(); ctx.moveTo(cx - kr * 0.9, cy + kr * 0.5); ctx.lineTo(nx, ny); ctx.stroke(); ctx.setLineDash([]);
        if (f > 0.6) tekst(anim.soort === 'b-' ? 'antineutrino' : 'neutrino', nx, ny + 16, { maat: 12, kleur: ZACHT, uitlijn: 'center' });
      }
    }
    if (anim.soort === 'ec' && f < 0.35) {
      const d = kr + (1 - f / 0.35) * Rpx * 1.4, x = cx - d * 0.9, y = cy + d * 0.45, rr = Math.max(4, schaal * 0.28);
      ctx.drawImage(bolSprite(ELEKTRON), x - rr, y - rr, rr * 2, rr * 2);
      label('elektron uit de binnenste schil', x, y + rr + 16);
    }
    if (anim.soort === 'it' || anim.soort === 'g' || ((anim.soort === 'a' || anim.soort === 'b-') && anim.gamma)) {
      if (f > 0.35) {
        const lang = (f - 0.35) / 0.65 * Rpx * 1.5, x0 = cx + ux * kr, y0 = cy + uy * kr;
        ctx.strokeStyle = '#d99a00'; ctx.lineWidth = 3; ctx.beginPath();
        for (let s = 0; s <= lang; s += 3) { const w = Math.sin(s * 0.35) * 6; ctx.lineTo(x0 + ux * s - uy * w, y0 + uy * s + ux * w); }
        ctx.stroke();
        label('γ-straling (een foton)', x0 + ux * lang, y0 + uy * lang - 12);
      }
    }
    if (anim.soort === 'sf' && vlieg > 0.2) label('de kern splijt in twee stukken (+ losse neutronen)', cx - kr * 0.3, cy - kr - 22);
  }

  function tekenStof() {
    const { x: cx, y: cy, r } = lay.stof, s = el.stof;
    // uitsnede als bolletje met schaduw, zoals een druppel stof onder een loep
    ctx.save();
    let g = ctx.createRadialGradient(cx, cy + r * 1.08, 0, cx, cy + r * 1.08, r);
    g.addColorStop(0, 'rgba(20,30,45,0.3)'); g.addColorStop(1, 'rgba(20,30,45,0)');
    ctx.translate(cx, cy + r * 1.08); ctx.scale(1, 0.2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r);
    g.addColorStop(0, '#ffffff'); g.addColorStop(1, s === 'metaal' || s === 'rooster' ? mix(el.kleur, '#ffffff', 0.55) : '#eef3f8');
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    const sp = bolSprite(el.kleur, 0.85);
    let uit = null;
    if (s === 'metaal' || s === 'rooster') {
      const ra = r * 0.125;
      const lijst = stofAtomen.slice().sort((u, v) => u.z - v.z);
      for (const at of lijst) {
        const x = cx + at.x * r, y = cy + at.y * r, rr = ra * (at.z ? 1 : 0.92);
        if (!at.z) { ctx.globalAlpha = 0.75; }
        ctx.drawImage(sp, x - rr, y - rr, rr * 2, rr * 2); ctx.globalAlpha = 1;
        if (at.uit) uit = { x, y, rr };
      }
    } else if (s === 'twee' || s === 'los') {
      const ra = r * 0.11;
      for (const at of stofAtomen) {
        const x = cx + at.x * r, y = cy + at.y * r;
        if (s === 'twee') {
          const dx = Math.cos(at.rot) * ra * 0.85, dy = Math.sin(at.rot) * ra * 0.85;
          ctx.drawImage(sp, x - dx - ra, y - dy - ra, ra * 2, ra * 2);
          ctx.drawImage(sp, x + dx - ra, y + dy - ra, ra * 2, ra * 2);
          if (at.uit) uit = { x: x + dx, y: y + dy, rr: ra };
        } else {
          ctx.drawImage(sp, x - ra, y - ra, ra * 2, ra * 2);
          if (at.uit) uit = { x, y, rr: ra };
        }
      }
    } else {
      const ra = r * 0.16;
      ctx.drawImage(sp, cx - ra, cy - ra, ra * 2, ra * 2);
      uit = { x: cx, y: cy, rr: ra };
    }
    // glans op de uitsnede
    g = ctx.createRadialGradient(cx - r * 0.4, cy - r * 0.45, 0, cx - r * 0.4, cy - r * 0.45, r * 0.8);
    g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    ctx.strokeStyle = 'rgba(40,55,75,0.55)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    // ring om het gekozen atoom (blauw met wit, zoals een zoeker)
    if (uit) {
      ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(uit.x, uit.y, uit.rr * 1.35, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#2a7fd4';
      ctx.beginPath(); ctx.arc(uit.x, uit.y, uit.rr * 1.6, 0, Math.PI * 2); ctx.stroke();
    }
    return uit;
  }

  function teken() {
    if (!lay) return;
    const t = minderBeweging() ? 0 : klok() - t0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const { atoom, R, stof, kern, breed } = lay;
    const A = el.Z + el.N;

    // 1. stof en zoomlijnen naar het atoom
    const uit = tekenStof();
    if (uit) {
      const rp = raakpunten(uit.x, uit.y, atoom.x, atoom.y, R);
      if (rp) { stippellijn(uit.x, uit.y, rp[0][0], rp[0][1]); stippellijn(uit.x, uit.y, rp[1][0], rp[1][1]); }
    }
    // 2. atoom
    const kr = tekenAtoom(t);
    // 3. grote kern (alle kernen op dezelfde schaal) en zoomlijnen ernaartoe
    const kR = pakKern(el.Z, el.N).straal * kern.r / pakKern(118, 176).straal;
    const rp2 = raakpunten(atoom.x, atoom.y, kern.x, kern.y, kR * 0.9);
    if (rp2) {
      // vanaf de rand van de kleine kern
      for (const p of rp2) {
        const hoek = Math.atan2(p[1] - atoom.y, p[0] - atoom.x);
        stippellijn(atoom.x + Math.cos(hoek) * kr, atoom.y + Math.sin(hoek) * kr, p[0], p[1]);
      }
    }
    if (anim) tekenVerval(kern.x, kern.y, kern.r, t);
    else tekenKern(kern.x, kern.y, kern.r, t * 0.00022 + 0.6 + extra.a, -0.35 + extra.b, true, true);
    if (anim && klok() - anim.start >= anim.duur) { const k = anim; anim = null; if (k.klaar) k.klaar(); }

    // 5. aanwijzers en kopjes (niet bij opties.kaal, bijvoorbeeld voor een kaartplaatje)
    if (opties.kaal) return;
    const mz = breed ? 15 : 13;
    const stofNaam = el.stof === 'geen' ? `${el.naam}: één atoom` : (el.stofNaam || el.naam);
    if (breed) {
      aanwijzer(stof.x - stof.r * 0.5, stof.y - stof.r * 0.87, stof.x - stof.r * 0.9, stof.y - stof.r - 40,
        'Stof', [stofNaam], 'left');
      aanwijzer(atoom.x + R * 0.62, atoom.y - R * 0.78, atoom.x + R * 1.05, atoom.y - R * 1.12,
        'Elektronenwolk', [el.verberg ? '? elektronen (−)' : `${el.Z} elektron${el.Z === 1 ? '' : 'en'} (−)`], 'left');
      aanwijzer(atoom.x - kr * 0.7, atoom.y - kr * 0.7, atoom.x - R * 1.15, atoom.y - R * 0.95,
        'Atoomkern', ['sterk vergroot'], 'right');
      aanwijzer(kern.x, kern.y + kR * 0.95, kern.x - kern.r * 0.2, kern.y + kern.r + 46,
        `Kern van ${el.naam}-${A}`, [el.verberg ? '? protonen (+) · ? neutronen' : `${el.Z} proton${el.Z === 1 ? '' : 'en'} (+) · ${el.N} neutron${el.N === 1 ? '' : 'en'}`, el.info || 'alle kernen op dezelfde schaal'], 'left');
    } else if (lay.compact) {
      const kl = W < 440 ? 12 : 13;
      tekst('Stof', stof.x + stof.r + 8, stof.y - 3, { vet: true, maat: kl });
      tekst(stofNaam, stof.x + stof.r + 8, stof.y + 13, { maat: kl - 1 });
      tekst('Elektronenwolk', atoom.x + R * 0.72, atoom.y - R * 1.08, { vet: true, maat: kl });
      tekst(el.verberg ? '? elektronen (−)' : `${el.Z} elektron${el.Z === 1 ? '' : 'en'} (−)`, atoom.x + R * 0.72, atoom.y - R * 1.08 + 16, { maat: kl - 1 });
      const ky = Math.min(kern.y + kern.r + 20, H - 70);
      tekst(`Kern van ${el.naam}-${A}`, W - 8, ky, { vet: true, maat: kl, uitlijn: 'right' });
      tekst(el.verberg ? '? p⁺ · ? n' : `${el.Z} p⁺ · ${el.N} n`, W - 8, ky + 16, { maat: kl - 1, uitlijn: 'right' });
      if (el.info) tekst(el.info, W - 8, ky + 32, { maat: kl - 1, kleur: ZACHT, uitlijn: 'right' });
    } else {
      tekst('Stof', stof.x + stof.r + 10, stof.y - 4, { vet: true, maat: mz });
      tekst(stofNaam, stof.x + stof.r + 10, stof.y + 14, { maat: mz - 1 });
      tekst('Elektronenwolk', 10, atoom.y + R * 1.32 + 6, { vet: true, maat: mz });
      tekst(el.verberg ? '? elektronen (−)' : `${el.Z} elektron${el.Z === 1 ? '' : 'en'} (−)`, 10, atoom.y + R * 1.32 + 23, { maat: mz - 1 });
      tekst(`Kern ${el.naam}-${A}`, 10, kern.y - 8, { vet: true, maat: mz });
      tekst(el.verberg ? '? p⁺ · ? n' : `${el.Z} p⁺ · ${el.N} n`, 10, kern.y + 10, { maat: mz - 1 });
      if (el.info) tekst(el.info, 10, kern.y + 28, { maat: mz - 2, kleur: ZACHT });
    }
    // legenda en modelgrens onderaan
    const ly = H - (breed ? 16 : 12), lx = breed ? 16 : 10, rl = breed ? 7 : 6;
    const items = [[PROTON, 'proton (+)'], [NEUTRON, 'neutron'], [ELEKTRON, 'elektron (−)']];
    let x = lx;
    ctx.font = `400 ${mz - 1}px ${LETTER}`;
    for (const [k, naam] of items) {
      ctx.drawImage(bolSprite(k), x, ly - rl * 2 + 2, rl * 2, rl * 2);
      tekst(naam, x + rl * 2 + 5, ly, { maat: mz - 1, kleur: ZACHT });
      x += rl * 2 + 14 + ctx.measureText(naam).width;
    }
    if (breed) tekst('Niet op schaal: een atoom is ongeveer 100 000 keer zo groot als zijn kern.', W - 16, ly, { maat: mz - 2, kleur: ZACHT, uitlijn: 'right' });
    else tekst('Niet op schaal: het atoom is ~100 000 × zo groot als de kern.', lx, ly - 18, { maat: mz - 2, kleur: ZACHT });
  }

  function lus() {
    if (!levend) return;
    teken();
    if (minderBeweging()) { frameId = null; return; }
    const A = window.OefenlabAnimatie;
    frameId = A ? A.frame(lus) : requestAnimationFrame(lus);
  }
  function start() {
    if (frameId != null) return;
    const A = window.OefenlabAnimatie;
    frameId = A ? A.frame(lus) : requestAnimationFrame(lus);
  }
  function onderbreek() {
    const A = window.OefenlabAnimatie;
    if (frameId != null) { if (A) A.cancelFrame(frameId); else cancelAnimationFrame(frameId); }
    frameId = null;
  }

  function beschrijf() {
    const A = el.Z + el.N;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label',
      el.verberg ? `Van stof naar atoomkern: ${el.naam}-${A}. De aantallen staan er pas na je antwoord bij.` :
      `Van stof naar atoomkern: ${el.naam}. Het atoom heeft ${el.Z} elektronen in een wolk om de kern. ` +
      `De kern van ${el.naam}-${A} heeft ${el.Z} protonen en ${el.N} neutronen. ${el.info ? el.info + '. ' : ''}Niet op schaal.`);
  }

  /* slepen: horizontaal draaien (ook met een vinger), verticaal kantelen (alleen met de muis) */
  let sleep = null;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', e => { sleep = { x: e.clientX, y: e.clientY, muis: e.pointerType === 'mouse' }; });
  window.addEventListener('pointermove', e => {
    if (!sleep || anim) return;
    extra.a += (e.clientX - sleep.x) * 0.012;
    if (sleep.muis) extra.b = Math.max(-1.1, Math.min(1.1, extra.b + (e.clientY - sleep.y) * 0.01));
    sleep.x = e.clientX; sleep.y = e.clientY;
    teken();
  });
  window.addEventListener('pointerup', () => { sleep = null; });
  window.addEventListener('pointercancel', () => { sleep = null; });
  const ro = new ResizeObserver(() => { maat(); teken(); });
  ro.observe(canvas);
  const zichtbaar = new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); else onderbreek(); });
  zichtbaar.observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) onderbreek(); else start(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => teken());

  bouw(); maat(); beschrijf(); teken(); start();
  if (window.OefenlabAnimatie) window.OefenlabAnimatie.restart = () => { onderbreek(); teken(); start(); };

  return {
    zet(nieuw) { el = nieuw; bouw(); beschrijf(); teken(); start(); },
    /* 'schillen' (bolletjes) of 'wolk' (kansverdeling) */
    weergave(w) { weergave = w === 'wolk' ? 'wolk' : 'schillen'; teken(); },
    /* Laat de kern vervallen. soort: 'a' | 'b-' | 'b+' | 'ec' | 'it' | 'sf'. klaar() wordt aan het eind aangeroepen. */
    verval(soort, klaar, { gamma = false } = {}) {
      if (minderBeweging()) { if (klaar) klaar(); return; }
      const tNu = minderBeweging() ? 0 : klok() - t0, a = tNu * 0.00022 + 0.6 + extra.a, b = -0.35 + extra.b;
      const k = pakKern(el.Z, el.N);
      anim = { soort, Z: el.Z, N: el.N, a, b, gamma, start: klok(), duur: 2800, keuze: kiesUitgezonden(k, soort, a, b), klaar };
      start();
    },
    bezig() { return !!anim; },
    /* de blauwe stippellijnen (banen) aan of uit */
    banen(aan) { toonBanen = !!aan; teken(); },
    stop() { levend = false; onderbreek(); ro.disconnect(); zichtbaar.disconnect(); },
    teken
  };
}

/* Kleine set voor het proefbeeld; de labs krijgen later een volledig bestand met nucliden. */
export const PROEF_ELEMENTEN = [
  { Z: 1, N: 0, sym: 'H', naam: 'waterstof', stof: 'twee', stofNaam: 'waterstofgas (H₂)', kleur: '#f4f4f0' },
  { Z: 2, N: 2, sym: 'He', naam: 'helium', stof: 'los', stofNaam: 'heliumgas', kleur: '#9fdbe6' },
  { Z: 6, N: 6, sym: 'C', naam: 'koolstof', stof: 'rooster', stofNaam: 'diamant', kleur: '#4a4a4a' },
  { Z: 8, N: 8, sym: 'O', naam: 'zuurstof', stof: 'twee', stofNaam: 'zuurstofgas (O₂)', kleur: '#ef6a6a' },
  { Z: 11, N: 12, sym: 'Na', naam: 'natrium', stof: 'metaal', stofNaam: 'natrium (metaal)', kleur: '#b48ce6' },
  { Z: 26, N: 30, sym: 'Fe', naam: 'ijzer', stof: 'metaal', stofNaam: 'ijzer (metaal)', kleur: '#d9824f' },
  { Z: 79, N: 118, sym: 'Au', naam: 'goud', stof: 'metaal', stofNaam: 'goud (metaal)', kleur: '#d4a72c' },
  { Z: 82, N: 126, sym: 'Pb', naam: 'lood', stof: 'metaal', stofNaam: 'lood (metaal)', kleur: '#7d8794' },
  { Z: 92, N: 146, sym: 'U', naam: 'uraan', stof: 'metaal', stofNaam: 'uraan (metaal)', kleur: '#6f9a7c' },
  { Z: 118, N: 176, sym: 'Og', naam: 'oganesson', stof: 'geen', kleur: '#a9b3c4' }
];
