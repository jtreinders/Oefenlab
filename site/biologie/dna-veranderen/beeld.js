import { PROCES, proces } from '../processen.js';
import { VERANDER } from './processen.js';
Object.assign(PROCES, VERANDER);
export const SCENES = { proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
