import test from 'node:test';
import assert from 'node:assert/strict';
import {grijperbeeld,krachten} from '../../site/techniek/roboticalab/grijperbeeld.js';
import {tools,objects,grip} from '../../site/techniek/roboticalab/model.js';

test('grijperbeeld: elke combinatie is te tekenen, open, dicht en opgetild', () => {
  for (const tool of Object.keys(tools)) for (const o of Object.values(objects)) for (const force of [0,20,200]) for (const v of [0,.35,1])
    assert.ok(!/NaN|undefined|Infinity/.test(grijperbeeld({tool,part:o,force,mu:o.mu,offset:o.offset,v})),`${tool} ${o.name}`);
});
test('wat volgens het model geschikt is, blijft in het beeld ook echt hangen', () => {
  for (const tool of Object.keys(tools)) for (const o of Object.values(objects)) for (let force=0;force<=200;force+=5) {
    const k=krachten(tool,o,force,o.mu);
    if (grip(tool,o,force,o.mu,o.offset).ok) assert.ok(k.houvast>=2*k.gewicht-1e-9);
  }
});
