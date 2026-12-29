import fs from 'fs';import z from 'zlib';const S=(process.env.SPELMAP||'').replace(/\/*$/,'/'),M_=(process.env.TMPDIR||'/tmp')+'/spel-ex'+process.pid+'/';fs.mkdirSync(M_,{recursive:true});for(const f of ['verkeer.js','zeil.js','rijles.js','examen.js'])fs.writeFileSync(M_+f,fs.readFileSync(S+f));fs.writeFileSync(M_+'package.json','{"type":"module"}');
export const V=await import(M_+'verkeer.js');export const D=JSON.parse(z.gunzipSync(fs.readFileSync(S+'net.bin')));export const net=new V.Net(D);

export const M=M_;
