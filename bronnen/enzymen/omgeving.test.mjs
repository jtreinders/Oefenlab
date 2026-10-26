import test from 'node:test';import assert from 'node:assert/strict';import {activiteitsfactor} from './omgeving.mjs';
test('optimum geeft factor 1',()=>assert.equal(activiteitsfactor({temperatuur:37,ph:7}).relatief,1));
test('afwijking van optimum verlaagt modelactiviteit',()=>{for(const t of [0,10,20,50,70,100])assert.ok(activiteitsfactor({temperatuur:t,ph:7}).relatief<1);for(const ph of [2,5,9,12])assert.ok(activiteitsfactor({temperatuur:37,ph}).relatief<1)});
test('factor ligt voor alle geteste omstandigheden tussen nul en een',()=>{for(let t=0;t<=100;t+=2)for(let p=0;p<=14;p+=.5){const f=activiteitsfactor({temperatuur:t,ph:p});assert.ok(f.relatief>=0&&f.relatief<=1)}});
test('onmogelijke invoer wordt geweigerd',()=>{for(const pair of [[-1,7],[101,7],[37,-1],[37,15],[NaN,7]])assert.throws(()=>activiteitsfactor({temperatuur:pair[0],ph:pair[1]}))});
