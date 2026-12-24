// De vier centrales als bewegende doorsneden (#2151).
import test from 'node:test';
import assert from 'node:assert/strict';
import {centraleBeeld,opLijn} from '../../site/techniek/turbinelab/centrales.js';
const typen=['Stoomcentrale','Gasturbinecentrale','Combinatiecentrale','Waterkrachtcentrale'];
test('elke centrale heeft de onderdelen die bij de kringloop horen', () => {
  const nodig={Stoomcentrale:['Ketel','Stoomturbine','Generator','Condensor','Pomp','Koelwater in'],Gasturbinecentrale:['Compressor','Brandkamer','Gasturbine','Generator','Brandstof'],
    Combinatiecentrale:['Compressor','Gasturbine','Afgassenketel','Stoomturbine','Condensor','Pomp','Koelwater'],Waterkrachtcentrale:['Stuwmeer','Stuwdam','Waterturbine','Generator']};
  for(const type of typen){const b=centraleBeeld(type,.3,true);for(const naam of nodig[type])assert(b.includes(`>${naam}<`),`${type}: ${naam}`);assert(!/NaN|undefined/.test(b));}
});
test('zonder ingangsvermogen staat alles stil, met vermogen beweegt het', () => {
  for(const type of typen){assert.equal(centraleBeeld(type,.1,true,false),centraleBeeld(type,.7,true,false),type);assert.notEqual(centraleBeeld(type,.1,true),centraleBeeld(type,.7,true),type);}
});
test('stroming uit: de machines draaien door zonder deeltjes', () => {
  assert.notEqual(centraleBeeld('Gasturbinecentrale',.1,false,true),centraleBeeld('Gasturbinecentrale',.3,false,true));
  assert(centraleBeeld('Stoomcentrale',.1,true).length>centraleBeeld('Stoomcentrale',.1,false,true).length);
});
test('punt op een lijn', () => assert.deepEqual(opLijn([[0,0],[10,0],[10,10]],.75),[10,5]));
