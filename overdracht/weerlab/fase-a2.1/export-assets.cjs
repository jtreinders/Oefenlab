const sharp=require('sharp');
const root=require('node:path').resolve(__dirname,'../../..')+'/';
(async()=>{
 const strip=await sharp(root+'overdracht/weerlab/fase-a2.1/originelen/kust-rivier.png').extract({left:0,top:580,width:1260,height:230}).resize(720,80).png().toBuffer();
 const layer=await sharp({create:{width:1600,height:900,channels:4,background:'#00000000'}}).composite([{input:strip,left:0,top:575}]).png().toBuffer();
 for(const h of [500,3000])await sharp(layer).webp({quality:92}).toFile(root+'bronnen/weerlab/beeld/assets/water-'+h+'.webp');
 const sea=await sharp(layer).extract({left:0,top:0,width:384,height:900}).png().toBuffer();
 await sharp({create:{width:1600,height:900,channels:4,background:'#00000000'}}).composite([{input:sea,left:0,top:0}]).webp({quality:92}).toFile(root+'bronnen/weerlab/beeld/assets/zee-kust.webp');
})();
