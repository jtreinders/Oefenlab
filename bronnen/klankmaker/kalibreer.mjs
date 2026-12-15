// Zoekt per klinker de stand van tong en lippen waarbij de klankmotor de juiste formanten (F1, F2) maakt.
// Gebruik: node bronnen/klankmaker/kalibreer.mjs  → schrijft site/nederlands/taallabs/klankmaker/klinkers.js
// Doelwaarden: Nederlandse klinkers van mannelijke sprekers (Pols, Tromp & Plomp 1973; Van Nierop, Pols & Plomp 1973), afgerond.
import { writeFileSync } from 'node:fs';
import { Synthesizer } from '../../site/nederlands/taallabs/klankmaker/motor/Synthesizer.js';
import { zetMotor } from '../../site/nederlands/taallabs/klankmaker/stand.js';

// De lengte van de buis hangt af van de bemonsteringsfrequentie; rekenen op 44,1 kHz zoals in de browser.
const FS = 44100;
export function formanten(stand) {
  const s = new Synthesizer(FS);
  s.glottis.autoWobble = false; s.glottis.vibratoAmount = 0;
  zetMotor(s, stand);
  s.reset();
  // Laat de buis eerst naar de doelvorm bewegen, meet daarna.
  const opwarm = new Float32Array(FS * 0.2); s.synthesize(opwarm);
  const buf = new Float32Array(4096); s.synthesize(buf);
  // Halveer de bemonstering (11025 Hz) en schat met LPC de omhullende van het spectrum.
  const x = []; for (let i = 0; i + 3 < buf.length; i += 4) x.push((buf[i] + buf[i + 1] + buf[i + 2] + buf[i + 3]) / 4);
  const fs = FS / 4, n = x.length;
  for (let i = n - 1; i > 0; i--) x[i] -= 0.9 * x[i - 1];
  for (let i = 0; i < n; i++) x[i] *= 0.54 - 0.46 * Math.cos(2 * Math.PI * i / (n - 1));
  const p = 12, r = [];
  for (let k = 0; k <= p; k++) { let som = 0; for (let i = k; i < n; i++) som += x[i] * x[i - k]; r.push(som); }
  const a = new Array(p + 1).fill(0); a[0] = 1; let e = r[0];
  for (let i = 1; i <= p; i++) {
    let k = -r[i]; for (let j = 1; j < i; j++) k -= a[j] * r[i - j]; k /= e;
    const oud = a.slice(); for (let j = 1; j < i; j++) a[j] = oud[j] + k * oud[i - j]; a[i] = k; e *= 1 - k * k;
  }
  const env = [];
  for (let f = 0; f <= 4000; f += 5) {
    const w = 2 * Math.PI * f / fs; let re = 0, im = 0;
    for (let k = 0; k <= p; k++) { re += a[k] * Math.cos(k * w); im -= a[k] * Math.sin(k * w); }
    env.push([f, -Math.log(re * re + im * im)]);
  }
  const pieken = [];
  for (let i = 1; i < env.length - 1; i++) if (env[i][1] > env[i - 1][1] && env[i][1] >= env[i + 1][1] && env[i][0] > 180) pieken.push(env[i][0]);
  return pieken.slice(0, 2);
}

export const doelen = {
  i: [294, 2208], y: [305, 1730], u: [339, 810], e: [407, 2017], ø: [443, 1497], o: [432, 873],
  ɪ: [388, 2003], ə: [500, 1500], ɛ: [583, 1725], ɔ: [523, 903], a: [795, 1301], ɑ: [679, 1051]
};
// Afstand op een logaritmische schaal: een fout in F1 telt zwaarder dan in F2.
export const afstand = ([f1, f2], [d1, d2]) => Math.hypot(Math.log(f1 / d1) * 2, Math.log(f2 / d2));

if (import.meta.url === `file://${process.argv[1]}`) {
  const { schema, motorStand } = await import('../../site/nederlands/taallabs/klankmaker/stand.js');
  const uit = {};
  // 1. Per klinker de tongstand (en bij ronde klinkers ook de lipopening) met de beste formanten.
  for (const [k, doel] of Object.entries(doelen)) {
    let beste = null;
    const lippen = schema[k][2] ? [0.4, 0.55, 0.7, 0.85, 1.0] : [1.5];
    for (const lip of lippen) for (let index = 12; index <= 29; index += 0.5) for (let diameter = 2.05; diameter <= 3.5 + 1e-9; diameter += 0.05) {
      const f = formanten({ index, diameter, lip, neus: false });
      if (f.length < 2) continue;
      const d = afstand(f, doel);
      if (!beste || d < beste.d) beste = { d, index, diameter, lip, f };
    }
    uit[k] = { index: +beste.index.toFixed(2), diameter: +beste.diameter.toFixed(2), lip: beste.lip, f1: Math.round(beste.f[0]), f2: Math.round(beste.f[1]) };
    console.log(k, doel, '→', uit[k], 'afstand', beste.d.toFixed(2));
  }
  // 2. Controle: wat maakt de motor op de plek van elke klinker in het schema (ook de ronde)?
  for (const [k, doel] of Object.entries(doelen)) {
    const [voor, hoog, rond] = schema[k];
    const f = formanten(motorStand(uit, { voor, hoog, rond, neus: false }));
    console.log('schema', k, doel, '→', f, 'afstand', afstand(f, doel).toFixed(2));
  }
  writeFileSync(new URL('../../site/nederlands/taallabs/klankmaker/klinkers.js', import.meta.url),
    '// Gemaakt door bronnen/klankmaker/kalibreer.mjs: per klinker de stand van de klankmotor\n'
    + '// waarbij de formanten F1 en F2 het dichtst bij een Nederlandse mannenstem liggen.\n'
    + `export const standen = ${JSON.stringify(uit, null, 1)};\n`);
}
