// Detailkaart: wat er binnenin gebeurt bij subductie, aardbevingsgolven en een tsunami. Schematisch en niet op schaal.
export const BREED = 460, HOOG = 440;
const INK = '#263d4c', ZEE = '#a4d5e5', OCEAAN = '#44778a', LAND = '#a67845', MANTEL = '#e5b68f', HEET = '#d1451b', WATER = '#175eb0', P = '#175eb0', S = '#972d58';
const TAU = Math.PI * 2, rem = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), zacht = f => f * f * (3 - 2 * f), meng = (a, b, f) => a + (b - a) * f;

/* ---------- rekenkern, ook voor de tests ---------- */
/** Verplaatsing van een gronddeeltje op afstand x: P langs de looprichting (x), S dwars erop (y). */
export const golf = (soort, x, t) => { const k = soort === 'P' ? 0.062 : 0.076, u = Math.sin(k * (x - (soort === 'P' ? 96 : 56) * t)); return soort === 'P' ? [9 * u, 0] : [0, 11 * u]; };
/** Uitslag van de seismograaf op tijd t na het begin van de beving (P- en S-aankomst in s). */
export function seismogram(t, pAan, sAan) {
  const puls = (aan, hoog, tempo, duur) => t < aan ? 0 : hoog * Math.exp(-(t - aan) / duur) * Math.min(1, (t - aan) * 4) * Math.sin((t - aan) * tempo);
  return puls(pAan, 0.34, 15, 2.6) + puls(sAan, 1, 9, 4);
}
/** Eén ronde van de tsunamibron (0..1): bodem = stand van de zeebodem (min = omlaag gebogen), golf = [hoogte, afstand van de twee bulten]. */
export function bronstand(f) {
  const spanning = zacht(rem(f, 0, 0.42)), sprong = zacht(rem(f, 0.46, 0.5));
  return { bodem: -0.45 * spanning * (1 - sprong) + sprong, vast: f < 0.46, sprong, golf: f < 0.46 ? 0 : sprong * (1 - 0.45 * rem(f, 0.52, 0.7)), uit: rem(f, 0.5, 1) };
}

export function binnentekst({ soort, lift }) {
  if (soort === 'subductie') return 'In de oceaanplaat zit water, vast in de mineralen. Op ongeveer 100 km diepte persen druk en warmte dat water eruit. Het komt in de hete mantel erboven. Met water erbij smelt dat gesteente al bij een lagere temperatuur. Het magma stijgt op naar de vulkaan. De duikende plaat zelf smelt hier niet of nauwelijks.';
  if (soort === 'beving') return 'Bij een P-golf bewegen de deeltjes heen en weer in de looprichting: de grond wordt samengedrukt en uitgerekt. Bij een S-golf bewegen ze dwars op de looprichting. De P-golf is sneller en komt dus eerst aan. In het seismogram zie je eerst P en later S.';
  return lift > 0 ? 'De platen zitten aan elkaar vast. De bovenste plaat buigt langzaam mee omlaag. Dan schiet hij los: de zeebodem veert omhoog en tilt al het water erboven op. Die bult zakt uit in twee golven, één naar de open zee en één naar de kust.'
    : 'De zeebodem gaat hier niet omhoog of omlaag. Het water wordt niet opgetild. Er ontstaat geen tsunami.';
}

