import {test} from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const src=await readFile(new URL('../../../site/voorrang-in-de-stad/live-tekst.js',import.meta.url));const {liveLeerlingTekst:f}=await import('data:text/javascript;base64,'+src.toString('base64'));
const ok={eerst:1,fout:0,verouderd:false,wacht:0,bruikbaar:true,achterstand:240,bronAantal:98765,geschikt:87654,r:new Map()};
test('uit, ophalen, wachten, verouderd, fout, geen positie',()=>{
 assert.equal(f(null,0,0),'Zet aan om echte bussen en trams te zien, met vertraging.');
 for(const L of [{...ok,eerst:0}, {...ok,wacht:22,bruikbaar:false}])assert.match(f(L,0,0),/worden opgehaald\. Tot die tijd zie je nagemaakt verkeer\./);
 for(const L of [{...ok,verouderd:true},{...ok,eerst:0,fout:1,verouderd:true},{...ok,bruikbaar:false},ok])assert.equal(f(L,0,0),'Er zijn nu geen echte bussen of trams te zien. Je ziet nagemaakt verkeer.');
});
test('echte aantallen enkelvoud/meervoud en werkelijk geschatte vertraging',()=>{
 assert.equal(f(ok,17,0),'17 echte bussen op de kaart. Je ziet ze ongeveer 4 minuten later.');
 assert.equal(f(ok,1,0),'1 echte bus op de kaart. Je ziet deze bus ongeveer 4 minuten later.');
 assert.equal(f(ok,0,1),'1 echte tram op de kaart. Je ziet deze tram ongeveer 4 minuten later.');
 assert.equal(f(ok,2,1),'2 echte bussen en 1 echte tram op de kaart. Je ziet ze ongeveer 4 minuten later.');
 assert.equal(f({...ok,achterstand:60},1,2),'1 echte bus en 2 echte trams op de kaart. Je ziet ze ongeveer 1 minuut later.');
 assert.match(f({...ok,achterstand:25},0,2),/minder dan 1 minuut later/);assert.match(f({...ok,achterstand:NaN},0,2),/met vertraging/);
 for(const [b,t] of [[17,2],[0,0],[1,1]])assert.doesNotMatch(f(ok,b,t),/routekoppeling|afspeelbuffer|bronstand|98765|87654|meldingen/i);
});
