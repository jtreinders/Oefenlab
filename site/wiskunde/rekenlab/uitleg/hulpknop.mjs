// Zet "Ik snap het nog niet" onder het uitgewerkte voorbeeld in Uitleg (teksten: hulp.mjs, animaties: hulp-animaties.mjs, knop: gedeeld/uitleghulp.js).
// Alles wordt pas geladen als Uitleg opent. Lukt het laden niet, dan is er geen knop en werkt het lab gewoon door.
import {labRoot} from '../paths.mjs';

let laden = null;
const laad = () => laden ??= Promise.all([import('./hulp.mjs'), import('./hulp-animaties.mjs'), import(new URL('../../gedeeld/uitleghulp.js', labRoot).href)])
 .then(([{HULP}, {ANIMATIES}]) => { Object.assign(window.UitlegHulp.animaties, ANIMATIES); return HULP; })
 .catch(fout => { laden = null; console.warn('[Rekenlab] hulp bij Uitleg niet geladen:', fout); return null; });

export async function zetHulp(plek, id, titel, gaNaar){
 const HULP = await laad();
 if(!HULP || !plek.isConnected) return;
 plek.innerHTML = window.UitlegHulp.html(id, HULP, {titel});
 window.UitlegHulp.koppel({gaNaar});
}
