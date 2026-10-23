// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Een expliciete ontvanger voor Practice.summary() contract 1.0; geen afhankelijkheid van de generator.
const id = value => typeof value==='string' && value.length>0 && value.length<=200;
export function validateResult(s) {
 if(!s || s.contractVersion!=='1.0' || !id(s.sessionId) || !id(s.eventId) || !['completed','aborted'].includes(s.status) || !Array.isArray(s.results) || s.results.length>10 || !Array.isArray(s.firstMasteredSkills) || s.firstMasteredSkills.length>100 || !Array.isArray(s.events)) throw Error('Ongeldig of nog actief Rekenlab-resultaat.');
 if(s.events.length>200 || s.results.some(r=>!r||typeof r!=='object') || s.firstMasteredSkills.some(r=>!r||typeof r!=='object')) throw Error('Ongeldige resultaatgegevens.');
 const complete=s.status==='completed' && s.results.length===10;
 if((s.status==='completed' && !complete) || s.completedTen!==complete || s.allTenCorrect!==(complete && s.results.every(r=>r.correct===true))) throw Error('Reeksstatus en antwoorden spreken elkaar tegen.');
 for(const field of ['questionId','eventId']) if(new Set(s.results.map(r=>r[field])).size!==s.results.length) throw Error('Dubbele antwoordgebeurtenis.');
 for(const r of s.results) if(!id(r.eventId)||!id(r.questionId)||!id(r.skillId)||typeof r.correct!=='boolean'||typeof r.helped!=='boolean'||!['below','appropriate','above'].includes(r.difficultyRelation)||!Number.isInteger(r.tier)||r.tier<1||r.tier>5||!id(r.variant)) throw Error('Ongeldige antwoordgegevens.');
 for(const r of s.firstMasteredSkills) if(!id(r.eventId)||!id(r.skillId)||!Number.isFinite(r.at)) throw Error('Ongeldige beheersingsgebeurtenis.');
 if(new Set(s.events.map(e=>e?.eventId)).size!==s.events.length || new Set(s.firstMasteredSkills.map(e=>e.skillId)).size!==s.firstMasteredSkills.length || new Set(s.firstMasteredSkills.map(e=>e.eventId)).size!==s.firstMasteredSkills.length)throw Error('Dubbele resultaatgebeurtenissen.');
 for(const e of s.events) if(!e||!id(e.eventId)) throw Error('Ongeldige gebeurtenis.');
 return s;
}
export function simulate({correct=10,relation='appropriate',mastery=false}={}) {
 if(!Number.isInteger(correct)||correct<0||correct>10||!['below','appropriate','above'].includes(relation)) throw Error('Kies 0 tot 10 goede antwoorden en een geldig niveau.');
 const sessionId=crypto.randomUUID();
 return {contractVersion:'1.0',sessionId,eventId:sessionId+':completed',status:'completed',completedTen:true,allTenCorrect:correct===10,
 results:Array.from({length:10},(_,i)=>({eventId:sessionId+':a'+i,questionId:sessionId+':q'+i,skillId:'test.tafels',correct:i<correct,difficultyRelation:relation,tier:1,variant:'test',helped:false})),
 firstMasteredSkills:mastery?[{eventId:'test.tafels:first',skillId:'test.tafels',at:Date.now()}]:[],events:[]};
}
