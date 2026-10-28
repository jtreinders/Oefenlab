// Alleen offline export: echte schilderbeelden registreren en gelaagde masters bewaren.
// SHARP_MODULE mag naar een lokale installatie van sharp wijzen; niet nodig voor de demo.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {profiel,terreinhoogte} from '../../../bronnen/weerlab/kern/landschap.mjs';
const require=createRequire(import.meta.url),sharp=require(process.env.SHARP_MODULE||'sharp');
const dir=fileURLToPath(new URL('./assets/',import.meta.url));
await sharp(dir+'originelen/a1.3/zee-kust.png').trim().resize(420,54,{fit:'fill'}).extract({left:0,top:0,width:384,height:54}).extend({left:0,right:1216,top:596,bottom:250,background:{r:0,g:0,b:0,alpha:0}}).webp({quality:94}).toFile(dir+'zee-kust.webp');
for(const h of[500,3000]){const height=h===500?140:630;const painted=await sharp(dir+'originelen/a1.3/relief-'+h+'.png').trim().resize(1200,height,{fit:'fill'}).extend({left:232,right:168,top:660-height,bottom:240,background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();const pts=profiel(h).filter(p=>p.x>=12&&p.x<=40);const d='M384 650 '+pts.map(p=>'L'+p.x*32+' '+(650-p.h*.16)).join(' ')+' L1280 650Z';const mask=await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><path fill="white" d="${d}"/></svg>`)).png().toBuffer();await sharp(painted).composite([{input:mask,blend:'dest-in'}]).webp({quality:94}).toFile(dir+'relief-'+h+'.webp');}
for(const h of[500,3000]){
 // De geschilderde waterstrook registreren op een continu dalend talwegprofiel.
 const height=h===500?70:340;const{data,info}=await sharp(dir+'originelen/a1.3/water-'+h+'.png').trim().resize(400,height,{fit:'fill'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});const canvas=Buffer.alloc(1600*900*4);
 for(let x=0;x<400;x++){let ymin=height,ymax=0;for(let y=0;y<height;y++)if(data[(y*400+x)*4+3]>80){ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)}if(ymin>ymax)continue;const center=(ymin+ymax)/2;const target=650-terreinhoogte((384+x)/32,h)*.13;for(let y=0;y<height;y++){const yy=Math.round(target+y-center);if(yy<0||yy>=900)continue;data.copy(canvas,(yy*1600+x+384)*4,(y*400+x)*4,(y*400+x)*4+4)}}
 await sharp(canvas,{raw:{width:1600,height:900,channels:4}}).webp({quality:94}).toFile(dir+'water-'+h+'.webp');
}
for(const h of[500,3000]){const specs=h===500?[[870,240,80,625,'bos'],[1320,250,84,650,'vegetatie'],[1520,140,47,650,'bos']]:[[640,210,100,650,'bos'],[1130,200,96,650,'bos'],[1340,230,110,650,'vegetatie'],[1520,140,67,650,'bos']];const layers=[];
 for(const[cx,w,hh,foot,type]of specs){const input=await sharp(dir+'originelen/a1.3/'+type+'-'+h+'.png').trim().resize(w,hh,{fit:'fill'}).png().toBuffer();layers.push({input,left:Math.round(cx-w/2),top:foot-hh});}
 await sharp({create:{width:1600,height:900,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite(layers).webp({quality:94}).toFile(dir+'vegetatie-'+h+'.webp');}

await sharp(dir+'originelen/a1.3/bodem.png').trim().resize(1600,250,{fit:'fill'}).extend({left:0,right:0,top:650,bottom:0,background:{r:0,g:0,b:0,alpha:0}}).webp({quality:94}).toFile(dir+'bodem.webp');
for(const n of['regen','sneeuw'])await sharp(dir+'originelen/a1.3/'+n+'.png').resize(64,96,{fit:'fill'}).webp({quality:94}).toFile(dir+n+'.webp');
