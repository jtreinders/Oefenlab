import test from 'node:test';
import assert from 'node:assert/strict';
import { balkModel, betonModel, brugModel, funderingModel, snede, vakwerkModel } from '../../../site/techniek/bouwtechnieklab/model.mjs';
import { modules } from '../../../site/techniek/bouwtechnieklab/lesstof.mjs';
import { opgaven } from '../../../site/techniek/bouwtechnieklab/oefenen.mjs';

const nabij = (actueel, verwacht, marge = 1e-8) =>
  assert.ok(Math.abs(actueel - verwacht) <= marge, `${actueel} ≠ ${verwacht} (marge ${marge})`);

test('twee steunen voldoen aan evenwicht en de puntlast geeft een sprong in V', () => {
  const s = snede(6, 40, 2, 5);
  nabij(s.A + s.B, 70);
  nabij(s.B * 6, 40 * 2 + 5 * 6 * 3);
  nabij(s.moment(0), 0);
  nabij(s.moment(6), 0);
  nabij(s.dwars(2, true) - s.dwars(2), 40);
});

test('Euler–Bernoulli geeft de midden- en einddoorbuiging van bekende balken', () => {
  const p = { ...modules.balk.start, q: 0 };
  const b = balkModel(p);
  nabij(b.w[40], p.P * 1e3 * (p.L * 1e3) ** 3 / (48 * 11000 * b.I), .004);
  nabij(b.w[80], 0);
  nabij(balkModel({ ...p, h: p.h * 2 }).w[40], b.w[40] / 8);
  const c = balkModel({ ...p, positie: 100, steun: 'vast' });
  nabij(c.MA, -p.P * p.L);
  nabij(c.B, 0);
  nabij(c.w[80], p.P * 1e3 * (p.L * 1e3) ** 3 / (3 * 11000 * c.I), .03);
});

test('ongescheurd beton verschaft juiste reacties en bereikt de trekgrens vóór drukbreuk', () => {
  const p = { P: 15, q: 0, staal: 0 };
  const voor = betonModel(p);
  nabij(voor.A, 7.5);
  nabij(voor.B, 7.5);
  nabij(voor.eersteScheur, .28 * .48 ** 2 / 6 * 2200);
  assert.equal(voor.scheurOnder, false);
  const na = betonModel({ ...p, P: 16 });
  assert.equal(na.scheurOnder, true);
  assert.match(na.grens, /ongewapend/);
});

test('in een gescheurde gewapende doorsnede houden betondruk en staaltrek elkaar in evenwicht', () => {
  const p = { P: 36, q: 0, staal: 1000 };
  const b = betonModel(p);
  assert.equal(b.scheurOnder, true);
  assert.equal(b.grens, '');
  nabij(b.onderWerkelijk, 0);
  nabij(-b.bovenWerkelijk * b.b * b.c / 2, p.staal * b.staalSpanning);
  assert.ok(betonModel({ ...p, staal: 1900 }).w[40] < b.w[40]);
  assert.ok(betonModel({ ...p, P: 400 }).grens);
});

test('centrische voorspanning, excentrische opbuiging en gemodelleerd krachtverlies', () => {
  const p = { P: 0, q: 0, staal: 0, voorspanning: 400, verlies: 20, excentriciteit: 0 };
  const b = betonModel(p);
  nabij(b.Pe, 320);
  nabij(b.rand(3).boven, -320000 / (280 * 480));
  nabij(b.rand(3).boven, b.rand(3).onder);
  nabij(b.w[40], 0);
  const excentrisch = betonModel({ ...p, excentriciteit: 100 });
  assert.ok(excentrisch.w[40] < 0);
  assert.ok(excentrisch.rand(3).onder < b.rand(3).onder);
  assert.ok(betonModel({ ...p, excentriciteit: 100, verlies: 40 }).w[40] > excentrisch.w[40]);
  assert.ok(betonModel({ ...p, voorspanning: 800, excentriciteit: 180 }).scheurBoven);
});

test('plaat en strook spreiden dezelfde last over verschillende oppervlakken', () => {
  const p = { ...modules.fundering.start, breedte: 2, P: 160 };
  const strook = funderingModel(p);
  nabij(strook.contactDruk, 80);
  const plaat = funderingModel({ ...p, type: 'plaat' });
  nabij(plaat.contactDruk, 40);
  nabij(plaat.zetting, strook.zetting / 2);
  assert.ok(plaat.profiel[12] < strook.profiel[12]);
  assert.ok(funderingModel({ ...p, P: 1000 }).benutting > 1);
});

