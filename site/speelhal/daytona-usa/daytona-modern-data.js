/* Reads only the existing same-origin course JSON. No fetched code is executed. */
(function(scope){
'use strict';
function assert(ok){if(!ok)throw new Error('Baaninformatie ontbreekt of heeft een onbekend formaat.');}
function decode(s,k){
 assert(typeof s==='string'&&s.length>0&&s.length<400000&&s.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(s));
 const bin=scope.atob(s);assert(bin.length%k===0);return bin;
}
function parse(html){
 assert(typeof html==='string'&&html.length<5000000);
 const re=/<script\b[^>]*>\s*window\.BANEN_DATA\s*=\s*(\{[\s\S]*?\})\s*;\s*<\/script\s*>/gi;
 const m=re.exec(html);assert(m&&!re.exec(html));
 const data=JSON.parse(m[1]);
 assert(data&&Object.keys(data).sort().join(',')==='0,1,2');
 const out={};
 for(const k of ['0','1','2']){
   const b=data[k];
   assert(b&&Object.keys(b).sort().join(',')==='f,lijn,q,t,tunnel,v');
   assert(Array.isArray(b.lijn)&&b.lijn.length>=700&&b.lijn.length<=10000);
   assert(b.lijn.every(p=>Array.isArray(p)&&p.length>=6&&p.length<=7&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<=10000)&&p[3]>=1&&p[3]<=120));
   assert(Array.isArray(b.tunnel)&&b.tunnel.length===b.lijn.length&&b.tunnel.every(x=>x===0||x===1));
   const v=decode(b.v,6), q=decode(b.q,8), t=decode(b.t,2), f=decode(b.f,1);
   assert(q.length===t.length*4&&t.length===f.length*2);
   for(let i=0;i<q.length;i+=2)assert(q.charCodeAt(i)+256*q.charCodeAt(i+1)<v.length/6);
   out[k]={v:b.v,q:b.q,t:b.t,f:b.f,lijn:b.lijn,tunnel:b.tunnel};
 }
 return out;
}
async function load(url){
 assert(url.origin===scope.location.origin);
 const c=new AbortController(),timer=scope.setTimeout(()=>c.abort(),18000);
 try{
   const r=await scope.fetch(url,{mode:'same-origin',credentials:'same-origin',redirect:'error',signal:c.signal});
   assert(r.ok&&/^text\/html\b/i.test(r.headers.get('content-type')||''));
   return parse(await r.text());
 }finally{scope.clearTimeout(timer);}
}
scope.DaytonaModernData={parse,load};
})(globalThis);
