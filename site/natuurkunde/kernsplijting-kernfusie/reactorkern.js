/* Stukje van de kern van een drukwaterreactor: splijtstofstaven, water en regelstaven.
   Kwalitatief model (geen reactorberekening): de kansen zijn zo gekozen dat het gedrag klopt.
   - Een neutron uit een splijting is snel. Botsingen met water remmen het af.
   - Alleen een langzaam neutron splijt makkelijk uraan-235. Een half afgeremd neutron kan door uraan-238 worden gevangen.
   - Regelstaven vangen langzame neutronen.
   In een echte staaf zitten zo veel kernen dat de splijtstof in dit beeld niet opraakt. */
export const B = 480, H = 300, SNEL = 4, DOEL = 60, NOOD = 320;
export const STAVEN = [0, 1, 2, 3, 4].map(i => ({ x: 60 + i * 90, b: 24 }));
export const REGEL = [0, 1, 2, 3].map(i => ({ x: 105 + i * 90, b: 12 }));
const VSNEL = 3.4, VTRAAG = 1.3, PI2 = 2 * Math.PI;
const inStaaf = (x, l) => l.some(s => Math.abs(x - s.x) <= s.b / 2);

export function maakKern({ water = true, diep = .5, auto = false, R = Math.random } = {}) {
  return { water, diep, auto, R, n: [], flits: [], t: 0, splijtingen: 0, gevangen: { regelstaaf: 0, u238: 0 }, vermogen: 0, nood: false, vorig: 0 };
}
/** Een paar langzame of (zonder water) snelle neutronen om te beginnen. */
export function start(k, aantal = 24) {
  k.nood = false;
  for (let i = 0; i < aantal; i++) k.n.push({ x: 15 + k.R() * (B - 30), y: k.R() * H, h: k.R() * PI2, e: k.water ? 0 : SNEL });
}
export function stap(k) {
  k.t++;
  const { R } = k, nieuw = [], diepte = k.diep * H; let nu = 0;
  for (const p of k.n) {
    const v = p.e > 0 ? VTRAAG + (VSNEL - VTRAAG) * p.e / SNEL : VTRAAG;
    p.x += Math.cos(p.h) * v; p.y += Math.sin(p.h) * v;
    // de rest van de kern gaat naast dit stukje net zo door: wat eruit gaat, komt terug
    if (p.x < 0 || p.x > B) { p.x = p.x < 0 ? 0 : B; p.h = Math.PI - p.h; }
    if (p.y < 0 || p.y > H) { p.y = p.y < 0 ? 0 : H; p.h = -p.h; }
    if (inStaaf(p.x, STAVEN)) {
      if (p.e === 0) {
        if (R() < .13) {
          if (R() < .76) {
            const m = R() < .57 ? 2 : 3; nu++; k.splijtingen++; k.flits.push({ x: p.x, y: p.y, t: k.t });
            for (let i = 0; i < m; i++) nieuw.push({ x: p.x, y: p.y, h: R() * PI2, e: SNEL });
          } else k.gevangen.u238++;
          continue;
        }
      } else if (R() < (p.e < SNEL ? .012 : .004)) { k.gevangen.u238++; continue; }
    } else if (p.y < diepte && inStaaf(p.x, REGEL)) {
      if (p.e === 0 || R() < .05) { k.gevangen.regelstaaf++; continue; }
    } else if (k.water && R() < .1) { p.h = R() * PI2; if (p.e > 0) p.e--; else if (R() < .012) continue; }
    nieuw.push(p);
  }
  k.n = nieuw; k.flits = k.flits.filter(f => k.t - f.t < 26);
  k.vermogen += (nu - k.vermogen) * .012;
  if (k.n.length > NOOD) { k.nood = true; k.auto = false; }
  if (k.nood) k.diep = Math.min(1, k.diep + .02);
  else if (k.auto && k.n.length) {
    // de regeling kijkt naar het aantal neutronen en naar hoe snel dat verandert
    const f = Math.log(k.n.length / DOEL), d = f - k.vorig; k.vorig += d * .02;
    k.diep = Math.max(.05, Math.min(1, k.diep + .0006 * f + .006 * d));
  }
}
export function toestand(k) {
  const n = k.n.length;
  if (k.nood) return n ? ['Noodstop', 'Er waren te veel neutronen. De regelstaven vallen helemaal in de kern en de reactie stopt.'] : ['Reactor uit', 'De noodstop heeft gewerkt: er zijn geen vrije neutronen meer. Kies Start voor een nieuwe poging.'];
  if (!n) return k.t ? ['Uitgedoofd', k.water ? 'De regelstaven vingen te veel neutronen weg. Trek ze verder omhoog.' : 'Zonder water blijven de neutronen snel. Ze splijten bijna geen uraan-235: de reactie dooft uit.'] : ['Nog uit', 'Kies Start. Er komen dan een paar neutronen in de kern.'];
  if (k.auto && Math.abs(Math.log(n / DOEL)) < .6) return ['Ongeveer kritisch', 'Per splijting doet gemiddeld één neutron weer mee. De regelstaven schuiven steeds een stukje om dat zo te houden.'];
  return n > 1.7 * DOEL ? ['De reactie groeit', 'Schuif de regelstaven verder omlaag, anders volgt een noodstop.'] : n < DOEL / 3 ? ['De reactie wordt zwakker', k.water ? 'Trek de regelstaven verder omhoog.' : 'Zonder water worden de neutronen niet afgeremd.'] : ['De reactie loopt', 'Probeer het aantal neutronen gelijk te houden met de regelstaven.'];
}
export function teken(g, k, W, HH) {
  const s = Math.min(W / B, HH / (H + 62)), ox = (W - B * s) / 2, oy = (HH - (H + 62) * s) / 2;
  g.save(); g.translate(ox, oy); g.scale(s, s);
  g.font = "700 16px 'Atkinson Hyperlegible', sans-serif"; g.fillStyle = '#16233b';
  g.fillText(`${k.n.length} neutronen`, 4, 18);
  // vermogen als balk
  g.fillText('warmte', 262, 18); g.strokeStyle = '#55647e'; g.lineWidth = 1.5; g.strokeRect(324, 5, 150, 16); g.fillStyle = '#c2410c'; g.fillRect(325, 6, Math.min(148, 148 * k.vermogen / .8), 14);
  g.translate(0, 32); g.save(); g.beginPath(); g.rect(0, 0, B, H); g.clip();
  g.fillStyle = k.water ? '#d8ecfa' : '#f3f5f7'; g.fillRect(0, 0, B, H);
  for (const r of STAVEN) { g.fillStyle = '#6f9a7c'; g.fillRect(r.x - r.b / 2, 0, r.b, H); g.strokeStyle = '#3c5a46'; g.lineWidth = 1.5; g.strokeRect(r.x - r.b / 2, -4, r.b, H + 8); }
  for (const r of REGEL) { g.fillStyle = '#3f4b60'; g.fillRect(r.x - r.b / 2, 0, r.b, k.diep * H); }
  for (const f of k.flits) { const q = (k.t - f.t) / 26; g.fillStyle = `rgba(255,176,32,${.9 * (1 - q)})`; g.beginPath(); g.arc(f.x, f.y, 5 + 11 * q, 0, PI2); g.fill(); }
  for (const p of k.n) {
    const q = p.e / SNEL; g.fillStyle = q > .5 ? '#d9381e' : q > 0 ? '#9a4fb5' : '#1f6fc2';
    if (q > .5) { g.strokeStyle = 'rgba(217,56,30,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - Math.cos(p.h) * 13, p.y - Math.sin(p.h) * 13); g.stroke(); }
    g.beginPath(); g.arc(p.x, p.y, 4, 0, PI2); g.fill();
  }
  g.restore(); g.strokeStyle = '#55647e'; g.lineWidth = 2; g.strokeRect(0, 0, B, H);
  g.font = "700 15px 'Atkinson Hyperlegible', sans-serif";
  let x = 4; for (const [kl, t, w] of [['#d9381e', 'snel', 50], ['#9a4fb5', 'afgeremd', 88], ['#1f6fc2', 'langzaam', 0]]) { g.fillStyle = kl; g.beginPath(); g.arc(x + 5, H + 19, 5, 0, PI2); g.fill(); g.fillStyle = '#16233b'; g.fillText(t, x + 15, H + 24); x += w + 20; }
  g.fillStyle = '#4b7558'; g.fillRect(322, H + 13, 12, 12); g.fillStyle = '#16233b'; g.fillText('uraan', 339, H + 24); g.fillStyle = '#3f4b60'; g.fillRect(388, H + 13, 12, 12); g.fillStyle = '#16233b'; g.fillText('regelstaaf', 404, H + 24);
  g.restore();
}
