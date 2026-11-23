import {publicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {solveVisible} from './orakel.mjs';
export function answer(q){const p=publicQuestion(q),values=solveVisible({...p,fields:p.data.fields});return p.data.fields.map(f=>f.kind==='choice'?(values[f.id]==='ja'?'1':'0'):values[f.id]).join(';');}
