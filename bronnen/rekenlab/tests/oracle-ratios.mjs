import {oracle as oracle4d} from '../bouwronde4d/tests/orakel.mjs';
import {oracle as oracle4c} from '../bouwronde4c/tests/orakel.mjs';
import {oracle as oracle4b} from '../bouwronde4b/tests/orakel.mjs';
import {oracle} from '../bouwronde4a/tests/orakel.mjs';
export const ratioOracle=q=>['rk.v.014','rk.v.015','rk.v.016','rk.v.017','rk.v.018'].includes(q.skillId)?oracle4d(q):['rk.v.009','rk.v.010','rk.v.011','rk.v.012','rk.v.013'].includes(q.skillId)?oracle4c(q):['rk.v.005','rk.v.007'].includes(q.skillId)?oracle4b(q):oracle(q.skillId==='rk.v.003'?{...q,prompt:q.prompt+'\n'+q.data.rows.map(row=>row.join(' | ')).join('\n')}:q);
