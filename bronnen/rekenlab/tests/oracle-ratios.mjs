import {oracle} from '../bouwronde4a/tests/orakel.mjs';
export const ratioOracle=q=>oracle(q.skillId==='rk.v.003'?{...q,prompt:q.prompt+'\n'+q.data.rows.map(row=>row.join(' | ')).join('\n')}:q);
