import {Net,Wereld} from '../../../site/voorrang-in-de-stad/verkeer.js';import {Terrein} from '../../../site/voorrang-in-de-stad/terrein.js';import fs from 'node:fs';import zlib from 'node:zlib';import assert from 'node:assert/strict';
const D=JSON.parse(zlib.gunzipSync(fs.readFileSync(process.argv[2]))),n=new Net(D),w=new Wereld(n,42);w.mid=[-650,1350];w.vol();for(let i=0;i<60;i++)w.stap(1/60);
let remt=0,proeven=0;for(const v of w.v){assert.equal(w.noodrem(v),false);if(v.v<.5)continue;for(const af of [1,2,4,6,9,12]){const q=v.L.op(v.s+af),p=new Terrein('voet',[q.x,q.y,q.z],q.hoek);w.explorateur=p;proeven++;if(w.noodrem(v))remt++;w.explorateur=null;assert.equal(w.noodrem(v),false);}}
console.log({omgevingsvoertuigen:w.v.length,proeven,remt});assert.ok(remt>0);assert.equal(w.speler,null);
