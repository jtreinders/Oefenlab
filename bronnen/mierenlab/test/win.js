const ML=require('../code/sim.js');
ML.nieuwSpel({seed:42,niveau:1});
const S=ML.S;
for(let t=0;t<6000;t++){ ML.stapSpel(); if(t%100===0){S.kol[0].voer+=40; S.kol[0].instel.soldaat=0.6;} }
console.log('voor aanval', JSON.stringify(ML.telKolonie(0)), JSON.stringify(ML.telKolonie(1)));
ML.actie('aanval');
for(let t=0;t<12000 && !S.afgelopen;t++){ ML.stapSpel(); if(t%600===0){ML.actie('aanval'); const r=ML.telKolonie(1); console.log(t, 'rood',r.totaal,'q',r.koningin.hp|0,'inval', S.mieren.filter(a=>a.c===0&&a.loc==='n'&&a.nest===1&&a.hp>0).length);} }
console.log('einde:', S.afgelopen, S.t/20|0, 's');
// gele mier: test nest in/uit en graven
ML.nieuwSpel({seed:5,niveau:0}); const g=ML.geel(); const k=ML.S.kol[0];
g.x=k.ingang.x; g.y=k.ingang.y; ML.actie('nest'); console.log('geel loc',g.loc,g.nest);
ML.invoer.dx=1; for(let i=0;i<200;i++)ML.stapSpel(); console.log('gegraven door geel',k.stat.gegraven, 'pos',g.x.toFixed(1),g.y.toFixed(1));
ML.invoer.dx=0;
const j=ML.opslaan(); console.log('opslag kB', (j.length/1024)|0); ML.laden(j); for(let i=0;i<100;i++)ML.stapSpel(); console.log('na laden ok', ML.S.t);
