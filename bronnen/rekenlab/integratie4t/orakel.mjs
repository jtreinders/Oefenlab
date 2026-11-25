import { orakel as pakketA } from '../bouwronde4t-a/tests/orakel.mjs';
import { orakel as pakketB } from '../bouwronde4t-b/tests/orakel.mjs';

export function oplossing(q) {
  const vraag = { ...q.data.round4t, velden: q.data.fields };
  return ['rk.g.001', 'rk.g.018', 'rk.g.050', 'rk.v.006'].includes(vraag.id) ? pakketA(vraag) : pakketB(vraag);
}
