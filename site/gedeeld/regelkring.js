/* =====================================================================
   regelkring.js – gedeeld beeld van een regelkring (akkoord JT 23-12-2026).
   ES-module zonder eigen toestand. g = tekengereedschap uit biologie/labschil.js.

   regelkring(g, {
     waarde:'glucose in het bloed', eenheid:'mmol/L', norm:'5', richting: 1 | -1 | 0,   te hoog, te laag, normaal
     receptor:'…', centrum:'…', signaal:'…', effector:'…', gevolg:'…',
     stuk: null | 'receptor' | 'centrum' | 'signaal' | 'effector',   deze schakel werkt niet
     verberg: ['centrum', …],   toont een vraagteken
     positief: true             plus: de afwijking wordt groter
     venster: {waarde: (x, y, w, h) => …, …}   tekent in het blok wat daar gebeurt (biologie/processen.js)
     signaalbeeld: (x, y) => …  tekent één hormoon in het bloedvat tussen centrum en effector
     zenuw: true                signaal via een zenuw in plaats van bloed: axon met impulsen
     tik: true                  toont een loep: dit blok kun je openen
   })
   blokBij(x, y) geeft het blok op die plek (in het vlak van VLAK).
   ===================================================================== */
export const VLAK = [460, 424], TEGEL = [198, 156];
export const PLAATS = { waarde: [2, 22], receptor: [260, 22], centrum: [260, 246], effector: [2, 246] };
export const blokBij = (x, y) => Object.keys(PLAATS).find(k => x >= PLAATS[k][0] && x <= PLAATS[k][0] + TEGEL[0] && y >= PLAATS[k][1] && y <= PLAATS[k][1] + TEGEL[1]);
export function loep(g, x, y) { g.bol(x, y, 11, '#fff', g.K.vak, 2); g.bol(x - 1.5, y - 1.5, 4.5, '#fff', g.K.vak, 2); g.lijn([[x + 2, y + 2], [x + 6, y + 6]], g.K.vak, 2.5); }
export function kruis(g, x, y, r = 12) { g.lijn([[x - r, y - r], [x + r, y + r]], g.K.rood, 5); g.lijn([[x + r, y - r], [x - r, y + r]], g.K.rood, 5); }
export function regelkring(g, o) {
  g.kader(...VLAK, () => {
    const K = g.K, kl = o.positief ? K.oranje : K.vak, [w, h] = TEGEL, vh = 98, orde = ['waarde', 'receptor', 'centrum', 'signaal', 'effector'], stuk = o.stuk ? orde.indexOf(o.stuk) : 99, weg = id => !!o.verberg?.includes(id);
    const kop = { waarde: 'waarde', receptor: 'receptor', centrum: 'regelcentrum', effector: 'effector' };
    const pijl = (p, dood) => { g.ctx.globalAlpha = dood ? .3 : 1; g.pijl(...p, dood ? K.soft : kl, 4); g.ctx.globalAlpha = 1; };
    pijl([204, 78, 256, 78]); pijl([359, 182, 359, 242], stuk <= 1); pijl([101, 242, 101, 182], stuk <= 4);
    // bloedvat tussen centrum en effector
    const y = 296, dood = stuk <= 3, c = g.ctx; c.save(); c.beginPath(); c.rect(200, y - 16, 60, 32); c.clip(); if (o.zenuw) { g.vak(190, y - 9, 80, 18, 0, '#f7d9a8', K.ink, 2); if (!dood && !weg('signaal')) for (let i = 0; i < 3; i++) g.bol(268 - ((g.t * 46 + i * 27) % 81), y, 6, '#f0b41e', K.ink, 1.2); } else g.vak(190, y - 14, 80, 28, 0, '#fdeae6', '#b9675d', 2.5); if (!dood && o.signaalbeeld && !weg('signaal')) for (let i = 0; i < 3; i++) { const x = 268 - ((g.t * 16 + i * 26) % 78); o.signaalbeeld(x, y - 3 + (i % 2) * 7); } c.restore(); pijl([248, y + 26, 210, y + 26], dood);
    if (o.signaal) g.tekst(weg('signaal') ? '?' : o.signaal, 230, 238, { uitlijn: 'center', grootte: 15, kleur: K.paars, achter: true, max: 110 }); if (o.stuk === 'signaal') kruis(g, 230, y);
    Object.entries(PLAATS).forEach(([id, [x, yy]]) => {
      const st = o.stuk === id; let t = weg(id) ? '?' : id === 'waarde' ? o.waarde : o[id]; const rand = st ? K.rood : id === 'waarde' ? '#c99a06' : K.vak; g.vak(x, yy, w, h, 12, st ? '#fbe5e4' : id === 'waarde' ? '#fff8e1' : '#fff', rand, 2.5);
      if (o.venster?.[id] && !weg(id)) { if (st) c.globalAlpha = .3; o.venster[id](x + 5, yy + 5, w - 10, vh); c.globalAlpha = 1; if (o.tik) loep(g, x + w - 18, yy + 18); } else if (!weg(id)) { g.tekst(t, x + w / 2, yy + 66, { uitlijn: 'center', grootte: 19, max: w - 22 }); t = ''; } else g.tekst('?', x + w / 2, yy + 72, { uitlijn: 'center', grootte: 44, kleur: '#aab6c8' });
      g.tekst(kop[id], x + w / 2, yy + vh + 18, { uitlijn: 'center', grootte: 12, kleur: K.soft, vet: false }); g.tekst(t, x + w / 2, yy + vh + (t.length > 24 ? 33 : 38), { uitlijn: 'center', grootte: t.length > 24 ? 13.5 : 15, max: w - 14 }); if (st) kruis(g, x + w / 2, yy + 54, 22);
    });
    if (o.richting) g.tekst(o.richting > 0 ? '▲ te hoog' : '▼ te laag', 6, 15, { grootte: 15, kleur: K.rood });
    if (o.norm && !weg('norm')) g.tekst(`norm: ${o.norm} ${o.eenheid || ''}`, 370, 206, { grootte: 13, kleur: K.vak, max: 88 });
    if (!o.stuk) { g.tekst(o.positief ? '+' : '−', 84, 224, { uitlijn: 'center', grootte: 30, kleur: kl }); if (o.gevolg) g.tekst(o.gevolg, 112, 206, { grootte: 13.5, max: 110, kleur: kl }); }
  });
}
