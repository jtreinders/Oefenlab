// De vaste doorsnede van versie 1.0: zee – kust – berg – binnenland.
// Afstanden in km langs de doorsnede (0 = links, open zee), hoogtes in m.
// Alleen de berghoogte is instelbaar (besluit: vast landschap in versie 1.0).

export const DOORSNEDE = Object.freeze({
  lengte: 50,        // km
  kust: 12,          // km: links zee, rechts land
  bergkam: 26,       // km: hoogste punt
  breedte: 6.6,      // km: breedte van de berg (gausskromme)
  berghoogteMin: 0,
  berghoogteMax: 3000
});

export function begrensBerghoogte(h) {
  return Math.min(DOORSNEDE.berghoogteMax, Math.max(DOORSNEDE.berghoogteMin, Number(h) || 0));
}

// De berg is een gausskromme die zo is verschoven dat hij precies bij de kust op 0 m begint
// (geen klif) en aan de andere kant even ver van de kam weer op 0 m uitkomt.
const randU = (DOORSNEDE.kust - DOORSNEDE.bergkam) / DOORSNEDE.breedte;
const rand = Math.exp(-randU * randU);

/** Terreinhoogte (m) op afstand x (km). Boven zee 0 m. */
export function terreinhoogte(x, berghoogte) {
  if (x <= DOORSNEDE.kust) return 0;
  const u = (x - DOORSNEDE.bergkam) / DOORSNEDE.breedte;
  const vorm = (Math.exp(-u * u) - rand) / (1 - rand);
  return begrensBerghoogte(berghoogte) * Math.max(0, vorm);
}

/** In welke zone ligt x? 'zee' | 'loef' | 'lij' — gezien vanuit de windrichting. */
export function zone(x, wind = 'aanlandig') {
  if (x < DOORSNEDE.kust) return 'zee';
  const voorDeKam = x < DOORSNEDE.bergkam;
  return (wind === 'aanlandig') === voorDeKam ? 'loef' : 'lij';
}

/** Terreinprofiel als lijst punten, voor het tekenen. */
export function profiel(berghoogte, stapKm = 0.25) {
  const punten = [];
  for (let x = 0; x <= DOORSNEDE.lengte + 1e-9; x += stapKm) {
    punten.push({x: +x.toFixed(4), h: terreinhoogte(x, berghoogte)});
  }
  return punten;
}
