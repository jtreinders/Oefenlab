/* Scenebeeld — bouwstenen voor kleine animaties onder de hulpknoppen van Uitleg (LABSTIJL.md §7a, issue #2276).
   Gebruikt door de labs van lichamelijke opvoeding, geschiedenis, maatschappijleer, lezen en literatuur en Weer en klimaat.
   Gewoon script zonder DOM; laad eerst gedeeld/uitleghulp.js.

     SceneBeeld.maak('naam', { naam: 'wat je ziet', h: 200, scenes: [['Zin 1', { x: 40 }], ['Zin 2', { x: 200 }]], teken: (s, nu) => '<rect …>' });

   Een animatie is een lijst scènes [zin, staat] en één tekenfunctie. Getallen (ook in een rij) lopen vanzelf over in de volgende scène.
   Wat een scène niet noemt, houdt zijn waarde. s = de staat van dit moment; nu.fase = de scène, nu.u = hoe ver de overgang is (0–1),
   nu.eigen = wat deze scène zelf noemt. Het beeld is 360 breed. Letters zijn minstens 14 px. */
(function () {
  if (globalThis.SceneBeeld) return;
  const INKT = '#16233b', BLAUW = '#215f9c', ORANJE = '#b8540f', GOED = '#17703f', FOUT = '#b3261e', HUID = '#f0c9a4', GRIJS = '#d8e0ea', GEEL = '#ffd24d';
  const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), glad = x => { x = klem(x); return x * x * (3 - 2 * x); };
  const n1 = v => +(+v).toFixed(1);
  const tussen = (a, b, u) => typeof b === 'number' && typeof a === 'number' ? a + (b - a) * u : Array.isArray(b) && Array.isArray(a) && a.length === b.length ? b.map((x, i) => tussen(a[i], x, u)) : b;
  const zicht = v => v === undefined || v >= .995 ? '' : ` opacity="${Math.round(klem(v) * 100) / 100}"`;
  /* Bouwstenen. Opties: k vulkleur, r randkleur (false = geen), d dikte, v zichtbaarheid (0–1), s streeplijn. */
  const T = (x, y, t, { m = 15, k = INKT, a = 'middle', v, halo = '#fff' } = {}) => v !== undefined && v < .03 ? '' : `<text x="${n1(x)}" y="${n1(y)}" font-size="${m}" text-anchor="${a}" fill="${k}"${halo ? ` stroke="${halo}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"` : ''}${zicht(v)}>${t}</text>`;
  const P = (d, { k = 'none', r = INKT, d: dik = 2, v, s } = {}) => v !== undefined && v < .03 ? '' : `<path d="${d}" fill="${k}"${r ? ` stroke="${r}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"${s ? ' stroke-dasharray="6 6"' : ''}` : ''}${zicht(v)}/>`;
  const L = (x1, y1, x2, y2, o = {}) => P(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`, o);
  const R = (x, y, b, h, { k = '#fff', r = INKT, d = 2, v, s, rx = 4 } = {}) => v !== undefined && v < .03 ? '' : `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, b))}" height="${n1(Math.max(0, h))}" rx="${rx}" fill="${k}"${r ? ` stroke="${r}" stroke-width="${d}"${s ? ' stroke-dasharray="6 6"' : ''}` : ''}${zicht(v)}/>`;
  const C = (x, y, straal, { k = '#fff', r = INKT, d = 2, v, s } = {}) => v !== undefined && v < .03 ? '' : `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(0, straal))}" fill="${k}"${r ? ` stroke="${r}" stroke-width="${d}"${s ? ' stroke-dasharray="6 5"' : ''}` : ''}${zicht(v)}/>`;
  const G = (v, inhoud, transform) => v < .03 ? '' : `<g${zicht(v)}${transform ? ` transform="${transform}"` : ''}>${inhoud}</g>`;
  /* Pijl van (x1, y1) naar (x2, y2); met `groei` (0–1) groeit hij vanaf het begin. */
  function pijl(x1, y1, x2, y2, { r = INKT, d = 3, v, s, groei = 1, kop = 9 } = {}) {
    x2 = x1 + (x2 - x1) * groei; y2 = y1 + (y2 - y1) * groei;
    const l = Math.hypot(x2 - x1, y2 - y1); if (l < 5) return '';
    const a = (x2 - x1) / l, b = (y2 - y1) / l;
    return L(x1, y1, x2, y2, { r, d, v, s }) + P(`M${n1(x2 - kop * a + kop * .7 * b)} ${n1(y2 - kop * b - kop * .7 * a)}L${n1(x2)} ${n1(y2)}L${n1(x2 - kop * a - kop * .7 * b)} ${n1(y2 - kop * b + kop * .7 * a)}`, { r, d, v });
  }
  const vink = (x, y, v = 1, m = 1) => G(v, C(0, 0, 11, { k: GOED, r: '#fff' }) + P('M-5 0L-1 5L6 -5', { r: '#fff', d: 3 }), `translate(${n1(x)} ${n1(y)}) scale(${m})`);
  const kruis = (x, y, v = 1, m = 1) => G(v, C(0, 0, 11, { k: FOUT, r: '#fff' }) + P('M-4.5 -4.5L4.5 4.5M4.5 -4.5L-4.5 4.5', { r: '#fff', d: 3 }), `translate(${n1(x)} ${n1(y)}) scale(${m})`);
  /* Een mens, van opzij of van voren. (x, y) is de grond tussen de voeten. Hoeken in graden: 0 = recht omlaag, 90 = naar rechts, 180 = omhoog, −90 = naar links.
     arm en been: [achterste, voorste]. buk = het lichaam helt (positief = naar rechts). Maat 1 is ongeveer 78 hoog. */
  const G2 = Math.PI / 180;
  function lijf({ x, y, m = 1, arm = [-12, 12], been = [-9, 9], buk = 0 }) {
    const zak = 30 * Math.max(Math.cos(been[0] * G2), Math.cos(been[1] * G2)), heup = [x, y - zak * m], schouder = [heup[0] + Math.sin(buk * G2) * 24 * m, heup[1] - Math.cos(buk * G2) * 24 * m];
    const uit = (p, h, l) => [p[0] + Math.sin(h * G2) * l * m, p[1] + Math.cos(h * G2) * l * m];
    return { heup, schouder, hoofd: [schouder[0] + Math.sin(buk * G2) * 13 * m, schouder[1] - Math.cos(buk * G2) * 13 * m], hand: arm.map(h => uit(schouder, h, 25)), voet: been.map(h => uit(heup, h, 30)) };
  }
  function mens(o) {
    if (o.v !== undefined && o.v < .03) return '';
    const { m = 1, k = BLAUW, v = 1, huid = HUID, haar = '#4a3426' } = o, b = lijf(o), p = q => q.map(n1).join(' ');
    const lijn = (a, c, r, d) => P(`M${p(a)}L${p(c)}`, { r: INKT, d: (d + 2) * m }) + P(`M${p(a)}L${p(c)}`, { r, d: d * m });
    return G(v, lijn(b.schouder, b.hand[0], huid, 5) + lijn(b.heup, b.voet[0], '#3d4d68', 7) + lijn(b.heup, b.voet[1], '#3d4d68', 7) + lijn(b.heup, b.schouder, k, 14)
      + C(...b.hoofd, 8.5 * m, { k: huid, d: 1.5 }) + (haar ? P(`M${n1(b.hoofd[0] - 8 * m)} ${n1(b.hoofd[1] - 1 * m)}A${8.5 * m} ${8.5 * m} 0 0 1 ${n1(b.hoofd[0] + 8 * m)} ${n1(b.hoofd[1] - 2 * m)}Q${n1(b.hoofd[0])} ${n1(b.hoofd[1] - 6 * m)} ${n1(b.hoofd[0] - 8 * m)} ${n1(b.hoofd[1] - 1 * m)}Z`, { k: haar, r: haar, d: 1 }) : '') + lijn(b.schouder, b.hand[1], huid, 5));
  }
  /* Een praatwolk met één of meer regels; de punt wijst naar (px, py). */
  function wolk(x, y, regels, { px = x, py = y + 60, v = 1, k = '#fff', m = 15, b } = {}) {
    regels = [].concat(regels); const w = b || Math.max(...regels.map(t => t.replace(/<[^>]+>/g, '').length)) * m * .54 + 20, h = regels.length * (m + 4) + 12, o = py > y ? h / 2 : -h / 2;
    return G(v, P(`M${n1(x - 8)} ${n1(y + o * .9)}L${n1(px)} ${n1(py)}L${n1(x + 8)} ${n1(y + o * .9)}Z`, { k, d: 1.8 }) + R(x - w / 2, y - h / 2, w, h, { k, rx: 10, d: 1.8 }) + P(`M${n1(x - 7)} ${n1(y + o * .93)}L${n1(x + 7)} ${n1(y + o * .93)}`, { r: k, d: 3 }) + regels.map((t, i) => T(x, y - h / 2 + 6 + (m + 4) * (i + .78), t, { m, halo: false })).join(''));
  }
  /* Een kaartje met tekst (woord, begrip, regel). */
  const kaartje = (x, y, t, { b, m = 15, k = '#fff', r = INKT, tk = INKT, v = 1, h = m + 13, d = 2 } = {}) => { const w = b || t.replace(/<[^>]+>/g, '').length * m * .55 + 16; return G(v, R(x - w / 2, y - h / 2, w, h, { k, r, d, rx: 6 }) + T(x, y + m * .35, t, { m, k: tk, halo: false })); };
  const rij = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  function maak(sleutel, { naam, h = 200, duur, scenes, teken, model }) {
    const n = scenes.length, st = []; scenes.forEach(([, s], i) => st.push({ ...(st[i - 1] || {}), ...(s || {}) }));
    function toestand(t) {
      const p = klem(t) * (n - 1), i = Math.min(n - 1, Math.floor(p + .5)), u = i ? glad((p - i + .5) / .44) : 1, s = {};
      for (const k of Object.keys(st[i])) s[k] = i && st[i - 1][k] !== undefined ? tussen(st[i - 1][k], st[i][k], u) : st[i][k];
      return { s, nu: { fase: i, u, t: klem(t), eigen: scenes[i][1] || {}, vorig: i ? st[i - 1] : st[0], doel: st[i] } };
    }
    const beeld = t => { const { s, nu } = toestand(t); return { svg: `<svg viewBox="0 0 360 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700">${teken(s, nu)}</svg>`, tekst: scenes[nu.fase][0] }; };
    const tekens = scenes.reduce((a, [z]) => a + z.length, 0);
    window.UitlegHulp.animaties[sleutel] = { duur: duur || Math.max(3800 * n, tekens * 75), fasen: n, naam, teken: beeld, teksten: scenes.map(s => s[0]), toestand, model };
  }
  /* Een hulptekst: alinea's, met de animatie erachter. Een alinea die met < begint, blijft zoals hij is. */
  const tekst = (anim, ...alineas) => alineas.map(a => a.startsWith('<') && !/^<(strong|em)/.test(a) ? a : `<p>${a}</p>`).join('') + (anim ? `<div data-uh-anim="${anim}"></div>` : '');
  globalThis.SceneBeeld = { INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, klem, glad, tussen, n1, T, P, L, R, C, G, pijl, vink, kruis, lijf, mens, wolk, kaartje, rij, maak, tekst };
})();
