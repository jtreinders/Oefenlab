// Controle van de Klankmaker: maakt de klankmotor op de plek van elke klinker in het schema nog de juiste formanten?
// Draai: node --test bronnen/klankmaker/klankmaker.test.mjs (ongeveer 1 seconde).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formanten, doelen, afstand } from './kalibreer.mjs';
import { schema, motorStand } from '../../site/nederlands/taallabs/klankmaker/stand.js';
import { standen } from '../../site/nederlands/taallabs/klankmaker/klinkers.js';

test('elke klinker in het schema heeft een geijkte stand', () => {
  for (const k of Object.keys(schema)) assert.ok(standen[k], k);
});
test('de motor maakt per klinker formanten dicht bij een Nederlandse klinker', () => {
  for (const [k, doel] of Object.entries(doelen)) {
    const [voor, hoog, rond] = schema[k];
    // De stembron bevat ruis die per start anders is. Daardoor schuift bijvoorbeeld F1 van oe tussen ongeveer 270 en 340 Hz.
    // Neem de beste van drie metingen en sta een ruime marge toe: de test bewaakt dat de klinkers niet echt verschuiven.
    const metingen = [0, 1, 2].map(() => formanten(motorStand(standen, { voor, hoog, rond, neus: false })));
    const beste = Math.min(...metingen.map(f => f.length === 2 ? afstand(f, doel) : Infinity));
    assert.ok(beste < 0.5, `${k}: ${JSON.stringify(metingen)} tegenover ${doel}`);
  }
});
