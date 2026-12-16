import test from 'node:test';import assert from 'node:assert/strict';
import {STAPPEN} from './bloed-uitleg.mjs';import {evenwicht,KZ_SCHIJNBAAR} from './bloed-evenwicht.mjs';import {verstoring} from './bloed-verstoring.mjs';import {verzadiging} from './hemoglobine.mjs';
import {STAPPEN as OEF} from './bloed-oefenen.mjs';
const nl=(x,d)=>x.toFixed(d).replace('.',',');
test('getallen in de uitleg kloppen met het model',()=>{
 const a=evenwicht(0),b=evenwicht(.01);
 assert.ok(STAPPEN[0].f.includes(`${nl(a.b*1e3,0)} mmol/L en [CO₂*] = ${nl(a.co2*1e3,1)} mmol/L`));
 assert.ok(STAPPEN[1].f.includes(nl(KZ_SCHIJNBAAR*1e7,1)+' × 10⁻⁷'));
 assert.ok(STAPPEN[2].f.includes(`Q = ${nl(verstoring(.01).directRelatief,2)} ×`));
 assert.ok(STAPPEN[3].f.includes(`${nl(a.h*1e8,1)} × 10⁻⁸ → ${nl(b.h*1e7,1)} × 10⁻⁷`)&&STAPPEN[3].f.includes(`${nl(a.pH,2)} → ${nl(b.pH,2)}`));
 assert.ok(b.h/a.h>9&&b.h/a.h<9.6);
 assert.ok(STAPPEN[4].f.includes(`${nl(b.b,4)} / ${nl(b.co2,4)} = ${nl(b.h*b.b/b.co2*1e7,1)}`));
 const v=(p,h)=>nl(verzadiging(p,h).fractie*100,0)+'% bezet';
 assert.ok(STAPPEN[5].f.includes(v(100,7.4))&&STAPPEN[6].f.includes(v(40,7.4))&&STAPPEN[6].f.includes(v(40,7.2)));
});
test('elke foute keuze in het leerpad heeft een eigen uitleg en elke stap een beeld',()=>{
 for(const s of OEF){s.opties.forEach((_,i)=>{if(i!==s.goed)assert.ok(s.fout[i]);});assert.ok(s.beeld&&s.na);}
});
