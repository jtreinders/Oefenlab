const fs=require('fs'),cp=require('child_process'),vm=require('vm'),assert=require('assert/strict');
const base='89ebe1cf48c52d7b82f258ecf80f25d707c6e8a1';
function catalog(source){const ctx={window:{}};vm.runInNewContext(source,ctx);return JSON.parse(JSON.stringify(ctx.window))}
const before=catalog(cp.execFileSync('git',['show',base+':site/onderdelen.js'],{encoding:'utf8'}));
const after=catalog(fs.readFileSync('site/onderdelen.js','utf8'));
assert.equal(after.ONDERDELEN.length,before.ONDERDELEN.length);
for(let i=0;i<before.ONDERDELEN.length;i++){
 const old=before.ONDERDELEN[i],now=after.ONDERDELEN[i];
 assert.deepEqual(now,{...old,vak:old.vak==='wiskunde'&&old.onderwerp==='rekenen'?'rekenen':old.vak});
}
assert.equal(after.SITE.voettekst,before.SITE.voettekst);
const expected=['site/homepage-niveaus.js','site/homepage.js','site/index.html','site/onderdelen.js','site/ontwerp/tests/LEESMIJ.md','site/ontwerp/tests/homepage-b.cjs','site/terug.js'];
const changed=cp.execFileSync('git',['diff',base,'--name-only','--','site'],{encoding:'utf8'}).trim().split('\n');
assert.deepEqual(changed.sort(),expected.sort());
for(const subject of before.VAKKEN){
 const next=after.VAKKEN.find(x=>x.id===subject.id);
 assert.deepEqual(next,{...subject,onderwerpen:subject.id==='wiskunde'?subject.onderwerpen.filter(t=>t.id!=='rekenen'):subject.onderwerpen});
}
const report={base,passed:true,catalogEntries:after.ONDERDELEN.length,moved:after.ONDERDELEN.filter(x=>x.vak==='rekenen').map(x=>({title:x.titel,url:x.bestand})),unchanged:'Alle overige catalogusvelden, bestaande vakken/kleuren, bronvermeldingen en alle sitebestanden buiten de zeven toegestane homepage-/catalogus-/testbestanden zijn bytegelijk aan main. Inclusief apps, beelden, fonts, Straling, Reflections, leeromgeving en Formulelab.',changed};
fs.writeFileSync('overdracht/homepage-b-releasekandidaat/catalogusregressie.json',JSON.stringify(report,null,2)+'\n');console.log('PASS catalogus- en bestandsbehoud tegenover nieuwste main '+base);
