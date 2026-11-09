import nouns from "./lexicon/nouns.mjs";
import adjectives from "./lexicon/adjectives.mjs";
// Een gebeurtenis specificeert deelnemers en voorwerpen binnen één situatie.
// Geen runtimebeoordeling: deze gegevens zijn schrijfregels, geen onafhankelijke review.
export const SEMANTIC_VERSION = 'scenario-nl-3';
// Alleen kenmerken die in deze kleine situaties iets concreets toevoegen.
// Geen willekeurige karaktereigenschappen bij personen of kleur bij teksten.
const usefulAdjectives = {
  verhaal:['spannend','kort'], artikel:['helder','kort'], hoofdstuk:['kort'],
  boek:['dik','spannend'], schrift:['nieuw'], brief:['kort'], uitnodiging:['duidelijk'],
  boterham:['vers'], pannenkoek:['vers'], gerecht:['vers'], maaltijd:['vers'],
  plant:['jong'], roos:['bloeiend'], tulp:['bloeiend'],
  jas:['nieuw'], tas:['stevig'], rugzak:['stevig'], werktuig:['stevig'],
  tafel:['stevig'], kast:['stevig'], auto:['groot'], bus:['groot'],
};
export const usefulAdjective = (a,n) => (usefulAdjectives[n.lemma]||[]).includes(a.lemma);
// Bewaar de verwijzing naar één eerder genoemde niet-persoon. Twee mogelijke
// antecedenten van hetzelfde getal/lidwoord betekenen: naamwoord herhalen.
export function objectAntecedent(tokens, lemma, number) {
  const noun=nouns.find(n=>n.lemma===lemma);
  if(!noun||noun.categories.includes('person'))return null;
  const candidates=tokens.filter(t=>t.pos==='zn'&&!t.categories?.includes('person')&&
    t.number===number&&(number==='pl'||nouns.find(n=>n.lemma===t.lemma)?.article===noun.article));
  return new Set(candidates.map(t=>t.lemma)).size===1&&candidates[0]?.lemma===lemma?candidates.at(-1):null;
}
const list = s => s.split('|');
const events = [];
function roleNames(verb) {
  if (['begrijpen','bestuderen','herlezen','lezen'].includes(verb)) return {subject:'experiencer',lv:'content',mv:null};
  if (['horen','zien','verstaan','herkennen'].includes(verb)) return {subject:'perceiver',lv:'stimulus',mv:null};
  if (['geven','lenen','schenken','brengen','tonen','sturen'].includes(verb)) return {subject:'donor',lv:'theme',mv:'recipient'};
  if (['rennen','wandelen','dansen'].includes(verb)) return {subject:'mover',lv:null,mv:null};
  if (verb==='groeien') return {subject:'undergoer',lv:null,mv:null};
  return {subject:'agent',lv:'patient',mv:null};
}
function event(scenario, verb, agents, patients = '', recipients = '', follow = 'praten') {
  events.push({id: `${scenario}:${verb}`, scenario, verb, agent: list(agents),
    patient: patients ? list(patients) : [], recipient: recipients ? list(recipients) : [],
    follow, relation: 'same-situation', roles: roleNames(verb)});
}
for (const v of ['lezen','herlezen','begrijpen','bestuderen'])
  event('school',v,'leerling|student','verhaal|artikel|hoofdstuk','', 'werken');
event('school','schrijven','leerling|student','verslag|verhaal|gedicht','', 'werken');
event('school','bekijken','docent|leerling','tekening|foto','', 'praten');
event('school','maken','leerling','tekening','', 'werken');
for (const v of ['geven','tonen','lenen','brengen'])
  event('school',v,'docent|leraar','boek|schrift','leerling|student','werken');
event('school','sturen','docent','brief|uitnodiging','ouder','werken');
event('thuis','schenken','oma|opa','cadeau','kind|jongen','lachen');
for (const v of ['bewaren','zoeken','vinden','pakken'])
  event('thuis',v,'vader|moeder','sleutel|jas','', 'praten');
