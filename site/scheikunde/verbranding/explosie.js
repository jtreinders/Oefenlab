/* Uitlegbeeld bij Verbranden en blussen: waarom een stuk brandstof langzaam brandt en fijn verdeelde brandstof kan exploderen.
   Koolstof is de brandstof, zodat de reactie klopt: C + O2 → CO2 (evenveel atomen voor en na).
   Tekenstijl en atoomkleuren volgen LABSTIJL.md §8.2. Stikstof is weggelaten. De tijd is een model, geen meting. */
const W = 220, H = 280, DEK = 66, R = 6.5, KOL = 6, RIJ = 5, N = KOL * RIJ, NO2 = N + 4;
const VONK = 1.6, STAP = 1 / 60, PER_DEELTJE = .42, FRONT = 330;
const INKT = '#1d211c', C_KLEUR = '#4a4a4a', O_KLEUR = '#ef6a6a';
const MOMENTEN = [0, 1.9, 3, 8, 16]; // vaste beelden bij "minder beweging"

/* vaste toevalsreeks: elke keer hetzelfde verloop */
const toeval = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

class Bak {
  constructor(canvas, soort) {
    this.soort = soort; this.ctx = canvas.getContext('2d');
    const d = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * d; canvas.height = H * d; this.ctx.scale(d, d);
    this.begin();
  }
  begin() {
    const r = this.r = toeval(this.soort === 'blok' ? 4211 : 977);
    this.t = 0; this.verbrand = 0; this.gloed = 0; this.open = false;
    this.dek = {y: DEK, v: 0, a: 0};
    this.vonk = this.soort === 'blok' ? {x: W / 2 - KOL * R - 4, y: H - 8 - RIJ * 2 * R} : {x: 24, y: H - 26};
    const snel = v => { const a = r() * 6.283; return {vx: Math.cos(a) * v, vy: Math.sin(a) * v}; };
    this.c = []; this.o = []; this.co2 = [];
    for (let i = 0; i < N; i++) {
      const k = i % KOL, j = Math.floor(i / KOL); // j = 0 is de bovenste rij
      if (this.soort === 'blok') this.c.push({x: W / 2 + (k - (KOL - 1) / 2) * 2 * R, y: H - 4 - R - (RIJ - 1 - j) * 2 * R, laag: Math.min(k, KOL - 1 - k, j), vx: 0, vy: 0});
      else this.c.push({x: 20 + (k + .2 + r() * .6) * (W - 40) / KOL, y: DEK + 16 + (j + .2 + r() * .6) * (H - DEK - 32) / RIJ, ...snel(9)});
    }
    for (let i = 0; i < NO2; i++) {
      let x, y; do { x = 14 + r() * (W - 28); y = DEK + 16 + r() * (H - DEK - 30); } while (this.c.some(p => Math.hypot(p.x - x, p.y - y) < 15) && r() > .02);
      this.o.push({x, y, a: r() * 6.283, ...snel(34)});
    }
    /* volgorde in het blok: eerst de buitenste laag, vanaf de vonk */
    if (this.soort === 'blok') this.rij = [...this.c].sort((a, b) => a.laag - b.laag || Math.hypot(a.x - this.vonk.x, a.y - this.vonk.y) - Math.hypot(b.x - this.vonk.x, b.y - this.vonk.y));
    this.beurt = 0;
  }
  reageer(c, o, v) {
    this.c.splice(this.c.indexOf(c), 1); this.o.splice(this.o.indexOf(o), 1); this.verbrand++;
    const a = this.soort === 'blok' ? Math.atan2(c.y - H, c.x - W / 2) : Math.atan2(c.y - this.vonk.y, c.x - this.vonk.x) + (this.r() - .5) * 1.6;
    this.co2.push({x: c.x, y: c.y, a: this.r() * 6.283, vx: Math.cos(a) * v, vy: Math.sin(a) * v, heet: 1});
  }
  dichtste(c) { return this.o.filter(o => !o.doel).sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0]; }
  stap() {
    const dt = STAP, n = this.t += dt, na = n - VONK;
    if (na > 0 && this.soort === 'blok') {
      while (this.beurt < N && na > this.beurt * PER_DEELTJE) { const c = this.rij[this.beurt++], o = this.dichtste(c); if (o) { o.doel = c; c.gloeit = true; } }
    } else if (na > 0) {
      for (const c of [...this.c]) if (Math.hypot(c.x - this.vonk.x, c.y - this.vonk.y) < na * FRONT) { const o = this.dichtste(c); if (o) this.reageer(c, o, 300); }
      this.gloed = na < .7 ? na / .7 : Math.max(0, 1 - (na - .7) / 1.6);
      if (na > .45) { this.open = true; this.dek.v = this.dek.v || -330; this.dek.y += this.dek.v * dt; this.dek.a += 1.1 * dt; }
    }
    for (const p of [...this.c, ...this.o, ...this.co2]) {
      if (p.doel) { const d = p.doel, l = Math.hypot(d.x - p.x, d.y - p.y) || 1; p.vx = (d.x - p.x) / l * 150; p.vy = (d.y - p.y) / l * 150; if (l < 8) { this.reageer(d, p, 70); continue; } }
      if (p.heet) { p.heet = Math.max(0, p.heet - dt / 1.4) || .0001; const v = Math.hypot(p.vx, p.vy), doel = this.soort === 'blok' ? 45 : 120; if (v > doel) { const f = 1 - .9 * dt; p.vx *= f; p.vy *= f; } }
      p.x += p.vx * dt; p.y += p.vy * dt; if (p.a !== undefined) p.a += .8 * dt;
      if (p.x < 13) { p.x = 13; p.vx = Math.abs(p.vx); } if (p.x > W - 13) { p.x = W - 13; p.vx = -Math.abs(p.vx); }
      if (p.y > H - 14 && !(this.soort === 'blok' && p.laag !== undefined)) { p.y = H - 14; p.vy = -Math.abs(p.vy); }
      if (!this.open && p.y < DEK + 14) { p.y = DEK + 14; p.vy = Math.abs(p.vy); }
      /* losse gassen gaan niet door het blok heen */
      if (p.a !== undefined && !p.doel && !(p.heet > .6)) for (const c of this.soort === 'blok' ? this.c : []) { const dx = p.x - c.x, dy = p.y - c.y, l = Math.hypot(dx, dy) || 1; if (l < 15) { p.x = c.x + dx / l * 15; p.y = Math.min(H - 14, c.y + dy / l * 15); const s = p.vx * dx / l + p.vy * dy / l; if (s < 0) { p.vx -= 2 * s * dx / l; p.vy -= 2 * s * dy / l; } } }
    }
    this.co2 = this.co2.filter(p => p.y > -20); this.o = this.o.filter(p => p.y > -20);
  }
  teken() {
    const c = this.ctx; c.clearRect(0, 0, W, H);
    const bol = (x, y, r, k) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = k; c.fill(); c.lineWidth = 1.4; c.strokeStyle = INKT; c.stroke(); };
    const schijn = (x, y, r, sterk) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,196,60,${sterk})`); g.addColorStop(1, 'rgba(255,150,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    if (this.gloed > 0) { c.save(); c.beginPath(); c.rect(2, DEK, W - 4, H); c.clip(); schijn(this.vonk.x, this.vonk.y, 40 + Math.max(0, this.t - VONK) * FRONT * 1.15, .75 * this.gloed); c.restore(); }
    for (const p of this.co2) if (p.heet > .05) schijn(p.x, p.y, 20, .8 * p.heet);
    for (const p of this.c) { if (p.gloeit) schijn(p.x, p.y, 20, .9); bol(p.x, p.y, R, C_KLEUR); }
    for (const p of this.o) { const dx = Math.cos(p.a) * 4.6, dy = Math.sin(p.a) * 4.6; bol(p.x - dx, p.y - dy, 5.4, O_KLEUR); bol(p.x + dx, p.y + dy, 5.4, O_KLEUR); }
    for (const p of this.co2) { const dx = Math.cos(p.a) * 8.5, dy = Math.sin(p.a) * 8.5; bol(p.x - dx, p.y - dy, 5.4, O_KLEUR); bol(p.x + dx, p.y + dy, 5.4, O_KLEUR); bol(p.x, p.y, 5.8, C_KLEUR); }
    const v = this.t - VONK; if (v > -.6 && v < .35) { c.save(); c.translate(this.vonk.x, this.vonk.y); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 5 : 13; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = '#a94b2d'; c.stroke(); c.restore(); }
    c.strokeStyle = INKT; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(2, DEK); c.lineTo(2, H - 2); c.lineTo(W - 2, H - 2); c.lineTo(W - 2, DEK); c.stroke();
    if (this.dek.y > -60) { c.save(); c.translate(W / 2, this.dek.y); c.rotate(this.dek.a * .35); c.fillStyle = '#cfd6de'; c.lineWidth = 2; c.beginPath(); c.rect(-W / 2 + 1, -9, W - 2, 9); c.fill(); c.stroke(); c.beginPath(); c.rect(-13, -17, 26, 8); c.fill(); c.stroke(); c.restore(); }
  }
}

const ALT = {
  blok: 'Een stuk brandstof onderin een bak met zuurstof. Alleen de buitenste deeltjes reageren met zuurstof. Het blok wordt laag voor laag kleiner en het deksel blijft liggen.',
  stof: 'Dezelfde hoeveelheid brandstof zweeft als fijn stof tussen de zuurstof. Na een vonk verbranden bijna alle deeltjes tegelijk. De hete gassen blazen het deksel weg.',
};
const ICOON = {
  c: `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="${C_KLEUR}" stroke="${INKT}" stroke-width="1.4"/></svg>`,
  o: `<svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><g fill="${O_KLEUR}" stroke="${INKT}" stroke-width="1.4"><circle cx="7" cy="8" r="5.6"/><circle cx="17" cy="8" r="5.6"/></g></svg>`,
  co2: `<svg viewBox="0 0 34 16" width="34" height="16" aria-hidden="true"><g fill="${O_KLEUR}" stroke="${INKT}" stroke-width="1.4"><circle cx="7" cy="8" r="5.6"/><circle cx="27" cy="8" r="5.6"/><circle cx="17" cy="8" r="6" fill="${C_KLEUR}"/></g></svg>`,
};

/* soorten: ['blok'] of ['blok','stof']. Geeft {stop()} terug, net als maakBrander. */
export function maakExplosie(host, soorten) {
  const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
  host.innerHTML = `<div class="exp"><div class="exp-bakken" style="--n:${soorten.length}">${soorten.map(s => `<figure class="exp-bak"><figcaption><b>${s === 'blok' ? 'Eén stuk' : 'Fijn stof'}</b></figcaption><canvas role="img" aria-label="${ALT[s]}"></canvas><p class="exp-tel"></p><div class="exp-balk" aria-hidden="true"><span></span></div></figure>`).join('')}</div>
    <div class="exp-legenda"><span>${ICOON.c} koolstof (brandstof)</span><span>${ICOON.o} zuurstof</span><span>${ICOON.co2} koolstofdioxide</span></div>
    <div class="exp-onder"><button type="button" class="btn sec">${stil ? 'Volgend beeld' : 'Speel opnieuw af'}</button><p class="small">Model: in het echt gaat een explosie veel sneller. Stikstof uit de lucht is weggelaten.</p></div></div>`;
  const bakken = soorten.map((s, i) => new Bak(host.querySelectorAll('canvas')[i], s));
  const tel = host.querySelectorAll('.exp-tel'), balk = host.querySelectorAll('.exp-balk span');
  const toon = () => bakken.forEach((b, i) => { b.teken(); const t = `${b.verbrand} van ${N} verbrand`; if (tel[i].textContent !== t) { tel[i].textContent = t; balk[i].style.width = b.verbrand / N * 100 + '%'; } });
  const naar = t => { for (const b of bakken) { b.begin(); while (b.t < t) b.stap(); } toon(); };
  let id = 0, rest = 0, laatst = performance.now(), m = 0;
  const lus = nu => { rest += Math.min(.1, (nu - laatst) / 1000); laatst = nu;
    if (window.OefenlabAnimatie?.paused || document.hidden) rest = 0;
    else if (rest >= STAP) { while (rest >= STAP) { rest -= STAP; bakken.forEach(b => b.stap()); } toon(); }
    id = requestAnimationFrame(lus); };
  host.querySelector('button').onclick = () => { if (stil) m = (m + 1) % MOMENTEN.length; naar(stil ? MOMENTEN[m] : 0); };
  toon(); if (!stil) id = requestAnimationFrame(lus);
  return {stop: () => cancelAnimationFrame(id), naar};
}
