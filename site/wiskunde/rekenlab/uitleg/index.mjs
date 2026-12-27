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
import beeldenHeel from './beelden-heel.mjs';
import beeldenProcent from './beelden-procent.mjs';
import beeldenOptellen from './beelden-optellen.mjs';
import beeldenRegels from './beelden-rekenregels.mjs';
import beeldenRekenbreuken from './beelden-rekenbreuken.mjs';
import beeldenRekenkomma from './beelden-rekenkomma.mjs';
import beeldenNegatief from './beelden-negatief.mjs';
import beeldenMachten from './beelden-machten.mjs';
import beeldenMeetbasis from './beelden-meetbasis.mjs';
import beeldenFormules from './beelden-formules.mjs';
import beeldenTafels from './beelden-tafels.mjs';
import beeldenVerhoudingen from './beelden-verhoudingen.mjs';
import beeldenMeten from './beelden-meten.mjs';
import beeldenVerbanden from './beelden-verbanden.mjs';
import beeldenKomma from './beelden-komma.mjs';
import beeldenVerhouding from './beelden-verhouding.mjs';
import beeldenSchaal from './beelden-schaal.mjs';
import beeldenMaten from './beelden-maten.mjs';
import beeldenVlak from './beelden-vlak.mjs';
import beeldenRuimte from './beelden-ruimte.mjs';
import beeldenFiguur from './beelden-figuur.mjs';
import beeldenTabel from './beelden-tabel.mjs';
import beeldenGrafiek from './beelden-grafiek.mjs';
import aanvullingen from './aanvullingen.mjs';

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
