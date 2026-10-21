// Sprite-extractie en verliesloze uitvoer van de gegenereerde bewerkbron; geen hostingbouwstap.
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),sharp=require('sharp');
const root=path.resolve(__dirname,'../../..'),target=path.join(root,'site/wiskunde/rekenhuis/assets/tree-quality');
async function main(){
 await fs.mkdir(target,{recursive:true});
 const source=await fs.readFile(path.join(__dirname,'boom-4c-bron.png')),meta=await sharp(source).metadata();
 assert.equal(meta.width,1262);assert.equal(meta.height,1246);assert.ok(meta.hasAlpha);
 // Geregistreerde wortelcontactpunten in de vier broncellen. Geen CSS-rotatie of vervorming.
 const anchors=[[328,588],[317,591],[321,570],[324,572]],crowns=[20,19,4,4],views=[];
 for(let r=0;r<4;r++){
  const cell={left:r%2*631,top:Math.floor(r/2)*623,width:631,height:623};
  const raw=await sharp(source).extract(cell).raw().toBuffer(),png=await sharp(raw,{raw:{width:631,height:623,channels:4}}).png().toBuffer();
  const webp=await sharp(raw,{raw:{width:631,height:623,channels:4}}).webp({lossless:true,effort:6}).toBuffer();
  const decoded=await sharp(webp).raw().toBuffer();
  for(let p=0;p<raw.length;p+=4){assert.equal(decoded[p+3],raw[p+3]);if(raw[p+3])assert.ok(decoded.subarray(p,p+3).equals(raw.subarray(p,p+3)),'WebP moet alle zichtbare kleuren behouden');}
  const scale=160/(anchors[r][1]-crowns[r]),file=`garden-tree-${r}.webp`;
  await fs.writeFile(path.join(target,file),webp);
  views.push({rotation:r,href:'assets/tree-quality/'+file,size:{width:631*scale,height:623*scale},anchor:{x:anchors[r][0]*scale,y:anchors[r][1]*scale-40},source:cell,root:anchors[r],crownY:crowns[r],bytes:webp.length,pngBytes:png.length,decodedRgbaBytes:631*623*4,sha256:crypto.createHash('sha256').update(webp).digest('hex')});
 }
 const manifest={version:1,catalogId:'garden-tree',logical:{width:2,depth:2,height:160,root:{x:0,y:40}},sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),views};
 await fs.writeFile(path.join(target,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
 await fs.writeFile(path.join(root,'site/wiskunde/rekenhuis/tree-assets.mjs'),'// Gegenereerde presentatiegegevens; zie bronnen/rekenhuis/visueel/build-tree.cjs.\nexport const treeViews='+JSON.stringify(views.map(({rotation,href,size,anchor})=>({rotation,href,size,anchor})),null,2)+';\n');
 console.log(views.map(v=>({rotation:v.rotation,webp:v.bytes,png:v.pngBytes,rgba:v.decodedRgbaBytes}))); 
}
main().catch(e=>{console.error(e);process.exitCode=1;});
