// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// De UI ontvangt uitsluitend publicQuestion en beoordelingen, geen antwoordmodel.
import {recover} from './recovery.js';
import {Practice} from './session.js';
import {generate,publicQuestion} from './generators.js';
import {check} from './check.js';
import {learnerHint} from './language.js';
let practice=new Practice();
self.onmessage=({data:{id,method,args=[]}})=>{
 try{
  let value;
  if(method==='restore'){
   const restored=recover(args[0]);practice=restored.practice;
   value={question:practice.question(),summary:practice.summary(),warning:restored.warning};
  }else if(method==='preview')value=publicQuestion(generate(args[0]));
  else if(method==='hintPreview'){if(practice.session?.pending?.questionId===args[0]?.questionId){value=learnerHint(generate(practice.session.pending),practice.hint());}else if(args[2]!==undefined&&args[0]?.skillId!=='rk.m.010'&&!args[0]?.data?.arithmetic4j&&!args[0]?.data?.foundation4m&&!args[0]?.data?.fraction4o&&!['fields','round4s-fields'].includes(args[0]?.answerForm)&&args[0]?.presentation!=='statistics-4q'){value=check(generate(args[0]),args[2]).hint;}else{const full=generate(args[0]),index=Number.isInteger(args[1])?Math.max(0,Math.min(2,args[1])):0;value=learnerHint(full,full.answer.hints?.[index]??full.hint);}}
  else if(method==='checkPreview'){if(practice.session?.pending?.questionId===args[0]?.questionId)throw Error('Deze opgave hoort bij de actieve reeks. Gebruik Controleer.');value=check(generate(args[0]),args[1]);}
  else if(method==='hint'){const full=generate(practice.session.pending);value=learnerHint(full,practice.hint());}
  else if(['start','next','hint','help','representation','submit','retry','abort','summary','extern'].includes(method))value=practice[method](...args);
  else throw Error('Onbekende handeling');
  self.postMessage({id,value,snapshot:practice.snapshot()});
 }catch(error){self.postMessage({id,error:error.message});}
};
