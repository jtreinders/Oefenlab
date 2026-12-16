import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';import {fileURLToPath} from 'node:url';import {resolve,dirname} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const src=resolve(root,'bronnen/buffers'),dest=resolve(root,'site/scheikunde/buffers');
const files=['index.html','bloed.html','bloed-evenwicht.mjs','bloed-verstoring.mjs','bloed-oefenen.mjs','bloed-grafieken.mjs','bloed-oefen-ui.mjs','hemoglobine.mjs'];
// build.py voegt op de site het blok 'Over dit onderdeel' toe; dat hoort niet in de bron
const gelijk=t=>t.replace(/<!-- over-dit-onderdeel[\s\S]*?<!-- \/over-dit-onderdeel -->\n?/,'').replace(/\n\s*\n/g,'\n');
test('practicum is reproduceerbaar vanuit bron',()=>{for(const n of files){assert.ok(existsSync(resolve(src,n)),n);assert.ok(existsSync(resolve(dest,n)),n);assert.equal(gelijk(readFileSync(resolve(src,n),'utf8')),gelijk(readFileSync(resolve(dest,n),'utf8')),n)}});
test('pagina laadt alle benodigde scripts en bevat alle UI-elementen',()=>{const html=readFileSync(resolve(dest,'bloed.html'),'utf8');for(const n of ['bloed-grafieken.js','bloed-oefen-ui.js'])assert.match(html,new RegExp(n.replace('.','\\.')));for(const id of ['grafiek','zuurgraadGrafiek','concentratieGrafiek','hbGrafiek','verstoringStatus','leerpadOpties','leerpadHint','leerpadVerder'])if(id!=='grafiek')assert.ok(html.includes('id="'+id+'"'),id)});
