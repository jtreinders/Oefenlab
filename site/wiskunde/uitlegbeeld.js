/* Uitlegbeeld wiskunde: kleine tekenmotor voor de animaties onder de hulpknoppen van Uitleg (LABSTIJL.md §7a, issue #2276, ronde 5).
   Een animatie is een lijst scènes [zin, getallen] en één tekenfunctie. Tussen twee scènes lopen de getallen vanzelf in elkaar over.
     const A = WisBeeld.maak({ naam: 'Wat je ziet', hoog: 220, scenes: [['Zin 1', { h: 90 }], ['Zin 2', { h: 50 }]], teken: (s, fase, u) => … });
     WisBeeld.zet('naam', A);        // registreert bij UitlegHulp.animaties
   s = de getallen van dit moment; een getal dat een scène niet noemt, houdt zijn waarde. fase = de scène (0, 1, …), u = hoe ver die is (0 tot 1).
   Hoeken in graden, tegen de klok in vanaf rechts. Gewoon script, geen DOM. Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
(function () {
  if (globalThis.WisBeeld) return;
  const INKT = '#16233b', BRUIN = '#8a5a00', VAK = '#1d4fd8', KLEUR = { 1: '#7795e8', 2: '#f4b03c', 3: '#e39bc4', 0: '#fff', licht: '#e1edf9', grijs: '#d5dbe5' };
  const klem = x => Math.max(0, Math.min(1, x)), glad = x => { x = klem(x); return x * x * (3 - 2 * x); }, f = x => (Math.abs(x) < .005 ? 0 : +x).toFixed(1);
  const G = Math.PI / 180, kl = k => (k === undefined ? KLEUR[1] : KLEUR[k] || k), nl = (x, d = 0) => (+x).toFixed(d).replace('-', '−').replace('.', ',');
  const rij = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const pk = (x, y, r, h) => [x + r * Math.cos(h * G), y - r * Math.sin(h * G)];
  const zicht = o => (o === undefined || o >= .995 ? '' : ` opacity="${klem(o).toFixed(2)}"`);
  /* De bouwstenen. Opties: k kleur, d dikte, o zichtbaarheid, s streeplijn, r rand (false = geen), m lettergrootte, a uitlijning. */
  const T = (x, y, t, { m = 16, k = INKT, a = 'middle', o } = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${k}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"${zicht(o)}>${t}</text>`;
  const L = (x1, y1, x2, y2, { k = INKT, d = 2.5, s, o } = {}) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${k}" stroke-width="${d}" stroke-linecap="round"${s ? ' stroke-dasharray="6 6"' : ''}${zicht(o)}/>`;
  const V = (p, { k, d = 2, r = INKT, o, s } = {}) => `<polygon points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="${kl(k)}"${r ? ` stroke="${r}" stroke-width="${d}" stroke-linejoin="round"${s ? ' stroke-dasharray="6 6"' : ''}` : ''}${zicht(o)}/>`;
  const R = (x, y, b, h, o) => V([[x, y], [x + b, y], [x + b, y + h], [x, y + h]], o);
  const C = (x, y, r, { k, d = 2, r: rand = INKT, o } = {}) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${kl(k)}"${rand ? ` stroke="${rand}" stroke-width="${d}"` : ''}${zicht(o)}/>`;
  const lijnpad = (p, { k = INKT, d = 2.5, o, s } = {}) => `<polyline points="${p.map(q => q.map(f).join(',')).join(' ')}" fill="none" stroke="${k}" stroke-width="${d}" stroke-linejoin="round" stroke-linecap="round"${s ? ' stroke-dasharray="6 6"' : ''}${zicht(o)}/>`;
  const boogpunten = (x, y, r, a, b) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) / 4)); return Array.from({ length: n + 1 }, (_, i) => pk(x, y, r, a + (b - a) * i / n)); };
  const boog = (x, y, r, a, b, o) => lijnpad(boogpunten(x, y, r, a, b), o);
  const punt = (x, y, r, a, b, o) => V([[x, y], ...boogpunten(x, y, r, a, b)], o);
  /* Het teken van de rechte hoek in q, met de benen naar p en r. */
  const haak = (p, q, r, m = 13, o = {}) => { const e = z => { const l = Math.hypot(z[0] - q[0], z[1] - q[1]) || 1; return [(z[0] - q[0]) / l * m, (z[1] - q[1]) / l * m]; }, a = e(p), b = e(r); return lijnpad([[q[0] + a[0], q[1] + a[1]], [q[0] + a[0] + b[0], q[1] + a[1] + b[1]], [q[0] + b[0], q[1] + b[1]]], { d: 2, ...o }); };
  const pijl = (x1, y1, x2, y2, o = {}) => { const h = Math.atan2(y1 - y2, x2 - x1) / G; return L(x1, y1, x2, y2, { k: BRUIN, ...o }) + lijnpad([pk(x2, y2, 10, h + 150), [x2, y2], pk(x2, y2, 10, h - 150)], { k: BRUIN, ...o }); };
  const draai = (p, [mx, my], h) => p.map(([x, y]) => { const c = Math.cos(h * G), s = Math.sin(h * G); return [mx + (x - mx) * c + (y - my) * s, my - (x - mx) * s + (y - my) * c]; });
  /* Een punt dat over een lijn van punten loopt: het afgelegde stuk bij deel u. */
  function loop(p, u) { const l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let rest = klem(u) * l.reduce((a, b) => a + b, 0); const uit = [p[0]]; for (let i = 0; i < l.length; i++) { if (rest >= l[i] - 1e-9) { uit.push(p[i + 1]); rest -= l[i]; continue; } if (rest > 0) { const q = rest / l[i]; uit.push([p[i][0] + (p[i + 1][0] - p[i][0]) * q, p[i][1] + (p[i + 1][1] - p[i][1]) * q]); } break; } return uit; }
  const mens = (x, y, k, o) => `<g${zicht(o)}><circle cx="${f(x)}" cy="${f(y - 25)}" r="7" fill="${kl(k)}" stroke="${INKT}" stroke-width="1.6"/><path d="M${f(x - 8)} ${f(y)}v-9q0 -7 8 -7t8 7v9z" fill="${kl(k)}" stroke="${INKT}" stroke-width="1.6"/></g>`;

  function maak({ naam, hoog = 220, duur, scenes, teken }) {
    const FASEN = scenes.length, st = []; scenes.forEach(([, s], i) => st.push({ ...(st[i - 1] || {}), ...(s || {}) }));
    const teksten = () => scenes.map(s => s[0]);
    function toestand(t) {
      const p = klem(t) * (FASEN - 1), i = Math.min(FASEN - 1, Math.floor(p + .5)), u = i ? glad((p - i + .5) / .44) : 1, s = {};
      for (const k of Object.keys(st[i])) { const v = i ? st[i - 1][k] : undefined; s[k] = v === undefined ? st[i][k] : v + (st[i][k] - v) * u; }
      return { fase: i, u, s };
    }
    const beeld = t => { const S = toestand(t); return { svg: `<svg viewBox="0 0 360 ${hoog}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${teken(S.s, S.fase, S.u)}</svg>`, tekst: scenes[S.fase][0] }; };
    return { naam, FASEN, duur: duur || FASEN * 5500, teksten, toestand, beeld };
  }
  function zet(sleutel, A) { if (globalThis.UitlegHulp) globalThis.UitlegHulp.animaties[sleutel] = { duur: A.duur, fasen: A.FASEN, naam: A.naam, teken: A.beeld }; return A; }
  globalThis.WisBeeld = { maak, zet, T, L, V, R, C, lijnpad, boog, punt, haak, pijl, draai, loop, mens, rij, pk, nl, klem, glad, KLEUR, INKT, BRUIN, VAK };
})();
