// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {receiveResult} from './transactions.js';
const origin=location.origin;
// Exacte origin én het inbeddende venster; nooit '*' en geen data uit URL's.
if(parent!==window&&origin!=='null'){
 let busy=false;
 addEventListener('message',async event=>{
  if(event.origin!==origin||event.source!==parent||event.data?.type!=='rekenhuis:submit:v1'||busy)return;
  const {requestId,result}=event.data;
  if(typeof requestId!=='string'||requestId.length>100)return;
  busy=true;
  try{
   const {result:processed}=await receiveResult(localStorage,result);
   parent.postMessage({type:'rekenhuis:receipt:v1',requestId,sessionId:result.sessionId,ok:true,...processed},origin);
  }catch(error){parent.postMessage({type:'rekenhuis:receipt:v1',requestId,sessionId:result?.sessionId,ok:false,message:error.message},origin);}
  finally{busy=false;}
 });
 parent.postMessage({type:'rekenhuis:ready:v1'},origin);
}
