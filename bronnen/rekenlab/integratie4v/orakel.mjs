import {orakel as pakketA} from '../bouwronde4v-a/tests/orakel.mjs';
import {oplossingen as pakketB} from '../bouwronde4v-b/tests/orakel.mjs';

export function oplossingen(q) {
  const vraag = {...q.data.round4v, velden: q.data.fields};
  return ['rk.g.010', 'rk.v.023', 'rk.m.023', 'rk.b.028'].includes(vraag.id) ? [pakketA(vraag)] : pakketB(vraag);
}

export const oplossing = vraag => oplossingen(vraag)[0];
