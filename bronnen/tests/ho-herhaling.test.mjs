// Meet hoe vaak een vraag terugkomt in vijf labs voor hoger onderwijs (oefen.js → maakVraag).
// Draai: node --test bronnen/tests/ho-herhaling.test.mjs
// Werkwijze zoals in de app: R.vorige = vraagSleutel(v), R.gezien = alle sleutels van de ronde,
// en maakVraag(niveau, Math.random, R). Eis: nooit directe herhaling. Daarnaast mag een vraag
// binnen een ronde alleen terugkomen als het niveau te weinig verschillende vragen heeft.
import test from 'node:test';import assert from 'node:assert/strict';
const LABS=['additie','conformaties','reactiemechanismen','aromatische-substitutie','spectroscopie'];
const RONDES=100;
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}
function meet(O,niveau,r){
  let direct=0,dubbel=0;const verschillend=new Set();
  for(let k=0;k<RONDES;k++){const R={gezien:new Set(),vorige:null};let d=false;
    for(let i=0;i<O.RONDE;i++){const v=O.maakVraag(niveau,r,R);const s=O.vraagSleutel(v);verschillend.add(s);
      if(s===R.vorige)direct++;if(R.gezien.has(s))d=true;R.vorige=s;R.gezien.add(s);}
    if(d)dubbel++;}
  return {direct,dubbelPct:100*dubbel/RONDES,verschillend:verschillend.size};
}
for(const lab of LABS)test(`${lab}: geen directe herhaling, weinig herhaling binnen een ronde`,async()=>{
  const O=await import(`../../site/hoger-onderwijs/${lab}/oefen.js`);
  assert.equal(typeof O.vraagSleutel,'function');
  const r=rng(lab.length*7919);
  for(const n of O.NIVEAUS){const m=meet(O,n.id,r);
    assert.ok(m.verschillend>=2,`${lab}/${n.id}: maar ${m.verschillend} verschillende vraag`);
    assert.equal(m.direct,0,`${lab}/${n.id}: ${m.direct} keer direct dezelfde vraag`);
    // Genoeg vragen voor een hele ronde? Dan geen enkele herhaling binnen de ronde.
    if(m.verschillend>=3*O.RONDE)assert.ok(m.dubbelPct<2,`${lab}/${n.id}: in ${m.dubbelPct.toFixed(1)} % van de rondes een vraag dubbel`);
  }
});
test('zonder vermijd-argument werkt maakVraag zoals vroeger (vaste seed)',async()=>{
  for(const lab of LABS){const O=await import(`../../site/hoger-onderwijs/${lab}/oefen.js`);
    const a=O.maakVraag(O.NIVEAUS[0].id,rng(1)),b=O.maakVraag(O.NIVEAUS[0].id,rng(1));
    assert.equal(O.vraagSleutel(a),O.vraagSleutel(b));}
});
