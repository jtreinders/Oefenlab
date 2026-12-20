const ML=require('../code/sim.js');
for (const niveau of [0,1,2]) for (let run=0;run<2;run++){
ML.nieuwSpel({seed:1234+run*77+niveau, niveau});
const out=[];
for(let t=1;t<=24000;t++){ ML.stapSpel(); if(t%3000===0){const z=ML.telKolonie(0),r=ML.telKolonie(1);out.push(`${t/20|0}s Z:${z.totaal}(${z.soldaten}s) v${z.voer|0} b${z.eieren+z.larven+z.poppen} cap${z.cap} | R:${r.totaal}(${r.soldaten}s) v${r.voer|0} cap${r.cap} q${r.koningin.hp|0}`);} if(ML.S.afgelopen){out.push('EINDE '+ML.S.afgelopen+' t='+(t/20|0));break;} }
console.log('niveau',niveau,'run',run); console.log(out.join('\n'));
}
