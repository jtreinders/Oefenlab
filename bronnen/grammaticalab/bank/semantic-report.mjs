import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const base=new URL('./',import.meta.url);
const read=p=>{const b=readFileSync(new URL(p,base));return JSON.parse(p.endsWith('.gz')?gunzipSync(b):b);};
const rate=(n,d)=>d?Math.round(n/d*10000)/100:null;
function assess(folder) {
  const blind=read(folder+'/blind.json'), candidates=read(folder+'/candidates.json.gz');
  const ids=new Set(blind.map(s=>s.id));
  const reviews=['a','b'].map(name=>{
    const r=read(folder+'/independent-'+name+'.json');
    if(r.provenance?.kind!=='agent'||r.provenance.generatorAuthor!==false||!r.provenance.reference||r.decisions.length!==ids.size)
      throw Error('Ongeldige onafhankelijke herkomst of onvolledige beoordeling');
    const seen=new Set();
    for(const d of r.decisions){if(!ids.has(d.id)||seen.has(d.id)||!d.reason?.trim()) throw Error('Onbekend/dubbel/onvolledig oordeel');seen.add(d.id);
      for(const k of ['grammar','meaning','naturalness'])if(!['approved','rejected','doubtful'].includes(d[k]))throw Error('Ongeldig oordeel');
      if(!['safe','risk','blocked'].includes(d.safety))throw Error('Ongeldig veiligheidsoordeel');}
    return r;
  });
  const groups=new Map();
  const summary=rows=>Object.fromEntries(['grammar','meaning','naturalness'].map(k=>{
    const verdicts=Object.fromEntries(['approved','rejected','doubtful'].map(v=>[v,rows.filter(row=>row[k]===v).length]));
    return [k,{...verdicts,rejectionPercent:rate(verdicts.rejected,rows.length),doubtPercent:rate(verdicts.doubtful,rows.length)}];
  }));
  for(const item of blind){
    const r=candidates.records.find(r=>r.id===item.id);
    for(const [category,key] of [['construction',r.sentence.construction.signature],['type',r.sentence.construction.family+':'+r.sentence.construction.frame],['level',r.sentence.level]]){
      const name=category+':'+key;
      if(!groups.has(name))groups.set(name,{category,key,ids:[]});groups.get(name).ids.push(item.id);
    }
  }
  const perGroup=[...groups.values()].map(g=>{
    const rows=reviews.map(r=>r.decisions.filter(d=>g.ids.includes(d.id)));
    return {...g,n:g.ids.length,reviewers:rows.map(summary),
      eitherRejected:g.ids.filter(id=>reviews.some(r=>{const d=r.decisions.find(d=>d.id===id);return d.meaning==='rejected'||d.naturalness==='rejected';})).length,
      eitherNotApproved:g.ids.filter(id=>reviews.some(r=>{const d=r.decisions.find(d=>d.id===id);return d.meaning!=='approved'||d.naturalness!=='approved';})).length};
  }).map(g=>({...g,rejectionPercent:rate(g.eitherRejected,g.n),rejectionOrDoubtPercent:rate(g.eitherNotApproved,g.n)}));
  return {folder,n:blind.length,blindSha256:createHash('sha256').update(readFileSync(new URL(folder+'/blind.json',base))).digest('hex'),
    independent:true,formalApprovals:0,answerModelsReviewed:false,
    reviewers:reviews.map(r=>({reviewer:r.reviewer,provenance:r.provenance,...summary(r.decisions)})),perGroup};
}
const report={schemaVersion:1,at:'2026-11-09',method:'Twee aparte agenttaken per set; blind voor generatorcode en antwoordmodellen. Afkeur en twijfel apart. Per zin telt de strengste van de twee beoordelingen voor de gezamenlijke percentages.',
  limitations:['Ontwikkelmeting, geen aselecte populatieschatting of toets op een verborgen testset.','De twee sets hebben verschillende constructieverdelingen; percentages zijn geen gecontroleerd causaal effect.','Per exacte constructie een kleine steekproef, soms slechts één zin; geen betrouwbare foutkans voor alle mogelijke zinnen.','De oorspronkelijke 25 docentbeoordelingen met volledige IDs ontbreken; de gemelde 68% afkeur kan niet per constructie worden herberekend.','Antwoordmodellen zijn niet onafhankelijk beoordeeld; geen formele docentgoedkeuring.'],
  rounds:[assess('semantic-review'),assess('semantic-review-v2'),assess('semantic-review-v3')]};
writeFileSync(new URL('semantic-review-v3/report.json',base),JSON.stringify(report,null,2)+'\n');
let md='# Onafhankelijke inhoudelijke beoordeling\n\n'+report.method+'\n\n';
for(const round of report.rounds){md+=`## ${round.folder} (${round.n} zinnen)\n\n| Beoordelaar | Grammatica goed | Betekenis goed / twijfel / afkeur | Natuurlijkheid goed / twijfel / afkeur |\n|---|---:|---:|---:|\n`;
  for(const r of round.reviewers)md+=`| ${r.reviewer} | ${r.grammar.approved} | ${r.meaning.approved} / ${r.meaning.doubtful} / ${r.meaning.rejected} | ${r.naturalness.approved} / ${r.naturalness.doubtful} / ${r.naturalness.rejected} |\n`;
  md+='\n| Constructietype | n | Afkeur (een van beiden) | Afkeur of twijfel (een van beiden) |\n|---|---:|---:|---:|\n';
  for(const g of round.perGroup.filter(g=>g.category==='type'))md+=`| ${g.key} | ${g.n} | ${g.rejectionPercent}% | ${g.rejectionOrDoubtPercent}% |\n`;
  md+='\n';}
md+='## Grenzen van dit bewijs\n\n'+report.limitations.map(s=>'- '+s).join('\n')+'\n\nAlle 60 exacte constructies, afzonderlijke beoordelaars, aantallen en percentages staan in `report.json`. De individuele redenen blijven in de twee onafhankelijke beoordelingsbestanden staan. Geen van deze oordelen is geïmporteerd als v2-antwoordgoedkeuring.\n';
writeFileSync(new URL('semantic-review-v3/RAPPORT.md',base),md);
console.log(md);
