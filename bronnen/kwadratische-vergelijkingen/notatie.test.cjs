// Notatietests: nette formules in alle generatoren, en elk getoond antwoord blijft invoerbaar.
// De browserversie (notatie-browser.py) controleert dezelfde regels in de echte leerlinginterface.
const {test}=require('node:test'),assert=require('node:assert/strict');
const dir='../../site/wiskunde/kwadratische-vergelijkingen/';
const F=require(dir+'formules.js'),E=require(dir+'exact.js'),Q=require(dir+'rekenen.js'),G=require(dir+'niveaus.js');
const S=require(dir+'tussenstappen.js'),T=require(dir+'toepassen.js'),GT=require(dir+'grafiek-taken.js'),GR=require(dir+'grafiek-rekenen.js');
const M=require(dir+'methodekeuze.js');
const seeded=seed=>()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
const levels=['basis','gevorderd','uitdaging'];

function schoon(text,context){
 const found=F.controleer(text);
 assert.deepEqual(found,[],context+': '+text+' → '+found.map(f=>f.regel+' ['+f.fragment+']').join(', '));
}
// Alle tekst die een leerling van een stappenreeks kan zien, en het getoonde antwoord terug invoeren.
function doorloop(task,context){
 for(const t of [task.question,task.normalQuestion,task.story,task.model,task.domain].filter(Boolean))schoon(t,context);
 let state=S.initial(task);
 for(let i=0;i<task.stages.length;i++){
  const stage=state.task.stages[state.index];
  for(const t of [stage.title,stage.prompt,...stage.labels,...stage.hints.slice(0,3)])schoon(t,context+'/'+stage.id);
  // Wat hint 4 laat zien: een optielabel of de opgemaakte waarde.
  const shown=stage.answers.map((v,j)=>stage.options?.[j]?.find(o=>o.value===v)?.label||F.antwoord(v));
  shown.forEach(v=>schoon(v,context+'/'+stage.id+'/antwoord'));
  // Een leerling typt precies wat er staat; bij een keuzelijst kiest hij de waarde bij het label.
  const typed=stage.labels.map((_,j)=>{const v=shown[j]??'';return stage.options?.[j]?.find(o=>o.label===v)?.value??v;});
  const r=S.submit(state,typed);
  assert.equal(r.result.correct,true,context+'/'+stage.id+': getoond antwoord niet geaccepteerd: '+typed.join(' ; ')+' → '+r.result.feedback);
  schoon(r.result.feedback,context+'/'+stage.id+'/feedback');
  state=S.advance(r.state);
 }
 if(task.conclusion)schoon(task.conclusion(state.values.at(-1)),context+'/conclusie');
}

test('opmaakfunctie: de gevraagde notatie',()=>{
 assert.equal(F.veelterm(1,0,0),'x²');
 assert.equal(F.veelterm(-1,0,0),'−x²');
 assert.equal(F.veelterm(1,-3,0),'x² − 3x');
 assert.equal(F.veelterm(2,-3,0),'2x² − 3x');
 assert.equal(F.veelterm(1,1,0),'x² + x');
 assert.equal(F.veelterm(-1,-1,-1),'−x² − x − 1');
 assert.equal(F.vergelijking(F.veelterm(1,0,0),'0'),'x² = 0');
 assert.equal(F.veelterm(0,0,0),'0');
 assert.equal(F.product(1,[F.factor(3)],{kwadraat:true}),'(x − 3)²');
 assert.equal(F.product(-1,[F.factor(3)],{kwadraat:true}),'−(x − 3)²');
 assert.equal(F.product(1,[F.factor(0),F.factor(-2)]),'x(x + 2)');
 assert.equal(F.product(-2,[F.factor(0),F.factor(5)]),'−2x(x − 5)');
 assert.equal(F.product([1,3],['3x − 4'],{kwadraat:true}),'(1/3)(3x − 4)²');
 assert.equal(F.veelterm([1,2],[-8,3],[-3,2]),'(1/2)x² − (8/3)x − 3/2');
 assert.equal(F.veelterm(1n,[-1n,2n],0n),'x² − (1/2)x');
 assert.equal(F.metConstante('(x − 1)²',[-3,2]),'(x − 1)² − 3/2');
 assert.equal(F.invul(-3)+' '+F.invul(4)+' '+F.invul([1,2]),'(−3) 4 (1/2)');
 assert.equal(F.getal([6,-4]),'−3/2');
 assert.equal(F.getal(2.25),'9/4');
});

