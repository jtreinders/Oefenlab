// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {labRoot} from './paths.js';
// Transport zonder toegang tot het muntensaldo of de Rekenhuis-opslag.
// De ontvanger berekent, bewaart en bevestigt de beloning zelfstandig.
export function deliverResult(result,{timeout=12000}={}){
 return new Promise((resolve,reject)=>{
  if(location.origin==='null'){reject(Error('Open Rekenlab via de website om munten te ontvangen.'));return;}
  const requestId=crypto.randomUUID(),frame=document.createElement('iframe');
  frame.hidden=true;frame.title='Resultaat overdragen aan Rekenhuis';
  const origin=location.origin;
  let sent=false;
  function finish(error,value){clearTimeout(timer);removeEventListener('message',message);frame.remove();if(error)reject(error);else resolve(value);}
  function message(event){
   if(event.origin!==origin||event.source!==frame.contentWindow)return;
   const data=event.data;
   if(data?.type==='rekenhuis:ready:v1'&&!sent){sent=true;frame.contentWindow.postMessage({type:'rekenhuis:submit:v1',requestId,result},origin);}
   if(data?.type!=='rekenhuis:receipt:v1'||data.requestId!==requestId||data.sessionId!==result.sessionId)return;
   if(!data.ok){finish(Error(data.message||'De overdracht is niet bevestigd.'));return;}
   const r=data.receipt;
   if(!r||r.sessionId!==result.sessionId||!Number.isSafeInteger(r.total)||r.total<0||!Number.isSafeInteger(r.mastery)||r.mastery<0){finish(Error('De ontvangstbevestiging is ongeldig.'));return;}
   finish(null,data);
  }
  const timer=setTimeout(()=>finish(Error('Rekenhuis heeft de overdracht nog niet bevestigd. Probeer het opnieuw.')),timeout);
  addEventListener('message',message);
  frame.src=new URL('../rekenhuis/ontvangst.html',labRoot).href;
  document.body.append(frame);
 });
}
