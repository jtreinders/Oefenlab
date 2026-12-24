/* Dissimilatie – de respirometer: wat zit er in de buis? rq = CO2/O2, o = mL O2 verbruikt, c = mL CO2 bij gisting. */
import { gas } from './model.js';
export const PROEFSTOF = { graan: { n: 'kiemend graan (zetmeel)', rq: 1, o: 20 }, zonnebloem: { n: 'kiemende zonnebloempitten (vet)', rq: .7, o: 20 }, gist: { n: 'gist zonder zuurstof', rq: null, o: 0, c: 12 } };
/** Verandering van het gasvolume in mL. */
export const volume = (stof, naoh) => { const p = PROEFSTOF[stof]; return p.o ? gas(p.rq, p.o, naoh) : naoh ? 0 : p.c; };