event('thuis','dragen','jongen|meisje','rugzak|jas','', 'wandelen');
event('werk','verplaatsen','timmerman','tafel|kast','', 'werken');
for (const v of ['verzamelen','sorteren','tellen','vergelijken'])
  event('school',v,'leerling|docent','kaart|potlood','', 'werken');
event('natuur','fotograferen','fotograaf','standbeeld','', 'wandelen');
event('school','tekenen','leerling','fiets|tafel','', 'werken');
for (const v of ['eten','proeven','delen'])
  event('thuis',v,'vader|moeder|kind','boterham|pannenkoek','', 'praten');
event('thuis','bereiden','kok|vader|moeder','maaltijd|gerecht','', 'praten');
for (const v of ['planten','verzorgen'])
  event('natuur',v,'tuinman|buurvrouw','roos|tulp|plant','', 'wandelen');
for (const v of ['repareren','controleren','gebruiken'])
  event('vervoer',v,'monteur','auto|bus','', 'werken');
event('winkel','kopen','vader|moeder','jas|tas','', 'wandelen');
event('winkel','verkopen','verkoper','jas|tas','', 'werken');
for (const v of ['helpen','begroeten','bedanken','adviseren','informeren','bellen'])
  event('werk',v,'monteur','chauffeur','', 'werken');
for (const v of ['begeleiden','waarschuwen','feliciteren','steunen','troosten'])
  event('sport',v,'trainer|coach','speler|keeper','', 'praten');
for (const v of ['ontmoeten','vertrouwen','herkennen','horen','zien','verstaan','volgen'])
  event('school',v,'leerling','docent','', 'werken');
event('werk','ondervragen','agent','chauffeur','', 'praten');
event('thuis','bezoeken','kind','oma|opa','', 'praten');
for (const [v,scene,agents,follow] of [
  ['lachen','thuis','kind|jongen','spelen'], ['slapen','thuis','kind|meisje','lachen'],
  ['werken','werk','monteur|timmerman','praten'], ['zingen','thuis','moeder|kind','dansen'],
  ['dansen','thuis','kind|moeder','zingen'], ['spelen','sport','speler|keeper','rennen'],
  ['praten','school','docent|leerling','werken'], ['rennen','sport','hardloper|speler','wandelen'],
  ['wandelen','natuur','vader|moeder','praten'], ['groeien','natuur','boom|plant','groeien']])
  event(scene,v,agents,'','',follow);
