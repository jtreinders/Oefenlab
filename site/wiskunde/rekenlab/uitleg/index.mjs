import {meetUitleg} from '../opgaven5d/runtime.mjs';
import {algebraUitleg} from '../opgaven5c/runtime.mjs';
import {dataUitleg} from '../opgaven5b/runtime.mjs';
import {ruimteUitleg} from '../opgaven5a/runtime.mjs';
import {meetkundeUitleg} from '../opgaven4z/runtime.mjs';
import getallen from './getallen.mjs';
import verhoudingen from './verhoudingen.mjs';
import meten from './meten.mjs';
import verbanden from './verbanden.mjs';
import beeldenBreuken from './beelden-breuken.mjs';

export const uitlegPerVaardigheid = new Map(
 [getallen, verhoudingen, meten, verbanden, meetkundeUitleg, ruimteUitleg, dataUitleg, algebraUitleg, meetUitleg].flatMap(domein => Object.entries(domein))
);

export function heeftVakuitleg(id){
 const uitleg = uitlegPerVaardigheid.get(id);
 return Boolean(uitleg && [uitleg.titel, uitleg.uitleg, uitleg.voorbeeld]
  .every(veld => typeof veld === 'string' && veld.trim()));
}

// Stappenbeelden voor de stappenspeler: één beginbeeld plus één beeld per stap.
export const stappenbeelden = new Map([beeldenBreuken].flatMap(groep => Object.entries(groep)));

export function heeftStappenbeelden(id){
 const uitleg = uitlegPerVaardigheid.get(id);
 const beelden = stappenbeelden.get(id);
 return Boolean(uitleg?.stappen?.length && beelden && beelden.length === uitleg.stappen.length + 1);
}
