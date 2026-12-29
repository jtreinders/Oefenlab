/* Havo-niveau van Kracht, beweging en energie: gewicht en normaalkracht (lift met weegschaal) en optrekken met weerstand.
   Syllabus natuurkunde havo, subdomein C1: wetten van Newton, zwaartekracht, normaalkracht en gewicht. g = 9,81 m/s². */
export const G_HAVO = 9.81;
/* Positief = omhoog. De weegschaal geeft de normaalkracht: F_n = m · (g + a). */
export const normaalkracht = (m, a, g = G_HAVO) => Math.max(0, m * (g + a));

export function maakHavo({G, N, kies, num, mc, mcVraag, pijl, krachtenschaal, grafiek, KL, INK, VASTE_PIJL, schuif, keuze, zetBeeld, speel, $}) {
  const f1 = x => x.toFixed(1), sub = (a, b) => `${a}<tspan baseline-shift="sub" style="font-size:9px">${b}</tspan>`;
  const lift = {
    naam: 'Weegschaal in een lift',
    init(D, o) {
      const m = o.m ?? 70, a = o.a ?? 2, T = o.T ?? 3;
      D.p = {m, a, T, v0: o.v0 ?? 0, Fz: m * G_HAVO, Fn: normaalkracht(m, a)};
      D.t = 0; D.st = {v: D.p.v0, y: 0}; D.hist = [[0, D.p.v0]];
    },
    stap(D, dt) { const P = D.p; D.t = Math.min(P.T, D.t + dt); D.st = {v: P.v0 + P.a * D.t, y: P.v0 * D.t + .5 * P.a * D.t ** 2}; if (D.t - D.hist.at(-1)[0] >= .05 || D.t >= P.T) D.hist.push([D.t, D.st.v]); },
    klaar: D => D.t >= D.p.T - 1e-9,
    teken(D) {
      const P = D.p, vb = D.verberg || {}, g_ = (n, t) => vb[n] ? '?' : t, np = .1, x = 400, vloer = 262, pxm = 34;
      let w = `<rect x="0" y="0" width="800" height="340" fill="#eef4fa"/><rect x="270" y="0" width="260" height="340" fill="#d5dce6"/>`;
      // verdiepingen van 3 m schuiven langs: zo zie je de lift bewegen
      const d = 3 * pxm, s = ((D.st.y * pxm) % d + d) % d;
      for (let k = -1; k < 5; k++) { const y = k * d + s; w += `<rect x="225" y="${f1(y)}" width="45" height="9" fill="#8a95a5"/><rect x="530" y="${f1(y)}" width="45" height="9" fill="#8a95a5"/>`; }
      w += `<line x1="${x}" y1="0" x2="${x}" y2="40" stroke="${INK}" stroke-width="4"${P.a <= -G_HAVO + .01 ? ' stroke-dasharray="6 9"' : ''}/><rect x="290" y="40" width="220" height="${vloer - 28}" rx="6" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
      // weegschaal met de aanwijzing in newton
      w += `<rect x="350" y="${vloer - 12}" width="100" height="18" rx="4" fill="#475569" stroke="${INK}" stroke-width="2"/>`;
      // persoon
      w += `<g transform="translate(${x} ${vloer - 12})" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M-15 0 L-12 -58 H12 L15 0 H4 L0 -44 L-4 0 Z" fill="#1d4fd8"/><rect x="-17" y="-114" width="34" height="60" rx="9" fill="#c2410c"/><path d="M-17 -106 L-26 -62 M17 -106 L26 -62" stroke="#e8b48c" stroke-width="8" stroke-linecap="round"/><circle cy="-131" r="15" fill="#e8b48c"/></g>`;
      w += pijl(x - 3, vloer - 85, 0, vb.Fz ? VASTE_PIJL : P.Fz * np, KL.zw, `${sub('F', 'z')} = ${g_('Fz', N(P.Fz))}`, {anker: 'end', tx: 280, ty: vloer - 30});
      if (vb.Fn || P.Fn > 1) w += pijl(x + 3, vloer - 13, 0, vb.Fn ? -VASTE_PIJL : -P.Fn * np, KL.aandrijf, `${sub('F', 'n')} = ${g_('Fn', N(P.Fn))}`, {anker: 'start', tx: 520, ty: vloer - 60});
      if (!vb.Fz && !vb.Fn) w += krachtenschaal(640, 42, np);
      w += `<text x="20" y="26" class="scenetxt" style="font-weight:700">persoon van ${G(P.m)} kg</text><text x="20" y="48" class="scenetxt">a = ${vb.a ? '?' : `${G(P.a)} m/s²`}</text>`;
      w += `<text x="590" y="${vloer - 2}" class="scenetxt" style="font-weight:700">weegschaal: ${g_('Fn', N(P.Fn))}</text><path d="M584 ${vloer - 6} H456" stroke="${INK}" stroke-dasharray="4 4" fill="none"/>`;
      if (!vb.a) w += `<text x="590" y="110" class="scenetxt">${vb.net ? '' : Math.abs(P.a) < .01 ? 'F<tspan baseline-shift="sub" style="font-size:9px">net</tspan> = 0 N' : P.a > 0 ? 'nettokracht omhoog' : 'nettokracht omlaag'}</text>`;
      return w;
    },
    uitlees(D) { const P = D.p, vb = D.verberg || {}; return [['snelheid', vb.v || vb.a ? '?' : `${G(D.st.v, 1)} m/s`], ['zwaartekracht', vb.Fz ? '?' : N(P.Fz)], ['normaalkracht', vb.Fn ? '?' : N(P.Fn)], ['nettokracht', vb.net || vb.Fz || vb.Fn ? '?' : N(P.Fn - P.Fz)]]; },
    grafiek(D) { if (D.verberg?.v || D.verberg?.a) return grafiek({leeg: 'De grafiek verschijnt na je antwoord.'}); grafiek({xnaam: 't (s)', ynaam: 'v (m/s)', xmax: D.p.T, ymax: Math.max(5, Math.abs(D.p.v0 + D.p.a * D.p.T)) * 1.15, series: [{naam: 'grootte van de snelheid', kl: '#c2410c', pts: D.hist.map(([t, v]) => [t, Math.abs(v)])}]}); },
  };
  const SOORT = [[0, 'constante snelheid omhoog'], [2, 'versnelt omhoog'], [-2, 'versnelt omlaag'], [-9.81, 'valt vrij (alleen een denkproef)']];
  const vrij = {
    uitleg: 'Een persoon staat in een lift op een weegschaal. De weegschaal geeft de normaalkracht aan. Kies hoe de lift beweegt en vergelijk de twee krachten.',
    html: o => schuif('lm', 'Massa van de persoon', 40, 100, 5, o.m ?? 70, `${G(o.m ?? 70, 0)} kg`) + keuze('la', 'De lift', SOORT, o.a ?? 2) + '<div class="knoppen"><button type="button" class="btn" id="vgo">▶ Start</button></div>',
    bind(o) {
      $('#lm').oninput = e => { o.m = Number(e.target.value); $('#olm').textContent = G(o.m, 0) + ' kg'; zetBeeld('lift', o); };
      $('#la').onchange = e => { o.a = Number(e.target.value); o.v0 = o.a ? 0 : 2; o.T = o.a < -5 ? 1.5 : 3; zetBeeld('lift', o); };
      $('#vgo').onclick = () => { zetBeeld('lift', o); speel(true); };
    },
  };
  function opgave() {
    const vorm = kies(['stil', 'op', 'neer', 'schaal', 'optrek', 'optrek', 'begrip']), m = kies([50, 60, 70, 80]), Fz = m * G_HAVO;
    const beeld = (o, verberg) => ({deel: 'lift', o: {m, ...o, verberg}});
    const stFz = num('F_z in N', Fz, 'N', 'F_z = m · g, met g = 9,81 m/s².', `F_z = ${m} × 9,81 = ${G(Fz, 0)} N.`, 1);
    if (vorm === 'stil') return {ask: `Iemand van ${m} kg staat in een lift op een weegschaal. De lift gaat met constante snelheid omhoog.`, big: 'Hoe groot is de normaalkracht?', t: `F_n = F_z = ${G(Fz, 0)} N`, beeld: beeld({a: 0, v0: 2}, {Fz: 1, Fn: 1, net: 1}),
      stappen: [stFz, num('F_n in N', Fz, 'N', 'Constante snelheid: de nettokracht is 0 N (eerste wet van Newton).', `F_n is even groot als F_z: ${G(Fz, 0)} N.`, 1)]};
    if (vorm === 'op' || vorm === 'neer') { const op = vorm === 'op', a = kies([1, 1.5, 2]), Fn = m * a, F = normaalkracht(m, op ? a : -a);
      return {ask: `Iemand van ${m} kg staat in een lift op een weegschaal. De lift versnelt ${op ? 'omhoog' : 'omlaag'} met ${G(a)} m/s².`, big: 'Hoe groot is de normaalkracht?', t: `F_n = ${G(Fz, 0)} ${op ? '+' : '−'} ${G(Fn, 0)} = ${G(F, 0)} N`, beeld: beeld({a: op ? a : -a}, {Fz: 1, Fn: 1, net: 1}),
        stappen: [stFz, num('F_net in N', Fn, 'N', 'Tweede wet van Newton: F_net = m · a.', `F_net = ${m} × ${G(a)} = ${G(Fn, 0)} N, ${op ? 'omhoog' : 'omlaag'}.`, .5),
          num('F_n in N', F, 'N', op ? 'De nettokracht wijst omhoog. F_n is dus groter dan F_z.' : 'De nettokracht wijst omlaag. F_n is dus kleiner dan F_z.', `F_n = ${G(Fz, 0)} ${op ? '+' : '−'} ${G(Fn, 0)} = ${G(F, 0)} N.`, 1)]}; }
    if (vorm === 'schaal') { const a = kies([1.2, 1.6, 1.8]), F = Math.round(normaalkracht(m, a)), Fn = F - Fz;
      return {ask: `Iemand van ${m} kg staat in een lift op een weegschaal. Bij het vertrek geeft de weegschaal ${G(F, 0)} N aan.`, big: 'Bereken de versnelling van de lift.', t: `a = ${G(Fn, 0)} / ${m} = ${G(Fn / m, 1)} m/s²`, beeld: beeld({a: Fn / m}, {Fz: 1, a: 1, net: 1}),
        stappen: [stFz, num('F_net in N', Fn, 'N', 'Trek de zwaartekracht van de normaalkracht af.', `${G(F, 0)} − ${G(Fz, 0)} = ${G(Fn, 0)} N, omhoog.`, 1), num('a in m/s²', Fn / m, 'm/s²', 'a = F_net : m.', `a = ${G(Fn, 0)} / ${m} = ${G(Fn / m, 1)} m/s².`, .05)]}; }
    if (vorm === 'optrek') { const M_ = kies([900, 1000, 1200]), v = kies([12, 15, 18, 24]), t = kies([4, 5, 6, 8]), Fw = kies([300, 400, 500]), a = v / t, Fn = M_ * a, Fa = Fn + Fw;
      return {ask: `Een auto van ${G(M_, 0)} kg trekt op vanuit stilstand. Na ${t} s is de snelheid ${v} m/s. De luchtwrijving en rolwrijving samen zijn gemiddeld ${Fw} N.`, big: 'Bereken de gemiddelde aandrijfkracht.', t: `F_a = ${G(Fn, 0)} + ${Fw} = ${G(Fa, 0)} N`, beeld: {deel: 'rit', o: {vt: 'auto', v: v / 2, vast: {Fa, Fl: Fw - 150, Fr: 150}, verberg: {net: 1, Fa: 1}}},
        stappen: [num('a in m/s²', a, 'm/s²', 'a = Δv / Δt.', `a = ${v} / ${t} = ${G(a)} m/s².`, .02), num('F_net in N', Fn, 'N', 'F_net = m · a.', `F_net = ${G(M_, 0)} × ${G(a)} = ${G(Fn, 0)} N.`, Fn * .01),
          num('F_a in N', Fa, 'N', 'De aandrijfkracht levert de nettokracht én overwint de wrijving.', `F_a = ${G(Fn, 0)} + ${Fw} = ${G(Fa, 0)} N.`, Fa * .01)]}; }
    return mcVraag(kies([
      ['Een lift valt vrij. Je staat op een weegschaal in de lift. Wat geeft de weegschaal aan?', ['0 N, want je drukt niet op de weegschaal', 'evenveel als in stilstand', 'meer dan in stilstand'], 0, 'De weegschaal valt even snel als jij.', 'Je bent gewichtloos: de normaalkracht is 0 N. De zwaartekracht werkt nog wel, want je versnelt met 9,81 m/s².'],
      ['Wat is het gewicht van een persoon?', ['de kracht van de persoon op de vloer', 'de kracht van de aarde op de persoon', 'de massa van de persoon in kg'], 0, 'Gewicht is een kracht op iets waar je op steunt of aan hangt.', 'Gewicht is de kracht waarmee je op de vloer drukt of aan een touw trekt. De kracht van de aarde op jou is de zwaartekracht.'],
      ['Welke kracht vormt een actie-reactiepaar met jouw gewicht?', ['de normaalkracht van de vloer op jou', 'de zwaartekracht op jou', 'de luchtwrijving'], 0, 'Jij duwt op de vloer. Wat doet de vloer?', 'Jij duwt op de vloer (gewicht) en de vloer duwt even hard terug op jou (normaalkracht). Ze werken op verschillende voorwerpen.'],
    ]), {deel: 'lift', o: {m, a: 0, v0: 0, verberg: {Fn: 1, net: 1}}});
  }
  return {lift, vrij, opgave};
}
