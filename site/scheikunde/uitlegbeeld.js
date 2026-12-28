/* Uitlegbeeld: kleine tekenmotor voor de vergelijkingen onder de hulpknoppen van Uitleg (LABSTIJL.md §7a, issue #2276).
   Een animatie is een lijst scènes. Elke scène heeft één zin en een aantal dingen: { id: ['soort', x, y, { … }] }.
   Houdt een ding zijn id, dan schuift het naar zijn nieuwe plek. Nieuwe dingen verschijnen, oude vervagen.
     const A = UitlegBeeld.maak({ naam: 'Wat je ziet', hoog: 220, scenes: [{ tekst: '…', items: { … } }] });
     UitlegBeeld.zet('naam', A);            // registreert bij UitlegHulp.animaties
   Een ding met `tril: 3` beweegt steeds een beetje (3 px). `snel` maakt dat sneller; dingen met hetzelfde `ritme` bewegen samen.
   `boog: 30` laat een ding onderweg naar zijn nieuwe plek 30 px omhoog springen.
   Een eigen soort krijgt als tweede getal de tijd mee (1 = één scène verder), voor een vlam of een stroom die doorloopt.
   Werkt als gewoon script en als `import '../uitlegbeeld.js'`. Geen DOM: de tests rekenen elk beeld na.
   Getest met: node --test bronnen/tests/uitleghulp-ronde-3.test.mjs */
