const assert=require('node:assert/strict'),ML=require('../code/sim.js');
ML.nieuwSpel({seed:101,niveau:0,gebied:0});
const a=ML.geel(),k=ML.S.kol[0],N=k.nest;N.steen.fill(0);
a.x=k.ingang.x;a.y=k.ingang.y;ML.actie('nest');const n0=N.cellen;
function route(x,y,modus){assert.ok(ML.nestDoel(x,y,modus));for(let j=0;j<800&&ML.invoer.doel;j++)ML.stapSpel();assert.equal(ML.invoer.doel,null);}
route(N.ix+5.5,6.5,'gang');assert(a.loc==='n'&&Math.abs(a.x-N.ix-5.5)<.2);
route(N.ix+5.5,11.5,'kamer');assert(N.gang[11*ML.NW+N.ix+5]);assert(N.gang[10*ML.NW+N.ix+6]);
route(N.ix+.5,11.5,'gang');assert(N.dE[11*ML.NW+N.ix]>=0);assert(N.cellen>=n0+10);
route(N.ix+5.5,-1,'gang');
assert.equal(a.loc,'o');assert.equal(N.noodUitgangen.length,1);const p=N.noodUitgangen[0];assert.equal(a.x,p.x);assert.equal(a.y,p.y);
for(let i=0;i<8;i++)ML.stapSpel();assert.equal(a.loc,'o','no automatic immediate return after exit');
ML.actie('nest');assert.equal(a.loc,'n');assert.equal(a.x,p.ix+.5);assert.equal(a.y,.5);
ML.laden(ML.opslaan());assert.equal(ML.S.kol[0].nest.noodUitgangen.length,1);
console.log('Routekanalen, kamer, aftakking, verbinding, willekeurige uitgang en terugkeer.');
