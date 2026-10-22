// Reproduceerbare cel-export; bronnen blijven ongewijzigd. Sharp is alleen ontwikkelgereedschap.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),sharp=require('sharp');
const root=path.resolve(__dirname,'../../..'),out=path.join(root,'site/wiskunde/rekenhuis/assets/garden-quality');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function main(){
 const registry=JSON.parse(await fs.readFile(path.join(__dirname,'garden-4d/register.json'),'utf8'));await fs.mkdir(out,{recursive:true});const objects=[],runtime={};
 for(const spec of registry.objects){
  const file=path.join(__dirname,'garden-4d',spec.source),source=await fs.readFile(file),meta=await sharp(source).metadata();assert.ok(meta.hasAlpha,'RGBA-bron vereist');const views=[];
  for(let rotation=0;rotation<4;rotation++){
   const col=rotation%2,row=Math.floor(rotation/2),left=col*Math.floor(meta.width/2),top=row*Math.floor(meta.height/2),width=col?meta.width-left:Math.floor(meta.width/2),height=row?meta.height-top:Math.floor(meta.height/2);
   const sourceCell={left,top,width,height},original=await sharp(source).extract(sourceCell).ensureAlpha().raw().toBuffer();let minX=width,minY=height,maxX=0,maxY=0;
   for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(original[(y*width+x)*4+3]>220){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
   assert.ok(maxX>minX&&maxY>minY);const originalAnchor=[spec.anchors[rotation][0]*width,spec.anchors[rotation][1]*height],ground=spec.ground[rotation];
   const worldScale=Math.min(spec.worldWidth/(maxX-minX+1),(spec.height+ground[1])/(originalAnchor[1]-minY));assert.ok(worldScale>0);
   const resize=Math.min(1,spec.maxPixels[0]/width,spec.maxPixels[1]/height),pixelWidth=Math.round(width*resize),pixelHeight=Math.round(height*resize);
   const raw=await sharp(original,{raw:{width,height,channels:4}}).resize(pixelWidth,pixelHeight,{fit:'fill'}).raw().toBuffer();
   const webp=await sharp(raw,{raw:{width:pixelWidth,height:pixelHeight,channels:4}}).webp({lossless:true,effort:6}).toBuffer(),decoded=await sharp(webp).ensureAlpha().raw().toBuffer();let transparentPixels=0;
   for(let p=0;p<raw.length;p+=4){assert.equal(raw[p+3],decoded[p+3]);if(raw[p+3])assert.ok(raw.subarray(p,p+3).equals(decoded.subarray(p,p+3)),'Zichtbare RGB-pixels verliesloos');else transparentPixels++;}assert.ok(transparentPixels>raw.length/4*.1);
   const sourceAnchor=[originalAnchor[0]*pixelWidth/width,originalAnchor[1]*pixelHeight/height],scale=worldScale*width/pixelWidth,anchor={x:sourceAnchor[0]*scale-ground[0],y:sourceAnchor[1]*scale-ground[1]},size={width:pixelWidth*scale,height:pixelHeight*scale},href=`assets/garden-quality/${spec.id}-${rotation}.webp`;
   await fs.writeFile(path.join(out,`${spec.id}-${rotation}.webp`),webp);views.push({rotation,href,size,anchor,sourceCell,originalSourceAnchor:originalAnchor,sourceAnchor,ground,scale,pixelWidth,pixelHeight,bytes:webp.length,decodedRgbaBytes:raw.length,transparentPixels,sha256:hash(webp)});
  }
  objects.push({catalogId:spec.id,source:spec.source,sourceSha256:hash(source),views});runtime[spec.id]=views.map(({rotation,href,size,anchor})=>({rotation,href,size,anchor}));
 }
 await fs.writeFile(path.join(out,'manifest.json'),JSON.stringify({version:1,profile:'garden-4d',objects},null,2)+'\n');
 await fs.writeFile(path.join(root,'site/wiskunde/rekenhuis/garden-assets.mjs'),'// Gegenereerd met bronnen/rekenhuis/visueel/build-garden.cjs. Geen spelgegevens.\nexport const gardenViews='+JSON.stringify(runtime,null,2)+';\n');
 console.log(JSON.stringify(objects.map(o=>({id:o.catalogId,bytes:o.views.reduce((n,v)=>n+v.bytes,0),rgba:o.views.reduce((n,v)=>n+v.decodedRgbaBytes,0)})),null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
