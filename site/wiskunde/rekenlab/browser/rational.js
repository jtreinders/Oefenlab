// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Exacte rationale rekenkunde; begrensde invoer, BigInt-tussenproducten.
export const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;};
export function rational(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Noemer is nul');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
export const add=(a,b)=>rational(a.n*b.d+b.n*a.d,a.d*b.d);
export const sub=(a,b)=>rational(a.n*b.d-b.n*a.d,a.d*b.d);
export const equal=(a,b)=>!!a&&!!b&&a.n*b.d===b.n*a.d;
export const compare=(a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0;
export const text=a=>a.d===1n?String(a.n):`${a.n}/${a.d}`;
export function parse(raw){
  if(!['string','number'].includes(typeof raw))return null;
  let s=String(raw).trim().replace(/−/g,'-').replace(',','.');if(s.length>80)return null;
  let m=/^([+-]?)(\d{1,15})\s+(\d{1,15})\s*\/\s*(\d{1,15})$/.exec(s);
  if(m){if(BigInt(m[4])===0n||BigInt(m[3])>=BigInt(m[4]))return null;return rational((m[1]==='-'?-1n:1n)*(BigInt(m[2])*BigInt(m[4])+BigInt(m[3])),m[4]);}
  if(/^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:\.\d{1,12})?$/.test(s))s=s.replace(/[ \u00a0\u202f]/g,'');
  m=/^([+-]?\d{1,15})\s*\/\s*([+-]?\d{1,15})$/.exec(s);if(m)return BigInt(m[2])?rational(m[1],m[2]):null;
  m=/^([+-]?)(\d{1,15})(?:\.(\d{1,12}))?$/.exec(s);if(!m)return null;
  return rational((m[1]==='-'?-1n:1n)*BigInt(m[2]+(m[3]||'')),10n**BigInt((m[3]||'').length));
}
export function reducedNotation(raw){const m=/^([+−-]?\d+)\s*\/\s*(\d+)$/.exec(String(raw).trim());return !!m&&BigInt(m[2])>0n&&gcd(BigInt(m[1].replace('−','-')),BigInt(m[2]))===1n;}