test('paalmodel verdeelt de kracht over mantel en punt en bereikt op 6 m de draaglaag', () => {
  const p = { ...modules.fundering.start, type: 'paal', P: 360 };
  const kort = funderingModel({ ...p, diepte: 5.75 });
  const lang = funderingModel({ ...p, diepte: 6 });
  nabij(lang.perPaal, 120);
  nabij(lang.punt + lang.mantel, lang.perPaal);
  nabij(lang.profiel[18], lang.punt);
  assert.ok(lang.vasteLaag && !kort.vasteLaag);
  assert.ok(lang.zetting < kort.zetting);
  assert.ok(lang.punt > kort.punt);
  nabij(funderingModel({ ...p, P: lang.grensLast, diepte: 6 }).benutting, 1);
});

test('Constructielab-oplosser maakt onderscheid tussen een mechanisme en een stabiel vakwerk', () => {
  const p = { P: 300, positie: 50, schoren: '\\\\//', profiel: 190 };
  const v = vakwerkModel(p);
  assert.ok(v.stabiel);
  assert.ok(v.staven[2].N > 0);
  assert.ok(v.staven[6].N < 0);
  nabij(v.mm[9], v.mm[5]);
  const dubbel = vakwerkModel({ ...p, P: 600 });
  nabij(dubbel.staven[2].N, v.staven[2].N * 2);
  const slap = vakwerkModel({ ...p, schoren: '----' });
  assert.equal(slap.stabiel, false);
  assert.ok(slap.mode.some(Math.abs));
  const slank = vakwerkModel({ ...p, profiel: 80 });
  const I = (80 ** 4 - 64 ** 4) / 12;
  nabij(slank.staven[0].knik, Math.PI ** 2 * 210000 * I / 4000 ** 2 / 1000);
  assert.ok(slank.bezwijkt);
});

test('alle brugtypen bewaren verticaal evenwicht en volgen hun eigen krachtenpad', () => {
  const p = { P: 230, positie: 25, hoogte: 5 };
  for (const type of ['ligger', 'boog', 'vakwerk', 'hang']) {
    const b = brugModel({ ...p, type });
    nabij(b.A + b.B, 14 * 24 + 230);
    assert.ok(b.A > b.B);
    assert.ok(Number.isFinite(b.ratio));
  }
  const onverkeerd = brugModel({ ...p, type: 'boog', P: 0 });
  nabij(onverkeerd.maxMoment, 0);
  const boog = brugModel({ ...p, type: 'boog' });
  nabij(boog.M[24], 0);
  assert.ok(boog.maxMoment > 0 && boog.N.every(n => n < 0));
  const hang = brugModel({ ...p, type: 'hang' });
  nabij(hang.kabellengte, hang.referentielengte, 1e-8);
  assert.ok(hang.N.every(n => n > 0) && hang.maxT > hang.H);
  assert.ok(brugModel({ ...p, type: 'hang', hoogte: 2 }).H > hang.H);
  const opToren = brugModel({ ...p, type: 'hang', P: 500, positie: 0 });
  const leeg = brugModel({ ...p, type: 'hang', P: 0, positie: 0 });
  nabij(opToren.maxT, leeg.maxT, 1e-6);
});

const makers = {
  beton: betonModel, voorspanning: p => betonModel({ staal: 0, ...p }), fundering: funderingModel, balk: balkModel,
  vakwerk: p => vakwerkModel({ ...p, schoren: [p.v1, p.v2, p.v3, p.v4].join('') }), brug: brugModel,
};
const opties = { v1: ['/', '-', 'X', '\\'], v2: ['/', '-', 'X', '\\'], v3: ['/', '-', 'X', '\\'], v4: ['/', '-', 'X', '\\'] };
for (const [id, module] of Object.entries(modules)) {
  test(`${module.titel}: elke praktische opdracht heeft een oplossing via de zichtbare regelaars`, () => {
    assert.equal(opgaven[id].length, 6);
    for (const vraag of opgaven[id].filter(v => v.regel)) {
      const start = { ...module.start, ...vraag.instellingen };
      const sleutel = vraag.regel[0];
      const veld = module.velden[sleutel];
      const kandidaten = opties[sleutel] || (veld.opties ? Object.keys(veld.opties)
        : Array.from({ length: Math.floor((veld.max - veld.min) / veld.stap) + 1 }, (_, i) => veld.min + i * veld.stap));
      assert.ok(kandidaten.some(v => {
        const p = { ...start, [sleutel]: v };
        return vraag.toets('', p, makers[id](p));
      }), vraag.vraag);
    }
  });
}
