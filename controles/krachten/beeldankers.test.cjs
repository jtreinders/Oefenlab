const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const map=path.join(__dirname,'../../site/natuurkunde/krachten');
const B=require(path.join(map,'krachten-beeldlaag.js'));
const original='<path d="M1 1L2 2"/>';
test('alle beelden passen in het tekenveld en behouden hun ankers',()=>{
  for(const [name,v] of Object.entries(B.specs)){
    assert.deepEqual(B.project(name,...v.pixel),{x:v.model[0],y:v.model[1]});
    if(v.tweede){
      const o=B.project(name,...v.tweede[0]);
      assert.ok(Math.abs(o.x-v.tweede[1][0])<0.001&&Math.abs(o.y-v.tweede[1][1])<0.001);
    }
    const a=B.project(name,0,0),b=B.project(name,579,385);
    assert.ok(a.x>=300&&a.y>=62&&b.x<=900&&b.y<=580,[name,a.x,a.y,b.x,b.y].join(' '));
    assert.match(B.omhul(name,original),/data-krachten-schema="">.*pointer|data-krachten-schema="">.*<image/);
    const photo=fs.readFileSync(path.join(map,'beeld','kracht-'+name+'.webp'));
    assert.equal(photo.toString('ascii',8,12),'WEBP');
  }
  assert.equal(B.omhul('helling',original),original);
});
test('nieuwe beeldlagen leveren geen eigen krachtpijlen of antwoordmarkeringen',()=>{
  const text=original;
  const scenes=[B.sleep('slee',text,30),B.sleep('sleepauto',text,25),
    B.helling(text,25,{Z:{x:597,y:362},P:{x:644.1,y:340},u:[.906,-.423]}),
    B.boot(text,0),B.waterbol(text),B.parachute(text),
    ...Array.from({length:9},(_,i)=>B.beeldenEffect(i,text)),
    B.polen(text,true,'N','Z'),B.polen(text,false,'+','−')];
  for(const scene of scenes){
    assert.ok(scene.includes(text),'SVG-terugval');
    assert.match(scene,/data-krachten-modern="" aria-hidden="true" visibility="hidden"/);
    assert.doesNotMatch(scene,/p-lijn|p-kop|data-antwoord|uitwerking/);
    const urls=Array.from(scene.matchAll(/data-krachten-raster="(beeld\/[a-z-]+\.webp)"/g),x=>x[1]);
    assert.ok(urls.length);
    for(const url of urls)assert.equal(fs.readFileSync(path.join(map,url)).toString('ascii',8,12),'WEBP');
  }
});
test('trekogen, bolkern en parachute zijn op de bestaande modelpunten geijkt',()=>{
  assert.deepEqual(B.ankerProject('slee',428,185),{x:610,y:411});
  assert.deepEqual(B.ankerProject('sleepauto',468,245),{x:660,y:370});
  assert.deepEqual(B.ankerProject('verzwaarde-bol',278,218),{x:600,y:330});
  const kern=B.ankerProject('verzwaarde-bol',244,247);
  assert.ok(Math.hypot(kern.x-578,kern.y-348)<1);
  assert.deepEqual(B.ankerProject('parachutist',289,11),{x:600,y:235});
  assert.deepEqual(B.ankerProject('parachutist',289,235),{x:600,y:440});
  assert.match(B.sleep('slee',original,30),/x1="610" y1="411" x2="718\.253" y2="348\.5"/);
  assert.match(B.sleep('sleepauto',original,0),/x1="660" y1="370" x2="810" y2="370"/);
});
test('één romp schuift met diepgang onder een vaste waterlijn',()=>{
  const s=B.boot(original,0), d=B.boot(original,16);
  assert.match(s,/data-kt-romp="" transform="translate\(0 0\)"/);
  assert.match(d,/data-kt-romp="" transform="translate\(0 16\)"/);
  for(const v of [s,d]){
    assert.match(v,/class="f-water" x="400" y="340"/);
    assert.equal((v.match(/kracht-boot-romp.webp/g)||[]).length,1);
  }
  assert.deepEqual(B.ankerProject('boot-romp',256,286),{x:600,y:362});
});
test('veerunster heeft twee gelijke schalen; opgaven tonen geen voorbeeldwaarde',()=>{
  const v=require(path.join(map,'krachten-veerunster.js'));
  const scène=v(false), voorbeeld=v(true);
  for(let i=0;i<=50;i++){
    assert.equal((scène.match(new RegExp('data-ni="'+i+'"','g'))||[]).length,2);
  }
  assert.doesNotMatch(scène,/2,4 N|#bc2940/);
  assert.match(voorbeeld,/Voorbeeld: 2,4 N/);
  assert.equal((voorbeeld.match(/L78 186/g)||[]).length,2);
});
