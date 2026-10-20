// De UI ontvangt uitsluitend publicQuestion en beoordelingen, geen antwoordmodel.
import {Practice} from './session.mjs';
import {generate,publicQuestion} from './generators.mjs';
import {check} from './check.mjs';
let practice=new Practice();
self.onmessage=({data:{id,method,args=[]}})=>{
 try{
  let value;
  if(method==='restore'){
   const saved=args[0];
   if(saved?.schema===1&&saved.learner?.schema===1&&saved.learner.skills&&saved.learner.firstMastery){const restored=new Practice(saved.learner,saved.session);restored.question();practice=restored;}
   else practice=new Practice();
   value={question:practice.question(),summary:practice.summary()};
  }else if(method==='preview')value=publicQuestion(generate(args[0]));
  else if(method==='checkPreview')value=check(generate(args[0]),args[1]);
  else if(['start','next','hint','submit','retry','abort','summary'].includes(method))value=practice[method](...args);
  else throw Error('Onbekende handeling');
  self.postMessage({id,value,snapshot:practice.snapshot()});
 }catch(error){self.postMessage({id,error:error.message});}
};
