// Stuurt de klankmotor (Pink Trombone, motor/) aan met drie schuifjes: tong voor/achter, tong hoog/laag en lippen rond.
// De schuifjes volgen het klinkerschema (voor/achter, hoog/laag). Per klinker staat in klinkers.js de stand van de motor
// waarbij de formanten het dichtst bij een echte Nederlandse klinker liggen (bronnen/klankmaker/kalibreer.mjs).
// Tussen die klinkers in mengt deze code de standen, zodat je ook tussenklanken hoort.

// Plaats van elke klinker in het klinkerschema: voor (1) of achter (0), hoog (1) of laag (0), en rond of niet.
export const schema = {
  i: [1, 1, 0], y: [1, 1, 1], u: [0, 1, 1], ɪ: [0.8, 0.82, 0], e: [1, 0.67, 0], ø: [1, 0.67, 1], o: [0, 0.67, 1],
  ə: [0.5, 0.5, 0], ɛ: [1, 0.33, 0], ɔ: [0, 0.33, 1], a: [0.5, 0, 0], ɑ: [0, 0, 0]
};

// Zet de motor direct in een stand: tongIndex (12 = achter in de keel, 29 = voor bij de tanden),
// tongDiameter (2,05 = sterke vernauwing, 3,5 = bijna geen), lip (1,5 = open, kleiner = ronder) en neus open/dicht.
export function zetMotor(synth, { index, diameter, lip, neus }) {
  const vorm = synth.tractShaper, tract = synth.tract;
  vorm.tongueIndex = index;
  vorm.tongueDiameter = diameter;
  for (let i = 0; i < tract.n; i++) vorm.targetDiameter[i] = vorm.getRestDiameter(i);
  for (let i = tract.lipStart - 1; i < tract.n; i++) vorm.targetDiameter[i] = Math.min(vorm.targetDiameter[i], lip);
  vorm.velumTarget = neus ? vorm.velumOpenTarget : vorm.velumClosedTarget;
}

// Schuifjes → motorstand. De tong mengt de geijkte klinkers naar afstand in het schema: eerst apart voor de
// niet-ronde en de ronde klinkers, daarna naar de stand van het schuifje rond. Zo hoort bij elke plek één klank.
function meng(standen, voor, hoog, rondeSet) {
  let som = 0, index = 0, diameter = 0, lip = 0;
  for (const [k, [v, h, r]] of Object.entries(schema)) {
    const s = standen[k];
    if (!s || !!r !== rondeSet) continue;
    const d = Math.hypot(voor - v, hoog - h);
    if (d < 1e-3) return { index: s.index, diameter: s.diameter, lip: s.lip };
    const w = 1 / Math.pow(d, 3);
    som += w; index += w * s.index; diameter += w * s.diameter; lip += w * s.lip;
  }
  return { index: index / som, diameter: diameter / som, lip: lip / som };
}
export function motorStand(standen, { voor, hoog, rond, neus }) {
  const open = meng(standen, voor, hoog, false), ronde = meng(standen, voor, hoog, true);
  const mix = (a, b) => a + (b - a) * rond;
  return { index: mix(open.index, ronde.index), diameter: mix(open.diameter, ronde.diameter), lip: mix(1.5, ronde.lip), neus };
}

// Gecontroleerde A/B-proef: de tongstand komt in beide gevallen exact uit de ie.
// Alleen de lipopening wijzigt; dit is een vereenvoudiging, geen nieuwe kalibratie.
export function lipProefStand(rond = 0) {
  return { voor: 1, hoog: 1, rond: rond ? 1 : 0, neus: false };
}
export function lipProefMotor(standen, rond) {
  const basis = motorStand(standen, lipProefStand(0));
  const lip = motorStand(standen, lipProefStand(rond)).lip;
  return { ...basis, lip };
}
