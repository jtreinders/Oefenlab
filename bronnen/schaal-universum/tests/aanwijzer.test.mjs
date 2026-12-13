import assert from 'node:assert/strict';
import test from 'node:test';
import {bijTikOpBeeld} from '../../../site/natuurkunde/schaal-universum/aanwijzer.mjs';

function opstelling() {
  const beeld = new EventTarget();
  const tikken = [];
  bijTikOpBeeld(beeld, event => tikken.push([event.clientX, event.clientY]));
  const stuur = (type, pointerId, clientX = 0, button = 0) => {
    beeld.dispatchEvent(Object.assign(new Event(type), {pointerId, clientX, clientY: 0, button}));
  };
  return {stuur, tikken};
}

test('een primaire tik kiest één keer en een rechterklik kiest niets', () => {
  const {stuur, tikken} = opstelling();
  stuur('pointerdown', 1);
  stuur('pointerup', 1, 3);
  stuur('pointerup', 1, 3);
  stuur('pointerdown', 1, 0, 2);
  stuur('pointerup', 1, 0, 2);
  assert.deepEqual(tikken, [[3, 0]]);
});

test('slepen blijft slepen als de aanwijzer bij zijn beginpunt terugkomt', () => {
  const {stuur, tikken} = opstelling();
  stuur('pointerdown', 1);
  stuur('pointermove', 1, 30);
  stuur('pointerup', 1);
  assert.deepEqual(tikken, []);
});

test('een knijpgebaar kiest niets, ongeacht welke vinger eerst loslaat', () => {
  for (const [eerste, laatste] of [[1, 2], [2, 1]]) {
    const {stuur, tikken} = opstelling();
    stuur('pointerdown', 1);
    stuur('pointerdown', 2, 20);
    stuur('pointerup', eerste, eerste === 2 ? 20 : 0);
    stuur('pointerup', laatste, laatste === 2 ? 20 : 0);
    assert.deepEqual(tikken, []);
    stuur('pointerdown', 1);
    stuur('pointerup', 1);
    assert.deepEqual(tikken, [[0, 0]]);
  }
});

test('na annuleren of verlies van aanwijzervangst werkt de volgende tik', () => {
  const {stuur, tikken} = opstelling();
  for (const einde of ['pointercancel', 'lostpointercapture']) {
    stuur('pointerdown', 1);
    stuur(einde, 1);
    stuur('pointerup', 1);
  }
  stuur('pointerdown', 2, 20);
  stuur('pointerup', 2, 20);
  assert.deepEqual(tikken, [[20, 0]]);
});
