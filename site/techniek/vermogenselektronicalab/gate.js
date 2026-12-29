// Fixed-charge, hard-switched inductive load. The freewheel diode clamps
// the drain during current commutation; recovery and parasitics are omitted.
export function gateProef({voltage, current, gateR, frequency, cooling, losses}) {
  const drive = 10;
  const plateau = 5;
  const onR = 0.035;
  const rise = gateR * 8e-9 / (drive - plateau);
  const miller = gateR * 20e-9 / (drive - plateau);
  const enhance = gateR * 12e-9 / (drive - plateau);
  const sections = [
    ['charge', rise, 0, plateau, 0, current, voltage, voltage, 0, 8],
    ['miller', miller, plateau, plateau, current, current, voltage, current * onR, 8, 28],
    ['enhance', enhance, plateau, drive, current, current, current * onR, current * onR, 28, 40],
    ['on', rise + miller + enhance, drive, drive, current, current, current * onR, current * onR, 40, 40],
    ['release', enhance, drive, plateau, current, current, current * onR, current * onR, 40, 28],
    ['millerOff', miller, plateau, plateau, current, current, current * onR, voltage, 28, 8],
    ['off', rise, plateau, 0, current, 0, voltage, voltage, 8, 0]
  ];
  const conduction = losses === 'ideal' ? 0 : 0.5 * current ** 2 * onR;
  const switching = losses === 'ideal' ? 0 : frequency * (voltage * current * rise + (voltage - current * onR) * current * miller);
  const output = 0.5 * (voltage - (losses === 'ideal' ? 0 : current * onR)) * current;
  const rCase = 3;
  const rSink = cooling === 'sink' ? 6 : 45;
  const temperature = 25 + (conduction + switching) * (rCase + rSink);
  let start = 0;
  const frames = sections.flatMap(([phase, duration, ug0, ug1, i0, i1, ud0, ud1, q0, q1]) => {
    const frames = Array.from({length: 80}, (_, index) => {
      const mix = (a,b) => a + (b - a) * index / 80;
      const gate = mix(ug0, ug1);
      const drain = mix(ud0, ud1);
      const amps = mix(i0, i1);
      const watts = losses === 'ideal' ? 0 : drain * amps;
      return {t: start + duration * index / 80, phase, gate, drain, current: amps, watts,
        charge: mix(q0,q1), temperature, sink: 25 + (conduction + switching) * rSink,
        rejected: conduction + switching};
    });
    start += duration;
    return frames;
  });
  return {frames, metrics: [40, switching, conduction, temperature,
    100 * output / (output + conduction + switching)], windows: {}};
}
