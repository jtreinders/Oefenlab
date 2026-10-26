import {Practice} from '../../site/wiskunde/rekenlab/session.mjs';
import {generate} from '../../site/wiskunde/rekenlab/generators.mjs';
import {skills} from '../../site/wiskunde/rekenlab/skills.mjs';
function answer(q){const a=q.answer;if(a.kind==='table')return a.values;if(a.kind==='coordinates')return a.points;if(a.kind==='graph')return {values:a.values,points:a.points,line:[a.points[0],a.points.at(-1)],scale:{...q.data.bounds,xStep:1,yStep:2}};if(a.kind==='sequence')return a.values.join(';');if(a.kind==='remainder')return `${a.quotient} rest ${a.remainder}`;if(a.denominator){const [n,d=1]=a.value.split('/').map(Number);return `${n*a.denominator/d}/${a.denominator}`;}return a.simplified&&!a.value.includes('/')?a.value+'/1':a.value;}
const report={purpose:'Reproduceerbare technische demonstratie; antwoorden komen uit het interne model, geen leerlingproef.',modules:[],adaptation:[]};
for(const module of ['A','B','C']){
 const p=new Practice();p.start({sessionId:'demo-'+module,skillIds:Object.keys(skills).filter(id=>skills[id].module===module),seed:20261020,now:1000});
 for(let i=0;i<10;i++){const q=generate(p.next(1000+i));p.submit(q.questionId,answer(q),1000+i);}
 report.modules.push({module,...p.summary()});
}
const p=new Practice();
for(let session=0;session<4;session++){
 p.start({sessionId:'demo-adaptive-'+session,skillIds:['a.mul'],seed:100+session,now:10000+session*10});
 for(let i=0;i<10;i++){const q=generate(p.next(10000+session*10+i)),r=p.submit(q.questionId,answer(q),10000+session*10+i);report.adaptation.push({questionId:q.questionId,tierBefore:q.tier,tierAfter:p.learner.skills['a.mul'].tier,decision:r.adaptation.decision,mastered:p.learner.skills['a.mul'].mastered,firstMastery:r.adaptation.firstMastery?.eventId??null});}
}
console.log(JSON.stringify(report,null,2));
