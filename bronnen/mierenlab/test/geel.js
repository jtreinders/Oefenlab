const ML=require('../code/sim.js');
ML.nieuwSpel({seed:5,niveau:0}); const g=ML.geel(); const k=ML.S.kol[0];
g.x=k.ingang.x; g.y=k.ingang.y; ML.actie('nest');
ML.invoer.dy=1; for(let i=0;i<20;i++)ML.stapSpel(); ML.invoer.dy=0;
console.log('na omlaag', g.x.toFixed(1), g.y.toFixed(1));
ML.invoer.dx=1; for(let i=0;i<300;i++)ML.stapSpel(); ML.invoer.dx=0;
console.log('gegraven', k.stat.gegraven, 'pos', g.x.toFixed(1), g.y.toFixed(1));
// terug naar boven en eruit
ML.invoer.doel={loc:'n',x:k.nest.ix+0.5,y:0.5}; for(let i=0;i<400;i++)ML.stapSpel(); console.log('pos',g.x.toFixed(1),g.y.toFixed(1)); ML.actie('nest'); console.log('loc', g.loc);
