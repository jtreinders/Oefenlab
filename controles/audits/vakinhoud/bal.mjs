import * as C from '../../../site/gedeeld/chemiegegevens.js';
function parse(f){const st=[{}];const re=/([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g;let m;while((m=re.exec(f))){if(m[1]){const t=st[st.length-1];t[m[1]]=(t[m[1]]||0)+(+m[2]||1);}else if(m[3])st.push({});else{const t=st.pop(),k=+m[5]||1,p=st[st.length-1];for(const e in t)p[e]=(p[e]||0)+t[e]*k;}}return st[0];}
function side(s){const tot={};for(let term of s.split(' + ')){term=term.replace(/\s*\((s|l|g|aq)\)/,'').trim();const m=term.match(/^(\d+)\s+(.*)$/);const n=m?+m[1]:1,f=m?m[2]:term;const p=parse(f);for(const e in p)tot[e]=(tot[e]||0)+n*p[e];if(!(f in C.STOF))console.log('geen naam:',f);}return tot;}
const bank=C.lesReactiebank();let n=0;
for(const g in bank)for(const r of bank[g]){n++;const [l,rr]=r[0].split(' -> ');const a=side(l),b=side(rr);if(JSON.stringify(Object.entries(a).sort())!==JSON.stringify(Object.entries(b).sort()))console.log('ONBALANS',g,r[0]);
 const co=[...r[0].matchAll(/(?:^|\+ |-> )(\d+) /g)].map(x=>+x[1]);const all=r[0].split(/ \+ | -> /).map(t=>{const m=t.match(/^(\d+) /);return m?+m[1]:1});const gcd=(x,y)=>y?gcd(y,x%y):x;if(all.reduce(gcd)>1)console.log('NIET KLEINST',r[0]);}
console.log('reacties',n);
// molmassa check van STOF met AM