export const scenarios = events;
// Lexicale eigenschappen zijn smaller dan de oude categorie 'solid' of 'food'.
export function adjectiveFits(a,n) {
  const specific = {
    lang:['verhaal','artikel','hoofdstuk','gedicht','brief','tekst','roman'], kort:['verhaal','artikel','hoofdstuk','gedicht','brief','tekst','roman'],
    boeiend:['verhaal','artikel','hoofdstuk','boek','roman'], bekend:['boek','verhaal','roman'],
    volledig:['verslag','rapport','tekst','artikel'], helder:['tekst','verslag','artikel'],
    waardevol:['boek','document'], nuttig:['boek','artikel','handleiding'],
    rijp: ['appel','peer','banaan','sinaasappel','tomaat'],
    rond: ['bal','bord','glas','beker','tafel'], vierkant: ['doos','tafel','scherm'],
    plat: ['bord','doos'], breed: ['tafel','kast','weg','straat'], smal: ['weg','straat'],
    schoon:['auto','bus','fiets','tafel','kast','stoel','beker','glas','bord','jas','werktuig'],
    stevig:['tafel','kast','stoel','doos','tas','rugzak','werktuig'],
    kapot: ['apparaat','computer','fiets','auto','bus','printer','telefoon'],
    spannend: ['verhaal','roman','boek','strip'], grappig: ['verhaal','gedicht','strip'],
    zoet: ['appel','peer','banaan','taart','koekje','ijsje'], zuur: ['appel','sinaasappel'],
    zout: ['gerecht','maaltijd'], bitter: [], pittig: ['gerecht','maaltijd'],
  };
  return (!specific[a.lemma] || specific[a.lemma].includes(n.lemma)) &&
    n.categories.some(c => a.categories.includes(c));
}
export const SOURCE_VERSION = 'scenario-nl-4';
export function semanticPlan(p,r,verbs,{profile='classic'}={}) {
  const selectedEvents=profile==='source-v1'?sourceEvents:events;
  const selectedStories=profile==='source-v1'?sourceStorylines:storylines;
  if (p.link) {
    const pool=selectedStories.filter(e=>e.frame===p.frame &&
      (p.tense!=='modal'||e.main[0]!=='lachen'&&verbs.find(v=>v.lemma===e.main[0]).subjects.includes('person')));
    const story=pool[Math.floor(r()*pool.length)];
    const relation=p.link.startsWith('nadat')?'before':p.link==='terwijl'?'overlap':'next';
    const [verb,subject,object,recipient]=story.main;
    const [dependentVerb,dependentSubject,dependentObject,dependentRecipient]=story[relation];
    return {id:`story:${story.scenario}:${verb}`,scenario:story.scenario,verb,subject,object,recipient,
      agent:[subject], dependentVerb,dependentSubject,dependentObject,dependentRecipient,
      dependentFrame:verbs.find(v=>v.lemma===dependentVerb).frames[0], story:story.main, relation};
  }
  const pool = selectedEvents.filter(e => verbs.some(v => v.lemma === e.verb && v.frames.includes(p.frame) &&
    (p.level !== '1F' || v.level === '1F') && (p.tense !== 'modal' || e.verb!=='lachen' && v.subjects.includes('person'))) && (!p.link || e.verb !== 'groeien' && e.verb !== 'slapen'));
  const e = pool[Math.floor(r()*pool.length)];
  if (!e) throw Error('Geen scenario voor constructie');
  const pick = xs => xs[Math.floor(r()*xs.length)];
  return {...e, subject:pick(e.agent), object:pick(e.patient), recipient:pick(e.recipient),
    objectNumber:['verzamelen','sorteren','tellen','vergelijken'].includes(e.verb)?'pl':'sg',
    dependentSubject:pick(e.agent), dependentVerb:e.follow};
}
export function semanticQuality(s) {
  const errors=[];
  const plan=s.semanticPlan;
  const fail=code=>errors.push(code);
  if (!plan || !['scenario-nl-2',SEMANTIC_VERSION,SOURCE_VERSION].includes(plan.version)) fail('missing-situation');
  const selectedStories=plan?.version===SOURCE_VERSION?sourceStorylines:storylines;
  const selectedEvents=plan?.version===SOURCE_VERSION?sourceEvents:events;
  const story=selectedStories.find(e=>`story:${e.scenario}:${e.main[0]}`===plan?.event);
  const event=selectedEvents.find(e=>e.id===plan?.event);
  const relation=s.construction.link?.startsWith('nadat')?'before':s.construction.link==='terwijl'?'overlap':s.construction.link?'next':'same-situation';
  if (plan && (plan.relation!==relation || plan.causalClaim!==false)) fail('relation-mismatch');
  if (!event&&!story) fail('unknown-event');
  if (s.construction.link && !story) fail('missing-storyline');
  if (plan?.scenario!==(story||event)?.scenario) fail('scenario-mismatch');
  const main=s.clauses.find(c=>c.id==='hoofdzin');
  const pron=s.tokens.find(t=>main?.subject.includes(t.id)&&t.pos==='vn')?.text.toLowerCase();
  const mainAgent=story?.main[1];
  for (const c of s.clauses) {
    const primary=c.id==='hoofdzin';
    const action=story ? primary?story.main:story[relation] : null;
    const expected=action?{verb:action[0],agent:[action[1]],patient:action[2]?[action[2]]:[],recipient:action[3]?[action[3]]:[]}:event;
    if (!expected||c.verb!==expected.verb) {fail('event-mismatch');continue;}
    for (const [role,key] of [['subject','agent'],['lv','patient'],['mv','recipient']]) {
      const heads=s.tokens.filter(t=>c[role].includes(t.id)&&['zn','vn'].includes(t.pos));
      if ((expected[key].length>0)!==(heads.length>0)) fail('missing-role:'+role);
      for (const t of heads) {
        if(t.pos==='vn'&&t.subtype==='aanwijzend') {
          const prior=s.tokens.slice(0,s.tokens.indexOf(t)).filter(x=>x.clause!==c.id);
          const antecedent=objectAntecedent(prior,expected[key][0],t.number);
          const noun=nouns.find(n=>n.lemma===expected[key][0]);
          if(role!=='lv'||!antecedent||t.antecedent!==antecedent.id||t.text.toLowerCase()!==(t.number==='pl'||noun?.article==='de'?'die':'dat'))fail('unbound-object-reference');
          continue;
        }
        if(t.pos==='zn'&&!expected[key].includes(t.lemma)) fail('selection:'+role);
        if(t.pos==='vn' && ['hij','zij'].includes(t.text.toLowerCase())) {
          const prior=s.tokens.slice(0,s.tokens.indexOf(t)).filter(t=>t.pos==='zn'&&t.categories?.includes('person'));
          if(role!=='subject'||new Set(prior.map(t=>t.lemma)).size!==1||!expected.agent.includes(prior[0]?.lemma))fail('unbound-reference');
          if(plan?.version===SOURCE_VERSION){const antecedent=s.tokens.find(x=>x.id===t.antecedent);if(!antecedent||!prior.includes(antecedent)||!expected.agent.includes(antecedent.lemma))fail('unbound-subject-reference');}
        }
        if(t.pos==='vn' && !['hij','zij'].includes(t.text.toLowerCase()) && (!primary && (!expected[key].includes(mainAgent) ||
          t.text.toLowerCase()!==(role==='subject'?pron:pron==='ik'?'mij':pron==='jij'?'jou':null)))) fail('reference:'+role);
        if(primary && role==='lv'&&['sorteren','verzamelen','tellen','vergelijken'].includes(c.verb)&&t.number!=='pl') fail('plural-patient');
      }
    }
    if(plan?.version===SOURCE_VERSION && primary && event?.place){
      const places=s.tokens.filter(t=>t.pos==='zn'&&(c.groups||[]).some(g=>g.role==='bwb'&&g.ids.includes(t.id)));
      if(places.length!==1||places[0].lemma!==event.place)fail('situation-place');
    }
    for (const g of c.groups) {
      const ts=s.tokens.filter(t=>g.ids.includes(t.id)), n=ts.find(t=>t.pos==='zn');
      for(const t of ts.filter(t=>t.pos==='bn')) {
        const a=adjectives.find(a=>a.lemma===t.lemma), noun=nouns.find(x=>x.lemma===n?.lemma);
        if(!a||!noun||!adjectiveFits(a,noun)) fail('adjective-selection');
      }
    }
    if(story && !primary) {
      const expectedTense=relation==='before'?'perfect':s.construction.link==='coordination'?s.construction.tense:s.construction.tense==='modal'?'present':'past';
      if(c.tense!==expectedTense) fail('temporal-order');
    }
  }
  if(story && s.clauses.length!==2) fail('clause-count');
  return {version:SEMANTIC_VERSION,status:errors.length?'rejected':'rule-pass',errors:[...new Set(errors)],
    independent:false,naturalness:'unreviewed'};
}

