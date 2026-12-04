// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {meetUitleg} from '../opgaven5d/runtime.js';
import {algebraUitleg} from '../opgaven5c/runtime.js';
import {dataUitleg} from '../opgaven5b/runtime.js';
import {ruimteUitleg} from '../opgaven5a/runtime.js';
import {meetkundeUitleg} from '../opgaven4z/runtime.js';
import getallen from './getallen.js';
import verhoudingen from './verhoudingen.js';
import meten from './meten.js';
import verbanden from './verbanden.js';

export const uitlegPerVaardigheid = new Map(
 [getallen, verhoudingen, meten, verbanden, meetkundeUitleg, ruimteUitleg, dataUitleg, algebraUitleg, meetUitleg].flatMap(domein => Object.entries(domein))
);

export function heeftVakuitleg(id){
 const uitleg = uitlegPerVaardigheid.get(id);
 return Boolean(uitleg && [uitleg.titel, uitleg.uitleg, uitleg.voorbeeld]
  .every(veld => typeof veld === 'string' && veld.trim()));
}
