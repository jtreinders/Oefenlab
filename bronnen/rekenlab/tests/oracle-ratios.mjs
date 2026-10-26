import {oracle as oracle4b} from '../bouwronde4b/tests/orakel.mjs';
import {oracle} from '../bouwronde4a/tests/orakel.mjs';
export const ratioOracle=q=>['rk.v.005','rk.v.007'].includes(q.skillId)?oracle4b(q):oracle(q.skillId==='rk.v.003'?{...q,prompt:q.prompt+'\n'+q.data.rows.map(row=>row.join(' | ')).join('\n')}:q);
