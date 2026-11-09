import { safetyAllowed, inspectSafety } from './safety.mjs';
export const qualityLevels = {
  teacher: 'Alleen door docent gecontroleerd',
  ai: 'Door AI of docent gecontroleerd',
  experimental: 'Experimentele zinnen toestaan',
};
export const qualityDescriptions = {
  teacher: 'Deze zinnen zijn inhoudelijk door een docent goedgekeurd.',
  ai: 'Deze zinnen zijn door AI beoordeeld. Er kunnen nog fouten voorkomen.',
  experimental: 'Deze zinnen zijn automatisch gecontroleerd, maar nog niet inhoudelijk goedgekeurd. Er kunnen fouten voorkomen.',
};
const primes = []; for (let v=2; primes.length<64; v++) if (!primes.some(p=>v%p===0)) primes.push(v);
const shaK = primes.map(p => (Math.cbrt(p)%1*2**32)>>>0);
const shaH = primes.slice(0,8).map(p => (Math.sqrt(p)%1*2**32)>>>0);

// SHA-256 over UTF-8: ook synchroon beschikbaar bij iedere laatste toelatingscontrole.
export function digest(value) {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  const n = Math.ceil((bytes.length + 9) / 64) * 64, data = new Uint8Array(n);
  data.set(bytes); data[bytes.length] = 128;
  const view = new DataView(data.buffer);
  view.setUint32(n - 4, bytes.length * 8);
  const k=shaK, h=[...shaH];
  const rotr=(v,n)=>(v>>>n)|(v<<(32-n));
  for(let off=0;off<n;off+=64){
    const w=new Uint32Array(64);
    for(let i=0;i<16;i++)w[i]=view.getUint32(off+i*4);
    for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=(w[i-16]+(rotr(a,7)^rotr(a,18)^(a>>>3))+w[i-7]+(rotr(b,17)^rotr(b,19)^(b>>>10)))>>>0;}
    let [a,b,c,d,e,f,g,j]=h;
    for(let i=0;i<64;i++){
      const t1=(j+(rotr(e,6)^rotr(e,11)^rotr(e,25))+((e&f)^(~e&g))+k[i]+w[i])>>>0;
      const t2=((rotr(a,2)^rotr(a,13)^rotr(a,22))+((a&b)^(a&c)^(b&c)))>>>0;
      j=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
    }
    [a,b,c,d,e,f,g,j].forEach((v,i)=>h[i]=(h[i]+v)>>>0);
  }
  return h.map(v=>v.toString(16).padStart(8,'0')).join('');
}
export function payloadHash(s) {
  const { admission, ...payload } = s;
  return digest(payload);
}
const cache = new WeakMap(), sealed = new WeakSet();
export function freezeSentence(s) {
  if(s && typeof s === "object" && !sealed.has(s)) {Object.values(s).forEach(freezeSentence);Object.freeze(s);sealed.add(s);}
  return s;
}
export function admitted(s, level = 'ai', topic) {
  if (!Object.hasOwn(qualityLevels, level) || (topic && !s.supportedTopics?.includes(topic))) return false;
  const a=s.admission;
  const integrity = cache.has(s) ? cache.get(s) : !!a && a.payloadHash === payloadHash(s) && safetyAllowed(s.text,a.safety);
  if (sealed.has(s)) cache.set(s,integrity);
  if (!a || !a.technical || !integrity || !a.safety?.rulesPassed ||
      ['rejected','flagged','retired'].includes(a.status) || a.aiRejected || a.teacherRejected) return false;
  const topics=topic?[topic]:(s.supportedTopics || []);
  return topics.some(t=>{
    const part=a.topics?.[t];
    if(part && (!part.available || part.teacherRejected || part.aiRejected))return false;
    if(level==='experimental')return true;
    const teacher=part?part.teacherApproved:a.teacherApproved;
    const ai=part?part.aiApproved:a.aiApproved;
    return (a.teacherApproved===true && teacher===true) || (level==='ai' && a.aiApproved===true && ai===true && a.safety.independent===true && a.safety.status==='safe');
  });
}
export function defaultQuality(bank) {
  // Voldoende = alle 27 onderwerp/niveaucellen kunnen een reeks van 10 leveren.
  const ids=['pv','wg','og','lv','mv','zn','lw','bn','vn'];
  return ['1F','2F','3F'].every(l=>ids.every(t=>new Set(bank.sentences.filter(s=>s.level===l && s.supportedTopics.includes(t) && admitted(s,'ai',t)).map(s=>s.fingerprint)).size>=10)) ? 'ai' : 'experimental';
}
export { inspectSafety };
