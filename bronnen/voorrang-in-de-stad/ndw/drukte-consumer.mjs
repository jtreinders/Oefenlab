// Pure, optional adapter. Does not change the game's app.js or spawn system.
const CLASSES=new Set(['snelweg','hoofdweg','wijkweg']);
const LEVELS=new Set(['rustig','normaal','druk']);
const FALLBACK={status:'simulatie',drukte:'normaal',bron:'simulatie',reden:'Geen actuele verkeersgegevens'};
function validTime(t,now) {const x=typeof t==='string'?Date.parse(t):NaN;return Number.isFinite(x) && x<=now+30000 && x>=now-300000;}
export function kiesDrukte(cache,gebied,wegtype,{now=Date.now(),handmatig='normaal',actueel=false,kaartSha256=null}={}) {
  const basis=LEVELS.has(handmatig)?handmatig:'normaal';
  if(!actueel)return {status:'handmatig',drukte:basis,bron:'simulatie'};
  const fallback={...FALLBACK,drukte:basis};
  if(!CLASSES.has(wegtype)||!cache||cache.schema!==1||cache.geschat!==true||cache?.bron?.naam!=='NDW'||!validTime(cache.publicatieTijd,now))return fallback;
  const expires=typeof cache.vervaltOp==='string'?Date.parse(cache.vervaltOp):NaN;
  if(!Number.isFinite(expires)||expires<now||expires>now+330000)return fallback;
  const deel=Object.hasOwn(cache.gebieden??{},gebied)?cache.gebieden[gebied]:null;
  if(!/^[a-f0-9]{64}$/.test(kaartSha256??'')||deel?.kaartSha256!==kaartSha256)return fallback;
  const info=deel?.wegen?.[wegtype];
  if(!info||info.status!=='geschat'||!LEVELS.has(info.drukte)||!['redelijk','beperkt'].includes(info.vertrouwen)||
     !Number.isInteger(info.meetlocaties)||info.meetlocaties<3||!Number.isInteger(info.dekkingCellen)||info.dekkingCellen<3||
     !validTime(info.metingenVan,now)||!validTime(info.metingenTot,now)||Date.parse(info.metingenVan)>Date.parse(info.metingenTot))return fallback;
  return {status:'geschat',drukte:info.drukte,bron:'NDW',vertrouwen:info.vertrouwen,meetlocaties:info.meetlocaties,metingenTot:info.metingenTot,vervaltOp:cache.vervaltOp};
}
// Same-origin fixed endpoint only; do not make real NDW calls in browsers.
// Failure leaves the existing simulation/handmatige controls usable.
export async function laadDrukte({fetcher=globalThis.fetch,signal}={}) {
  const controller=new AbortController();
  const cancel=()=>controller.abort();
  if(signal?.aborted)return null;
  signal?.addEventListener('abort',cancel,{once:true});
  const timer=setTimeout(cancel,10000);
  try {
    const response=await fetcher('./drukte.php',{signal:controller.signal,credentials:'omit',cache:'no-cache'});
    if(!response.ok||!/^application\/(?:[\w.+-]*\+)?json(?:\s*;|\s*$)/i.test(response.headers?.get('content-type')||''))return null;
    const data=await response.json();
    return data&&data.schema===1&&data.geschat===true&&data?.bron?.naam==='NDW'?data:null;
  } catch{return null;} finally {clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
}