(function () {
  if (globalThis.UitlegBeeld) return;
  const INKT = '#16233b', KLEUR = { 1: '#c4b5fd', 2: '#f4b03c', 3: '#e39bc4', 4: '#7aa3d8', wit: '#fff', grijs: '#e5e8ee' };
  const klem = x => Math.max(0, Math.min(1, x)), glad = u => { u = klem(u); return u * u * (3 - 2 * u); }, f = x => (+x).toFixed(1);
  const kl = k => KLEUR[k] || k || KLEUR[1];
  const letter = (x, y, t, m = 15, k = INKT, a = 'middle') => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${k}">${t}</text>`;
  /* Elke soort tekent zichzelf rond (0,0); r is het ding met al zijn getallen. */
  const soorten = {
    blok: r => `<rect x="${f(-r.b / 2)}" y="${f(-r.h / 2)}" width="${f(r.b)}" height="${f(r.h)}" rx="${r.rond ?? 4}" fill="${kl(r.k)}" stroke="${INKT}" stroke-width="1.6"${r.streep ? ' stroke-dasharray="5 4"' : ''}/>${r.t ? letter(0, (r.m || 15) * .35, r.t, r.m) : ''}`,
    bol: r => `<circle r="${f(r.r)}" fill="${kl(r.k)}" stroke="${INKT}" stroke-width="1.5"/>${r.t ? letter(0, (r.m || 15) * .35, r.t, r.m, r.tk) : ''}`,
    tekst: r => letter(0, 0, r.t, r.m, r.k || INKT, r.a),
    lijn: r => `<line x2="${f(r.dx)}" y2="${f(r.dy)}" stroke="${r.k || INKT}" stroke-width="${r.d || 2}" stroke-linecap="round"${r.streep ? ' stroke-dasharray="5 5"' : ''}/>`,
    pijl: r => { const l = Math.hypot(r.dx, r.dy) || 1, u = r.dx / l, v = r.dy / l; return `<path d="M0 0L${f(r.dx)} ${f(r.dy)}M${f(r.dx - 9 * u + 6 * v)} ${f(r.dy - 9 * v - 6 * u)}L${f(r.dx)} ${f(r.dy)}L${f(r.dx - 9 * u - 6 * v)} ${f(r.dy - 9 * v + 6 * u)}" fill="none" stroke="${r.k || '#8a5a00'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; },
    mens: r => `<circle cy="-24" r="7" fill="${kl(r.k)}" stroke="${INKT}" stroke-width="1.5"/><path d="M-8 0v-9q0 -7 8 -7t8 7v9z" fill="${kl(r.k)}" stroke="${INKT}" stroke-width="1.5"/>`
  };
  function maak({ naam, hoog = 220, duur, scenes, soorten: eigen = {}, achter = '' }) {
    const FASEN = scenes.length, S = { ...soorten, ...eigen };
    const fase = t => Math.min(FASEN - 1, Math.floor(klem(t) * (FASEN - 1) + .5));
    const ding = d => ({ s: d[0], x: d[1], y: d[2], o: 1, ...(d[3] || {}) });
    /* Alle dingen op tijdstip t, met hun plek en hun zichtbaarheid (o). */
    function toestand(t) {
      const i = fase(t), u = i ? glad((klem(t) * (FASEN - 1) - i + .5) / .44) : 1, nu = scenes[i].items, was = i ? scenes[i - 1].items : nu, uit = [];
      for (const id of Object.keys(was)) if (!(id in nu)) { const d = ding(was[id]); d.o *= 1 - u; if (d.o > .02) uit.push({ id, ...d }); }
      for (const id of Object.keys(nu)) {
        const n = ding(nu[id]); if (!(id in was)) { n.o *= u; uit.push({ id, ...n }); continue; }
        const w = ding(was[id]), m = { ...n };
        for (const k of Object.keys(n)) if (typeof n[k] === 'number' && typeof w[k] === 'number') m[k] = w[k] + (n[k] - w[k]) * u;
        if (n.boog) m.y -= n.boog * 4 * u * (1 - u);
        uit.push({ id, ...m });
      }
      return { fase: i, u, dingen: uit };
    }
    const teksten = () => scenes.map(s => s.tekst);
    /* Trillen: een vaste wiebel om de eigen plek. Dingen zonder `tril` staan precies waar de scène ze zet. */
    const plek = (d, n) => { if (!d.tril) return [d.x, d.y]; const h = [...String(d.ritme || d.id)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 97, w = n * 38 * (d.snel || 1); return [d.x + d.tril * Math.sin(w + h), d.y + d.tril * .8 * Math.cos(w * .83 + h * 1.7)]; };
    function beeld(t) {
      const T = toestand(t), n = klem(t) * (FASEN - 1);
      return { svg: `<svg viewBox="0 0 360 ${hoog}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${achter}${T.dingen.map(d => `<g data-id="${d.id}" data-soort="${d.s}" opacity="${d.o.toFixed(2)}" transform="translate(${plek(d, n).map(f).join(' ')})">${S[d.s](d, n)}</g>`).join('')}</svg>`, tekst: scenes[T.fase].tekst };
    }
    return { naam, FASEN, duur: duur || FASEN * 5500, scenes, teksten, toestand, beeld };
  }
  function zet(sleutel, A) { if (globalThis.UitlegHulp) globalThis.UitlegHulp.animaties[sleutel] = { duur: A.duur, fasen: A.FASEN, naam: A.naam, teken: A.beeld }; return A; }
  /* Twee stapels die even hoog moeten worden: links blokken van a, rechts van b. Er komt steeds een blok bij op de laagste stapel. */
  function torens({ a, b, links, rechts, blokA, blokB, zin, slot, naam }) {
    const E = 13, V = 196, stand = [[1, 1]];
    while (stand.at(-1)[0] * a !== stand.at(-1)[1] * b) { const [x, y] = stand.at(-1); stand.push(x * a < y * b ? [x + 1, y] : [x, y + 1]); }
    const scenes = stand.map(([x, y], n) => {
      const items = { grond: ['lijn', 60, V, { dx: 240, dy: 0, d: 3 }], nl: ['tekst', 120, V + 22, { t: links }], nr: ['tekst', 240, V + 22, { t: rechts }] };
      for (let i = 0; i < x; i++) items['a' + i] = ['blok', 120, V - (i + .5) * a * E, { b: 74, h: a * E - 1, k: 1, t: blokA }];
      for (let i = 0; i < y; i++) items['b' + i] = ['blok', 240, V - (i + .5) * b * E, { b: 74, h: b * E - 1, k: 2, t: blokB }];
      items.ta = ['tekst', 120, V - x * a * E - 8, { t: String(x * a), m: 18 }]; items.tb = ['tekst', 240, V - y * b * E - 8, { t: String(y * b), m: 18 }];
      return { tekst: n === stand.length - 1 ? slot(x, y, x * a) : zin(x * a, y * b, n), items };
    });
    return Object.assign(maak({ naam, hoog: 226, scenes }), { stand });
  }
  globalThis.UitlegBeeld = { maak, zet, torens, KLEUR, INKT };
})();
