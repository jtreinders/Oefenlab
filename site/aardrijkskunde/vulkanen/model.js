// Rekenmodel bij Vulkanen. Eenvoudige verbanden voor de les, geen voorspelling voor een echte vulkaan. Bronnen: zie Voor de docent.
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/* ---------- magma ---------- */
export const logVisc = si => 1.3 + (si - 47) * .26;           // 10-log van de stroperigheid in Pa·s; loopt met silica van ongeveer 20 tot ruim 10 miljoen
export const soortMagma = si => si < 53 ? 'basalt' : si < 63 ? 'andesiet' : si < 69 ? 'daciet' : 'ryoliet';
export function uitbarsting(si, gas) {                        // si = % silica, gas = % opgelost gas
  const v = logVisc(si), kracht = gas / 6 * klem((v - 1) / 5.5);
  const type = kracht >= .22 ? 'explosief' : v > 5 ? 'dom' : v > 3.4 ? 'dik' : kracht > .1 ? 'fontein' : 'rustig';
  return { v, kracht, type, explosief: type === 'explosief', helling: v < 3.4 ? 5 : v < 5 ? 25 : 32 };
}
export const LIJKT = [[1.9, 'koude honing'], [3, 'pindakaas'], [4.5, 'heel stijf deeg'], [6.2, 'stopverf'], [99, 'bijna vast pek']]; // alleen een indruk
export const lijktOp = v => LIJKT.find(([g]) => v < g)[1];
/* ---------- smelten in de mantel ---------- */
export const smeltT = (km, water = 0) => 1100 + 3.5 * km - 300 * water;    // smelttemperatuur in °C; water (0 tot 1) verlaagt hem
export const mantelT = km => 1350 + .4 * km;                              // temperatuur van opstijgend mantelgesteente
/* ---------- hotspot: afstand tot Kilauea en ouderdom (Clague en Dalrymple, 1987) ---------- */
export const HAWAII = [{ id: 'kilauea', naam: 'Kilauea (Hawaï)', km: 0, mln: 0 }, { id: 'molokai', naam: 'Oost-Molokai', km: 256, mln: 1.76 }, { id: 'koolau', naam: 'Koolau (Oahu)', km: 339, mln: 2.6 }, { id: 'kauai', naam: 'Kauai', km: 519, mln: 5.1 }, { id: 'necker', naam: 'Necker', km: 1058, mln: 10.3 }];
export const cmPerJaar = (km, mln) => km / mln / 10;          // 1 km per miljoen jaar = 0,1 cm per jaar
export const hoogte = oud => oud < 0 ? 0 : klem(oud / .7) * Math.exp(-Math.max(0, oud - .7) / 5.5); // groeit 0,7 miljoen jaar en slijt en zakt daarna weg
/* ---------- gevaren: snelheid in km per uur en bereik in km, ordes van grootte ---------- */
export const GEVAAR = {
  lava: { naam: 'Lavastroom', v: 3, bereik: 30, t: 'Je kunt meestal weglopen. Huizen, wegen en akkers verdwijnen wel onder het gesteente.' },
  pyro: { naam: 'Gloedwolk', v: 100, bereik: 15, t: 'Een pyroclastische stroom is honderden graden heet. Vluchten kan niet meer als hij onderweg is. Alleen op tijd evacueren helpt.' },
  lahar: { naam: 'Modderstroom (lahar)', v: 45, bereik: 80, t: 'Een lahar volgt de rivierdalen en komt ver. Klim meteen naar hoger gelegen grond, weg van de rivier.' },
  as: { naam: 'Asregen', v: 60, bereik: 400, t: 'As is fijn gesteente. Daken storten in onder het gewicht, vooral als het regent. Vliegtuigmotoren kunnen uitvallen.' }
};
export const aankomst = (g, km) => km > GEVAAR[g].bereik ? null : km / GEVAAR[g].v * 60; // minuten
