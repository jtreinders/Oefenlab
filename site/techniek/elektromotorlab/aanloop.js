import {dsKoppel, dsStroom, nSync} from './model.js';

export const klemmen = ['U1', 'V1', 'W1', 'U2', 'V2', 'W2'];

export function aanloop({keuze, stertijd, last}) {
  const dt = 0.005;
  const veld = nSync(50, 2);
  let speed = 0;
  let angle = 0;
  const frames = Array.from({length: 1601}, (_, index) => {
    const t = index * dt;
    const contact = (begin, end) => Math.max(0, Math.min(1, (t - begin) / 0.06, (end + 0.06 - t) / 0.06));
    const relayCoil = t >= 0.29 && t < 6.94;
    const relayTravel = contact(0.29, 6.94);
    const stuur = relayTravel >= 0.95;
    const direct = keuze === 'direct';
    const spoelen = [stuur, stuur && !direct && t < stertijd, stuur && (direct || t >= stertijd + 0.18)];
    const ankers = [contact(0.35, 7), direct ? 0 : contact(0.35, stertijd),
      contact(direct ? 0.35 : stertijd + 0.18, 7)];
    const gesloten = ankers.map(a => a >= 0.95);
    const ster = gesloten[0] && gesloten[1];
    const driehoek = gesloten[0] && gesloten[2];
    const u = ster ? 1 / Math.sqrt(3) : driehoek ? 1 : 0;
    const slip = 1 - speed / veld;
    const torque = dsKoppel(slip, 3, u);
    // Dezelfde wikkelimpedantie bij een gegeven slip. In driehoek telt
    // de factor √3 tussen wikkelstroom en lijnstroom ook mee.
    const current = dsStroom(slip, 1) * u * (driehoek ? Math.sqrt(3) : 1);
    const phase = ster ? 'star' : driehoek ? 'delta' : stuur ? 'open' : 'off';
    const frame = {t, phase, speed, angle, slip, torque, current, windingVoltage:400 * u, spoelen, ankers, gesloten, relayCoil, relayTravel, stuur};
    const acceleration = (torque - last - 0.03) / 0.004;
    speed = Math.max(0, speed + acceleration * 60 / (2 * Math.PI) * dt);
    angle += speed * 2 * Math.PI / 60 * dt;
    return frame;
  });
  const first = frames.find(f => f.current > 0);
  return {frames, metrics: [first.current, first.torque, Math.max(...frames.map(f => f.speed)),
    Math.max(...frames.map(f => f.current))], windows: {}};
}
