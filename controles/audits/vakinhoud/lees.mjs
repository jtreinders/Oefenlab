import fs from 'fs'; import path from 'path';
const roots=['natuurkunde','scheikunde','techniek/elektromotorlab']; const files=[];
const walk=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f); const st=fs.statSync(p); if(st.isDirectory())walk(p); else if(/\.js$/.test(f)&&!/min\.js$/.test(f)&&st.size<400000&&/export (function|const) (leesGetal|lees)\b/.test(fs.readFileSync(p,'utf8')))files.push(p)}};
roots.forEach(walk);
const T=[['12,5',12.5],['12.5',12.5],[' 12,5 ',12.5],['12,5 N',12.5],['1,25e3',1250],['1,25·10³',1250],['1,25 x 10^3',1250],['1,25×10^3',1250],['−3',-3],['-3',-3],['1 250',1250],['1.250',1.25],['+4',4],['3,0·10⁻⁴',3e-4],['0,5%',0.5]];
const res={};
for(const f of files){ let M; try{M=await import(process.cwd()+'/'+f)}catch(e){continue} const L=M.leesGetal||M.lees; const bad=[];
  for(const [t,w] of T){ let v; try{v=L(t)}catch(e){v='ERR'} if(typeof v==='object'&&v)v=v.waarde??v.v??v.getal??NaN; if(!(Math.abs(v-w)<=Math.abs(w)*1e-9)) bad.push(t.trim()+'→'+(Number.isNaN(v)?'geen getal':v)); }
  const k=bad.join('; '); (res[k]=res[k]||[]).push(f.replace(/\/(model|kern|vwo-model|inhoud|rekenen|oefenkern|redoxkern|energiekern|elektrokern)\.js$/,'').replace('natuurkunde/','n/').replace('scheikunde/','s/')); }
for(const [k,v] of Object.entries(res)) console.log(`${v.length} labs [${v.join(', ').slice(0,330)}]\n   niet gelezen als bedoeld: ${k||'(alles goed)'}`);
