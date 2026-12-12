/* Speelhal — gedeelde afwerking voor alle verborgen spellen.
   Modern: gloed, glanzende bollen en blokken, deeltjes, bewegende achtergrond, vignet, schudden.
   Retro: het hele beeld wordt na het tekenen grof gemaakt (halve resolutie) en teruggebracht tot
   16 kleuren (PICO-8-palet), net als de Retro-stand van Deeltjesstorm.
   De keuze geldt voor de hele speelhal en staat in localStorage (via speelhal.js: speelhal_instellingen.look). */
(function () {
  'use strict';
  const SH = window.Speelhal;
  const zacht = () => SH && SH.minderBeweging();

  /* ---------- uiterlijk kiezen ---------- */
  const look = () => (SH && SH.instellingen.look) || 'modern';
  const isRetro = () => look() === 'retro';
  function zetLook(l) { if (SH) SH.zet('look', l); document.querySelectorAll('[data-mooi-look]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mooiLook === l))); }
  /* Zet twee knoppen (Modern / Retro) in het menu, vlak boven de startknop. */
  function lookKnoppen() {
    if (document.querySelector('[data-mooi-look]')) return;
    const start = document.getElementById('start'); if (!start) return;
    const rij = document.createElement('div'); rij.className = 'rij'; rij.setAttribute('role', 'group'); rij.setAttribute('aria-label', 'Uiterlijk');
    rij.innerHTML = '<button class="keuze" data-mooi-look="modern">Modern</button><button class="keuze" data-mooi-look="retro">Retro (pixels)</button>';
    start.parentNode.parentNode.insertBefore(rij, start.parentNode);
    rij.querySelectorAll('button').forEach(b => b.onclick = () => zetLook(b.dataset.mooiLook));
    zetLook(look());
  }

  /* ---------- gloed ---------- */
  const cache = {};
  function sprite(kleur) {
    if (cache[kleur]) return cache[kleur];
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, kleur); gr.addColorStop(0.3, kleur); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return (cache[kleur] = c);
  }
  function gloed(g, x, y, r, kleur, a) {
    if (isRetro()) return;
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a == null ? 0.6 : a;
    g.drawImage(sprite(kleur), x - r, y - r, r * 2, r * 2); g.restore();
  }

  /* ---------- glanzende vormen ---------- */
  function mix(h, f) {   // f > 0 lichter, f < 0 donkerder
    const n = parseInt(h.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
    const t = f > 0 ? 255 : 0, a = Math.abs(f);
    return `rgb(${Math.round(r + (t - r) * a)},${Math.round(gg + (t - gg) * a)},${Math.round(b + (t - b) * a)})`;
  }
  function bol(g, x, y, r, kleur) {
    if (isRetro()) { g.fillStyle = kleur; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); return; }
    const gr = g.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.08, x, y, r);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.2, mix(kleur, 0.25)); gr.addColorStop(0.7, kleur); gr.addColorStop(1, mix(kleur, -0.55));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = Math.max(1, r * 0.08);
    g.beginPath(); g.arc(x, y, r * 0.86, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
  }
  function blok(g, x, y, w, h, kleur, rad) {
    rad = rad == null ? Math.min(8, h / 3) : rad;
    if (isRetro()) { g.fillStyle = kleur; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + h - 3, w, 3); return; }
    const gr = g.createLinearGradient(x, y, x, y + h);
    gr.addColorStop(0, mix(kleur, 0.35)); gr.addColorStop(0.45, kleur); gr.addColorStop(1, mix(kleur, -0.45));
    g.fillStyle = gr; g.beginPath(); g.roundRect(x, y, w, h, rad); g.fill();
    g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.roundRect(x + 3, y + 2, w - 6, Math.max(2, h * 0.28), rad / 2); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, rad); g.stroke();
  }
  /* Neonlijn: een gloeiende lijn met een heldere kern. */
  function neon(g, pad, kleur, dik) {
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (!isRetro()) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = kleur; g.globalAlpha = 0.25; g.lineWidth = dik * 3.5; g.stroke(pad); g.restore(); }
    g.strokeStyle = kleur; g.lineWidth = dik; g.stroke(pad);
    if (!isRetro()) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1, dik * 0.3); g.stroke(pad); }
  }

  /* ---------- deeltjes ---------- */
  function Deeltjes() { this.l = []; }
  Deeltjes.prototype.knal = function (x, y, kleur, n, snel, leef, grootte, zwaarte) {
    if (zacht()) n = Math.ceil(n / 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (0.3 + Math.random()) * (snel || 160);
      this.l.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: (leef || 0.8) * (0.6 + Math.random() * 0.6), t0: leef || 0.8, r: (grootte || 3) * (0.6 + Math.random() * 0.8), kleur, zw: zwaarte || 0 });
    }
  };
  Deeltjes.prototype.spoor = function (x, y, kleur, grootte) { this.l.push({ x, y, vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20, t: 0.5, t0: 0.5, r: grootte || 2.5, kleur, zw: 0 }); };
  Deeltjes.prototype.update = function (dt) {
    for (const d of this.l) { d.t -= dt; d.vy += d.zw * dt; d.vx *= 1 - 1.5 * dt; d.vy *= 1 - 1.5 * dt; d.x += d.vx * dt; d.y += d.vy * dt; }
    this.l = this.l.filter(d => d.t > 0);
    if (this.l.length > 900) this.l.splice(0, this.l.length - 900);
  };
  Deeltjes.prototype.teken = function (g) {
    if (isRetro()) { for (const d of this.l) { g.fillStyle = d.kleur; g.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2); } return; }
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const d of this.l) { const a = Math.max(0, d.t / d.t0); g.globalAlpha = a; g.drawImage(sprite(d.kleur), d.x - d.r * 3, d.y - d.r * 3, d.r * 6, d.r * 6); }
    g.restore();
  };

  /* ---------- achtergrond: verloop, nevel en zwevende lichtjes ---------- */
  const lichtjes = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 3, v: 0.005 + Math.random() * 0.02, f: Math.random() * 6 }));
  function achtergrond(g, W, H, t, boven, onder, accent) {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, boven); gr.addColorStop(1, onder);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (isRetro()) return;
    const n = g.createRadialGradient(W * 0.7, H * 0.25, 10, W * 0.7, H * 0.25, W * 0.6);
    n.addColorStop(0, (accent || '#ff4fd8') + '33'); n.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = n; g.fillRect(0, 0, W, H);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const l of lichtjes) {
      const x = ((l.x + (zacht() ? 0 : t * l.v)) % 1) * W, y = l.y * H + Math.sin(t * 0.5 + l.f) * 6;
      g.globalAlpha = 0.25 + 0.25 * Math.sin(t + l.f);
      g.drawImage(sprite(accent || '#8fb3ff'), x - l.r * 3, y - l.r * 3, l.r * 6, l.r * 6);
    }
    g.restore();
  }
  function vignet(g, W, H, sterkte) {
    if (isRetro()) return;
    const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.72);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${sterkte == null ? 0.5 : sterkte})`);
    g.fillStyle = v; g.fillRect(0, 0, W, H);
  }

  /* ---------- schudden en punten ---------- */
  function Schud() { this.t = 0; this.k = 0; }
  Schud.prototype.start = function (k, t) { if (zacht()) return; this.k = Math.max(this.k, k); this.t = Math.max(this.t, t || 0.25); };
  Schud.prototype.toepassen = function (g, dt) {
    this.t = Math.max(0, this.t - dt);
    if (this.t > 0) g.translate((Math.random() - 0.5) * this.k * 2, (Math.random() - 0.5) * this.k * 2); else this.k = 0;
  };

  /* ---------- retro: halve resolutie en 16 kleuren ---------- */
  const PAL = [[0,0,0],[29,43,83],[126,37,83],[0,135,81],[171,82,54],[95,87,79],[194,195,199],[255,241,232],[255,0,77],[255,163,0],[255,236,39],[0,228,54],[41,173,255],[131,118,156],[255,119,168],[255,204,170]];
  const lut = new Uint8Array(4096);
  for (let i = 0; i < 4096; i++) {
    const r = ((i >> 8) & 15) * 17, gg = ((i >> 4) & 15) * 17, b = (i & 15) * 17; let best = 0, bd = 1e9;
    PAL.forEach((p, k) => { const d = (p[0] - r) ** 2 * 0.3 + (p[1] - gg) ** 2 * 0.59 + (p[2] - b) ** 2 * 0.11; if (d < bd) { bd = d; best = k; } });
    lut[i] = best;
  }
  let klein = null, kg = null;
  function naTeken(c) {
    if (!isRetro()) return;
    const W = c.width, H = c.height, w = W >> 1, h = H >> 1;
    if (!klein || klein.width !== w) { klein = document.createElement('canvas'); klein.width = w; klein.height = h; kg = klein.getContext('2d', { willReadFrequently: true }); }
    kg.imageSmoothingEnabled = true; kg.drawImage(c, 0, 0, w, h);
    const img = kg.getImageData(0, 0, w, h), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const p = PAL[lut[((d[i] >> 4) << 8) | ((d[i + 1] >> 4) << 4) | (d[i + 2] >> 4)]]; d[i] = p[0]; d[i + 1] = p[1]; d[i + 2] = p[2]; }
    kg.putImageData(img, 0, 0);
    const g = c.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(klein, 0, 0, W, H); g.restore();
  }

  window.Mooi = { look, isRetro, zetLook, lookKnoppen, gloed, bol, blok, neon, mix, Deeltjes, achtergrond, vignet, Schud, naTeken };
})();