test('opmaakfunctie: exacte antwoorden vereenvoudigd en weer invoerbaar',()=>{
 const cases=[['(0-sqrt(128))/(4)','−2√2'],['(1+sqrt(5))/(2)','(1 + √5)/2'],['-4/8','−1/2'],['(-2-sqrt(8))/(2)','−1 − √2'],['(6+sqrt(72))/(18)','(1 + √2)/3'],['sqrt(9)','3'],['0','0']];
 for(const [raw,nice] of cases){assert.equal(F.antwoord(raw),nice);assert.equal(E.equivalent(nice,raw),true,nice);}
 assert.equal(F.antwoord('2.41'),'2,41');assert.equal(F.antwoord('-0.41'),'−0,41');
 for(const word of ['geen','nee','omhoog','m²',''])assert.equal(F.antwoord(word),word);
 assert.equal(F.antwoord('x = (1-sqrt(5))/(2)'),'x = (1 − √5)/2');
});

test('controleregels herkennen onwenselijke notatie en laten nette notatie door',()=>{
 for(const bad of ['1x² + 3x = 0','−1x² + 4 = 0','1(x − 3)² = 4','x² + 0x − 4 = 0','x² + 3x + 0 = 0','x² + (0)x = 0','x² + (−3)x = 0','x² + (3)x = 0','x² − −3 = 0','(x)(x + 2) = 0','-2x² = 8','x = sqrt(5)/2','x² + 1/2 = (1/2) + x','2.41','x² = +3','(0-sqrt(128))/(4)'])
  assert.ok(F.controleer(bad).length>0,'niet herkend: '+bad);
 for(const good of ['x² − 3x = 0','−x² + 4 = 0','(x − 3)² = 4','x(x + 2) = 0','−(1/2)(3x − 3)² + 3/2 = 5/2','(1/2)x² − (8/3)x − 3/2 = 0','D = (−3)² − 4 · 2 · (−5)','Tel (3/2)² = 9/4 op.','h(x) = −5x² + 20x','x = (1 + √5)/2','2,41','0 ≤ x ≤ 12','Gebruik de x-as en de abc-formule.','Top ≈ (0,5; −6,25)','x² + 1/2 = x'])
  assert.deepEqual(F.controleer(good),[],good);
});

test('basisgeneratoren: opgave, stappen en feedback',()=>{
 const rng=seeded(11);
 for(const kind of ['factoren','kwadraat','abc','herleiden','bordjes','gemeenschappelijk','merkwaardig'])for(let i=0;i<1500;i++){
  const p=Q.generate(kind,rng);for(const t of [p.question,...p.steps,p.feedback])schoon(t,'rekenen/'+kind);
 }
});

test('niveaugeneratoren: drie niveaus, alle onderwerpen',()=>{
 const rng=seeded(12);
 for(const level of levels)for(const kind of G.kinds)for(let i=0;i<800;i++){
  const p=G.generate(kind,level,rng);for(const t of [p.question,p.normalQuestion,...p.steps,p.feedback])schoon(t,level+'/'+kind);
 }
});

test('tussenstappen: alle teksten en getoonde antwoorden, ook na herleiden',()=>{
 const rng=seeded(13);
 for(const level of levels)for(const kind of ['factoren','kwadraat','abc'])for(let i=0;i<150;i++){
  const source=level==='basis'?undefined:G.generate(kind,level,rng);
  let task;try{task=S.create(kind,source||Q.generate(kind,rng));}catch(e){if(/rationale wortels/.test(e.message))continue;throw e;}
  doorloop(task,'stappen/'+level+'/'+kind);
 }
});

test('toepassen: contexten, methode kiezen en gemengde reeksen',()=>{
 const rng=seeded(14);
 for(const level of levels){
  for(const type of ['oppervlakte','beweging','opbrengst'])for(let i=0;i<150;i++)doorloop(T.context(type,level,rng),'context/'+level+'/'+type);
  for(let i=0;i<150;i++)doorloop(T.method(level,rng),'methode/'+level);
  for(const p of T.mixed(level,21,rng))for(const t of [p.question,...p.steps,p.feedback])schoon(t,'gemengd/'+level);
 }
});

test('grafieken: opgaven, formules en getallen op de assen',()=>{
 const rng=seeded(15);
 for(const level of levels)for(const type of ['snijpunten','top','verband'])for(let i=0;i<150;i++)doorloop(GT.create(type,level,rng),'grafiek/'+level+'/'+type);
 for(let i=0;i<2000;i++){const v=()=>Math.floor(rng()*13)-6,coef=GR.coefficients(v()||1,v(),v());schoon(GR.formula(coef),'grafiekformule');}
 for(const n of [-6.25,-0.5,-1e-6,-2e7,0,3.5])schoon(GR.fmt(n),'as-getal');
});

test('methodekeuze (alleen kiezen): feedback',()=>{
 for(let i=0;i<300;i++)for(const m of M.METHODS){const p=M.create(m);for(const mm of M.METHODS)schoon(M.assess(p.coefficients,mm).feedback,'methodekeuze');}
});
