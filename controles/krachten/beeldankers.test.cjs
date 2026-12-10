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