// Verhaalschema's: de relaties bepalen zowel de volgorde als de deelnemers.
// 'before' is werkelijk voorafgaand; 'overlap' heeft verschillende handelende
// personen of een doorlopende toestand; 'next' zet dezelfde taak voort.
export const storylines = [
  {scenario:'school', frame:'transitive', main:['lezen','leerling','verhaal'],
    before:['schrijven','docent','verhaal'], overlap:['bestuderen','docent','verhaal'], next:['begrijpen','leerling','verhaal']},
  {scenario:'school', frame:'transitive', main:['herlezen','student','artikel'],
    before:['lezen','student','artikel'], overlap:['bestuderen','docent','artikel'], next:['begrijpen','student','artikel']},
  {scenario:'thuis',frame:'transitive',main:['eten','kind','boterham'],
    before:['bereiden','moeder','boterham'],overlap:['bereiden','moeder','maaltijd'],next:['praten','kind']},
  {scenario:'vervoer',frame:'transitive',main:['repareren','monteur','auto'],
    before:['controleren','monteur','auto'],overlap:['controleren','chauffeur','bus'],next:['controleren','monteur','auto']},
  {scenario:'natuur',frame:'transitive',main:['verzorgen','tuinman','plant'],
    before:['planten','tuinman','plant'],overlap:['groeien','plant'],next:['groeien','plant']},
  {scenario:'winkel',frame:'transitive',main:['kopen','moeder','jas'],
    before:['tonen','verkoper','jas','moeder'],overlap:['tonen','verkoper','tas','vader'],next:['dragen','moeder','jas']},
  {scenario:'sport',frame:'transitive',main:['begeleiden','trainer','speler'],
    before:['rennen','speler'],overlap:['rennen','speler'],next:['wandelen','speler']},
  {scenario:'werk',frame:'transitive',main:['helpen','timmerman','monteur'],
    before:['bellen','monteur','timmerman'],overlap:['repareren','monteur','bus'],next:['bedanken','monteur','timmerman']},
  {scenario:'school',frame:'ditransitive',main:['tonen','docent','boek','leerling'],
    before:['pakken','docent','boek'],overlap:['lezen','leerling','boek'],next:['lezen','leerling','boek']},
  {scenario:'school',frame:'ditransitive',main:['geven','leraar','schrift','student'],
    before:['pakken','leraar','schrift'],overlap:['praten','student'],next:['bekijken','student','schrift']},
  {scenario:'thuis',frame:'ditransitive',main:['schenken','opa','cadeau','kind'],
    before:['kopen','opa','cadeau'],overlap:['lachen','kind'],next:['bedanken','kind','opa']},
  {scenario:'werk',frame:'ditransitive',main:['brengen','timmerman','werktuig','monteur'],
    before:['pakken','timmerman','werktuig'],overlap:['werken','monteur'],next:['bedanken','monteur','timmerman']},
  {scenario:'sport',frame:'intransitive',main:['rennen','speler'],
    before:['begeleiden','trainer','speler'],overlap:['volgen','trainer','speler'],next:['wandelen','speler']},
  {scenario:'natuur',frame:'intransitive',main:['groeien','plant'],
    before:['planten','tuinman','plant'],overlap:['verzorgen','tuinman','plant'],next:['verzorgen','tuinman','plant']},
  {scenario:'werk',frame:'intransitive',main:['werken','monteur'],
    before:['brengen','timmerman','werktuig','monteur'],overlap:['helpen','timmerman','monteur'],next:['bedanken','monteur','timmerman']},
  {scenario:'thuis',frame:'intransitive',main:['lachen','kind'],
    before:['schenken','opa','cadeau','kind'],overlap:['lachen','opa'],next:['bedanken','kind','opa']},
];

