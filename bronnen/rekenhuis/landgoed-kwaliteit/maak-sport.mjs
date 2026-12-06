import {sportBeeld} from './sport.mjs';
import {tribuneBeeld} from './tribune.mjs';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const target=process.argv[2];
mkdirSync(target,{recursive:true});
const svg=art=>'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="768" viewBox="-512 -240 1024 768">'+art+'</svg>';
for(const [id,render] of [['voetbalveld',sportBeeld],['tribune',tribuneBeeld]])
 for(let fase=1;fase<=3;fase++)for(let r=0;r<4;r++)
  writeFileSync(join(target,id+'-'+fase+'-'+r+'.svg'),svg(render(fase,r)));

for(let r=0;r<4;r++)writeFileSync(join(target,'tribune-open-'+r+'.svg'),svg(tribuneBeeld(3,r,false)));
