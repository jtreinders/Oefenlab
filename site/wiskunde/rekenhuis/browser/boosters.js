// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {rules} from './config.js';
export function activate(state,type) {
 const spec=rules.boosters[type];
 if(!spec) throw Error('Onbekende booster.');
 if(state.boosters.active) throw Error('Er is al een booster actief.');
 if(!state.boosters.stock[type]) throw Error('Koop eerst deze booster.');
 state.boosters.stock[type]--;state.boosters.active={type,remaining:spec.series};
}
export function boosterFor(state,result) {
 const suitable=result.completedTen && result.results.some(r=>rules.boostedRelations.includes(r.difficultyRelation));
 const active=state.boosters.active;
 return {consume:!!active && suitable,multiplier:active && suitable ? rules.boosters[active.type].multiplier:1};
}
