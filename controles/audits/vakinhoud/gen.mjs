// gebruik: node gen.mjs <model.js> [n] [filter]
const [,, pad, n='300', filt=''] = process.argv;
const M = await import(pad.startsWith('/')?pad:process.cwd()+'/'+pad);
const short=(o,L=260)=>{try{return JSON.stringify(o,(k,v)=>typeof v==='function'?'ƒ':(typeof v==='string'&&v.length>140?v.slice(0,140)+'…':v)).slice(0,L)}catch(e){return String(o).slice(0,L)}};
console.log('exports:',Object.keys(M).join(' ').slice(0,900));
for(const k of Object.keys(M)){ if(!/^(gen|maak|nieuwe|vraag)/i.test(k)||typeof M[k]!=='function'||(filt&&!k.includes(filt)))continue;
  let err=0,bad=0,seen=new Set(),samples=[];
  for(let i=0;i<+n;i++){ try{const g=M[k](); const s=short(g,4000); if(/null|NaN|undefined|Infinity/.test(s))bad++; seen.add(s); if(samples.length<2&&!samples.includes(s))samples.push(s);}catch(e){err++; if(err===1)console.log('  FOUT',k,String(e).slice(0,120));} }
  console.log(`## ${k}: fouten ${err}, verdacht ${bad}, verschillend ${seen.size}/${n}`); for(const s of samples)console.log('   ',s.slice(0,330));
}
