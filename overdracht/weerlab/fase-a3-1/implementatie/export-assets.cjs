// Reproduceer registratie en WebP's vanuit de bewaarde generatie-originelen.
const fs=require('fs'),path=require('path'),sharp=require('sharp');
const root=path.resolve(__dirname,'../../../..'),src=path.join(__dirname,'originelen');
const dst=path.join(root,'bronnen/weerlab/beeld');
(async()=>{
 await sharp(path.join(src,'begroeiing-atlas.png')).webp({quality:88}).toFile(path.join(dst,'assets/begroeiing-atlas.webp'));
 await sharp(path.join(src,'relief.png')).webp({quality:90}).toFile(path.join(dst,'assets/relief-gematigd.webp'));
 const {data,info}=await sharp(path.join(src,'relief.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const top=[];
 for(let x=100;x<1672;x+=8){let y=140;while(y<825&&data[(y*info.width+x)*4+3]<160)y++;top.push([390+(x-100)/1572*1210,140+(y-140)/684*620]);}
 fs.writeFileSync(path.join(dst,'relief-data.mjs'),'// Afgeleid van de alpha-contour; schematische registratie, geen modelprofiel.\nexport const CONTOUR='+JSON.stringify(top)+';\n');
})().catch(e=>{console.error(e);process.exitCode=1;});