export const verbRoles = Object.fromEntries(events.map(e=>[e.verb, {
  subject:{role:roleNames(e.verb).subject,allowed:e.agent}, lv:{role:roleNames(e.verb).lv,allowed:e.patient},
  mv:{role:roleNames(e.verb).mv,allowed:e.recipient}, scenario:e.scenario,
  numberConstraint:['sorteren','verzamelen','tellen','vergelijken'].includes(e.verb)?'plural-patient':null,
}]));

// Opt-in schrijfprofiel; historische scenario's en reproduceerbare batches blijven gelijk.
const sourceOverrides = {
 lezen:['onderzoeker|muzikant','rapport|handleiding'], herlezen:['schrijver|onderzoeker','verhaal|rapport'],
 begrijpen:['vader','handleiding'],
 schrijven:['schrijver|dichter','verhaal|gedicht'], bestuderen:['arts|onderzoeker','rapport|artikel'],
 bekijken:['kunstenaar|fotograaf','schilderij|foto'], maken:['timmerman','tafel|kast'],
 bewaren:['vader','koffer|paraplu'], zoeken:['muzikant','instrument'], vinden:['buurman','sleutel'],
 pakken:['postbode','pakket'], dragen:['vader','koffer'], verplaatsen:['timmerman','tafel|kast'],
 verzamelen:['onderzoeker','document|kaart'], sorteren:['postbode','brief|pakket'],
 tellen:['verkoper','doos|munt'], vergelijken:['fotograaf','foto'],
 fotograferen:['fotograaf','standbeeld|schilderij'], tekenen:['kunstenaar','portret|plattegrond'],
 eten:['wielrenner','boterham|broodje'], proeven:['kok','gerecht|salade'],
 bereiden:['kok','maaltijd|salade'], delen:['vriend|vriendin','broodje|pannenkoek'],
 planten:['boer|tuinman','boom|struik'], verzorgen:['buurvrouw','plant|roos'],
 repareren:['monteur','computer|printer'], controleren:['chauffeur','bus|auto'], gebruiken:['fotograaf','camera'],
 geven:['postbode','pakket','buurvrouw'], tonen:['kunstenaar','schilderij','buurvrouw'],
 sturen:['schrijver','brief','vriend'], lenen:['muzikant','instrument','vriend'],
 schenken:['buurvrouw','boek','buurman'], brengen:['postbode','pakket','buurman'],
 lachen:['vriend|vriendin'], slapen:['hond|kat'], werken:['bakker|kunstenaar'],
 zingen:['zanger|zangeres'], dansen:['danser|actrice'], spelen:['muzikant'],
 praten:['buurman|buurvrouw'], rennen:['hardloper|hond'], wandelen:['buurman|buurvrouw'],
 helpen:['verpleegkundige','arts'], begroeten:['verkoper','buurvrouw'], bedanken:['muzikant','vriend'],
 bezoeken:['buurvrouw','vriendin'], begeleiden:['trainer','zwemmer'], adviseren:['arts','hardloper'],
 waarschuwen:['chauffeur','wielrenner'], feliciteren:['coach','zwemmer'], ontmoeten:['schrijver','kunstenaar'],
 vertrouwen:['zoon','vader'], herkennen:['actrice','danser'], horen:['vader','zanger'],
 zien:['moeder','schilder'], verstaan:['buurman','buurvrouw'], ondervragen:['agent','chauffeur'],
 informeren:['verpleegkundige','arts'], bellen:['buurvrouw','kapper'], volgen:['trainer','zwemmer'],
 steunen:['coach','keeper'], troosten:['moeder','dochter'], groeien:['boom|plant|struik'],
};
// Gebruik alleen bestaande, expliciet gecontroleerde lexemen; geen stilzwijgende toevoegingen.
export const sourceEvents=events.map(e=>{
 const o=sourceOverrides[e.verb];
 return o?{...e,agent:list(o[0]),patient:o[1]?list(o[1]):[],recipient:o[2]?list(o[2]):[],place:({lachen:'tuin',slapen:'tuin',werken:'winkel',zingen:'school',dansen:'park',spelen:'park',praten:'tuin',rennen:'park',wandelen:'bos',groeien:'tuin'})[e.verb]}:e;
});
export const sourceStorylines=storylines.map(s=>{
 const next=structuredClone(s);
 if(s.scenario==='sport'&&s.main[0]==='begeleiden'){
  next.before=['ontmoeten','trainer','speler'];next.next=['bedanken','speler','trainer'];
 }
 if(s.scenario==='werk'&&s.main[0]==='werken')next.next=['controleren','monteur','bus'];
 if(s.scenario==='thuis'&&s.main[0]==='lachen')next.next=['praten','kind'];
 if(s.scenario==='natuur'&&s.main[0]==='verzorgen')next.next=['bekijken','tuinman','plant'];
 if(s.scenario==='school'&&s.main[0]==='tonen'){
  next.main=['tonen','kunstenaar','schilderij','buurvrouw'];
  next.before=['pakken','kunstenaar','schilderij'];next.overlap=['praten','buurvrouw'];next.next=['bekijken','buurvrouw','schilderij'];
 }
 if(s.scenario==='school'&&s.main[0]==='geven'){
  next.main=['geven','postbode','pakket','buurman'];next.before=['pakken','postbode','pakket'];
  next.overlap=['praten','buurman'];next.next=['bekijken','buurman','pakket'];
 }
 return next;
});
