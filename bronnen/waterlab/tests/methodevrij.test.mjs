// Publieke Waterlab-bronnen omvatten ook hints, feedback en toegankelijkheidsteksten.
// Interne ontwikkeldocumentatie valt bewust buiten deze controle.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';

const root = new URL('../../../site/natuurkunde/waterlab/', import.meta.url);
const methode = /\b(?:nova(?:\s+max)?|malmberg)\b|\b(?:hoofdstuk|paragraaf|schoolboek|lesmethode)\b|§\s*\d/iu;

for (const bestand of readdirSync(root).filter(naam => /\.(?:html|js|json)$/.test(naam))) {
  test(`${bestand} bevat geen methodeverwijzingen`, () => {
    assert.doesNotMatch(readFileSync(new URL(bestand, root), 'utf8'), methode);
  });
}
