import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../../site/techniek/instap-elektriciteit/kern.js';
import {teken} from '../../../site/techniek/instap-elektriciteit/beeld.js';
import {WALK} from '../../../site/techniek/instap-elektriciteit/uitleg.js';
import {HULP, ANIMATIES} from '../../../site/techniek/instap-elektriciteit/uitleghulp.js';
import {dobbel, controleerVragen, controleerUitleg, controleerBeeld} from './vragen.mjs';
const bij = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);

test('gesloten kring: 3 V over het lampje, 0,3 A, niets over schakelaar en veer', () => { const Z = K.zaklamp(); bij(Z.I, .3); bij(Z.over.lamp, 3); bij(Z.over.schakelaar, 0); bij(Z.over.veer, 0); assert.equal(Z.oordeel, 'goed'); });
test('open kring: geen stroom en alle spanning over het gat', () => { for (const [z, p] of [[{aan: false}, 'schakelaar'], [{storing: 'schakelaar'}, 'schakelaar'], [{storing: 'lamp'}, 'lamp'], [{storing: 'contact'}, 'veer']]) { const Z = K.zaklamp(z); assert.equal(Z.I, 0); for (const [k, v] of Object.entries(Z.over)) bij(v, k === 'batterij' || k === p ? 3 : 0); assert.equal(Z.oordeel, 'uit'); } });
test('spanningen in de kring kloppen altijd: bron = som van de rest', () => { for (const n of [1, 2, 3]) for (const om of [false, true]) for (const storing of ['', ...K.SIDS]) { const o = K.zaklamp({n, om, storing}).over; bij(o.batterij, o.schakelaar + o.lamp + o.veer); } });
test('batterijen optellen, omgekeerd en te veel', () => { bij(K.zaklamp({n: 3}).E, 4.5); bij(K.zaklamp({om: true}).E, 0); bij(K.zaklamp({n: 3, om: true}).E, 1.5); assert.equal(K.zaklamp({n: 1}).oordeel, 'zwak'); assert.ok(K.zaklamp({n: 3}).stuk); });
test('fietslamp: takken staan los van elkaar en tellen op', () => { bij(K.fiets().samen, .5); bij(K.fiets({voor: false}).achter, .1); bij(K.fiets({voor: false}).samen, .1); bij(K.fiets({aan: false}).samen, 0); });
test('elke storing is met de metingen te onderscheiden', () => { const M = K.SIDS.map(s => Object.values(K.zaklamp({storing: s}).over).map(v => K.volt(v)).join()); assert.equal(new Set(M).size, K.SIDS.length); });
test('vragen', () => controleerVragen(K.ONDERDELEN, K.maakVraag, {minstens: 5}));
test('uitleg en hulp', () => controleerUitleg(WALK, HULP, ANIMATIES));
test('beeld', () => controleerBeeld(teken, [...WALK.map(w => w.b), ...Object.keys(K.DING).map(ding => ({scene: 'geleidt', ding})), ...['', ...K.SIDS].flatMap(storing => [1, 2, 3].map(n => ({scene: 'zaklamp', n, aan: true, storing, klikbaar: true, meet: Object.keys(K.MEETPUNT)}))), ...K.ONDERDELEN.flatMap(o => Array.from({length: 20}, (_, i) => { const q = K.maakVraag(o.id, dobbel(i), 'geen'); return Object.assign({...q.beeld}, ...q.stappen.map(s => s.toon || {})); }))]));
