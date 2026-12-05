// Controleert de data van rekenen/keuzes.js: eenheden horen bij de grootheid, assen passen.
import {_test} from '../../site/rekenen/keuzes.js';
const {SITUATIES, GRAFIEKEN, GROOTHEID_VAN} = _test;
let fout = 0;
const meld = t => { fout++; console.error(t); };
for(const s of SITUATIES) for(const e of [...s.goed, ...s.kan]) if(GROOTHEID_VAN[e] !== s.g) meld(`${s.t}: ${e} is geen eenheid van ${s.g}`);
for(const g of GRAFIEKEN){
 for(const [naam, [gr, e, stap], max] of [['x', g.x, g.xmax], ['y', g.y, g.ymax]]){
  if(GROOTHEID_VAN[e] !== gr) meld(`${g.titel}: ${e} hoort niet bij ${gr}`);
  if(Math.abs(max / stap - Math.round(max / stap)) > 1e-9) meld(`${g.titel}: ${naam}-as ${max} is geen veelvoud van ${stap}`);
 }
 if(g.x[0] === g.y[0] && g.x[1] === g.y[1]) meld(`${g.titel}: assen gelijk`);
 for(const [a, b] of g.punten) if(a > g.xmax || b > g.ymax || a < 0 || b < 0) meld(`${g.titel}: punt buiten de grafiek`);
}
if(fout){ console.error('keuzes:', fout, 'fouten'); process.exit(1); }
console.log(`keuzes: ${SITUATIES.length} situaties en ${GRAFIEKEN.length} grafieken in orde`);
