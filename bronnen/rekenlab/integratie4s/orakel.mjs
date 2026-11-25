import { orakel as tijdEnOppervlakte } from '../bouwronde4s-a/tests/orakel.mjs';
import { orakel as metenEnKans } from '../bouwronde4s-b/tests/orakel.mjs';

export function oplossingen(q) {
  const vraag = { ...q.data.round4s, velden: q.data.fields };
  return ['rk.m.020', 'rk.m.022', 'rk.m.013', 'rk.m.014'].includes(q.skillId)
    ? tijdEnOppervlakte(vraag) : [metenEnKans(vraag)];
}
