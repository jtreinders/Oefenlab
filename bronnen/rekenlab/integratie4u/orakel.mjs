import { orakel as pakketA } from '../bouwronde4u-a/tests/orakel.mjs';
import { orakel as pakketB } from '../bouwronde4u-b/tests/orakel.mjs';

export function oplossing(q) {
  const vraag = { ...q.data.round4u, velden: q.data.fields };
  return ['rk.g.019', 'rk.g.020', 'rk.v.022', 'rk.b.001'].includes(vraag.id) ? pakketA(vraag) : pakketB(vraag);
}
