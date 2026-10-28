import {pick,choiceTask} from './gemeenschappelijk.mjs';
export const structures=['lengte','massa','inhoud'];
export const meta={id:'rk.m.001',label:'Grootheid en eenheid kiezen',variants:['grootheid','eenheid'],tiers:['alledaags object','maatbereik','specifiek meetdoel','concurrerende objectkenmerken','gelijke symbolen en andere dimensie'],priorKnowledge:['woorden lengte, massa en inhoud']};
const cases={
 lengte:[['de hoogte van een deur','m'],['de dikte van een munt','mm'],['de afstand tussen twee dorpen','km'],['de lengte van een zwembaan','m'],['de breedte van een postzegel','cm']],
 massa:[['de massa van een zak aardappelen','kg'],['de massa van een paperclip','g'],['de massa van een vrachtwagen','ton'],['de massa van een meelvoorraad','kg'],['de massa van een tablet medicijn','mg']],
 inhoud:[['de inhoud van een drinkbeker','ml'],['de inhoud van een fles frisdrank','l'],['de inhoud van een maatlepeltje','ml'],['de inhoud van een watertank','l'],['de inhoud van een klein parfumflesje','ml']]
};
const quantities=['lengte','massa','inhoud'];
export function make(t,v,r,c,s){
 const [object,unit]=cases[s][t-1],tag=pick(r,['Bij een les','Tijdens een practicum','Op een werkblad']);
 const detail=t>=4?' Let op: het gaat alleen om het genoemde meetdoel, niet om andere kenmerken van het object.':'';
 const prompt=`${tag} gaat het om ${object}.${detail} ${v==='grootheid'?'Welke grootheid meet je?':'Welke eenheid is voor dit meetdoel het meest gebruikelijk?'}`;
 const wrong=v==='grootheid'?quantities.filter(x=>x!==s):s==='lengte'?['kg','l']:s==='massa'?['m','ml']:['cm','g'];
 const correct=v==='grootheid'?s:unit;
 return choiceTask(prompt,correct,wrong,r,['Bepaal wat wordt gemeten: hoe lang, hoe zwaar of hoeveel erin past.',`Bij dit meetdoel hoort de grootheid ${s}.`,`Een passende combinatie is ${s} met ${unit}.`],`${object} gaat over ${s}. De gebruikelijke eenheid hier is ${unit}. Geen omrekening nodig.`);
}
