const omwenteling = 2 * Math.PI;
const omega = rpm => rpm * omwenteling / 60;
export const graden = rad => rad * 180 / Math.PI;
export const radialen = deg => deg * Math.PI / 180;

export function cardan(hoek, knik, rpm) {
  const cosKnik = Math.cos(radialen(knik));
  const sin = Math.sin(hoek);
  const cos = Math.cos(hoek);
  return {
    uit: Math.atan2(cosKnik * sin, cos),
    rpm: rpm * cosKnik / (cos * cos + cosKnik ** 2 * sin * sin)
  };
}

/** Ruimtelijke stand. A: arm in de ingaande vork, B: arm in de uitgaande vork, u: richting van de uitgaande as. */
export function kruisstand(hoek, knik) {
  const c = Math.cos(radialen(knik)), s = Math.sin(radialen(knik));
  const u = [c, s, 0], A = [0, Math.sin(hoek), -Math.cos(hoek)];
  // B staat haaks op A en op de uitgaande as.
  const B = [A[1]*u[2]-A[2]*u[1], A[2]*u[0]-A[0]*u[2], A[0]*u[1]-A[1]*u[0]];
  const lengte = Math.hypot(...B);
  return {A, B:B.map(x => x / lengte), u};
}

export function vierstang(hoek, {kruk, stang, schommel}) {
  const grond = 180;
  const a = {x:kruk * Math.cos(hoek), y:kruk * Math.sin(hoek)};
  const dx = grond - a.x, dy = -a.y, d = Math.hypot(dx, dy);
  if (d > stang + schommel || d < Math.abs(stang - schommel)) return {a, grond, dicht:false};
  const voet = (d * d + stang * stang - schommel * schommel) / (2 * d);
  const hoog = Math.sqrt(Math.max(0, stang * stang - voet * voet));
  const b = {x:a.x + (voet * dx + hoog * dy) / d, y:a.y + (voet * dy - hoog * dx) / d};
  return {a, b, grond, dicht:true, uit:graden(Math.atan2(-b.y, b.x - grond))};
}

/** Gemiddeld ingangskoppel dekt de last. Integreer het wisselkoppel naar kinetische energie. */
export function vliegwiel(hoek, {rpm, traagheid, puls, aandrijving}) {
  const hapering = aandrijving === 'Haperend' ? puls / 2 : 0;
  const startE = 0.5 * traagheid * omega(rpm) ** 2;
  const energie = startE + puls / 2 * Math.sin(2 * hoek) + hapering * Math.sin(hoek);
  return {energie, rpm: Math.sqrt(2 * energie / traagheid) * 60 / omwenteling};
}

/** Slipfase bij vast ingangstoerental en constante wrijvings- en lastkoppels. */
export function koppeling(tijd, {rpm, druk, last, voering, pedaal = 'Los'}) {
  const wIn = omega(rpm);
  const mu = voering === 'Met olie vervuild' ? 0.14 : 0.34;
  // Pedaal ingetrapt: de drukplaat drukt niet meer, dus er is geen wrijvingskoppel.
  const los = pedaal === 'Ingetrapt';
  const capaciteit = los ? 0 : 2 * mu * druk * 0.095;
  const versnelling = Math.max(0, (capaciteit - last) / 0.23);
  const sync = versnelling ? wIn / versnelling : Infinity;
  const slipTijd = Math.min(tijd, sync);
  const uit = versnelling * slipTijd;
  const slipHoek = wIn * slipTijd - versp(versnelling, slipTijd);
  const hoekUit = versp(versnelling, slipTijd) + uit * Math.max(0, tijd - slipTijd);
  return {los, capaciteit, uitRpm:uit * 60 / omwenteling, warmte:capaciteit * slipHoek,
    synchroon:tijd >= sync, hoekIn:wIn * tijd, hoekUit, slipVermogen:capaciteit * (wIn - uit)};
}
const versp = (versnelling, tijd) => 0.5 * versnelling * tijd * tijd;

export const BALLEN = 8, KOOI = 0.39;
export function lager(t, {rpm, kracht, olie, loopbaan}) {
  const rot = t * omega(rpm), kooi = rot * KOOI;
  const passage = BALLEN * kooi / omwenteling;
  const afstand = Math.abs(passage - Math.round(passage));
  const film = (olie / 32) ** 0.67 * (rpm / 900) ** 0.67 * (kracht / 1200) ** -0.07;
  const schade = loopbaan === 'Put in de buitenring';
  const impuls = schade ? Math.exp(-((afstand / 0.085) ** 2)) * 2.8 * (kracht / 1200) : 0;
  const signaal = 0.15 + 0.12 * Math.sin(rot) ** 2 + 0.7 * Math.max(0, 1 - film) + impuls;
  return {rot, kooi, film, signaal, passageHz:BALLEN * KOOI * rpm / 60};
}