export function tekenBinnenin(c, o, t) {
  const pad = (p, vul, rand, w = 2, dicht = true) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (dicht) c.closePath(); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
  const lijn = (p, k = INK, w = 2) => pad(p, null, k, w, false);
  const rond = (x, y, r, vul, rand, w = 1.5) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = w; c.stroke(); } };
  const tekst = (z, x, y, k = INK, a = 'left', g = 15) => { c.font = `700 ${g}px "Atkinson Hyperlegible", sans-serif`; c.textAlign = a; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3.5; c.strokeText(z, x, y); c.fillStyle = k; c.fillText(z, x, y); c.textAlign = 'left'; };
  const pijl = (x, y, dx, dy, k = INK, w = 4) => { const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; lijn([[x, y], [x + dx - ux * 8, y + dy - uy * 8]], k, w); pad([[x + dx, y + dy], [x + dx - 13 * ux - 7 * uy, y + dy - 13 * uy + 7 * ux], [x + dx - 13 * ux + 7 * uy, y + dy - 13 * uy - 7 * ux]], k); };
  c.save(); c.beginPath(); c.rect(0, 0, BREED, HOOG); c.clip();
  ({ subductie: smelten, beving: trillen, tsunami: optillen })[o.soort]();
  c.restore();

  function smelten() {
    const vlak = 78, y100 = 262, x100 = 196, hoek = o.dip * Math.PI / 180, tan = Math.tan(hoek), trog = x100 - (y100 - vlak) / tan;
    const op = y => [x100 + (y - y100) / tan, y], nx = -Math.sin(hoek), ny = Math.cos(hoek), dik = 74, korst = 15, onder = o.land ? 140 : 100, vx = x100 + 14;
    c.fillStyle = '#e5f1f3'; c.fillRect(0, 0, BREED, HOOG); c.fillStyle = MANTEL; c.fillRect(0, vlak, BREED, HOOG);
    // plaat: vlak tot de trog, daarna onder de duikhoek; de korst is de bovenste laag
    const boven = [[Math.min(-40, trog - 300), vlak], [trog, vlak], op(560)], eronder = d => { const k = d * Math.tan(hoek / 2); return [[Math.min(-40, trog - 300), vlak + d], [trog - k, vlak + d], [op(560)[0] + nx * d, 560 + ny * d]]; };
    // bovenste plaat
    const kust = Math.max(-40, trog);
    pad([op(vlak + 4), [Math.max(kust + 46, 0), o.land ? 62 : vlak - 2], [BREED + 5, o.land ? 62 : vlak - 2], [BREED + 5, onder], op(onder)], o.land ? LAND : OCEAAN, INK, 1.6);
    pad([...boven, ...eronder(dik).reverse()], '#c8a184', INK, 1.6); pad([...boven, ...eronder(korst).reverse()], OCEAAN, INK, 1.4);
    if (trog > 0) { pad([[-5, 62], [trog + 34, 62], [trog + 8, vlak + 4], [trog, vlak], [-5, vlak]], ZEE); }
    // vulkaan met magmakanaal
    const top = o.land ? 62 : vlak - 2; pad([[vx - 40, top + 1], [vx - 7, top - 38], [vx + 7, top - 38], [vx + 40, top + 1]], o.land ? LAND : OCEAAN, INK, 1.6);
    lijn([[vx, onder + 6], [vx, top - 34]], HEET, 7); c.beginPath(); c.ellipse(vx, onder + 12, 34, 12, 0, 0, TAU); c.fillStyle = HEET; c.fill();
    // 100 km-lijn
    c.setLineDash([5, 5]); lijn([[0, y100], [BREED, y100]], '#7b5a45', 1.3); c.setLineDash([]); tekst('ongeveer 100 km diep', BREED - 8, y100 - 7, INK, 'right');
    // water in de plaat: gaat mee omlaag en verdwijnt waar het vrijkomt
    const lengte = Math.hypot(x100 - trog, y100 - vlak), begin = Math.max(-lengte, -Math.hypot(x100 + 20, (x100 + 20) * tan)), uit = 62;
    for (let i = 0; i < 26; i++) { const f = (i / 26 + t * 0.035) % 1, s = meng(begin, uit, f), over = 1 - rem(s, -30, uit), [x, y] = [x100 + s * Math.cos(hoek) + nx * 7.5, y100 + s * Math.sin(hoek) + ny * 7.5]; if (over > 0) { c.globalAlpha = 0.25 + 0.75 * over; rond(x, y, 3.6, '#e6f4ff', WATER, 1.8); c.globalAlpha = 1; } }
    // water stijgt op, mantel smelt, magma stijgt naar de vulkaan
    for (let i = 0; i < 16; i++) {
      const f = (i * 0.618 + t * 0.075) % 1, s = -26 + (i * 37 % 82), sx = x100 + s * Math.cos(hoek), sy = y100 + s * Math.sin(hoek), smelt = 0.34, mx = sx + 10, my = Math.max(onder + 34, sy - 52);
      if (f < smelt) { const g = f / smelt; rond(meng(sx, mx, g), meng(sy, my, g), 3.6, '#e6f4ff', WATER, 1.8); }
      else if (f < 0.8) { const g = zacht((f - smelt) / (0.8 - smelt)); rond(meng(mx, vx, g), meng(my, onder + 12, g), 3 + 3 * g, HEET, '#8f2a0c', 1.2); }
      else rond(vx, meng(onder + 6, top - 34, (f - 0.8) / 0.2), 4, '#ffb347', null);
    }
    pijl(meng(Math.max(trog, 20), x100, 0.45) + nx * 46, op(0)[1] + (meng(Math.max(trog, 20), x100, 0.45) - x100) * tan + y100 + ny * 46, 40 * Math.cos(hoek), 40 * Math.sin(hoek), '#4a3427');
    tekst('vulkaan', vx + 34, top - 16); tekst('mantel', BREED - 8, 172, INK, 'right');
    // loep: korrels, water komt ertussen, smelt langs de randen
    const lx = 372, ly = 364, R = 70, g = (t * 0.13) % 1, vocht = rem(g, 0.05, 0.4), nat = zacht(rem(g, 0.35, 0.8));
    lijn([[mxl(), y100 - 40], [lx - R * 0.7, ly - R * 0.7]], INK, 1.4); rond(mxl(), y100 - 40, 11, null, INK, 2);
    c.save(); c.beginPath(); c.arc(lx, ly, R, 0, TAU); c.clip(); c.fillStyle = nat > 0.02 ? HEET : '#7a6a45'; c.fillRect(lx - R, ly - R, 2 * R, 2 * R);
    for (let r = -2; r <= 2; r++) for (let k = -2; k <= 2; k++) { const kx = lx + (k + (r & 1) * 0.5) * 40, ky = ly + r * 35, kr = 21.5 - 4.5 * nat, p = []; for (let h = 0; h < 6; h++) p.push([kx + kr * Math.cos(h * TAU / 6 + 0.52), ky + kr * Math.sin(h * TAU / 6 + 0.52)]); pad(p, ['#9aa865', '#a9b574', '#8f9d5c'][Math.abs(r * 3 + k) % 3], '#5d6838', 1); }
    for (let i = 0; i < 12; i++) { const kx = lx + (i % 4 - 1.5) * 40, y0 = ly + R + 10, y1 = ly + (Math.floor(i / 4) - 1) * 35 + 18; c.globalAlpha = 1 - nat; rond(kx, meng(y0, y1, vocht), 4, '#e6f4ff', WATER, 1.8); } c.globalAlpha = 1; c.restore();
    rond(lx, ly, R, null, INK, 3); tekst(nat > 0.25 ? 'magma tussen de korrels' : vocht > 0.02 ? 'water dringt erin' : 'vast gesteente', BREED - 8, ly - R - 8, nat > 0.25 ? '#a03210' : INK, 'right');
    rond(20, HOOG - 40, 4, '#e6f4ff', WATER, 1.8); tekst('water', 32, HOOG - 35); rond(20, HOOG - 17, 5, HEET, '#8f2a0c', 1.2); tekst('magma', 32, HOOG - 12);
    function mxl() { return x100 + 40; }
  }

  function trillen() {
    c.fillStyle = '#f8fafc'; c.fillRect(0, 0, BREED, HOOG);
    [['P', 0, P, 'P-golf: samendrukken en uitrekken'], ['S', 146, S, 'S-golf: op en neer schudden']].forEach(([soort, y0, kleur, naam]) => {
      tekst(naam, 10, y0 + 20, kleur); pijl(372, y0 + 15, 74, 0, kleur, 3);
      c.save(); c.beginPath(); c.rect(8, y0 + 28, 444, 108); c.clip(); c.fillStyle = '#f0d9c4'; c.fillRect(8, y0 + 28, 444, 108);
      const plek = (i, j) => { const x = -4 + i * 15.6, y = y0 + 48 + j * 17, [dx, dy] = golf(soort, x, t); return [x + dx, y + dy]; };
      for (let i = 0; i < 31; i++) lijn([0, 1, 2, 3, 4].map(j => plek(i, j)), '#b98a68', 1.2); for (let j = 0; j < 5; j++) lijn(Array.from({ length: 31 }, (_, i) => plek(i, j)), '#b98a68', 1.2);
      for (let i = 0; i < 31; i++) for (let j = 0; j < 5; j++) { const een = i === 14 && j === 2; rond(...plek(i, j), een ? 6.5 : 3.2, een ? kleur : '#7d5236', een ? '#fff' : null, 2); }
      c.restore();
      // het spoor van één deeltje: heen en weer in de looprichting, of dwars erop
      const x = -4 + 14 * 15.6, y = y0 + 82; lijn(soort === 'P' ? [[x - 9, y + 13], [x + 9, y + 13]] : [[x + 13, y - 11], [x + 13, y + 11]], kleur, 3);
    });
    // seismogram op de modeltijd van de proef
    const { p: pa, s: sa, tijd } = o, eind = sa + 9, x = u => 16 + 428 * u / eind, y = 370, hoog = 38;
    pad([[8, 318], [452, 318], [452, 420], [8, 420]], '#ffffff', '#b9c6d1', 1.4); tekst('seismogram van het station', 10, 310); lijn([[16, y], [444, y]], '#cbd5dd', 1);
    const n = Math.max(2, Math.round(360 * Math.min(1, tijd / eind))), punten = []; for (let i = 0; i <= n; i++) { const u = Math.min(tijd, eind) * i / n; punten.push([x(u), y - hoog * seismogram(u, pa, sa)]); }
    lijn(punten, INK, 1.8); rond(...punten.at(-1), 4, '#c4342d');
    if (tijd >= pa) { lijn([[x(pa), 326], [x(pa), 412]], P, 1.6); tekst('P', x(pa) - 4, 336, P, 'right'); }
    if (tijd >= sa) { lijn([[x(sa), 326], [x(sa), 412]], S, 1.6); tekst('S', x(sa) - 4, 336, S, 'right'); }
    if (tijd < pa) tekst(tijd > 0 ? 'nog stil: golven onderweg' : 'speel de beving af', 230, 400, '#4f5f70', 'center', 14);
    tekst('0 s', 12, 436, INK, 'left', 14); tekst(Math.round(eind) + ' s', 450, 436, INK, 'right', 14);
  }

  function optillen() {
    const ronde = 9, f = o.lift > 0 ? (t / ronde) % 1 : 0, b = bronstand(f), sterk = o.lift > 0 ? 0.55 + 0.45 * Math.min(1, o.lift / 4) : 0, zee = 118, mid = 214;
    c.fillStyle = '#e5f1f3'; c.fillRect(0, 0, BREED, HOOG);
    // hoogte van het water: een bult boven de bron die zich in twee golven splitst
    const bult = (x, m, w) => Math.exp(-(((x - m) / w) ** 2)), oppervlak = x => zee - 38 * sterk * b.golf * (b.uit < 0.02 ? bult(x, mid, 74) : 0.5 * (bult(x, mid - 330 * b.uit, 74) + bult(x, mid + 330 * b.uit, 74)));
    const helling = x => 268 - 26 * zacht(rem(x, 140, 330)) - 74 * zacht(rem(x, 330, 455)), vorm = x => zacht(rem(x, 118, 176)) * (1 - zacht(rem(x, 230, 330)));
    const bodem = x => x < 118 ? 268 : helling(x) - 34 * sterk * b.bodem * vorm(x) + (b.vast ? -10 * sterk * -b.bodem * bult(x, 330, 55) : 0);
    const X = Array.from({ length: 93 }, (_, i) => i * 5);
    pad([...X.map(x => [x, oppervlak(x)]), [460, 300], [0, 300]], ZEE, null);
    // watersdeeltjes: van bodem tot oppervlak gaat de hele kolom mee
    for (let i = 0; i < 24; i++) for (let j = 1; j < 7; j++) { const x = 10 + i * 19.6, y = meng(oppervlak(x), bodem(x), j / 7); if (y < bodem(x) - 4) rond(x, y, 2.5, '#2f7f9c'); }
    lijn(X.map(x => [x, oppervlak(x)]), '#146280', 3);
    // onderste plaat duikt naar rechts, bovenste plaat ligt erop
    const top = x => 268 + 0.36 * Math.max(0, x - 118) + 6 * Math.max(0, Math.min(1, (x - 118) / 60));
    pad([...X.map(x => [x, x < 118 ? 268 : top(x)]), [460, 440], [0, 440]], MANTEL); pad([...X.map(x => [x, x < 118 ? 268 : top(x)]), ...X.slice().reverse().map(x => [x, (x < 118 ? 268 : top(x)) + 30])], OCEAAN, INK, 1.6);
    const R = X.filter(x => x >= 118); pad([...R.map(x => [x, Math.min(bodem(x), top(x))]), ...R.slice().reverse().map(x => [x, top(x)])], LAND, INK, 1.8);
    // breukvlak: vast (op slot) of schietend
    const los = o.lift > 0 && b.sprong > 0 && f < 0.56; lijn([[150, top(150)], [300, top(300)]], los ? '#e0321c' : '#7a1f1f', los ? 7 : 4);
    if (los) for (let i = 0; i < 3; i++) { c.globalAlpha = 0.7 * (1 - rem(f, 0.46, 0.56)); rond(225, top(225), 20 + 24 * i + 300 * (f - 0.46), null, '#e0321c', 2.5); } c.globalAlpha = 1;
    if (o.lift > 0) { pijl(30, 284, 62, 0, '#ffffff', 4); if (b.vast && f > 0.06) pijl(178, bodem(178) - 34, 0, 28, INK, 4); if (f >= 0.46 && f < 0.62) pijl(mid, bodem(mid) - 6, 0, -54, '#8e2d20', 7); }
    if (b.uit > 0.12 && b.uit < 0.75 && sterk) { const a = mid - 330 * b.uit, z = mid + 330 * b.uit; if (a > 50) pijl(a + 16, 66, -52, 0, '#146280'); if (z < 410) pijl(z - 16, 66, 52, 0, '#146280'); }
    tekst(o.lift > 0 ? b.vast ? '1  Platen zitten vast, spanning bouwt op' : f < 0.6 ? '2  Los! De zeebodem tilt het water op' : '3  Twee golven lopen weg' : 'De zeebodem blijft liggen', 12, 26, INK, 'left', 17);
    tekst('open zee', 12, 148); tekst('kust', 450, 148, INK, 'right'); tekst('duikende plaat', 14, 326); tekst('bovenste plaat', 452, top(400) - 34, INK, 'right'); tekst('breuk', 232, top(232) + 22, '#7a1f1f');
    tekst('hoogtes sterk vergroot', 450, 430, '#5c4636', 'right', 14);
  }
}
