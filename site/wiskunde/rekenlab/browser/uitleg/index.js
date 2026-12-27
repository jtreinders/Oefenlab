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
import beeldenBreuken from './beelden-breuken.js';
import beeldenHeel from './beelden-heel.js';
import beeldenProcent from './beelden-procent.js';
import beeldenOptellen from './beelden-optellen.js';
import beeldenRegels from './beelden-rekenregels.js';
import beeldenRekenbreuken from './beelden-rekenbreuken.js';
import beeldenRekenkomma from './beelden-rekenkomma.js';
import beeldenNegatief from './beelden-negatief.js';
import beeldenMachten from './beelden-machten.js';
import beeldenMeetbasis from './beelden-meetbasis.js';
import beeldenFormules from './beelden-formules.js';
import beeldenTafels from './beelden-tafels.js';
import beeldenVerhoudingen from './beelden-verhoudingen.js';
import beeldenMeten from './beelden-meten.js';
import beeldenVerbanden from './beelden-verbanden.js';
import beeldenKomma from './beelden-komma.js';
import beeldenVerhouding from './beelden-verhouding.js';
import beeldenSchaal from './beelden-schaal.js';
import beeldenMaten from './beelden-maten.js';
import beeldenVlak from './beelden-vlak.js';
import beeldenRuimte from './beelden-ruimte.js';
import beeldenFiguur from './beelden-figuur.js';
import beeldenTabel from './beelden-tabel.js';
import beeldenGrafiek from './beelden-grafiek.js';
import aanvullingen from './aanvullingen.js';

export const uitlegPerVaardigheid = new Map(
 [getallen, verhoudingen, meten, verbanden, meetkundeUitleg, ruimteUitleg, dataUitleg, algebraUitleg, meetUitleg].flatMap(domein => Object.entries(domein))
);

for(const [id, extra] of Object.entries(aanvullingen)){
 const basis = uitlegPerVaardigheid.get(id);
 if(!basis){
  // Nieuwe vakuitleg mag alleen als titel, uitleg en voorbeeld er alle drie zijn.
  if(extra.titel && extra.uitleg && extra.voorbeeld) uitlegPerVaardigheid.set(id, {...extra});
  continue;
 }
 const samen = {...basis};
 for(const [veld, waarde] of Object.entries(extra)) if(samen[veld] === undefined || (Array.isArray(samen[veld]) && !samen[veld].length)) samen[veld] = waarde;
 uitlegPerVaardigheid.set(id, samen);
}

export function heeftVakuitleg(id){
 const uitleg = uitlegPerVaardigheid.get(id);
 return Boolean(uitleg && [uitleg.titel, uitleg.uitleg, uitleg.voorbeeld]
  .every(veld => typeof veld === 'string' && veld.trim()));
}

// Stappenbeelden voor de stappenspeler: één beginbeeld plus één beeld per stap.
export const stappenbeelden = new Map([beeldenBreuken, beeldenHeel, beeldenProcent, beeldenOptellen, beeldenRegels, beeldenGrafiek, beeldenTabel, beeldenFiguur, beeldenRuimte, beeldenVlak, beeldenMaten, beeldenSchaal, beeldenVerhouding, beeldenKomma, beeldenTafels, beeldenFormules, beeldenMeetbasis, beeldenMachten, beeldenNegatief, beeldenRekenkomma, beeldenRekenbreuken, beeldenVerhoudingen, beeldenMeten, beeldenVerbanden].flatMap(groep => Object.entries(groep)));

export function heeftStappenbeelden(id){
 const uitleg = uitlegPerVaardigheid.get(id);
 const beelden = stappenbeelden.get(id);
 if(!uitleg?.stappen?.length || !beelden) return false;
 const lijsten = Array.isArray(beelden) ? [beelden] : Object.values(beelden);
 return lijsten.length > 0 && lijsten.every(lijst => Array.isArray(lijst) && lijst.length === uitleg.stappen.length + 1);
}
