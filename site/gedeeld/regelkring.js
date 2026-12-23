/* =====================================================================
   regelkring.js – gedeeld beeld van een regelkring (akkoord JT 23-12-2026).
   ES-module zonder eigen toestand. g = tekengereedschap uit biologie/labschil.js.

   regelkring(g, {
     waarde:'glucose in het bloed', eenheid:'mmol/L', norm:'5', richting: 1 | -1 | 0,   te hoog, te laag, normaal
     receptor:'…', centrum:'…', signaal:'…', effector:'…', gevolg:'…',
     stuk: null | 'receptor' | 'centrum' | 'signaal' | 'effector',   deze schakel werkt niet
     verberg: ['centrum', …],   toont een vraagteken
     positief: true             pijl met plus: de afwijking wordt groter
   })
   ===================================================================== */
export const PLAATS = { waarde: [230, 40], receptor: [372, 130], centrum: [300, 262], effector: [92, 214] };
export function regelkring(g, o) {
  g.kader(460, 330, () => {
    const K = g.K, kl = o.positief ? K.oranje : K.vak, volg = ['waarde', 'receptor', 'centrum', 'effector', 'waarde'];
    const kop = { waarde: 'waarde', receptor: 'receptor', centrum: 'regelcentrum', effector: 'effector' }, br = 150, ho = 58;
    const rand = (a, b) => { const [x1, y1] = PLAATS[a], [x2, y2] = PLAATS[b], dx = x2 - x1, dy = y2 - y1, s = k => Math.min((br / 2 + 5) / Math.abs(dx || .01), (ho / 2 + 5) / Math.abs(dy || .01)); return [x1 + dx * s(), y1 + dy * s(), x2 - dx * s(), y2 - dy * s()]; };
    const orde = ['waarde', 'receptor', 'centrum', 'signaal', 'effector'], stukNa = o.stuk ? orde.indexOf(o.stuk) : 99;
    volg.slice(0, 4).forEach((a, i) => {
      const r = rand(a, volg[i + 1]), dood = (i === 0 && false) || (i === 1 && stukNa <= 1) || (i === 2 && stukNa <= 3) || (i === 3 && stukNa <= 4);
      g.ctx.globalAlpha = dood ? .3 : 1; g.pijl(...r, dood ? K.soft : kl, 3);
      if (!dood && o.richting !== 0) for (let j = 0; j < 2; j++) { const f = ((g.t * .55 + j * .5) % 1); g.bol(g.meng(r[0], r[2], f), g.meng(r[1], r[3], f), 5, '#f0b41e'); }
      g.ctx.globalAlpha = 1;
      if (i === 2 && o.signaal) { const mx = (r[0] + r[2]) / 2, my = (r[1] + r[3]) / 2 + 21; g.tekst(o.verberg?.includes('signaal') ? '?' : o.signaal, 174, 212, { grootte: 14, kleur: K.paars, achter: true }); if (o.stuk === 'signaal') { g.lijn([[mx - 9, my - 30], [mx + 9, my - 12]], K.rood, 4); g.lijn([[mx + 9, my - 30], [mx - 9, my - 12]], K.rood, 4); } }
    });
    g.tekst(o.positief ? '+' : '−', 146, 118, { uitlijn: 'center', grootte: 30, kleur: kl, achter: true });
    Object.entries(PLAATS).forEach(([id, [x, y]]) => {
      const st = o.stuk === id; g.vak(x - br / 2, y - ho / 2, br, ho, 10, st ? '#fbe5e4' : id === 'waarde' ? '#fff8e1' : '#fff', st ? K.rood : id === 'waarde' ? '#c99a06' : K.vak, 2.5);
      g.tekst(kop[id], x, y - 12, { uitlijn: 'center', grootte: 12, kleur: K.soft, vet: false });
      const t = o.verberg?.includes(id) ? '?' : id === 'waarde' ? o.waarde : o[id]; g.tekst(t, x, y + (t.length > 19 ? 3 : 9), { uitlijn: 'center', grootte: t.length > 19 ? 13 : 14, max: br - 10 });
      if (st) g.tekst('werkt niet', x, y + ho / 2 + 16, { uitlijn: 'center', grootte: 13, kleur: K.rood, achter: true });
    });
    if (o.richting) g.tekst(o.richting > 0 ? '▲ te hoog' : '▼ te laag', 314, 28, { grootte: 14, kleur: K.rood });
    if (o.norm && !o.verberg?.includes('norm')) g.tekst(`norm: ${o.norm} ${o.eenheid || ''}`, 300, 312, { uitlijn: 'center', grootte: 14, kleur: K.vak, achter: true });
    if (o.gevolg && !o.stuk) g.tekst(o.gevolg, 92, 268, { uitlijn: 'center', grootte: 13, max: 176, kleur: kl });
  });
}
