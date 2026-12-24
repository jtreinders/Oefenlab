// Stap 7 en 8 van het leerpad: opgaven in stappen. Bundelt de rekenopgaven (rekenen.mjs),
// de fosfaatcontexten (fosfaat-model.mjs) en de casussen (casussen.mjs) in één vorm.
import {maakOpgave} from './rekenen.mjs';
import {fosfaatContexten} from './fosfaat-model.mjs';
import {CASUSSEN} from './casussen.mjs';
import {indexOfNul} from './voortgang.mjs';
const REKEN=Array.from({length:6},(_,i)=>maakOpgave(i));
const gelijk=s=>({type:s.type||'getal',vraag:s.vraag||s.label,opties:s.opties,goed:s.goed,antwoord:s.antwoord,rel:s.rel??.025,abs:s.abs??0,hint:s.hint,uitleg:s.uitleg});
const maak=(id,o,beeld)=>({id,titel:o.titel,context:o.context||o.prompt,stappen:o.stappen.map(gelijk),beeld});
const fos=ph=>({type:'diagram',stelsel:'fosfaat',ph,lijnen:false}),ladder=id=>({type:'ladder',id});
export const SETS=[
 {id:'opgaven',titel:'Rekenopgaven in stappen',zin:'Reken zelf, stap voor stap. Je krijgt de volgende stap na een goed antwoord.',ex:'van pH naar verhouding, van Kz naar pKz',opgaven:[
  ...REKEN.map((o,i)=>maak('r'+i,o,[{type:'schaal'},{type:'schaal',groot:'Kz',klein:'pKz'},ladder('h2po4'),fos(8.21),fos(7.21),fos()][i])),
  ...fosfaatContexten().map((o,i)=>maak('f'+i,o,[ladder('h2po4'),fos(),ladder('hpo4')][i]))]},
 {id:'casussen',titel:'Casussen',zin:'Combineer reacties, berekeningen en je conclusie.',ex:'sulfiet in wijn, glycine als zwitterion',opgaven:
  CASUSSEN.map((o,i)=>maak('c'+i,o,[ladder('h2po4'),ladder('hpo4'),fos(8.21),{type:'diagram',stelsel:'sulfiet',ph:3.4,lijnen:false},ladder('hgly')][i]))}
];
// Neem de voortgang van vóór december 2026 over: toen stond alleen de volgende opgave opgeslagen.
export function migreer(lees){
 const klaar={},tot=(naam,veld,prefix,max)=>{const n=Math.min(max,indexOfNul(lees(naam)[veld]));for(let i=0;i<n;i++)klaar[prefix+i]=true};
 tot('rekenen','nummer','r',6);tot('contexten','q','f',3);tot('casussen','ci','c',3);
 return {klaar};
}
