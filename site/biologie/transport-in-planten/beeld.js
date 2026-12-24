import { PROCES, proces } from '../processen.js';
import { PLANTEN } from './processen.js';
Object.assign(PROCES, PLANTEN);
export const SCENES = { proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
export const raakBlad = () => null, raakSnij = () => null;
